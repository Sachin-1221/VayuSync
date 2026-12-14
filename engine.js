// Thresholds from the VayuSync concept. These are demo rules, not clinical criteria.
const scenarios = {
  timing: ['Tap challenge','Measure a screen tap against a visual cue.','hand'],
  late: ['Late press','See a press that comes 720 ms after the cue.','timer'],
  shake: ['Skipped shake','See what happens when preparation is skipped.','move-vertical'],
  short: ['Short hold','The simulated hold ends after 4 seconds.','hourglass'],
  clean: ['Aligned example','Explore a scripted +120 ms interval.','badge-check'],
  noise: ['Unclear signal','See how missing evidence triggers a retry.','audio-lines']
};
function sample(kind) {
  if(kind==='timing')return {kind,at:Date.now(),delay:null};
  return {kind,example:true,shake:kind==='shake'?0:4, angle:8,
    delay:kind==='late'?720:['noise','timing'].includes(kind)?null:120,
    inhale:3.6, hold:kind==='short'?4:10};
}
const checklist = [
 ['Prepare trainer','Check the device and expiry indicator.'],
 ['Inspect mouthpiece','Remove the cap and check for obstructions.'],
 ['Shake trainer','Watch for at least three shake cycles.'],
 ['Exhale away','Face away from the mouthpiece to breathe out.'],
 ['Check seal','Keep the trainer upright with a snug lip seal.'],
 ['Check airflow baseline','Wait for a quiet baseline before the inhale.'],
 ['Coordinate press','Watch the press line up with the start of inhalation.'],
 ['Inhale steadily','Follow the slow, steady airflow cue.'],
 ['Hold phase','The demonstration timer counts down from ten.'],
 ['Exhale slowly','The trainer moves away before the slow exhale.'],
 ['Rinse reminder','A conditional reminder for inhaled corticosteroid users.'],
 ['Record attempt','Review the session and its practice feedback.']
];
function isTap(s){return s.kind==='timing' && !s.example}
function tapLabel(delay){
  if(delay===null)return 'Missed · Retry';
  return delay < -150 ? 'Early' : delay > 400 ? 'Late' : 'Inside game window';
}
function audit(s) {
  if(isTap(s))throw new TypeError('Examples only');
  const sync = s.delay===null ? null : s.delay>=-150 && s.delay<=400;
  const values = {
    2:[s.shake>=3,s.shake+' cycles · target ≥3'],
    4:[Math.abs(s.angle)<=20,s.angle+'° tilt · target ≤20°'],
    6:[sync,sync===null?('Signal unclear'):signed(s.delay)+' ms · target −150 to +400 ms'],
    7:[s.inhale>=3,s.inhale+' s · target ≥3 s'],
    8:[s.hold>=8,s.hold+' s · target ≥8 s']
  };
  const rows=checklist.map(([name],i)=>{
    const [pass,note]=values[i] || [true,'Simulated prompt'];
    return {name,pass,note};
  });
  const tip=sync===null?'noise':s.shake<3?'shake':s.angle>20?'seal':!sync?(s.delay<0?'early':'late'):s.inhale<3?'inhale':s.hold<8?'short':'clean';
  return {rows,tip};
}
function signed(n){return (n>0?'+':'')+n}
const tips={
  late:['In this example, the press came late. Try tapping when the screen changes.','इस उदाहरण में दबाने में देर हुई। स्क्रीन बदलते ही टैप करें।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಒತ್ತುವುದು ತಡವಾಯಿತು. ಪರದೆ ಬದಲಾದಾಗ ಟ್ಯಾಪ್ ಮಾಡಿ.'],
  early:['This example shows an early press.','इस उदाहरण में जल्दी दबाया गया।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಬೇಗ ಒತ್ತಲಾಗಿದೆ.'],
  shake:['The shake was skipped in this example.','इस उदाहरण में हिलाना छूट गया।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಅಲುಗಾಡಿಸುವ ಹಂತ ತಪ್ಪಿದೆ.'],
  short:['This example shows a short hold.','इस उदाहरण में साँस थोड़ी देर ही रोकी गई।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಸ್ವಲ್ಪ ಸಮಯ ಮಾತ್ರ ಉಸಿರು ಹಿಡಿಯಲಾಗಿದೆ.'],
  seal:['Check the angle in this example.','इस उदाहरण में कोण देखें।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಕೋನವನ್ನು ನೋಡಿ.'],
  inhale:['This example shows a short inhale.','इस उदाहरण में साँस थोड़ी देर ही ली गई।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಉಸಿರಾಟದ ಸಮಯ ಕಡಿಮೆಯಾಗಿದೆ.'],
  clean:['In this example, the two events are close together.','इस उदाहरण में दोनों घटनाएँ लगभग एक साथ हुईं।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಎರಡೂ ಘಟನೆಗಳು ಬಹುತೇಕ ಒಂದೇ ಸಮಯದಲ್ಲಿ ನಡೆದಿವೆ.'],
  miss:['No tap was recorded. Try again.','कोई टैप दर्ज नहीं हुआ। फिर कोशिश करें।','ಟ್ಯಾಪ್ ದಾಖಲಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'],
  noise:['This example has no clear release signal. Try again.','इस उदाहरण में दबाव छोड़ने का संकेत स्पष्ट नहीं है। फिर कोशिश करें।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಬಿಡುಗಡೆಯ ಸಂಕೇತ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.']
};
