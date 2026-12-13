// Thresholds from the VayuSync concept. These are demo rules, not clinical criteria.
const scenarios = {
  timing: ['Tap challenge','Tap the trainer as the inhale cue begins.','hand'],
  late: ['Late press','See a press that comes 720 ms after the cue.','timer'],
  shake: ['Skipped shake','See what happens when preparation is skipped.','move-vertical'],
  short: ['Short hold','The simulated hold ends after 4 seconds.','hourglass'],
  clean: ['Textbook puff','Watch a complete, well-timed sequence.','badge-check'],
  noise: ['Unclear signal','See how missing evidence triggers a retry.','audio-lines']
};
function sample(kind) {
  return {kind, at:Date.now(), shake:kind==='shake'?0:4, angle:8,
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
function audit(s) {
  const sync = s.delay===null ? null : s.delay>=-150 && s.delay<=400;
  const values = {
    2:[s.shake>=3,s.shake+' cycles · target ≥3'],
    4:[Math.abs(s.angle)<=20,s.angle+'° tilt · target ≤20°'],
    6:[sync,sync===null?(s.kind==='timing'?'No tap recorded':'Signal unclear'):signed(s.delay)+' ms · target −150 to +400 ms'],
    7:[s.inhale>=3,s.inhale+' s · target ≥3 s'],
    8:[s.hold>=8,s.hold+' s · target ≥8 s']
  };
  const rows=checklist.map(([name],i)=>{
    const [pass,note]=values[i]??[true,i===11?'Session recorded':i===10?'Reminder shown':'Simulated step'];
    return {name,pass,note};
  });
  const count=rows.filter(r=>r.pass).length;
  const score=sync===null ? null : Math.round(count/12*100);
  const tip=sync===null?(s.kind==='timing'?'miss':'noise'):s.shake<3?'shake':s.angle>20?'seal':!sync?(s.delay<0?'early':'late'):s.inhale<3?'inhale':s.hold<8?'short':'clean';
  return {rows,count,score,tip};
}
function signed(n){return (n>0?'+':'')+n}
const tips={
  late:['The press came a little late. Try pressing just as you start to breathe in slowly.','आपने थोड़ी देर से दबाया। धीरे से साँस अंदर लेना शुरू करते ही दबाएँ।','ಒತ್ತುವುದು ಸ್ವಲ್ಪ ತಡವಾಯಿತು. ನಿಧಾನವಾಗಿ ಉಸಿರು ಎಳೆಯಲು ಆರಂಭಿಸಿದ ತಕ್ಷಣ ಒತ್ತಿ.'],
  early:['That press was early. Wait for the inhale cue, then tap the trainer.','आपने जल्दी दबाया। साँस लेने के संकेत पर ट्रेनर दबाएँ।','ಬೇಗ ಒತ್ತಿದ್ದೀರಿ. ಉಸಿರೆಳೆಯುವ ಸೂಚನೆ ಬಂದಾಗ ಒತ್ತಿ.'],
  shake:['The shake was missed. Watch the trainer shake before it moves up.','आप हिलाना भूल गए। ट्रेनर को ऊपर लाने से पहले हिलाते हुए देखें।','ಅಲುಗಾಡಿಸುವ ಹಂತ ತಪ್ಪಿದೆ. ಮೇಲೆತ್ತುವ ಮೊದಲು ತರಬೇತಿ ಸಾಧನವನ್ನು ಅಲುಗಾಡಿಸುವುದನ್ನು ನೋಡಿ.'],
  short:['The hold ended early. Watch the countdown to see the full hold phase.','यह चरण जल्दी खत्म हुआ। पूरी उलटी गिनती देखें।','ಈ ಹಂತ ಬೇಗ ಮುಗಿಯಿತು. ಪೂರ್ಣ ಕ್ಷಣಗಣನೆಯನ್ನು ನೋಡಿ.'],
  seal:['Check the angle. Keep the trainer upright during the practice round.','ट्रेनर को सीधा रखें।','ತರಬೇತಿ ಸಾಧನವನ್ನು ನೇರವಾಗಿ ಹಿಡಿಯಿರಿ.'],
  inhale:['The inhale was short. Follow the slow airflow cue for the full interval.','धीरे से साँस लेने के पूरे संकेत का पालन करें।','ನಿಧಾನವಾಗಿ ಉಸಿರೆಳೆಯುವ ಸೂಚನೆಯನ್ನು ಕೊನೆಯವರೆಗೂ ಅನುಸರಿಸಿ.'],
  clean:['Great timing! The press and inhale were in sync. All twelve steps are complete.','बहुत बढ़िया! आपने साँस लेने के साथ ही दबाया। सभी बारह चरण पूरे हुए।','ಚೆನ್ನಾಗಿದೆ! ನೀವು ಉಸಿರೆಳೆಯುವಾಗ ಸರಿಯಾಗಿ ಒತ್ತಿದ್ದೀರಿ. ಎಲ್ಲಾ ಹನ್ನೆರಡು ಹಂತಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ.'],
  miss:['No tap was recorded. Try again and tap once when the inhale cue appears.','कोई टैप दर्ज नहीं हुआ। साँस लेने का संकेत दिखते ही एक बार टैप करें।','ಟ್ಯಾಪ್ ದಾಖಲಾಗಿಲ್ಲ. ಉಸಿರೆಳೆಯುವ ಸೂಚನೆ ಕಾಣಿಸಿದಾಗ ಒಮ್ಮೆ ಟ್ಯಾಪ್ ಮಾಡಿ.'],
  noise:['The signal was unclear. Try a quieter setting before repeating the simulation.','संकेत स्पष्ट नहीं था। शांत जगह में फिर से अभ्यास करें।','ಸಂಕೇತ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ. ನಿಶ್ಶಬ್ದ ಸ್ಥಳದಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.']
};
