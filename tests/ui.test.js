import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { source } from './database.js';

async function practice(t, options) {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  t.after(()=>browser.close());
  const page = await browser.newPage(options);
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  t.after(()=>assert.deepEqual(errors,[]));
  await page.route('**/*', route=>route.fulfill(route.request().isNavigationRequest()
    ? {contentType:'text/html', body:source}
    : {json:[], headers:{'Access-Control-Allow-Origin':'*'}}));
  await page.goto('http://localhost/');
  return page;
}

test('chapter previews follow keyboard and pointer without starting a run', async t=>{
  const page=await practice(t,{viewport:{width:1280,height:800},colorScheme:'light'});
  await page.click('#nickSubmit');
  assert.equal(await page.getAttribute('#nickname','aria-invalid'),'true');
  await page.fill('#nickname','Mira');
  await page.click('.label-toggle');
  assert.equal(await page.inputValue('#nickname'),'Mira');
  await page.click('#nickSubmit');
  await page.mouse.move(0,0);
  await page.hover('[data-preview="3"] + .chapter');
  assert.equal(await page.locator('.preview-dot').count(),8);
  await page.mouse.move(0,0);
  await page.keyboard.press('Tab');
  await page.focus('[data-preview="4"] + .chapter');
  assert.ok(await page.locator('.state.selected').count()>1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.state.selected').count(),0);
  assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(key=>key.startsWith('fieldatlas2.run'))),false);
  await page.click('[data-subject="History"]');
  await page.hover('.chapter');
  assert.equal(await page.locator('.preview-dot').count(),3);
  const map=await page.locator('#atlas').boundingBox();
  await page.click('.chapter');
  assert.deepEqual(await page.locator('#atlas').boundingBox(),map);
  assert.equal(await page.locator('.preview-dot').count(),0);
  assert.ok(await page.isVisible('#guess'));
  await page.fill('#guess','draft');
  await page.click('.label-toggle');
  assert.equal(await page.inputValue('#guess'),'draft');
  await page.click('#themeToggle');
  await page.reload();
  assert.equal(await page.getAttribute('html','data-theme'),'dark');
  await page.click('.chapter');
  assert.equal(await page.inputValue('#guess'),'draft');
});

test('touch previews, labels and map answers work with reduced motion', async t=>{
  const page=await practice(t,{
    viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'
  });
  await page.tap('#skipNickname');
  await page.tap('[data-preview="3"]');
  assert.equal(await page.locator('.preview-dot').count(),8);
  await page.tap('[aria-label="Zoom in"]');
  await page.tap('.label-toggle');
  assert.equal(await page.getAttribute('[data-preview="3"]','aria-pressed'),'true');
  assert.equal(await page.textContent('#zoomLevel'),'125%');
  await page.tap('[data-preview="3"] + .chapter');
  assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
  const box=await page.locator('#atlas').boundingBox();
  await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  assert.ok(await page.isEnabled('#check'));
  await page.tap('#check');
  assert.ok(await page.isVisible('.target-ring'));
  assert.doesNotMatch(await page.innerText('.feedback'),/green|blue/i);
  await page.tap('.inspect');
  assert.notEqual(await page.textContent('#zoomLevel'),'100%');
  await page.click('.brand');
  for(const width of [320,375,425,768,861,1024]){
    await page.setViewportSize({width,height:780});
    const overflow=await page.evaluate(()=>{
      document.documentElement.style.fontSize='200%';
      return document.documentElement.scrollWidth-innerWidth;
    });
    assert.equal(overflow,0,'Overflow at '+width);
  }
});

test('subject underline follows the active tab and list motion respects reduced motion', async t=>{
  const page=await practice(t,{viewport:{width:1280,height:800}});
  await page.fill('#nickname','Mira');
  await page.click('#nickSubmit');
  const switchTo=subject=>page.evaluate(subject=>{
    document.querySelector('[data-subject="'+subject+'"]').click();
    return {
      line:document.querySelector('.subject-line').getAnimations().map(a=>a.transitionProperty),
      delays:[...document.querySelectorAll('.chapters .chapter-row')].flatMap(row=>
        row.getAnimations().map(a=>a.effect.getTiming().delay))
    };
  },subject);
  const aligned=async()=>{
    const tab=await page.locator('#subject [aria-pressed=true]').boundingBox();
    const line=await page.locator('.subject-line').boundingBox();
    assert.ok(Math.abs(tab.x-line.x)<1 && Math.abs(tab.width-line.width)<1);
    assert.ok(Math.abs(tab.y+tab.height-line.y-1)<1);
  };
  await aligned();
  assert.deepEqual(await switchTo('History'),{line:['transform'],delays:[0,70]});
  await page.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished)));
  await aligned();
  await page.emulateMedia({reducedMotion:'reduce',colorScheme:'dark'});
  await page.setViewportSize({width:375,height:812});
  await page.waitForFunction(()=>Math.abs(document.querySelector('.subject-line').getBoundingClientRect().left-
    document.querySelector('#subject [aria-pressed=true]').getBoundingClientRect().left)<1);
  await aligned();
  assert.deepEqual(await switchTo('Geography'),{line:[],delays:[]});
  await aligned();
});

test('advancing a quiz never adds viewport scrollbars during entry', async t=>{
  const page=await practice(t,{viewport:{width:1280,height:800},colorScheme:'dark'});
  await page.fill('#nickname','Mira');
  await page.click('#nickSubmit');
  await page.click('.chapter');
  await page.click('button[onclick="grade(true)"]');
  const overflow=await page.evaluate(async()=>{
    advance();
    const root=document.documentElement;
    const frames=[];
    do {
      frames.push([root.scrollWidth-innerWidth,root.scrollHeight-innerHeight]);
      await new Promise(requestAnimationFrame);
    } while(document.querySelector('.practice').getAnimations().length);
    return frames.filter(([x,y])=>x>0||y>0);
  });
  assert.deepEqual(overflow,[]);
});

test('a taken leaderboard name can be retried without saving a failed join',async t=>{
  const page=await practice(t,{});
  await page.route('**/mappy_sync',route=>route.fulfill({
    status:409,json:{code:'23505'},headers:{'Access-Control-Allow-Origin':'*'}
  }));
  await page.fill('#nickname','Mira');
  await page.check('#joinByDefault');
  await page.click('#nickSubmit');
  await page.waitForSelector('#nickError');
  assert.match(await page.textContent('#nickError'),/taken/);
  assert.equal(await page.evaluate(()=>localStorage.getItem('fieldatlas2.player')),null);
  await page.unroute('**/mappy_sync');
  await page.fill('#nickname','Mira2');
  await page.click('#nickSubmit');
  await page.waitForSelector('#xpButton');
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('fieldatlas2.player')).name),'Mira2');
});

test('joining later with a taken name keeps XP private until retry succeeds',async t=>{
  const page=await practice(t,{});
  await page.fill('#nickname','Mira');
  await page.click('#nickSubmit');
  await page.click('#xpButton');
  await page.route('**/mappy_sync',route=>route.fulfill({
    status:409,json:{code:'23505'},headers:{'Access-Control-Allow-Origin':'*'}
  }));
  await page.click('#joinBoard');
  await page.waitForSelector('#nickError');
  const profile=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('fieldatlas2.player')));
  assert.equal((await profile()).joined,false);
  await page.unroute('**/mappy_sync');
  await page.fill('#nickname','Mira2');
  await page.click('#nickSubmit');
  await page.waitForSelector('#nicknameBox',{state:'hidden'});
  assert.equal((await profile()).joined,true);
});

test('solo timers repair old saves and practice mode follows the run',async t=>{
  const page=await practice(t,{viewport:{width:375,height:800}});
  await page.click('#skipNickname');
  await page.evaluate(()=>{
    save('settings',{seconds:1e31,shuffle:false});
    save('run3',{...fresh(3),limit:1e34,remaining:1e34});
  });
  await page.reload();
  assert.equal(await page.locator('#seconds').count(),0);
  await page.click('[data-preview="3"] + .chapter');
  assert.equal(await page.evaluate(()=>session.limit),25000);
  assert.match(await page.innerText('#clock strong'),/^2[0-5]s$/);
  await page.click('[data-mode=identify]');
  await page.fill('#guess',await page.evaluate(()=>question().names[0]));
  await page.click('#check');
  assert.equal(await page.innerText('#xpTotal'),'0');
  await page.click('.feedback .primary');
  await page.waitForSelector('#guess');
  await page.click('[data-mode=locate]');
  await page.click('button[onclick="grade(true)"]');
  await page.click('.feedback .primary');
  assert.equal(await page.getAttribute('[data-mode=locate]','aria-pressed'),'true');
  await page.reload();
  await page.click('[data-preview="3"] + .chapter');
  assert.equal(await page.getAttribute('[data-mode=locate]','aria-pressed'),'true');
});

test('reveals and retries give no XP and restarts share a daily question limit',async t=>{
  const page=await practice(t,{});
  await page.click('#skipNickname');
  const scores=await page.evaluate(()=>{
    settings.timed=false;
    settings.shuffle=false;
    const answer=()=>{ $('#guess').value=question().names[0];grade(false);return player.xp };
    start(1);
    grade(true);
    advance();
    previousQuestion();
    const totals=[answer()];
    for(let i=0;i<3;i++){
      session=fresh(1);
      play(true);
      totals.push(answer());
    }
    totals.push(awardXP(bank[0],{}));
    return totals;
  });
  assert.deepEqual(scores,[0,15,28,28,0]);
});

test('top three ranked players have accessible medals, then numeric ranks',async t=>{
  const page=await practice(t,{viewport:{width:320,height:720}});
  await page.route('**/mappy_board',route=>route.fulfill({
    json:[40,30,20,10,0].map(xp=>({id:String(xp),name:'LongLeaderboardName',xp})),
    headers:{'Access-Control-Allow-Origin':'*'}
  }));
  await page.click('#skipNickname');
  await page.click('#xpButton');
  await page.waitForSelector('#rankList li');
  assert.deepEqual(await page.locator('.rank[role=img]').evaluateAll(rows=>rows.map(el=>el.title)),['Gold · 1st place','Silver · 2nd place','Bronze · 3rd place']);
  assert.equal(await page.locator('.rank').last().innerText(),'4');
  assert.ok(await page.locator('#rankList').evaluate(el=>el.scrollWidth<=el.clientWidth));
});
