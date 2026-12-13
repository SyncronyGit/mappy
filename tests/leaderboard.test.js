import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PGlite} from '@electric-sql/pglite';

test('leaderboard resolves legacy names and rejects conflicting inserts and renames',async t=>{
  const db=new PGlite();
  t.after(()=>db.close());
  await db.exec(`
    create schema mappy_private;
    create table mappy_private.scores(id integer primary key,nickname text,xp integer);
    insert into mappy_private.scores values (1,'Blue Jay',30),(2,'blue  jay',10),(3,'Blue Jay 2',20);
  `);
  await db.exec(readFileSync(new URL('../supabase/migrations/20261213164000_unique_leaderboard_names.sql',import.meta.url),'utf8'));
  const names=async()=> (await db.query('select nickname from mappy_private.scores order by id')).rows.map(row=>row.nickname);
  assert.deepEqual(await names(),['Blue Jay','blue  jay 3','Blue Jay 2']);
  const sync=(id,name)=>db.query('insert into mappy_private.scores values ($1,$2,40) on conflict(id) do update set nickname=excluded.nickname,xp=excluded.xp',[id,name]);
  await assert.rejects(sync(4,'Blue Jay'),{code:'23505'});
  await assert.rejects(sync(2,' BLUE   JAY '),{code:'23505'});
  await sync(1,'blue jay');
  await sync(1,'Robin');
  await sync(4,'Blue Jay');
});
