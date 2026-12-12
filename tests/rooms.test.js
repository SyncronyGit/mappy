import { test } from 'node:test';
import assert from 'node:assert/strict';
import { database, source } from './database.js';

const {db, call} = await database();
const host = crypto.randomUUID(), guest = crypto.randomUUID();
const bank = new Function(source.slice(source.indexOf('const geographyChapters='),source.indexOf('function changeSubject')) +
  'return [...geographyBank,...historyBank]')();

test('every server answer matches the default question and projection', async () => {
  const {rows} = await db.query('select * from mapsy_duels.questions order by id');
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g,'');
  assert.equal(rows.length, bank.length);
  for (const row of rows) {
    const q = bank[row.id];
    assert.equal(q.ch, row.chapter);
    if (q.type === 'locate') {
      assert.ok(Math.abs(row.x-(q.lon-67)*18)<0.001 && Math.abs(row.y-(38-q.lat)*20)<0.001);
    } else {
      assert.deepEqual(row.aliases, q.names.map(norm));
      assert.equal(row.kind, norm(q.kind));
    }
  }
  await assert.rejects(db.exec('set role anon; select * from mapsy_duels.rooms'), /permission denied/);
  await db.exec('reset role');
});

test('only members can poll, only host can edit or start, two seats maximum',async () => {
  const {code,names} = await call('create',host);
  assert.match(names[0],/^guest\d{3}$/);
  assert.equal((await call('start',host,code)).error,'waiting');
  assert.equal((await call('poll',guest,code)).error,'expired');
  const room = await call('join',guest,code,{name:'Reva'});
  assert.equal(room.names[1],'Reva');
  assert.ok(!JSON.stringify(room).includes(host));
  assert.equal((await call('join',crypto.randomUUID(),code)).error,'full');
  assert.equal((await call('edit',guest,code)).error,'locked');
  assert.equal((await call('start',guest,code)).error,'locked');
  assert.equal((await call('edit',host,code,{playlist:[8,8],seconds:25})).error,'invalid');
  await call('leave',guest,code);
  assert.equal((await call('poll',host,code)).names.length,1);
  await call('leave',host,code);
  assert.equal((await call('join',guest,code)).error,'expired');
});

test('shared deadlines, early, duplicate, stale and late guesses, and forfeit',async () => {
  const {code} = await call('create',host);
  await call('join',guest,code);
  await call('edit',host,code,{playlist:[8,3],seconds:15});
  const run = await call('start',host,code);
  assert.deepEqual(run.deck.map(i=>bank[i].ch),[8,8,8,...Array(8).fill(3)]);
  assert.equal((await call('poll',guest,code)).opens,run.opens);
  assert.equal((await call('edit',host,code)).error,'locked');
  const answer = (key, turn, guess) => call('answer',key,code,{turn,guess});
  const right = bank[run.deck[0]].names[0];
  assert.equal((await answer(host,1,right)).locked,false);
  const shift = seconds => db.query("update mapsy_duels.rooms set opens=now()-make_interval(secs=>$2) where code=$1",[code,seconds]);
  await shift(1);
  const pending = await answer(host,1,right.toLowerCase());
  assert.equal(pending.locked,true);
  await answer(host,1,'wrong');
  assert.deepEqual((await call('poll',guest,code)).results,[]);
  const graded = await answer(guest,1,'wrong');
  assert.deepEqual(graded.results,[[true,false]]);
  await shift(1);
  assert.equal((await answer(guest,1,right)).locked,false);
  await shift(16);
  assert.deepEqual((await answer(guest,2,bank[run.deck[1]].names[0])).results[1],[null,null]);
  await call('leave',guest,code);
  assert.equal((await call('poll',host,code)).forfeited,2);
});

test('map pins, spelling tolerance, tie and the end of a mixed playlist',async()=>{
  const {code}=await call('create',host);
  await call('join',guest,code);
  await call('edit',host,code,{playlist:[3,8],seconds:25});
  const {deck}=await call('start',host,code);
  assert.equal(deck.length,11);
  for(const [index,id] of deck.entries()){
    await db.query("update mapsy_duels.rooms set opens=now()-interval '1 second' where code=$1",[code]);
    const q=bank[id];
    const turn=index+1;
    const data=q.type==='locate'?{turn,x:(q.lon-67)*18,y:(38-q.lat)*20}:{turn,guess:q.names[0].slice(0,-1)};
    await call('answer',host,code,data);
    const next=await call('answer',guest,code,data);
    assert.deepEqual(next.results[index],[true,true]);
  }
  const last=await call('poll',guest,code);
  await call('leave',host,code);
  assert.equal(last.results.length,deck.length);
  assert.equal((await call('poll',guest,code)).forfeited,null);
});

test('abandoned lobby seats become available and disconnected matches end',async()=>{
  const {code}=await call('create',host);
  await call('join',guest,code);
  const age=()=>db.query("update mapsy_duels.rooms set seen[2]=now()-interval '61 seconds' where code=$1",[code]);
  await age();
  assert.equal((await call('poll',host,code)).names.length,1);
  await call('join',crypto.randomUUID(),code);
  await call('edit',host,code,{playlist:[8],seconds:25});
  await call('start',host,code);
  await age();
  assert.equal((await call('poll',host,code)).forfeited,2);
});
