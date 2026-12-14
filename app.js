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
// Guided visits are memory-only, with no personal profile or history.
let guided=null;
const guidedLang=()=>guided?guided.lang:0;
const gl=(key,vars)=>lword(guidedLang(),key,vars);
const gt=(key,vars)=>'<span lang="'+['en','hi','kn'][guidedLang()]+'">'+gl(key,vars)+'</span>';
function updateChrome(inGuide){
  const locale=inGuide?guidedLang():0;
  document.documentElement.lang=['en','hi','kn'][locale];
  document.querySelectorAll('nav a').forEach(a=>{
    const key=a.hash.slice(1);
    const item=titles[key];
    a.innerHTML=icon(item[0],18)+lword(locale,key);
  });
  $('.brand').setAttribute('aria-label','VayuSync · '+lword(locale,'overview'));
  $('nav').setAttribute('aria-label',lword(locale,'overview'));
  const foot=document.querySelectorAll('footer span[data-icon]');
  if(foot.length===2){
    foot[0].innerHTML=icon('shield-check',16)+(inGuide?gl('offline'):'Offline · Data stays on this device');
    foot[1].innerHTML=icon('info',16)+(inGuide?gl('footer'):'Screen timing only · No breath detection');
  }
  if(anonymousMode)$('.pill').textContent=lword(locale,'anonymous');
}
function guideAction(action,key,cls='outline',vars){return button(action,gt(key,vars),cls)}
function guideSelect(id,label,choices,selected){
  return '<label class="guided-language">'+gt(label)+'<select id="'+id+'" aria-label="'+gl(label)+'">'+choices.map(([v,k])=>'<option value="'+v+'" '+(String(v)===String(selected)?'selected':'')+'>'+gl(k)+'</option>').join('')+'</select></label>';
}
function languageSelect(g){
  return '<label class="guided-language">'+gt('learner')+'<select id="guidedLang" aria-label="'+gl('learner')+'">'+['English','हिन्दी','ಕನ್ನಡ'].map((v,i)=>'<option value="'+i+'" '+(g.lang===i?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
}
function observationLabel(value){
  return value===undefined?'—':typeof value==='number'?timingText({delay:value}):gl(guideStatus(value));
}
function guideFeedback(value){
  return gl(guideStatus(value)==='done'?'correctSlow':guideStatus(value)==='miss'?'correctMissing':guideStatus(value)==='early'?'correctEarly':guideStatus(value)==='late'?'correctLate':'correctNear');
}
function guideReplay(g){
  if(g.mode!=='timed'||!g.attempts.some(v=>typeof v==='number'))return '';
  const numbers=g.attempts.filter(v=>typeof v==='number'),scale=Math.max(500,...numbers.map(Math.abs));
  const markers=g.attempts.map((v,i)=>typeof v==='number'?'<span class="ghost-marker marker-'+i+'" style="left:'+(50+45*v/scale)+'%" title="'+gl(i?'secondTap':'firstTap')+' '+observationLabel(v)+'">'+(i+1)+'</span>':'').join('');
  return '<section class="guided-replay"><h2>'+gt('replay')+'</h2><p class="hint">'+gt('replayHint')+'</p><div class="ghost-track" aria-hidden="true"><span class="cue-line"></span>'+markers+'</div><div class="ghost-legend">'+g.attempts.map((v,i)=>'<div><span class="legend-number marker-'+i+'">'+(i+1)+'</span> '+gt(i?'secondTap':'firstTap')+' <b>'+observationLabel(v)+'</b></div>').join('')+'<div><span class="cue-swatch"></span>'+gt('aligned')+' <b>0 ms</b></div></div><small>'+gt('replayLimit')+'</small></section>';
}
function guidedQuiz(g){
  if(g.questions.length===0)g.questions.push(Object.assign({},freshQuestion(),{supported:g.confidence.some(c=>c===1||c===2),answer:null,correctAnswer:null}));
  const q=g.questions[g.questions.length-1],keys=['cue','tap','together','unknown'],cuePos=q.cuePos===undefined?50:q.cuePos;
  const row=(name,pos)=>'<div class="replay-row"><small>'+gt(name)+'</small><div class="replay-track" aria-hidden="true">'+(pos===null?'':'<span class="replay-dot '+(name==='cue'?'ideal':'actual')+'" style="left:'+pos+'%"></span>')+'</div><small class="screen-reader-only">'+(pos===null?gt('unknown'):gt('position',{value:pos}))+'</small>'+(pos===null?'<small aria-hidden="true">'+gt('unknown')+'</small>':'')+'</div>';
  const answered=q.answer!==null;
  const virtual=answered?'<div class="virtual-repeat"><p>'+gt(q.correctAnswer?'virtualCorrect':'virtualRetry')+'</p>'+(q.correctAnswer&&q.kind!=='missing'?'<b>'+gt('virtualRepeat')+'</b><div class="replay-track corrected-track" aria-hidden="true"><span class="cue-line"></span><span class="replay-dot actual corrected-dot"></span></div><small>'+gt('aligned')+'</small>':q.correctAnswer?'<p>'+gt('virtualMissing')+'</p>':'')+'</div>':'';
  return '<section class="guided-quiz"><div class="eyebrow">'+gt(g.questions.length===1?'q1':'q2')+' · '+gt('synthetic')+'</div><h2>'+gt('teachTitle')+'</h2><p>'+gt(q.kind==='early'?'virtualEarly':q.kind==='late'?'virtualLate':q.kind==='equal'?'virtualEqual':'virtualUnknown')+'</p><p class="hint">'+gt(q.supported?'supported':'independent')+'</p>'+row('cue',cuePos)+row('tap',q.pos)+'<b>'+gt(q.kind==='missing'?(cuePos===null?'qUnknownCue':'qUnknown'):q.kind==='equal'?'qEqual':'qWhich')+'</b>'+
  (!answered?'<div class="guided-answers">'+keys.map(k=>guideAction('guided-answer:'+k,k)).join('')+'</div>':'<p class="guided-note" role="status">'+gt(q.correctAnswer?'yes':'no')+' '+gt(q.why)+'</p>'+virtual+(g.questions.length<2?guideAction('guided-next','next','primary'):''))+'<small>'+gt('qLimit')+'</small></section>';
}
function whatIfView(g){
 if(g.mode!=='timed'||!g.attempts.some(v=>typeof v==='number'))return '';
 const observed=g.attempts.filter(v=>typeof v==='number').slice(-1)[0];
 if(g.whatIf===null)g.whatIf=observed;
 const scale=Math.max(500,Math.abs(observed),Math.abs(g.whatIf)),pos=v=>50+45*v/scale;
 const other=observed>=0?-240:240;
 return '<section class="what-if"><div class="eyebrow">'+gt('synthetic')+'</div><h2>'+gt('whatIf')+'</h2><p>'+gt('whatIfText')+'</p><div class="replay-row"><small>'+gt('actual')+'</small><div class="replay-track" aria-hidden="true"><span class="cue-line"></span><span class="replay-dot actual" style="left:'+pos(observed)+'%"></span></div><b>'+observationLabel(observed)+'</b></div><div class="replay-row"><small>'+gt('hypothetical')+'</small><div class="replay-track" aria-hidden="true"><span class="cue-line"></span><span id="hypotheticalDot" class="replay-dot ideal" style="left:'+pos(g.whatIf)+'%"></span></div><b id="hypotheticalValue">'+observationLabel(g.whatIf)+'</b></div><label class="range-label">'+gt('hypothetical')+'<input type="range" id="whatIfRange" min="'+(-scale)+'" max="'+scale+'" step="1" value="'+g.whatIf+'" aria-label="'+gl('hypothetical')+'"></label>'+guideAction('guided-align','moveToCue')+
 '<p><b>'+gt('simCompare')+'</b></p><div class="guided-answers sim-choices"><button class="outline" data-action="guided-sim:A">'+gt('optionA')+' <b id="simA">'+observationLabel(g.whatIf)+'</b></button><button class="outline" data-action="guided-sim:B">'+gt('optionB')+' <b>'+observationLabel(other)+'</b></button>'+guideAction('guided-sim:tie','tie')+'</div><p id="simFeedback" role="status">'+(g.whatIfAnswer===null?'':gl(g.whatIfAnswer===(Math.abs(g.whatIf)===240?'tie':Math.abs(g.whatIf)<240?'A':'B')?'simCorrect':'simReview'))+'</p><small>'+gt('simulatedOnly')+'</small></section>';
}
function updateWhatIf(v){
 const range=$('#whatIfRange');
 if(!guided||!range)return;
 const scale=Number(range.max);
 guided.whatIf=Math.max(-scale,Math.min(scale,Number(v)));
 guided.whatIfAnswer=null;range.value=String(guided.whatIf);
 $('#hypotheticalDot').style.left=(50+45*guided.whatIf/scale)+'%';
 $('#hypotheticalValue').textContent=observationLabel(guided.whatIf);
 $('#simA').textContent=observationLabel(guided.whatIf);$('#simFeedback').textContent='';
}
function guideSummary(g){
  const r=summaryOf(g);
  return '<section class="guided-summary"><h2>'+gt('passport')+'</h2><dl><div><dt>'+gt('understanding')+'</dt><dd>'+gt(r.answered?'correctCount':'pendingQuiz',{n:r.correct,total:r.answered})+'</dd></div><div><dt>'+gt('practice')+'</dt><dd>'+gt('practiceCount',{n:r.usable})+'</dd></div><div><dt>'+gt('self')+'</dt><dd>'+gt('selfCount',{n:r.reported})+'</dd></div><div><dt>'+gt('recall')+'</dt><dd>'+gt('recallPending')+'</dd></div><div><dt>'+gt('eduReview')+'</dt><dd>'+gt(g.help?'requested':'notRecorded')+'</dd></div></dl><div class="guided-note"><b>'+gt('recommend')+'</b><p>'+gt(r.recommended)+'</p></div></section>';
}
let cueContext=null;
function enableCueSound(){
 if(!guided||!guided.sound)return;
 try{const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return;if(!cueContext)cueContext=new AudioContext();if(cueContext.state==='suspended')cueContext.resume().catch(()=>{})}catch(error){}
}
function soundCue(stage){
 if(!guided||!guided.sound||!cueContext||cueContext.state!=='running')return;
 try{const tones=stage==='prepare'?[380,380]:stage==='cue'?[750]:[540,750,900];
 tones.forEach((hz,i)=>{const o=cueContext.createOscillator(),gain=cueContext.createGain(),start=cueContext.currentTime+i*.12;o.frequency.value=hz;gain.gain.setValueAtTime(.08,start);gain.gain.exponentialRampToValueAtTime(.001,start+.08);o.connect(gain);gain.connect(cueContext.destination);o.start(start);o.stop(start+.09)})
 }catch(error){}
}
function readLocal(){
 try{
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){notify(gl('voiceUnavailable'));return}
  const locale=['en','hi','kn'][guidedLang()];
  const voices=window.speechSynthesis.getVoices().filter(v=>v.localService===true&&v.lang.toLowerCase().split(/[-_]/)[0]===locale);
  if(!voices.length){notify(gl('voiceUnavailable'));return}
  const phrase=new SpeechSynthesisUtterance(main.innerText.slice(0,1800));phrase.voice=voices[0];phrase.lang=voices[0].lang;window.speechSynthesis.cancel();window.speechSynthesis.speak(phrase);
 }catch(error){notify(gl('voiceUnavailable'))}
}
function cueVibration(stage){
 soundCue(stage);
 if(!guided||!guided.haptic||typeof navigator.vibrate!=='function')return;
 try{navigator.vibrate(stage==='prepare'?[30,70,30]:stage==='complete'?[30,50,30,50,30]:110)}catch(error){/* Visible cue remains available. */}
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
 const g=guided,a=g.attempts,last=a[a.length-1],tag='<span class="session-tag">'+icon('shield-check',16)+gt('private')+'</span>';
 const select=languageSelect(g),exit=guideAction('guided-exit','exit');
 const progress='<div class="guided-progress">'+['prepare','first','repeat','review'].map((k,i)=>'<span class="'+(i===(g.help||a.length===2?3:g.pending?a.length+1:a.length===1?2:0)?'active':'')+'">'+gt(k)+'</span>').join('')+'</div>';
 const meta='<p class="hint">'+gt('boundary')+'</p>';
 const wrap=content=>'<div class="narrow guided">'+tag+progress+'<section class="card guided-card">'+content+guideAction('guided-read','readAloud')+'<small>'+gt('voiceNote')+'</small></section>'+meta+'</div>';
 if(g.pending)return wrap('<h1>'+gt('before')+'</h1><p>'+gt(g.mode==='timed'?'sure':'sureSlow')+'</p>'+select+'<div class="guided-confidence">'+['low','some','high','skip'].map((k,i)=>guideAction('guided-confidence:'+(i+1),k,i===3?'outline':'primary')).join('')+'</div><small>'+gt('confSeparate')+'</small>'+exit);
 if(!a.length&&!g.help){
    const mode=guideSelect('guidedMode','mode',[['timed','timed'],['untimed','untimed']],g.mode);
    const role=guideSelect('guidedRole','supporter',[['educator','educator'],['family','family']],g.role);
    const haptic='<label class="guided-check"><input type="checkbox" id="guidedHaptic" '+(g.haptic?'checked':'')+'>'+gt('vibrate')+'</label><label class="guided-check"><input type="checkbox" id="guidedSound" '+(g.sound?'checked':'')+'>'+gt('sound')+'</label>';
    return wrap('<h1>'+gt('title')+'</h1><p>'+gt('intro')+'</p>'+select+mode+'<p class="hint">'+gt(g.mode==='timed'?'timedHelp':'untimedHelp')+'</p>'+
      guideAction('guided-start','start','primary')+
      '<div class="lesson-settings">'+role+(g.role==='family'?'<p class="hint">'+gt('caregiverHint')+'</p>':'')+haptic+'<small>'+gt('cueFallback')+'</small>'+
      (g.familiar!==undefined?'<div class="guided-note"><b>'+gt('familiarTitle')+'</b><p>'+gt('familiarResult',{value:observationLabel(g.familiar)})+'</p></div>':'')+
      guideAction('guided-familiar','familiar')+'</div>'+exit);
 }
 const both=a.length===2&&a.every(v=>typeof v==='number'),delta=both?Math.abs(a[0])-Math.abs(a[1]):null;
 const change=both?gt(delta===0?'equal':delta>0?'closer':'farther',{value:Math.abs(delta)}):a.length===2&&a.includes(null)?gt('cannotCompare'):g.mode==='untimed'?gt('untimedPair'):gt('compareLater');
 const pair='<div class="pairs">'+[0,1].map(i=>'<div><small>'+gt(i?'secondTap':'firstTap')+'</small><strong>'+observationLabel(a[i])+'</strong><small>'+gt(guideStatus(a[i]))+'</small></div>').join('')+'</div>';
 const confidence=g.confidence[a.length-1],note=confidence===3&&typeof last==='number'&&guideStatus(last)!=='near'?'mismatch':confidence&&confidence!==4?'confSeparate':null;
 const review=g.help?'helpTitle':a.length===2?(a.includes(null)?'retry':'practiceDone'):'correction';
 const correction=g.help?gl('helpText'):a.includes(null)?gl('correctMissing'):guideFeedback(last);
 const result='<h1>'+gt(review)+'</h1>'+pair+'<p>'+change+'</p>'+select+'<div class="guided-note" aria-live="polite"><b>'+gt(g.help?'help':a.includes(null)?'unavailable':g.mode==='untimed'?'done':'measured')+'</b><p lang="'+['en','hi','kn'][g.lang]+'">'+correction+'</p>'+(note&&!g.help?'<small>'+gt(note)+'</small>':'')+'</div>';
 const replay=!g.help?guideReplay(g):'';
 const quiz=a.length===2&&!g.help?guidedQuiz(g):'',sim=!g.help?whatIfView(g):'';
 const summary=a.length===2||g.help?guideSummary(g)+(!anonymousMode?guideAction('print','printSummary'):''):'';
 const actions=(g.help||a.length===2?guideAction('guided-new','new','primary'):guideAction('guided-start','second','primary'))+
   (!g.help?guideAction('guided-help','help'):'')+(g.mode==='timed'?guideAction('guided-untimed','untimedNew'):'')+exit;
 const audio=a.length&&!g.help&&g.mode==='timed'?guideAction('guided-listen','audio')+'<small>'+gt('audioHint')+'</small>':'';
 return wrap(result+(!g.help&&a.length===1?guideAction('guided-start','second','primary'):!g.help&&a.length===2?guideAction('guided-scroll-quiz','quiz','primary'):'')+replay+(sim?'<details class="whatif-details"><summary>'+gt('whatIf')+'</summary>'+sim+'</details>':'')+quiz+summary+(g.help||a.length===2?actions:actions.replace(guideAction('guided-start','second','primary'),''))+audio);
}
function showGuided(){
  current=null;cancelAnimationFrame(frame);stopAudio();
  document.body.dataset.guided='true';
  if(!guided)guided=newGuided();updateChrome(true);
  main.innerHTML=guidedView();window.scrollTo(0,0);main.focus({preventScroll:true});
}
function home(){
  return `<div class="dashboard">
    <section class="hero learning-hero">
      <div class="eyebrow">${icon('shield-check',18)} Offline learning companion</div>
      <h1>Learn it.<br>Practise it.<br><em>Remember it.</em></h1>
      <p>Two attempts. A real observation, self-reported confidence, replay and a new understanding question. Choose timed or untimed practice.</p>
      ${button('guided-open',icon('play',18)+'Start guided session','primary')}
    </section>
    <section class="card guided-entry"><div class="eyebrow">${icon('hand',18)} Screen task only</div><h2>Try a single tap</h2><p>Timed demo for exploring the cue. Your response speed is not an assessment of inhaler technique or understanding.</p>${button('begin','Start tap challenge '+icon('arrow-right',18),'outline')}</section>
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
    ${anonymousMode&&location.pathname.startsWith('/android_asset/')?'':button('print',icon('printer',18)+' Print / PDF','select')}</div>`;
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
  if(guideButton)guideButton.textContent=on?gl('stopAudio'):gl('audio');
  if(!$('.player'))return;
  $('.player').classList.toggle('playing',on);
  $('.player button').innerHTML=icon(on?'square':'play',on?17:21);
  $('.player button').setAttribute('aria-label',on?'Stop coach':'Play coach');
  $('.player span').textContent=on?'Stop':'Listen';
}
function stopAudio(){
  try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(error){}
  if(player){player.pause();player=null}

  setPlaying(false);
}
function listen(inGuided=false){
  if(playing){stopAudio();return}
  const last=guided&&(guided.attempts.includes(null)?null:guided.attempts[guided.attempts.length-1]);
  const tip=inGuided?(guideStatus(last)==='near'?'clean':guideStatus(last)==='miss'?'miss':guideStatus(last)):$('.coach').dataset.tip;
  const prefix=['','hi-','kn-'][inGuided?guided.lang:language];
  player=new Audio('assets/voice/'+prefix+tip+'.mp3');
  player.onended=()=>setPlaying(false);
  setPlaying(true);
  player.play().catch(()=>{setPlaying(false);notify(inGuided?gl('audioError'):'Audio unavailable. Read the coach tip above.')});
}

// Use one monotonic clock. For early taps wait for the actual cue frame before calculating.
function start(inGuided=false,familiar=false){
  $('#notice').textContent='';stopAudio();cancelAnimationFrame(frame);window.scrollTo(0,0);
  if(inGuided){enableCueSound();cueVibration('prepare')}
  const untimed=inGuided&&!familiar&&guided.mode==='untimed';
  current={start:performance.now(),wait:1600+Math.random()*900,paused:null,cue:null,input:null,guided:inGuided,familiar,untimed};
  main.innerHTML=`<section class="card capture">
    <div class="row"><span class="eyebrow">${icon('hand',18)} ${inGuided?(familiar?gt('familiarTitle'):gt('attempt',{n:guided.attempts.length+1})):'Screen timing'}</span>${button('exit',icon('x'),'close')}</div>
    <h1 id="cue" aria-live="polite">${inGuided?gt('wait'):'Get ready'}</h1><p>${inGuided?gt(untimed?'readySlow':'ready'):'Press once when the button turns blue.'}</p>
    ${button('tap',icon('hand',38)+(inGuided?gt('wait'):'Wait'),'tap')}
    <p>${inGuided?gt('input'):'Tap or press Space · No breathing required'}</p>
    <div class="controls">${inGuided?'':button('pause',icon('pause',16)+' Pause')}${button('restart',icon('rotate-ccw',16)+(inGuided?gt('restart'):' Restart'))}</div>
  </section>`;
  $('.close').setAttribute('aria-label',inGuided?gl('cancel'):'Exit challenge');
  if(untimed){$('.tap').disabled=true;main.focus({preventScroll:true})}else $('.tap').focus({preventScroll:true});
  tick();
}
function finishGuide(value){
 const c=current;cueVibration('complete');
 if(c.familiar){guided.familiar=value;showGuided();return}
 if(value===null){guided.attempts.push(null);guided.confidence.push(null);showGuided();return}
 guided.pending={delay:value};showGuided();
}
function tap(now=performance.now()){
  if(!current||current.paused!==null||current.input!==null||modal.open||current.untimed&&current.cue===null)return;
  const clock=performance.now();
  current.input=Number.isFinite(now)&&Math.abs(clock-now)<60000?now:clock;
  if(current.cue===null)$('#cue').textContent=current.guided?gl('recorded'):'Tap recorded';
}
function tick(){
  const c=current, now=performance.now();
  if(now-c.start>=c.wait && c.cue===null){
    c.cue=now;
    $('.tap').classList.add('go');
    $('.tap').textContent=c.guided?gl(c.untimed?'goSlow':'go'):'Tap now';
    $('#cue').textContent=c.guided?gl(c.untimed?'goSlow':'go'):'Go';
    if(c.untimed){$('.tap').disabled=false;$('.tap').focus({preventScroll:true})}
    if(c.guided)cueVibration('cue');
  }
  if(c.cue!==null && (c.input!==null||!c.untimed&&now-c.cue>=2500)){
    const delay=c.untimed?'completed':c.input===null||c.input-c.cue>=2500?null:Math.round(c.input-c.cue);
    if(c.guided){finishGuide(delay);return}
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
  guided=null;delete document.body.dataset.guided;updateChrome(false);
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
    case 'guided-familiar':if(guided&&!guided.attempts.length&&!guided.pending)start(true,true);break;
    case 'guided-confidence':
      if(guided&&guided.pending&&[1,2,3,4].includes(+id)){guided.attempts.push(guided.pending.delay);guided.confidence.push(+id);guided.pending=null;guided.whatIf=null;guided.whatIfAnswer=null;showGuided()}break;
    case 'guided-answer':{
      const q=guided&&guided.questions[guided.questions.length-1];
      if(q&&q.answer===null&&['cue','tap','together','unknown'].includes(id)){
        q.answer=id;q.correctAnswer=id===q.correct;showGuided();$('.guided-quiz').scrollIntoView({block:'start'});
      }
      break;
    }
    case 'guided-scroll-quiz':if($('.guided-quiz')){$('.guided-quiz').scrollIntoView({block:'start'});const q=$('[data-action^="guided-answer:"]');if(q)q.focus({preventScroll:true})}break;
    case 'guided-next':{
      const q=guided&&guided.questions[guided.questions.length-1];
      if(q&&q.answer!==null&&guided.questions.length===1){guided.questions.push(nextQuestion(guided));showGuided();$('.guided-quiz').scrollIntoView({block:'start'})}
      break;
    }
    case 'guided-new':guided=newGuided(guided.lang,guided);showGuided();break;
    case 'guided-untimed':guided=newGuided(guided.lang,Object.assign({},guided,{mode:'untimed'}));showGuided();break;
    case 'guided-help':if(guided){guided.help=true;showGuided()}break;
    case 'guided-exit':guided=null;location.hash='overview';route();break;
    case 'guided-align':updateWhatIf(0);break;
    case 'guided-sim':
      if(guided&&['A','B','tie'].includes(id)&&$('#simFeedback')){guided.whatIfAnswer=id;$('#simFeedback').textContent=gl(id===(Math.abs(guided.whatIf)===240?'tie':Math.abs(guided.whatIf)<240?'A':'B')?'simCorrect':'simReview')}break;
    case 'guided-read':if(guided)readLocal();break;
    case 'guided-listen':if(guided&&guided.attempts.length)listen(true);break;
    case 'begin':start();break;
    case 'restart':start(Boolean(current&&current.guided),Boolean(current&&current.familiar));break;
    case 'exit':if(current&&current.guided){finishGuide(null)}else route();break;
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
  if(guided&&['guidedLang','guidedMode','guidedRole','guidedHaptic','guidedSound'].includes(e.target.id)){
    const id=e.target.id;
    if(id==='guidedLang'&&[0,1,2].includes(+e.target.value))guided.lang=+e.target.value;
    if(id==='guidedMode'&&!guided.attempts.length)guided.mode=e.target.value==='untimed'?'untimed':'timed';
    if(id==='guidedRole')guided.role=e.target.value==='family'?'family':'educator';
    if(id==='guidedHaptic')guided.haptic=e.target.checked;
    if(id==='guidedSound')guided.sound=e.target.checked;
    showGuided();const target=$('#'+id);if(target)target.focus();return;
  }
  if(e.target.id==='lang'){
    stopAudio();language=+e.target.value;save('lang',language);
    const p=$('.coach p');p.lang=['en','hi','kn'][language];p.textContent=tips[$('.coach').dataset.tip][language];
  }
});
document.addEventListener('input',e=>{if(e.target.id==='whatIfRange')updateWhatIf(e.target.value)});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&current&&current.paused===null){
    if(current.guided){finishGuide(null)}
    else pause($('[data-action=pause]'));
  }
});
window.addEventListener('hashchange',route);
syncProfile();route();
if(profile===null&&!anonymousMode&&location.hash!=='#guided')nameForm(true);
