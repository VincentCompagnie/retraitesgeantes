"""Generate the French speech bank offline, with local Piper models.

Requires Node.js (to read the game dialogue) and ffmpeg.
pip install numpy scipy piper-tts==1.9.1
python3 art/sound_voices.py path-to-onnx-models

The directory must contain fr_FR-{gilles-low,siwis-medium}.onnx and their
.onnx.json config files (sources in public/sounds/credits.txt). The game
never connects to a speech provider or needs Python.
"""
import json
from pathlib import Path
import subprocess
import sys
import numpy as np
import onnxruntime as ort
from scipy import signal
from piper_tts import PiperVoice, SynthesisConfig

BASE = Path(__file__).resolve().parents[1]
OUT = BASE/'public'/'sounds'
RATE = 24000


def dialogue():
    # Keep one source for captions, Web Speech fallback and studio cues.
    script = ("import {lines, spoken} from './src/bingo.js';"
              "console.log(JSON.stringify([lines,spoken]))")
    lines, spoken = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', script], cwd=BASE))
    if len(set(lines)) != 25 or len(lines) != 25 or len(spoken) != len(lines):
        raise ValueError('Expected exactly 25 distinct bingo cells')
    return dict(zip(lines, spoken))


def say(voice, line, index):
    text = line.replace('’', "'")
    if not text.endswith(('?', '!', '.')):
        text += ' !'
    # eSpeak misreads the noun "dos" like the acronym DOS, makes an
    # unwanted liaison before "et", and benefits from a beat after Funès.
    text = (text.replace('notre dos !', "notre d'eau !")
            .replace('secondaires et', 'secondaires, et')
            .replace('de Funès sur', 'de Funès, sur')
            .replace('à huit ans', 'à, huit ans' if index == 0 else 'à huit-ans'))
    # The low-sample-rate model overextends isolated shouts when asked for
    # a full sentence. Mark these as interjections with a short trailing beat.
    shout = index == 0 and text in ('Voleurs !', 'Petit con !')
    if shout:
        text = text[:-2] + (' ?' if text == 'Voleurs !' else ',')
    length = .93 if len(text) > 50 else .99
    if shout:
        length = 1.05
    cfg = SynthesisConfig(length_scale=length, noise_scale=.48,
                          noise_w_scale=.12 if shout else .26)
    sr = voice.config.sample_rate
    highpass = signal.butter(2, 95, fs=sr, btype='high', output='sos')
    chunks = []
    for c in voice.synthesize(text, syn_config=cfg):
        v = signal.sosfilt(highpass, c.audio_float_array)
        # Keep a short release after the last voiced syllable, without
        # including a second or more of the male model’s low-level hiss.
        edge = np.flatnonzero(abs(v) > .012)
        if not len(edge):
            raise ValueError(f'No speech generated for {line}')
        if chunks:
            chunks.append(np.zeros(round(.09*sr)))
        chunks.append(v[max(0, edge[0]-sr//24):edge[-1]+sr//10])
    # Gentle flutter and a little grit to age the voices. Walk through
    # every source sample, including the tail of longer utterances.
    v = signal.resample_poly(np.concatenate(chunks), RATE, sr)
    t = np.arange(len(v)) / RATE
    rate = 1.0 - .018*index + .014*np.sin(29*t) + .006*np.sin(62*t) + .021*np.cos(t*9)
    positions = np.cumsum(1/rate)
    v = np.interp(np.arange(positions[-1]), positions, v)
    amp = np.sqrt(np.mean(v**2))
    v = .85*np.tanh(v*.245/amp)
    # Room reflections. Keep guard bands for seek accuracy in an MP3 bank.
    v = np.pad(v, (int(.055*RATE), int(.14*RATE)))
    return v + .085*np.roll(v,int(.039*RATE)) + .05*np.roll(v,int(.072*RATE))


def generate(folder):
    OUT.mkdir(parents=True, exist_ok=True)
    ort.set_seed(45)
    samples = []
    pos = 0
    script = dialogue()
    cues = {line:[] for line in script}
    for i, model in enumerate(('gilles-low','siwis-medium')):
        voice = PiperVoice.load(folder/f'fr_FR-{model}.onnx')
        for line, text in script.items():
            clip = say(voice, text, i)
            samples.append(clip)
            cues[line].append([round(pos/RATE,5), round(len(clip)/RATE,5)])
            print(model, line, cues[line][-1], flush=True)
            pos += len(clip)
    subprocess.run(['ffmpeg', '-loglevel','error','-y','-f','f32le','-ar',str(RATE),
                    '-ac','1','-i','-', '-b:a','64k', str(OUT/'voix.mp3')],
                   check=True, input=np.concatenate(samples).astype('<f4').tobytes())
    (OUT/'voix.json').write_text(json.dumps(cues,ensure_ascii=False)+'\n')


if __name__ == '__main__':
    generate(Path(sys.argv[1]))
