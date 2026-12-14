# VayuSync — Learn it. Practise it. Remember it.

HealthTech · Round 1 · [One-page pitch](downloads/VayuSync-Round1.pdf) · [Try it](DEMO.md) · [Roadmap](ROADMAP.md)

## Submission pitch

Teaching someone how to use an inhaler is only the first step. In a Pune pilot, technique scores fell from 10/10 in the clinic to an average of 6.9/10 the next day among 30 participants who completed video follow-up.

VayuSync proposes an offline learning companion for pharmacists and respiratory educators. A learner practises, rates confidence, sees what happened, tries again and explains the difference. Later, a fresh exercise checks what they remember.

Our phone prototype starts with CameraX and a harmless marked prop. It will compare a visible press with a screen cue, replay it and ask for a retry when obscured. We will test on-device vision and audio models against simpler baselines. Real trainer release and breath onset need separate reference measurements before we can estimate coordination.

Try the private Round 1 screen session. Its timing is real; inhaler examples are simulated. The learner gets text feedback and example audio in English, Hindi or Kannada, plus a fresh teach-back question. No login is needed.

We will measure independent practice completion and next-day recall, and test whether clinics would fund educator training.

## Short version

VayuSync helps educators test whether learners understand and remember an exercise. Try two taps, confidence before feedback, game replay and a new teach-back question, offline. A camera-based medication-free exercise and on-device AI are proposed for later rounds.

## Evidence and limits

- [Pune pilot](https://pmc.ncbi.nlm.nih.gov/articles/PMC7567806/) recruited 70 and analysed 30 who sent all requested videos (42%); average score was 6.9/10 on Day 1 (95% CI 6.5–7.2). Clinic-to-home setting changes and incomplete follow-up matter. This supports studying recall; it cannot establish benefits of this app.
- [Sanchis et al., Chest, 2016](https://pubmed.ncbi.nlm.nih.gov/27060726/) estimated a 45% coordination error rate for metered-dose inhalers in an international review. [Bopaiah et al.](https://www.ijprt.org/index.php/pub/article/view/2619) found errors in 87 of 100 adults across several inhaler types. These outcomes and populations differ.
- [Confidence in children's inhaler use](https://www.uchicagomedicine.org/forefront/pediatrics-articles/confidence-in-kids-asthma-inhaler-technique-doesnt-always-match-skills) motivates separating self-report from observed practice. The proposed pilot involves adults only.
- [Prior art, evidence and design decisions](EVIDENCE.md).

## Disclosure

The team began the concept demo on 13 December 2026. Version 1.3 adds a private screen lesson with confidence, tap feedback, a timestamp-based graphic replay, a separate scripted timing question and a human-demonstration handoff. The timing window is a game rule only. No physical press, inhalation, dose, medical competency or clinical effectiveness is measured. Audio examples are prerecorded and translations need fluent review. Native sensing, AI, retention, partner demand and participant outcomes remain untested. No claim of uniqueness or affiliation is made.
