# Did the press and the breath line up?

**VayuSync Pro · HealthTech** explores how a pharmacist could help one learner practise with a drug-free pressurised metered-dose inhaler trainer. Try two screen taps, compare their timing, then play a clearly labelled example in English, Hindi or Kannada.

[Pitch and sources](SUBMISSION.md) · [One-page PDF](downloads/VayuSync-Round1.pdf) · [45-second demo](DEMO.md) · [Roadmap](ROADMAP.md) · [Bench protocol](BENCH.md)

## Download and try

[Android APK v1.1](downloads/VayuSync-demo.apk) · [Kali ADB installer with the same APK](downloads/VayuSync-Kali.zip) · [Personal browser demo](downloads/VayuSync-Round1.html) · [Anonymous browser demo](downloads/VayuSync-Competition.html)

On GitHub, choose **Download raw file**. Open the downloaded HTML in a current browser. On a personal Android phone, open the APK and choose **Update** if Android offers it. Keep Android System WebView current. The APK requests no permissions. Do not uninstall to resolve a signing conflict. That can erase local data.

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
unzip VayuSync-Kali.zip -d VayuSync-1.1
cd VayuSync-1.1
bash install.sh --competition
```

For personal installation use `bash install.sh` instead. The script checks SHA-256, runs `adb -d install -r`, restarts this app and checks its foreground activity. It never uninstalls. To launch anonymously again without reinstalling, run `adb -d shell am start -S -W -n in.vayusync.demo/.MainActivity --ez competition true`. The Android flag applies to that launch. Opening the normal launcher icon can return to personal mode. Prefer the dedicated anonymous HTML for repeated judging.

APK SHA-256 · `126b506745b076398c4190250c9e6047d0c18f979dc0066990a5801d4d92f3f7`

## What works today

**13 December 2026 disclosure.** The original HTML/WebView concept demo combined a tap with scripted checks. This Round 1 revision measures only elapsed screen time, with no inhaler grade. It works offline with bundled fonts, images and synthesized speech. There is no camera, microphone, network, analytics, AI inference or clinical assessment.

**Untested on hardware.** An offline Chromium test covers profiles, comparisons, storage isolation, printed text and clip playback. The APK and ZIP copy use version code 2, the original package and the same signing certificate as version 1. Phone installation, in-place upgrade, Android printing, fluent speaker review and native sensors still require testing.

A future Android experiment would use AudioRecord to investigate trainer release and breath onset separately. CameraX and MediaPipe Hand Landmarker would cross-check visible movement. A hand point alone cannot prove release. Timing accuracy requires independent synchronized references. See the [round-by-round plan](ROADMAP.md) for technical gates and fallbacks.

## Build and test

From the repository root, run the commands below with Python 3, Node, Playwright, Chromium and Poppler’s pdftotext installed. Set `CHROMIUM` if the executable differs from `/usr/bin/chromium`. To serve the separate source files for development, use `python3 -m http.server 3000`.

```bash
python3 bundle.py VayuSync-Round1.html
python3 bundle.py --competition downloads/VayuSync-Competition.html
node test.cjs VayuSync-Round1.html
```

The test intercepts the page locally, rejects external requests, exercises first launch, multiple scripts, keyboard and touch, all three example voices, print privacy, history and storage failure. The [optional WAV utility](BENCH.md) runs separately.

For Android, open `android` in Android Studio with SDK 35, JDK 17, Gradle 8.9 and Python 3 on PATH. Run `gradle :app:assembleDebug` there. The asset task bundles the personal HTML. The supplied demo APK was built with AAPT2, Eclipse ECJ, D8 and apksig directly. A local build uses a different signing key. Keep signing materials private.

## Credits

Original concept and checklist supplied in the VayuSync team materials. The inhaler illustration was AI-generated for this prototype. Icons from Lucide 1.91.0. Inter, Manrope, Noto Sans Devanagari and Noto Sans Kannada from Fontsource. License texts are under `assets` and embedded in the bundle. English recordings use Flite SLT. Hindi and Kannada recordings use eSpeak NG via Echogarden. Have fluent speakers review the synthesized speech and translations before presentation.
