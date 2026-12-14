// Run with Playwright, Chromium and pdftotext. Requests other than the test documents fail.
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {execFileSync}=require('node:child_process');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'});
 try {
  const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const url='http://localhost/';
  const personal=fs.readFileSync(process.argv[2]||'VayuSync-Round1.html');
  const competition=fs.readFileSync('downloads/VayuSync-Competition.html');
  // Catch the startup regressions observed on WebView 66.
  for(const source of ['engine.js','app.js']){
    assert.doesNotMatch(fs.readFileSync(source,'utf8'),/\?\?|\?\.|catch\s*\{|Object\.hasOwn\(|\.replaceChildren\(/);
  }
  await p.addInitScript(()=>{
    delete Object.hasOwn;
    delete Element.prototype.replaceChildren;
  });
  await p.route('**/*',route=>{
    const dest=route.request().url();
    if(![url,url+'?competition=1',url+'anonymous'].includes(dest)){
      errors.push(dest);return route.abort();
    }
    return route.fulfill({contentType:'text/html',body:dest.endsWith('anonymous')?competition:personal});
  });
  await p.context().setOffline(true);
  p.setDefaultTimeout(5000);
  const click=a=>p.locator('[data-action="'+a+'"]').first().click();
  const nav=async a=>{await p.locator('nav a[href="#'+a+'"]').click();await p.waitForSelector('nav a[href="#'+a+'"][aria-current=page]')};
  const text=s=>p.locator(s).first().innerText();
  const stored=k=>p.evaluate(k=>JSON.parse(localStorage.getItem('vayu-'+k)),k);
  const save=async name=>{await p.fill('#displayName',name);await p.press('#displayName','Enter');await p.waitForSelector('dialog',{state:'hidden'})};
  const edit=async name=>{await click('settings');await click('edit');await save(name)};
  const checkFit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
  const pdf=async()=>execFileSync('pdftotext',['-','-'],{input:await p.pdf({format:'A4'}),encoding:'utf8'});
  await p.goto(url);
  await p.waitForSelector('#displayName');
  assert.equal(await text('#nameLabel'),'Guest');
  assert.equal(await p.locator('.avatar svg').count(),1);
  assert.equal(await p.evaluate(()=>sessions.length),0);
  assert.equal(await p.evaluate(()=>document.activeElement.id),'displayName');
  await p.fill('#displayName','    ');await p.press('#displayName','Enter');
  assert.match(await text('#nameError'),/Enter a name/);
  await p.keyboard.press('Tab');await p.keyboard.press('Tab');await p.keyboard.press('Enter');
  await p.waitForSelector('dialog',{state:'hidden'});
  await p.reload();assert.equal(await p.locator('dialog[open]').count(),0);
  await edit('  Mira   Test   Finch  ');
  assert.equal(await text('#nameLabel'),'Mira Test Finch');
  assert.equal(await text('.avatar'),'MF');
  await p.reload();assert.equal(await text('.avatar'),'MF');
  await click('settings');await click('edit');await p.fill('#displayName','Discard');await click('cancel');
  assert.equal(await text('#nameLabel'),'Mira Test Finch');
  for(const [name,letters] of [['दीपा मीरा','दीमी'],['ಕೀರ್ತಿ ಗೌಡ','ಕೀಗೌ'],['Zora','Z']]){
    await edit(name);assert.equal(await text('.avatar'),letters);
  }
  const html='<img src=x onerror=alert(1)>';
  await edit(html);await click('settings');
  assert.equal(await text('#profileName'),html);assert.equal(await p.locator('img').count(),0);
  await p.keyboard.press('Escape');
  await edit('M'.repeat(150));
  for(const width of [320,360,390,428,740,861,905,1024,1440]){
    await p.setViewportSize({width,height:740});await checkFit();
  }
  await p.setViewportSize({width:320,height:568});
  await edit('Private Finch');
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
  await click('begin');await click('pause');
  assert(await p.evaluate(()=>current.paused!==null));await click('pause');
  assert(await p.evaluate(()=>current.paused===null));
  await checkFit();
  await p.waitForSelector('.go');await p.keyboard.press('Space');
  await p.waitForSelector('.report');
  assert.match(await text('.outcome strong'),/^\+?\d+ ms$/);
  assert.doesNotMatch(await text('main'),/100%|12\/12|shake|hold|grade|verified/i);
  await click('begin');await p.locator('.tap').tap();await p.waitForSelector('.report');
  assert.match(await text('.outcome'),/Early/);
  assert.equal(await p.locator('.pairs strong').count(),2);
  assert.match(await text('.pairs'),/\+?\d+ ms[\s\S]*-\d+ ms/);
  await click('begin');await p.waitForSelector('.go');await p.waitForTimeout(480);await p.locator('.tap').tap();
  await p.waitForSelector('.report');assert.match(await text('.outcome'),/Late/);
  const output=await pdf();
  assert.match(output,/Screen timing only/);assert.doesNotMatch(output,/Private|Finch|12\/12|100%/);
  await click('begin');await p.waitForSelector('.report',{timeout:7000});
  assert.match(await text('.outcome'),/Missed · Retry/);
  const history=await stored('sessions');
  assert.equal(history.length,4);
  for(const s of history)assert.deepEqual(Object.keys(s).sort(),['at','delay','kind']);
  await nav('guide');await p.waitForSelector('.steps');
  for(const [kind,tip] of [['shake','shake'],['short','short'],['noise','noise'],['clean','clean'],['late','late']]){
    await nav('practice');await click('example:'+kind);await p.waitForSelector('.checklist');
    assert.equal(await p.locator('.coach').getAttribute('data-tip'),tip);
    assert.equal(await p.locator('.check').count(),12);
    assert.match(await text('main'),/Simulated example/);
    if(kind==='noise')assert.match(await text('.outcome'),/Retry/);
    await checkFit();
  }
  assert.match(await text('.outcome'),/\+720 ms/);
  const example=await pdf();
  assert.match(example,/Simulation only/);assert.doesNotMatch(example,/Private|Finch/);
  for(const lang of ['0','1','2']){
    await p.selectOption('#lang',lang);
    assert.equal(await p.locator('.coach p').getAttribute('lang'),['en','hi','kn'][lang]);
    await click('listen');await p.waitForFunction(()=>player && player.currentTime>0);
    await click('listen');
  }
  assert.deepEqual(await stored('sessions'),history);
  await edit('New User');await nav('history');
  assert.doesNotMatch(await text('.records'),/New User|Private/);
  await click('settings');await click('remove');
  assert.equal(await text('#nameLabel'),'Guest');assert.deepEqual(await stored('sessions'),history);
  assert.equal(await stored('lang'),2);
  await edit('Hidden Finch');
  const before=await p.evaluate(()=>JSON.stringify({...localStorage}));
  for(const dest of ['?competition=1','anonymous']){
    await p.goto(url+dest);await p.waitForSelector('.dashboard');await checkFit();
    assert.equal(await text('#nameLabel'),'Guest');
    assert.equal(await p.evaluate(()=>sessions.length),0);
    await click('settings');assert.equal(await p.locator('input,[data-action=edit]').count(),0);
    await click('close');await p.selectOption('#lang','1');await click('begin');
    await p.waitForSelector('.go');await p.keyboard.press('Space');await p.waitForSelector('.report');
    assert.equal(await p.evaluate(()=>JSON.stringify({...localStorage})),before);
  }
  await p.goto(url);assert.equal(await text('#nameLabel'),'Hidden Finch');
  await p.evaluate(()=>{const old=sample('late');save('sessions',[...sessions,{...old,at:123},{...old,at:456,example:false}])});
  await p.reload();await nav('history');
  assert.equal(await p.locator('.records').first().locator('button').count(),4);
  assert.equal(await p.locator('.records').last().locator('button').count(),2);
  await click('settings');await click('clear');await click('confirm');
  await p.waitForSelector('.dashboard');
  assert.deepEqual(await stored('sessions'),[]);assert.equal(await stored('profile'),'Hidden Finch');
  assert.equal(await stored('lang'),2);
  await p.evaluate(()=>localStorage.removeItem('vayu-profile'));
  await p.reload();await save('First Launch');assert.equal(await text('.avatar'),'FL');
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}}));
  await p.reload();await save('Memory Only');
  assert.match(await text('#storage'),/temporary/);assert.equal(await text('.avatar'),'MO');
  await click('begin');await p.waitForSelector('.go');await p.keyboard.press('Space');await p.waitForSelector('.report');
  assert.equal(await p.evaluate(()=>sessions.length),1);
  assert.deepEqual(errors,[]);
  console.log('PASS: offline profiles, 9 widths, keyboard and touch, 2 anonymous modes, storage failure, privacy, 5 examples, 3 voices, timing and threshold boundaries');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
