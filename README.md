# VayuSync

<p align="center">
  <strong><a href="downloads/VayuSync-Competition.html">Offline demo</a></strong> &nbsp; · &nbsp;
  <a href="downloads/VayuSync-Round1.pdf">Pitch PDF</a> &nbsp; · &nbsp;
  <a href="ROADMAP.md">Roadmap</a>
</p>

**Learn it. Practise it. Remember it.**

A [Pune pilot](https://pmc.ncbi.nlm.nih.gov/articles/PMC7567806/) found average inhaler technique scores fell from 10/10 in the clinic to 6.9/10 the next day among 30 of 70 recruits who completed video follow-up. An [international review](https://pubmed.ncbi.nlm.nih.gov/27060726/) estimated a 45% coordination error rate for metered-dose inhalers.

VayuSync proposes an offline learning companion for a pharmacist or respiratory educator. Each learner makes two practice attempts, reports confidence, sees the difference, explains a fresh example and, in the future, returns to test recall.

**Available now — v1.3, HealthTech idea round.** The app measures screen taps only. It has a real interactive lesson, simulated examples and prerecorded English, Hindi and Kannada audio. No camera or microphone sensing, live model inference, medical assessment or retention results run today.

## Try the lesson

Download the [anonymous HTML](downloads/VayuSync-Competition.html) using **Download raw file**, then open it in a current browser. Switch to airplane mode. The session needs no medicine, inhaler or breathing exercise.

1. Start **Guided session** and choose a language.
2. Tap early, then select a confidence level before revealing the result.
3. Read the correction and compare the observed tap with an aligned screen example. Tap again at a different time and compare the two attempts.
4. Scroll to **Teach it back**. Identify which event comes first in a fresh scripted question. A missed attempt produces Retry and prevents a timing comparison.
5. Request a human demonstration if needed, or end the session to clear temporary results. The profile and personal tap history remain isolated.

<p align="center">
  <img src="docs/guided-setup.png" width="31%" alt="Actual Android emulator screenshot of anonymous educator-led setup." />
  <img src="docs/guided-pair.png" width="31%" alt="Offline browser test comparing two automated taps with the learner's selected language." />
  <img src="docs/guided-retry.png" width="31%" alt="An unusable screen attempt prevents comparison and asks for a retry." />
</p>

[Fresh teach-back question screenshot](docs/guided-quiz.png) · [Live demo script](DEMO.md)

These are emulator and automated browser test screenshots. Tap values come from test interactions and will vary. Separate scripted scenarios such as +720 ms remain examples. No video or clinical measurement is included.

## What we would test next

| Stage | Deliverable |
| --- | --- |
| Round 1 · Available | A private screen-based lesson, measured taps, confidence, graphic replay, fresh question, refusal and reset. |
| Round 2 · Proposed | A harmless camera-tracked prop, press-relative-to-cue detection, physical replay and blocked-marker refusal. Compare a local vision model against a simpler tracker. Conditional audio tests investigate actual release and breath onset separately. |
| Final · Proposed | A judge controls the physical press and hides the marker. Show reliable observations, failure behaviour, actual on-device model and measured performance. Demonstrate independent practice and recall only with real evidence. |

[Engineering plan and gates](ROADMAP.md) · [Learning pilot protocol](PILOT.md) · [Research and prior art](EVIDENCE.md) · [Acoustic bench protocol](BENCH.md)

**Existing solutions matter.** [Kata](https://synvero-health.com/problem-solution/) already describes phone audio/video coaching and [Virtual Teach-to-Goal](https://pmc.ncbi.nlm.nih.gov/articles/PMC5498276/) adaptive education. Our hypothesis is that a short, privacy-preserving lesson with observed practice, confidence, replay and later independent recall can be useful at a pharmacy or clinic. We will measure completion, comprehension, actual next-day recall, help and failure cases. We have no efficacy or adoption results.

The prospective buyer is a clinic or pharmacy training lead. Essential learner access would be free; paid institutional deployment and regional-language educator support are hypotheses to validate. No health records or accounts are needed for the shared screen lesson.

## Team

| Name | Role |
| --- | --- |
| **B. Shanmuga Sachin** | Team Lead |
| **Suhas B. H.** | Team Member |

## Downloads and verification

Choose a **v1.3** download below. The legacy files `VayuSync-demo.apk` and `VayuSync-Kali.zip` are v1.1 and can show a blank screen on older WebViews.

| Choose a version | Best use |
| --- | --- |
| [Anonymous HTML](downloads/VayuSync-Competition.html) | Hand the screen to someone else. Profile editing is disabled and attempts stay in memory. |
| [Personal HTML](downloads/VayuSync-Round1.html) | Keep an optional display name, language and tap history locally when browser storage is available. |
| [Android APK](downloads/VayuSync-R1.apk) | Install **VayuSync R1** on a personal phone with an up-to-date WebView. No app permissions requested. |
| [Kali installer](downloads/VayuSync-R1-Kali.zip) | Install the same APK by USB with ADB. |

### Anonymous competition mode

On loaned hardware, follow organiser rules and use the **Anonymous** HTML only if permitted. Close the page between users. Never enter personal data. The Android competition flag lasts one launch. The app icon can reopen personal mode.

<details>
<summary><strong>Personal mode and privacy</strong></summary>

Open the profile icon → **Edit name → Save**. **Remove name** keeps the history. **Clear history** keeps the profile and language. Guest mode still saves attempts. Other people with the device can see them. Reports omit the display name.

The guided flow uses memory only. The personal mode still allows local name, language and tap history. The demo stores no recordings. Its fonts, artwork and synthesized speech are bundled locally. Input and rendering latency can affect the screen-timing result. The demo provides no assessment of inhaler technique.

</details>

<details>
<summary><strong>Install on Android or Kali and verify the APK</strong></summary>

Version 1.3 uses the same signing certificate and package as v1.2; the earlier preview package was separate from v1.1. Package `in.vayusync.roundone` can coexist with v1.1. Its profiles and history stay separate from v1.1. Version 1.2 can be updated in place. Keep the existing installation if Android reports a signing conflict.

With one authorised USB phone and ADB installed, extract the ZIP into a fresh folder.

```bash
cd ~/Downloads
unzip VayuSync-R1-Kali.zip -d VayuSync-1.3
cd VayuSync-1.3
bash install.sh --competition
```

For personal mode use `bash install.sh`. The installer checks the APK hash and foreground activity. To restart anonymously without reinstalling, run this command.

```bash
adb -d shell am start -S -W -n in.vayusync.roundone/in.vayusync.demo.MainActivity --ez competition true
```

APK SHA-256

```text
d6834a16155f1be86318c7a2ba53aeeee64145df0c909436a155fc0982a9081f
```

</details>

<details>
<summary><strong>Build, tests and limitations</strong></summary>

Use Python 3, Node.js, Playwright, Chromium and Poppler’s pdftotext. Set `CHROMIUM` if your executable differs from `/usr/bin/chromium`. These commands use a fresh checkout of the current branch.

```bash
git clone https://github.com/Sachin-1221/VayuSync.git VayuSync-review
cd VayuSync-review
git switch main
python3 bundle.py VayuSync-Round1.html
python3 bundle.py --competition downloads/VayuSync-Competition.html
node test.cjs VayuSync-Round1.html
node guided.test.cjs
```

For Android, open the `android` folder with SDK 35, JDK 17, Gradle 8.9 and Python 3 available. Run `gradle :app:assembleDebug` from that folder. The asset task bundles the HTML. The downloadable APK was built directly with AAPT2, javac, D8, zipalign and apksigner. Local builds use a different key.

**Checked on 14 December 2026.** Offline Chromium tests passed for nine widths, keyboard and touch, profiles, storage failure, print privacy, anonymous mode, five simulations and three audio languages. The guided test additionally passed four widths, language selection, confidence-before-reveal, replay, independent teach-back, negative cases, human handoff, local-data isolation and offline reset. The v1.3 APK updated v1.2 with the same signing certificate and displayed the anonymous home and guided setup on an Android 9 emulator with WebView 66. Full phone interaction, translation review, physical sensor tests and real learner outcomes remain pending. The APK, HTML and installer were checked for consistency.

**Still unverified.** Physical-phone behaviour, Android printing, translation and pronunciation quality, audio sensing and learner outcomes. The [standalone WAV utility](tools/bench.py) uses a threshold rule and has no recorded trial results.

</details>

<details>
<summary><strong>Project history and credits</strong></summary>

The initial 13 December 2026 demo combined a timed tap with scripted checks. The revised screen challenge keeps the two separate. The team supplied the concept and checklist. The inhaler illustration was AI-generated for the prototype.

Icons come from Lucide 1.91.0. Inter, Manrope, Noto Sans Devanagari and Noto Sans Kannada come from Fontsource. See the [bundled licences](assets). English clips use Flite SLT. Hindi and Kannada clips use eSpeak NG via Echogarden.

</details>

---

Independent HealthTech project for the [Builders Cup India](https://iqoobuilderscup.reskilll.com/), sponsored by iQOO. Sponsorship of the event does not imply endorsement of VayuSync.

