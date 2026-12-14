# VayuSync · Did the press and the breath line up?

HealthTech · Round 1 · [One-page pitch](downloads/VayuSync-Round1.pdf) · [Demo](DEMO.md) · [Roadmap](ROADMAP.md)

## Submission pitch

In one Indian study, 87 of 100 adults with asthma made at least one inhaler technique error. A separate systematic review found a 45% coordination error rate for metered-dose inhalers. A leaflet cannot answer one question about your own attempt. Did you press as you started breathing in?

At a pharmacy counter, a learner would practise twice with a pharmacist and a drug-free pressurised metered-dose inhaler trainer. A phone microphone and a small on-device AI model would look for two sounds separately, the trainer release and the start of inhalation. If either is unclear, the app would explain what it missed and ask for a retry.

The learner could compare both attempts on one screen and hear feedback in English, Hindi or Kannada, offline and without signing in. We would test whether the learner can explain what changed on the second attempt.

Try the Round 1 demo in airplane mode. Tap early, then late. The phone measures both taps against a screen cue. A separate simulation lets you hear an example and see a retry. Real audio detection remains untested.

## Short version

Can a learner hear what changed between two tries? VayuSync proposes offline AI to distinguish trainer release from breath onset at the pharmacy counter. Try two live screen taps and a separate multilingual simulation. Sensor detection is planned.

## Evidence and limits

- [Bopaiah et al., India](https://www.ijprt.org/index.php/pub/article/view/2619) studied 100 adults across several device types. The 87 cases include any technique error. Breath holding was the most frequent error. This is neither a national estimate nor a count of mistimed presses.
- [Sanchis et al., Chest, 2016](https://pubmed.ncbi.nlm.nih.gov/27060726/) estimated a 45% coordination error rate for metered-dose inhalers (95% CI 41–49%). This international review does not validate our game window or any device threshold.
- [Natal, Brazil, results and Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13615514/) reports 512 analysed patients and 8.2% performing every checklist step correctly. This is a separate population and outcome.
- [Kata](https://synvero-health.com/) describes phone coaching. [US20220319660A1](https://patents.google.com/patent/US20220319660A1/en) describes related timing work. Our question is whether a shared, no-login comparison in the learner’s language makes a retry easier to explain. Adoption and novelty are unproven.

## Disclosure

The team started this HTML/WebView concept on 13 December 2026. The initial demo mixed scripted checks with a timed tap. The revised demo separates them. The +720 ms and unclear-signal examples are scripted. Game thresholds have no clinical meaning. Clips are synthesized and need fluent review. No live AI, microphone, camera, clinical assessment or proven benefit. No partner commitment. [Proposed tests](BENCH.md) require independent release and airflow references before estimating coordination.
