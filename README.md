# VayuSync

**Learn it. Practise it. Remember it.**

An offline, multilingual respiratory learning companion proposed for pharmacists, respiratory educators and families.

[Offline browser demo](downloads/VayuSync-Competition.html) · [Judge APK](downloads/VayuSync-Judge.apk) · [Pitch PDF](downloads/VayuSync-Round1.pdf) · [Roadmap](ROADMAP.md)

## Why it matters

A [Pune pilot](https://pmc.ncbi.nlm.nih.gov/articles/PMC7567806/) found mean inhaler technique scores fell from 10/10 in clinic to 6.9/10 the next day among 30 of 70 recruits who completed video follow-up. A separate [systematic review](https://pubmed.ncbi.nlm.nih.gov/27060726/) identified coordination among common metered-dose inhaler errors. These findings motivate our design; they do not validate our app.

**What if the learner becomes the teacher?**

VayuSync guides one learner through practice, confidence, replay, correction and independent questions. Teach a virtual learner in VayuTeach, a scripted preview where a new example follows your feedback. Future native experiments would observe a medication-free prop and refuse unreliable results.

## Round 1 · v1.4 available today

<p align="center">
 <img src="docs/v14/ghost.png" width="30%" alt="Actual automated screen taps share one timeline." />
 <img src="docs/v14/whatif.png" width="30%" alt="What-if slider changes simulated timing while preserving the recorded tap." />
 <img src="docs/v14/teach-result.png" width="30%" alt="Scripted virtual learner shows an aligned example after a teaching response." />
</p>

1. Start guided session. Choose a language, timed or untimed practice, and optional supporter/caregiver, sound and haptic settings. Try a separate familiarisation tap if desired.
2. Try twice, report confidence, then view the observed tap or untimed completion. Compare valid timed attempts on the same timeline.
3. Open **What-If Simulator**; move the example marker. The recorded tap stays fixed. Compare two simulated alternatives.
4. Choose **Teach it back**. A scripted virtual learner asks for help. Choose the event order or insufficient evidence. The next question adapts to the response and expressed uncertainty.
5. See the **Learning Passport** preview: understanding, practice, confidence, recall (unassessed), educator review and next step. Request a demonstration or end the session to clear temporary data.

<p align="center">
 <img src="docs/v14/setup-kn.png" width="31%" alt="Kannada setup screen." />
 <img src="docs/v14/untimed-result.png" width="31%" alt="Untimed completion without delay estimate." />
 <img src="docs/v14/passport.png" width="31%" alt="Individual session summary with no recall claim." />
</p>

Screenshots show automated local browser interactions; numbers vary with each attempt. [Live walkthrough](DEMO.md) · [Retry screenshot](docs/v14/retry.png).

### Evidence boundaries

| Available / observed | Scripted / illustrative | Proposed for later |
| --- | --- | --- |
| Screen cue/tap timestamps or untimed completion, confidence self-report, answers to two authored examples, separate counts and reset. | Aligned reference, What-If slider, virtual learner dialogue and correction animation. | Physical press, quality sensors, local model, independently validated audio, actual recall, persistent Passport, module QR and institutional aggregate dashboard. |

**No camera detection, breathing analysis, clinical grade, diagnosis, medication advice, live model inference or clinical efficacy.** A screen tap cannot measure inhaler technique. Optional haptic and sound requests depend on device support. Read-aloud chooses only a matching device-installed local voice if available; bundled example audio remains available. Fluent review, TalkBack, actual vibration and eyes-free operation need physical-phone validation.

## Competition development

| Stage | Goal |
| --- | --- |
| Idea deadline · 15 Dec | Working educational journey, research, honest scope and gated plan. |
| After shortlist · 16–20 Dec | CameraX prop press relative to cue, calibrated marker baseline, meaningful local model comparison, observation quality/refusal, physical replay and approved adult usability tests. |
| Grand Finale · 26–27 Dec | Reproduce calibrated press, obstruction refusal and independent comprehension on iQOO 16. Measure real performance and learning evidence where available. Constrained conversational VayuTeach only if evaluated. |

[Engineering gates and schedule](ROADMAP.md) · [Pilot and impact metrics](PILOT.md) · [Research and prior art](EVIDENCE.md) · [Acoustic protocol](BENCH.md) · [187-word idea pitch](SUBMISSION.md)

Kata already describes audio/video coaching, and Virtual Teach-to-Goal adaptive education has research precedent. The proposed differentiator is a testable learning journey, especially what-if experimentation, accessible practice, teaching another learner and later independent recall. No global uniqueness claim.

Who may pay: clinic education or pharmacy training leads for reviewed regional-language content and institutional rollout. Essential learner access would stay free. User studies, economics and willingness to pay remain untested. No ads or sale of health data.

## Team

| Name | Role |
| --- | --- |
| **B. Shanmuga Sachin** | Team Lead |
| **Suhas B. H.** | Team Member |

## Downloads

| Build | Use |
| --- | --- |
| [VayuSync Judge APK](downloads/VayuSync-Judge.apk) | Dedicated anonymous package. Every launch anonymous; personal profile and persistent records disabled. Printing blocked on native Judge. |
| [Personal APK](downloads/VayuSync-R1.apk) | Updates v1.2/v1.3 with the existing preview signature. Name, history and language optional/local; guided lessons memory-only. |
| [Kali / ADB ZIP](downloads/VayuSync-R1-Kali.zip) | Both signed APKs with a hash-checking installer. |
| [Anonymous HTML](downloads/VayuSync-Competition.html) | Download raw file, open in modern browser. |
| [Personal HTML](downloads/VayuSync-Round1.html) | Optional personal profile and isolated guided lesson. |
| [Legacy archive](downloads/archive/README.md) | v1.1 artifacts only; avoid for judging. |

For judging, install on an authorized device, open the Judge icon, check Anonymous and switch to airplane mode. Both APKs request only normal vibration permission, no camera, microphone, internet, storage or location permissions. Follow organizer restrictions on loaned hardware.

<details>
<summary><strong>Install and verify</strong></summary>

Extract the ZIP into a fresh folder. Connect one authorized USB phone with ADB.

```bash
bash install.sh --competition
# Personal mode: bash install.sh
```

Judge package is in.vayusync.roundone.judge; personal remains in.vayusync.roundone. Do not uninstall or overwrite a signing conflict. No personal data on loaned devices. Guided results clear on exit or reload; raw recordings do not exist. User-initiated print in personal mode excludes the profile and other personal history.

APK SHA-256

```text
7507e6597bc5fbb03042cad1bf75bb5956f593265257c5865ed761d418d99b14 VayuSync-R1.apk
c76be2cab04e316e80222e4924a7a6b0913f77885dcafd71a0429a8c82feef6a VayuSync-Judge.apk
```

</details>

<details>
<summary><strong>Build, tests and limitations</strong></summary>

Use Python 3, Node.js, Playwright, Chromium and pdftotext. Set CHROMIUM if the browser is elsewhere.

```bash
python3 bundle.py downloads/VayuSync-Round1.html
python3 bundle.py --competition downloads/VayuSync-Competition.html
node learning.test.cjs
node test.cjs downloads/VayuSync-Round1.html
node guided.test.cjs
```

Gradle personalDebug and judgeDebug use Java 17 and SDK 35 in android. The distributed previews use AAPT2, javac, D8, zipalign and apksigner. Local builds may have a different signing key.

**Verified 14 Dec:** logic and browser checks passed. Guided tests cover offline mode, language rendering, cue dispatch stubs, separate familiarisation, caregiver, untimed response, confidence, replay, isolated slider, adaptive questions, failure, handoff, print and reset. Original personal use and simulated examples remain tested. New views visually inspected. APK assets, ZIP and SHA-256 match the HTML. [QA details](QA.md).

**Outstanding:** physical-phone end-to-end testing; actual haptic/sound and local speech availability; fluent Hindi/Kannada review; TalkBack and eyes-free validation; native sensing/models; educator feedback and real recall. No invented performance or learning results.

</details>

<details>
<summary><strong>Attribution and history</strong></summary>

Work began on 13 December in the Cup window. Earlier versions separated measured taps from scripted examples. V1.4 adds the accessible guided journey. Continue development only within permitted round rules. UI and authored exercise logic developed independently. [Evidence and prior art](EVIDENCE.md).

Project-generated inhaler illustration. Icons from Lucide; Inter, Manrope, Noto Sans Devanagari and Noto Sans Kannada from Fontsource. Bundled licenses under assets. English clips use Flite SLT, Hindi/Kannada use eSpeak NG via Echogarden; clips and translations need fluent review. No model bundled. Independent participant project for [Builders Cup India](https://iqoobuilderscup.reskilll.com/), sponsored by iQOO; event sponsorship does not imply endorsement.

</details>
