"""Generate adaptive sound beds, radio idents and movement layers offline.

python3 art/sound_scenery.py path-to-recorded-radio-takes
Requires NumPy, SciPy and ffmpeg. Radio takes are the three French
ElevenLabs v3 MP3 recordings, radio-0.mp3 to radio-2.mp3. The market
crowd uses the rendered local bingo voices and outdoor reflections.
"""
from pathlib import Path
import json
import subprocess
import sys
import numpy as np
from scipy import signal

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT/'public'/'sounds'
CUES = ROOT/'src'/'cues'
SR = 32000
TAU = np.pi*2
rng = np.random.default_rng(2027)


def seconds(n):
    return np.arange(round(n*SR))/SR


def noise(t, low, high):
    sos = signal.butter(2,[low,high],btype='bandpass',fs=SR,output='sos')
    x = signal.sosfilt(sos,rng.normal(size=len(t)))
    return x/np.std(x)


def write(name, stereo, rate='112k', normalize=.137):
    if normalize:
        stereo = .87*np.tanh(stereo*(normalize/np.std(stereo)))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),
                    '-ac','2','-i','-', '-b:a',rate, str(OUT/(name+'.mp3'))],
                   input=stereo.astype('<f4').tobytes(),check=True)
    print(name, round(len(stereo)/SR,2), 'seconds',flush=True)


def add(track, sample, pos, vol=1, pan=0):
    start = round(pos*SR)%len(track)
    signal_lr = sample[:,None]*vol*np.sqrt([1-pan,1+pan])
    split = min(len(track)-start,len(sample))
    track[start:start+split] += signal_lr[:split]
    track[:len(sample)-split] += signal_lr[split:]


def room(audio, decay, gain=.27, loop=True):
    wet = audio.copy()
    for ch in range(2):
        t = seconds(decay)
        ir = noise(t,194,7400)*np.exp(-5.96*t/decay)*(1-np.exp(-53*t))
        ir = gain*ir/np.linalg.norm(ir)
        y = signal.fftconvolve(audio[:,ch],ir)
        wet[:,ch] += y[:len(audio)]
        if loop: wet[:len(y)-len(audio),ch] += y[len(audio):]
    return wet


def bell(frequency, length=1.5):
    t = seconds(length)
    partials = [(1,.95,4.2),(1.003,.37,4.9),(1.2,.46,7.2),(1.5,.25,7.8),
                (2.027,.61,9.3),(2.5,.51,12),(3.1,.24,18),(4.18,.44,21)]
    return (1-np.exp(-680*t))*sum(
        v*np.sin(TAU*frequency*k*t)*np.exp(-d*t/length)
        for k,v,d in partials if k*frequency<13800)


def street():
    duration = 16
    t = seconds(duration)
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',str(OUT/'voix.mp3'),
                                   '-ar',str(SR),'-f','f32le','-'])
    voices = np.frombuffer(raw,dtype='<f4')
    # Market walla. Many half-heard conversations far enough away to leave
    # a clear centre for the delivery reactions.
    crowd = np.zeros((len(t),2))
    cues = list(json.loads((CUES/'voix.json').read_text()).values())
    for i in range(148):
        start, length = cues[rng.integers(len(cues))][i%len(cues[0])]
        clip = voices[round(start*SR):round((start+length)*SR)]
        n = len(clip)
        x = np.interp(np.arange(0,n,rng.uniform(.78,1.3)),np.arange(n),clip)
        add(crowd,x,rng.random()*duration,rng.uniform(.26,.64),rng.uniform(-1,1))
    crowd = signal.sosfilt(signal.butter(2,[165,1250],btype='bandpass',fs=SR,output='sos'),crowd,axis=0)
    crowd = room(crowd,1.09,.92)
    for ch in range(2):
        crowd[:,ch] *= .68+.29*np.sin(TAU*(2*t/duration+ch*.17))+.115*np.cos(TAU*5*t/duration)
    for j in range(25):
        # Café ceramics, tinkling glasses and the creak of chairs.
        add(crowd,bell(rng.uniform(870,1710),.18),rng.uniform(0,duration),.068,rng.choice([-1,1])*.82)
    write('market',crowd)

    for index,name in enumerate(('sun','rain','snow')):
        track = np.zeros_like(crowd)
        for ch in range(2):
            gusts = 1+.43*np.sin(TAU*(t/duration + ch*.136))+.18*np.sin(TAU*3*t/duration)
            track[:,ch] = (.19*noise(t,100,390)+.07*noise(t,375,1300))*gusts
            if index==0:
                # Summer cicadas in the plane trees.
                track[:,ch] += .095*noise(t,3950,6440)*(.63+.35*np.sin(TAU*41*t))*(2-gusts)
            elif index==1:
                track[:,ch] += .51*noise(t,465,6900)+.29*noise(t,92,820)
                # Rolling thunder far behind the rooftops.
                d = np.mod(t-5.67-.068*ch,duration)
                track[:,ch] += noise(t,44,178)*np.exp(-.91*d)*(1-np.exp(-11*d))*1.82
            else:
                track[:,ch] += (.12*noise(t,445,486)+.036*noise(t,1110,1740))*np.power(gusts,2)
        if index==1:
            for n in range(1250):
                p=rng.uniform(-1,1)
                u=seconds(.075)
                f=rng.uniform(730,4350)
                splash=np.exp(-u*rng.uniform(72,235))*(
                    noise(u,1835,8500)*.62+np.sin(TAU*f*u*(1+4*u)))
                add(track,splash,rng.uniform(0,duration),rng.uniform(.5,2.1),p)
        else:
            for f,at,pan in [(262,1.37,.7),(262,2.47,.73)] if index==0 else [(326,3.8,-.72),(491,10.96,.81)]:
                add(track,bell(f,3.83),at,.43,pan)
            if index==0:
                for at,p in [(5.9,-.85),(10.58,.82),(14.31,-.67)]:
                    for j in range(4):
                        u=seconds(.13)
                        freq = 2410+820*np.sin(29*u+j*.23)+600*j/4
                        add(track,np.sin(TAU*freq*u)*np.sin(np.pi*u/.13)**2,at+j*.166,.41,p)
            else:
                for at in (1.3,1.58,2.02,6.53,7.08,13.43):
                    add(track,bell(rng.choice([880,1174,1318]),1.26),at,.146,.72)
        write(name,room(track,.47,.23))


def motion():
    # Speeds are referenced to a 7.5 m/s roll. The engine raises and lowers
    # four continuous loop rates independently. No per-frame node allocation.
    t = seconds(3)
    tires,ratchet,wind,motor = [np.zeros((len(t),2)) for _ in range(4)]
    for ch in range(2):
        tires[:,ch] = noise(t,147,526)*.53+noise(t,666,2960)*.28+noise(t,2135,5340)*.069
        tires[:,ch] *= 1+.117*np.sin(TAU*10*t)
        wind[:,ch] = noise(t,76,275)*.78+noise(t,288,1180)*.31+noise(t,950,4590)*.097
        wind[:,ch] *= .88+.123*np.sin(TAU*2*t/3+.61*ch)+.087*np.sin(TAU*5*t/3)
        p = TAU*127*t+.082*np.sin(TAU*7*t)+ch*.11
        motor[:,ch] = np.sin(p)+.37*np.sin(p*2)+.18*np.sin(p*4+.4)+.083*np.sin(p*8)
        motor[:,ch] += .23*noise(t,117,166) + .071*noise(t,570,834)
    for i in range(108):
        u=seconds(.026)
        clack = (noise(u,1770,7370)+np.sin(TAU*2258*u)+.38*np.sin(TAU*1833*u))*np.exp(-170*u)
        add(ratchet,clack,i/36,rng.uniform(.5,1.13),.21)
    for i in range(96):
        u=seconds(.082)
        bump=noise(u,110,477)*np.exp(-50*u)
        add(tires,bump,rng.uniform(0,3),rng.uniform(.11,1.43),rng.uniform(-.57,.57))
    for label, track in zip(['tyres','cassette','wind','motor'],[tires,ratchet,wind,motor]):
        write(label,track,'96k')


def radio(takes):
    # The same control room for all three regions. Preserve the voice's
    # natural timing and only colour it slightly to suggest a radio.
    for i in range(3):
        path = takes/f'radio-{i}.mp3'
        raw = subprocess.check_output(['ffmpeg','-v','error','-i',str(path),
                                       '-ac','1','-ar',str(SR),'-f','f32le','-'])
        speech = np.frombuffer(raw, dtype='<f4')
        block = SR//100
        frames = np.pad(speech, (0, -len(speech) % block)).reshape(-1, block)
        level = np.sqrt(np.mean(frames**2, axis=1))
        edges = np.flatnonzero(level > max(.005, .07*level.max()))
        if not len(edges):
            raise ValueError(f'Silent radio recording: {path}')
        speech = speech[max(0,edges[0]-6)*block:(edges[-1]+12)*block]
        speech = signal.sosfilt(signal.butter(2,[150,6900],btype='bandpass',fs=SR,output='sos'),speech)
        speech = np.tanh(speech * min(6, .24/np.std(speech)))
        n = len(speech)+round(SR*.57)
        out = np.zeros((n,2))
        u = seconds(.175)
        for start in [0,n/SR-.19]:
            click = noise(u,470,5100)*np.exp(-26*u)
            add(out,click,start,.14)
        u=seconds(.075)
        for j,hz in enumerate((880,1320)):
            add(out,np.sin(TAU*hz*u)*np.sin(np.pi*u/.075),.043+.08*j,.14)
        add(out,speech,.212)
        write('dispatch-'+str(i),room(out,.20,.10,loop=False),'128k',.167)

if __name__ == '__main__':
    street()
    motion()
    radio(Path(sys.argv[1]))
