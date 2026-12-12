import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {source} from './database.js';

test('Leave stays full size through rapid dismissal, reopening and a round change',async t=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  t.after(()=>browser.close());
  const page=await browser.newPage();
  let answered=false;
  const opens=Date.now();
  await page.route('**/*',route=>{
    const req=route.request();
    if(req.isNavigationRequest())return route.fulfill({contentType:'text/html',body:source});
    const room={code:'ABCD1234',seat:1,names:['One','Two'],playlist:[8],seconds:25,
      deck:[79,80,81],results:answered?[[false,false]]:[],now:Date.now(),opens:answered?opens+10000:opens};
    return route.fulfill({json:req.url().endsWith('mapsy_duel')?room:[],headers:{'Access-Control-Allow-Origin':'*'}});
  });
  await page.goto('http://localhost/');
  await page.click('#skipNickname');
  await page.click('#duelButton');
  await page.waitForSelector('.duel');
  await page.waitForTimeout(400);
  const widths=await page.evaluate(async()=>{
    const sheet=document.querySelector('#quitMatch');
    const samples=[];
    for(let i=0;i<30;i++){
      if(i===0||i===5)document.querySelector('.duel .run-tools button').click();
      if(i===4)sheet.querySelector('button').click();
      await new Promise(requestAnimationFrame);
      if(sheet.open)samples.push(sheet.getBoundingClientRect().width/sheet.offsetWidth);
    }
    return samples;
  });
  assert.ok(widths.length>20&&widths.every(w=>Math.abs(w-1)<0.001),'Leave dialog changed scale');
  answered=true;
  await page.waitForSelector('.feedback',{timeout:5000});
  assert.equal(await page.isVisible('#quitMatch'),true);
  await page.click('#forfeit');
  await page.waitForSelector('.home');
});
