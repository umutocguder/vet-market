// Created by 11Hopem
// Turns a nightly backup file into SQL for an empty, migrated database:
//   wrangler r2 object get 11clinics-files/backups/<day>.json --jurisdiction eu --remote --file backups/<day>.json
//   node scripts/restore.mjs backups/<day>.json > backups/restore.sql
//   wrangler d1 execute 11clinics --remote --file backups/restore.sql
import { readFileSync } from 'node:fs';

const literal = (value) => (value === null ? 'NULL' : typeof value === 'number' ? String(value) : `'${String(value).replaceAll("'", "''")}'`);

export function restoreSql({ data }) {
  const lines = ['PRAGMA defer_foreign_keys = ON;'];
  // Users come first, every other table points at them.
  const tables = Object.keys(data).sort((a, b) => Number(b === 'users') - Number(a === 'users'));
  for (const table of tables) {
    for (const row of data[table]) lines.push(`INSERT INTO "${table}" (${Object.keys(row).map((name) => `"${name}"`).join(', ')}) VALUES (${Object.values(row).map(literal).join(', ')});`);
  }
  return `${lines.join('\n')}\n`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) process.stdout.write(restoreSql(JSON.parse(readFileSync(process.argv[2], 'utf8'))));
