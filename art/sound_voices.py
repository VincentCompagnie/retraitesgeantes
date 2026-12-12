"""Generate the French speech bank offline, with local Piper models.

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
import re
import numpy as np
from scipy import signal
from piper_tts import PiperVoice, SynthesisConfig

BASE = Path(__file__).resolve().parents[1]
OUT = BASE/'public'/'sounds'
OUT.mkdir(parents=True, exist_ok=True)
LINES = json.loads((BASE/'src'/'bingo.js').read_text().split('=', 1)[1])
RATE = 24000

# Speak numbers as words so there is no ambiguity over units or dates.
NUMBERS = {'2': 'deux', '3': 'trois', '4': 'quatre', '40': 'quarante',
           '1935': 'mille neuf cent trente-cinq'}

def say(voice, line, index):
    text = re.sub(r'\b[0-9]+\b', lambda m: NUMBERS[m[0]], line).replace('’', "'")
    if index == 1:
        text = (text.replace('agriculteur', 'agricultrice').replace('étranger','étrangère')
                .replace('croyant','croyante').replace('bricoleur','bricoleuse'))
    cfg = SynthesisConfig(length_scale=.92, noise_scale=.6, noise_w_scale=.40)
    v = np.concatenate([c.audio_float_array for c in voice.synthesize(text+' !', syn_config=cfg)])
    sr = voice.config.sample_rate
    v = signal.sosfilt(signal.butter(2, 95, fs=sr, btype='high', output='sos'), v)
    edge = np.flatnonzero(abs(v) > .01)
    v = v[max(0,edge[0]-sr//24):edge[-1]+sr//10]
    # Gentle flutter and a little grit to age the voices.
    v = signal.resample_poly(v, RATE, sr)
    t = np.arange(len(v)) / RATE
    rate = 1.0 + .020*np.sin(29*t) + .008*np.sin(62*t) + .035*np.cos(t*9)
    v = np.interp(np.cumsum(rate), np.arange(len(v)), v)
    amp = np.sqrt(np.mean(v**2))
    v = .85*np.tanh(v*.245/amp)
    # Room reflections.
    v = np.pad(v, (int(.055*RATE), int(.14*RATE)))
    return v + .085*np.roll(v,int(.039*RATE)) + .05*np.roll(v,int(.072*RATE))

def generate(folder):
    samples = []
    pos = 0
    cues = {line:[] for line in LINES}
    for i, model in enumerate(('gilles-low','siwis-medium')):
        voice = PiperVoice.load(folder/f'fr_FR-{model}.onnx')
        for line in LINES:
            clip = say(voice, line, i)
            samples.append(clip)
            cues[line].append([round(pos/RATE,5), round(len(clip)/RATE,5)])
            print(model, line, cues[line][-1], flush=True)
            pos += len(clip)
    subprocess.run(['ffmpeg', '-loglevel','error','-y','-f','f32le','-ar',str(RATE),
                    '-ac','1','-i','-', '-b:a','56k', str(OUT/'voix.mp3')],
                   check=True, input=np.concatenate(samples).astype('<f4').tobytes())
    (OUT/'voix.json').write_text(json.dumps(cues,ensure_ascii=False)+'\n')

if __name__ == '__main__':
    generate(Path(sys.argv[1]))
