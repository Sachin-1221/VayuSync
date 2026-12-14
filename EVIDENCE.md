# Evidence and design decisions

14 December 2026. Sources inform the proposal and are independent of VayuSync. No patient, educator or vendor was interviewed for this document.

## Why a practice-and-recall loop?

| Evidence | Design implication and limitation |
| --- | --- |
| [Pune home-video pilot (2020)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7567806/) | 30 of 70 recruits provided all follow-up videos; mean checklist score declined from 10 in clinic to 6.9 on Day 1 (95% CI 6.5–7.2). A reason to study recall, with attrition and setting limitations. |
| [International review (2016)](https://pubmed.ncbi.nlm.nih.gov/27060726/) | Coordination errors were estimated at 45% for metered-dose inhalers (95% CI 41–49%). It cannot establish an acceptable timing interval for our application. |
| [Eastern India study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8815665/) | 75.36% of this hospital sample displayed errors across several inhaler types. No national extrapolation. |
| [Karnataka study](https://www.ijprt.org/index.php/pub/article/view/2619) | 87 of 100 adults made at least one error, including errors unrelated to timing. |
| [Indian clinical pharmacist counselling study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9635346/) | Pre/post observations in a 120-person sample motivate educator involvement. They do not establish the benefit of an automated lesson. |
| [UChicago confidence study report](https://www.uchicagomedicine.org/forefront/pediatrics-articles/confidence-in-kids-asthma-inhaler-technique-doesnt-always-match-skills) | Self-report and observed skill can disagree. Our game asks about confidence before revealing its result. |
| [Reminder-label trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC5434787/) | A specific intervention studied retention in two dry-powder inhaler types. A printed takeaway or refresher for our exercise needs independent evaluation. |
| [BTS/NICE/SIGN guidance](https://www.nice.org.uk/guidance/ng245/chapter/Recommendations) | Use professional observation to inform the eventual education workflow. Device-specific content needs professional review. |

## Prior art

- [Kata](https://synvero-health.com/problem-solution/) already describes smartphone coaching using audio and video. [Published synchronization patent application](https://patents.google.com/patent/US20220319660A1/en) describes related ways to estimate coordination. No first-ever or freedom-to-operate claim.
- [myInhaler](https://mymhealth.com/myinhaler) offers AI-assisted inhaler recognition and guidance. [Virtual Teach-to-Goal](https://pmc.ncbi.nlm.nih.gov/articles/PMC5498276/) describes adaptive learning research. [An online competency test](https://thorax.bmj.com/content/80/Suppl_2/A210.2) and [video teaching trial](https://pubmed.ncbi.nlm.nih.gov/37294823/) show that testing and feedback have precedents.
- [Clip-Tone research](https://pubmed.ncbi.nlm.nih.gov/33570801/) studies a connected training accessory. [Audio classification research](https://pmc.ncbi.nlm.nih.gov/articles/PMC5794789/) used Flo-Tone and attached INCA recording equipment on placebo inhalers. Its results do not validate bare-phone acoustic sensing.
- [ArogyaKit's public description](https://github.com/Ankith-m1006/arogyakit) and [concept video](https://www.youtube.com/watch?v=g_-ZD_bKqqg) propose multiple screenings during a worker's visit; the video labels its screens as mock-ups. The general design lesson is a clear worker task and next action. VayuSync independently implements an educational session, without incorporating the other team's code, visuals, screening methods or patient-record designs.

Our differentiation is a hypothesis: a brief educator-led lesson, replay of the learner's own observed event, separate confidence and comprehension checks, then independent recall on a different exercise. Demonstrable execution and adoption matter more than unsupported uniqueness claims.

A medication-free cardboard prop and screen cue are the first low-risk sensor experiment. The prop represents one visible action only. Test a phone model against a simpler method on the same held-out conditions. A hidden marker or ambiguous signal must prevent a physical result. Disease screening, NFC health records, location clustering, medication changes and unrestricted health chat are outside this project.

Engineering sources: [Camera2 sensor timestamps](https://developer.android.com/reference/android/hardware/camera2/CaptureResult#SENSOR_TIMESTAMP), [CameraX analysis](https://developer.android.com/media/camera/camerax/analyze), [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker/android), [LiteRT](https://ai.google.dev/edge/litert/android). These describe tools; actual accelerator support and performance remain unverified.
