"""Bal des seniors. Rebuild with python3 art/sound_bal.py, numpy, scipy, ffmpeg.

The dance chart starts on beat zero for all three tracks. Only the band
plays around the beat. The four-on-the-floor drum follows the exact clock.
"""
from functools import lru_cache
import subprocess
import numpy as np
from scipy import signal

from sound_scenery import add, noise, room, seconds, SR, TAU, OUT
from sound_descente import TICK, play, melody

# Root and four upper voices, low to high. MIDI C4 = 60.
CHORD = {
    'Dm': (38, 53, 57, 60, 62), 'A7': (33, 55, 57, 61, 64),
    'Gm': (31, 53, 55, 58, 62), 'C7': (36, 52, 55, 58, 62),
    'F':  (29, 53, 57, 60, 64), 'Bb': (34, 53, 57, 58, 62),
    'Am': (33, 55, 57, 60, 64), 'E7': (40, 52, 56, 59, 62),
    'D7': (38, 54, 57, 60, 62), 'G':  (31, 55, 59, 62, 66),
    'C':  (36, 55, 59, 60, 64), 'Em': (40, 52, 55, 59, 62),
    'Eb': (39, 55, 58, 62, 63), 'F7': (29, 53, 57, 60, 63),
    'Cm': (36, 55, 58, 60, 63),
}

# The line is written in eighth notes. Commas divide pairs of sixteenths,
# a dot sustains through a step and a dash leaves it empty.
SONGS = [
    ('Le slow des impôts',108,[
        ('Dm','69 . 65 67 69 - 74 72'), ('Gm','70 . 67 69 70 - 74 77'),
        ('A7','76 74 73 . 69 . 67 64'), ('Dm','65 . 62 . - 65 67 69'),
        ('Dm','69 . 65 67 69 - 74 72'), ('Gm','70 . 67 69 70 74 79 .'),
        ('A7','76 . 73 69 67 64 61 64'), ('Dm','62 . . - 65 69 72 74'),
        ('Gm','70 74 79 . 77 74 70 67'), ('C7','72 . 70 67 64 . 67 70'),
        ('F', '69 72 77 . 76 72 69 65'), ('A7','67 . 69 73 76 . 73 69'),
        ('Dm','69 . 65 67 69 - 74 72'), ('Bb','70 . 65 69 70 74 77 .'),
        ('A7','76 74 73 69 67 64 61 64'), ('Dm','62 . 69,70 69 74 . - -')
    ]),
    ('Disco Biscottes',120,[
        ('Am','- 69 72 76 . 74 72 69'), ('D7','- 69 74 78 . 76 74 72'),
        ('G', '71 - 67 71 74 71 67 66'), ('C', '64 . 67 72 76 . - 72'),
        ('Am','- 69 72 76 . 74 72 69'), ('D7','- 69 74 78 . 76 74 72'),
        ('F', '77 76 72 69 65 . 67 69'), ('E7','68 - 71 - 76 . 74 71'),
        ('Am','81 . . 79 76 . 72 69'), ('Em','67 . 71 74 76 . . -'),
        ('F', '77 . . 76 72 . 69 65'), ('E7','64 68 71 . 76,77 76 74 71'),
        ('Am','- 69 72 76 . 74 72 69'), ('D7','- 69 74 78 . 76 74 72'),
        ('E7','71 68 64 68 71 74 76 80'), ('Am','81 . - 76 72 69 - -')
    ]),
    ('Panique au thé dansant',132,[
        ('Gm','79 - 74,75 74 70 67 70 74'), ('Eb','79 - 75 74 70 . 67 70'),
        ('F7','69 72 77 . 75 72 69 65'), ('D7','66 . 69 72 74 - 76 78'),
        ('Gm','79 - 74,75 74 70 67 70 74'), ('Eb','79 - 75 74 70 . 75 79'),
        ('Cm','84 82 79 75 72 75 79 .'), ('D7','81 . 78 74 72,74 72 69 66'),
        ('Bb','70 74 77 82 . 81 79 77'), ('F7','75 72 69 65 . 69 72 75'),
        ('Cm','72 75 79 84 . 82 79 75'), ('D7','74 72 69 66 62 - 66 69'),
        ('Gm','79 - 74,75 74 70 67 70 74'), ('Eb','79 - 75 74 70 75 79 82'),
        ('D7','81 78 74 72 69 72 74 78'), ('Gm','79 . 74 70 67 . - -')
    ]),
]


@lru_cache(maxsize=256)
def timbre(kind, key, ms):
    duration=ms/1000
    t=seconds(duration+.28)
    hz=440*2**((key-69)/12)
    p=TAU*hz*t
    def env(a,r):
        return (1-np.exp(-t/a))*np.exp(-np.maximum(t-duration,0)/r)
    if kind=='piano':
        # Tine piano: striking the bar excites a brief metallic FM transient.
        tap=2.3*np.sin(3.008*p)*np.exp(-21*t)
        x=np.sin(p+tap)+.21*np.sin(p*1.004)+.27*np.cos(p*2.015)*np.exp(-5*t)
        x*=env(.0017,.052)*np.exp(-1.83*t)
    elif kind=='wah':
        centre=450+2110*np.exp(-18*t)
        x=0
        for k in range(1,14):
            emphasis=np.exp(-((k*hz-centre)/430)**2)
            x+=np.sin(k*p)*(.39+2.6*emphasis)*np.sin(.73*k)/k**.83
        x=np.tanh(.94*x)*env(.001,.012)*np.exp(-8*t)
        x+=noise(t,1780,6110)*.086*np.exp(-148*t)
    elif kind=='violin':
        x=0
        for j in range(4):
            q=p*(1+(j-1.5)*.0037)+.24*np.sin(TAU*(4.88+j*.29)*t)+j*1.83
            x+=sum(np.sin(k*q)/k for k in range(1,12))
        x*=env(.038,.054)
    elif kind=='floor':
        # Strong, pitch-diving fundamental, plus a short audible mallet at
        # 2–5 kHz for players following the beat on small phone speakers.
        phase=TAU*56*t-5.67*np.exp(-55*t)
        x=np.sin(phase)*np.exp(-11.5*t)+.37*np.sin(2*phase)*np.exp(-15*t)
        x+=.49*noise(t,1740,5690)*np.exp(-229*t)
        x=np.tanh(1.7*x)*np.exp(-2.2*t)
    elif kind=='cowbell':
        x=(np.sin(p)+.68*np.sin(p*1.486)+.33*np.sin(p*2.71))*np.exp(-18*t)
        x+=.23*noise(t,750,4111)*np.exp(-88*t)
    elif kind=='shaker':
        x=noise(t,5600,12600)*np.exp(-54*t)*(1-np.exp(-325*t))
    else:
        raise ValueError(kind)
    x*=np.minimum(1,t/.0007)*np.minimum(1,(t[-1]-t)/.014)
    return (x/np.std(x[:round(.087*SR)])).astype(np.float32)


def render(index,title,bpm,bars):
    assert len(bars)==16
    tick=60/bpm/4
    n=round(SR*tick*16*len(bars))
    rng=np.random.default_rng(108+index)
    kick,kit,back,lead=[np.zeros((n,2),np.float32) for _ in range(4)]
    for beat in range(64):
        add(kick,timbre('floor',0,235),beat*60/bpm,1.56 if beat%4==0 else 1.38)
    def note(track,kind,step,key,hold,level,pan=0):
        at=(bar*16+step)*tick
        if at>0:
            at+=rng.uniform(-.0021,.0021)
            if index==0 and int(step)%2:at+=.009
        if kind in ('piano','wah','violin','cowbell','shaker'):
            x=timbre(kind,key,round(hold*tick*1000))
        else:
            x=play(kind,key,round(hold*tick/TICK,4),int(step)%2)
        add(track,x,at,level*rng.uniform(.947,1.04),pan)

    for bar,(chord,phrase) in enumerate(bars):
        root,*keys=CHORD[chord]
        bridge=8<=bar<12
        chorus=bar>=12
        # Accordion and plucked strings, wah and analogue lead, then horns.
        for i,k,length in melody(phrase):
            if index==0:
                note(lead,'accordion',i,k,length,.75,-.08)
                note(lead,'mandolin',i+.07,k,length,.36,.33)
                if i%4==0 or bridge:
                    note(lead,'trumpet',i+.056,k-12,length,.34,-.25)
            elif index==1:
                note(lead,'pulse',i,k,length,.592,.12)
                note(lead,'accordion',i+.064,k-12 if k>73 else k,length,.426,-.21)
                note(lead,'piano',i,k,length,.31,.29)
            else:
                note(lead,'trumpet',i,k,length,.566,-.13)
                note(lead,'accordion',i+.054,k,length,.49,.18)
                if i%4==0:note(lead,'pulse',i,k-12,length,.38,.07)
            if chorus and i%2==0:
                note(lead,'violin',i,k,length,.26,-.32)
        # Raked guitar on the upbeats. The piano anticipates the third beat.
        for i in [2,6,10,14]:
            for j,k in enumerate(keys):
                note(back,'guitar' if index==0 else 'wah',i+j*.044,k,
                     1.13,.205 if index==1 else .166,-.53)
        for i in ([0,7,12] if index==1 else [0,7]):
            for j,k in enumerate(keys):
                note(back,'piano',i+j*.031,k,2.1 if i else 3.2,
                     .198 if index==1 else .153,.46)
        if index==0 or bridge or chorus:
            for j,k in enumerate(keys[1:]):
                note(back,'violin',0,k,14.85,.108 if not bridge else .169,(j-1)*.65)
        # Octave bass in the faster dances, a rumba syncopation for the slow.
        pattern=[
            [(0,0),(3,7),(6,12),(8,0),(11,12),(14,7)],
            [(0,0),(2,12),(3,0),(6,12),(7,7),(8,0),(10,12),(12,7),(14,12),(15,0)],
            [(0,0),(2,12),(4,0),(6,12),(7,0),(8,0),(10,12),(12,0),(14,12)]
        ][index]
        for j,(i,offset) in enumerate(pattern):
            stop=pattern[j+1][0] if j+1<len(pattern) else 16
            note(back,'bass',i,root+offset,stop-i-.21,.78 if offset==0 else .525)
        if index==2 or 4<=bar<8:
            for i in range(1,16,2):
                note(back,'mandolin' if index==0 else 'pulse',i,keys[(i//2)%4],
                     .76,.183,.47)
        for i in (4,12):
            note(kit,'snare',i,0,2.16,.85,.05)
            note(kit,'clap',i+.069,0,2.1,.64,-.15)
            if index>0:note(kit,'clap',i-.064,0,2,.22,.59)
        for i in range(0,16,2):
            note(kit,'hat',i,0,1.84 if i%4 else .61,.222 if i%4 else .103,-.42)
            note(kit,'shaker',i+1,0,1,.122 if i%4 else .087,.35)
        if index==0:
            for i in (0,3,6,10,12):
                note(kit,'tambourin',i,root+15,2,.367,.24)
        if index==1 or bridge:
            for i in (2,7,10,13):
                note(kit,'cowbell',i,74 if i%2 else 69,1.49,.157,.41)
        if bar%4==0:
            note(kit,'crash',0,0,9,.25,.36)
        if bar%4==3:
            for i in range(4):
                note(kit,'tambourin',12+i,51-3*i,2,.45+.107*i,.49-.31*i)
            if bar in (7,11,15):
                for i in range(6):
                    note(kit,'snare',13+i*.5,0,.81,.21+.056*i,-.37+.133*i)

    # Reverb, pumping and delay all follow a periodic clock. A short
    # zero-crossing taper lives inside the file, with no silent pre-roll.
    t=np.arange(n)*64/n
    pump=1-.374*np.exp(-7.8*(t%1))
    space=room(lead,.735,.185)
    space+=.096*np.roll(lead[:,::-1],round(SR*tick*3),axis=0)
    mix=kick+room(kit,.534,.142)+pump[:,None]*(space+back)
    mix=.796*mix+.204*signal.sosfilt(signal.butter(1,2740,fs=SR,output='sos'),mix,axis=0)
    mix=.9*np.tanh(.17*mix/np.std(mix))
    ramp=np.sin(np.linspace(0,np.pi/2,round(SR*.003)))[:,None]
    mix[:len(ramp)//4]*=ramp[::4]
    mix[-len(ramp):]*=ramp[::-1]
    path=OUT/f'bal-{index}.mp3'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),
                    '-ac','2','-i','-','-metadata','album=Retraites Géantes',
                    '-metadata',f'title={title}','-metadata',f'TBPM={bpm}',
                    '-b:a','112k',str(path)],input=mix.astype('<f4').tobytes(),check=True)
    print(path.name,title,bpm,'bpm',n/SR,'seconds',flush=True)


if __name__=='__main__':
    OUT.mkdir(exist_ok=True,parents=True)
    for index,song in enumerate(SONGS):
        render(index,*song)
