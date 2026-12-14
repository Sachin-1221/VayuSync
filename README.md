[![VayuSync — Did the press and the breath line up? HealthTech Round 1 concept. The +720 ms example is simulated.](docs/vayusync.png)](https://github.com/Sachin-1221/VayuSync/raw/main/docs/VayuSync-demo.mp4)

<p align="center">
  <strong><a href="downloads/VayuSync-Competition.html">Offline demo</a></strong> &nbsp; · &nbsp;
  <strong><a href="https://github.com/Sachin-1221/VayuSync/raw/main/docs/VayuSync-demo.mp4">42-second video</a></strong> &nbsp; · &nbsp;
  <a href="downloads/VayuSync-Round1.pdf">Pitch PDF</a> &nbsp; · &nbsp;
  <a href="ROADMAP.md">Roadmap</a>
</p>

An [international systematic review](https://pubmed.ncbi.nlm.nih.gov/27060726/) estimated a **45% coordination error rate** for metered-dose inhalers. Imagine a learner making two attempts with a drug-free trainer. **Can they tell the pharmacist what changed?**

VayuSync would use on-device AI to distinguish the sound of a trainer release from the start of a breath. The learner could compare both attempts offline and hear feedback in English, Hindi or Kannada.

**Try the timing idea today.** Round 1 measures screen taps. The trainer examples are scripted. No microphone, camera or live AI runs in this build.

## Two taps in under a minute

Choose **Download raw file** on the [demo page](downloads/VayuSync-Competition.html). Open the saved HTML in a browser, check for **Anonymous** and switch to airplane mode. All you need is the screen.

1. **Start tap challenge.** Tap before the circle turns blue. Look for a minus sign.
2. **Try again.** Wait a moment after the blue cue, then tap. Look for a plus sign. Which tap landed closer to zero?
3. **Practice → Late press.** Change the language and play the example. Open **Other examples → Unclear signal** to see why the app asks for a retry.

<p align="center">
  <img src="docs/pair.png" width="31%" alt="Two automated taps in the browser demo, 1364 milliseconds early and 1022 milliseconds late." />
  <img src="docs/kannada.png" width="31%" alt="The separate simulated late press, with the example feedback in Kannada." />
  <img src="docs/retry.png" width="31%" alt="An unclear simulated release gives Retry with no estimated interval." />
</p>

In the [recording](https://github.com/Sachin-1221/VayuSync/raw/main/docs/VayuSync-demo.mp4), the second automated tap landed **342 ms closer** to the cue. Your numbers will vary. The simulated **+720 ms** stays fixed and never enters tap history. [Read the transcript](docs/walkthrough.md)

## What would a pharmacy gain?

In [one Indian study](https://www.ijprt.org/index.php/pub/article/view/2619), **87 of 100 adults** with asthma made at least one technique error. This includes several types of errors and devices.

[Kata](https://synvero-health.com/problem-solution/) already uses sound and video for coaching, and [published work](https://patents.google.com/patent/US20220319660A1/en) covers timing. We want to test whether a second attempt, shown beside the first in a no-login session, helps the learner explain a correction in their own language.

Before asking a pharmacy chain to fund a pilot, we would compare one try with two and record staff time and learner understanding. We have no pilot results or clinical claims.

## What would count as proof?

| Stage | Question | Test |
| --- | --- | --- |
| **Round 1 · Available** | Can you change the outcome? | Tap early, late or miss the cue. Compare the last two recorded taps. |
| **Round 2 · Proposed** | Can the phone hear two overlapping sounds? | Compare a LiteRT audio model with a fixed threshold on unseen recordings, including handling noise. |
| **Final · Proposed** | Can the phone tell when to withhold a result? | Let a judge change the input. If either event is unclear, explain what is missing and ask for a retry. |

**A loud release could mask a quiet breath.** The first [bench experiment](BENCH.md) checks release sounds only. Testing the gap requires independent, synchronised release and airflow measurements. The game’s timing window has no clinical meaning.

[Submission text and sources](SUBMISSION.md) · [Live demo script](DEMO.md) · [Source for the tested build](https://github.com/Sachin-1221/VayuSync/tree/ea2dc9144cbcb864f39d67b493e3dd95f692d91c)

## Team

| Name | Role |
| --- | --- |
| **B. Shanmuga Sachin** | Team Lead |
| **Suhas B. H.** | Team Member |

## Downloads and verification

Choose a **v1.2** download below. The legacy files `VayuSync-demo.apk` and `VayuSync-Kali.zip` are v1.1 and can show a blank screen on older WebViews.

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

The demo stores no recordings. Its fonts, artwork and synthesized speech are bundled locally. Input and rendering latency can affect the screen-timing result. The demo provides no assessment of inhaler technique.

</details>

<details>
<summary><strong>Install on Android or Kali and verify the APK</strong></summary>

Version 1.2 uses a separate demo signature and package `in.vayusync.roundone` so it can coexist with v1.1. Profiles and history stay separate. Keep the existing installation if Android reports a signing conflict.

With one authorised USB phone and ADB installed, extract the ZIP into a fresh folder.

```bash
cd ~/Downloads
unzip VayuSync-R1-Kali.zip -d VayuSync-1.2
cd VayuSync-1.2
bash install.sh --competition
```

For personal mode use `bash install.sh`. The installer checks the APK hash and foreground activity. To restart anonymously without reinstalling, run this command.

```bash
adb -d shell am start -S -W -n in.vayusync.roundone/in.vayusync.demo.MainActivity --ez competition true
```

APK SHA-256

```text
823b1dafffab3530a7e1cc837f71fceb821574555377b2cd629e131891ed22b1
```

</details>

<details>
<summary><strong>Build, tests and limitations</strong></summary>

Use Python 3, Node.js, Playwright, Chromium and Poppler’s pdftotext. Set `CHROMIUM` if your executable differs from `/usr/bin/chromium`. These commands use a fresh checkout pinned to the reviewed files.

```bash
git clone https://github.com/Sachin-1221/VayuSync.git VayuSync-review
cd VayuSync-review
git switch --detach ea2dc9144cbcb864f39d67b493e3dd95f692d91c
python3 bundle.py VayuSync-Round1.html
python3 bundle.py --competition downloads/VayuSync-Competition.html
node test.cjs VayuSync-Round1.html
```

For Android, open the `android` folder with SDK 35, JDK 17, Gradle 8.9 and Python 3 available. Run `gradle :app:assembleDebug` from that folder. The asset task bundles the HTML. The downloadable APK was built directly with AAPT2, javac, D8, zipalign and apksigner. Local builds use a different key.

**Checked on 14 December 2026.** Offline Chromium tests passed for nine widths, keyboard and touch, profiles, storage failure, print privacy, anonymous mode, five simulations and three audio languages. The v1.2 APK installed and displayed the personal and anonymous start screens on an Android 9 emulator with WebView 66. The APK, HTML and installer were checked for consistency.

**Still unverified.** Physical-phone behaviour, Android printing, translation and pronunciation quality, audio sensing and learner outcomes. The [standalone WAV utility](tools/bench.py) uses a threshold rule and has no recorded trial results.

</details>

<details>
<summary><strong>Project history and credits</strong></summary>

The initial 13 December 2026 demo combined a timed tap with scripted checks. The revised screen challenge keeps the two separate. The team supplied the concept and checklist. The inhaler illustration was AI-generated for the prototype.

Icons come from Lucide 1.91.0. Inter, Manrope, Noto Sans Devanagari and Noto Sans Kannada come from Fontsource. See the [bundled licences](assets). English clips use Flite SLT. Hindi and Kannada clips use eSpeak NG via Echogarden. The video includes the app’s English example, synchronised with its playback.

</details>

---

Independent HealthTech project for the [Builders Cup India](https://iqoobuilderscup.reskilll.com/), sponsored by iQOO. Sponsorship of the event does not imply endorsement of VayuSync.
