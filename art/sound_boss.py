"""La dernière cotisation. Run python3 art/sound_boss.py with numpy, scipy, ffmpeg.

32 bars in D minor, 160 bpm. All the signals are generated here or in
sound_scenery. The sample scheduler and reverb wrap across the bar line.
"""
from functools import lru_cache
import json
import numpy as np
from scipy import signal
from sound_scenery import add, bell, noise, seconds, SR, TAU, CUES, room, write

rng = np.random.default_rng(2029)
STEP = 60/160/4        # semi-quavers
# Each brass line has eight quavers. A dot holds the note, '-' is a rest.
# The opening quotes the village musette, now on the lower horns.
VERSE = [
    ('Dm', '62 . 57 58 57 - 53 55'), ('Dm','57 - 53 - 50 . - -'),
    ('Eb', '55 . 58 63 67 - 65 63'), ('A7','61 . 57 - 55 52 49 -'),
    ('Bb', '58 . 53 55 53 - 50 53'), ('Gm','55 - 58 - 62 . 65 67'),
    ('Eb', '67 . 63 62 63 . 67 70'), ('A7','69 . 67 64 61 - 64 67')
]
REEL = [
    ('Dm','74 69 70 69 65 . 67 69'), ('Bb','70 74 77 76 74 . 70 -'),
    ('Gm','67 70 74 70 67 . 65 67'), ('A7','69 73 76 79 76 73 69 -'),
    ('Dm','74 77 76 74 69 . 74 .'), ('Bb','77 . 76 74 70 - 74 77'),
    ('Eb','79 75 74 72 70 67 63 67'), ('A7','69 . 73 . 76 . 73 69')
]
BRIDGE = [
    ('F', '69 . . . 72 . 77 .'), ('C','76 . . 74 72 . . .'),
    ('Dm','77 . . 76 74 . 72 69'), ('A7','73 . . . 69 . . -'),
    ('Bb','70 . 74 . 77 . 74 .'), ('F','72 . 69 . 65 . 69 .'),
    ('Gm','70 67 70 74 79 . 77 74'), ('A7','76 73 69 67 64 - - -')
]
CODA = [
    ('Dm','74 . 69 70 69 - 65 67'), ('Eb','70 . 75 74 70 . 67 .'),
    ('Dm','69 . 74 . 77 76 74 69'), ('A7','73 . 69 - 67 64 61 64'),
    ('Bb','65 70 74 77 82 . 81 77'), ('Gm','79 . 77 74 70 67 62 65'),
    ('Eb','67 . 70 75 79 . 75 70'), ('A7','69 73 76 79 81 - 69 73')
]
# Root on the low guitar, and an inversion of the chord.
VOICING = {
    'Dm': (38,57,62,65), 'Eb':(39,58,63,67), 'A7':(45,55,61,64),
    'Bb': (46,53,58,62), 'Gm':(43,55,58,62), 'F':(41,57,60,65), 'C':(48,55,60,64)
}


def freq(k):
    return 440*2**((k-69)/12)


def bandpass(x, lo, hi, order=2):
    return signal.sosfilt(signal.butter(order,[lo,hi],fs=SR,btype='bandpass',output='sos'),x)


@lru_cache(maxsize=240)
def hit(inst, note, steps, take):
    life=steps*STEP
    t=seconds(life+.2)
    f=freq(note)
    p=TAU*f*t
    def shape(a=.002,r=.035):
        return (1-np.exp(-t/a))*np.exp(-np.maximum(t-life,0)/r)
    if inst in ('chug','chord'):
        # The fifth is strummed a few ms later. Each side has its own take,
        # its own tuning and a different cabinet resonance.
        mute=inst=='chug'
        wire=0
        for i,k in enumerate([0,7] if mute else [0,7,12]):
            u=np.maximum(0,t-i*(.004+.002*take))
            fundamental=freq(note+k)*(.9985+.003*take)*rng.uniform(.999,1.001)
            phase=TAU*fundamental*u + .32*(1-np.exp(-42*u))
            string=sum(np.sin(j*phase+rng.uniform(-.12,.12))*np.sin(.71*j)/j**.86
                       *np.exp(-u*(.5+.04*j*j)) for j in range(1,13))
            wire+=string*(1-np.exp(-1300*u))/(1+.35*i)
        wire+=.16*noise(t,1235,6820)*np.exp(-186*t)
        wire*=np.exp(-(18 if mute else 1.65)*t)*shape(.001,.012)
        driver=np.tanh(5.4*wire+.17)-np.tanh(.17)
        grain=bandpass(driver,101,4320,3)
        x=grain+.60*bandpass(grain,880+190*take,2260)+.33*bandpass(driver,2370,3660)
        x=bandpass(x,90,4920,3)
    elif inst=='bass':
        bend=p+.19*(1-np.exp(-62*t))
        x=(.75*np.sin(bend)+.54*np.tanh(2.5*np.sin(2*bend))+
           .22*np.sin(3*bend)+.09*np.sin(5*bend)+.24*noise(t,450,1900)*np.exp(-125*t))
        x*=shape(.003,.018)*np.exp(-1.07*t)
    elif inst=='horn':
        h=p+1.67*np.exp(-42*t)+.18*np.sin(TAU*5.2*t)+TAU*f*t*(.002 if take else -.003)
        # Upper harmonics swell with breath pressure, then fall away.
        brass=sum(np.sin(h*j)*np.exp(-j*.11)*(.42+.88*np.exp(-j*t))
                  *(1-np.exp(-t*370/j))/j**.37 for j in range(1,17))
        x=(brass+.035*noise(t,900,5700))*shape(.018,.035)
    elif inst=='reed':
        h=p+.21*np.sin(TAU*5.8*t)+.35*np.exp(-36*t)
        x=sum((np.sin(h*j)+.82*np.sin(h*j*1.006))/j**1.16 for j in range(1,10))
        x=x*shape(.009,.021)*(.66+.34*np.exp(-5*t))
    elif inst=='strings':
        x=0
        for width in [-.006,-.003,.003,.006]:
            h=p*(1+width)+rng.uniform(0,6)+.25*np.sin(TAU*t*rng.uniform(4.5,6.5))
            x+=sum(np.sin(h*j)/j for j in range(1,12))
        x=bandpass(x,212,4370)*shape(.03,.035)
    elif inst=='kick':
        x=.8*np.sin(TAU*53*t-5.3*np.exp(-51*t))*np.exp(-14*t)
        x+=.27*noise(t,1720,5530)*np.exp(-151*t)+.45*np.sin(TAU*109*t)*np.exp(-24*t)
        x=np.tanh(1.71*x)
    elif inst=='snare':
        skin=TAU*184*t-2.95*np.exp(-61*t)
        x=(np.sin(skin)+.39*np.sin(1.66*skin))*np.exp(-22*t)
        x+=noise(t,1210,10600)*.84*np.exp(-16*t)+noise(t,470,2150)*.55*np.exp(-28*t)
        x=np.tanh(1.52*x)
    elif inst=='tom':
        h=p-5*np.exp(-38*t)
        x=(np.sin(h)+.28*np.sin(1.64*h))*np.exp(-8*t)+.32*noise(t,830,4500)*np.exp(-71*t)
    elif inst=='hat':
        x=(noise(t,5080,13800)+.26*noise(t,2700,8240))*np.exp(-4.3*t/life)
    elif inst=='crash':
        x=(noise(t,4200,13400)+.38*noise(t,1360,5650))*np.exp(-3.2*t)*shape(.005,.04)
    else:
        raise ValueError(inst)
    x*=np.minimum(1,t/.0008)*np.minimum(1,(t[-1]-t)/.014)
    return x/np.sqrt(np.mean(x[:min(len(t),int(SR*.095))]**2))


def score():
    form=VERSE+REEL+BRIDGE+CODA
    n=round(SR*len(form)*16*STEP)
    drums,strings,horns=[np.zeros((n,2)) for _ in range(3)]
    gate=np.ones((n,1))
    def note(track,kind,step,key,hold,level,pan=0,take=0):
        at=(bar*16+step)*STEP+rng.uniform(-.0025,.0025)
        add(track,hit(kind,key,hold,take),at,rng.uniform(.945,1.04)*level,pan)
    def guitars(step,key,hold,vol):
        for take,pan in enumerate((-.8,.8)):
            note(strings,'chord' if hold>1.5 else 'chug',step+.052*take,key,hold,1.12*vol,pan,take)
        note(strings,'bass',step,key-12,hold,.62*vol/.26)
    for bar,(chord,phrase) in enumerate(form):
        root,*triad=VOICING[chord]
        passage=bar//8
        fill=bar%4==3
        half=passage==2 and bar<22
        stabs=bar in (7,15,23,31)
        if half:
            riff=[(0,6.5),(7,.89),(8,5.9),(14,.9),(15,.75)]
        elif stabs:
            riff=[(0,2.4),(3,.78),(4,2.4),(7,.78),(8,2.54)]
        elif passage==1 or (passage==3 and bar>=28):
            riff=[(0,1.75),(2,.77),(3,.76),(4,1.76),(6,.71),(7,.71),
                  (8,2.5),(11,.84),(12,1.72),(14,.77),(15,.76)]
        elif bar%2==0:
            riff=[(0,2.49),(3,.76),(4,1.1),(6,2.6),(9,.82),(10,1.32),(12,2.46),(15,.72)]
        else:
            riff=[(0,1.54),(2,1.6),(4,1.54),(6,.73),(7,.75),(8,3.54),(13,.7),(14,1.41)]
        for k,hold in riff:
            key=root
            if (k==6 or k==12) and passage==0 and not stabs:
                key=root+7
            guitars(k,key,hold,.31 if hold>1.5 else .255)
        notes=phrase.split()
        assert len(notes)==8
        for j,sym in enumerate(notes):
            if not sym.isdigit():continue
            k=2*j; key=int(sym)
            end=j+1
            while end<8 and notes[end]=='.': end+=1
            hold=2*(end-j)-.39
            if passage!=1 or j%2==0:
                note(horns,'horn',k,key,hold,.51 if passage!=2 else .41,-.15)
                note(horns,'horn',k+.1,key-(12 if key>68 else 0),hold,.33,.23,1)
            if passage!=0 or j%2==0:
                note(horns,'reed',k+.03,key+(12 if key<68 else 0),hold,
                     [.23,.52,.24,.31][passage],.08)
        if passage in (0,1,3) and not stabs:
            for k in (2,6,10,14):
                for i,key in enumerate(triad):
                    note(horns,'reed',k+i*.047,key,1.08,.14,(i-1)*.52)
        if passage>=2 or fill:
            for i,key in enumerate(triad):
                note(horns,'strings',0,key+(12 if half else 0),10.7 if stabs else 15.62,
                     .18 if half else .123,(i-1)*.68)
        if half:
            for j in range(8):
                note(horns,'reed',j*2,triad[[0,1,2,1,2,1,0,1][j]]+12,1.42,.156,.52*(-1)**j)
        # A double-pedal gallop gives way to a half-time parade at bar 17.
        kicks=[0,3,6,7,12,14] if half else [0,3,6,8,11,14] if not passage%2 else [0,2,3,6,7,8,10,11,14,15]
        for k in kicks:
            if fill and k>=12:continue
            note(drums,'kick',k,0,3,1.14 if k%4==0 else .92)
            p=round((bar*16+k)*STEP*SR)
            u=seconds(.078)
            gate[p:p+len(u),0] -= .26*np.sin(np.pi*u/.078)**2
        for k in ([8] if half else [4,12]):
            if fill and k==12: continue
            note(drums,'snare',k,0,2.8,1.13,.08,bar%2)
            note(drums,'snare',k-.2,0,2.2,.3,-.24,1)
        if fill:
            for j in range(8):
                if j<3 or stabs:
                    note(drums,'snare',12+j*.5,0,1,.43+.071*j,-.45+.13*j,j%2)
                if j%2==0:note(drums,'tom',12+j*.5,49-2*j,4,.91,.46-.14*j)
        for k in range(0,12 if fill else 16,2):
            note(drums,'hat',k,0,3.3 if k%4==2 else 1.7,.118 if k%4 else .157,-.34,k%3)
        if bar%2==0:note(drums,'crash',0,0,14,.317 if bar%4==0 else .21,.48 if bar%4 else -.54)
        if stabs:note(drums,'crash',8,0,8,.239,.36)
    halls=room(horns,.94,.198)
    halls+=.104*np.roll(horns[:,::-1],round(SR*3*STEP),axis=0)
    mix=room(drums,.51,.133)+gate*(strings+halls)
    # Approximate a console bus saturating at the drum accents.
    tape=.9*np.tanh(.175*mix/np.std(mix))
    # Give the MP3 encoder a quiet splice 9 ms ahead of the first attack.
    tape=np.roll(tape,round(.009*SR),axis=0)
    fade=np.sin(np.linspace(0,np.pi/2,round(SR*.002)))[:,None]
    tape[:len(fade)]*=fade
    tape[-len(fade):]*=fade[::-1]
    write('boss-fight',tape,'160k',normalize=0)


class Scene:
    """Short stereo gestures. Synthesize attacks within the region's bounds."""
    def __init__(self,length):
        self.mix=np.zeros((round(SR*length),2))

    def put(self,x,pos,volume=1,pan=0):
        u=x[:len(self.mix)-round(pos*SR)]
        t=np.arange(len(u))/SR
        add(self.mix,u*np.minimum(1,t/.0008)*np.minimum(1,t[::-1]/.012),pos,volume,pan)

    def air(self,pos,length,lo,hi,volume,pan=0,rise=.003,decay=5):
        t=seconds(length)
        env=np.minimum(t/rise,1)*np.exp(-decay*np.maximum(t-rise,0)/length)
        self.put(noise(t,lo,hi)*env,pos,volume,pan)

    def tone(self,pos,length,a,b,volume,pan=0,rise=.003,decay=5,horn=False):
        t=seconds(length)
        p=TAU*np.cumsum(np.geomspace(a,b,len(t)))/SR
        env=np.minimum(t/rise,1)*np.exp(-decay*np.maximum(t-rise,0)/length)
        if horn:
            p+=1.3*np.exp(-53*t)+.18*np.sin(TAU*5.2*t)
            x=np.tanh(np.sin(p)+.67*np.sin(2*p)+.47*np.sin(3*p))
            x+=.19*np.sin(4*p)+.1*np.sin(6*p)+.06*noise(t,480,3115)
        else:
            x=np.sin(p)
        self.put(x*env,pos,volume,pan)

    def impact(self,pos,power):
        self.tone(pos,.09,321,74,.68*power)
        self.tone(pos,.35,125,52,1.3*power,decay=3.55)
        self.tone(pos+.037,.77,65,41,.82*power)
        self.air(pos,.38,134,520,.54*power)
        self.air(pos,.116,840,4325,.38*power)

    def rustle(self,pos,length,count,power):
        for i in range(count):
            u=i/count
            f=rng.uniform(530,2500)
            pan=rng.uniform(-.72,.72)
            gain=power*rng.uniform(.31,1)*(1-.66*u)
            at=pos+length*(i+rng.random())/count
            self.air(at,rng.uniform(.017,.062),f,1.96*f,gain,pan,.0009)
            self.air(at,.034,3550,9660,.42*gain,pan,.0006)


def effects():
    regions={}
    clips=[]
    def save(name,cue,level=.8,reverb=.18):
        x=room(cue.mix,.49,reverb,loop=False)
        x[-1600:]*=np.linspace(1,0,1600)[:,None]
        # Smooth transient peaks and pad each cue against MP3 pre-echo.
        y=.88*np.tanh(x*level/np.max(np.abs(x))*1.65)
        y=np.pad(y,((round(.017*SR),round(.053*SR)),(0,0)))
        regions[name]=[round(sum(len(v) for v in clips)/SR,5),round(len(y)/SR,5)]
        clips.append(y)

    q=Scene(.69)
    for pos,hz in [(0,370),(.17,495)]:
        q.tone(pos,.163,hz,hz*1.04,.93,-.21,.008,1.47,True)
        q.tone(pos,.31,hz*.493,hz*.5,.92,.16,.017,3.8,True)
        q.put(bell(hz*2,.43),pos,.41,.38)
    save('warn',q,.66,.24)

    q=Scene(.94)
    q.impact(0,1.1)
    q.impact(.088,.46)
    for p in [-.63,.65]:
        q.air(.064,.74,71,219,.412,p,.024)
        q.air(.027,.42,325,1258,.238,p,.017)
    q.rustle(.037,.37,31,.38)
    save('stomp',q,.81,.27)

    q=Scene(1.07)
    for side in (-1,1):
        for i in range(7):
            offset=.061*i
            q.air(offset,.52,96+89*i,474+210*i,.43,side*i/7,.065)
            q.air(offset,.46,1372,5870,.15,side*(1-i/7),.118)
            q.tone(offset,.6,105+22*i,415+3*i,.5,side*i/7,.088,3)
    save('wave',q,.48,.29)

    q=Scene(1.19)
    q.impact(0,1.22)
    q.air(.019,.41,321,2410,.86,-.35)
    q.air(.027,.69,554,3835,.39,.45)
    q.tone(.024,.76,185,69,1.3,-.08,.015,3.8,True)
    q.tone(.035,1,118,46,1.21,.17,.061,4.7,True)
    for i in range(9):
        q.put(bell(185+41*i,.45),.056+i*.034,.29,.7*(-1)**i)
    save('slam',q,.79,.32)

    q=Scene(.255)
    q.rustle(0,.086,14,.34)
    for i in range(5):
        q.air(i*.026,.109,928,4380,.42-.055*i,-.41+.16*i,.011)
    q.tone(.014,.184,782,138,.42,0,.026,3.7)
    q.air(0,.195,280,1132,.36,.19,.018)
    save('paper',q,.32,.074)

    q=Scene(.48)
    q.tone(0,.141,520,185,.86)
    q.tone(0,.18,220,89,.94)
    q.air(0,.091,1180,7200,.45)
    for i,n in enumerate([587,884,1562,2192]):
        q.put(bell(n,.41),.012+.004*i,.52/(1+.38*i),(-1)**i*.42)
    save('shield',q,.515,.164)

    q=Scene(.343)
    q.air(0,.187,176,656,.48)
    q.air(.017,.163,882,3690,.39,.15)
    q.tone(0,.179,279,95,.65)
    q.rustle(0,.18,39,.63)
    q.rustle(.127,.12,19,.35)
    save('crumple',q,.443,.164)

    q=Scene(1.235)
    q.impact(0,.67)
    q.tone(.013,.39,315,113,.75,0,.021,3.9,True)
    for i,k in enumerate([78,81,86,88,86,81,78]):
        hz=freq(k)
        pan=np.sin(i*TAU/6)*.71
        at=.082+i*.098
        q.put(bell(hz,.51),at,.5,pan)
        q.tone(at,.117,hz*.85,hz,.72,pan,.037,3.1)
    save('stunned',q,.55,.32)

    q=Scene(2.84)
    q.impact(0,1.12)
    for j in range(2):
        q.tone(.016*j,1.04,227-74*j,54-17*j,1.15,.42*(-1)**j,.082,1.68,True)
        q.air(.07,.99,395,2378,.3,-.61*(-1)**j,.055)
    q.impact(.879,1.4)
    q.air(.87,1.41,3360,11800,.28,.3,.054)
    for i,k in enumerate([50,57,62,66,69,74,78,81]):
        at=.92+i*.104
        pan=i*.16-.54
        hz=freq(k)
        q.tone(at,1.09,hz,hz,.54,pan,.029,3.68,True)
        q.put(bell(hz*2,1.14),at,.68,-pan)
    save('defeated',q,.755,.39)

    q=Scene(.557)
    for i in range(4):
        q.air(.03*i,.31,82,764,.46,.17*i,.058)
        q.air(.023*i,.36,1650,6530,.274,-.22*i,.048)
    for i in (1,2,4):
        q.tone(.007,.29,112*i,557*i,.74/i,0,.075,2.7)
    q.tone(.084,.42,713,118,.73,-.125,.066,4.6)
    save('dash',q,.585,.21)

    q=Scene(1.77)
    for i in range(4):
        q.impact(.143*i,.51+i*.12)
    for i,hz in enumerate((73.41,110,146.83)):
        pan=.57*(i-1)
        q.tone(0,.57,hz*.76,hz*1.12,1,pan,.32,.78,True)
        q.tone(.545,1.14,hz*1.13,hz,.95,-pan,.063,2.87,True)
        q.air(.051,1.32,62,710,.24,pan,.48,4.33)
    q.impact(.51,1.39)
    q.air(.093,1.46,1387,6880,.39,.26,.434)
    save('fury',q,.752,.35)

    write('duel',np.concatenate(clips),'144k',normalize=0)
    (CUES/'duel.json').write_text(json.dumps(regions)+'\n')


if __name__=='__main__':
    CUES.mkdir(exist_ok=True,parents=True)
    effects()
    score()
