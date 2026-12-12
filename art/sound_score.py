"""Original score. Rebuild with Python 3, numpy, scipy and ffmpeg.

A waltz in D minor turns into a swung chase and finally a march. The
gapless stereo loops are rendered from oscillators and filtered noise.
"""
from functools import lru_cache
from pathlib import Path
import subprocess
import numpy as np
from scipy import signal

OUT = Path(__file__).resolve().parents[1]/'public'/'sounds'
SR = 44100
TAU = np.pi*2
rng = np.random.default_rng(2027)

# Root, upper voices of the chord. MIDI, C4 = 60.
CHORDS = {
    'Dm': (38, 57, 62, 65), 'Gm': (31, 58, 62, 67),
    'A7': (33, 55, 61, 64), 'Bb': (34, 58, 62, 65),
    'F':  (29, 57, 60, 65), 'C':  (36, 55, 60, 64),
    'E7': (28, 56, 59, 62), 'Eb': (39, 58, 63, 67),
}

# Eighth notes. A dot sustains the previous note, dash is a rest.
WALTZ = [
    ('Dm','74 . 69 70 69 65'), ('Dm','62 . - 65 67 69'),
    ('Gm','70 . 74 . 79 .'), ('A7','76 77 76 74 73 69'),
    ('Dm','74 . 69 70 69 65'), ('Bb','65 . - 62 65 70'),
    ('E7','71 . 76 . 74 71'), ('A7','73 . . - 69 73'),
    ('F','72 . 69 . 77 .'), ('C','76 . 72 . 79 .'),
    ('Gm','79 77 76 74 72 70'), ('Dm','69 . . - 65 69'),
    ('Bb','70 . 74 . 77 74'), ('Gm','79 . 77 76 74 70'),
    ('A7','69 73 76 . 73 69'), ('A7','67 . 64 67 69 73'),
]
CHASE = [
    ('Dm','74 - 69 70 69 - 65 67'), ('Dm','69 . - 65 62 - 65 69'),
    ('Gm','70 - 74 - 79 77 76 74'), ('A7','73 . 69 - 67 69 73 76'),
    ('Dm','74 - 69 70 69 - 65 67'), ('Bb','65 . 62 - 65 69 70 74'),
    ('E7','76 - 71 - 68 69 71 74'), ('A7','73 . 69 . - 69 73 76'),
    ('F','77 . . 76 77 - 72 69'), ('C','67 - 72 - 76 . 79 .'),
    ('Gm','79 77 76 74 72 70 69 67'), ('Dm','69 . - 65 62 . 64 65'),
    ('Bb','70 . . 69 70 - 74 77'), ('Gm','79 . 77 - 76 74 70 67'),
    ('A7','69 - 73 76 79 . 76 73'), ('A7','69 . 67 64 61 64 67 69'),
]
MARCH = [
    ('Dm','62 - - 62 69 . 65 .'), ('Eb','63 - 63 - 70 69 67 63'),
    ('Dm','62 - - 62 69 . 74 .'), ('A7','73 . 69 - 67 64 61 -'),
    ('Bb','65 . - 65 70 . 74 .'), ('Gm','74 - 70 67 62 . 67 -'),
    ('E7','68 - 68 71 74 . 76 .'), ('A7','73 . . - 69 73 76 79'),
    ('Dm','77 . 76 74 69 - 74 -'), ('C','76 . 74 72 67 - 72 -'),
    ('Bb','74 - 72 70 65 69 70 74'), ('A7','73 . 69 . 67 . 64 .'),
    ('Gm','67 - - 67 74 . 70 .'), ('Eb','67 - 63 - 70 . 75 .'),
    ('A7','76 . 73 - 69 - 67 64'), ('A7','61 64 67 69 73 - 69 -'),
]

# A second theme for the long waves. The drums and low strings have their own
# phase-locked stem so the game can bring them in midway through a measure.
SECOND = [
    ('Gm','67 . 70 74 79 - 77 74'), ('F','72 69 65 - 69 72 77 .'),
    ('Eb','75 . 74 72 70 67 63 .'), ('Dm','65 - 69 - 74 . . .'),
    ('Gm','70 - 70 69 67 70 74 .'), ('Bb','77 . - 74 70 69 65 .'),
    ('E7','68 . 71 74 76 . 74 71'), ('A7','73 . 69 . 64 - - 69'),
    ('Dm','62 65 69 . 74 . 77 .'), ('Gm','79 . 77 74 70 . 67 .'),
    ('C','72 . 76 . 79 - 76 72'), ('F','77 . . 76 72 . 69 .'),
    ('Bb','70 74 77 74 70 - 65 -'), ('Eb','67 70 75 70 67 - 63 -'),
    ('A7','64 - 67 - 69 73 76 79'), ('A7','76 73 69 . 64 67 69 73'),
]

def band(n, low, high):
    sos = signal.butter(2,[low,high],btype='bandpass',fs=SR,output='sos')
    return signal.sosfilt(sos,rng.normal(size=n))

@lru_cache(maxsize=256)
def sound(instrument, key, ms):
    duration = ms*.001
    t = np.arange(round((duration+.18)*SR))/SR
    pitch = 440 * 2**((key-69)/12)
    phase = TAU*t*pitch
    def gate(attack=.005, release=.033):
        return (1-np.exp(-t/attack))*np.exp(-np.maximum(t-duration,0)/release)
    def harmonics(p, weights):
        return sum(v*np.sin(p*i) for i,v in enumerate(weights,1) if pitch*i<17500)

    if instrument == 'musette':
        # Two free reeds tuned slightly apart, with a damped octave reed.
        p = phase + .34*np.sin(TAU*5.8*t)*np.minimum(3*t,1) + .36*np.exp(-56*t)
        out = .53*harmonics(p,[1,.45,.28,.18,.13,.09,.06,.04,.05,.03])
        out += .48*harmonics(p*1.0055,[1,.45,.22,.11,.08,.05])
        out += .10*np.sin(phase*.5) + .028*band(len(t),900,6000)
        return out*gate(.011,.026)*(.83+.17*np.exp(-6*t))
    if instrument == 'bass':
        p = phase - .24*np.exp(-40*t)
        string = harmonics(p,[.93,.52,.36,.19,.09,.06])
        return (string + .18*band(len(t),600,2100)*np.exp(-80*t))*gate(.003,.045)*np.exp(-2.2*t)
    if instrument in ('strum','pizz'):
        attack = np.exp(-t*33)
        bright = harmonics(phase,[0,0,.37,.31,.25,.23,.17,.13,.16,.13,.09])
        out = np.sin(phase)+.45*np.sin(2*phase)+bright*np.exp(-13*t)
        out += attack*.52*band(len(t),1400,6000)
        return out*gate(.0015,.028)*np.exp(-t*(10 if instrument=='strum' else 6))
    if instrument == 'brass':
        p = phase + .64*np.exp(-t*41) + .1*np.sin(32*t)
        dark = harmonics(p,[.9,.55,.31,.22])
        bright = harmonics(p,[.18,.19,.26,.27,.25,.19,.12,.08,.04])
        return (dark+bright*np.exp(-6*t))*gate(.022,.048)
    if instrument == 'strings':
        out = 0
        for detune in [-.008,-.003,.002,.006,.009]:
            p = rng.random()*TAU+phase*(1+detune)+.19*np.sin(TAU*t*rng.uniform(4.5,6.1))
            out += harmonics(p,[1,.54,.35,.28,.21,.17,.14,.12,.09,.07])
        return out*.32*gate(.07,.06)
    if instrument == 'glass':
        return gate(.002,.054)*sum(v*np.sin(phase*h)*np.exp(-d*t) for h,v,d in
                                [(1,.88,2.4),(2,.4,5),(2.72,.24,10),(4.18,.16,18)])
    if instrument == 'low':
        p = phase + 1.6*np.exp(-19*t)
        return gate(.004,.045)*np.exp(-2.2*t)*(
            np.tanh(1.8*harmonics(p,[1,.32,.27,.15,.1])) + .26*np.sin(p*.5))
    if instrument == 'tom':
        p = TAU*pitch*t - 4.7*np.exp(-37*t)
        body = np.sin(p)+.41*np.sin(1.619*p-.61)+.26*np.sin(2.08*p)
        return body*np.exp(-8*t)+band(len(t),220,5800)*np.exp(-72*t)*.35
    if instrument == 'kick':
        return (np.sin(TAU*54*t-2.8*np.exp(-50*t))+.13*band(len(t),600,4200)*np.exp(-85*t))*np.exp(-10*t)
    if instrument == 'snare':
        skin = np.sin(TAU*182*t-1.6*np.exp(-44*t))
        return .68*skin*np.exp(-26*t) + .94*band(len(t),900,9500)*np.exp(-16*t)
    if instrument == 'hat':
        return band(len(t),5600,13800)*np.exp(-4.3*t/duration)
    if instrument == 'cymbal':
        return band(len(t),4400,13600)*gate(.009,.028)*np.exp(-3.2*t)
    raise ValueError(instrument)

def render(name, bars, bpm, swing=0):
    chase, march = name.startswith('ride'), name in ('defense','tension')
    width = 8 if chase or march else 6
    step = 30/bpm
    mix = np.zeros((round(len(bars)*width*step*SR),2))
    def add(inst, pos, key, length, volume, pan=0, delay=0):
        samples = sound(inst,key,round(1000*length*step))
        at = (pos+swing*(pos%2))*step + delay + rng.uniform(-.003,.003)
        start = round((bar*width*step+at)*SR) % len(mix)
        gain = volume*rng.uniform(.91,1.05)*np.sqrt([1-pan,1+pan])
        chunk = samples[:,None]*gain
        split = min(len(chunk),len(mix)-start)
        mix[start:start+split] += chunk[:split]
        mix[:len(chunk)-split] += chunk[split:]

    for bar, (chord,line) in enumerate(bars):
        root, *notes = CHORDS[chord]
        steps = line.split()
        assert len(steps)==width
        if name == 'tension':
            for k in range(16):
                n = (root+12,notes[0],root+24,notes[1],root+12,notes[2],notes[1],notes[0])[k%8]
                add('pizz',k*.5,n,.435,.39 if k%3==0 else .22,.53 if k%2 else -.54)
                if k%4==0: add('strings',k*.5,n-12,1.34,.26,.29)
            for k in (0,3,4,6.5):
                add('low',k,root,1.54 if k in (0,4) else .74,.81 if k==0 else .53)
            for k in ([0,1.5,3,4,5,6,6.5,7,7.5] if bar%4==3 else [0,1.5,3,4,6]):
                add('tom',k,root+(0 if k in (0,4) else 7),2.6,.89 if k in (0,4) else .51,.17*(-1)**int(k))
            if bar%4==3:
                for k in range(8):
                    add('snare',6+k*.25,0,.41,.13+.04*k,-.46+k*.1)
            if bar%4==0: add('cymbal',0,0,6,.29,.26)
            continue
        for k, token in enumerate(steps):
            if token in ('.','-'): continue
            n = int(token)
            j = k+1
            while j<width and steps[j]=='.': j+=1
            length = j-k-.21
            if march:
                add('brass',k,n,length,.39,-.06)
                add('musette',k,n+12 if n<70 else n,length,.19,.18)
            else:
                if name=='ride-rain' and bar%4!=3:
                    add('brass',k,n-12,length,.49,-.23)
                    add('strings',k,n,length,.27,.39)
                elif name=='ride-snow':
                    add('glass',k,n+12,length+.93,.32,-.14)
                    add('musette',k,n,length,.28,.18)
                    if k%2==0: add('brass',k,n-12,length,.39,-.18)
                else:
                    add('musette',k,n,length,.42,-.09)
                    if bar%4 in (0,2): add('glass',k,n+12,length+.83,.116,.53)
                if bar%4==2 or bar in [8,9]:
                    add('pizz',k,n-12,length,.34,.38)
        if march and bar>=16:
            for j in (0,1,3,4,6,7): add('glass',j,notes[j%3]+12,1.13,.14,-.38)
        if name=='ride-rain':
            for k in (0,3,4,6.5):
                add('tom',k,root,1.87,.6 if k in (0,4) else .36,.18)
            for j in range(8): add('pizz',j,notes[j%3],.65,.23,.39)
        if bar%4==3 or march or 8<=bar<=10 or name=='ride-snow':
            for j,n in enumerate(notes):
                add('strings',0,n,width-.32,.097 if march else .066,(j-1)*.52)
        # La pompe with short, deliberately uneven guitar upstrokes.
        for k in ([1,3,5,7] if chase else [2,4,6] if march else [2,4]):
            for j,n in enumerate(notes):
                add('strum',k,n,.6,.23,-.52,j*.008)
                add('strum',k,n+12,.56,.14,.58,.013+j*.006)
        if march:
            for k in range(8):
                n = (root+12,notes[0],root+24,notes[1])[k%4]
                add('pizz',k,n,.73,.32 if k%2==0 else .22,.25)
            for k in (0,3,4,6):
                add('bass',k,root if k!=6 else root+7,.92 if k%2 else 1.65,.69)
        elif chase:
            for k,n in enumerate([root,root+7,root+12,notes[0]-12]):
                add('bass',2*k,n,1.65,.62)
        else:
            add('bass',0,root,2.1,.61)
            add('bass',4,root+7,1.48,.43)
            for k in (2,4): add('pizz',k,notes[1],.86,.31,.23)
        if march or chase:
            for k in ([0,3,4,5.5] if march else [0,4,7] if bar%2 else [0,4]):
                add('kick',k,0,2,.8 if k%2==0 else .5)
            for k in (2,6): add('snare',k,0,1.7,.58 if march else .45,.08)
            if march or bar%4==3:
                for k in (5,5.5,7,7.5):
                    add('snare',k,0,1,.28 if bar%4==3 else .145,.16)
            if bar%4==0: add('cymbal',0,0,6,.22,.28)
        for k in range(width):
            vol = .14 if not k%2 else .21
            add('hat',k,0,.55 if k%2==0 else 1.24,vol if chase or march else vol*.63,-.31)
    # Room reflections wrap around at the loop point.
    dry = mix.copy()
    for seconds,gain in [(.022,.12),(.043,.085),(.078,.07),(.108,.065),(.164,.045),(.228,.03)]:
        mix += np.roll(dry[:,::-1],round(SR*seconds),axis=0)*gain
    # A diffused tail, wrapped so notes ring naturally at each repeat.
    for ch in range(2):
        t = np.arange(round(.74*SR))/SR
        ir = band(len(t),230,6900)*np.exp(-6.3*t)*(1-np.exp(-43*t))
        ir = .124*ir/np.linalg.norm(ir)
        tail = signal.fftconvolve(dry[:,ch],ir)
        mix[:,ch] += tail[:len(mix)]
        mix[:len(tail)-len(mix),ch] += tail[len(mix):]
    mix = .89*np.tanh(mix*(.175/np.std(mix)))
    filename = OUT/(name+'.mp3')
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),
                    '-ac','2','-i','-', '-b:a','128k', str(filename)],
                   input=mix.astype('<f4').tobytes(),check=True)
    print(filename, len(mix)/SR, 'seconds')

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True,parents=True)
    render('ride',CHASE,154,.09)
    render('ride-rain',SECOND[8:]+CHASE[:8],150,.021)
    render('ride-snow',CHASE[8:]+SECOND[8:],168,.047)
    render('defense',MARCH+SECOND,144)
    render('tension',MARCH+SECOND,144)
    render('menu',WALTZ,132,.025)
