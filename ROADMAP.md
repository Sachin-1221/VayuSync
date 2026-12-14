# VayuSync — staged development

[Official schedule and scoring](https://iqoobuilderscup.reskilll.com/) · [Terms](https://iqoobuilderscup.reskilll.com/terms/) · [Evidence](EVIDENCE.md)

14 December 2026. All future capabilities, sample sizes and targets below are proposals. No shortlist, interviews, hardware accuracy or clinical outcome is claimed. Work must be original and within the Cup window. Follow organizer directions for allowed starting material, recording and freeze. Each participant may be on only one eligible team.

## Before shortlist · deadline 15 December, 23:59 IST

One user: pharmacist or respiratory educator teaching one learner. One loop: **learn → practise → explain → retry → remember later**.

Version 1.4 freezes the Round 1 concept. The educator/caregiver-guided flow is primary, using multilingual draft prompts, an isolated optional familiarisation tap, timed or untimed attempts, optional cue sound/vibration, confidence before feedback, shared timeline replay, a What-If simulation, and VayuTeach's authored virtual learner with adaptive independent questions. The memory-only Learning Passport separates the observed exercise, self-report, comprehension, educator review request and unassessed recall. Dedicated anonymous APK and HTML disable personal storage. Read-aloud uses only matching offline voices where installed. Full eyes-free/TalkBack and actual haptics need physical validation.

A tap speed is not comprehension, dexterity or inhaler competence. No native camera/mic sensing or live model inference has been implemented. No personal retention history or delayed recall result exists. Review accessible text and audio with fluent speakers and educator; do not expand scope before submission.

- Run [the walkthrough](DEMO.md) on the team's phone in airplane mode. Show missed-tap refusal and a current anonymous session. Review translations with fluent speakers and practice wording with an educator if available.
- Offer the brief, voluntary [screen lesson check](PILOT.md#before-the-idea-deadline) to a reachable adult and pharmacist/educator. No consultation assumed.
- Submit the [pitch](SUBMISSION.md), [PDF](downloads/VayuSync-Round1.pdf) and repo. No video bundled; record a genuine phone walkthrough separately if required. Verify actual portal requirements, eligibility and roster.

## After shortlist · 16–20 December

Two parallel work streams, assigned by the two team members at kickoff. Protect the existing working screen lesson.

| Date | Device / sensing | Learning / evidence |
| --- | --- | --- |
| 16 Dec | CameraX preview and explicit permission; marker, light and motion calibration with a cardboard moving tab; covered-marker check. | Preserve anonymous shell. Review language and usability if educator/fluent speaker available. Define independent event interpretation rubric. |
| 17 Dec | Detect rest-to-pressed transition with frame timestamps. Check common clock and independent video reference if available. Drop unreliable frames, close camera. | Connect structured results, actual replay and retry. Distinguish timed, untimed, comprehension and self-report. Add independent educator observations. |
| 18 Dec | Freeze geometry baseline; compare one small local vision model on fresh clips; probe trainer release audio separately. | Extend authored VayuTeach corrections from observed mistakes; opt-in local Passport/recall if permitted. Start approved voluntary usability pilot only when ready. |
| 19 Dec | Negative controls for noise, lighting, occlusion, motion, denied permission, interrupted sessions and stale callbacks. Check timing against reference. | Independent practice and genuinely elapsed recall where feasible. Verify anonymous reset and module/language/version QR or print takeaway. Check aggregate dashboard and ask prospective buyers. |
| 20 Dec | Freeze reproducible installable phone build, verify airplane startup and sensor shutdown, show a live press and a refusal. | Required team video, exact scope, model/runtime, counts, failures, buyer hypothesis, attribution and submission. |

### Technical priority and exit gates

1. **Live phone proof:** calibration → physical press relative to cue → actual replay → repeat → covered-marker refusal. Use a nonmedical cardboard prop with high-contrast tab. No medication or breathing exercise. With uncertain cue/camera alignment use a coarse category within verified uncertainty, or unavailable. Never relabel this as inhaler coordination.
2. **Learning proof:** a fresh, independent event-order question, paired same-mode attempts and separate confidence. An invalid attempt must remain visible. Have the educator independently record observed events before revealing device output. Display disagreements, without overwriting the phone's result.
3. **Conditional acoustic lane:** use a legitimately supplied drug-free trainer, follow [BENCH](BENCH.md); release and breath onset are separate events. Estimate their gap only if independent synchronized references and held-out tests support both.
4. **Conditional recall:** opt-in on personal device only, actual next-day recall first; later Day 7 and 30 only when elapsed. QR or printable takeaway could encode module, language and content version only. No person identifier or linkable tracking code. If another phone unavailable, show a fresh local exercise without claiming handoff.
5. **Defer:** disease screening, dosing advice, device-specific instruction until professionally reviewed, unrestricted medical chatbot, remote sync, multi-device identity, complex scheduling. Prioritize live proof and learning evidence.

### Native architecture

Retain the stable WebView UI during the short build. Add a bounded Kotlin CameraX capture activity with explicit permission; use a calibrated region around the moving tab. Baseline is fixed geometry/color marker tracking (OpenCV or direct image analysis). Reject blur, occlusion, camera movement, calibration loss and frame gaps around the transition. Use a hysteresis state machine; one attempted transition per trial. Keep frames in memory, close each frame, release camera on exit, background or permission loss.

Compare camera sensor timestamps with elapsed realtime only for the matching timestamp source. Verify cue/display and camera alignment against independent video or synchronized reference, characterize timing uncertainty and abstain near category boundaries. See [Android documentation](https://developer.android.com/reference/android/hardware/camera2/CaptureResult#SENSOR_TIMESTAMP). The screen game window has no clinical meaning.

Return a bounded structured result containing source (screen / physical_prop / trainer_release / simulated / self_report / educator_confirmed), status (observed / missing / interrupted / ambiguous), attempt token and number, event type, time domain, reference uncertainty if measured and reason. Validate callback tokens and source before accepting; ignore duplicate/stale returns. No unrestricted WebView bridge, raw frames, person identifiers or location. Keep educator observation, confidence and measured event separate. For opt-in personal recall use Room and, if useful, WorkManager; anonymous mode uses memory only.

### Observation-quality calibration (proposed)

| Check | Phone input | Refusal / fallback |
| --- | --- | --- |
| Marker visibility and camera frame quality | CameraX crop, contrast, sharpness and state stability | Require stable calibrated marker; otherwise reposition and retry. |
| Phone motion | Accelerometer and gyroscope via SensorManager | Relative movement invalidates the reference. Use stationary stand, retest and record rejected observation. |
| Lighting | Ambient light sensor if available plus actual camera exposure/contrast | Low confidence or missing light sensor is not a clinical diagnosis. Rely on verified frame quality. |
| Audio quality | Microphone only if consented, authorized, relevant to independent bench lane | Reject clipping/noise/unknown timebase. No substitution from examples. |
| Frame timing and reliability | Camera timestamps, queue drops, independent cue reference | If gaps straddle the press or latency uncertainty makes a category unreliable, withhold timing. |
| Thermal state | Authorized Android thermal APIs where supported | Suspend heavy model inference or lower workload and document fallback; never fabricate sensor measurements. |

Check capability availability explicitly, including absent sensors. Keep the static screen lesson available if physical capture fails. Do not request any extra permissions just to list hardware. Log aggregate accepted/rejected counts and reasons only when permitted.

### Real on-device AI

Try **MediaPipe Hand Landmarker** to cross-check visible hand movement. Hand landmarks alone cannot establish release or airflow. If the tracker fails under lighting or clutter, compare a small **MobileNetV3-Small** rest/pressed/unknown crop classifier against the baseline on separate held-out clips, provided training examples are available. Keep one verified model with a meaningful role. If it brings no added value, document that outcome.

Audio lane: a small **LiteRT CNN** using short log-mel windows and independent release/breath outputs that allow overlap; compare to the fixed DSP baseline. Split by whole recording session/device, never adjacent overlapping windows. Train only on approved non-identifying data. No medical grading. A local language model is optional solely for navigating reviewed lessons; it does not control scoring or medical instructions.

Benchmark actual backend, latency, memory, battery and thermal behavior on the device. Claim acceleration only if verified.

### Experimental local VayuTeach tutor (conditional finale)

Prioritize actual native perception and a controlled exercise before conversational AI. Benchmark a licensed, quantized multilingual candidate such as [Qwen3-0.6B](https://huggingface.co/Qwen/Qwen3-0.6B) or [Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B) using a compatible local runtime. [whisper.cpp](https://github.com/ggml-org/whisper.cpp) is an optional speech experiment if authorized microphone use and tested local language support are available. No weights or ASR ship today. Kannada, Hindi and English quality, model license, latency, RAM, battery, thermal and actual CPU/GPU/NPU support must be measured on the target phone before use. Use the smallest model that passes comparisons; if support or safety fails, retain the deterministic authored lesson.

Keep inputs bounded to reviewed educational scenarios and intents. The model may map an explanation to a candidate intent or simplify approved material. A separate rules engine validates answer and event status. Unknown or conflicting explanations cause clarification/help. No unsupervised medical instructions, dosing or diagnosis. Never treat an generated explanation as proof of comprehension. Compare with fixed authored options on independent rubric-scored examples, test non-medical/out-of-scope queries and code-switching; report misses and unsupported languages. Native speech capture is optional with consent; do not store recordings. Only approved data can enter evaluation.

### Optional Passport and institutional dashboard

For personal devices only, opt-in persistence via Room, user-controlled deletion and WorkManager follow-up at real elapsed intervals. A printable takeaway or QR encodes only allowlisted module ID, language and version; no personal or linkable identifier, timestamps or results. Anonymous judge and shared worker sessions remain memory-only. A locally opened module from valid QR must be independently tested; do not promise compatibility first.

Institutional evaluation after selection uses only approved aggregate outcomes under the [pilot protocol](PILOT.md): independent comprehension, real recall, completion, help, educator time, missed and rejected observations, language/accessibility. Display genuine denominators and missing states. A dashboard mock/example must be labelled and isolated from actual observations. No participant records on competition phone, no implied deployment or time savings.

### Proposed engineering acceptance targets

40 held-out prop attempts (target, no data): 18 clear early/near/late, 6 dim-light clear events, 6 no press/unrelated motion, 6 covered/invalid marks and 4 frame-gap/interruption. Vary person/setup across sessions. Freeze eligibility, reference labels, thresholds and split before evaluation. Count correct events, misses, false accepts, refusals, category disagreement and latency separately. Initial development gate: ≥20 of 24 clear events usable and consistent with independent timing reference; zero accepted events in the 6 covered and 6 no-press controls. Uncertain timing remains unavailable. If reference or sample size is missing, report limits. These are proposed engineering thresholds, not achieved scores or clinical performance.

### Learning, retention and adoption

See [PILOT.md](PILOT.md). Aim for up to 20 consenting adults only if feasible and permitted. Compare a reviewed animation with the same instruction plus interactive replay; independent unseen task, actual next-day recall and confidence/observation pairing. Report all started and missing follow-up, assistance and refusals. No fabricated data, clinical benefit or extrapolation from game speed.

Begin with a clinic education lead or pharmacy training manager as prospective buyer. Essential learner access remains free. Institutions could pay for reviewed regional-language modules, staff training and rollout support. Ask about trainer access, counter time, procurement authority and criteria for a pilot. Estimate costs from actual quotes. ASHA supervisors and NGOs are secondary channels subject to their remit and approval. No pricing, adoption, endorsement or partnership is claimed.

## Grand Finale if selected · 26–27 December · 30 hours

| Hours | Deliverable |
| --- | --- |
| 0–3 | Verify permitted starting revision, device handling/NDA, anonymous mode, no accounts or personal data. Calibrate on iQOO 16. |
| 3–9 | Reproduce quality calibration, physical cue and covered-marker tests; verify timebase, actual backend/model and airplane mode. |
| 9–15 | Integrate replay, retry, fresh VayuTeach question, independent observations. Optional offline language/voice model only if tested and safely bounded. |
| 15–19 | Measure latency, memory, frame consistency, battery and thermals using authorized tools. Compare CPU and supported accelerators. Keep HackTracker active; teams cannot access live HackTracker data. |
| 19–24 | Repeat negative controls, two-user reset, permission loss, actual cue/TalkBack checks. Inspect independent observations and genuinely elapsed recall or report unavailable. Report failures and actual model gains. |
| 24–27 | Judge-selected press and obstruction, explain supported evidence and human handoff. Review adoption and viability evidence. Rehearse pitch. |
| 27–30 | Reserve for announced freeze; stop edits at the actual freeze if earlier. Verify frozen build, attribution, confidential-device rules and approved handoff. |

**Final pitch:** one learner story, one real physical action, one understandable replay, a judge-controlled refusal and independently tested learning. A fresh exercise demonstrates recall workflow; actual retention data requires elapsed follow-up. Show exact scope, failed checks, and buyer hypothesis.

Official final rubric: working solution 30, AI and phone 20, HackTracker performance/integrity 10, innovation/track fit 15, viability 15, pitch 10. Round 2: technical merit/feasibility 35, innovation 20, business viability 20, phone readiness 15, team video 10. Proof targets are engineering goals, not predicted scores. [Rules](https://iqoobuilderscup.reskilll.com/terms/).

## After the Final

Return loaned equipment, remove personal data/accounts as directed, and respect confidentiality, freeze, intellectual property and organizer rules. Keep the competition revision immutable for judging. Any later development happens separately. Conduct appropriate clinical, accessibility, regulatory and educator review before using device-specific inhaler education with patients. Extend real recall cohorts only with consent; validate on actual supported phones, then explore no-cost pilots with clinics or educators. No prize, partner, clinical clearance or rollout is assumed. Software development uses available free tools and team hardware; no spending is authorized by this plan.
