"""Pack the 125 recorded French lines into the game's local voice bank.

Usage: python3 art/sound_cast.py /path/to/takes
Defaults to the sibling trailer/takes folder. Requires Python 3, NumPy,
Node.js (for captions and voice order) and ffmpeg with libmp3lame.
Each input is a local MP3, e.g. Bernard00.mp3 or Gérard24.mp3.
"""
import json
from pathlib import Path
import subprocess
import sys
import tempfile

import numpy as np


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'sounds'
RATE = 44100
FF = ['ffmpeg', '-v', 'error', '-threads', '1', '-filter_threads', '1']
PCM = ['-f', 'f32le', '-ar', str(RATE), '-ac', '1']


def dialogue():
    script = """
        import {lines} from './src/bingo.js'
        import {personas, voiceTypes} from './src/story.js'
        console.log(JSON.stringify([lines,voiceTypes.map(k=>personas[k][0])]))
    """
    lines, cast = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', script], cwd=ROOT))
    if len(set(lines)) != 25 or len(lines) != 25:
        raise ValueError('Expected 25 unique bingo captions')
    if cast != ['Bernard', 'Chantal', 'Monique', 'Gérard', 'Marcel']:
        raise ValueError(f'Unexpected character order in story.js: {cast}')
    return lines, cast


def decode(path):
    data = subprocess.check_output(FF + ['-xerror', '-i', str(path)] + PCM + ['-'])
    return np.frombuffer(data, '<f4')


def prepare(path):
    x = decode(path)
    if len(x) < RATE // 3 or not np.isfinite(x).all():
        raise ValueError(f'Invalid recording: {path}')

    # Detect the edges on 10 ms RMS blocks. Preserve quiet consonants,
    # interior pauses and the natural release of the final syllable.
    block = RATE // 100
    frames = np.pad(x, (0, -len(x) % block)).reshape(-1, block)
    rms = np.sqrt(np.mean(frames**2, axis=1))
    edge = np.flatnonzero(rms > max(.0008, .005 * rms.max()))
    if len(edge) < 10:
        raise ValueError(f'No clear speech in {path}')
    take = x[max(0, edge[0]-4)*block:(edge[-1]+9)*block].copy()

    # One constant gain per take. No pitch, time or dynamics processing.
    active_rms = np.sqrt(np.mean(rms[rms > rms.max() * .1]**2))
    take *= min(.175 / active_rms, .85 / np.abs(take).max())
    attack, release = round(.003 * RATE), round(.009 * RATE)
    take[:attack] *= np.linspace(0, 1, attack)
    take[-release:] *= np.linspace(1, 0, release)

    # Guard intervals are part of each cue. Encode the bank only once
    # to avoid accumulating separate MP3 encoder delays between lines.
    return np.pad(take, (round(.05*RATE), round(.09*RATE)))


def generate(folder):
    lines, cast = dialogue()
    inputs = [(line, folder / f'{actor}{i:02}.mp3')
              for i, line in enumerate(lines) for actor in cast]
    missing = [path.name for _, path in inputs if not path.is_file() or not path.stat().st_size]
    if missing:
        raise FileNotFoundError(f'{len(missing)} missing takes, starting with {missing[:5]}')
    cues = {line: [] for line in lines}
    pos = 0
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=OUT) as tmp:
        bank = Path(tmp) / 'voix.mp3'
        index = Path(tmp) / 'voix.json'
        with subprocess.Popen(FF + PCM + ['-i', '-', '-codec:a', 'libmp3lame',
                                         '-b:a', '112k', str(bank)], stdin=subprocess.PIPE) as encoder:
            for line, path in inputs:
                take = prepare(path)
                encoder.stdin.write(take.astype('<f4', copy=False).tobytes())
                cues[line].append([round(pos / RATE, 6), round(len(take) / RATE, 6)])
                pos += len(take)
        if encoder.returncode:
            raise RuntimeError('Voice bank encoding failed')
        index.write_text(json.dumps(cues, ensure_ascii=False) + '\n', encoding='utf-8')

        # Validate the final MP3, including alignment and silent guards, before
        # replacing either file from the previous release.
        decoded = decode(bank)
        if abs(len(decoded) - pos) > .01 * RATE:
            raise ValueError('The decoded voice bank does not match the cue timeline')
        for line, variants in cues.items():
            for actor, (start, length) in zip(cast, variants):
                clip = decoded[round(start*RATE):round((start+length)*RATE)]
                guard = RATE // 50
                if (length < .5 or np.max(np.abs(clip)) < .1 or
                        np.max(np.abs(clip[:guard])) > .006 or np.max(np.abs(clip[-guard:])) > .006):
                    raise ValueError(f'Check recording for {actor}: {line}')
        bank.replace(OUT / bank.name)
        index.replace(ROOT / 'src' / 'cues' / index.name)
    print(f'{len(inputs)} takes, {pos / RATE:.2f} seconds, '
          f'{(OUT / "voix.mp3").stat().st_size / 1e6:.2f} MB')


if __name__ == '__main__':
    generate(Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / 'trailer' / 'takes')
