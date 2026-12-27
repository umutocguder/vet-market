// Created by 11Hopem
import { all } from './db.ts';
import { DAY, log } from './util.ts';

const KEEP_DAYS = 14;
const PREFIX = 'backups/';

/** Writes every lasting table to one dated file and drops files older than KEEP_DAYS. */
export async function backup(env: { DB: D1Database; FILES: R2Bucket }, at: number) {
  const tables = await all<{ name: string }>(env.DB, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name NOT IN ('d1_migrations', 'sessions', 'limits')");
  const data: Record<string, unknown[]> = {};
  for (const { name } of tables) data[name] = await all(env.DB, `SELECT * FROM "${name}"`);
  const day = (seconds: number) => new Date(seconds * 1000).toISOString().slice(0, 10);
  await env.FILES.put(`${PREFIX}${day(at)}.json`, JSON.stringify({ at, data }));
  const oldest = `${PREFIX}${day(at - KEEP_DAYS * DAY)}.json`;
  const { objects } = await env.FILES.list({ prefix: PREFIX });
  const expired = objects.map((file) => file.key).filter((key) => key < oldest);
  if (expired.length) await env.FILES.delete(expired);
  log('backup', { tables: tables.length, rows: Object.values(data).reduce((sum, rows) => sum + rows.length, 0), expired: expired.length });
}
