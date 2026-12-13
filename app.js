const $=q=>document.querySelector(q), main=$('main'), modal=$('dialog');
const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const button=(action,label,cls='')=>`<button data-action="${action}" class="${cls}">${label}</button>`;
const titles={overview:['layout-dashboard','Overview'],practice:['audio-lines','Practice'],history:['history','History'],guide:['book-open','How to use']};
$('nav').innerHTML=Object.entries(titles).map(([id,[i,name]])=>`<a href="#${id}">${icon(i,18)}${name}</a>`).join('');
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon,16)));
let persistent=true;
function read(key,fallback){
  try {return JSON.parse(localStorage.getItem('vayu-'+key))??fallback}
  catch {persistent=false;return fallback}
}
function save(key,value){
  try {localStorage.setItem('vayu-'+key,JSON.stringify(value))}
  catch {persistent=false;notify('Storage unavailable. This session lasts until you close the page.')}
}
function examples(){
  const now=Date.now();
  return [10,11,9,10,8,9,7].map((count,i)=>{
    const s=sample('late');
    let d=new Date(now-15*60000); d.setDate(d.getDate()-i);
    return {...s,at:+d,example:true,delay:[620,530,690,570,790,750,840][i],
      hold:[6.2,9,5,7,4.5,6,3][i],shake:count<10?1:4,angle:count<9?30:8,inhale:count<8?2:3.6};
  });
}
let sessions=read('sessions',null);
if(!sessions){sessions=examples();save('sessions',sessions)}
let language=read('lang',0), period=7, kind='timing', current, frame, toast, player, playing=false;
const time=d=>new Date(d).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
const date=d=>new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric'});
function stamp(d){return (new Date(d).toDateString()===new Date().toDateString()?'Today':date(d))+' · '+time(d)}
function notify(text){
  $('#notice').textContent=text;clearTimeout(toast);toast=setTimeout(()=>$('#notice').textContent='',3800);
}
function gauge(score){
  return `<div class="gauge"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="53" stroke="#eaf0fc"/><circle cx="60" cy="60" r="53" pathLength="100" stroke-dasharray="${score??0} 100" stroke-linecap="round" stroke="currentColor"/></svg><strong>${score===null?'—':score+'<small>%</small>'}</strong><span>${score===null?'Retry':'Score'}</span></div>`;
}
function stats(s){
  const {count,score,rows}=audit(s);
  const delay=s.delay===null?'Retry':signed(s.delay)+' ms';
  return `<div class="stats">${gauge(score)}<div class="metrics">${[['list-checks','Steps passed',count+'/12',true],['activity',s.kind==='timing'?'Tap delay':'Press timing',delay,rows[6].pass],['timer','Breath hold',s.hold+' s',rows[8].pass]].map(([i,name,v,pass])=>`<div>${icon(i,17)}${name}<b class="${pass?'':'amber'}">${v}</b></div>`).join('')}</div></div>`;
}
function coach(s){
  const {tip}=audit(s);
  const wave=Array.from({length:76},(_,i)=>`<i style="height:${5+Math.round((.56+.44*Math.cos(i*.41))*(.55+.45*Math.sin(i*2.3))*32)}px;animation-delay:-${i*.07}s"></i>`).join('');
  return `<section class="card coach" data-tip="${tip}">
    <div class="row"><h2><span class="sq purple">${icon('audio-lines')}</span>Voice coach</h2>
    <label class="select" aria-label="Coach language">${icon('globe',16)}<select id="lang" aria-label="Coach language">${['English','हिन्दी','ಕನ್ನಡ'].map((name,i)=>`<option value="${i}" ${i===language?'selected':''}>${name}</option>`).join('')}</select>${icon('chevron-down',15)}</label></div>
    <p lang="${['en','hi','kn'][language]}">${tips[tip][language]}</p>
    <div class="player">${button('listen',icon('play',21),'round')}<div class="wave">${wave}</div><span>Listen</span></div>
  </section>`;
}
function chart(){
  const start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-period+1);
  const scores=sessions.filter(s=>s.at>=start && audit(s).score!==null).reverse();
  const days=new Map();
  for(const s of scores)days.set(new Date(s.at).toDateString(),s);
  const points=[...days.values()];
  const vals=points.map(s=>audit(s).score);
  const avg=Math.round(scores.reduce((sum,s)=>sum+audit(s).score,0)/scores.length);
  const low=Math.min(40,...vals), w=600,h=116;
  const coords=vals.map((n,i)=>[points.length===1?w/2:w*i/(points.length-1),h*(100-n)/(100-low)]);
  let path='';
  coords.forEach(([x,y],i)=>{
    if(!i){path='M'+x+','+y;return}
    const [px,py]=coords[i-1],mid=(px+x)/2;
    path+=` C${mid},${py} ${mid},${y} ${x},${y}`;
  });
  return `<section class="card progress">
  <div class="row"><h2><span class="sq">${icon('chart-spline')}</span>Technique progress</h2>
  <label class="select"><select id="range" aria-label="Chart range">${[7,14,30].map(n=>`<option value="${n}" ${period===n?'selected':''}>Last ${n} days</option>`).join('')}</select>${icon('chevron-down',15)}</label></div>
  ${!points.length?'<p>No scored sessions in this period.</p>':`
  <div class="legend"><i></i>Daily latest score <b>${avg}% average</b></div>
  <div class="plot">
  ${[100,80,60,40].map(n=>`<div class="line" style="top:${(100-n)/(100-low)*100}%"><span>${n}%</span></div>`).join('')}
  <svg viewBox="0 0 600 116" preserveAspectRatio="none"><defs><linearGradient id="blue" x2="0" y2="1"><stop stop-color="#478aff" stop-opacity=".25"/><stop offset="1" stop-color="#478aff" stop-opacity="0"/></linearGradient></defs><path d="${path} L600 116 L0 116Z" fill="url(#blue)"/><path d="${path}" vector-effect="non-scaling-stroke" stroke="#3169ff" stroke-width="3" fill="none"/></svg>
  ${coords.map(([x,y],i)=>`<button class="point ${i===vals.length-1?'last':''}" data-action="report:${sessions.indexOf(points[i])}" style="left:${x/w*100}%;top:${y/h*100}%" aria-label="${date(points[i].at)} · ${vals[i]}%"><b>${vals[i]}%</b></button>${i%Math.ceil(vals.length/7)===0?`<small style="left:${x/w*100}%">${period===7?new Date(points[i].at).toLocaleDateString('en',{weekday:'short'}):date(points[i].at)}</small>`:''}`).join('')}</div>`}
  </section>`;
}
function home(){
  const s=sessions[0];
  return `<div class="dashboard">
    <section class="hero">
      <div class="eyebrow">${icon('audio-lines',19)} Guided practice</div>
      <h1>Practice your<br><em>inhaler technique</em></h1>
      <p>Follow a 20-second guided session and<br class="wide"> get personalized feedback on each step.</p>
      <a href="#practice" class="primary">${icon('play',18)}Start practice</a>
    </section>
    <section class="card latest">
      <div class="row"><h2><span class="sq mint">${icon('activity')}</span>Last session</h2><span class="muted">${s?stamp(s.at):''}</span></div>
      ${s?stats(s)+button('report:0','View scorecard '+icon('arrow-right',17),'outline'):'<p>Finish a practice session to see your scorecard.</p>'}
    </section>
    ${chart()}
    ${s?coach(s):'<section class="card"><h2>Voice coach</h2><p>Complete your first practice for spoken feedback.</p></section>'}
    </div>`;
}
function heading(title,info){return `<div class="heading"><h1>${title}</h1><p>${info}</p></div>`}
function practice(){
  return `<div class="narrow">${heading('Choose a practice session','Tap along with the cue or watch a simulated example.')}
  <div class="options">${Object.entries(scenarios).map(([k,[name,description,i]])=>button('choose:'+k,`<span class="sq">${icon(i)}</span><span><b>${name}</b><small>${description}</small></span><i></i>`,kind===k?'selected':'')).join('')}</div>
  <div class="bottom"><span>${icon('timer',17)}20 seconds · No camera or mic needed</span>${button('begin','Begin session '+icon('arrow-right',18),'primary')}</div>
  <p class="hint">Use the on-screen trainer only. No medication or breath-holding is needed.</p></div>`;
}
function historyPage(){
  return `<div class="narrow">${heading('Session history','Review practice scores and see which steps to revisit.')}
    <section class="card records">${sessions.map((s,i)=>{
      const a=audit(s);
      return button('report:'+i,`<strong class="sq ${a.score===100?'mint':''}">${a.score===null?'—':a.score+'%'}</strong>
      <span><b>${s.example?'Sample session':scenarios[s.kind][0]}</b><small>${stamp(s.at)}</small></span><span class="muted">${a.score===null?'Retry':a.count+'/12 passed'}</span>${icon('chevron-right',18)}`);
    }).join('')||'<p>No sessions yet.</p>'}</section>
    <div class="bottom">${button('settings',icon('settings',18)+' Manage history')}<a class="primary" href="#practice">New practice ${icon('arrow-right',18)}</a></div></div>`;
}
function guide(){
  return `<div class="narrow">${heading('How to use VayuSync','A simulation for exploring inhaler technique. No real inhaler needed.')}
  <div class="steps">${[
    ['Choose a session','Select Tap challenge to test timing, or choose an example to watch a specific mistake. Tap Begin session.'],
    ['Follow the cues','Watch the shake and preparation. On the tap challenge, tap the blue trainer button once when “Inhale now” appears. You can also press Space. Let the remaining phases play out.'],
    ['Review and repeat','Open each scorecard to see 12 checks. Pick a coach language and press Play. Retry the challenge or compare with Textbook puff. Find past reports in History and use Print to save a PDF.']
  ].map(([t,p],i)=>`<div class="card"><span class="sq">0${i+1}</span><div><h2>${t}</h2><p>${p}</p></div></div>`).join('')}</div>
  <details class="card"><summary>What are the 12 checks?</summary><ol>${checklist.map(([n,d])=>`<li><b>${n}</b> · ${d}</li>`).join('')}</ol></details>
  <details class="card"><summary>How does scoring work?</summary><p>The proposed design compares a microphone’s spray timestamp with the start of inhalation and checks hand movement with a camera. Here, both streams are simulated. Only the tap relative to the visual cue is measured. The demo accepts −150 to +400 ms. A missing tap or unclear signal gives no score.</p><p>The score counts all 12 demo checks, including simulated prompts and logging. Coaching uses saved phrases. Audio in all three languages is included offline.</p></details>
  <p class="hint">For demonstration only. These thresholds are illustrative. Follow your clinician’s advice and your device instructions for actual use. Never take an extra dose to improve a score.</p>
  <a href="#practice" class="primary">Start practice ${icon('arrow-right',18)}</a></div>`;
}
function report(s){
  const a=audit(s);
  return `<div class="narrow report">
    <div class="row reporthead"><div><h1>Session scorecard</h1><p>${s.example?'Sample session':scenarios[s.kind][0]} · ${stamp(s.at)}</p></div>${button('print',icon('printer',18)+' Print / PDF','select')}</div>
    <div class="summary"><section class="card"><h2><span class="sq mint">${icon('activity')}</span>${a.score===null?'Retry needed':a.count===12?'All checks passed':'Session complete'}</h2>${stats(s)}</section>${coach(s)}</div>
    <div class="bottom"><a href="#practice">${icon('arrow-left',17)}Other sessions</a>${button('retry:'+s.kind,icon('rotate-ccw',18)+' Practice again','primary')}</div>
    <details class="card evidence"><summary>Timing & signal details</summary>
    <p>${s.kind==='timing'?'Tap delay = tap time − visual cue time. Only this interval uses your input.':'Simulated delay = spray time − inhale onset. The example combines airflow and hand motion.'}</p>
    <p>Inhale cue · 0 ms &nbsp; / &nbsp; ${s.kind==='timing'?'Tap':'Spray'} · ${s.delay===null?'Unavailable':signed(s.delay)+' ms'} &nbsp; / &nbsp; Target · −150 to +400 ms</p>
    <p>Simulated acoustic stream · 48 kHz, ${s.inhale} s inhale<br>Simulated vision stream · 30 fps, ${s.shake} shakes, ${s.angle}° tilt</p>
    </details>
    <section class="card checklist"><h2>12-step review</h2>${a.rows.map((r,i)=>`<div class="check"><span>${i+1}</span><b>${r.name}</b><small>${r.note}</small><strong class="${r.pass?'ok':'amber'}">${icon(r.pass?'circle-check':'circle-alert',16)}${r.pass?'Pass':r.pass===null?'Retry':'Missed'}</strong></div>`).join('')}</section>
    <p class="hint">VayuSync Pro · Simulated practice data, including prompts and reminders. This is not a medical assessment.</p></div>`;
}
function showDialog(title,html){
  modal.innerHTML=`<div class="row"><h2 id="dialogTitle">${title}</h2>${button('close',icon('x'),'close')}</div>${html}`;
  modal.querySelector('.close').ariaLabel='Close';modal.showModal();
}
function settings(){
  showDialog('Demo settings',`<p>Suhas Hiremath · Local demo</p><p>${persistent?'History is stored in this browser.':'Storage is unavailable. History lasts for this page only.'} No accounts, uploads, camera or microphone. Only the timing challenge measures your tap.</p>
  ${button('reset','Restore sample history','outline')}${button('clear','Clear history','outline')}`);
}
function setPlaying(on){
  playing=on;
  if(!$('.player'))return;
  $('.player').classList.toggle('playing',on);
  $('.player button').innerHTML=icon(on?'square':'play',on?17:21);
  $('.player button').ariaLabel=on?'Stop coach':'Play coach';
  $('.player span').textContent=on?'Stop':'Listen';
}
function stopAudio(){
  if(player){player.pause();player=null}

  setPlaying(false);
}
function listen(){
  if(playing){stopAudio();return}
  const tip=$('.coach').dataset.tip;
  const prefix=['','hi-','kn-'][language];
  player=new Audio('assets/voice/'+prefix+tip+'.mp3');
  player.onended=()=>setPlaying(false);
  setPlaying(true);
  player.play().catch(()=>{setPlaying(false);notify('Audio unavailable. Read the coach tip above.')});
}

const phases=[
 [0,'Prepare','Check the trainer and remove the cap.'],
 [1,'Shake','Watch the trainer move up and down.'],
 [6,'Exhale away','The trainer stays away from the mouth.'],
 [7,'Get ready','Watch for the inhale cue.'],
 [8,'Inhale now','The spray and inhale should align.'],
 [11.6,'Hold phase','Watch the simulated breath hold.'],
 [19.6,'Exhale slowly','Reviewing the session…']
];
// 20 seconds of screen time. The hold phase is a time-compressed illustration.
function start(){
  stopAudio();cancelAnimationFrame(frame);window.scrollTo(0,0);
  current={s:sample(kind),elapsed:0,start:performance.now(),paused:false,cue:null};
  main.innerHTML=`<section class="card capture">
    <div class="row"><span class="eyebrow">${icon('audio-lines',18)}${scenarios[kind][0]}</span>${button('exit',icon('x'),'close')}</div>
    <div class="track"><div></div></div>
    <div class="row muted"><span id="elapsed">0:00 / 0:20</span><span>Simulation</span></div>
    <div class="visual"><div class="halo"></div><div class="device"></div><b id="count"></b></div>
    <div aria-live="polite"><h1 id="cue"></h1><p id="instruction"></p></div>
    ${kind==='timing'?button('tap',icon('hand')+' Tap trainer','primary tap'):''}
    <div class="signals"><div>${icon('mic',16)}Acoustic<canvas width="580" height="74"></canvas></div><div>${icon('scan-face',16)}Vision<b id="vision"></b></div><div>${icon('activity',16)}${kind==='timing'?'Tap delay':'Press timing'}<b id="delay">—</b></div></div>
    <div class="controls">${button('pause',icon('pause',16)+' Pause')}${button('restart',icon('rotate-ccw',16)+' Restart')}</div>
  </section>`;
  $('.close').ariaLabel='Exit session';tick();
}
function tap(now=performance.now()){
  if(!current||kind!=='timing'||current.paused||current.s.delay!==null)return;
  const elapsed=(now-current.start)/1000;
  if(elapsed<7 || elapsed>=11.6)return;
  current.s.delay=Math.round(current.cue===null?elapsed*1000-8000:now-current.cue);
  $('.tap').textContent='Tap recorded';$('.tap').disabled=true;
}
function tick(){
  const c=current,s=c.s;
  const now=performance.now(),t=c.elapsed=(now-c.start)/1000;
  if(t>=20){
    s.at=Date.now();sessions.unshift(s);save('sessions',sessions);
    current=null;location.hash='report/'+s.at;return;
  }
  if(t>=8&&c.cue===null)c.cue=now;
  let phase=phases.length-1;
  while(phase>0&&t<phases[phase][0])phase--;
  if(phase!==c.phase){
    c.phase=phase;
    let [,title,help]=phases[phase];
    if(phase===1&&!s.shake){title='Shake skipped';help='No vertical movement in this example.'}
    if(kind==='timing'&&phase===4)help='Tap the trainer once at the start of this cue.';
    if(kind==='noise'&&phase===4)help='Background noise obscures the spray.';
    if(phase===5)help='Simulated countdown · no need to hold your breath.';
    $('#cue').textContent=title;$('#instruction').textContent=help;
    $('.visual').className='visual '+(phase===1&&s.shake?'shake':phase===4?'breathe':phase===5?'hold':'');
    if($('.tap'))$('.tap').disabled=![3,4].includes(phase)||s.delay!==null;
  }
  $('.track div').style.width=t*5+'%';
  $('#elapsed').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:20';
  $('#vision').textContent=phase===1?Math.floor(s.shake*(t-1)/5+.2)+' shakes':phase<3?'Tracking':s.angle+'° tilt';
  $('#delay').textContent=s.delay!==null&&(t>=8+s.delay/1000||kind==='timing')?signed(s.delay)+' ms':phase>4?'Retry':'—';
  const held=(t-11.6)*1.25;
  if(phase===5&&held>=s.hold)$('#instruction').textContent='The example stopped after '+s.hold+' seconds.';
  $('#count').textContent=phase===5?held>=s.hold?'Ended':Math.ceil(10-held):'';
  const ctx=$('canvas').getContext('2d');ctx.clearRect(0,0,580,74);
  ctx.beginPath();ctx.strokeStyle='#356bff';ctx.lineWidth=3;
  for(let x=0;x<580;x++){
    const u=t-(580-x)/240;
    const amp=kind==='noise'?29:Math.abs(u-8-(s.delay??99999)/1000)<.1?37:u>8&&u<11.6?20:5;
    ctx.lineTo(x,37+amp*Math.sin(112*u)*Math.cos(12*u));
  }
  ctx.stroke();frame=requestAnimationFrame(tick);
}
function route(){
  current=null;cancelAnimationFrame(frame);stopAudio();
  if(modal.open)modal.close();
  const [name,id]=location.hash.slice(1).split('/');
  const page=name==='report'&&/^\d+$/.test(id)&&sessions.some(s=>s.at===+id)?'report':Object.hasOwn(titles,name)?name:'overview';
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+(page==='report'?'history':page)?'page':'false'));
  main.innerHTML=page==='report'?report(sessions.find(s=>s.at===+id)):({overview:home,practice,history:historyPage,guide})[page]();
  if($('.player'))setPlaying(false);
  document.querySelectorAll('.options button').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('selected')));
  window.scrollTo(0,0);main.focus({preventScroll:true});
}
// Score initial contact, avoiding mobile click dispatch and finger-release latency.
document.addEventListener('pointerdown',e=>{
  if(e.isPrimary && e.button===0 && e.target.closest('.tap:enabled'))tap(e.timeStamp);
});
document.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(link&&link.hash===location.hash){route();return}
  const el=e.target.closest('[data-action]');if(!el)return;
  const [action,id]=el.dataset.action.split(':');
  switch(action){
    case 'settings':settings();break;
    case 'close':modal.close();break;
    case 'reset':case 'clear':
      showDialog('Replace practice history?',`<p>This removes all current sessions${action==='reset'?' and loads seven examples':''}.</p>${button('confirm:'+action,'Confirm','outline')}`);break;
    case 'confirm':
      sessions=id==='reset'?examples():[];save('sessions',sessions);modal.close();location.hash='overview';route();break;
    case 'report':location.hash='report/'+sessions[id].at;break;
    case 'listen':listen();break;
    case 'choose':
      kind=id;$('.selected').setAttribute('aria-pressed','false');$('.selected').classList.remove('selected');el.classList.add('selected');el.setAttribute('aria-pressed','true');break;
    case 'retry':kind=id;location.hash='practice';break;
    case 'begin':case 'restart':start();break;
    case 'exit':route();break;
    case 'tap':tap();break;
    case 'pause':
      if(current.paused){
        const extra=performance.now()-current.paused;
        current.start+=extra;if(current.cue!==null)current.cue+=extra;
        current.paused=false;el.innerHTML=icon('pause',16)+' Pause';tick();
      }else{
        cancelAnimationFrame(frame);current.paused=performance.now();
        el.innerHTML=icon('play',16)+' Resume';
      }
      $('.capture')?.classList.toggle('paused',!!current?.paused);break;
    case 'print':if(location.pathname.startsWith('/android_asset/'))location.href='vayusync://print';else window.print();break;
  }
});
document.addEventListener('keydown',e=>{
  if(e.code==='Space'&&current&&kind==='timing'&&!modal.open&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)tap(e.timeStamp)}
});
document.addEventListener('change',e=>{
  if(e.target.id==='range'){period=+e.target.value;$('.progress').outerHTML=chart()}
  if(e.target.id==='lang'){
    stopAudio();language=+e.target.value;save('lang',language);
    const p=$('.coach p');p.lang=['en','hi','kn'][language];p.textContent=tips[$('.coach').dataset.tip][language];
  }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&current&&!current.paused)$('[data-action=pause]').click()});
window.addEventListener('hashchange',route);
route();
