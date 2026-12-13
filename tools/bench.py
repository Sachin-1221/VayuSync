"""Exploratory, offline release screen. Never infers breathing or coordination."""
import argparse
import json
import wave
from collections import Counter
from pathlib import Path

BANDS = [(17500, 22000), (10000, 16000)]
FRAME = 960  # 20 ms at 48 kHz


def screen(path):
    import numpy as np
    try:
        with wave.open(str(path), 'rb') as wav:
            if (wav.getframerate(), wav.getnchannels(), wav.getsampwidth()) != (48000, 1, 2):
                return 'invalid'
            count = wav.getnframes()
            if count != 4 * 48000:
                return 'invalid'
            raw = wav.readframes(count)
    except (OSError, EOFError, wave.Error):
        return 'invalid'
    if len(raw) != count * 2:
        return 'invalid'
    frames = np.frombuffer(raw, dtype='<i2').astype(float).reshape(-1, FRAME)
    if np.max(np.abs(frames)) >= 32767 or not np.any(frames[:100]):
        return 'retry'
    power = np.abs(np.fft.rfft(frames * np.hanning(FRAME))) ** 2
    hz = np.fft.rfftfreq(FRAME, 1 / 48000)
    hits = []
    for lo, hi in BANDS:
        energy = power[:, (hz >= lo) & (hz < hi)].sum(axis=1)
        baseline = np.median(energy[:100])
        if baseline <= 0:
            return 'retry'
        hits.append(bool(energy[100:].max() >= baseline * 10 ** (12 / 10)))
    return 'trigger' if any(hits) else 'quiet'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path, nargs='?', default=Path('private-bench'))
    root = parser.parse_args().folder
    results = {}
    for group in ('release', 'control'):
        counts = Counter(screen(p) for p in (root / group).glob('*.wav'))
        results[group] = dict(total=sum(counts.values()), invalid=counts['invalid'],
                              retries=counts['retry'])
        if group == 'release':
            results[group].update(misses=counts['quiet'], triggers=counts['trigger'])
        else:
            results[group].update(false_triggers=counts['trigger'], quiet=counts['quiet'])
    if not any(r['total'] for r in results.values()):
        print('Untested on hardware')
        return
    print(json.dumps(results, indent=2))


if __name__ == '__main__':
    main()
