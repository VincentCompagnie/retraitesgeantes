"""Original score for Mon colis de Noël.

Run python3 art/colis_score.py from the repository. Requires pyFluidSynth,
NumPy, SciPy, libfluidsynth, ffmpeg and the TimGM6mb orchestra distributed by
Debian as timgm6mb-soundfont. Set COLIS_SF2 to use a different local GM bank.
Only the final stereo mixes are needed by the game.
"""
from pathlib import Path
import math
import os
import re
import subprocess
import sys

import fluidsynth
import numpy as np
from scipy import signal

OUT = Path(__file__).resolve().parents[1] / 'mon-colis-de-noel' / 'public'
SF = os.getenv('COLIS_SF2', '/usr/share/sounds/sf2/TimGM6mb.sf2')
SR = 44100
TAU = np.pi * 2

# GM programme, pan, balance. Strings are recorded in chairs on opposite
# sides of the stage to keep the middle open for Monique's voice.
DESKS = {
    'piano': (0, 60, 111), 'toy': (10, 54, 95), 'cel': (8, 77, 116),
    'bells': (14, 81, 80), 'glck': (9, 47, 105),
    'viola': (41, 79, 74), 'cello': (42, 87, 71), 'vn': (40, 35, 62),
    'cb': (43, 69, 92), 'trem': (44, 37, 76), 'pizz': (45, 54, 108),
    'harp': (46, 34, 69), 'low': (48, 77, 99), 'high': (48, 41, 106),
    'pad': (49, 78, 91), 'choir': (52, 50, 82), 'ooh': (53, 86, 62),
    'trumpet': (56, 75, 96), 'tb': (57, 48, 100), 'tuba': (58, 68, 96),
    'horn': (60, 59, 72), 'brass': (61, 89, 107), 'oboe': (68, 54, 85),
    'clar': (71, 81, 98), 'bassoon': (70, 53, 105), 'flute': (73, 68, 76),
    'timp': (47, 61, 97), 'kit': (128, 64, 86), 'taiko': (116, 68, 79)
}

# Bass pitch, inner voicing and two extensions used by the high bells.
CHORD = {
    'gm': (31,55,58,62,67,70), 'gm6': (31,55,58,62,64,70),
    'eb': (39,55,58,63,67,70), 'eb9': (39,55,58,63,65,70),
    'cm': (36,55,60,63,67,72), 'cm6': (36,55,60,63,69,72),
    'd': (38,54,57,62,66,69), 'd7': (38,54,57,60,62,69),
    'd9': (38,54,57,60,63,69), 'fr': (41,53,57,60,65,69),
    'bb': (34,53,58,62,65,70), 'bbd': (38,53,58,62,65,70),
    'ab': (32,56,60,63,68,72), 'f7': (41,53,57,60,63,69),
    'dim': (33,54,57,60,63,66), 'g': (31,55,59,62,67,71),
    'c': (36,55,60,64,67,72), 'b7': (35,54,57,59,63,66)
}


def filt(x, hz, kind, n=2):
    return signal.sosfilt(signal.butter(n, hz, btype=kind, fs=SR, output='sos'), x, axis=0).astype('f')


class Cue:
    def __init__(self, title, seconds, seed):
        self.title = title
        self.n = int(round(seconds*SR))
        self.mix = np.zeros((self.n + SR*3, 2), 'f')
        self.notes = []
        self.rng = np.random.default_rng(seed)

    def play(self, desk, at, key, length, velocity):
        if isinstance(key, (list, tuple, range)):
            for pitch in key:
                self.play(desk, at, pitch, length, velocity)
            return
        assert 0 < key < 128, key
        a = round(max(0,at+self.rng.uniform(-.006,.006))*SR)
        b = a + round(length*SR)
        vel = int(np.clip(velocity+self.rng.normal(0,1.9), 1, 126))
        self.notes.append((a, 1, desk, key, vel))
        self.notes.append((b, 0, desk, key, 0))

    def drum(self, at, key, v=90):
        self.play('kit', at, key, .68 if key in (49,55,57) else .15, v)

    def run(self, desk, at, step, pitches, v, v_end=None, gate=.79):
        for i,k in enumerate(pitches):
            if k:
                self.play(desk,at+step*i,k,step*gate,v+(v_end-v)*i/max(1,len(pitches)-1) if v_end else v)

    def layer(self, at, signal, pan=0):
        pos = round(at*SR)
        off = max(0, -pos)
        pos = max(0, pos)
        y = signal[off:off+len(self.mix)-pos]
        self.mix[pos:pos+len(y)] += np.outer(y, [math.sqrt(1-pan),math.sqrt(1+pan)]).astype('f')

    def jingle(self, at, v=.006, pan=0):
        # A shaken cluster of loose metal bells on leather, with independently
        # delayed strikes, slightly detuned shell modes, and a short gritty tail.
        t=np.arange(int(SR*.32))/SR
        y=np.zeros_like(t)
        for f in (2310,2920,3150,3860,4970,5510,7030):
            q=np.maximum(0,t-self.rng.uniform(0,.032))
            y+=np.sin(TAU*f*q*self.rng.uniform(.984,1.016))*np.exp(-q*self.rng.uniform(14,32))
        y+=4*filt(self.rng.normal(size=len(t)),[5200,11200],'bandpass')*np.exp(-29*t)
        self.layer(at,y*v*.48,pan)

    def impact(self, at, v=1):
        t=np.arange(round(SR*1.6))/SR
        p=TAU*(47*t+3.45*(1-np.exp(-31*t)))
        hit=.19*np.sin(p)*np.exp(-6.3*t)+.07*np.sin(2*p)*np.exp(-9*t)
        hit+=.21*filt(self.rng.normal(size=len(t)),[75,2000],'bandpass')*np.exp(-16*t)
        self.layer(at,hit*np.minimum(t*400,1)*v)

    def sweep(self, at, d, v=.022):
        t=np.arange(int(d*SR))/SR
        q=t/d
        for sign in (-1,1):
            air=filt(self.rng.normal(size=len(t)),[350,7400],'bandpass')
            low=filt(self.rng.normal(size=len(t)),[60,175],'bandpass')
            self.layer(at,(air+low*9)*v*q**2*np.minimum(1,t[::-1]*95),.71*sign)

    def ring(self,at,key,v=.017):
        t=np.arange(SR*2)/SR
        p=TAU*440*2**((key-69)/12)*t
        y=sum(a*np.sin(p*f)*np.exp(-r*t) for f,a,r in (
            (1,1,3.8),(1.004,.34,4.2),(2.003,.39,6.1),(2.707,.22,10),(4.13,.14,11)))
        self.layer(at,y*v*np.minimum(t*200,1),self.rng.uniform(-.42,.42))

    def orchestra(self):
        synth=fluidsynth.Synth(gain=.48,samplerate=float(SR),channels=64,
            **{'synth.polyphony':180,'synth.chorus.active':False,'synth.reverb.active':False})
        bank=synth.sfload(SF)
        assert bank!=-1, SF
        chans={}
        for i,(name,(preset,pan,level)) in enumerate(DESKS.items()):
            ch=9 if name=='kit' else i+(i>=9)
            chans[name]=ch
            assert synth.program_select(ch,bank,128 if preset==128 else 0,preset%128)==0
            synth.cc(ch,7,level);synth.cc(ch,10,pan)
        audio=np.zeros_like(self.mix)
        last={}
        cursor=0
        for at,kind,desk,key,vel in sorted(self.notes)+[(len(audio),0,None,None,None)]:
            if at>len(audio):break
            if at>cursor:
                audio[cursor:at]=synth.get_samples(at-cursor).reshape(-1,2).astype('f')/32768
                cursor=at
            if not desk:break
            ch=chans[desk]
            # Do not let a previous pedal tail cut off a restruck key.
            count=last.get((ch,key),0)
            if kind:
                last[ch,key]=count+1
                synth.noteon(ch,key,vel)
            else:
                last[ch,key]=count-1
                if count==1:synth.noteoff(ch,key)
        synth.delete()
        assert np.max(abs(audio))<.999
        # Early lateral reflections followed by a dark diffuse hall.
        self.mix += audio
        t=np.arange(round(2.4*SR))/SR
        mono=self.mix.mean(axis=1)
        for i in range(2):
            ir=filt(self.rng.normal(size=len(t)),[140,6000],'bandpass')*np.exp(-t*3.67)
            ir*=np.clip((t-.027)*39,0,1)
            ir*=.27/np.linalg.norm(ir)
            for s,k in ((.015,.15),(.028,.12),(.044,.094)):
                ir[round(SR*(s+i*.006))]+=k
            self.mix[:,i]+=signal.oaconvolve(mono,ir)[:len(mono)]
        return self

    def write(self, loop=False):
        if loop:
            # Wrap reverberation from the last bar onto the first one, then
            # prime the filter on the previous second for a seamless repeat.
            self.mix[:SR*3]+=self.mix[self.n:]
            a=np.concatenate([self.mix[self.n-SR:self.n],self.mix[:self.n]])
            x=filt(a,32,'highpass',3)[-self.n:]
        else:
            x=filt(self.mix,32,'highpass',3)[:self.n]
        # Smooth musical compression, with no reset of the detector at a loop.
        block=441
        power=np.mean(x.reshape(-1,block,2)**2,axis=(1,2))
        envelope=np.sqrt(signal.windows.hann(27))
        env=np.sqrt(np.convolve(np.pad(power,13,mode='wrap' if loop else 'edge'),
                      envelope/envelope.sum(),mode='valid'))
        gain=(.029/np.maximum(env,.012))**.45
        if loop:
            gain[0]=gain[-1]=(gain[-1]+gain[0])*.5
        x*=np.interp(np.arange(len(x)),block*(np.arange(len(gain))+.5),gain)[:,None]
        if loop:
            # Avoid a codec edge click on players that reset the MP3 decoder.
            ramp=np.sin(np.linspace(0,np.pi/2,112))[:,None]**2
            x[:112]*=ramp
            x[-112:]*=ramp[::-1]
        else:
            x[-int(.48*SR):]*=np.linspace(1,0,int(.48*SR))[:,None]**1.5
        def meter(y):
            cmd=['ffmpeg','-hide_banner','-nostats','-f','f32le','-ar',str(SR),'-ac','2','-i','-',
                 '-af','ebur128=peak=true','-f','null','-']
            r=subprocess.run(cmd,input=y.astype('<f4').tobytes(),capture_output=True,check=True)
            return float(re.findall(rb'I:\s+(-?[0-9.]+) LUFS',r.stderr)[-1])
        x*=10**((-16-meter(x))/20)
        y=.87*np.tanh(x/.87)
        y*=10**((-16-meter(y))/20)
        print(self.title, len(self.notes)//2, 'notes, peak',round(20*np.log10(abs(y).max()),2))
        OUT.mkdir(exist_ok=True,parents=True)
        cmd=['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',
             '-codec:a','libmp3lame','-b:a','192k','-metadata','album=Mon colis de Noël',
             '-metadata','title='+self.title,str(OUT/(self.title+'.mp3'))]
        subprocess.run(cmd,input=y.astype('<f4').tobytes(),check=True)

def intro():
    # The gift motif D–G–B–A is initially played on the music box. Monique
    # will flatten the B when she takes over the tune in the street.
    m=Cue('intro',30.,1217)
    p=m.play
    eighth=3.4/16
    for i,k in enumerate([74,79,83,81,79,0,74,76,78,79,85,83,81,0,79,78]):
        if not k:continue
        at=.017+i*eighth
        p('toy',at,k,.42,97 if i%2==0 else 81)
        p('cel',at,k-12,.39,77)
        if i%2==0:
            m.ring(at,k+12,.0095)
            m.jingle(at,.0036,(-1)**(i//2)*.34)
    for t,c in [(0,'g'),(1.7,'d')]:
        root,*notes=CHORD[c]
        p('pad',t,notes[:3],1.66,84)
        p('low',t,root+12,1.66,87)
        m.run('harp',t,eighth*2,[root+12,*notes[:3]],73,61,1.56)
    # Gold ribbon, open box, shower of stars, slow tilt up to the bottle.
    m.sweep(1.99,.71,.011)
    m.drum(2.69,81,76)
    m.run('harp',2.705,.055,[54,57,62,66,69,74,78,81,86,90,93],71,90,2.4)
    for i,k in enumerate((91,95,98,103,98,95,91)):m.ring(3.368+i*.064,k,.013)
    m.drum(3.4,55,78)
    p('bells',3.4,67,1.95,84)
    p('choir',3.35,[55,59,62,67],2.42,88)
    p('high',3.35,[71,74,79],2.43,91)
    p('low',3.35,[43,50],2.43,88)
    m.run('harp',3.43,.166,[43,50,55,59,62,67,71,74,79,83,86,83,79,74],83,64,2)
    for i,k in enumerate([79,83,81,79,78,79]):
        p('flute',3.42+i*.38,k,.362,78)
        p('cel',3.43+i*.38,k+12,.367,83)
    # Wrong bottle. The mechanism catches, winds down, and drops by a tritone.
    m.drum(5.884,37,96)
    for i,(t,k) in enumerate([(5.92,79),(6.04,79),(6.22,79),(6.48,76),(6.89,73),(7.54,66)]):
        p('toy',t,k,.09+.025*i,91-5*i)
        p('pizz',t,k-24,.117,96-3*i)
        if i>2:p('bassoon',t,k-29,.2+.069*i,89)
    p('tb',7.46,42,.61,78)
    p('tuba',7.53,30,.59,86)
    p('clar',8.28,62,.13,78)
    p('clar',8.43,66,.105,83)
    # Seven timestamped vignettes of the ingredients in the rotating parcel.
    cuts=[8.6,9.5,10.35,11.2,12.,12.8,13.6,14.5]
    for i,(name,mel) in enumerate([
        ('gm',[74,79,82]),('d7',[81,78,74]),('eb',[75,79,82]),('fr',[84,81,77]),
        ('bb',[86,82,77]),('cm',[87,84,79]),('d9',[87,86,81])]):
        at=cuts[i];step=(cuts[i+1]-at)/3
        root,*v=CHORD[name]
        p('pizz',at,root+12,step*.82,113)
        p('bassoon',at,root+12,.217,82)
        p('tuba',at,root,.173,84)
        m.jingle(at+.008,.004,.4*(-1)**i)
        for j in (1,2):
            p('pizz',at+step*j,v[:3],step*.62,78+(j==1)*9)
        for j,key in enumerate(mel):
            t=at+step*j
            p('cel',t,key,.286,96 if j==0 else 75)
            p('clar' if i%2==0 else 'flute',t,key-12*(i%2==0),step*.77,88)
        m.ring(at,mel[0]+12,.011)
    # A full miniature waltz for 150 g of foie gras. The harp unfurls a
    # glittering carpet, which the bassoons promptly pull away.
    m.run('harp',14.48,.044,[43,50,55,58,62,67,70,74,79,82,86,91],70,93,3.8)
    m.drum(14.52,81,98)
    m.ring(14.965,91,.023)
    p('choir',14.52,[55,58,62,67],.98,83)
    p('bells',14.52,67,.86,84)
    beat=5.5/12
    for j,(chord,phrase) in enumerate([
        ('gm',[79,82,86,82,79,74]), ('cm',[75,72,67,63,60,55]),
        ('dim',[54,57,60,63,66,69]), ('d9',[69,63,62,58,57,54])]):
        t=14.5+j*3*beat
        root,*v=CHORD[chord]
        p('tuba',t,root,.31,92)
        p('pizz',t,root+12,.28,111)
        m.jingle(t,.004,-.22)
        for i,k in enumerate(phrase):
            q=t+i*beat/2
            if j<2:
                p('cel',q,k,.176,95 if i==0 else 78)
                p('flute',q,k,.169,81)
            if j==2 or j==3:
                p('bassoon',q,k-12,.176,100)
                p('clar',q+.013,k,.155,89)
                if i%2==0:p('tb',q,k-24,.123,79)
            if i==2 or i==4:
                p('pizz',q,v[:3],.125,79)
                p('harp',q,v[3],.135,59)
    m.drum(19.786,37,90)
    # Gathering storm. A five-beat rallentando gives way to a tightening roll.
    for j,chord in enumerate(['gm','cm','ab','dim','d9']):
        t=20.+j
        root,*v=CHORD[chord]
        p('trem',t,[v[0],v[2],v[3]],.93,72+j*9)
        p('cb',t,root,.915,81+j*8)
        m.run('cello',t,.125,[root+12,v[0],v[1],v[0]]*2,64+6*j,73+6*j,.76)
        p('bassoon',t,v[1],.324,87)
        p('bassoon',t+.50,v[2],.34,92)
        p('horn',t-.04,v[2],.91,59+j*9)
        if j>1:
            p('brass',t,[v[0]-12,v[1],v[3]],.95,78+j*8)
            m.run('vn',t,.125,[k+12 for k in (v+v[::-1])[:8]],70,85,.86)
    for j in range(22):
        t=25.-2.45*((22-j)/22)**1.39
        p('timp',t,38,.079,46+3*j)
        if j%2==0:m.drum(t,38,47+2*j)
    m.sweep(23.64,1.36,.026)
    m.impact(25.00,1.24)
    m.drum(25.0,49,121)
    for desk,notes in [('tb',[43,50]),('tuba',[31]),('brass',[55,58,62]),
                       ('horn',[55,62]),('high',[70,74,79]),('timp',[31,43])]:
        p(desk,25.0,notes,.377,112)
    p('bassoon',25.67,43,.18,91)
    p('pizz',25.87,55,.16,99)
    p('pizz',26.02,58,.15,104)
    for bar,chord in enumerate(['gm','d7']):
        t=26.3+1.75*bar
        root,*v=CHORD[chord]
        for j in range(4):
            q=t+.4375*j
            p('timp',q,root,.23,87)
            p('horn',q,v[j%3],.24,91)
            p('pizz',q+.219,v[:3],.155,84)
            m.jingle(q,.007,.4)
        m.run('vn',t,.109375,[k+12 for k in v[:4]+v[3::-1]]*2,76,96,.815)
        m.run('cello',t,.21875,[root+12,v[0],root+12,v[2]]*2,82,96,.72)
    m.drum(29.36,55,96)
    return m


def finale():
    m=Cue('terre',12.,7121);p=m.play
    m.sweep(0,.92,.012)
    for bar,(chord,theme) in enumerate([
        ('gm',[(0,62,.46),(.5,67,.66),(1.22,70,.51)]),
        ('eb',[(0,70,.25),(.32,67,.48),(.82,63,.86)]),
        ('cm',[(0,60,.39),(.42,63,.72),(1.19,67,.5)]),
        ('ab',[(0,68,.76),(.85,72,.72)]),
        ('d7',[(0,69,1.08),(1.17,66,.482)])]):
        t=1.7*bar
        root,*v=CHORD[chord]
        p('low',t,[root+12,v[0]],1.644,105)
        p('cb',t,root,1.663,101)
        p('choir',t,v[1:4],1.622,94+bar*4)
        p('high',t,v[-2:],1.61,93+bar*4)
        p('pad',t,[k+12 for k in v[:3]],1.615,99)
        for offset,k,duration in theme:
            p('horn',t+offset,k,duration,99)
            p('tuba',t+offset,k-24,duration*.93,82)
            p('vn',t+offset,k+12,duration*.95,79)
            if bar>1:p('trumpet',t+offset,k+12,duration*.92,86)
        for j in (0,1.5,3):
            p('timp',t+.425*j,root,.28,108 if j==0 else 89)
            p('taiko',t+.425*j,40,.34,90)
        if bar in (0,2,4):m.impact(t,.71)
        if bar<3:
            m.run('harp',t,.2125,[root+12,*v[:4],*v[2::-1]],90,67,1.5)
            m.ring(t,v[3]+12,.015)
    # Accelerating spiral into the vortex. No extra whoosh is required.
    m.sweep(5.03,3.456,.029)
    for i in range(39):
        t=8.42-3.356*((39-i)/39)**1.36
        scale=[56,60,63,68,72,75] if t<6.8 else [54,57,60,62,66,69]
        k=scale[i%6]+12*(i//6%2)
        p('harp',t,k,.197,67+i)
        p('flute',t,k+12,.092,60+i*.66)
        if i%3==0:m.ring(t,k+12,.011)
        if t>=7.0:p('timp',t,38,.074,78+i)
    # Picardy third for a very expensive pudding.
    m.impact(8.5,1.62);m.drum(8.5,49,118)
    for desk,keys,vel in [('bells',[55,67],112),('timp',[31,43],114),('cb',31,108),
                          ('brass',[43,50,55,59],110),('horn',[55,62],104),
                          ('trumpet',71,108),('choir',[59,62,67,71],102),
                          ('high',[71,74,79],111),('low',[43,50],102)]:
        p(desk,8.5,keys,1.47,vel)
    m.run('harp',8.504,.078,[43,50,55,59,62,67,71,74,79,83,86,91],105,66,2)
    for i,k in enumerate((79,83,86,91)):m.ring(8.53+.204*i,k,.024)
    for i,k in enumerate((62,67,71,67)):
        t=[10.104,10.30,10.48,10.78][i]
        p('bassoon',t,k-12,.365 if i==3 else .132,104)
        p('pizz',t,k,.162,102)
        p('toy',t,k+12,.271,98)
        if i==3:
            m.ring(t,k+24,.016)
            p('tuba',t,43,.42,105);m.jingle(t,.007,-.25)
    return m

# The street cue is an A–B–C–A' chase. Each line is a 4/4 bar written in
# quavers. A dot extends the previous pitch, a dash is a rest, and commas
# divide a beat into equal subdivisions. The four-note gift motif is in minor.
STREET=[
    ('gm', '62 67 70 69 67 . 62 -'),
    ('eb', '63 67 70 74 75 . 74 70'),
    ('cm', '72 . 67 63 60 63 67 72'),
    ('d7', '69 66 - 62 57 60 62,63 66'),
    ('gm', '62 67 70 69 67 - 79 74'),
    ('bb', '77 . 74 70 65 70 74 72'),
    ('dim','69 72 75 78 81 . 75 72'),
    ('d7', '74 . - 69 66 62 - 65'),
    ('bb', '70 . . 74 77 74 70 65'),
    ('bbd','62 65 70 74 77 . 74 72'),
    ('eb9','70 . 67 70 75 . 77 79'),
    ('f7', '81 . 79,81 77 75 - 72 69'),
    ('bb', '70 . 74 77 82 . 81 77'),
    ('fr', '81 77 72 69 65 . 67 69'),
    ('eb', '70 72 74 75 79 . 77 75'),
    ('d9', '74 . - 75 74 69 - -'),
    ('cm', '60 - 63 67 72 - 70 67'),
    ('gm', '58 - 62 67 70 - 69 67'),
    ('ab', '60 63 68 72 75 72 68 63'),
    ('gm', '62 . 58,62 67 70 . - -'),
    ('cm6','60 63 67 69 72 75 79 75'),
    ('dim','78 75 72 69 66 63 - 60'),
    ('d9', '57 60 63 66 69 72 75 78'),
    ('d7', '81 . 78 74 69 - - 66'),
    ('gm', '62 67 70 69 67 . 74 79'),
    ('eb', '82 . 79 75 74 70 - 67'),
    ('cm', '72 67 63 60 63 67 72 75'),
    ('d7', '74 . - 72 69 66 62 66'),
    ('gm', '67 70 74 79 82 . 81 79'),
    ('eb', '82 79 75 70 67 70 74 75'),
    ('cm6','79 . 75 72 69 . 67 63'),
    ('d7', '62 66 69 72 74 . 69,66 63')
]


def quavers(bar):
    tokens=bar.split()
    assert len(tokens)==8
    for i,token in enumerate(tokens):
        if token in ('.','-'):continue
        group=token.split(',')
        for j,k in enumerate(group):
            length=1/len(group)
            if j==len(group)-1:
                count=0
                while i+1+count<len(tokens) and tokens[i+1+count]=='.':count+=1
                length+=count
            yield i+j/len(group),int(k),length


def street():
    bar=1.75
    step=bar/8
    m=Cue('rue',bar*len(STREET),536)
    p=m.play
    for n,(name,phrase) in enumerate(STREET):
        t=n*bar
        root,*v=CHORD[name]
        section=n//8
        whisper=n in (16,17,18,19)
        march=n in (7,15,23,31)
        drive=section in (1,3)
        peak=section==3
        # The two main voices change register at every turn of the chase.
        # Lower clarinets and pizzicato bass carry the sneaky bridge.
        for i,k,d in quavers(phrase):
            at=t+i*step
            if i%2==1:at+=.011
            duration=d*step*(.86 if d>1 else .73)
            accent=99 if i%4==0 else 89 if i%2==0 else 81
            if section==0:
                p('clar',at,k,duration,accent+9)
                p('bassoon',at+.009,k-12,duration*.93,accent)
                p('toy',at,k+12,duration*.86,accent-18)
                if i%4==0 or d>1:p('horn',at-.009,k-12,duration*.98,85)
            elif section==1:
                p('vn',at,k,duration,accent-3)
                p('flute',at+.012,k+12,duration,accent-10)
                p('cel',at,k+12,duration+.06,accent-4)
                p('horn',at-.014,k-12,duration*(.86 if d==1 else 1),accent-11)
            elif section==2:
                p('bassoon',at,k-12,duration,accent+10)
                p('oboe',at+.017,k,duration,accent-4)
                p('pizz',at,k,duration,accent-5)
                if not whisper:
                    p('high',at,k,duration+.03,accent)
                    p('flute',at,k+12,duration,accent-13)
            else:
                p('horn',at-.009,k-12,duration*1.04,accent+3)
                p('trumpet',at,k,duration,accent+4)
                p('vn',at+.007,k,duration*.92,accent-12)
                p('cel',at,k+12,duration+.09,accent-6)
            if i==0 or (d>1 and not whisper):
                m.ring(at,k+12,.009+.003*peak)
                if peak or (n%4==0):p('glck',at,k+12,.226,94)
        # A rocking fifth in the basses and a syncopated response from
        # the brass. The harmonic voices are split across four string desks.
        for j in range(4):
            q=t+step*2*j
            low=root if j%2==0 else root+7
            if name in ('bbd','dim') and j%2==1:low=v[2]-12
            if march and j==3:continue
            if whisper:
                p('tuba',q,low,.148,83)
                p('pizz',q,low+12,.159,102)
            else:
                p('cb',q,low,.334 if drive else .192,97+(j==0)*7)
                p('cello',q,low+12,.165,87)
                p('tuba',q,low,.183,95)
            off=q+step+.008
            p('pizz',off,(v[0],v[1],v[2]),.158,80 if not peak else 89)
            if drive or n in (3,6,7,21,22):
                p('tb',off,v[0]-12,.122,85)
                p('brass',off,v[1:3],.125,79)
            if peak:
                p('low',q,[v[0],v[1]],.246,72)
            if not whisper:
                m.jingle(q,.004 if j%2 else .0062,-.33)
                m.jingle(off,.011 if j%2==1 else .0074,.43)
                if j%2==1:m.drum(off,54,76)
            elif j%2==0:m.jingle(off,.006,.42)
        if not whisper and not march:
            pattern=(0,2,1,2,0,1,2,1,0,2,3,2,0,1,2,1)
            for i,index in enumerate(pattern):
                k=v[index]+(12 if section==1 or (peak and i>=8) else 0)
                p('viola',t+i*step/2,k,.079,68 if i%4 else 81)
                if i%4==2:p('cello',t+i*step/2,v[0]-12,.079,68)
            if drive:
                p('pad',t-.057,[v[0],v[2],v[3]],1.554,92)
                if peak:p('choir',t-.023,v[1:4],1.29,78)
            elif n%4<2:p('low',t-.037,v[:3],1.19,86)
        # Percussion is deliberately sparse for four measures in the middle.
        if whisper:
            for j in (0,4):m.drum(t+step*j,35,76)
            for j in (2,6):m.drum(t+step*j,37,78)
        else:
            beats=[0,3,4,7] if drive else [0,3.5,4]
            for i in beats:
                if march and i>=6:continue
                q=t+step*i
                m.drum(q,36,110 if i%4==0 else 88)
                m.impact(q,.57 if i%4==0 else .30)
                if i==0 or (drive and i==4):p('timp',q,root,.21,94)
            for i in range(8):
                if march and i>5:continue
                q=t+step*i
                m.drum(q,42,76 if i%2==0 else 59)
                if i in (2,6):
                    m.drum(q+.012,38,103 if peak else 90)
                    if drive:m.drum(q-.006,40,74)
                if i==5 and n%2==0:m.drum(q+.102,38,53)
            if n%4==0:
                m.drum(t,49 if n%8==0 else 57,93)
                p('bells',t,v[3],.83,75)
            if n%4==3:
                for j,drum in enumerate([47,45,43,41]):
                    m.drum(t+(6+j*.5)*step,drum,83+6*j)
        if march:
            m.sweep(t+1.,.75,.016)
            for i in range(8):
                if n!=15:
                    p('timp',t+(.875+i*.109375),38,.083,59+i*7)
                    m.drum(t+(.875+i*.109375),38,52+i*6)
            m.run('harp',t+1.23,.061,[54,57,62,66,69,74,78,81],71,91,2)
            if n==15:
                p('bassoon',t+1.33,48,.106,99)
                p('bassoon',t+1.51,43,.13,98)
        elif n in (3,11,19,27):
            m.run('harp',t+1.27,.065,[*v[:4],v[1]+12,v[2]+12,v[3]+12],62,81,1.98)
    return m


if __name__=='__main__':
    cues={'intro': intro, 'rue': street, 'terre': finale}
    for name in sys.argv[1:] or cues:
        cues[name]().orchestra().write(loop=name=='rue')
