# Did the press and the breath line up?

VayuSync Pro · HealthTech · Round 1 idea · [One-page PDF](downloads/VayuSync-Round1.pdf) · [Three-round plan](ROADMAP.md)

## Pitch

A learner can follow every picture on an inhaler leaflet and still wonder whether they pressed too early. VayuSync would help a pharmacist show one learner how to practise with a drug-free pressurised metered-dose inhaler trainer, then compare two attempts on the same phone.

Our offline screen demo lets a judge choose when to tap. It measures the signed gap from a visual cue and puts two attempts side by side. A separate simulation shows what a late release might look like, with recorded feedback in English, Hindi and Kannada. No breath or trainer release is measured today.

Next we would test whether phone audio can distinguish release and breath onset separately. Visible hand movement would provide a cross-check. When evidence is weak, the app would explain what was missing and invite a retry. We would ask pharmacists whether a short, local-language comparison without an account makes it easier for learners to explain what they would try differently.

## Short version

Did the press and the breath line up? VayuSync explores offline practice with a pharmacist and a drug-free trainer. Try two timed screen taps, then hear a simulated example in English, Hindi or Kannada. Real release and breath detection remain untested.

## Evidence and prior art

- **Problem.** The supplied summary of a [Karnataka study](https://www.ijprt.org/index.php/pub/article/view/2619) reports at least one technique error in 87 of 100 adults across several inhaler types. The sample cannot establish India-wide prevalence or a timing-specific rate. The separate [575-person study](https://pmc.ncbi.nlm.nih.gov/articles/PMC13615514/) took place in Natal, Brazil and is excluded from the Indian case.
- **Prior art.** [Kata](https://synvero-health.com/) already describes phone-based sound and video coaching. [US20220319660A1](https://patents.google.com/patent/US20220319660A1/en) describes related timing work. We would test the usability of a no-login, local-language retry with both attempts visible together. Novelty and adoption remain open questions.
- **Source status.** The live pages were inaccessible during preparation. These summaries follow supplied materials. Check the linked originals, population, product description and relevant patent passages before relying on them.

## Scope and disclosure

On **13 December 2026**, the team prepared an HTML and Android WebView concept demo. The first version mixed scripted checks with a timed tap. This revision separates them. Only screen response time is measured. A +720 ms example and unclear-signal retry are scripted. The clips are synthesized offline. Their wording and pronunciation need fluent review.

The proposed native build would test AudioRecord, CameraX and MediaPipe Hand Landmarker against independent references. **Untested on hardware.** No customer commitment, clinical benefit, real-device performance or competition outcome is claimed. See the [45-second demonstration](DEMO.md) and [bench protocol](BENCH.md).
