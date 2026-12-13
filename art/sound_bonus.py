"""Four original side-game loops. Run python3 art/sound_bonus.py.

Each piece has its own metre, orchestration and clock. No recorded samples
are required. The synth modules use numpy, scipy and ffmpeg.
"""
from functools import lru_cache
import subprocess

import numpy as np
from scipy import signal

from sound_scenery import add, noise, room, seconds, SR, TAU, OUT
from sound_descente import TICK, play
from sound_bal import CHORD, timbre

RNG = np.random.default_rng(430)
KEYS = {
    **CHORD,
    'F6':  (29, 53, 57, 60, 62), 'Bb6': (34, 53, 55, 58, 62),
    'G7':  (31, 53, 55, 59, 62), 'Eø':  (40, 55, 58, 62, 64),
    'B°':  (35, 53, 56, 59, 62), 'B7':  (35, 54, 57, 59, 63),
    'Em6': (40, 55, 59, 61, 64), 'EmM': (40, 55, 59, 63, 64),
    'D':   (38, 54, 57, 62, 66), 'G6':  (31, 55, 59, 62, 64),
    'Bm':  (35, 54, 57, 59, 62), 'A':   (33, 52, 57, 61, 64)
}

# Melody in eighths. A comma pairs semiquavers, a dot holds, a dash rests.
LOTO = [
    ('Dm', '74 . - 69 70 69'), ('Eø', '67 . 64 - - -'),
    ('Bb', '65 . - 62 70 69'), ('A7', '67 64 61 . - -'),
    ('Dm', '62 . 65 69 74 -'), ('C7', '72 . 70 67 64 -'),
    ('F',  '65 69 72 . 76 77'), ('B°', '80 . 77 74 - -'),
    ('Gm', '79 . - 74 75 74'), ('Dm', '77 . 74 69 - -'),
    ('Eb', '70 67 63 . 67 70'), ('A7', '69 . 67 64 61 -')
]
BUFFET = [
    ('F6', '69 72 - 74 . 72 69 65'), ('Bb6','67 70 - 74 . 70 67 65'),
    ('C7', '64 67 72 - 70 67 64 62'), ('F6','65 . - 60 65,67 69 - 72'),
    ('F6', '69 72 - 74 . 72 69 65'), ('Bb6','67 70 - 74 . 77 74 70'),
    ('Gm', '79 . 77 74 70 - 67 69'), ('C7','70 67 64 - - 67 70 72'),
    ('Dm', '74 - 69 65 62 . 65 69'), ('A7','73 - 69 67 64 61 64 67'),
    ('Bb6','70 74 77 74 70 - 77 79'), ('C7','76 72 70 67 64 - - 72'),
    ('F6', '69 72 - 74 . 72 69 65'), ('Bb6','67 70 - 74 . 77 74 70'),
    ('C7', '76 79 82 - 79 76 72 70'), ('F6','69 . 65 . - 60 62 64')
]
VALISES = [
    ('Em', '64 . - 67 71 - 70'), ('EmM','71 67 63 . - - -'),
    ('Em', '76 . - 74 71 - 67'), ('Em6','66 . 61 . - - -'),
    ('C',  '64 . - 67 71 - 72'), ('Am', '69 67 64 . 60 - 64'),
    ('B7', '63 . - 66 69 - 71'), ('B7', '72 71 69 66 63 - -'),
    ('Em', '79 - 78 76 . 71 70'), ('Bm', '71 . - - 66 69 71'),
    ('C',  '72 . 71 67 64 67 -'), ('B7', '66 . 63 - - - -'),
    ('Am', '69 . - 72 76 - 79'), ('C',  '76 72 71 - 67 64 -'),
    ('B7', '63 . - 66 69 - 72'), ('B7', '71 69 66 . 63 - 59')
]
TER = [
    ('G6', '67 . 71 74 76 . 74 -'), ('D', '69 . 74 78 76 . 74 -'),
    ('Em', '71 . 76 79 78 76 74 71'), ('C','72 . 67 . 64 . 67 69'),
    ('G6', '71 74 79 . 78 76 74 .'), ('D','69 74 78 . 76 74 69 .'),
    ('C',  '67 . 64 67 72 76 79 76'), ('B7','75 . 71 . - 66 69 71'),
    ('Em', '76 . 71 67 64 . - 71'), ('Bm','74 . 71 66 62 . - 66'),
    ('C',  '67 72 76 79 81 . 79 76'), ('Am','72 . 69 . 64 67 69 72'),
    ('G6', '71 . 67 71 74 76 79 .'), ('A7','81 . 79 76 73 . 69 .'),
    ('D',  '74 78 81 . 83 81 78 74'), ('D7','72 69 66 62 - 66 69 72'),
    ('G6', '71 74 79 . 78 76 74 71'), ('Em','76 79 83 . 81 79 76 71'),
    ('C',  '72 . 76 79 84 83 81 79'), ('D7','78 74 72 69 66 - 62 66')
]


@lru_cache(maxsize=256)
def solo(kind, key, ms):
    duration = ms/1000
    t = seconds(duration+.38)
    p = 440*2**((key-69)/12)*TAU*t
    def shape(attack, decay):
        return (1-np.exp(-t/attack))*np.exp(-np.maximum(t-duration, 0)/decay)

    if kind == 'box':
        # The inharmonic metal teeth and a felt damper on a music box.
        x = sum(vol*np.sin(p*ratio)*np.exp(-loss*t) for ratio,vol,loss in (
            (1,1,2.7), (1.004,.37,4.2), (2.014,.29,5.1), (2.77,.25,8.2), (4.11,.13,11)))
        x += .23*noise(t,1230,5800)*np.exp(-120*t)
        x *= shape(.001,.067)
    elif kind == 'glass':
        h = p+.21*np.sin(32*t)
        x = np.sin(h)+.39*np.sin(h*1.005)+.12*np.sin(h*2.013)
        x *= shape(.103,.087)
    elif kind == 'pluck':
        h = p-.26*np.exp(-30*t)
        x = (np.sin(h)+.68*np.sin(2*h)+.27*np.sin(3*h)+.13*np.sin(5*h))
        x += .21*noise(t,620,1940)*np.exp(-60*t)
        x *= shape(.002,.026)*np.exp(-5*t)
    elif kind == 'twang':
        # A low, tremolo electric guitar through a spring-like short echo.
        h = p-.31*np.exp(-41*t)+.18*np.sin(29*t)
        x = sum(np.sin(h*j)*np.sin(.71*j)*np.exp(-(.9+.13*j*j)*t)/j**.67 for j in range(1,14))
        x = np.tanh(2.2*x+.23*noise(t,1110,6300)*np.exp(-133*t))
        x *= shape(.0014,.037)*(.82+.18*np.sin(38*t))
        for delay,vol in ((.032,.22),(.053,-.16),(.071,.12)):
            n = round(SR*delay)
            x[n:] += vol*x[:-n]
    elif kind == 'flute':
        h = p-.18*np.exp(-58*t)+.32*np.sin(TAU*5.26*t)*np.minimum(4*t,1)
        x = np.sin(h)+.24*np.sin(2*h)+.11*np.sin(3*h)+.057*noise(t,1560,8110)
        x *= shape(.023,.037)
    elif kind == 'whistle':
        h = p+8.23*np.exp(-19*t)+.31*np.sin(23*t)
        x = np.sin(h)+.33*np.sin(h*2)+.18*np.sin(h*3)+.133*noise(t,640,4200)
        x *= shape(.042,.068)
    elif kind == 'pan':
        x = sum(np.sin(p*k)*np.exp(-l*t)*a for k,l,a in (
            (1,12,1), (1.631,18,.64), (2.6,24,.32), (3.844,32,.43)))
        x += noise(t,880,7510)*.39*np.exp(-82*t)
    elif kind == 'tick':
        x = (np.sin(p)+.37*np.sin(2.025*p)+noise(t,650,2900)) * np.exp(-142*t)
    elif kind == 'rail':
        h = p-1.6*np.exp(-44*t)
        x = (.86*np.sin(h)+np.sin(2.13*h)+.5*np.sin(4.21*h))*np.exp(-36*t)
        x += noise(t,450,5350)*np.exp(-83*t)+.5*noise(t,50,154)*np.exp(-19*t)
    else:
        raise ValueError(kind)
    x *= np.minimum(1,t/.0008)*np.minimum(1,(t[-1]-t)/.029)
    return (x/np.std(x[:round(.109*SR)])).astype(np.float32)


def melody(line, width):
    grid=[]
    for token in line.split():
        if ',' in token:
            grid.extend(token.split(','))
        else:
            grid.extend([token,'.' if token.isdigit() else token])
    assert len(grid) == width
    for i,token in enumerate(grid):
        if not token.isdigit():continue
        j=i+1
        while j<len(grid) and grid[j]=='.':j+=1
        yield i, int(token), j-i-.24


def loto(note, bar, root, chord, tune):
    # The lottery drum and its escapement rock in a slow waltz.
    for i,n,d in tune:
        note('box',i,n,d+.7,.43,-.13)
        if bar in (4,5,6,7,10):
            note('accordion',i+.031,n-12,d,.19,.25)
        if d>2:
            note('glass',i+.2,n,d,.20,.31)
    note('pluck',0,root,3.8,.72)
    note('pluck',6,root+7,2.34,.34)
    for k in (4,8):
        for j,n in enumerate(chord[:3]):
            note('guitar',k+.052*j,n,1.52,.118,(j-1)*.52)
    for j,k in enumerate((0,2,4,6,8,10)):
        note('tick',k,92 if j%2 else 88,.38,.034 if j%2 else .067,(-1)**j*.51)
    for j,n in enumerate(chord):
        note('pad',0,n-12 if n>60 else n,11.44,.079,(j-1.5)*.51)
    if bar%4==3:
        for j in range(5):
            note('pan',8+.64*j,64-4*j,.44,.066+j*.011,.6-j*.31)


def buffet(note, bar, root, chord, tune):
    # Shipboard salsa, pan lids and a clattering two-bar clave.
    for i,n,d in tune:
        note('accordion',i,n,d,.544,-.17)
        if bar%4 in (0,2) or bar>11:
            note('trumpet',i+.076,n-12 if n>=74 else n,d,.47,.21)
        else:
            note('flute',i+.05,n+12,d,.219,.31)
    for i,k in ((0,0),(3,12),(6,7),(10,12),(12,0),(14,7)):
        note('pluck',i,root+k,2.38,.83 if k==0 else .60)
    for i in (0,3,6,8,11,14):
        for j in range(2):
            note('piano',i+j*.074,chord[(j*2+i%2)%4],1.9,.26,.38)
    for i in (2,6,10,14):
        for j,n in enumerate(chord[1:]):
            note('guitar',i+j*.058,n,1.3,.22,-.48)
    for i in ((4,6,12) if bar%2 else (0,3,6,10,12)):
        note('pan',i,77 if i%4==0 else 81,1.67,.228,-.21)
    for i in (0,6,12):
        note('kick',i,0,2.13,.77)
    for i in (4,11,14):
        note('tambourin',i,55 if i==4 else 49,1.69,.55,.3)
    for i in range(16):
        note('shaker',i,0,.8,.091 if i%2 else .14,.58)
    if bar%4==3:
        for i in range(5):
            note('pan',12+i*.74,66-3*i,1.27,.41,-.53+i*.23)
        note('crash',15.84,0,6,.201,.48)


def valises(note, bar, root, chord, tune):
    # Seven eighths grouped 2 + 2 + 3. The scanner chirp answers the guitar.
    for i,n,d in tune:
        if bar<8 or bar>11:
            note('twang',i,n-12,d,.588,-.14)
            if i%4==0:
                note('flute',i+.067,n,d,.276,.24)
        else:
            note('flute',i,n,d,.539,.19)
            note('piano',i,n-12,d,.338,-.21)
    for i,n in ((0,0),(3,7),(4,12),(6,7),(8,0),(11,12),(12,7)):
        note('bass',i,root+n,1.46 if n else 2.45,.49 if n else .716)
    for j,n in enumerate(chord):
        note('violin',0,n,12.95,.091,(j-1.5)*.38)
        if bar%4==3 or bar>11:
            note('trumpet',8+.056*j,n,1.67,.21,(j-1.5)*.4)
    for i in (2,6,10):
        note('wah',i,chord[i//4],1.37,.261,.47)
    for i in range(0,14,2):
        note('hat',i,0,1.13,.14 if i%4 else .18,-.34)
    for i in (0,8):
        note('kick',i,0,2.13,.83)
    for i in (4,12):
        note('rail',i,70,.83,.44,.11)
    if bar%4==3:
        for j,n in enumerate([83,86,83]):
            note('box',10+j*1.26,n,.74,.195,.61-j*.29)


def terminal(note, bar, root, chord, tune):
    # Two short horn calls out of the station. The wheels on the rail
    # joints take the place of a regular hi-hat and acquire speed at bar 9.
    if bar in (0,8,16):
        for i in (0,3.6):
            note('whistle',i,root+24,2.6 if i==0 else 4.2,.183,-.47)
            note('whistle',i,root+31,2.6 if i==0 else 4.2,.129,.45)
    for i,n,d in tune:
        note('violin' if 8<=bar<12 else 'flute',i,n,d,.464,.14)
        note('piano',i,n-12,d,.354,-.27)
        if bar>=12:
            note('trumpet',i+.08,n-12,d,.303,-.08)
    for i,n in ((0,0),(5,7),(8,0),(10,12),(14,7)):
        note('bass',i,root+n,2.94 if n==0 else 1.65,.636 if n==0 else .431)
    for j,n in enumerate(chord):
        note('pad',0,n,15.2,.098,(j-1.5)*.49)
    for i in range(16):
        if i%2 or bar>=8:
            note('mandolin',i,chord[(i+i//4)%4],1.56,.237 if i%2 else .151,.44*(-1)**i)
    for k in range(0,16,4):
        note('rail',k,51,2,.491,-.25)
        note('rail',k+1.23,57,1.4,.336,.36)
        if bar>=8:
            note('rail',k+2.67,63,1.2,.217,-.37)
    for i in (0,6,8,11):
        note('kick',i,0,2,.626 if i%4==0 else .45)
    for i in (4,12):
        note('snare',i,0,2,.431 if bar<8 else .604,.19)
    if bar%4==3:
        for j in range(4):note('tambourin',12+j,54-3*j,2.4,.39+j*.048,-.32+.18*j)
        note('crash',15.96,0,6,.18,.39)


def render(arrange, title, bars, bpm, width, gain, hall):
    tick=60/bpm/4
    length=round(SR*tick*width*len(bars))
    kit,band=[np.zeros((length,2),np.float32) for _ in range(2)]
    def note(kind, step, key, duration, level, pan=0):
        at=(bar*width+step)*tick+RNG.uniform(-.0021,.0021)
        ms=round(1000*tick*duration)
        if kind in ('piano','violin','shaker','wah'):
            sample=timbre(kind,key,ms)
        elif kind in ('box','glass','pluck','twang','flute','whistle','pan','tick','rail'):
            sample=solo(kind,key,ms)
        else:
            sample=play(kind,key,round(tick*duration/TICK,4),int(step)%2)
        out=kit if kind in ('tick','rail','pan','kick','hat','tambourin','shaker','snare','crash') else band
        add(out,sample,at,level*RNG.uniform(.959,1.039),pan)
    for bar,(chord,phrase) in enumerate(bars):
        root,*keys=KEYS[chord]
        arrange(note,bar,root,keys,melody(phrase,width))
    mix=room(band,hall,.21) + room(kit,.42,.121)
    mix+=.088*np.roll(band[:,::-1],round(SR*tick*3),axis=0)
    mix=.9*np.tanh(gain*mix/np.std(mix))
    mix=np.roll(mix,round(SR*.014),axis=0)
    fade=np.sin(np.linspace(0,np.pi/2,round(SR*.004)))[:,None]
    mix[:len(fade)]*=fade
    mix[-len(fade):]*=fade[::-1]
    path=OUT/(arrange.__name__+'.mp3')
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),
                    '-ac','2','-i','-','-metadata','album=Retraites Géantes',
                    '-metadata',f'title={title}','-b:a','112k',str(path)],
                   input=mix.astype('<f4').tobytes(),check=True)
    print(path.name,title,round(length/SR,4),'s',flush=True)


if __name__=='__main__':
    OUT.mkdir(exist_ok=True,parents=True)
    render(loto,'L’évasion du loto',LOTO,72,12,.157,1.49)
    render(buffet,'Le buffet à volonté',BUFFET,153.6,16,.174,.652)
    render(valises,'Les valises de Bernard',VALISES,120,14,.172,1.22)
    render(terminal,'Le dernier TER',TER,120,16,.175,1.1)
