# VayuSync Pro

An offline iQOO Builders Cup concept demo for learning how inhaler technique feedback could work. It runs in a mobile browser or a local Android WebView. There is no backend or sign-in.

**Use the on-screen trainer only.** No medication, inhalation or breath-holding is needed. This is an educational simulation. It cannot assess real technique, diagnose illness, or recommend a dose. Follow the instructions for your device and care team.

## Download the demo

[Android APK](downloads/VayuSync-demo.apk) · [Kali Linux ADB installer with APK](downloads/VayuSync-Kali.zip) · [Rehearsal guide](DEMO.md)

On GitHub, open the file and choose **Download raw file**. For Kali, connect one unlocked Android phone with USB debugging enabled, approve the computer on your phone and run these commands.

```bash
cd ~/Downloads
unzip VayuSync-Kali.zip -d VayuSync-Kali
bash VayuSync-Kali/install.sh
```

The script checks the APK checksum, installs it with ADB and verifies that the app opens in the foreground.

## Try it

- Open the downloaded `VayuSync.html` in a current browser. All imagery, fonts, and speech are included. Use the Android demo APK on a test phone with an updated Android System WebView. The manifest requests no permissions. Android 8+ is the manifest minimum, though an up-to-date WebView is needed for modern JavaScript.
- Tap **How to use**, then **Practice**. Pick **Late press** and tap **Begin session**. Watch the simulated shake, airflow, press, and hold phases. The 20-second sequence compresses the illustrative hold timer.
- On the scorecard, choose English, Hindi, or Kannada. Press Play to hear the correction. Expand **Timing & signal details** and scroll to the highlighted check.
- Choose **Practice again → Tap challenge**. Tap the trainer once when **Inhale now** appears, about eight seconds in. The input window opens one second before the cue so you can try an early press. Missing the cue entirely gives a retry. On desktop you can also press Space with focus outside the buttons.
- Review **History**, choose an attempt, and select **Print / PDF** to use your device’s print service. The dashboard chart opens the last scored attempt for each displayed day. The average includes all scored attempts within the selected range.
- **SH → Restore sample history** replaces current attempts with seven illustrative records. **Clear history** removes every record. Both ask for confirmation. Storage belongs to the local WebView or browser profile. A browser that blocks local storage only retains the current page’s activity.

## What to demonstrate

| Scenario | Expected result |
| --- | --- |
| Late press | +720 ms, step 7 missed, 11/12 |
| Skipped shake | No shake cycles, step 3 missed, 11/12 |
| Short hold | 4 simulated seconds, step 9 missed, 11/12 |
| Textbook puff | +120 ms, 12/12 |
| Unclear signal | Retry, no numeric score |
| Tap challenge | Tap relative to the visual cue, within −150 to +400 ms for a pass |

The tap is timed with the browser performance clock and includes display and input latency. The other readings, waveform, visual checks, reminders and example sessions are synthetic. The device does not activate its microphone or camera. The illustrative rules come from the team's blueprint and have no clinical validation. Voice tips use a fixed phrase library. There is no inference engine, cryptographic audit chain, or measured NPU performance.

## Run from source

From the repository root, run `python3 -m http.server 3000` and open the root page in your browser. Alternatively, run `python3 bundle.py VayuSync.html` for the single-file copy. To run the smoke checks with Node, Playwright and Chromium installed, run `node test.cjs VayuSync.html`. Set `CHROMIUM` to your browser executable if it differs from `/usr/bin/chromium`. The test advances the session clock to exercise all outcomes quickly.

For Android, open the `android` directory in Android Studio with SDK 35, JDK 17, Gradle 8.9, and Python 3 on PATH. Build the debug APK with `gradle :app:assembleDebug` from that directory. The asset task bundles the same HTML used by the browser. The supplied demo APK was built with AAPT2, Eclipse ECJ, D8 and apksig directly. A local rebuild uses a different signing key. Uninstalling an earlier build deletes its local history.

## Credits

Original concept and checklist supplied in the VayuSync team materials. The inhaler illustration was AI-generated for this prototype. Icons from Lucide 1.91.0. Inter, Manrope, Noto Sans Devanagari and Noto Sans Kannada from Fontsource. License texts are under `assets` and embedded in the bundle. English recordings use Flite SLT. Hindi and Kannada recordings use eSpeak NG via Echogarden. Have fluent speakers review the synthesized speech and translations before presentation.
