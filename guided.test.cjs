// Offline interaction checks for the temporary educator-guided screen workflow.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'});
 try{
 const p=await browser.newPage({viewport:{width:390,height:810},isMobile:true,hasTouch:true});
 const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
 await p.context().setOffline(true);p.setDefaultTimeout(7000);
 const file=n=>'file://'+path.resolve('downloads/VayuSync-'+n+'.html');
 const click=a=>p.locator('[data-action="'+a+'"]').first().click();
 const begin=async()=>{await click('guided-open');await p.waitForSelector('.guided-card')};
 const results=()=>p.locator('.guided .pairs strong').allInnerTexts();
 const reveal=async choice=>{await p.waitForSelector('[data-action="guided-confidence:3"]');assert.equal(await p.locator('.pairs strong').count(),0);await click('guided-confidence:'+choice);await p.waitForSelector('.guided-note')};
 const storage=()=>p.evaluate(()=>JSON.stringify({...localStorage}));
 const ensureFit=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 await p.goto(file('Round1'));await p.fill('#displayName','Fictional Demo');await p.press('#displayName','Enter');
 await p.evaluate(()=>{save('sessions',[{kind:'timing',at:1,delay:123}]);save('lang',2)});
 await p.reload();const before=await storage();
 await begin();assert.equal(await p.locator('.profile').isVisible(),false);
 await p.selectOption('#guidedLang','2');assert.equal(await p.locator('.guided-card p span').getAttribute('lang'),'kn');
 for(const w of [320,390,600,1024]){await p.setViewportSize({width:w,height:810});assert(await ensureFit())}
 await p.setViewportSize({width:390,height:810});await p.screenshot({path:'../judge/guided-setup.png'});
 await click('guided-start');await p.locator('.tap').tap();await reveal(3);
 assert.match(await p.locator('.guided-note').innerText(),/confidence and the screen result differ/);assert.equal(await p.locator('.guided-replay').count(),1);
 let first=await results();assert(parseInt(first[0])<0&&first[1]==='—');assert.equal(await p.locator('.guided-note p span').getAttribute('lang'),'kn');
 await click('guided-listen');await p.waitForFunction(()=>player&&player.currentTime>0);await click('guided-listen');assert.equal(await p.evaluate(()=>playing),false);
 await p.selectOption('#guidedLang','1');assert.equal(await p.locator('.guided-note p span').getAttribute('lang'),'hi');
 await click('guided-start');await p.waitForSelector('.go');await p.waitForTimeout(540);await p.locator('.tap').tap();await reveal(1);
 let vals=await results();assert.deepEqual(vals.slice(0,1),first.slice(0,1));assert(parseInt(vals[1])>400);assert.match(await p.locator('h1').innerText(),/Practice complete/);
 assert(await ensureFit());await p.screenshot({path:'../judge/guided-pair.png'});
 const expected=await p.evaluate(()=>guided.quiz==='early'?'tap':'cue');await click('guided-answer:'+expected);assert.equal(await p.evaluate(()=>guided.answer),expected);assert.equal(await p.locator('.guided-quiz [data-action^=guided-answer]').count(),0);await p.locator('.guided-quiz').screenshot({path:'../judge/guided-quiz.png'});assert.equal(await storage(),before);
 assert.equal(await p.evaluate(()=>sessions.length),1);
 await click('guided-help');assert.match(await p.locator('h1').innerText(),/Show the learner/);
 await p.screenshot({path:'../judge/guided-human.png'});await click('guided-new');assert.equal(await p.locator('#guidedLang').inputValue(),'1');
 await click('guided-start');await p.waitForSelector('.tap');await p.waitForSelector('.guided-card',{timeout:8500});
 assert.equal((await results())[0],'Retry');
 await click('guided-start');await p.waitForSelector('.go');await p.locator('.tap').tap();await reveal(4);
 assert.match(await p.locator('h1').innerText(),/Retry needed/);assert.match(await p.locator('.guided-card').innerText(),/Comparison unavailable/);
 await p.screenshot({path:'../judge/guided-retry.png'});assert.equal(await storage(),before);
 await click('guided-exit');await p.waitForSelector('.dashboard');assert.equal(await p.locator('#nameLabel').innerText(),'Fictional Demo');
 await p.goto(file('Competition'));await begin();assert.equal(await p.locator('.pill').innerText(),'Anonymous');
 await click('guided-start');await p.locator('.tap').tap();await reveal(2);
 await click('guided-start');await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden});
 await p.waitForSelector('.guided-card');assert.equal((await results())[1],'Retry');
 await p.reload();await p.waitForSelector('.guided-card');assert.match(await p.locator('h1').innerText(),/Educator-led practice/);
 assert.equal(await p.evaluate(()=>guided.attempts.length),0);assert.equal(await p.evaluate(()=>sessions.length),0);assert.equal(await p.locator('.profile').isVisible(),false);
 await click('guided-exit');await p.waitForSelector('.dashboard');await p.locator('nav a[href="#practice"]').click();await click('example:late');await p.waitForSelector('.outcome');assert.equal(await p.locator('.outcome strong').innerText(),'+720 ms');
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
 console.log('PASS: private guided setup, 4 widths, 3 languages, early and late attempts, confidence before reveal, game replay, independent teach-back, example audio, handoff, missed cue, interrupted attempt, reset/reload, personal data isolation, anonymous mode, simulation separation; no HTTP requests');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
