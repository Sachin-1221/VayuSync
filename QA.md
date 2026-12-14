# v1.4 Round 1 release checks

14 December 2026. These are software tests and emulator checks with automated inputs, not participant or clinical observations.

## Checked

- Logic suite: 158 keys checked in English/Hindi/Kannada, eight unique authored questions, fresh variants for each missed concept, separate response classification, counts and reset.
- Original browser regression suite: offline personal and anonymous modes, nine widths, keyboard and touch, local profile and history, storage errors, print privacy, five scripted cases, bundled voice playback, timing boundaries.
- Guided browser suite: four widths, all three guided languages, optional familiarisation excluded from attempts, supporter/caregiver selection, vibration request stub and optional sound cue code, early/late/missed/interrupted attempts, confidence before result, comparative replay, What-If slider isolation and answer feedback, VayuTeach correction and fresh misunderstanding-specific question, summary print privacy and anonymous-mode checks, handoff, untimed response beyond the timed window, reset and no HTTP requests. Tests run locally in Chromium against the offline HTML.
- Reviewed visual screenshots of home, setup, familiarity, cue, confidence, early/late feedback, common-scale replay, simulator, VayuTeach, Passport, retry, untimed and human handoff. Screenshots use automated input only.
- Regenerated both offline HTML files and matched their bytes to the respective signed APK assets. Verified both APKs with apksigner; signer certificate equals v1.3. The installer ZIP contains those exact packages and SHA-256 checksums. README checksums match. Only VIBRATE permission appears in the APK manifests. No camera, microphone, internet, location or storage permission.
- Android 9 emulator (Android System WebView 66): installed v1.3 and updated to an initial v1.4 personal preview; installed Judge as a separate package. The final Judge build installed and rendered the Anonymous home screen even when passed the false competition flag. Package ID and baked anonymous HTML enforce the boundary. The emulator displayed a System UI timeout during boot/launch; selecting Wait allowed the rendered app to be inspected. A second launch from the activity without any flags also rendered Anonymous, after dismissing the System UI timeout. [Final Judge emulator home](docs/v14/judge-home.png). No app console exception was printed by the final smoke script. This is a smoke check only, not a real phone interaction certification.
- Release links, copy, pitch PDF rendering and original history checked. Old v1.1 downloads are archived. No demo video, signing keys or raw session recordings included in the release.

## Unverified

Current target-phone end-to-end behavior, actual haptic motor, local spoken read-aloud voice quality, sound/voice on all devices, manual TalkBack and eyes-free experience, fluent translation review, native physical sensing and model runtime, real learner outcomes, actual next-day retention, and procurement/adoption. The source Gradle flavors were specified; distributed preview APKs were directly built with Android build tools and the existing preview signature. No claim of tested Gradle distribution or NPU use.
