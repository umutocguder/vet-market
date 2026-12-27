// Created by 11Hopem
import { now, Problem, sha256, sign, same, randomId } from './util.ts';

type Bindings = { DB: D1Database; SECRET: string };

export const one = <T>(db: D1Database, sql: string, ...values: unknown[]) => db.prepare(sql).bind(...values).first<T>();
export const all = async <T>(db: D1Database, sql: string, ...values: unknown[]) => (await db.prepare(sql).bind(...values).all<T>()).results;
export const run = (db: D1Database, sql: string, ...values: unknown[]) => db.prepare(sql).bind(...values).run();

/** Adds a row. With a cap, the row is refused once `max` rows share its `by` columns. */
export async function insert(db: D1Database, table: string, row: Record<string, unknown>, cap?: { by: string[]; max: number; message: string }) {
  const names = Object.keys(row);
  const values = Object.values(row);
  const where = cap ? ` WHERE (SELECT COUNT(*) FROM ${table} WHERE ${cap.by.map((name) => `${name} = ?`).join(' AND ')}) < ?` : '';
  const { meta } = await run(db, `INSERT INTO ${table} (${names.join(', ')}) SELECT ${names.map(() => '?').join(', ')}${where}`, ...values, ...(cap ? [...cap.by.map((name) => row[name]), cap.max] : []));
  if (!meta.changes && cap) throw new Problem(cap.message);
}

/** Counts a hit and tells whether the key is still under its limit. */
export async function allow(env: Bindings, key: string, max: number, seconds: number): Promise<boolean> {
  const id = await sign(env.SECRET, key);
  const at = now();
  const row = await one<{ hits: number }>(env.DB, `INSERT INTO limits (id, hits, resets_at) VALUES (?1, 1, ?2)
    ON CONFLICT (id) DO UPDATE SET hits = CASE WHEN resets_at <= ?3 THEN 1 ELSE hits + 1 END, resets_at = CASE WHEN resets_at <= ?3 THEN ?2 ELSE resets_at END
    RETURNING hits`, id, at + seconds, at);
  return (row?.hits ?? 1) <= max;
}
export async function blocked(env: Bindings, key: string, max: number): Promise<boolean> {
  const row = await one<{ hits: number }>(env.DB, 'SELECT hits FROM limits WHERE id = ? AND resets_at > ?', await sign(env.SECRET, key), now());
  return (row?.hits ?? 0) >= max;
}
export async function clearLimit(env: Bindings, key: string) {
  await run(env.DB, 'DELETE FROM limits WHERE id = ?', await sign(env.SECRET, key));
}

/** One-time puzzle a browser solves before it may post a public form. */
export const PUZZLE_ZEROS = 3;
export async function newPuzzle(env: Bindings): Promise<string> {
  const body = `${now() + 7200}.${randomId(16)}`;
  return `${body}.${(await sign(env.SECRET, `puzzle:${body}`)).slice(0, 32)}`;
}
export async function checkHuman(env: Bindings, form: Record<string, unknown>) {
  const failed = new Problem('Doğrulama tamamlanamadı. Sayfayı yenileyip tekrar dene.', 403);
  if (form.website) throw failed;
  const [puzzle, answer] = String(form.human ?? '').split(':');
  const [expires, nonce, mac] = (puzzle ?? '').split('.');
  if (!mac || !answer || Number(expires) < now()) throw failed;
  if (!same(mac, (await sign(env.SECRET, `puzzle:${expires}.${nonce}`)).slice(0, 32))) throw failed;
  if (!(await sha256(`${puzzle}:${answer}`)).startsWith('0'.repeat(PUZZLE_ZEROS))) throw failed;
  if (!(await allow(env, `puzzle:${nonce}`, 1, 7200))) throw failed;
}
