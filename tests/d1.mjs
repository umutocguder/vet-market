// Created by 11Hopem
import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const root = new URL('../migrations/', import.meta.url);
const clean = (value) => (value === undefined ? null : typeof value === 'boolean' ? Number(value) : value);

/** The parts of D1 the app uses, over an in-memory SQLite with the real migrations. */
export function database() {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys = ON');
  for (const file of readdirSync(root).sort()) db.exec(readFileSync(new URL(file, root), 'utf8'));
  const prepare = (sql, values = []) => {
    // D1 numbers its parameters (?1); node:sqlite wants those by name.
    const bound = () => (/\?\d/.test(sql) ? [Object.fromEntries(values.map((value, i) => [`?${i + 1}`, clean(value)]).filter(([key]) => sql.includes(key)))] : values.map(clean));
    const read = () => db.prepare(sql).all(...bound());
    return {
      bind: (...next) => prepare(sql, next),
      first: async () => read()[0] ?? null,
      all: async () => ({ results: read() }),
      run: async () => {
        const { changes, lastInsertRowid } = db.prepare(sql).run(...bound());
        return { meta: { changes: Number(changes), last_row_id: Number(lastInsertRowid) } };
      },
    };
  };
  return { prepare, batch: (list) => Promise.all(list.map((item) => item.run())), raw: db };
}

export function bucket() {
  const files = new Map();
  return {
    files,
    put: async (key, body, options) => { files.set(key, { body: typeof body === 'string' ? body : Buffer.from(await new Response(body).arrayBuffer()), options }); },
    get: async (key) => (files.has(key) ? { body: files.get(key).body, size: files.get(key).body.length } : null),
    list: async ({ prefix }) => ({ objects: [...files.keys()].filter((key) => key.startsWith(prefix)).map((key) => ({ key })) }),
    delete: async (keys) => { for (const key of [keys].flat()) files.delete(key); },
  };
}
