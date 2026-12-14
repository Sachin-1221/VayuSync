# VayuSync Pro · Competition roadmap

**14 December 2026.** [Official scoring](https://iqoobuilderscup.reskilll.com/) · [Terms and schedule](https://iqoobuilderscup.reskilll.com/terms/). Follow organizer updates and the submission portal. Plans are conditional on selection. No later-stage feature is implemented here.

Disclose the HTML/WebView demo started during Round 1 on 13 December. Preserve its history, disclose it, and separate it from any work permitted during a timed round. Only a visual cue and tap are timed. Native audio, hand tracking, model inference, performance profiling and clinical validation remain future work.

## Round 1 · HealthTech idea · 9–15 December 2026

**Objective.** By 23:59 IST on 15 December, prepare a testable idea and an offline demonstration of the interaction. A pharmacist is a prospective first adopter. No partnership is assumed.

| Planning window | Proposed roles and sequence |
| --- | --- |
| 9–13 Dec | Audio and signal processing would define separate release and breath hypotheses. Android UI and voice would sketch the learner’s retry. Vision, integration and testing would review evidence, competing products and technical limits. These are planning windows, not a log of completed work. |
| 14 Dec | Audio would freeze the [bench protocol](BENCH.md). UI would review translated audio and short copy. Integration would check the Karnataka sample, Kata and published timing work against originals, verify link targets and test the offline comparison. |
| 15 Dec | Audio would explain the uncertainty policy. UI would rehearse the pharmacist story. Integration would cross-check evidence, applicable rules, disclosures and final files with the team before the deadline. |

**Demo and deliverables.** Let a judge choose two taps, compare signed delays and open the simulated +720 ms and Retry cases. Prepare the [pitch and short copy](SUBMISSION.md), [one-page PDF](downloads/VayuSync-Round1.pdf), [45-second script](DEMO.md), anonymous demo and private test plan. No submission is implied.

**Success criteria** for the four equally weighted areas in the brief (25 points each):

- **Innovation.** Explain how to test the value of a no-login comparison in the learner’s language alongside existing coaching and timing work.
- **Mobile relevance.** A judge can try the offline touch interaction on one screen within a minute.
- **Feasibility.** Separate observable inputs, scripted examples, proposed experiments and independent references.
- **Impact.** Ask whether a learner can explain what changed after the retry. Avoid claims about health outcomes.

**Risks and fallback.** If sources remain unavailable, omit unsupported figures from spoken claims. If audio fails, show translated text. If timing is missed, show Retry. Never substitute a script for measurement.

### Proposed experiment for the pitch

We will test whether two attempts side by side help a learner describe what changed. Ask a pharmacist to observe a voluntary walkthrough using the screen demo. Ask the learner to identify which tap was closer and explain the difference between a tap and a simulation. Record only consented, anonymous aggregate observations. Confusion about what the phone measured is a reason to revise the demo. No interviews are claimed.

## Round 2 · Mentored prototype if shortlisted · 16–20 December

**Objective.** Determine whether the two events can be distinguished on an authorized development phone. Results are expected on 22 December according to the brief.

| Date | Audio and signal processing | Android UI and voice | Vision, integration and testing |
| --- | --- | --- | --- |
| 16 Dec | Start the [private bench protocol](BENCH.md) with consent and a drug-free trainer. Check AudioRecord filtering, release-only WAVs and controls. | Build a native screen with explicit consent, start and stop. | Agree on mentor feedback, test conditions and a timestamp contract. |
| 17 Dec | Evaluate the fixed DSP rule on controls. Collect separate labelled development sessions for the proposed classifier. | Show available, absent and ambiguous signal states. | Prototype CameraX and MediaPipe Hand Landmarker with movement-only controls. |
| 18 Dec | Test breath onset against an independent airflow reference. If data permit, train and export the tiny audio model. | Add offline reviewed clips and a second attempt. | Check timestamp domains, offset and drift. Hand landmarks alone cannot establish release. |
| 19 Dec | Run LiteRT offline on phone. Compare with the frozen baseline on unseen sessions including background noise. | Test the comparison with a prospective pharmacist if permission is obtained. Ask about effort and teach-back. | Integrate only reliable evidence. Test absent signals, occlusion, unrelated sounds, motion alone and permissions denied. |
| 20 Dec | Report counts, uncertainty and failures. | Rehearse an honest phone walkthrough in the permitted format. | Recheck offline startup, release resources after each trial, review video, build and attribution. |

**Demo and deliverables.** Prepare a runnable native experiment, aggregate test log, failure examples, adoption questions and a phone video clearly distinguishing captures from replays. Estimate the gap only when both signals and time alignment are adequate. Timing accuracy requires independent synchronized release and airflow references. Show the missing signal and a retry otherwise.

**Success criteria.** Technical evidence includes denominators and negative controls. Phone readiness requires reliable offline restarts and sensor shutdown. Adoption review asks whether a pharmacist can guide a second attempt and a learner can explain the change. Record unanswered questions if no review occurs.

**Risks and fallback.** Filtering, crosstalk or missing references may prevent timing. Demonstrate the independently supported components and withhold the interval. If the model cannot be evaluated, label the threshold detector as DSP and show its limits.

### AI and evidence plan

Test a small convolutional network in LiteRT on short log-mel audio windows. Use two independent outputs for release and breath so both may occur together. Keep whole recording sessions and speakers separate across development and evaluation. The first 20 bench trials check feasibility only. Never split adjacent windows from one take across train and test. Freeze thresholds before evaluation. Report event misses, false triggers, abstentions and onset errors against synchronized references. With no independent reference, withhold timing. CameraX and MediaPipe Hand Landmarker may flag inconsistent movement. Hand movement cannot establish release or airflow. Use reviewed phrases for feedback. A generative coach is outside the core plan.

### Business and team video

Test whether a pharmacy chain training lead would fund a per-outlet pilot. Interview a pharmacist about counter time, trainer availability and staff training. Ask the buyer about procurement and acceptable costs. Compare one attempt with two using time, completion, retries and learner explanation. Include trainer supply, staff time, translation review and support in cost estimates. No price, endorsements or commitments assumed. Seek appropriate clinical and regulatory review before any real-world use.

Round 2 scoring covers technical merit and feasibility (35), innovation (20), business viability (20), phone readiness (15) and team video (10). Show one live capture, a negative control, the model actually executed, a retry, buyer hypothesis and limitations. Record only on authorized equipment. Document any actual credit usage.

## Final if selected · Bengaluru · 26–27 December

**Objective.** Within the permitted 30 hours, show a bounded, reproducible phone experiment on the loaned iQOO 16. Start only from material allowed by the organizers. The windows below are relative to the official start. Stop code changes at the announced freeze even if it comes earlier.

| Hours | Proposed work and ownership |
| --- | --- |
| 0–3 | Integration verifies device handling rules, HackTracker and the permitted baseline. Audio calibrates the iQOO 16. UI opens anonymous mode and verifies no saved identity. |
| 3–9 | Audio tests release and breath independently. Vision checks hand motion and camera timing. UI implements bounded capture and accessible feedback. |
| 9–15 | All three integrate aligned events, confidence checks, local-language tips and a second attempt. Explain exactly which hand model and phone resources run. |
| 15–19 | Integration profiles latency, memory, frame stability, battery and thermal behavior with authorized local tools while HackTracker remains enabled. Audio and UI check idle shutdown. |
| 19–24 | Audio runs noise and failure controls. Vision tests occlusion, false motion and missing evidence. UI checks retries and offline recovery. |
| 24–27 | Rehearse a judge-selected drug-free trainer trial and a negative control. UI leads the pitch. Audio explains evidence limits. Integration checks attribution and permitted artifacts. |
| 27–30 | Reserve for the announced freeze, verification, handoff and pitch. Preserve the frozen revision and tracking record. No edits after freeze. |

**Demo and deliverables.** Present an allowed frozen build, confidential profiling summary, reproducible judge-controlled trial, honest failure path and pharmacist adoption hypothesis. Explain why local processing matters and which AI functions actually ran. Do not claim acceleration without measurement. Describe training time, language review and support costs as viability questions.

**Success criteria and fallback.** A judge can distinguish observed evidence, uncertainty and simulations. If only one signal works, demonstrate that signal alone. If camera or AI support fails, disable unsupported checks and disclose the reduced scope. Keep HackTracker active as required. Never expose confidential device information, recordings, internal logs or identifiers in public commits or video. Follow organizer instructions for device return and approved cleanup.


**Final presentation.** Working iQOO 16 build (30), AI and phone use (20), HackTracker performance and integrity (10), innovation and track fit (15), viability (15), pitch (10). Identify the actual model, runtime, measured latency and failure behavior. Demonstrate a judge-controlled change. Explain which signals were observed. Request only necessary permissions with consent for later sensor builds. Keep personal data off the loaned device and follow organizer restrictions. Do not assume access to HackTracker readings.
