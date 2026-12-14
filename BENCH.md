# Proposed acoustic feasibility protocol

**Untested on hardware.** The marker exercise described in [ROADMAP.md](ROADMAP.md) is the first live phone test. This separate acoustic lane is conditional on obtaining an appropriate trainer and synchronized references. This is a proposed feasibility screen for a release sound. There is no trial dataset or evidence chart. All settings below are engineering hypotheses.

## Trial design

1. Use only legitimately supplied, non-identifying material from a purpose-built drug-free pressurised metered-dose inhaler trainer. Obtain permission for the session and local analysis. Use a dedicated mouthpiece per participant. Exclude speech, faces and identifying metadata. Never use medication, shared mouthpieces or improvised substitutes.
2. For the first bench run, hold phone position, distance, orientation and recording settings constant. Randomize 10 externally confirmed trainer releases with 10 matched no-release controls. Include hand movement, handling noise, background transients and breath alone among controls. Log the conditions and independent labels privately before looking at predictions.
3. Proposed format per trial is four seconds of mono 48 kHz signed 16-bit PCM WAV. Record two seconds of baseline and two seconds for the labelled event or control. Preserve negative controls even when inconvenient. Reject malformed or mismatched files as invalid. Request a retry for clipping or a missing baseline. Keep retry attempts separate from original trials.
4. Predeclare a 12 dB rise in either 17.5–22 kHz or 10–16 kHz as a candidate trigger. In 20 ms Hann windows, compare peak event-band energy with median baseline energy in the same band. Log device filtering and ambient conditions. A rise can be unrelated noise. A quiet band may reflect microphone filtering. Freeze choices before testing and use fresh held-out trials for any retuned detector.
5. Tabulate release hits, misses, false triggers, quiet controls, invalid files and retries separately with denominators and conditions. Inspect errors before scaling up. If handling alone triggers the rule or the phone filters the signal, investigate the cause or stop. A small feasibility run cannot establish accuracy or clinical benefit.

## Optional local tool

Keep data in an access-controlled private folder outside this repository with `release/` and `control/` subdirectories. With Python 3 and NumPy already installed, run `python3 tools/bench.py /path/to/private-folder`. The utility reads lowercase `.wav` files, prints aggregate counts and does not write outputs. Retain only approved data for the agreed period. Keep all raw files, notes and labels out of Git. Synthetic software checks establish code behavior only.

## Next gate

Test breath onset separately with release absent, then test combined events and quiet or obstructed inputs. For any timing claim, use independent synchronized ground truth for both events, such as an instrumented trainer reference and an airflow reference. Quantify clock offset, drift and uncertainty. Compare each estimated onset and the signed gap with its reference on held-out trials. Report absolute errors, signed bias, reference failures, misses, false triggers and abstentions separately. Without both reliable signals, explain which is missing and offer a retry. Release alone proves neither inhalation nor coordination.
