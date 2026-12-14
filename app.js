const $=q=>document.querySelector(q), main=$('main'), modal=$('dialog');
const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const button=(action,label,cls='')=>`<button data-action="${action}" class="${cls}">${label}</button>`;
const titles={overview:['layout-dashboard','Overview'],practice:['audio-lines','Practice'],history:['history','History'],guide:['book-open','How to use']};
$('nav').innerHTML=Object.entries(titles).map(([id,[i,name]])=>`<a href="#${id}">${icon(i,18)}${name}</a>`).join('');
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon,16)));
const anonymousMode=document.documentElement.dataset.competition==='true' ||
  new URLSearchParams(location.search).get('competition')==='1';
let persistent=!anonymousMode;
function storageWarning(){
  persistent=false;
  $('#storage').hidden=false;
  $('#storage').textContent='Storage unavailable. Changes are temporary and will be lost when this page closes.';
}
function read(key,fallback){
  if(anonymousMode)return fallback;
  try{
    const value=JSON.parse(localStorage.getItem('vayu-'+key));
    return value==null ? fallback : value;
  }
  catch(error){storageWarning();return fallback}
}
function save(key,value){
  if(anonymousMode)return;
  try{localStorage.setItem('vayu-'+key,JSON.stringify(value))}
  catch(error){storageWarning()}
}
// A missing key prompts once. An empty string represents an explicit guest choice.
let profile=read('profile',null);
if(typeof profile!=='string')profile=null;
const stored=read('sessions',[]);
let sessions=Array.isArray(stored)?stored.filter(s=>s && Object.prototype.hasOwnProperty.call(scenarios,s.kind) &&
  Number.isFinite(s.at) && (s.delay===null || Number.isFinite(s.delay))):[];
let language=read('lang',0), current, frame, toast, player, playing=false;
if(![0,1,2].includes(language))language=0;
const time=d=>new Date(d).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
const date=d=>new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric'});
function stamp(d){return (new Date(d).toDateString()===new Date().toDateString()?'Today':date(d))+' · '+time(d)}
function notify(text){
  $('#notice').textContent=text;clearTimeout(toast);toast=setTimeout(()=>$('#notice').textContent='',3800);
}
const person='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/></svg>';
function initials(name){
  const words=name.split(' ');
  const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'});
  const initial=w=>segmenter.segment(w)[Symbol.iterator]().next().value.segment.toUpperCase();
  return initial(words[0])+(words.length>1?initial(words[words.length-1]):'');
}
function syncProfile(){
  const label=profile||'Guest';
  $('#nameLabel').textContent=label;
  $('.profile').title=label;
  $('.profile').setAttribute('aria-label','Profile & settings · '+label);
  if(profile && Intl.Segmenter)$('.avatar').textContent=initials(profile);
  else $('.avatar').innerHTML=person;
  if(anonymousMode){
    $('.pill').textContent='Anonymous';
    document.documentElement.dataset.competition='true';
  }
}
function showDialog(title,html){
  modal.innerHTML=`<div class="row"><h2 id="dialogTitle">${title}</h2>${button('close',icon('x'),'close')}</div>${html}`;
  modal.querySelector('.close').setAttribute('aria-label','Close');
  if(!modal.open)modal.showModal();
}
function settings(){
  if(current&&!current.paused)$('[data-action=pause]').click();
  stopAudio();
  showDialog('Profile &amp; settings',`<h3 id="profileName"></h3>
    ${anonymousMode?'<p>Anonymous competition mode. Names are disabled. Attempts and language stay in memory only.</p>':
    `<p>${persistent?'Your optional name stays on this device.':'Storage unavailable. Changes are temporary.'} Reports and history omit names.</p>
    ${button('edit','Edit name','outline')}${profile?button('remove','Remove name','outline'):''}`}
    ${button('clear','Clear history','outline')}`);
  $('#profileName').textContent=profile||'Guest';
  modal.querySelector('.close').focus();
}
function commitName(value){
  profile=value;save('profile',value);syncProfile();modal.close();
  notify(persistent?(value?'Name saved':'Using guest mode'):'Storage unavailable. Changes are temporary.');
}
function nameForm(first=false){
  if(anonymousMode)return;
  showDialog(first?'What should we call you?':'Edit display name',`
    <p id="help">Optional · ${persistent?'Saved only on this device.':'Storage unavailable. Changes are temporary.'} Never included in reports.</p>
    <form autocomplete="off">
      <label for="displayName">Display name</label>
      <input id="displayName" dir="auto" autocomplete="off" aria-describedby="help nameError">
      <span id="nameError" role="alert"></span>
      <button class="primary" type="submit">Save</button>
      <button type="button" class="outline" data-action="${first?'guest':'cancel'}">${first?'Continue as guest':'Cancel'}</button>
    </form>`);
  const field=$('#displayName');
  field.value=profile||'';field.focus();
  modal.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    const name=field.value.trim().replace(/\s+/gu,' ');
    if(!name || name.length>256){
      field.setAttribute('aria-invalid','true');
      $('#nameError').textContent=name?'Please use a shorter display name.':'Enter a name or continue without saving.';
      field.focus();return;
    }
    commitName(name);
  };
}
modal.addEventListener('close',()=>{
  if(profile===null&&!anonymousMode){profile='';save('profile','')}
  modal.textContent='';
});
const timingText=s=>s.delay===null?'No tap':signed(s.delay)+' ms';
const taps=()=>sessions.filter(isTap);
function comparison(list){
  const pair=list.filter(s=>s.delay!==null).slice(0,2).reverse();
  return `<section class="card latest">
    <h2><span class="sq mint">${icon('activity')}</span>Compare taps</h2>
    <div class="pairs">${[0,1].map(i=>`<div><small>${i?'Second':'First'} tap</small>
      <strong>${pair[i]?timingText(pair[i]):'—'}</strong>
      <small>${pair[i]?tapLabel(pair[i].delay):'Waiting'}</small></div>`).join('')}</div>
    <p>${pair.length===2?'Last two recorded taps · '+Math.abs(Math.abs(pair[0].delay)-Math.abs(pair[1].delay))+' ms '+(Math.abs(pair[0].delay)===Math.abs(pair[1].delay)?'change in distance from cue.':Math.abs(pair[0].delay)>Math.abs(pair[1].delay)?'closer to the cue.':'farther from the cue.'):'Tap twice in separate rounds to compare. Misses stay in history.'}</p>
    <a href="#history" class="outline">View history ${icon('arrow-right',16)}</a>
  </section>`;
}
function coach(s){
  const {tip}=audit(s);
  const wave=Array.from({length:76},(_,i)=>`<i style="height:${5+Math.round((.56+.44*Math.cos(i*.41))*(.55+.45*Math.sin(i*2.3))*32)}px;animation-delay:-${i*.07}s"></i>`).join('');
  return `<section class="card coach" data-tip="${tip}">
    <div class="row"><h2><span class="sq purple">${icon('audio-lines')}</span>Example audio</h2>
    <label class="select" aria-label="Coach language">${icon('globe',16)}<select id="lang" aria-label="Coach language">${['English','हिन्दी','ಕನ್ನಡ'].map((name,i)=>`<option value="${i}" ${i===language?'selected':''}>${name}</option>`).join('')}</select>${icon('chevron-down',15)}</label></div>
    <p lang="${['en','hi','kn'][language]}">${tips[tip][language]}</p>
    <div class="player">${button('listen',icon('play',21),'round')}<div class="wave">${wave}</div><span>Listen</span></div>
  </section>`;
}
function home(){
  return `<div class="dashboard">
    <section class="hero">
      <div class="eyebrow">${icon('hand',18)} Screen challenge</div>
      <h1>Did the press and<br><em>the breath line up?</em></h1>
      <p>Try the timing idea. Tap when the cue turns blue. Only screen timing is measured.</p>
      ${button('begin',icon('play',18)+'Start tap challenge','primary')}
    </section>
    ${comparison(taps())}
    <section class="card preview">
      <h2><span class="sq">${icon('chart-spline')}</span>Simulated example</h2>
      <p>Imagine a trainer release 720 ms after breath onset.</p>
      <div class="timeline"><span>Breath onset</span><b>+720 ms</b><span>Late press</span></div>
      <a class="outline" href="#example/late">Explore simulation ${icon('arrow-right',16)}</a>
    </section>
    ${coach(sample('late'))}
    </div>`;
}
function heading(title,info){return `<div class="heading"><h1>${title}</h1><p>${info}</p></div>`}
function practice(){
  return `<div class="narrow">${heading('Tap challenge','Screen only. No medication, trainer or breathing exercise needed.')}
    ${button('begin','Start tap challenge '+icon('arrow-right',18),'primary')}
    <h2 class="sub">Simulated examples</h2><p>These scripted cases stay out of tap history.</p>
    <div class="options">${Object.entries(scenarios).filter(([k])=>k!=='timing').map(([k,[name,description,i]])=>
      button('example:'+k,`<span class="sq">${icon(i)}</span><span><b>${name}</b><small>${description}</small></span>`)).join('')}</div></div>`;
}
function historyPage(){
  const rows=items=>`<section class="card records">${items.map(s=>
    button('report:'+s.at,`<span><b>${isTap(s)?'Screen tap':'Simulated example'}</b><small>${stamp(s.at)}</small></span>
    <span class="muted">${isTap(s)?timingText(s):scenarios[s.kind][0]}</span>${icon('chevron-right',18)}`)).join('')||'<p>No attempts yet.</p>'}</section>`;
  const archived=sessions.filter(s=>!isTap(s));
  return `<div class="narrow">${heading('Tap history','Device attempts are anonymous. A tap cannot measure a breath.')}
    ${rows(taps())}${archived.length?'<h2 class="sub">Archived simulations</h2>'+rows(archived):''}
    <div class="bottom">${button('settings',icon('settings',18)+' Settings')}${button('begin','Try a tap','primary')}</div></div>`;
}
function guide(){
  return `<div class="narrow">${heading('How to use VayuSync','Use only the screen. No medicine, inhaler or breath-holding needed.')}
  <div class="steps">${[
    ['Wait for the cue','Start the tap challenge. The button says Wait, then turns blue and says Tap now. Tap once, or press Space.'],
    ['Compare two taps','Negative means before the cue. Positive means after. Try again to compare distances from the cue. A missed tap gives Retry.'],
    ['Explore a simulated case','Open Practice → Late press. Choose English, Hindi or Kannada and play the recorded example. Use Print / PDF for a nameless report.']
  ].map(([t,p],i)=>`<div class="card"><span class="sq">0${i+1}</span><div><h2>${t}</h2><p>${p}</p></div></div>`).join('')}</div>
  <details class="card"><summary>What does the game measure?</summary><p>Tap time minus visual cue time. The game window of −150 to +400 ms is illustrative. Rendering and input latency affect it. No camera, microphone or clinical measurement is involved.</p></details>
  <details class="card"><summary>What could a future trainer do?</summary><p>We would test whether a phone can distinguish a drug-free trainer release from breath onset. Hand movement alone cannot prove release. If either signal is unclear, the learner should see why and retry.</p></details>
  ${button('begin','Start tap challenge','primary')}</div>`;
}
function report(s){
  const real=isTap(s);
  const head=`<div class="row reporthead"><div><h1>${real?'Screen tap':'Simulated example'}</h1><p>${real?stamp(s.at):scenarios[s.kind][0]+' · Scripted data'}</p></div>
    ${button('print',icon('printer',18)+' Print / PDF','select')}</div>`;
  if(real)return `<div class="narrow report">${head}
    <div class="summary"><section class="card outcome"><h2>${tapLabel(s.delay)}</h2><strong>${timingText(s)}</strong>
      <p>${s.delay===null?'No interval recorded. Try again.':'Tap time minus screen cue time. Negative is early, positive is late.'}</p>
      ${button('begin',icon('rotate-ccw',18)+'Try again','primary')}</section>
      ${comparison(taps().filter(x=>x.at<=s.at))}</div>
    <p class="hint">Screen timing only · Illustrative game window −150 to +400 ms. No breath, release or inhaler technique was measured.</p></div>`;
  const a=audit(s);
  return `<div class="narrow report">${head}
    <p class="disclosure">Simulation only · No sensors were used. All values and checks below are fictional.</p>
    <div class="summary"><section class="card outcome"><h2>${s.delay===null?'Release unclear':'Example interval'}</h2>
      <strong>${s.delay===null?'Retry':timingText(s)}</strong>
      <p>${s.delay===null?'A clear release signal is missing. No interval can be estimated.':'Scripted release time minus scripted breath onset. Illustrative thresholds only.'}</p>
      <a class="outline" href="#practice">Other examples</a></section>${coach(s)}</div>
    <section class="card checklist"><h2>Simulated walkthrough</h2>${a.rows.map((r,i)=>`<div class="check"><span>${i+1}</span><b>${r.name}</b><small>${r.note}</small><strong class="${r.pass?'ok':'amber'}">${r.pass?r.note==='Simulated prompt'?'Prompt':'In range':r.pass===null?'Retry':'Outside'}</strong></div>`).join('')}</section></div>`;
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

// Use one monotonic clock. For early taps wait for the actual cue frame before calculating.
function start(){
  $('#notice').textContent='';stopAudio();cancelAnimationFrame(frame);window.scrollTo(0,0);
  current={start:performance.now(),wait:1600+Math.random()*900,paused:null,cue:null,input:null};
  main.innerHTML=`<section class="card capture">
    <div class="row"><span class="eyebrow">${icon('hand',18)} Screen timing</span>${button('exit',icon('x'),'close')}</div>
    <h1 id="cue" aria-live="polite">Get ready</h1><p>Press once when the button turns blue.</p>
    ${button('tap',icon('hand',38)+'Wait','tap')}
    <p>Tap or press Space · No breathing required</p>
    <div class="controls">${button('pause',icon('pause',16)+' Pause')}${button('restart',icon('rotate-ccw',16)+' Restart')}</div>
  </section>`;
  $('.close').setAttribute('aria-label','Exit challenge');
  $('.tap').focus({preventScroll:true});tick();
}
function tap(now=performance.now()){
  if(!current||current.paused!==null||current.input!==null||modal.open)return;
  current.input=now;
  if(current.cue===null)$('#cue').textContent='Tap recorded';
}
function tick(){
  const c=current, now=performance.now();
  if(now-c.start>=c.wait && c.cue===null){
    c.cue=now;
    $('.tap').classList.add('go');
    $('.tap').textContent='Tap now';
    $('#cue').textContent='Go';
  }
  if(c.cue!==null && (c.input!==null||now-c.cue>=2500)){
    const delay=c.input===null||c.input-c.cue>=2500?null:Math.round(c.input-c.cue);
    const s={kind:'timing',at:Date.now(),delay};
    sessions.unshift(s);save('sessions',sessions);
    current=null;location.hash='report/'+s.at;return;
  }
  frame=requestAnimationFrame(tick);
}
function pause(el){
  const c=current;
  if(!c)return;
  if(c.paused!==null){
    const extra=performance.now()-c.paused;
    c.start+=extra;
    if(c.cue!==null)c.cue+=extra;
    if(c.input!==null)c.input+=extra;
    c.paused=null;
    el.innerHTML=icon('pause',16)+' Pause';
    $('.tap').disabled=false;$('.tap').focus();tick();
  }else{
    cancelAnimationFrame(frame);c.paused=performance.now();
    el.innerHTML=icon('play',16)+' Resume';$('.tap').disabled=true;
  }
}
function route(){
  current=null;cancelAnimationFrame(frame);stopAudio();
  if(modal.open)modal.close();
  const [name,id]=location.hash.slice(1).split('/');
  const example=name==='example'&&Object.prototype.hasOwnProperty.call(scenarios,id)&&id!=='timing';
  const saved=name==='report'&&sessions.find(s=>s.at===+id);
  const page=example?'practice':saved?'history':Object.prototype.hasOwnProperty.call(titles,name)?name:'overview';
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+page?'page':'false'));
  main.innerHTML=example?report(sample(id)):saved?report(saved):({overview:home,practice,history:historyPage,guide})[page]();
  if($('.player'))setPlaying(false);
  window.scrollTo(0,0);main.focus({preventScroll:true});
}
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
    case 'close':case 'cancel':modal.close();break;
    case 'guest':case 'remove':commitName('');break;
    case 'edit':nameForm();break;
    case 'clear':
      showDialog('Clear history?',`<p>Remove all taps and archived simulations? Your profile and language will stay.</p>${button('confirm','Confirm','outline')}${button('cancel','Cancel','outline')}`);break;
    case 'confirm':
      sessions=[];save('sessions',sessions);modal.close();location.hash='overview';route();break;
    case 'report':case 'example':location.hash=action+'/'+id;break;
    case 'listen':listen();break;
    case 'begin':case 'restart':start();break;
    case 'exit':route();break;
    case 'tap':tap();break;
    case 'pause':pause(el);break;
    case 'print':if(location.pathname.startsWith('/android_asset/'))location.href='vayusync://print';else window.print();break;
  }
});
document.addEventListener('keydown',e=>{
  if((e.code==='Space'||e.key==='Enter')&&current&&!modal.open&&e.target.matches('.tap,main,body')){
    e.preventDefault();if(!e.repeat)tap(e.timeStamp);
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='lang'){
    stopAudio();language=+e.target.value;save('lang',language);
    const p=$('.coach p');p.lang=['en','hi','kn'][language];p.textContent=tips[$('.coach').dataset.tip][language];
  }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&current&&current.paused===null)pause($('[data-action=pause]'))});
window.addEventListener('hashchange',route);
syncProfile();route();
if(profile===null&&!anonymousMode)nameForm(true);
