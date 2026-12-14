// Round 1 learning content. All examples refer to the screen exercise, never medication technique.
// Draft translations require fluent review; no model or network service is used.
// Each row is English, Hindi, Kannada, in that order.
const lessonStrings={
  private:['Private guided lesson · memory only','निजी अभ्यास · केवल अस्थायी मेमोरी','ಖಾಸಗಿ ಮಾರ್ಗದರ್ಶಿತ ಅಭ್ಯಾಸ · ತಾತ್ಕಾಲಿಕ ಮೆಮೊರಿ ಮಾತ್ರ'],
  learner:['Learner language','सीखने वाले की भाषा','ಕಲಿಯುವವರ ಭಾಷೆ'],
  prepare:['1 Prepare','1 तैयारी','1 ಸಿದ್ಧತೆ'],
  first:['2 First try','2 पहला प्रयास','2 ಮೊದಲ ಪ್ರಯತ್ನ'],
  repeat:['3 Repeat','3 दोबारा','3 ಮತ್ತೆ ಪ್ರಯತ್ನ'],
  review:['4 Explain','4 समझाएँ','4 ವಿವರಿಸಿ'],
  summary:['Session summary','सत्र का सारांश','ಅಭ್ಯಾಸದ ಸಾರಾಂಶ'],
  title:['Learn, practise, explain','सीखें, अभ्यास करें, समझाएँ','ಕಲಿಯಿರಿ, ಅಭ್ಯಾಸ ಮಾಡಿ, ವಿವರಿಸಿ'],
  intro:['Choose a language and practise with an educator or family member.','भाषा चुनें और शिक्षक या परिवार के सदस्य के साथ अभ्यास करें।','ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ತರಬೇತುದಾರ ಅಥವಾ ಕುಟುಂಬದ ಸದಸ್ಯರೊಂದಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ.'],
  supporter:['Who is supporting the learner?','सीखने वाले की मदद कौन कर रहा है?','ಕಲಿಯುವವರಿಗೆ ಯಾರು ಸಹಾಯ ಮಾಡುತ್ತಿದ್ದಾರೆ?'],
  educator:['Educator / pharmacist','शिक्षक / फार्मासिस्ट','ತರಬೇತುದಾರ / ಔಷಧಿಕಾರ'],
  family:['Family / caregiver','परिवार / देखभाल करने वाला','ಕುಟುಂಬ / ಆರೈಕೆದಾರ'],
  caregiverHint:['Show the cue, let the learner choose the answer, and avoid tapping for them.','संकेत दिखाएँ, सीखने वाले को उत्तर चुनने दें और उनकी ओर से टैप न करें।','ಸೂಚನೆ ತೋರಿಸಿ, ಕಲಿಯುವವರೇ ಉತ್ತರ ಆಯ್ಕೆ ಮಾಡಲು ಬಿಡಿ ಮತ್ತು ಅವರ ಬದಲು ಟ್ಯಾಪ್ ಮಾಡಬೇಡಿ.'],
  mode:['Practice type','अभ्यास का प्रकार','ಅಭ್ಯಾಸದ ವಿಧ'],
  timed:['Timed screen practice','समय वाला स्क्रीन अभ्यास','ಸಮಯದ ಪರದೆ ಅಭ್ಯಾಸ'],
  untimed:['Untimed, at your own pace','बिना समय सीमा, अपनी गति से','ಸಮಯ ಮಿತಿಯಿಲ್ಲದೆ, ನಿಮ್ಮ ವೇಗದಲ್ಲಿ'],
  timedHelp:['Two screen taps; speed is recorded separately from understanding.','दो स्क्रीन टैप; गति और समझ अलग दर्ज होती हैं।','ಎರಡು ಪರದೆ ಟ್ಯಾಪ್‌ಗಳು; ವೇಗ ಮತ್ತು ತಿಳುವಳಿಕೆಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ.'],
  untimedHelp:['Wait for the cue, then choose when ready. No speed score or time limit.','संकेत का इंतज़ार करें, फिर तैयार होने पर टैप करें। कोई गति अंक या समय सीमा नहीं।','ಸೂಚನೆಗಾಗಿ ಕಾಯಿರಿ, ಸಿದ್ಧವಾದಾಗ ಟ್ಯಾಪ್ ಮಾಡಿ. ವೇಗದ ಅಂಕ ಅಥವಾ ಸಮಯ ಮಿತಿ ಇಲ್ಲ.'],
  vibrate:['Optional vibration on cue','संकेत पर वैकल्पिक कंपन','ಸೂಚನೆಗೆ ಐಚ್ಛಿಕ ಕಂಪನ'],
  cueFallback:['The cue always has text and color. Vibration depends on device support.','संकेत में हमेशा शब्द और रंग हैं। कंपन उपकरण पर निर्भर है।','ಸೂಚನೆಯಲ್ಲಿ ಸದಾ ಪಠ್ಯ ಮತ್ತು ಬಣ್ಣ ಇವೆ. ಕಂಪನ ಸಾಧನದ ಬೆಂಬಲವನ್ನು ಅವಲಂಬಿಸಿದೆ.'],
  familiar:['Try one optional familiarisation tap','एक वैकल्पिक परिचय टैप करें','ಒಂದು ಐಚ್ಛಿಕ ಪರಿಚಯ ಟ್ಯಾಪ್ ಮಾಡಿ'],
  familiarTitle:['Familiarisation only','केवल परिचय','ಪರಿಚಯ ಮಾತ್ರ'],
  familiarResult:['Your familiarisation response: {value}. This does not measure ability or change your score.','आपका परिचय टैप: {value}। इससे क्षमता नहीं मापी जाती और अंक नहीं बदलते।','ನಿಮ್ಮ ಪರಿಚಯ ಪ್ರತಿಕ್ರಿಯೆ: {value}. ಇದು ಸಾಮರ್ಥ್ಯವನ್ನು ಅಳೆಯುವುದಿಲ್ಲ ಅಥವಾ ಅಂಕ ಬದಲಿಸುವುದಿಲ್ಲ.'],
  start:['Start first attempt','पहला प्रयास शुरू करें','ಮೊದಲ ಪ್ರಯತ್ನ ಪ್ರಾರಂಭಿಸಿ'],
  second:['Try again','फिर कोशिश करें','ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ'],
  ready:['Tap when the circle turns blue.','गोला नीला होने पर टैप करें।','ವೃತ್ತ ನೀಲಿಯಾದಾಗ ಟ್ಯಾಪ್ ಮಾಡಿ.'],
  readySlow:['When the cue appears, tap whenever you feel ready.','संकेत आने के बाद जब तैयार हों तब टैप करें।','ಸೂಚನೆ ಬಂದ ನಂತರ ನೀವು ಸಿದ್ಧವಾದಾಗ ಟ್ಯಾಪ್ ಮಾಡಿ.'],
  wait:['Wait for the cue','संकेत की प्रतीक्षा करें','ಸೂಚನೆಗಾಗಿ ಕಾಯಿರಿ'],
  go:['Tap now','अभी टैप करें','ಈಗ ಟ್ಯಾಪ್ ಮಾಡಿ'],
  goSlow:['Ready — tap at your pace','तैयार — अपनी गति से टैप करें','ಸಿದ್ಧ — ನಿಮ್ಮ ವೇಗದಲ್ಲಿ ಟ್ಯಾಪ್ ಮಾಡಿ'],
  recorded:['Tap recorded','टैप दर्ज हुआ','ಟ್ಯಾಪ್ ದಾಖಲಾಗಿದೆ'],
  input:['Tap or press Space. No breathing exercise.','टैप या स्पेस दबाएँ। साँस का अभ्यास नहीं।','ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ ಸ್ಪೇಸ್ ಒತ್ತಿ. ಉಸಿರಾಟದ ಅಭ್ಯಾಸ ಇಲ್ಲ.'],
  attempt:['Attempt {n}/2','प्रयास {n}/2','ಪ್ರಯತ್ನ {n}/2'],
  cancel:['Cancel attempt','प्रयास रोकें','ಪ್ರಯತ್ನ ರದ್ದುಮಾಡಿ'],
  restart:['Restart attempt','प्रयास फिर शुरू करें','ಪ್ರಯತ್ನ ಪುನಃ ಪ್ರಾರಂಭಿಸಿ'],
  early:['Early','पहले','ಮೊದಲು'],
  late:['Late','बाद में','ನಂತರ'],
  near:['Inside screen game window','स्क्रीन खेल की समय सीमा में','ಪರದೆ ಆಟದ ಸಮಯ ಮಿತಿಯೊಳಗೆ'],
  miss:['Retry · unavailable','फिर कोशिश करें · उपलब्ध नहीं','ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ · ಲಭ್ಯವಿಲ್ಲ'],
  done:['Completed · untimed','पूरा · बिना समय सीमा','ಪೂರ್ಣ · ಸಮಯ ಮಿತಿಯಿಲ್ಲದೆ'],
  waiting:['Waiting','बाकी','ಬಾಕಿ'],
  measured:['Observed screen tap','दर्ज स्क्रीन टैप','ದಾಖಲಾದ ಪರದೆ ಟ್ಯಾಪ್'],
  self:['Confidence · self-report','भरोसा · स्वयं बताया','ವಿಶ್ವಾಸ · ಸ್ವಂತ ಹೇಳಿಕೆ'],
  synthetic:['Scripted learning example','अभ्यास का निर्धारित उदाहरण','ಅಭ್ಯಾಸದ ಪೂರ್ವನಿಗದಿತ ಉದಾಹರಣೆ'],
  unavailable:['Observation unavailable','अवलोकन उपलब्ध नहीं','ಅವಲೋಕನ ಲಭ್ಯವಿಲ್ಲ'],
  before:['Before the result','नतीजे से पहले','ಫಲಿತಾಂಶಕ್ಕೂ ಮೊದಲು'],
  sure:['How sure are you that your tap was near the cue?','क्या आपको भरोसा है कि आपने संकेत के पास टैप किया?','ಸೂಚನೆಯ ಹತ್ತಿರ ಟ್ಯಾಪ್ ಮಾಡಿರುವ ಬಗ್ಗೆ ಎಷ್ಟು ಖಚಿತತೆ ಇದೆ?'],
  sureSlow:['How sure are you that you followed the cue?','क्या आपको भरोसा है कि आपने संकेत का पालन किया?','ಸೂಚನೆಯನ್ನು ಅನುಸರಿಸಿದ ಬಗ್ಗೆ ಎಷ್ಟು ಖಚಿತತೆ ಇದೆ?'],
  low:['Not sure','पक्का नहीं','ಖಚಿತವಿಲ್ಲ'],
  some:['Somewhat sure','कुछ भरोसा है','ಸ್ವಲ್ಪ ಖಚಿತ'],
  high:['Very sure','पूरा भरोसा है','ಬಹಳ ಖಚಿತ'],
  skip:['Skip','छोड़ें','ಬಿಟ್ಟುಬಿಡಿ'],
  confSeparate:['Your confidence is a separate self-report; it does not change the observation.','आपका भरोसा अलग से दर्ज है; इससे अवलोकन नहीं बदलता।','ನಿಮ್ಮ ವಿಶ್ವಾಸ ಪ್ರತ್ಯೇಕ ಸ್ವಂತ ಹೇಳಿಕೆ; ಇದು ಅವಲೋಕನವನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ.'],
  mismatch:['Your high confidence and screen result differ. Discuss the cue; understanding is tested separately.','आपके अधिक भरोसे और स्क्रीन के नतीजे में अंतर है। संकेत पर चर्चा करें; समझ की अलग जाँच होगी।','ಹೆಚ್ಚಿನ ವಿಶ್ವಾಸ ಮತ್ತು ಪರದೆ ಫಲಿತಾಂಶ ಭಿನ್ನವಾಗಿದೆ. ಸೂಚನೆಯ ಬಗ್ಗೆ ಚರ್ಚಿಸಿ; ತಿಳುವಳಿಕೆಯ ಪರೀಕ್ಷೆ ಪ್ರತ್ಯೇಕವಾಗಿದೆ.'],
  firstTap:['First attempt','पहला प्रयास','ಮೊದಲ ಪ್ರಯತ್ನ'],
  secondTap:['Second attempt','दूसरा प्रयास','ಎರಡನೇ ಪ್ರಯತ್ನ'],
  closer:['Second tap was {value} ms closer to the cue.','दूसरा टैप संकेत से {value} ms कम दूर था।','ಎರಡನೇ ಟ್ಯಾಪ್ ಸೂಚನೆಗೆ {value} ms ಹತ್ತಿರವಿತ್ತು.'],
  farther:['Second tap was {value} ms farther from the cue.','दूसरा टैप संकेत से {value} ms अधिक दूर था।','ಎರಡನೇ ಟ್ಯಾಪ್ ಸೂಚನೆಯಿಂದ {value} ms ದೂರವಿತ್ತು.'],
  equal:['Both taps were equally far from the cue.','दोनों टैप संकेत से समान दूरी पर थे।','ಎರಡೂ ಟ್ಯಾಪ್‌ಗಳು ಸೂಚನೆಯಿಂದ ಸಮಾನ ದೂರದಲ್ಲಿದ್ದವು.'],
  compareLater:['Compare after the second attempt.','दूसरे प्रयास के बाद तुलना करें।','ಎರಡನೇ ಪ್ರಯತ್ನದ ನಂತರ ಹೋಲಿಸಿ.'],
  cannotCompare:['Comparison unavailable: an attempt has no usable observation.','तुलना उपलब्ध नहीं: एक प्रयास में विश्वसनीय अवलोकन नहीं है।','ಹೋಲಿಕೆ ಲಭ್ಯವಿಲ್ಲ: ಒಂದು ಪ್ರಯತ್ನಕ್ಕೆ ಬಳಸಬಹುದಾದ ಅವಲೋಕನ ಇಲ್ಲ.'],
  untimedPair:['Practice completion only. There is no timing comparison.','केवल अभ्यास पूरा होना। समय की तुलना नहीं है।','ಅಭ್ಯಾಸ ಪೂರ್ಣಗೊಂಡಿದ್ದು ಮಾತ್ರ. ಸಮಯದ ಹೋಲಿಕೆ ಇಲ್ಲ.'],
  correctEarly:['Your tap preceded the cue. Wait until the cue appears.','आपका टैप संकेत से पहले था। संकेत आने तक रुकें।','ನಿಮ್ಮ ಟ್ಯಾಪ್ ಸೂಚನೆಗೂ ಮೊದಲು ಬಂತು. ಸೂಚನೆ ಬರುವವರೆಗೆ ಕಾಯಿರಿ.'],
  correctLate:['Your tap followed the cue. You can retry or switch to untimed practice.','आपका टैप संकेत के बाद था। दोबारा कोशिश करें या बिना समय सीमा अभ्यास चुनें।','ನಿಮ್ಮ ಟ್ಯಾಪ್ ಸೂಚನೆಯ ನಂತರ ಬಂತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಸಮಯ ಮಿತಿಯಿಲ್ಲದ ಅಭ್ಯಾಸ ಆರಿಸಿ.'],
  correctNear:['Your tap fell within the screen game window. Explain the order in a fresh example.','आपका टैप स्क्रीन खेल की सीमा में था। नए उदाहरण में क्रम समझाएँ।','ನಿಮ್ಮ ಟ್ಯಾಪ್ ಪರದೆ ಆಟದ ಮಿತಿಯೊಳಗಿತ್ತು. ಹೊಸ ಉದಾಹರಣೆಯಲ್ಲಿ ಕ್ರಮ ವಿವರಿಸಿ.'],
  correctMissing:['We did not record a usable observation. Ask for a demonstration or retry without a time limit.','विश्वसनीय अवलोकन दर्ज नहीं हुआ। दिखाकर समझाने को कहें या बिना समय सीमा दोबारा करें।','ಬಳಸಬಹುದಾದ ಅವಲೋಕನ ದಾಖಲಾಗಲಿಲ್ಲ. ತೋರಿಸಿ ವಿವರಿಸಲು ಕೇಳಿ ಅಥವಾ ಸಮಯ ಮಿತಿಯಿಲ್ಲದೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'],
  correctSlow:['You responded to the cue at your own pace. Understanding is checked separately.','आपने अपनी गति से संकेत का जवाब दिया। समझ की अलग से जाँच होगी।','ನಿಮ್ಮ ವೇಗದಲ್ಲಿ ಸೂಚನೆಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಿದ್ದೀರಿ. ತಿಳುವಳಿಕೆಯ ಪರೀಕ್ಷೆ ಪ್ರತ್ಯೇಕವಾಗಿದೆ.'],
  correction:['One correction','एक सुधार','ಒಂದು ತಿದ್ದುಪಡಿ'],
  practiceDone:['Practice complete','अभ्यास पूरा','ಅಭ್ಯಾಸ ಪೂರ್ಣ'],
  retry:['Retry needed','दोबारा कोशिश ज़रूरी','ಮತ್ತೆ ಪ್ರಯತ್ನ ಅಗತ್ಯ'],
  help:['Ask for a demonstration','दिखाकर समझाने को कहें','ತೋರಿಸಿ ವಿವರಿಸಲು ಕೇಳಿ'],
  helpTitle:['Show the learner','सीखने वाले को दिखाएँ','ಕಲಿಯುವವರಿಗೆ ತೋರಿಸಿ'],
  helpText:['Ask your supporter to demonstrate the screen task. Continue when ready.','सहायक से स्क्रीन अभ्यास दिखाने को कहें। तैयार होने पर आगे बढ़ें।','ಸಹಾಯಕರಿಗೆ ಪರದೆ ಅಭ್ಯಾಸ ತೋರಿಸಲು ಕೇಳಿ. ಸಿದ್ಧವಾದಾಗ ಮುಂದುವರಿಯಿರಿ.'],
  new:['New guided session','नया अभ्यास सत्र','ಹೊಸ ಮಾರ್ಗದರ್ಶಿತ ಅಭ್ಯಾಸ'],
  untimedNew:['Start a fresh untimed session','बिना समय सीमा नया सत्र शुरू करें','ಸಮಯ ಮಿತಿಯಿಲ್ಲದ ಹೊಸ ಅಭ್ಯಾಸ ಆರಂಭಿಸಿ'],
  exit:['End session','सत्र समाप्त करें','ಅಭ್ಯಾಸ ಮುಗಿಸಿ'],
  replay:['Compare your taps on one timeline','अपने टैप एक समयरेखा पर देखें','ನಿಮ್ಮ ಟ್ಯಾಪ್‌ಗಳನ್ನು ಒಂದೇ ಸಮಯರೇಖೆಯಲ್ಲಿ ಹೋಲಿಸಿ'],
  replayHint:['Earlier ← time → Later. Blue line = cue.','पहले ← समय → बाद में। नीली रेखा = संकेत।','ಮೊದಲು ← ಸಮಯ → ನಂತರ. ನೀಲಿ ಗೆರೆ = ಸೂಚನೆ.'],
  aligned:['Aligned screen example','संकेत के साथ स्क्रीन उदाहरण','ಸೂಚನೆಗೆ ಹೊಂದಿದ ಪರದೆ ಉದಾಹರಣೆ'],
  replayLimit:['Observed taps and a scripted zero-delay reference only. No movement video or clinical target.','केवल दर्ज टैप और शून्य-विलंब का उदाहरण। कोई वीडियो या चिकित्सा लक्ष्य नहीं।','ದಾಖಲಾದ ಟ್ಯಾಪ್‌ಗಳು ಮತ್ತು ಶೂನ್ಯ ವಿಳಂಬದ ಉದಾಹರಣೆ ಮಾತ್ರ. ಚಲನೆಯ ವಿಡಿಯೊ ಅಥವಾ ವೈದ್ಯಕೀಯ ಗುರಿ ಇಲ್ಲ.'],
  audio:['Replay example audio','उदाहरण की आवाज़ सुनें','ಉದಾಹರಣೆಯ ಧ್ವನಿ ಕೇಳಿ'],
  stopAudio:['Stop example audio','उदाहरण की आवाज़ रोकें','ಉದಾಹರಣೆಯ ಧ್ವನಿ ನಿಲ್ಲಿಸಿ'],
  audioHint:['Prerecorded illustrative example; live correction is written above.','पहले से रिकॉर्ड किया गया उदाहरण; वास्तविक सुधार ऊपर लिखा है।','ಮೊದಲೇ ಧ್ವನಿಮುದ್ರಿಸಿದ ಉದಾಹರಣೆ; ನಿಜವಾದ ತಿದ್ದುಪಡಿ ಮೇಲೆ ಇದೆ.'],
  audioError:['Audio unavailable. Read the text instead.','आवाज़ उपलब्ध नहीं है। दिए गए शब्द पढ़ें।','ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಪಠ್ಯ ಓದಿ.'],
  quiz:['Teach it back','समझाकर बताएँ','ಅರ್ಥವನ್ನು ವಿವರಿಸಿ'],
  q1:['Question 1 of 2','प्रश्न 1 / 2','ಪ್ರಶ್ನೆ 1 / 2'],
  q2:['Question 2 of 2','प्रश्न 2 / 2','ಪ್ರಶ್ನೆ 2 / 2'],
  qWhich:['Which event happened first?','कौन पहले हुआ?','ಯಾವ ಘಟನೆ ಮೊದಲು ನಡೆಯಿತು?'],
  qUnknown:['The cue is visible but the tap was not recorded. What can you tell?','संकेत दिख रहा है लेकिन टैप दर्ज नहीं हुआ। क्या बता सकते हैं?','ಸೂಚನೆ ಕಾಣುತ್ತಿದೆ ಆದರೆ ಟ್ಯಾಪ್ ದಾಖಲಾಗಿಲ್ಲ. ಏನು ಹೇಳಬಹುದು?'],
  qEqual:['Both markers occur together. Which happened first?','दोनों चिह्न साथ हैं। कौन पहले हुआ?','ಎರಡೂ ಗುರುತುಗಳು ಒಟ್ಟಿಗೆ ಇವೆ. ಯಾವುದು ಮೊದಲು?'],
  cue:['Cue','संकेत','ಸೂಚನೆ'],
  tap:['Tap','टैप','ಟ್ಯಾಪ್'],
  together:['Together','साथ में','ಒಟ್ಟಿಗೆ'],
  unknown:['Insufficient evidence','पर्याप्त जानकारी नहीं','ಸಾಕಷ್ಟು ಸಾಕ್ಷ್ಯ ಇಲ್ಲ'],
  qaEarly:['Tap came before the cue.','टैप संकेत से पहले हुआ।','ಟ್ಯಾಪ್ ಸೂಚನೆಗೂ ಮೊದಲು ಬಂತು.'],
  qaLate:['Cue came before the tap.','संकेत टैप से पहले हुआ।','ಸೂಚನೆ ಟ್ಯಾಪ್‌ಗೂ ಮೊದಲು ಬಂತು.'],
  qaEqual:['Cue and tap are aligned in this example.','इस उदाहरण में संकेत और टैप साथ हैं।','ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಸೂಚನೆ ಮತ್ತು ಟ್ಯಾಪ್ ಒಂದೇ ಸಮಯದಲ್ಲಿ ಇವೆ.'],
  qaUnknown:['No tap is observed; its order is unknown.','टैप दर्ज नहीं है; उसका क्रम पता नहीं।','ಟ್ಯಾಪ್ ದಾಖಲಾಗಿಲ್ಲ; ಅದರ ಕ್ರಮ ತಿಳಿದಿಲ್ಲ.'],
  yes:['Correct for this example.','इस उदाहरण के लिए सही।','ಈ ಉದಾಹರಣೆಗೆ ಸರಿಯಾಗಿದೆ.'],
  no:['Review this example.','यह उदाहरण फिर समझें।','ಈ ಉದಾಹರಣೆಯನ್ನು ಮತ್ತೆ ನೋಡಿ.'],
  next:['Try a different question','एक अलग प्रश्न करें','ಬೇರೆ ಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಿಸಿ'],
  supported:['Guided question: read positions from left to right.','सहायक प्रश्न: बाएँ से दाएँ चिह्न देखें।','ಮಾರ್ಗದರ್ಶಿತ ಪ್ರಶ್ನೆ: ಎಡದಿಂದ ಬಲಕ್ಕೆ ಗುರುತುಗಳನ್ನು ನೋಡಿ.'],
  independent:['Independent question','स्वतंत्र प्रश्न','ಸ್ವತಂತ್ರ ಪ್ರಶ್ನೆ'],
  qLimit:['This checks screen-task understanding only.','यह केवल स्क्रीन अभ्यास की समझ जाँचता है।','ಇದು ಪರದೆ ಅಭ್ಯಾಸದ ತಿಳುವಳಿಕೆಯನ್ನು ಮಾತ್ರ ಪರೀಕ್ಷಿಸುತ್ತದೆ.'],
  understanding:['Understanding','समझ','ತಿಳುವಳಿಕೆ'],
  correctCount:['{n}/{total} fresh questions answered correctly','{n}/{total} नए प्रश्न सही','{n}/{total} ಹೊಸ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಿಯಾದ ಉತ್ತರ'],
  pendingQuiz:['Complete fresh questions to check understanding.','समझ जाँचने के लिए नए प्रश्न पूरे करें।','ತಿಳುವಳಿಕೆ ಪರೀಕ್ಷಿಸಲು ಹೊಸ ಪ್ರಶ್ನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.'],
  practice:['Practice','अभ्यास','ಅಭ್ಯಾಸ'],
  practiceCount:['{n}/2 usable attempts','{n}/2 उपयोगी प्रयास','{n}/2 ಬಳಸಬಹುದಾದ ಪ್ರಯತ್ನಗಳು'],
  selfCount:['{n} confidence responses recorded','भरोसे के {n} जवाब दर्ज','ವಿಶ್ವಾಸದ {n} ಪ್ರತಿಕ್ರಿಯೆಗಳು ದಾಖಲಾಗಿವೆ'],
  recall:['Recall','याद रखना','ನೆನಪು'],
  recallPending:['Not assessed yet. A future next-day check needs real elapsed time.','अभी जाँच नहीं हुई। अगले दिन की जाँच में वास्तव में समय बीतना चाहिए।','ಇನ್ನೂ ಪರೀಕ್ಷಿಸಲಾಗಿಲ್ಲ. ಮರುದಿನದ ಪರೀಕ್ಷೆಗೆ ನಿಜವಾಗಿ ಸಮಯ ಕಳೆಯಬೇಕು.'],
  recommend:['Recommended next step','सुझाया अगला कदम','ಶಿಫಾರಸು ಮಾಡಿದ ಮುಂದಿನ ಹಂತ'],
  recommendHelp:['Review the missed concept with your supporter, then try a fresh question.','सहायक के साथ छूटी हुई बात समझें, फिर नया प्रश्न करें।','ತಪ್ಪಿದ ವಿಷಯವನ್ನು ಸಹಾಯಕರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ, ಹೊಸ ಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಿಸಿ.'],
  recommendAccess:['Try the untimed lesson or ask for a demonstration; speed is not understanding.','बिना समय सीमा अभ्यास करें या दिखाने को कहें; गति समझ का माप नहीं है।','ಸಮಯ ಮಿತಿಯಿಲ್ಲದ ಅಭ್ಯಾಸ ಮಾಡಿ ಅಥವಾ ತೋರಿಸಲು ಕೇಳಿ; ವೇಗ ತಿಳುವಳಿಕೆಯ ಅಳತೆಯಲ್ಲ.'],
  recommendRecall:['Plan an independent example later. Delayed recall is a proposed feature.','बाद में स्वतंत्र उदाहरण की योजना बनाएँ। देरी के बाद याद की जाँच प्रस्तावित है।','ನಂತರ ಸ್ವತಂತ್ರ ಉದಾಹರಣೆಯನ್ನು ಯೋಜಿಸಿ. ವಿಳಂಬದ ನೆನಪಿನ ಪರೀಕ್ಷೆ ಪ್ರಸ್ತಾಪಿತವಾಗಿದೆ.'],
  recommendQuiz:['Answer a fresh example before moving on.','आगे बढ़ने से पहले नया उदाहरण हल करें।','ಮುಂದುವರಿಯುವ ಮೊದಲು ಹೊಸ ಉದಾಹರಣೆಗೆ ಉತ್ತರಿಸಿ.'],
  boundary:['Screen exercise only. No medicine, breathing exercise, diagnosis, clinical grade, camera, or AI. Guided results disappear on exit.','केवल स्क्रीन अभ्यास। कोई दवा, साँस का अभ्यास, निदान, चिकित्सा अंक, कैमरा या AI नहीं। सत्र से निकलने पर नतीजे मिटते हैं।','ಪರದೆ ಅಭ್ಯಾಸ ಮಾತ್ರ. ಔಷಧ, ಉಸಿರಾಟದ ಅಭ್ಯಾಸ, ರೋಗನಿರ್ಣಯ, ವೈದ್ಯಕೀಯ ಅಂಕ, ಕ್ಯಾಮೆರಾ ಅಥವಾ AI ಇಲ್ಲ. ಅಭ್ಯಾಸ ಮುಗಿಸಿದಾಗ ಫಲಿತಾಂಶಗಳು ಅಳಿಯುತ್ತವೆ.'],
  offline:['Offline · guided results stay in memory','ऑफ़लाइन · नतीजे केवल अस्थायी मेमोरी में','ಆಫ್‌ಲೈನ್ · ಫಲಿತಾಂಶಗಳು ತಾತ್ಕಾಲಿಕ ಮೆಮೊರಿಯಲ್ಲಿ'],
  footer:['Practice only · No breath detection','केवल अभ्यास · साँस की पहचान नहीं','ಅಭ್ಯಾಸ ಮಾತ್ರ · ಉಸಿರಾಟ ಪತ್ತೆ ಇಲ್ಲ'],
  anonymous:['Anonymous','गुमनाम','ಅನಾಮಧೇಯ'],
  overview:['Overview','मुख्य पृष्ठ','ಮುಖ್ಯ ಪುಟ'],
  history:['History','इतिहास','ಇತಿಹಾಸ'],
  guide:['How to use','कैसे उपयोग करें','ಬಳಸುವ ವಿಧಾನ'],
  passport:['Learning Passport · session preview','सीखने का पासपोर्ट · सत्र की झलक','ಕಲಿಕೆಯ ಪಾಸ್‌ಪೋರ್ಟ್ · ಅಭ್ಯಾಸದ ಮುನ್ನೋಟ'],
  eduReview:['Educator review','शिक्षक की समीक्षा','ತರಬೇತುದಾರರ ಪರಿಶೀಲನೆ'],
  requested:['Demonstration requested','दिखाकर समझाने का अनुरोध','ತೋರಿಸಿ ವಿವರಿಸಲು ವಿನಂತಿ'],
  notRecorded:['No educator assessment recorded','शिक्षक का मूल्यांकन दर्ज नहीं','ತರಬೇತುದಾರರ ಮೌಲ್ಯಮಾಪನ ದಾಖಲಾಗಿಲ್ಲ'],
  sound:['Optional sound cues','वैकल्पिक ध्वनि संकेत','ಐಚ್ಛಿಕ ಧ್ವನಿ ಸೂಚನೆಗಳು'],
  readAloud:['Read this screen aloud (local voice)','यह स्क्रीन पढ़कर सुनाएँ (स्थानीय आवाज़)','ಈ ಪರದೆಯನ್ನು ಓದಿ ಕೇಳಿಸಿ (ಸ್ಥಳೀಯ ಧ್ವನಿ)'],
  voiceUnavailable:['No matching offline voice available. Use text, a screen reader or your supporter.','उपयुक्त ऑफ़लाइन आवाज़ नहीं है। पाठ, स्क्रीन रीडर या सहायक का उपयोग करें।','ಹೊಂದುವ ಆಫ್‌ಲೈನ್ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಪಠ್ಯ, ಸ್ಕ್ರೀನ್ ರೀಡರ್ ಅಥವಾ ಸಹಾಯಕರನ್ನು ಬಳಸಿ.'],
  voiceNote:['Read-aloud depends on an installed offline voice. Text and prerecorded examples remain available.','पढ़कर सुनाना स्थापित ऑफ़लाइन आवाज़ पर निर्भर है। पाठ और रिकॉर्ड किए उदाहरण उपलब्ध हैं।','ಓದಿ ಕೇಳಿಸುವುದು ಸ್ಥಾಪಿತ ಆಫ್‌ಲೈನ್ ಧ್ವನಿಯನ್ನು ಅವಲಂಬಿಸಿದೆ. ಪಠ್ಯ ಮತ್ತು ಧ್ವನಿಮುದ್ರಿತ ಉದಾಹರಣೆಗಳು ಲಭ್ಯವಿವೆ.'],
  whatIf:['What-if simulator','अगर ऐसा होता तो? — सिमुलेशन','ಹೀಗಿದ್ದರೆ ಏನಾಗುತ್ತಿತ್ತು? — ಸಿಮ್ಯುಲೇಶನ್'],
  whatIfText:['Move the simulated tap. Aim for the same point as the cue. Your recorded tap never changes.','नकली उदाहरण का टैप खिसकाएँ। संकेत के साथ मिलाएँ। दर्ज टैप कभी बदलता नहीं।','ಸಿಮ್ಯುಲೇಟ್ ಮಾಡಿದ ಟ್ಯಾಪ್ ಸರಿಸಿ. ಸೂಚನೆಗೆ ಹೊಂದಿಸಿ. ದಾಖಲಾಗಿರುವ ಟ್ಯಾಪ್ ಬದಲಾಗುವುದಿಲ್ಲ.'],
  actual:['Recorded screen tap','दर्ज स्क्रीन टैप','ದಾಖಲಾದ ಪರದೆ ಟ್ಯಾಪ್'],
  hypothetical:['Simulated tap','उदाहरण का टैप','ಸಿಮ್ಯುಲೇಟ್ ಮಾಡಿದ ಟ್ಯಾಪ್'],
  moveToCue:['Move example to the cue','उदाहरण को संकेत पर लाएँ','ಉದಾಹರಣೆಯನ್ನು ಸೂಚನೆಗೆ ಸರಿಸಿ'],
  simCompare:['Which simulated tap is closer to the cue?','कौन-सा उदाहरण टैप संकेत के पास है?','ಯಾವ ಸಿಮ್ಯುಲೇಟ್ ಮಾಡಿದ ಟ್ಯಾಪ್ ಸೂಚನೆಗೆ ಹತ್ತಿರವಿದೆ?'],
  optionA:['Example A','उदाहरण A','ಉದಾಹರಣೆ A'],
  optionB:['Example B','उदाहरण B','ಉದಾಹರಣೆ B'],
  tie:['Same distance','समान दूरी','ಸಮಾನ ದೂರ'],
  simCorrect:['Correct: compare absolute distance to the cue.','सही: संकेत से दूरी की तुलना करें।','ಸರಿ: ಸೂಚನೆಯಿಂದ ದೂರವನ್ನು ಹೋಲಿಸಿ.'],
  simReview:['Compare both distances to zero again.','शून्य से दोनों दूरियों की फिर तुलना करें।','ಶೂನ್ಯದಿಂದ ಎರಡೂ ದೂರಗಳನ್ನು ಮತ್ತೆ ಹೋಲಿಸಿ.'],
  simulatedOnly:['Both choices are educational screen simulations. No dose or breath is estimated.','दोनों विकल्प स्क्रीन अभ्यास के उदाहरण हैं। दवा की मात्रा या साँस नहीं मापी जाती।','ಎರಡೂ ಆಯ್ಕೆಗಳು ಶೈಕ್ಷಣಿಕ ಪರದೆ ಸಿಮ್ಯುಲೇಶನ್‌ಗಳು. ಔಷಧ ಪ್ರಮಾಣ ಅಥವಾ ಉಸಿರಾಟ ಅಂದಾಜಿಸಲಾಗುವುದಿಲ್ಲ.'],
  teachTitle:['VayuTeach · scripted preview','VayuTeach · निर्धारित उदाहरण','VayuTeach · ಪೂರ್ವನಿಗದಿತ ಮುನ್ನೋಟ'],
  virtualEarly:['Virtual learner: “I think the cue came first.”','आभासी सीखने वाला: “मुझे लगता है संकेत पहले आया।”','ವರ್ಚುವಲ್ ಕಲಿಯುವವರು: “ಸೂಚನೆ ಮೊದಲು ಬಂತು ಎಂದು ಅನಿಸುತ್ತಿದೆ.”'],
  virtualLate:['Virtual learner: “I think my tap came first.”','आभासी सीखने वाला: “मुझे लगता है मेरा टैप पहले हुआ।”','ವರ್ಚುವಲ್ ಕಲಿಯುವವರು: “ನನ್ನ ಟ್ಯಾಪ್ ಮೊದಲು ಬಂತು ಎಂದು ಅನಿಸುತ್ತಿದೆ.”'],
  virtualEqual:['Virtual learner: “I think my tap was early.”','आभासी सीखने वाला: “मुझे लगता है मेरा टैप पहले था।”','ವರ್ಚುವಲ್ ಕಲಿಯುವವರು: “ನನ್ನ ಟ್ಯಾಪ್ ಮೊದಲು ಬಂತು ಎಂದು ಅನಿಸುತ್ತಿದೆ.”'],
  virtualUnknown:['Virtual learner: “I am sure the tap came first, even without both observations.”','आभासी सीखने वाला: “दोनों अवलोकन नहीं हैं, फिर भी मुझे पक्का लगता है टैप पहले था।”','ವರ್ಚುವಲ್ ಕಲಿಯುವವರು: “ಎರಡೂ ಅವಲೋಕನ ಇಲ್ಲದಿದ್ದರೂ ಟ್ಯಾಪ್ ಮೊದಲು ಬಂತು ಎಂದು ನನಗೆ ಖಚಿತವಾಗಿದೆ.”'],
  virtualCorrect:['Virtual learner: “Thanks! Now I can explain the order.”','आभासी सीखने वाला: “धन्यवाद! अब मैं क्रम समझा सकता हूँ।”','ವರ್ಚುವಲ್ ಕಲಿಯುವವರು: “ಧನ್ಯವಾದಗಳು! ಈಗ ನಾನು ಕ್ರಮ ವಿವರಿಸಬಲ್ಲೆ.”'],
  virtualRetry:['Virtual learner: “Let’s check the evidence before deciding.”','आभासी सीखने वाला: “निर्णय से पहले जानकारी जाँचें।”','ವರ್ಚುವಲ್ ಕಲಿಯುವವರು: “ನಿರ್ಧಾರಕ್ಕೂ ಮೊದಲು ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲಿಸೋಣ.”'],
  virtualRepeat:['Corrected scripted rehearsal','सुधारा हुआ निर्धारित अभ्यास','ತಿದ್ದಿದ ಪೂರ್ವನಿಗದಿತ ಅಭ್ಯಾಸ'],
  virtualMissing:['Virtual learner requests another observation. No timing is invented.','आभासी सीखने वाला फिर अवलोकन माँगता है। समय नहीं गढ़ा जाता।','ವರ್ಚುವಲ್ ಕಲಿಯುವವರು ಮತ್ತೊಂದು ಅವಲೋಕನ ಕೇಳುತ್ತಾರೆ. ಕಲ್ಪಿತ ಸಮಯ ನೀಡುವುದಿಲ್ಲ.'],
  qUnknownCue:['A tap is visible but the cue was not recorded. What can you tell?','टैप दिख रहा है लेकिन संकेत दर्ज नहीं हुआ। क्या बता सकते हैं?','ಟ್ಯಾಪ್ ಕಾಣುತ್ತಿದೆ ಆದರೆ ಸೂಚನೆ ದಾಖಲಾಗಿಲ್ಲ. ಏನು ಹೇಳಬಹುದು?'],
  qaUnknownCue:['No cue is observed; event order is unknown.','संकेत दर्ज नहीं है; क्रम पता नहीं।','ಸೂಚನೆ ದಾಖಲಾಗಿಲ್ಲ; ಕ್ರಮ ತಿಳಿದಿಲ್ಲ.'],
  position:['Position {value} on a scale from 0 to 100','0 से 100 की रेखा पर स्थान {value}','0 ರಿಂದ 100 ರ ರೇಖೆಯಲ್ಲಿ ಸ್ಥಾನ {value}'],
  printSummary:['Print / save this anonymous summary','यह गुमनाम सारांश प्रिंट या सहेजें','ಈ ಅನಾಮಧೇಯ ಸಾರಾಂಶವನ್ನು ಮುದ್ರಿಸಿ ಅಥವಾ ಉಳಿಸಿ'],
  alone:['Comparison of speed is not a test of comprehension or dexterity.','गति की तुलना समझ या हाथ की क्षमता की जाँच नहीं है।','ವೇಗದ ಹೋಲಿಕೆ ತಿಳುವಳಿಕೆ ಅಥವಾ ಕೈ ಚಲನೆಯ ಸಾಮರ್ಥ್ಯದ ಪರೀಕ್ಷೆಯಲ್ಲ.']
};
function lword(lang,key,vars={}){
 const row=lessonStrings[key];
 if(!row)throw Error('Unknown lesson string: '+key);
 return row[lang].replace(/\{(\w+)\}/g,(_,k)=>String(vars[k]));
}
const questionBank=[
 {id:'early-a',kind:'early',pos:23,correct:'tap',why:'qaEarly'},
 {id:'late-a',kind:'late',pos:77,correct:'cue',why:'qaLate'},
 {id:'early-b',kind:'early',pos:36,correct:'tap',why:'qaEarly'},
 {id:'late-b',kind:'late',pos:67,correct:'cue',why:'qaLate'},
 {id:'equal-a',kind:'equal',pos:50,correct:'together',why:'qaEqual'},
 {id:'equal-b',kind:'equal',cuePos:35,pos:35,correct:'together',why:'qaEqual'},
 {id:'missing-a',kind:'missing',pos:null,correct:'unknown',why:'qaUnknown'},
 {id:'missing-b',kind:'missing',cuePos:null,pos:70,correct:'unknown',why:'qaUnknownCue'}
];
function freshQuestion(excluded=[],kind){
 const pool=questionBank.filter(q=>!excluded.includes(q.id)&&(!kind||q.kind===kind));
 const fallback=questionBank.filter(q=>!excluded.includes(q.id));
 const choices=pool.length?pool:fallback;
 return choices[Math.floor(Math.random()*choices.length)];
}
function nextQuestion(g){
 const last=g.questions[g.questions.length-1], used=g.questions.map(q=>q.id);
 const supported=!last.correctAnswer||g.confidence.some(c=>c===1||c===2);
 // Recheck a missed concept with a different diagram when a variant exists.
 // When a learner understands it and expresses confidence, ask about a missing event.
 const q=freshQuestion(used,!last.correctAnswer?last.kind:supported?'equal':'missing');
 return Object.assign({},q,{supported,answer:null,correctAnswer:null});
}
function newGuided(lang=0,prefs={}){
 return {lang,mode:prefs.mode==='untimed'?'untimed':'timed',haptic:Boolean(prefs.haptic),sound:Boolean(prefs.sound),whatIf:null,whatIfAnswer:null,role:prefs.role==='family'?'family':'educator',attempts:[],confidence:[],pending:null,help:false,familiar:undefined,questions:[]};
}
function guideStatus(value){
 return value==='completed'?'done':value===null?'miss':value===undefined?'waiting':value< -150?'early':value>400?'late':'near';
}
function summaryOf(g){
 const answers=g.questions.filter(q=>q.answer!==null),correct=answers.filter(q=>q.correctAnswer).length;
 const usable=g.attempts.filter(v=>v!==null).length;
 const recommended=g.help||(answers.length===2&&correct<2)?'recommendHelp':g.attempts.includes(null)?'recommendAccess':answers.length<2?'recommendQuiz':'recommendRecall';
 return {correct,answered:answers.length,usable,reported:g.confidence.filter(c=>c&&c!==4).length,recommended};
}
if(typeof module!=='undefined'&&module.exports)module.exports={lessonStrings,lword,questionBank,newGuided,freshQuestion,nextQuestion,guideStatus,summaryOf};
