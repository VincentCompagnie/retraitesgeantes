// The foley is built locally, in mono at 24 kHz. A paper fibre, the hinge of
// the door and the rotor blades use the same small bank of damped resonators.
// Playback uses cached AudioBuffers and leaves final gain to the game mixer.
const RATE=24000,TAU=Math.PI*2
const {min,max,sin,cos,exp,abs}=Math
const pitch=n=>440*2**((n-69)/12)
const unit=v=>max(0,min(1,+v||0))
const combo=[67,70,74,75,79,82,86,91]

function recording(ctx,name,variant){
  let seed=67171+variant*9743
  for(const char of name)seed=(seed*31+char.charCodeAt(0))>>>0
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed/4294967296
  }
  let x
  function start(duration){x=new Float32Array(Math.round(duration*RATE))}
  // An exponentially changing fundamental models the short pitch drop of
  // a struck surface, the spring in a latch or a bubble collapsing.
  function note(t,d,hz,level,loss=5,end=hz,bend=.035,rise=.001){
    const first=Math.round(t*RATE),last=min(Math.round(d*RATE),x.length-first)
    const rad=TAU*end/RATE,decay=exp(-loss/(d*RATE))
    let scale=level
    if(hz===end){
      // A complex oscillator avoids evaluating a sine for every sample of
      // every partial when rendering the jingles.
      const a=cos(rad)*decay,b=sin(rad)*decay
      let re=level,im=0
      for(let i=0;i<last;i++){
        x[first+i]+=im*min(1,i/(RATE*rise),(last-i)/76)
        const prev=re
        re=a*re-b*im
        im=b*prev+a*im
      }
    }else{
      const k=exp(-1/(RATE*bend)),depth=TAU*(hz-end)*bend
      let q=1
      for(let i=0;i<last;i++){
        const phase=rad*i+depth*(1-q)
        x[first+i]+=scale*sin(phase)*min(1,i/(RATE*rise),(last-i)/76)
        q*=k
        scale*=decay
      }
    }
  }
  // Complex one-pole bandpass driven by white noise, with unit energy
  // independent of its bandwidth. A narrow band gives a ringing body.
  function noise(t,d,hz,width,level,rise=.003,loss=4,tail=.012){
    const first=Math.round(t*RATE),last=min(Math.round(d*RATE),x.length-first)
    const r=exp(-Math.PI*width/RATE),a=r*cos(TAU*hz/RATE),b=r*sin(TAU*hz/RATE)
    const gain=Math.sqrt(6*(1-r*r))
    const decay=exp(-loss/(d*RATE))
    let re=0,im=0
    for(let i=0;i<last;i++){
      const prev=re
      re=a*re-b*im+(2*random()-1)*gain
      im=b*prev+a*im
      x[first+i]+=level*im*min(1,i/(RATE*rise),(last-i)/(tail*RATE))
      level*=decay
    }
  }
  // Granular layers give a different attack to every crease or crunch.
  function grains(at,d,n,hz,length,g,fall=2){
    for(let i=0;i<n;i++){
      const u=random()
      const f=hz*(.45+random()*1.08)
      noise(at+d*u,length*(.55+random()),f,f*(.12+random()*.91),
        g*exp(-u*fall)*(.23+.94*random()),.00032,4,.001)
    }
  }
  function bell(t,key,level,d=.8){
    const f=pitch(key)
    for(const [ratio,a,b] of [[1,1,1],[1.006,.39,.83],[2.013,.29,.61],[2.76,.21,.33],[4.12,.14,.23]]){
      if(f*ratio<10800)note(t,d*b,f*ratio,a*level)
    }
    noise(t,.036,3350,2030,.16*level,.0006)
  }
  function wood(t,level,f=116){
    for(const [ratio,a,d] of [[1,1,.26],[1.76,.54,.153],[2.29,.37,.11],[3.92,.17,.082],[8.55,.09,.04]]){
      note(t,d,f*ratio*1.1,a*level,6,f*ratio,.009)
    }
    noise(t,.11,900,1410,.45*level,.00068)
  }
  function glug(t,f,g){
    const n=1.6+random()*.86
    note(t,.097,f,g,4,f*n,.038,.007)
    note(t,.074,2.1*f,.26*g,5,2*f*n,.04,.006)
    noise(t,.068,f*1.5,f*.65,.23*g)
  }
  function brass(t,key,d,g){
    const f=pitch(key)
    for(const [ratio,a] of [[1,1],[2,.56],[3,.31],[4,.14],[5,.09]]){
      note(t,d,f*.976*ratio,a*g,1.19,f*ratio,.013,.024)
      note(t+.008,d,f*1.008*ratio,a*g*.52,1.72,f*1.003*ratio,.071,.023)
    }
  }
  let target=.032,ceiling=.35,room=.082
  switch(name){
    case 'click':
      start(.164);target=.022
      wood(0,.39,575);noise(.004,.03,3800,760,.17)
      note(.021,.11,1244,.16,6,988,.026)
      break
    case 'open':
      start(1.34);target=.036;room=.12
      // Pull the bow, let the wrapping fold, then lift the corrugated lid.
      noise(0,.33,1760,1090,.15,.092,2)
      grains(.02,.31,89,3070,.024,.18,.75)
      note(.21,.132,516,.13,4,162,.049)
      noise(.304,.148,1250,1800,.21)
      grains(.33,.51,226,3730,.023,.24,1.02)
      grains(.52,.38,96,1080,.04,.22,1.35)
      wood(.614,.34,138)
      noise(.705,.417,472,530,.27,.112,2.4)
      grains(.821,.28,99,2280,.032,.17)
      wood(1.01,.5,161);wood(1.071,.19,220)
      break
    case 'spark':
      start(.694);target=.021;room=.14
      for(const [i,n] of [79,86,91].entries())bell(i*.043,n,.59-.11*i,.47)
      grains(0,.155,34,5120,.027,.093)
      break
    case 'slam':
      start(.79);target=.073;ceiling=.62;room=.184
      wood(0,1.35,89);wood(.011,.78,148)
      note(0,.495,166,1.11,7,49,.015)
      noise(.004,.372,154,172,.55)
      for(let j=0;j<4;j++){
        const at=.084+j*.047
        wood(at,.2/(j+1),371)
        note(at,.276,1390+j*411,.09/(j+1))
      }
      break
    case 'door':
      start(1.235);target=.044;room=.15
      wood(0,.47,415);wood(.078,.39,255)
      noise(.043,.21,1160,1740,.2)
      // Slip and stick in the hinge, plus a little brass chime.
      for(let i=0;i<20;i++){
        const u=i/20
        const f=558-231*u+25*sin(8*u)
        note(.106+u*.48,.093,f,.095+.055*random(),3,f*1.17,.019)
      }
      bell(.142,80,.11,.73);bell(.236,87,.09,.68)
      noise(.166,.598,214,318,.14,.21,1)
      wood(.739,.89,95);wood(.813,.27,193)
      grains(.836,.141,32,2200,.029,.052)
      break
    case 'grab':
      start(.405);target=.037;room=.058
      // The dry first bite is followed by a much smaller crumble and a
      // pentatonic reward. Its key is set by the current combo.
      noise(0,.067,1320,1480,.56,.0012)
      grains(.004,.117,63,3460,.018,.49,2.66)
      noise(.038,.114,473,290,.39)
      grains(.102,.054,29,2700,.016,.27)
      glug(.011,250,.33)
      bell(.042,combo[variant],.78,.347)
      bell(.055,combo[variant]+12,.27,.223)
      break
    case 'bonus':
      start(1.09);target=.044;room=.15
      wood(0,.33,358)
      for(const [i,n] of [67,71,74,79,83,86,91].entries()){
        bell(.018+i*.052,n,.58-i*.022,.606)
        if(i%2===0)brass(.016+i*.052,n-12,.273,.21)
      }
      grains(.25,.419,104,4750,.043,.094,1.53)
      break
    case 'stage':
      start(1.32);target=.059;ceiling=.48;room=.122
      noise(0,.53,270,381,.4,.335,.16,.152)
      noise(.102,.47,1780,1580,.19,.29,.26,.12)
      note(0,.44,46,.37,1.43,222,.34,.184)
      for(const [i,n] of [55,62,70,79].entries())brass(.086+i*.108,n,.364,.24)
      note(.42,.64,137,.76,5,47,.043)
      noise(.42,.53,170,331,.39)
      bell(.418,79,.75);bell(.475,86,.44)
      grains(.458,.45,184,3810,.042,.145,2.2)
      break
    case 'vacuum':
      start(2.07);target=.034;room=.016
      noise(0,1.995,141,245,.56,.25,.31,.22)
      noise(0,1.93,663,820,.25,.32,.067,.21)
      noise(.01,1.955,2410,1840,.079,.11,.14,.18)
      note(.016,1.96,45,.28,.18,112,.54,.24)
      note(.05,1.88,101,.15,.263,225,.45,.251)
      for(let j=0;j<15;j++){
        const q=j/15
        noise(q*1.74,.215,560+1210*q,570,.19,.095,.35,.095)
      }
      glug(1.837,120,.56)
      break
    case 'tv':
      start(.618);target=.042;room=.074
      noise(.012,.17,921,1200,.33,.06,1)
      for(const [i,n] of [67,74,76,71].entries()){
        const t=[.004,.126,.185,.294][i]
        brass(t,n,i===3?.241:.109,.58)
        bell(t,n+12,.53,.285)
      }
      note(.289,.244,247,.8,4,62,.015)
      noise(.292,.212,1400,2060,.23)
      break
    case 'radio':
      start(.76);target=.039;room=.11
      grains(.005,.134,77,1450,.018,.21)
      for(const [i,n] of [60,67,64,72].entries()){
        const t=.045+i*.117
        brass(t,n,.226,.414)
        bell(t,n+12,.74,.325)
      }
      break
    case 'space':
      start(1.96);target=.052;room=.134
      noise(.012,1.44,115,171,.72,.563,.11,.66)
      noise(.11,1.193,637,690,.32,.495,.14,.621)
      for(let j=0;j<26;j++)noise(.245+j*.031,.274,302+j*191,349,.146,.11,.22,.123)
      note(.007,1.49,281,.49,1.1,43,.37,.52)
      note(.604,1.197,156,.65,6,41,.08)
      for(const [i,n] of [79,86,91].entries())bell(.75+i*.065,n,.196,1.06)
      break
    case 'gulp':
      start(1.34);target=.069;ceiling=.52;room=.16
      noise(.001,.49,156,147,.42,.092,3.54,.088)
      for(const [i,h] of [169,215,298,413,136,188,308,113].entries()){
        glug(i*.049,h,.43+.37*random())
      }
      note(.263,.535,306,.95,4,77,.031)
      noise(.332,.29,464,461,.48)
      note(.456,.776,121,1.26,5,38,.037)
      glug(.618,77,1.24);glug(.847,310,.53)
      break
    case 'win':
      start(1.956);target=.046;room=.162
      for(const [i,n] of [62,67,71,74,79].entries()){
        const t=i*.128
        brass(t,n,i===4?.88:.223,.45)
        bell(t,n+12,.76,.898)
        if(i===4)for(const h of [55,62,71])brass(t,h,.848,.287)
      }
      noise(.512,1.19,4260,2880,.26)
      grains(.546,.976,173,4900,.083,.15,1.4)
      break
    case 'step':
      start(.369);target=.0136;ceiling=.163;room=.019
      noise(.002,.186,138,178,.53,.017,4)
      noise(.015,.204,875,1430,.276,.037,3)
      grains(.021,.167,108,3900,.012,.417,1.31)
      grains(.063,.21,63,2140,.041,.217,1.87)
      note(.054,.121,580,.1,3,830,.075,.016)
      break
    default:return null
  }
  for(const [lag,g] of [[.021,1],[.044,.66],[.078,.43]]){
    const n=Math.round(lag*RATE)
    for(let i=n;i<x.length;i++)x[i]+=room*g*x[i-n]
  }
  let energy=0
  for(const v of x)energy+=v*v
  const factor=target/(Math.sqrt(energy/x.length)*ceiling)
  const buffer=ctx.createBuffer(1,x.length,RATE)
  const y=buffer.getChannelData(0)
  for(let i=0;i<x.length;i++)y[i]=ceiling*Math.tanh(x[i]*factor)*min(1,(x.length-i)/504)
  return buffer
}

// Generate a few seconds of each running texture once. The last 110 ms are
// folded into the beginning so pitch modulation never exposes a hard seam.
function ambience(ctx,id){
  const n=Math.round([2.31,2.77,3.55,2.81][id]*RATE),fade=Math.round(.11*RATE)
  const data=new Float32Array(n+fade)
  let seed=2117+id*3329
  function noise(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed/2147483648-1
  }
  let rumble=0,middle=0,air=0,dust=0,texture=0,blades=0
  for(let i=0;i<data.length;i++){
    const t=i/RATE,white=noise()
    rumble+=.028*(white-rumble)
    middle+=.106*(white-middle)
    air+=.39*(white-air)
    dust+=.76*(white-dust)
    const grit=dust-air,breath=air-middle
    if(id===0){
      const gust=.76+.12*cos(t*4.2)+.08*sin(t*9.15)
      data[i]=gust*(rumble+.35*(middle-rumble)+.092*breath)
    }else if(id===1){
      // Packed snow compresses under the rolling coat and releases in clumps.
      const ridge=.72+.12*cos(TAU*3.1*t)+.06*sin(TAU*6.2*t)+.05*cos(t*39)
      texture=max(texture*.982,white>.985?noise()**2:0)
      data[i]=ridge*(rumble+.24*(middle-rumble)+.21*grit*texture+.064*breath)+.035*sin(TAU*58*t+1.9*rumble)
    }else if(id===2){
      // Four blades, slightly different levels. The turbine and tail rotor
      // retain their own pitch above the repeated pressure pulses.
      blades+=(20+.126*sin(t*6.14)+.087*sin(t*14.19))/RATE
      const u=blades%1,blade=Math.floor(blades)%4
      const thud=(blade===0?1:blade===2?.76:.56)*exp(-6*u)
      const beat=sin(TAU*(u*3+.48*(1-exp(-11*u))))
      const turbine=.041*sin(TAU*397*t+.84*sin(t*6.1))+.019*cos(TAU*816*t+.61*sin(t*9))
      data[i]=thud*(beat+rumble*3+breath*.38)+.58*rumble+.31*middle+
        .051*sin(TAU*blades*6.872)+turbine
    }else{
      const pulse=.68+.225*cos(TAU*5.7*t+.94*sin(t*6))+.095*sin(t*12)
      data[i]=pulse*(.61*rumble+.56*middle+.19*breath+.08*grit)+
        .032*sin(1030*t+.66*cos(t*18))+.051*sin(507*t+.61*sin(t*23))
    }
  }
  for(let i=0;i<fade;i++){
    const theta=Math.PI*.5*i/fade
    data[i]=data[n+i]*cos(theta)+data[i]*sin(theta)
  }
  // Reject DC and very low rumble, then equalise the four beds by RMS.
  let dc=0,energy=0
  for(let i=n-1304;i<n;i++)dc+=.009*(data[i]-dc)
  for(let i=0;i<n;i++){
    dc+=.009*(data[i]-dc)
    data[i]-=dc
    energy+=data[i]*data[i]
  }
  const b=ctx.createBuffer(1,n,RATE),channel=b.getChannelData(0),scale=.085/Math.sqrt(energy/n)
  for(let i=0;i<n;i++)channel[i]=data[i]*scale
  return b
}

export function createBruits(ctx,out){
  const cache=new Map(),last=new Map()
  const beds=[null,null,null,null]
  function bed(i){return beds[i]??=ambience(ctx,i)}
  function effect(id,v){
    const key=id+v
    if(!cache.has(key))cache.set(key,recording(ctx,id,v))
    return cache.get(key)
  }
  // Take advantage of the story sequence to prepare one future sound at a
  // time. Skipping it is safe, since playback can also build a missing buffer.
  if(typeof window!=='undefined'&&typeof OfflineAudioContext!=='undefined'&&!(ctx instanceof OfflineAudioContext)){
    const schedule=window.requestIdleCallback?fn=>window.requestIdleCallback(fn,{timeout:370}):fn=>setTimeout(fn,110)
    const tasks=['open','spark','slam','door','tv','radio','stage','bonus','vacuum','space','gulp','win'].map(id=>()=>effect(id,0))
    tasks.splice(4,0,...beds.map((_,i)=>()=>bed(i)))
    for(let i=0;i<8;i++){
      tasks.push(()=>effect('grab',i))
      if(i<6)tasks.push(()=>effect('step',i))
    }
    const prepare=()=>{
      if(ctx.state==='closed')return
      tasks.shift()()
      if(tasks.length)schedule(prepare)
    }
    schedule(prepare)
  }
  let layers=null,stride=0,nextStep=0,nextMotion=0
  function play(id,p=0){
    const t=ctx.currentTime
    const v=id==='grab'?Math.round(max(0,min(7,+p||0))):id==='step'?p%6:0
    const minGap=id==='grab'?.043:id==='spark'?.062:.016
    if(t-(last.get(id)??-1)<minGap)return
    last.set(id,t)
    const b=effect(id,v)
    if(!b)return
    const src=ctx.createBufferSource()
    src.buffer=b
    if(id==='step'||id==='grab'||id==='spark'){
      src.playbackRate.value=1+(Math.random()-.5)*(id==='step'?.156:.023)
    }
    const pan=id==='step'?(v%2?.164:-.164):id==='grab'?.25*sin(2.4*v):0
    if(pan&&ctx.createStereoPanner){
      const stereo=ctx.createStereoPanner()
      stereo.pan.value=pan
      src.connect(stereo)
      stereo.connect(out)
      src.onended=()=>{src.disconnect();stereo.disconnect()}
    }else{
      src.connect(out)
      src.onended=()=>src.disconnect()
    }
    src.start()
  }
  function launch(buffer,i){
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    const pan=i===2&&ctx.createStereoPanner?ctx.createStereoPanner():null
    source.buffer=buffer
    source.loop=true
    gain.gain.value=0
    source.connect(gain)
    if(pan){gain.connect(pan);pan.connect(out)}
    else gain.connect(out)
    source.onended=()=>{source.disconnect();gain.disconnect();pan?.disconnect()}
    source.start()
    return {source,gain,pan}
  }
  function motion(v,rolling,fly,wind){
    const now=ctx.currentTime
    if(now<nextMotion)return
    nextMotion=now+.023
    v=unit(v);rolling=unit(rolling);fly=unit(fly);wind=unit(wind)
    if(!layers){
      if(!(v||fly||wind))return
      layers=beds.map((_,i)=>launch(bed(i),i))
    }
    function mix(i,value,rate,lag){
      const layer=layers[i]
      layer.gain.gain.setTargetAtTime(value,now,lag)
      layer.source.playbackRate.setTargetAtTime(rate,now,lag*1.35)
    }
    mix(0,.026+.073*v,.65+.63*v,.12)
    mix(1,rolling*(.034+.127*v),.58+.91*v,.097)
    mix(2,.286*fly,.971+.07*fly+.016*sin(now*.81),.127)
    mix(3,.189*wind,.79+.31*wind+.12*v,.065)
    layers[2].pan?.pan.setTargetAtTime(.57*sin(now*.68),now,.18)
    if(rolling<.54&&v>.035&&now>=nextStep){
      play('step',stride++)
      nextStep=now+.32-.15*v
    }
  }
  function stop(){
    if(!layers)return
    const t=ctx.currentTime
    for(const {source,gain} of layers){
      gain.gain.cancelScheduledValues(t)
      gain.gain.setTargetAtTime(0,t,.014)
      source.stop(t+.094)
    }
    layers=null
    nextMotion=nextStep=0
  }
  return {play,motion,stop}
}
