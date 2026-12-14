"""La ruée à l’hyper. Run python3 art/sound_hyper.py with NumPy, SciPy and ffmpeg.

A four-note shop bell becomes a horn call during the rush, then comes
back over a disco groove. The scanner follows the harmony. All instruments,
including the checkout sounds, are synthesized from scratch.
"""
from functools import lru_cache
import subprocess

import numpy as np
from scipy import signal

from sound_scenery import add, noise, room, seconds, SR, TAU, OUT
from sound_descente import TICK, play
from sound_bal import timbre
from sound_bonus import melody, solo

STEP = 60 / 144 / 4
RNG = np.random.default_rng(815)

# MIDI pitches. Low string, then a compact voicing for the electric piano.
CHORDS = {
    'G6':  (31, 55, 59, 62, 64), 'D9': (38, 54, 57, 60, 64),
    'C7+': (36, 55, 59, 60, 64), 'Am7': (33, 55, 57, 60, 64),
    'Bm7': (35, 54, 57, 59, 62), 'B7': (35, 54, 57, 59, 63),
    'B+':  (35, 55, 57, 59, 63), 'Em': (40, 52, 55, 59, 64),
    'A9':  (33, 55, 59, 61, 64), 'F7': (41, 53, 57, 60, 63),
    'E7':  (40, 52, 56, 59, 62), 'Cm6': (36, 55, 57, 60, 63),
}

# Eighths, comma for two sixteenths, dot for sustain, dash for rest.
JINGLE = [
    ('G6', '71 . 67 - 62 64 67 69'), ('D9', '69 . 66 - 62 . - -'),
    ('C7+', '71 . 67 - 64 67 69 71'), ('D9', '72 71 69 . - 66 67 69'),
    ('G6', '71 . 67 - 62 64 67 69'), ('Bm7', '74 . 71 - 66 69 71 74'),
    ('C7+', '76 74 72 - 71 69 67 64'), ('B7', '66 . 63 - 59 . - -'),
]
RUSH = [
    ('Em', '71 67 - 71 . 67 64 66'), ('Am7', '69 64 - 69 . 64 60 64'),
    ('F7', '69 65 - 69 72 69 65 63'), ('B7', '63 66 71 - 69 . 66 63'),
    ('Em', '64 67 71 74 76 . 74 71'), ('A9', '73 . 69 67 64 61 64 67'),
    ('Am7', '69 . 72 . 76 74 72 69'), ('D9', '66 69 72 - 76 . 74,72 69'),
]
CHECKOUT = [
    ('G6', '71 . 67 - 62 64 67 69'), ('D9', '69 . 66 - 62 66 69 74'),
    ('C7+', '76 . 72 - 67 71 72 76'), ('Cm6', '75 74 72 . - 69 67 63'),
    ('Bm7', '74 . 71 - 66 69 71 74'), ('E7', '76 . 74 - 71 68 64 62'),
    ('Am7', '60 64 67 69 72 71 69 67'), ('D9', '66 . 69 - 74 - - -'),
]
SCORE = JINGLE + RUSH + CHECKOUT


@lru_cache(maxsize=160)
def synth(kind, key, ms):
    duration = ms / 1000
    t = seconds(duration + .37)
    phase = TAU * 440 * 2**((key-69)/12) * t
    if kind == 'ding':
        # The two metal tines of the door chime decay at different rates.
        x = sum(g * np.sin(k*phase) * np.exp(-loss*t) for k,g,loss in (
            (1,1,3.8), (1.004,.32,4), (2.008,.29,5.8), (2.92,.17,12), (4.72,.13,27)))
        x += .16*noise(t,2200,6400)*np.exp(-177*t)
        x *= np.exp(-np.maximum(t-duration,0)*32)
    elif kind == 'scan':
        p = phase - 1.06*np.exp(-290*t)
        x = (np.sin(p) + .13*np.sin(3*p)) * np.exp(-np.maximum(t-duration,0)*180)
        x += .28*noise(t,1210,5780)*np.exp(-207*t)
    elif kind == 'finger':
        # Bass harmonics keep the low G intelligible on small speakers.
        p = phase + .34*(1-np.exp(-53*t))
        x = sum(np.sin(j*p) * np.sin(.79*j) * np.exp(-(.91+.14*j*j)*t)/j**.74
                for j in range(1,17))
        x += .108*noise(t,720,5100)*np.exp(-114*t)
        x = np.tanh(1.7*x)*np.exp(-np.maximum(t-duration,0)*62)
    else:
        raise ValueError(kind)
    x *= np.minimum(1,t/.0017)*np.minimum(1,(t[-1]-t)/.036)
    return (x/np.std(x[:round(.087*SR)])).astype(np.float32)


def render():
    length = round(SR*len(SCORE)*16*STEP)
    assert length == 40*SR
    kit, bass, band, lead = [np.zeros((length,2),np.float32) for _ in range(4)]
    pulse = np.ones((length,1),np.float32)

    def note(track, kind, i, key, steps, vol, pan=0):
        at = (16*bar+i)*STEP
        if kind != 'floor':
            at += RNG.uniform(-.0021,.0021) + (.006 if int(i)%2 else 0)
        ms = round(1000*steps*STEP)
        if kind in ('ding','scan','finger'):
            x = synth(kind,key,ms)
        elif kind in ('floor','piano','wah','violin','shaker'):
            x = timbre(kind,key,ms)
        elif kind == 'flute':
            x = solo(kind,key,ms)
        else:
            x = play(kind,key,round(steps*STEP/TICK,4),int(i)%2)
        add(track,x,at,vol*RNG.uniform(.968,1.032),pan)

    for bar,(chord,phrase) in enumerate(SCORE):
        root, *upper = CHORDS[chord]
        opening = bar < 4
        chase = 8 <= bar < 16
        end = bar >= 16
        stop = bar in (7,23)
        length_in_steps = 10 if stop else 16
        for i,k,d in melody(phrase,16):
            if chase:
                note(lead,'trumpet',i,k,d,.60,.08)
                note(lead,'violin',i+.036,k-12,d,.36,-.28)
                if i%4==0:
                    note(lead,'piano',i,k,d,.26,-.37)
            else:
                note(lead,'flute',i+.05,k,d,.456,-.09)
                note(lead,'piano',i,k,d,.389,.24)
                if end or bar in (5,6,7):
                    note(lead,'trumpet',i+.06,k-12 if k>=68 else k,d,.389,-.25)
                elif bar >= 2:
                    note(lead,'accordion',i+.04,k,d,.226,-.34)
                if bar%2==0 and i in (0,4):
                    note(lead,'ding',i,k+12,d+.69,.247 if opening else .145,.16)
        # A pair of scanner beeps answers the descending door chime.
        if bar in (1,7,11,15,19,23):
            for i,k in enumerate([86,86,81] if bar==23 else [83,83]):
                note(lead,'scan',12+1.48*i,k,.619,.13,.31-i*.2)
        # Muted rhythm guitar and piano anticipate the downbeat.
        for i in ([0,6,11] if not chase else [0,3,6,10]):
            if i>=length_in_steps: continue
            for j,k in enumerate(upper):
                note(band,'piano',i+j*.052,k,3.21 if not chase else 1.43,.154,.38)
        for i in range(2,length_in_steps,4):
            for j,k in enumerate(upper[1:]):
                note(band,'guitar' if opening else 'wah',i+j*.036,k,1.03,.185,-.47)
        if chase:
            for i in range(16):
                key = upper[(0,1,2,3,2,1,0,2)[i%8]]
                note(band,'violin',i,key+(12 if bar>=12 else 0),.82,.21,.42)
            for i in (0,3,6,10,12):
                note(band,'trumpet',i,root+12,1.42,.235,-.39)
        elif not opening and not stop:
            for j,k in enumerate(upper[1:]):
                note(band,'violin',0,k,14.6,.094 if end else .079,(j-1)*.65)

        riff = [(0,0),(3,12),(6,7),(8,0),(11,12),(14,7)]
        if chase:
            riff = [(0,0),(2,0),(3,12),(6,7),(8,0),(10,12),(11,0),(13,7),(14,12)]
        elif end:
            riff = [(0,0),(2,12),(4,7),(6,12),(7,0),(8,0),(10,12),(12,7),(14,12)]
        for j,(i,offset) in enumerate(riff):
            if i>=length_in_steps: break
            nxt = riff[j+1][0] if j+1<len(riff) else 16
            note(bass,'finger',i,root+offset,min(2.84,nxt-i-.26),.81 if offset==0 else .60)

        kicks = (0,6,8) if opening else (0,3,6,8,11,14) if chase else (0,4,8,12)
        for i in kicks:
            if i>=length_in_steps: break
            note(kit,'floor',i,0,2.4,.91 if i%4 else 1.14)
            start = round((bar*16+i)*STEP*SR)
            dip = seconds(.149)
            pulse[start:start+len(dip),0] -= .25*np.exp(-dip*24)
        for i in (4,12):
            if i>=length_in_steps: break
            note(kit,'snare',i,0,2,.56 if opening else .72,.08)
            note(kit,'clap',i+.073,0,2,.35,-.12)
        for i in range(0,length_in_steps,2):
            note(kit,'hat',i,0,1.72 if i%4 else .61,.166 if i%4 else .105,-.36)
            if not opening:
                note(kit,'shaker',i+1,0,1,.082 if i%4 else .114,.35)
        if bar in (4,8,12,16,20):
            note(kit,'crash',0,0,9,.188,.31)
        if bar%4==3:
            for i in range(4):
                note(kit,'tambourin',12+i,53-4*i,2,.38+.062*i,.47-.29*i)

    band = room(band,.766,.205)
    lead = room(lead,1.043,.238)
    lead += .11*np.roll(lead[:,::-1],round(SR*3*STEP),axis=0)
    mix = room(kit,.384,.105) + (band+bass)*pulse + lead
    # Circular filtering and dynamics keep the first beat joined to the last.
    cut = signal.butter(2,32,fs=SR,btype='highpass',output='sos')
    mix = signal.sosfilt(cut,np.vstack([mix[-SR:],mix]),axis=0)[SR:]
    mix = .89*np.tanh(.176*mix/np.std(mix))
    mix = np.roll(mix,round(SR*.009),axis=0)
    fade = np.sin(np.linspace(0,np.pi/2,round(SR*.003)))[:,None]
    mix[:len(fade)] *= fade
    mix[-len(fade):] *= fade[::-1]
    path = OUT/'hyper.mp3'
    OUT.mkdir(parents=True,exist_ok=True)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),
                    '-ac','2','-i','-','-metadata','album=Retraites Géantes',
                    '-metadata','title=La ruée à l’hyper','-b:a','128k',str(path)],
                   input=mix.astype('<f4').tobytes(),check=True)
    print(path, length/SR, 'seconds')


if __name__ == '__main__':
    render()
