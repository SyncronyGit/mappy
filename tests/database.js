import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';

export const source = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const migration = readFileSync(new URL('../supabase/migrations/20261212162437_mapsy_duels.sql', import.meta.url), 'utf8');

export async function database() {
  const db = new PGlite();
  await db.exec('create role anon; create role authenticated;');
  await db.exec(migration);
  const call = (action, key, code = '', data = {}) => db.transaction(async tx => {
    await tx.exec('set local role anon');
    const {rows} = await tx.query('select public.mapsy_duel($1,$2,$3,$4) as state', [action,key,code,data]);
    return rows[0].state;
  });
  return {db, call};
}
