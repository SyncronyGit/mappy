import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { database, source } from './database.js';

test('two browsers play a full match and resume solo practice', {timeout:90000}, async t=>{
  const {db,call}=await database();
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  t.after(async()=>{await browser.close();await db.close()});
  const errors=[],writes=[];
  async function player(width){
    const page=await browser.newPage({viewport:{width,height:844},hasTouch:width<500});
    page.setDefaultTimeout(10000);
    page.on('pageerror',err=>errors.push(err.message));
    await page.route('**/*',async route=>{
      const request=route.request();
      if(request.isNavigationRequest())return route.fulfill({contentType:'text/html',body:source});
      const rpc=request.url().split('/').pop();
      const args=request.postDataJSON();
      if(rpc==='mappy_sync')writes.push(args.p_xp);
      const json=rpc==='mapsy_duel'
        ? await call(args.p_action,args.p_key,args.p_code,args.p_data) : [];
      await route.fulfill({json,headers:{'Access-Control-Allow-Origin':'*'}});
    });
    await page.goto('http://localhost/');
    return page;
  }
  const [a,b]=await Promise.all([player(1280),player(390)]);
  const shot=async(page,name)=>{
    if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE+'/'+name+'.png'});
  };
  await a.fill('#nickname','Mira');
  await a.check('#joinByDefault');
  await a.click('#nickSubmit');
  await b.click('#skipNickname');
  await a.click('[data-subject=History]');
  await a.click('.chapter');
  await a.fill('#guess','solo draft');
  await Promise.all([a.click('#duelButton'),b.click('#duelButton')]);
  await a.waitForSelector('#roomCode');
  const code=await a.textContent('#roomCode');
  await b.fill('#otherCode',code);
  await b.click('#joinForm button');
  await b.waitForSelector('#waitHost');
  await a.waitForSelector('#duelButton.ready',{state:'attached'});
  assert.match(await a.innerText('#seats'),/guest\d{3}/);
  assert.equal(await b.isVisible('#startMatch'),false);
  await a.click('[data-time="15"]');
  for(const id of [1,8,3])await a.click('[data-add="'+id+'"]');
  await a.click('#playlistToggle');
  await a.press('[data-id="8"] .handle','ArrowUp');
  const order=page=>page.locator('#queue li').evaluateAll(list=>list.map(el=>el.dataset.id));
  assert.deepEqual(await order(a),['8','1','3']);
  await a.locator("#queue").evaluate(el=>Promise.all(el.getAnimations({subtree:true}).map(a=>a.finished)));
  const from=await a.locator('[data-id="3"] .handle').boundingBox();
  const to=await a.locator('[data-id="8"] .handle').boundingBox();
  await a.mouse.move(from.x+20,from.y+20);
  await a.mouse.down();
  await a.mouse.move(to.x+20,to.y+10,{steps:12});
  await a.mouse.up();
  assert.deepEqual(await order(a),['3','8','1']);
  await shot(a,'host');
  await a.click('[data-remove="3"]');
  await a.click('[data-remove="1"]');
  await b.waitForSelector('#queue li[data-id="8"]:only-child');
  await shot(b,'guest');
  await a.click('#startMatch');
  await b.waitForSelector('#countBeat');
  await shot(b,'countdown');
  for(let i=0;i<3;i++){
    await Promise.all([a.waitForSelector('#guess'),b.waitForSelector('#guess')]);
    assert.equal(await a.innerText('.prompt'),await b.innerText('.prompt'));
    assert.equal(await b.isVisible('[aria-label="Pause"]'),false);
    const right=await a.evaluate(()=>question().names[0]);
    if(!i){await shot(a,'question');await shot(b,'mobile')}
    await a.fill('#guess',right);
    await b.fill('#guess',i?'wrong':right);
    await a.click('#check');
    await b.click('#check');
    await Promise.all([a.waitForSelector('.feedback'),b.waitForSelector('.feedback')]);
    if(!i){
      await shot(b,'feedback');
      await a.reload();
      await a.waitForSelector('.feedback');
      assert.equal(await a.innerText('#xpTotal'),'15');
    }
  }
  await a.waitForSelector('#backToChapters');
  await b.waitForSelector('#backToChapters');
  await shot(a,'result');
  assert.match(await a.innerText('.match-summary'),/You win!/);
  assert.match(await b.innerText('.match-summary'),/opponent wins/);
  assert.equal(await a.innerText('#xpTotal'),'45');
  assert.equal(await b.innerText('#xpTotal'),'15');
  assert.equal(writes.at(-1),45);
  await a.click('#backToChapters');
  await a.click('.chapter');
  assert.equal(await a.inputValue('#guess'),'solo draft');
  await a.fill('#guess',await a.evaluate(()=>question().names[0]));
  await a.click('#check');
  assert.equal(await a.innerText('#xpTotal'),'58');
  assert.deepEqual(errors,[]);
});
