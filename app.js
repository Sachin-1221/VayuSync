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
// Guided visits are temporary, self-contained screen practice. Never use personal history.
let guided=null;
const guideWords=[
 {intro:'Choose the learner’s language, then practise two screen taps.',ready:'Tap when the circle turns blue.',wait:'Wait',go:'Tap now',recorded:'Tap recorded',early:'Your tap came before the cue. Wait until the circle turns blue.',late:'Your tap came after the cue. Tap as soon as the circle turns blue.',near:'Your tap was inside the game window. Try again and compare.',miss:'No usable tap was recorded. Ask the educator to show the task again.',second:'Try again',finish:'Compare attempts',human:'Ask for a demonstration',exit:'End session',setup:'Start first attempt',restart:'New guided session',help:'Ask the educator to demonstrate the screen task. Repeat only when you are ready.'},
 {intro:'सीखने वाले की भाषा चुनें, फिर स्क्रीन पर दो बार अभ्यास करें।',ready:'गोला नीला होने पर टैप करें।',wait:'रुकें',go:'अभी टैप करें',recorded:'टैप दर्ज हुआ',early:'आपने संकेत से पहले टैप किया। गोला नीला होने तक रुकें।',late:'आपने संकेत के बाद टैप किया। गोला नीला होते ही टैप करें।',near:'आपका टैप खेल की तय समय-सीमा में था। फिर कोशिश करें और तुलना करें।',miss:'कोई उपयोगी टैप दर्ज नहीं हुआ। शिक्षक से दोबारा दिखाने को कहें।',second:'फिर कोशिश करें',finish:'दोनों प्रयास देखें',human:'दिखाकर समझाने को कहें',exit:'सत्र समाप्त करें',setup:'पहला प्रयास शुरू करें',restart:'नया सत्र',help:'शिक्षक से स्क्रीन का अभ्यास दिखाने को कहें। तैयार होने पर फिर कोशिश करें।'},
 {intro:'ಕಲಿಯುವವರ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ ಪರದೆಯ ಮೇಲೆ ಎರಡು ಬಾರಿ ಅಭ್ಯಾಸ ಮಾಡಿ.',ready:'ವೃತ್ತ ನೀಲಿ ಬಣ್ಣಕ್ಕೆ ಬದಲಾದಾಗ ಟ್ಯಾಪ್ ಮಾಡಿ.',wait:'ಕಾಯಿರಿ',go:'ಈಗ ಟ್ಯಾಪ್ ಮಾಡಿ',recorded:'ಟ್ಯಾಪ್ ದಾಖಲಾಗಿದೆ',early:'ಸೂಚನೆ ಬರುವ ಮೊದಲು ಟ್ಯಾಪ್ ಮಾಡಿದ್ದೀರಿ. ವೃತ್ತ ನೀಲಿ ಬಣ್ಣಕ್ಕೆ ಬದಲಾಗುವವರೆಗೆ ಕಾಯಿರಿ.',late:'ಸೂಚನೆಯ ನಂತರ ಟ್ಯಾಪ್ ಮಾಡಿದ್ದೀರಿ. ವೃತ್ತ ನೀಲಿ ಬಣ್ಣಕ್ಕೆ ಬದಲಾದ ತಕ್ಷಣ ಟ್ಯಾಪ್ ಮಾಡಿ.',near:'ನಿಮ್ಮ ಟ್ಯಾಪ್ ಆಟದ ಸಮಯದ ಮಿತಿಯೊಳಗಿತ್ತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಮತ್ತು ಹೋಲಿಸಿ.',miss:'ಬಳಸಬಹುದಾದ ಟ್ಯಾಪ್ ದಾಖಲಾಗಿಲ್ಲ. ಮತ್ತೊಮ್ಮೆ ತೋರಿಸಲು ತರಬೇತುದಾರರನ್ನು ಕೇಳಿ.',second:'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',finish:'ಎರಡು ಪ್ರಯತ್ನಗಳನ್ನು ಹೋಲಿಸಿ',human:'ತೋರಿಸಿ ವಿವರಿಸಲು ಕೇಳಿ',exit:'ಅವಧಿಯನ್ನು ಮುಗಿಸಿ',setup:'ಮೊದಲ ಪ್ರಯತ್ನ ಪ್ರಾರಂಭಿಸಿ',restart:'ಹೊಸ ಅಭ್ಯಾಸ',help:'ಪರದೆಯ ಅಭ್ಯಾಸವನ್ನು ತೋರಿಸಲು ತರಬೇತುದಾರರನ್ನು ಕೇಳಿ. ಸಿದ್ಧವಾದಾಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'}
];
const guidedLang=()=>guided?guided.lang:0;
const guidedWord=key=>guideWords[guidedLang()][key];
const guidedText=key=>'<span lang="'+['en','hi','kn'][guidedLang()]+'">'+guidedWord(key)+'</span>';
const guidedLabel=d=>d===null?'miss':d< -150?'early':d>400?'late':'near';
// Confidence is a separate self-report. A fresh quiz is about the screen cue only.
const newGuided=(lang=0)=>({lang,attempts:[],confidence:[],pending:null,help:false,quiz:Math.random()<.5?'early':'late',answer:null});
const studyWords=[
 ['How sure are you that your tap was near the cue?','Not sure','Somewhat sure','Very sure','Skip','Which event happened first?','Cue','Tap','Correct.','Look again.','One point in this practice example is the cue and one is the tap. Which is earlier?'],
 ['आपको कितना भरोसा है कि आपने संकेत के पास टैप किया?','पक्का नहीं','कुछ भरोसा है','पूरा भरोसा है','छोड़ें','कौन पहले हुआ?','संकेत','टैप','सही।','फिर देखें।','इस उदाहरण में एक बिंदु संकेत है और दूसरा टैप। कौन पहले है?'],
 ['ಸೂಚನೆಯ ಹತ್ತಿರ ಟ್ಯಾಪ್ ಮಾಡಿರುವ ಬಗ್ಗೆ ನಿಮಗೆ ಎಷ್ಟು ಖಚಿತತೆ ಇದೆ?','ಖಚಿತವಿಲ್ಲ','ಸ್ವಲ್ಪ ಖಚಿತ','ಬಹಳ ಖಚಿತ','ಬಿಟ್ಟುಬಿಡಿ','ಯಾವ ಘಟನೆ ಮೊದಲು ನಡೆಯಿತು?','ಸೂಚನೆ','ಟ್ಯಾಪ್','ಸರಿ.','ಮತ್ತೊಮ್ಮೆ ನೋಡಿ.','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಒಂದು ಬಿಂದು ಸೂಚನೆ ಮತ್ತು ಇನ್ನೊಂದು ಟ್ಯಾಪ್. ಯಾವುದು ಮೊದಲು?']
];
function studyWord(i){return '<span lang="'+['en','hi','kn'][guidedLang()]+'">'+studyWords[guidedLang()][i]+'</span>'}
function guidedReplay(d){
  if(d===null)return '';
  const scale=Math.max(500,Math.abs(d)),left=Math.max(5,Math.min(95,50+45*d/scale));
  const line=(label,pos,text,kind)=>'<div class="replay-row"><small>'+label+'</small><div class="replay-track"><span class="cue-line"></span><span class="replay-dot '+kind+'" style="left:'+pos+'%"></span></div><b>'+text+'</b></div>';
  return '<section class="guided-replay"><h2>Replay your tap</h2><p class="hint">Earlier ← time → Later. The blue line is the screen cue.</p>'+line('Your tap',left,timingText({delay:d}),'actual')+line('Aligned example',50,'0 ms','ideal')+'<small>Illustration of game alignment only. No camera footage or clinical target.</small></section>';
}
function guidedQuiz(g){
  const keys=['cue','tap'],ans=g.quiz==='early'?'tap':'cue';
  return '<section class="guided-quiz"><h2>Teach it back</h2><p>'+studyWord(10)+'</p><div class="replay-row"><small>'+studyWord(6)+'</small><div class="replay-track"><span class="cue-line"></span><span class="replay-dot ideal" style="left:50%"></span></div></div><div class="replay-row"><small>'+studyWord(7)+'</small><div class="replay-track"><span class="cue-line"></span><span class="replay-dot actual" style="left:'+(g.quiz==='early'?23:77)+'%"></span></div></div><b>'+studyWord(5)+'</b>'+
  (g.answer===null?'<div class="guided-answers">'+keys.map((k,i)=>button('guided-answer:'+k,studyWord(6+i),'outline')).join('')+'</div>':'<p role="status">'+studyWord(g.answer===ans?8:9)+' '+(ans==='tap'?'Tap came before the cue (early).':'Cue came before the tap (late).')+'</p>')+'<small>Independent scripted screen question. No inference about inhaler technique.</small></section>';
}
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
function guidedView(){
  if(!guided)guided=newGuided();
  const g=guided, a=g.attempts, last=a[a.length-1];
  const tag='<span class="session-tag">'+icon('shield-check',16)+' Guided screen practice · memory only</span>';
  const select='<label class="guided-language">Learner language <select id="guidedLang" aria-label="Learner language">'+['English','हिन्दी','ಕನ್ನಡ'].map((n,i)=>'<option value="'+i+'" '+(g.lang===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label>';
  const exit=button('guided-exit',guidedText('exit'),'outline');
  const restart=button('guided-new',guidedText('restart'),'outline');
  const progress='<div class="guided-progress" aria-label="Guided session progress">'+['1 · Prepare','2 · First tap','3 · Repeat','4 · Review'].map((v,i)=>'<span class="'+(i===(g.help||a.length===2?3:a.length===1?2:0)?'active':'')+'">'+v+'</span>').join('')+'</div>';
  const meta='<p class="hint">Screen timing only. No inhaler, breathing exercise, clinical grade or sensor capture. No results are saved.</p>';
  if(g.pending)return '<div class="narrow guided">'+tag+progress+'<section class="card guided-card"><h1>Before the result</h1><p>'+studyWord(0)+'</p>'+select+'<div class="guided-confidence">'+[1,2,3,4].map((i)=>button('guided-confidence:'+i,studyWord(i),i===4?'outline':'primary')).join('')+'</div><small>Your confidence is a self-report. It does not change the measured result.</small>'+exit+'</section>'+meta+'</div>';
  if(!a.length&&!g.help)return '<div class="narrow guided">'+tag+progress+'<section class="card guided-card"><h1>Educator-led practice</h1><p>'+guidedText('intro')+'</p>'+select+'<p>One learner, two taps, one explanation. The educator stays with the learner.</p>'+button('guided-start',guidedText('setup'),'primary')+exit+'</section>'+meta+'</div>';
  const result=d=>d===null?'Retry':timingText({delay:d});
  const pair='<div class="pairs">'+[0,1].map(i=>'<div><small>'+(i===0?'First tap':'Second tap')+'</small><strong>'+(a.length>i?result(a[i]):'—')+'</strong><small>'+(a.length>i?tapLabel(a[i]):'Waiting')+'</small></div>').join('')+'</div>';
  const both=a.length===2&&a.every(v=>v!==null);
  const delta=both?Math.abs(a[0])-Math.abs(a[1]):null;
  const change=both?(delta===0?'Both taps were equally far from the cue.':Math.abs(delta)+' ms '+(delta>0?'closer to':'farther from')+' the screen cue.'):a.length===2?'Comparison unavailable. At least one attempt had no usable tap.':'Compare after the second attempt.';
  const confidence=g.confidence[a.length-1];
  const confidenceNote=confidence===3&&last!==null&&last!==undefined&&guidedLabel(last)!=='near'?'Your confidence and the screen result differ. Ask the learner to describe what happened.':confidence&&confidence!==4&&last!==null&&last!==undefined?'Confidence was recorded separately from the tap.': '';
  const review=g.help?'Show the learner':a.length===2?(both?'Practice complete':'Retry needed'):'One correction';
  const spoken=last===undefined?'miss':guidedLabel(last);
  const correction=g.help?guidedText('help'):a.includes(null)?guidedText('miss'):guidedText(spoken);
  return '<div class="narrow guided">'+tag+progress+'<section class="card guided-card" aria-live="polite"><h1>'+review+'</h1>'+pair+'<p>'+change+'</p>'+select+'<div class="guided-note"><b>'+ (g.help?'Human demonstration requested': 'What the screen observed')+'</b><p>'+correction+'</p>'+(confidenceNote&&!g.help?'<small>'+confidenceNote+'</small>':'')+'</div>'+
   
   (g.help||a.length===2?restart:button('guided-start',guidedText('second'),'primary'))+
   (!g.help?button('guided-help',guidedText('human'),'outline'):'')+exit+(a.length&&!g.help?button('guided-listen',icon('play',18)+' Replay example audio','outline')+'<p class="hint">Prerecorded example; the correction text above responds to the screen tap.</p>':'')+(a.length&&!g.help&&last!==null?'<details open><summary>See your tap beside an aligned example</summary>'+guidedReplay(last)+'</details>':'')+
   (a.length===2&&!g.help?guidedQuiz(g):'')+'</section>'+meta+'</div>';
}
function showGuided(){
  current=null;cancelAnimationFrame(frame);stopAudio();
  document.body.dataset.guided='true';
  main.innerHTML=guidedView();window.scrollTo(0,0);main.focus({preventScroll:true});
}
function home(){
  return `<div class="dashboard">
    <section class="hero">
      <div class="eyebrow">${icon('hand',18)} Screen challenge</div>
      <h1>Did the press and<br><em>the breath line up?</em></h1>
      <p>Try the timing idea. Tap when the cue turns blue. Only screen timing is measured.</p>
      ${button('begin',icon('play',18)+'Start tap challenge','primary')}
    </section>
    <section class="card guided-entry"><div class="eyebrow">${icon('shield-check',18)} Educator mode</div><h2>One learner. Two attempts.</h2><p>Guide a private practice session with local-language text, example audio and a clear next step.</p>${button('guided-open','Start guided session '+icon('arrow-right',18),'primary')}</section>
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
  const guideButton=$('[data-action=guided-listen]');
  if(guideButton)guideButton.textContent=on?'Stop example audio':'Replay example audio';
  if(!$('.player'))return;
  $('.player').classList.toggle('playing',on);
  $('.player button').innerHTML=icon(on?'square':'play',on?17:21);
  $('.player button').setAttribute('aria-label',on?'Stop coach':'Play coach');
  $('.player span').textContent=on?'Stop':'Listen';
}
function stopAudio(){
  if(player){player.pause();player=null}

  setPlaying(false);
}
function listen(inGuided=false){
  if(playing){stopAudio();return}
  const last=guided&&(guided.attempts.includes(null)?null:guided.attempts[guided.attempts.length-1]);
  const tip=inGuided?(guidedLabel(last)==='near'?'clean':guidedLabel(last)):$('.coach').dataset.tip;
  const prefix=['','hi-','kn-'][inGuided?guided.lang:language];
  player=new Audio('assets/voice/'+prefix+tip+'.mp3');
  player.onended=()=>setPlaying(false);
  setPlaying(true);
  player.play().catch(()=>{setPlaying(false);notify('Audio unavailable. Read the coach tip above.')});
}

// Use one monotonic clock. For early taps wait for the actual cue frame before calculating.
function start(inGuided=false){
  $('#notice').textContent='';stopAudio();cancelAnimationFrame(frame);window.scrollTo(0,0);
  current={start:performance.now(),wait:1600+Math.random()*900,paused:null,cue:null,input:null,guided:inGuided};
  main.innerHTML=`<section class="card capture">
    <div class="row"><span class="eyebrow">${icon('hand',18)} ${inGuided?'Guided screen · attempt '+(guided.attempts.length+1)+'/2':'Screen timing'}</span>${button('exit',icon('x'),'close')}</div>
    <h1 id="cue" aria-live="polite">${inGuided?guidedText('wait'):'Get ready'}</h1><p>${inGuided?guidedText('ready'):'Press once when the button turns blue.'}</p>
    ${button('tap',icon('hand',38)+(inGuided?guidedText('wait'):'Wait'),'tap')}
    <p>Tap or press Space · No breathing required</p>
    <div class="controls">${inGuided?'':button('pause',icon('pause',16)+' Pause')}${button('restart',icon('rotate-ccw',16)+' Restart')}</div>
  </section>`;
  $('.close').setAttribute('aria-label','Exit challenge');
  $('.tap').focus({preventScroll:true});tick();
}
function tap(now=performance.now()){
  if(!current||current.paused!==null||current.input!==null||modal.open)return;
  const clock=performance.now();
  current.input=Number.isFinite(now)&&Math.abs(clock-now)<60000?now:clock;
  if(current.cue===null)$('#cue').textContent=current.guided?guidedWord('recorded'):'Tap recorded';
}
function tick(){
  const c=current, now=performance.now();
  if(now-c.start>=c.wait && c.cue===null){
    c.cue=now;
    $('.tap').classList.add('go');
    $('.tap').textContent=c.guided?guidedWord('go'):'Tap now';
    $('#cue').textContent=c.guided?guidedWord('go'):'Go';
  }
  if(c.cue!==null && (c.input!==null||now-c.cue>=2500)){
    const delay=c.input===null||c.input-c.cue>=2500?null:Math.round(c.input-c.cue);
    if(c.guided){if(delay===null){guided.attempts.push(null);guided.confidence.push(null)}else guided.pending={delay};showGuided();return}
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
  if(name==='guided'){
    document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current','false'));
    showGuided();return;
  }
  guided=null;delete document.body.dataset.guided;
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
    case 'guided-open':guided=newGuided();if(location.hash==='#guided')route();else location.hash='guided';break;
    case 'guided-start':if(guided&&!guided.help&&!guided.pending&&guided.attempts.length<2)start(true);break;
    case 'guided-confidence':
      if(guided&&guided.pending&&[1,2,3,4].includes(+id)){guided.attempts.push(guided.pending.delay);guided.confidence.push(+id);guided.pending=null;showGuided()}break;
    case 'guided-answer':
      if(guided&&guided.attempts.length===2&&guided.answer===null&&['cue','tap'].includes(id)){guided.answer=id;showGuided();$('.guided-quiz').scrollIntoView({block:'start'})}break;
    case 'guided-new':guided=newGuided(guidedLang());showGuided();break;
    case 'guided-help':if(guided){guided.help=true;showGuided()}break;
    case 'guided-exit':guided=null;location.hash='overview';route();break;
    case 'guided-listen':if(guided&&guided.attempts.length)listen(true);break;
    case 'begin':start();break;
    case 'restart':start(Boolean(current&&current.guided));break;
    case 'exit':if(current&&current.guided){guided.attempts.push(null);guided.confidence.push(null);showGuided()}else route();break;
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
  if(e.target.id==='guidedLang'&&guided){guided.lang=+e.target.value;showGuided();$('#guidedLang').focus();return}
  if(e.target.id==='lang'){
    stopAudio();language=+e.target.value;save('lang',language);
    const p=$('.coach p');p.lang=['en','hi','kn'][language];p.textContent=tips[$('.coach').dataset.tip][language];
  }
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&current&&current.paused===null){
    if(current.guided){guided.attempts.push(null);guided.confidence.push(null);showGuided()}
    else pause($('[data-action=pause]'));
  }
});
window.addEventListener('hashchange',route);
syncProfile();route();
if(profile===null&&!anonymousMode&&location.hash!=='#guided')nameForm(true);
