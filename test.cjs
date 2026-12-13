// Run against the offline bundle with Playwright and Chromium installed.
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
 try {
  const p=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',route=>route.request().url()==='http://localhost/' ?
    route.fulfill({contentType:'text/html',body:fs.readFileSync(process.argv[2]||'VayuSync.html')}):
    (errors.push(route.request().url()),route.abort()));
  await p.goto('http://localhost/');
  await p.context().setOffline(true);
  p.setDefaultTimeout(3500);
  const click=a=>p.locator('[data-action="'+a+'"]').click();
  const nav=a=>p.locator('nav a[href="#'+a+'"]').click();
  await p.waitForSelector('.dashboard');
  const checks=await p.evaluate(()=>{
    const pass=(values,step)=>audit({...sample('clean'),...values}).rows[step-1].pass;
    return {
      delay:[-151,-150,400,401,null].map(delay=>pass({delay},7)),
      tilt:[19,20,21].map(angle=>pass({angle},5)),
      shake:[2,3].map(shake=>pass({shake},3)),
      airflow:[2.99,3].map(inhale=>pass({inhale},8)),
      hold:[7.99,8].map(hold=>pass({hold},9))
    };
  });
  assert.deepEqual(checks,{
    delay:[false,true,true,false,null],tilt:[true,true,false],
    shake:[false,true],airflow:[false,true],hold:[false,true]
  });
  for(const width of [320,360,390,428,740,861,905,1024,1440]){
    await p.setViewportSize({width,height:844});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow at '+width);
  }
  await p.setViewportSize({width:390,height:844});
  for(const lang of ['1','2','0']){
    await p.selectOption('#lang',lang);
    await click('listen');
    await p.waitForFunction(()=>player && player.currentTime>0);
    await click('listen');
  }
  await nav('guide');await p.waitForSelector('.steps');await p.locator('summary').first().click();
  assert.equal(await p.locator('ol li').count(),12);
  await nav('practice');
  for(const [kind,result,tip] of [['late',92,'late'],['shake',92,'shake'],['short',92,'short'],['noise',null,'noise'],['clean',100,'clean'],['timing',null,'miss'],['timing',100,'clean']]){
    await click('choose:'+kind);await click('begin');
    await click('pause');
    assert(await p.evaluate(()=>Boolean(current.paused)));
    await click('pause');
    assert(await p.evaluate(()=>!current.paused));
    if(kind==='timing'&&result===100){
      await p.evaluate(()=>{current.start-=8000});
      await p.waitForSelector('.breathe');
      await click('tap');
    }
    await p.evaluate(()=>{current.start-=20100});
    await p.waitForSelector('.report');
    const read=await p.evaluate(()=>audit(sessions[0]));
    assert.equal(read.score,result);assert.equal(read.tip,tip);
    assert.equal(await p.locator('.check').count(),12);
    await nav('practice');
  }
  await nav('history');await p.waitForSelector('.records');assert.equal(await p.locator('.records button').count(),14);
  await click('report:0');
  assert.equal(await p.locator('.gauge strong').innerText(),'100%');
  await click('settings');await click('clear');await click('confirm:clear');
  await p.waitForSelector('.dashboard');assert.equal(await p.locator('.gauge').count(),0);
  await click('settings');await click('reset');await click('confirm:reset');
  assert.equal(await p.locator('.gauge strong').innerText(),'83%');
  assert.deepEqual(errors,[]);
  console.log('PASS: threshold boundaries, pause/resume, offline demo, 9 viewport widths, 3 audio languages, guide, 7 practice runs, history and reset');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
