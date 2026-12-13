"""One stereo bank of original cues. Regenerate with python3 art/sound_effects.py."""
import json
import numpy as np
from sound_scenery import add, bell, noise, seconds, SR, TAU, CUES, room, write

# Times are in seconds. Attack and release live inside each cue so that even a
# twenty-tower volley costs only a single short buffer source per audible event.
class Cue:
    def __init__(self,length):
        self.data = np.zeros((round(SR*length),2))

    def put(self,sample,when,level,pan=0):
        n = len(self.data)-round(when*SR)
        add(self.data,sample[:n],when,level,pan)

    def air(self,when,duration,lo,hi,level,pan=0,attack=.005,fall=6):
        t = seconds(duration)
        env = np.minimum(t/attack,1)*np.exp(-fall*np.maximum(t-attack,0)/duration)
        self.put(noise(t,lo,hi)*env,when,level,pan)

    def tone(self,when,duration,a,b,level,pan=0,attack=.004,fall=6,brass=False):
        t = seconds(duration)
        freq=np.geomspace(a,b,len(t))
        p=np.cumsum(freq)*TAU/SR
        env=np.minimum(t/attack,1)*np.exp(-fall*np.maximum(t-attack,0)/duration)
        env *= np.clip((duration-t)/.03,0,1)
        if brass:
            p = p+.61*np.exp(-53*t)+.18*np.sin(TAU*5.2*t)
            tone = np.tanh(np.sin(p)+.68*np.sin(2*p)+.48*np.sin(3*p))
            tone += .11*np.sin(4*p)+.08*np.sin(5*p)+.031*noise(t,478,3115)
        else:
            tone = np.sin(p)
        self.put(tone*env,when,level,pan)

    def chime(self,when,hz,level,pan=0):
        self.tone(when,.68,hz,hz,level,pan)
        self.tone(when,.33,hz*2.013,hz*2.013,level*.31,pan)
        self.tone(when,.19,hz*3.07,hz*3.07,level*.19,pan)
        self.air(when,.074,830,3800,level*.24,pan)

    def thump(self,when,strength):
        self.tone(when,.11,253,78,.75*strength)
        self.tone(when,.42,106,43,1.25*strength,fall=4.8)
        self.air(when,.26,83,435,.45*strength)
        self.air(when,.121,1240,5440,.25*strength)

    def arc(self,when,duration,loudness,pan=1):
        # A passing front, enriched by a shorter reflection from the far wall.
        for delay,side,vol in ((0,pan,loudness),(.034,-pan,loudness*.4)):
            self.air(when+delay,duration,130,626,vol,side*.54,duration*.3,6)
            self.air(when+delay,duration,1340,5200,vol*.51,-side*.27,duration*.28,9)
            self.tone(when+delay,duration,328,84,vol*.57,side*.25,duration*.21,4)

    def squelch(self,when):
        self.air(when,.115,765,4100,.29)
        self.air(when,.23,460,1030,.13,-.32)
        self.tone(when+.03,.053,1800,1800,.13,fall=1.6)
        self.tone(when+.094,.07,1360,1360,.13,fall=1.6)


frames=[]
regions={}
def save(name,cue,level=1,reverb=.18,tail=.36):
    data = room(cue.data,tail,reverb,loop=False)
    n = round(.039*SR)
    data[-n:] *= np.linspace(1,0,n)[:,None]
    data *= level/max(.05,np.abs(data).max())
    data = .91*np.tanh(data*1.24)
    padded = np.pad(data,((round(.024*SR),round(.066*SR)),(0,0)))
    regions[name] = [round(sum(len(x) for x in frames)/SR,6), round(len(padded)/SR,6)]
    frames.append(padded)

q=Cue(.106)
q.tone(0,.086,1320,610,.56)
q.tone(.006,.078,126,60,.58)
q.air(0,.042,1800,6450,.46)
save('click',q,.25,tail=.107)

q=Cue(1.13)
q.air(0,.086,3300,7100,.78,-.32)
q.put(bell(1446,.86),.007,.93,-.19)
q.put(bell(1452,.98),.139,1.15,.22)
save('bell',q,.54,.27)

q=Cue(.45)
q.arc(0,.341,.67)
for i in range(5):
    q.air(.017+i*.029,.055,1320+68*i,6540,.86-.094*i,.12*i)
q.tone(.01,.12,554,190,.56)
save('throw',q,.58,.087)

for name,notes,step in [('deliver',[880,1318],.084),('perfect',[587,880,1174,1760],.065),
                        ('pickup',[988,1318,1568],.049),('upgrade',[392,587,784,988,1174],.083),
                        ('win',[294,370,440,587,740,880,1174,1760],.116)]:
    long = name in ('upgrade','win')
    q=Cue(len(notes)*step+(.96 if long else .65))
    q.thump(0,1 if long else .71)
    for i,n in enumerate(notes):
        at=i*step+.016
        pan=(i/(len(notes)-1)-.5)*.84
        q.chime(at,n,1,pan)
        q.tone(at,.267,n/2,n/2,.67,pan,.008,3.8)
        if long:
            q.tone(at,.526,n/4,n/4,.48,-pan,.026,2.4,True)
    if name in ('perfect','win','upgrade'):
        q.air(.012,.69,2850,9860,.238,-.43,.137)
        q.tone(.074,.41,229,711,.39,.45,.115)
    save(name,q,.74 if long else .55,.34,.47)

q=Cue(.92)
q.thump(0,1.5)
q.air(0,.42,268,4196,.81,attack=.012)
q.air(.044,.54,372,780,.42,.21)
for i in range(9):
    q.put(bell(420+i*182,.29),.032+i*.037,.194,(1 if i%2 else -1)*.65)
q.tone(.052,.51,476,124,.398,.18,brass=True)
save('hit',q,1.16,.22)

q=Cue(1.23)
q.thump(.025,.85)
q.arc(.01,.65,.59)
q.air(.143,.97,950,6800,.24,.46,.32)
q.air(.136,.89,680,4400,.33,-.69,.285)
for i in [1,2,4]:
    q.tone(.016,.812,84*i,319*i,.49/i,.12,.19,2)
save('boost',q,.82,.22)

q=Cue(.62)
q.air(.003,.438,214,1780,.38,attack=.088)
q.air(.026,.32,1100,4370,.24,.38,.07)
for n in [821,834]:
    q.tone(.072,.289,n,n*.56,.28,attack=.036,fall=3.1)
save('brake',q,.45)

for name in ['pass','near','horn']:
    q=Cue(1.48 if name!='near' else .92)
    # Doppler pitch flattens at both ends of a quick pass.
    dt=.79 if name=='near' else 1.37
    if name!='horn':
        t=seconds(dt)
        hz = 96 if name=='near' else 69
        v = (t/dt-.37)*6
        f = hz*(1-.218*np.tanh(v*2))
        p = TAU*np.cumsum(f)/SR
        motor = np.tanh(np.sin(p)+.65*np.sin(2*p)+.36*np.sin(4*p))
        s=(motor*.92+.274*noise(t,380,1555)+.19*noise(t,1700,5300))/(1+v**2)
        q.put(s*np.sin(np.pi*t/dt),0,1)
        q.arc(.102,.58 if name=='near' else 1.13,.77 if name=='near' else .49)
    else:
        for i,n in enumerate([368,437]):
            for offset,duration in ((0,.144),(.195,.417)):
                q.tone(offset,duration,n,n*.94,.58,.34*(-1)**i,.016,.65,True)
        q.air(.016,.52,195,613,.26)
    save(name,q,.63 if name=='near' else .47,.27)

q=Cue(.54)
q.thump(.002,.72)
q.air(.014,.192,390,1360,.34)
q.chime(.064,739,.62,.22)
q.tone(.104,.25,364,366,.57,-.16)
save('place',q,.67)

for name in ['pulse','coffee','bingo','radio','countdown']:
    q=Cue(.34)
    if name=='coffee':
        q.air(.002,.19,721,5640,.18)
        for i in range(3): q.tone(.041*i,.098,340+i*120,670+i*160,.68)
    elif name=='radio':
        q.squelch(0)
        q.tone(.022,.15,527,221,.61,brass=True)
    elif name=='bingo':
        q.put(bell(1192,.221),.014,1,-.28)
        q.tone(0,.225,278,980,.81,.314)
    elif name=='countdown':
        q.tone(0,.195,587,587,.66,attack=.002,fall=2.68)
        q.thump(.014,.46)
    else:
        q.tone(0,.19,740,125,.78)
        q.tone(0,.17,236,83,.93)
    save(name,q,.447 if name=='countdown' else .182,.153,tail=.217)

q=Cue(1.14)
q.thump(.096,.87)
q.air(0,.29,1120,5830,.57,attack=.059)
q.tone(0,.36,487,144,.68,brass=True)
q.tone(.055,.81,154,53,.81,attack=.049,fall=3.2,brass=True)
save('cut',q,.91)

for name in ('wave','boss'):
    boss=name=='boss'
    q=Cue(2.87 if boss else 1.42)
    q.squelch(0)
    q.thump(.153,.87)
    for i,n in enumerate([146.8,220,293.6]):
        q.tone(.136,.22,n,n*.994,.53,.27*(i-1),.027,1.19,True)
        q.tone(.355,.83,n*1.122,n*1.122,.49,.35*(i-1),.042,2.38,True)
        if boss:
            q.tone(.836,1.81,n/2,n*.47,.88,.51*(i-1),.073,1.57,True)
    q.air(.046,.813,1360,3840,.178,attack=.258)
    q.thump(.328,1)
    if boss:
        for at in (.824,1.579,1.841):
            q.thump(at,1.51)
            q.air(at,.972,66,286,.37,attack=.023)
    save(name,q,1.06 if boss else .74,.391,.61)

q=Cue(2.18)
q.thump(.011,.83)
for i,n in enumerate((293.6,277.2,261.6,220)):
    length=1.27 if i==3 else .348
    q.tone(i*.31,length,n,n*.977,.77,.13,.033,1.45,True)
    q.tone(i*.31,length,n/2,n*.464,.83,-.18,.042,1.24,True)
save('lose',q,.715,.36,.78)
write('effects',np.concatenate(frames),'128k',normalize=0)
(CUES/'effects.json').write_text(json.dumps(regions)+'\n')
