"""La grande échappée, the downhill race. Run python3 art/sound_descente.py.

40 bars of 4/4 at 192 bpm. The 16th-note grid spans exactly 2500 samples
per tick. Instruments, pedals and percussion are synthesized offline.
"""
from functools import lru_cache

import numpy as np
from scipy import signal

from sound_scenery import add, noise, room, seconds, SR, TAU, OUT, write


rng = np.random.default_rng(2028)
TICK = 60 / 192 / 4

# MIDI: bass, then the upper chord. The dominant has a flat seventh.
CHORD = {
    'Dm': (38, 57, 62, 65), 'A7': (33, 55, 61, 64),
    'C': (36, 55, 60, 64), 'Bb': (34, 53, 58, 62),
    'F': (29, 57, 60, 65), 'Gm': (31, 55, 58, 62),
    'Eb': (39, 55, 58, 63), 'E7': (40, 56, 59, 62),
}
# Quavers, with occasional pairs of sixteenths. Dot sustains, dash rests.
# The opening three calls descend the hill one step at a time.
HOOK = [
    ('Dm', '74 - 74 69 74,76 77 76 74'),
    ('C',  '72 - 72 67 72,74 76 74 72'),
    ('Bb', '70 - 70 65 70,72 74 72 70'),
    ('A7', '69 . 73,74 76 79 . 76 73'),
    ('Gm', '74 - 74 70 67 . 70 74'),
    ('Dm', '77 . 76 74 69 - 65 69'),
    ('E7', '68 71 74 76 80 . 76 74'),
    ('A7', '73 . 69 - 64 67 69 73'),
]
SWITCHBACK = [
    ('Dm', '62 65 69 . 65 69 74 .'),
    ('Dm', '- 69 74 77 76 74 72 69'),
    ('Eb', '67 70 75 . 70 75 79 .'),
    ('A7', '76 . 73 69 67 64 61 -'),
    ('Bb', '65 69,70 74 . 77 74 70 69'),
    ('Gm', '67 69,70 74 . 79 77 74 70'),
    ('A7', '69 . 73 76 79 77 76 73'),
    ('A7', '69 67 64 61 57 - 61 64'),
]
BRIDGE = [
    ('F',  '65 . . 67 69 . 72 .'),
    ('C',  '76 . 74 72 67 . . -'),
    ('Gm', '70 . . 72 74 . 79 77'),
    ('Dm', '76 . 74 . 69 . 65 69'),
    ('Bb', '70 74 77 . 76 74 70 65'),
    ('Eb', '67 70 75 . 79 77 75 70'),
    ('E7', '68 71 74 76 80 76 74 71'),
    ('A7', '69 - 73 - 76 - 79,76 73,69'),
]
SPRINT = [
    ('Dm', '74 69,70 69 - 74 76 77 .'),
    ('Bb', '77 76 74 . 70 - 74 77'),
    ('Gm', '79 74 70 - 67 70 74 .'),
    ('A7', '76 73 69 67 64 69 73 76'),
    ('Bb', '77 . 74 70 77 79 81 82'),
    ('A7', '81 . 79 76 73 76 79 81'),
    ('Dm', '86 . 81 77 74 . - 69'),
    ('A7', '73 - 69 67 64 67 69 73'),
]


def band(x, lo, hi):
    return signal.sosfilt(signal.butter(2, [lo, hi], btype='bandpass',
                                        fs=SR, output='sos'), x)


@lru_cache(maxsize=384)
def play(kind, key, ticks, take):
    duration = ticks*TICK
    t = seconds(duration+.23)
    hz = 440*2**((key-69)/12)
    phase = TAU*hz*t
    vibrato = .18*np.sin(TAU*(5.74+.28*take)*t)*np.minimum(1, t*9)

    def adsr(a=.003, r=.025):
        return (1-np.exp(-t/a))*np.exp(-np.maximum(t-duration, 0)/r)

    if kind in ('pulse', 'pad', 'bass'):
        # Two slightly drifting VCOs. The pulse duty cycle and the resonant
        # low-pass corner follow the filter envelope, as on a monosynth.
        bass = kind == 'bass'
        pad = kind == 'pad'
        env = np.exp(-t*(16 if bass else 2.8))
        fc = (495 + 2390*env if bass else 2050 + 2920*env)
        width = .34 + .145*np.sin(TAU*2.9*t+.45*take)
        p = phase + .34*np.exp(-78*t)
        p2 = phase*(1.0037 if take else .9953) + .27*np.sin(TAU*1.87*t)
        if not bass:
            p += vibrato
            p2 += vibrato
        x = 0
        for k in range(1, min(19, int(13300/hz)+1)):
            ratio = k*hz/fc
            gain = (1+.75*np.exp(-19*(ratio-.91)**2))/(1+ratio**4)
            x += gain*(np.sin(k*p) + .83*np.sin(k*p2)*np.sin(k*np.pi*width))/k
        if bass:
            x += .8*np.sin(p) + .39*np.sin(p*2) + .07*noise(t, 820, 2600)*env**6
            x = np.tanh(.94*x)*adsr(.002, .013)*(.7+.30*env)
        elif pad:
            x = band(x, 277, 2330)*adsr(.065, .061)
        else:
            x = band(np.tanh(x*.75), 190, 4980)*adsr(.008, .028)
    elif kind == 'accordion':
        # Reeds at the unison and slightly sharp, a faint bassoon stop below.
        p = phase + vibrato + .47*np.exp(-35*t)
        x = .19*np.sin(.5*p)
        for k, weight in enumerate([1, .52, .26, .18, .18, .12, .07, .05], 1):
            x += weight*(np.sin(k*p)+.77*np.sin(k*p*1.006))
        x = (x + .06*noise(t, 520, 3900))*adsr(.012, .023)*(.73+.27*np.exp(-9*t))
    elif kind in ('mandolin', 'guitar'):
        # A pair of strings plucked a few ms apart with slight inharmonicity.
        x = 0
        for j in range(2):
            u = np.maximum(0, t-.0053*j)
            f = hz*(1+.003*(2*j-1))
            p = TAU*f*u + .14*(1-np.exp(-120*u))
            for k in range(1, min(15, int(13000/f)+1)):
                x += (np.sin(k*.61)*np.sin(.79*k)*np.sin(p*k*(1+.000018*k*k))
                      *np.exp(-u*(2.5+.13*k*k)) / k**.74)
        x += .25*noise(t, 1280, 6760)*np.exp(-93*t)
        x = band(x, 161, 6810)*adsr(.0011, .026)
        if kind == 'guitar':
            x *= np.exp(-7*t)
    elif kind == 'trumpet':
        p = phase*(.998 if take else 1.002) + 1.34*np.exp(-54*t) + vibrato
        x = sum(np.sin(k*p)*(1-np.exp(-372*t/k))*(.36+.59*np.exp(-k*t))
                *np.exp(-k*.092)/k**.38 for k in range(1, 13))
        x = (x+.04*noise(t, 753, 4530))*adsr(.012, .038)
    elif kind == 'kick':
        x = np.sin(TAU*58*t-4.39*np.exp(-55*t))*np.exp(-13*t)
        x += .36*np.sin(TAU*112*t)*np.exp(-21*t)+.21*noise(t, 1140, 5100)*np.exp(-137*t)
        x = np.tanh(1.7*x)
    elif kind in ('snare', 'tambourin'):
        # A deeper marching drum adds a dry buzz alongside the breakbeat.
        snare = kind == 'snare'
        p = (TAU*192*t if snare else phase) - 2.48*np.exp(-46*t)
        x = (np.sin(p)+.37*np.sin(1.61*p))*np.exp(-(22 if snare else 13)*t)
        x += noise(t, 780, 8490)*np.exp(-21*t)*(.97 if snare else .32)
        x += .27*noise(t, 3210, 13400)*np.exp(-43*t)
        x = np.tanh(x*1.59)
    elif kind == 'clap':
        x = noise(t, 980, 7630)*sum(np.exp(-np.maximum(0, t-start)*freq)*(t>start)
                                    for start,freq in [(0,180), (.011,160), (.023,36)])
    elif kind == 'hat':
        x = (noise(t, 5310, 14300)+.33*noise(t, 3570, 6170))*np.exp(-3.87*t/duration)
    elif kind == 'crash':
        x = (noise(t, 3900, 13560)+.43*noise(t, 1710, 4730))*np.exp(-3.76*t)*adsr(.003)
    else:
        raise ValueError(kind)
    x *= np.minimum(1, t/.00074)*np.minimum(1, (t[-1]-t)/.014)
    return (x/np.std(x[:round(.085*SR)])).astype(np.float32)


def melody(line):
    grid = []
    for symbol in line.split():
        pair = symbol.split(',')
        grid.extend(pair if len(pair)==2 else [symbol, '.' if symbol.isdigit() else '-'])
    assert len(grid) == 16
    for i, key in enumerate(grid):
        if not key.isdigit():
            continue
        j = i+1
        while j<16 and grid[j]=='.':
            j += 1
        yield i, int(key), j-i-.24


def render():
    form = HOOK + SWITCHBACK + BRIDGE + HOOK + SPRINT
    length = round(len(form)*16*TICK*SR)
    assert length == 50*SR
    beat, rhythm, theme = [np.zeros((length, 2), np.float32) for _ in range(3)]
    gate = np.ones((length, 1), np.float32)

    def note(track, kind, i, key, hold, gain, pan=0, take=0):
        at = (bar*16+i)*TICK + rng.uniform(-.0021, .0021)
        add(track, play(kind, key, hold, take), at, gain*rng.uniform(.945, 1.042), pan)

    for bar, (name, line) in enumerate(form):
        section = bar//8
        root, *upper = CHORD[name]
        bend = bar%4==3
        open_road = 16<=bar<20
        sprint = bar>=24
        stop = bar in (15, 23, 38)
        # Lead exchanges direction at the switchbacks, octave doubles for
        # the reprise, then the mandolin answers the melody in tremolo.
        for i, key, hold in melody(line):
            if section in (0, 3):
                note(theme, 'accordion', i, key, hold, .64, -.102)
                note(theme, 'pulse', i+.053, key-12, hold, .38, .19)
            if section==1:
                note(theme, 'pulse', i, key, hold, .65, .12, 1)
                note(theme, 'mandolin', i+.02, key, hold, .45, -.25)
            if section in (2, 4):
                note(theme, 'trumpet', i, key, hold, .57, -.17)
                note(theme, 'accordion', i+.065, key-12 if key>71 else key, hold, .394, .22)
            if sprint:
                note(theme, 'pulse' if section==4 else 'trumpet', i+.07, key, hold, .29, .31)
            if hold>2 and not open_road:
                for k in range(1, round(hold)):
                    note(theme, 'mandolin', i+k, key, .88, .22, -.45, k%2)
        if bend or section>0:
            for j, key in enumerate(upper):
                note(rhythm, 'pad', 0, key, 10.1 if stop else 15.58,
                     .149 if open_road else .107, (j-1)*.68, j%2)
        # Palm-muted guitar upstrokes. A separate octave skipping bass
        # leaves space for the drum accents even at 192 bpm.
        for i in ([2, 6, 10, 14] if not stop else [2, 6]):
            for j, key in enumerate(upper):
                note(rhythm, 'guitar', i+.061*j, key, .96, .29, -.62)
                note(rhythm, 'guitar', i+.085*(2-j), key+12, .91, .158, .65, 1)
        steps = [(0,0), (3,12), (5,0), (6,7), (8,0), (11,7), (12,12), (14,7)]
        if open_road:
            steps = [(0,0), (3,7), (6,12), (8,0), (10,7), (14,12)]
        if sprint and bar%2==0:
            steps = [(0,0), (2,12), (3,0), (5,0), (6,7), (7,12), (8,0), (10,7), (11,0), (13,12), (14,7)]
        for idx,(i,offset) in enumerate(steps):
            if stop and i>=11:
                continue
            end = steps[idx+1][0] if idx+1<len(steps) else 16
            note(rhythm, 'bass', i, root+offset, end-i-.18, .72 if offset==0 else .498)
        # Alternating mandolin and sequencer give the faster sections a
        # continuous stream of sixteenths even where the tune opens out.
        for i in range(11 if stop else 16):
            if i%2==0 and not sprint:
                continue
            key = upper[[0,1,2,1,2,1,0,1][i%8]] + (12 if i%4==1 else 0)
            note(rhythm, 'mandolin', i, key, .84, .235 if i%4==1 else .166, .54, i%2)
            if bar>=20:
                note(rhythm, 'pulse', i, key-12, .68, .122, -.5)
        # Breakbeat, hand claps and a Provençal tambourin. The short
        # breakdown at 20s doubles back to a denser groove by 27.5s.
        kicks = [0,3,7,10] if bar%2 else [0,6,8,11]
        if open_road:
            kicks = [0,3,10,14]
        if sprint:
            kicks = [0,3,6,8,10,14] if bar%2 else [0,2,6,8,11,14]
        for i in kicks:
            if (bend or stop) and i>=12:
                continue
            note(beat, 'kick', i, 0, 3, 1.16 if i%4==0 else .91)
            pos = round((bar*16+i)*TICK*SR)
            t = seconds(.105)
            gate[pos:pos+len(t),0] -= .35*np.sin(np.pi*t/.105)**2
        for i in ([8] if open_road else [4,12]):
            if (stop or bend) and i==12:
                continue
            note(beat, 'snare', i, 0, 2, 1.04, .087, bar%2)
            note(beat, 'clap', i+.058, 0, 2, .37, -.28, bar%3)
        for i in range(0, 12 if stop else 16):
            if i%2 and not (sprint or i in (5, 15)):
                continue
            note(beat, 'hat', i, 0, 2.86 if i%4==2 else .81,
                 [.172,.104,.167,.09][i%4], -.39, i%3)
        if bend or open_road or bar>=20:
            for i in (0,3,6,8,11,14):
                if not bend or i<12:
                    note(beat, 'tambourin', i+.027, root+12, 2, .33, .39)
        if bend or stop:
            for j in range(8):
                if j%2==0 or bar%8==7:
                    note(beat, 'snare', 12+j*.5, 0, 1, .36+.049*j, -.42+j*.095, j%2)
                if j%2==0:
                    note(beat, 'tambourin', 12+j*.5, 51-2*j, 3.8, .71, .31-j*.1)
        if bar%4==0:
            note(beat, 'crash', 0, 0, 10, .264, .41 if bar%8 else -.43)
        if bar in (7,15,23,31,39):
            t = seconds(1.12)
            u = t/1.12
            riser = noise(t, 380, 4910)*u**2 + .76*np.sin(220*TAU*(t+t*t*.77))*u**3
            add(beat, riser*np.minimum(1,(t[-1]-t)/.061), (bar+1)*16*TICK-1.17,
                .214 if bar==23 else .13, -.39)

    # Reflections and the dotted-eighth delay wrap around the loop point.
    lead = room(theme, .84, .203)
    lead += .149*np.roll(theme[:, ::-1], round(3*TICK*SR), axis=0)
    lead += .058*np.roll(theme, round(6*TICK*SR), axis=0)
    mix = room(beat, .53, .151) + gate*(lead+rhythm)
    # Leave space for shouted dialogue on phone speakers. Warm the upper
    # mids with a gentle shelving cut and saturate the drum accents.
    colour = signal.butter(1, 2370, fs=SR, output='sos')
    mix = .78*mix + .22*signal.sosfilt(colour, mix, axis=0)
    mix = .90*np.tanh(.169*mix/np.std(mix))
    # Place the seam just ahead of the downbeat, clear of the kick transient.
    mix = np.roll(mix, round(.011*SR), axis=0)
    fade = np.sin(np.linspace(0, np.pi/2, round(.0038*SR)))[:, None]
    mix[:len(fade)] *= fade
    mix[-len(fade):] *= fade[::-1]
    write('descente', mix, '160k', normalize=0)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True, parents=True)
    render()
