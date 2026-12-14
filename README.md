# Did the press and the breath line up?

**VayuSync · HealthTech · Round 1**

In [one Indian study](https://www.ijprt.org/index.php/pub/article/view/2619), 87 of 100 adults with asthma made at least one inhaler technique error. A separate [international review](https://pubmed.ncbi.nlm.nih.gov/27060726/) found a 45% coordination error rate for metered-dose inhalers. We focus on one question about a drug-free trainer. **Did the press and the breath line up?**

A pharmacist could help a learner compare two tries offline, in English, Hindi or Kannada. We propose testing a small audio model on the phone to detect trainer release and breath onset separately. If either is unclear, ask for another try. Today the phone measures two screen taps. The trainer examples are simulations.

[Pitch and sources](SUBMISSION.md) · [One-page PDF](downloads/VayuSync-Round1.pdf) · [45-second demo](DEMO.md) · [Roadmap](ROADMAP.md) · [Bench protocol](BENCH.md)

## Download and try

[Android APK v1.2](downloads/VayuSync-R1.apk) · [Kali ADB installer with the same APK](downloads/VayuSync-R1-Kali.zip) · [Personal browser demo](downloads/VayuSync-Round1.html) · [Anonymous browser demo](downloads/VayuSync-Competition.html)

On GitHub, choose **Download raw file**. Open the downloaded HTML in a current browser. On a personal Android phone, install **VayuSync R1**. This separately signed demo uses in.vayusync.roundone so it can coexist with VayuSync Pro 1.1. Profiles and history stay separate. The older VayuSync-demo.apk and VayuSync-Kali.zip are legacy files and may show a blank screen on WebView 66. Keep Android System WebView current. The APK requests no permissions. Do not uninstall to resolve a signing conflict. That can erase local data.

1. Enter an optional display name or **Continue as guest**. No account is required.
2. Select **Start tap challenge**. Tap the button when it turns blue, or use Space. Only the screen is needed. No medication, breathing exercise or actual inhaler is involved.
3. Select **Try again** and compare the last two recorded taps. A negative delay is early. A positive delay is after the cue. The game window of −150 to +400 ms is illustrative. Input and rendering latency matter. A missed tap produces Retry.
4. Open **Practice → Late press** to explore the scripted +720 ms case and hear the recorded clip. **Unclear signal** illustrates a missing release and Retry. These simulations do not add attempts. Previous scripted records remain in a separate archive.
5. Open **History** for older attempts. **Print / PDF** omits the profile. Use your device’s print service if available.

## Change your name on a phone

Tap the person icon or initials in the upper right → **Profile & settings → Edit name → Save**. Cancel discards the edit. **Remove name** returns to Guest and preserves practice history. **Clear history** leaves the name and language alone. Names are stored separately, never assigned to past attempts and never sent anywhere. Anyone sharing the device can see its history. Guest mode still saves attempts. If storage fails, the app warns that changes are temporary.

## Anonymous competition mode

**Use only anonymous mode on the loaned iQOO when permitted.** Open the [dedicated HTML](downloads/VayuSync-Competition.html) for a permanently anonymous build. It skips the prompt, disables editing, bypasses saved profile, language and history, and writes none of them. Close the page after use. Adding `?competition=1` before the hash also works on a served copy. Verify the **Anonymous** badge before handing over the device. Do not export files on confidential hardware without authorization.

On Kali Linux, with ADB installed and a single authorized USB phone, extract the ZIP into a fresh directory. Only use USB debugging when allowed.

```bash
cd ~/Downloads
unzip VayuSync-R1-Kali.zip -d VayuSync-1.2
cd VayuSync-1.2
bash install.sh --competition
```

For personal installation use `bash install.sh` instead. The script checks SHA-256, runs `adb -d install -r`, restarts this app and checks its foreground activity. It never uninstalls. To launch anonymously again without reinstalling, run `adb -d shell am start -S -W -n in.vayusync.roundone/in.vayusync.demo.MainActivity --ez competition true`. The Android flag applies to that launch. Opening the normal launcher icon can return to personal mode. Prefer the dedicated anonymous HTML for repeated judging.

APK SHA-256 · `823b1dafffab3530a7e1cc837f71fceb821574555377b2cd629e131891ed22b1`

## What works today

**13 December 2026 disclosure.** The original HTML/WebView concept demo combined a tap with scripted checks. This Round 1 revision measures only elapsed screen time, with no inhaler grade. It works offline with bundled fonts, images and synthesized speech. There is no camera, microphone, network, analytics, AI inference or clinical assessment.

**Untested on hardware.** An offline Chromium test covers profiles, comparisons, storage isolation, printed text and clip playback. The Round 1 preview uses version code 3 with a separate demo signature. Physical phone installation, Android printing, fluent speaker review and native sensors still require testing. Treat this as a disposable preview. Choose a team-managed signing key before distributing future builds.

A future Android experiment would compare a LiteRT audio classifier against the fixed signal-processing baseline using AudioRecord. CameraX and MediaPipe Hand Landmarker would cross-check visible movement. A hand point alone cannot prove release. Timing accuracy requires independent synchronized references. See the [round-by-round plan](ROADMAP.md) for technical gates and fallbacks.

## Build and test

From the repository root, run the commands below with Python 3, Node, Playwright, Chromium and Poppler’s pdftotext installed. Set `CHROMIUM` if the executable differs from `/usr/bin/chromium`. To serve the separate source files for development, use `python3 -m http.server 3000`.

```bash
python3 bundle.py VayuSync-Round1.html
python3 bundle.py --competition downloads/VayuSync-Competition.html
node test.cjs VayuSync-Round1.html
```

The test intercepts the page locally, rejects external requests, exercises first launch, multiple scripts, keyboard and touch, all three example voices, print privacy, history and storage failure. The [optional WAV utility](BENCH.md) runs separately.

For Android, open `android` in Android Studio with SDK 35, JDK 17, Gradle 8.9 and Python 3 on PATH. Run `gradle :app:assembleDebug` there. The asset task bundles the personal HTML. The supplied R1 APK was built with AAPT2, javac, D8, zipalign and apksigner directly. A local build uses a different signing key. Keep signing materials private.

## Credits

Original concept and checklist supplied in the VayuSync team materials. The inhaler illustration was AI-generated for this prototype. Icons from Lucide 1.91.0. Inter, Manrope, Noto Sans Devanagari and Noto Sans Kannada from Fontsource. License texts are under `assets` and embedded in the bundle. English recordings use Flite SLT. Hindi and Kannada recordings use eSpeak NG via Echogarden. Have fluent speakers review the synthesized speech and translations before presentation.
