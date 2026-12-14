// Music, voices and foley are rendered locally. The real-time graph only has
// to move the sound sources and mix the layers, even during a crowded wave.
// Plesk can deny public JSON downloads. Vite compiles all cue points into
// the game bundle, so a valid MP3 never depends on a second HTTP request.
import voiceCues from './cues/voix.json'
import effectCues from './cues/effects.json'
import duelCues from './cues/duel.json'

const base = './sounds/'
const voiceVersion='?v=eleven5'
const busLevel = {menu:.42, ride:.53, defense:.54, boss:.54, downhill:.53, dance:.63, terminal:.46,loto:.47,buffet:.49,valises:.49,hyper:.49}
const routes = ['ride','ride-rain','ride-snow']
const skies = ['sun','rain','snow']
const wheels = ['motor','cassette','tyres','wind']
const interval = {pulse:.13,coffee:.16,bingo:.18,radio:.2,brake:.6,horn:.64,near:.32,pass:.4}
const unit = v=>Math.max(0,Math.min(1,Number(v)||0))
const signed = v=>Math.max(-1,Math.min(1,Number(v)||0))
const set = (p,v,t,lag=.055)=>p.setTargetAtTime(v,t,lag)

function bus(context,destination,level=1) {
  const node=context.createGain()
  node.gain.value=level
  node.connect(destination)
  return node
}

export class AudioGame {
  constructor() {
    this.mode='off'
    this.region=0
    this.mixLevels={music:1,sfx:1,voices:1}
    this.cues=voiceCues
    this.sounds=effectCues
    this.duelCues=duelCues
    this.buffers=new Map()
    this.last={}
    this.nextVoice=0
    this.muted=this.paused=false
  }

  unlock() {
    const Context=window.AudioContext||window.webkitAudioContext
    if (!Context || this.paused) return
    if (!this.ctx) {
      try {this.ctx=new Context({latencyHint:'interactive'})}
      catch {return}
      const c=this.ctx
      // On phones, avoid expanding the mostly 24/32 kHz assets to the
      // hardware mix rate until playback. The offline context only decodes.
      if ((navigator.deviceMemory<=4 || matchMedia('(pointer:coarse)').matches || c.sampleRate>48000)
          && window.OfflineAudioContext) {
        try { this.decoder=new OfflineAudioContext(2,1,32000) }
        catch { this.decoder=null }
      }
      // A soft knee catches overlapping tower hits, without pumping the
      // voice or boosting quiet passages.
      const ceiling=c.createWaveShaper()
      ceiling.curve=Float32Array.from({length:4097},(_,i)=>{
        const x=i/2048-1
        return Math.abs(x)<.68 ? x : Math.sign(x)*(.68+.28*Math.tanh((Math.abs(x)-.68)/.28))
      })
      ceiling.connect(c.destination)
      this.master=bus(c,ceiling,this.muted ? 0 : .82)
      this.channels={}
      for (const [k,v] of Object.entries(this.mixLevels)) this.channels[k]=bus(c,this.master,v)
      this.score=bus(c,this.channels.music)
      this.outdoors=bus(c,this.channels.sfx)
      this.loadVoices()
      this.load('effects').then(buffer=>{this.effects=buffer})
      this.beginScene()
    }
    if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{})
  }

  load(name) {
    if (!this.buffers.has(name)) {
      const version=name==='voix'||name==='market'||name.startsWith('dispatch-') ? voiceVersion : ''
      const promise=fetch(base+name+'.mp3'+version)
        .then(r=>r.ok ? r.arrayBuffer() : Promise.reject())
        .then(raw=>this.decoder
          ? this.decoder.decodeAudioData(raw.slice(0)).catch(()=>this.ctx.decodeAudioData(raw))
          : this.ctx.decodeAudioData(raw))
        .catch(()=>{
          if(this.buffers.get(name)===promise)this.buffers.delete(name)
          return null
        })
      this.buffers.set(name,promise)
    }
    return this.buffers.get(name)
  }

  loadVoices() {
    // load() coalesces in-flight requests and drops failed downloads. Reuse
    // the same bank for conversations and the five voices on the bingo card.
    if(!this.voices && !this.loadingVoices) {
      this.loadingVoices=true
      this.voiceReady=this.load('voix').then(buffer=>{
        this.voices=buffer
        this.loadingVoices=false
      })
    }
    return this.voiceReady
  }

  mix(levels={}) {
    for(const k of Object.keys(this.mixLevels)) {
      if(levels[k]===undefined)continue
      const value=unit(levels[k])
      this.mixLevels[k]=value
      if(!this.ctx)continue
      const gain=this.channels[k].gain
      gain.cancelScheduledValues(this.ctx.currentTime)
      if(value===0)gain.value=0
      else set(gain,value,this.ctx.currentTime,.012)
      if(k==='voices' && value===0){this.stopVoice();this.endReplay()}
    }
  }

  mute(on) {
    this.muted=on
    if(!this.ctx)return
    this.master.gain.value=on ? 0 : .82
    if(on){this.stopVoice();this.endReplay()}
  }

  pause(on) {
    this.paused=on
    if(!this.ctx)return
    if(on){
      this.stopVoice()
      this.ctx.suspend().catch(()=>{})
    } else this.ctx.resume().catch(()=>{})
  }

  level(n) {this.region=Math.max(0,Math.min(2,Math.trunc(n)||0))}

  music(mode) {
    if(this.mode===mode && this.scene?.region===this.region)return
    this.mode=mode
    if(this.ctx)this.beginScene()
  }

  beginScene() {
    const c=this.ctx,mode=this.mode,region=this.region
    const now=c.currentTime
    this.stopVoice()
    for(const layer of Object.values(this.scene?.layers||{})){
      layer.envelope.gain.cancelScheduledValues(now)
      set(layer.envelope.gain,0,now,.057)
      layer.player.stop(now+.36)
    }
    this.last={}
    const scene=this.scene={mode,region,layers:{},heat:0,speed:0,elapsed:0,chain:0}
    this.track=null
    const escape=mode==='downhill',ride=mode==='ride'||escape,defense=mode==='defense',boss=mode==='boss'
    const theme=mode==='dance'?'bal-'+region:escape?'descente':ride?routes[region]:boss?'boss-fight':mode
    const keep=new Set(['voix','effects',theme])
    if(boss){
      keep.add('duel')
      if(!this.duelBank)this.load('duel').then(buffer=>{this.duelBank=buffer})
    }
    if(ride||defense||boss)keep.add('market').add(skies[region])
    if(ride&&!escape)keep.add('dispatch-'+region)
    if(ride||boss)wheels.forEach(k=>keep.add(k))
    if(defense)keep.add('tension')
    // Keep only this scene's decoded audio. A full campaign should not retain
    // all six scores, three sets of weather and the four bicycle loops.
    for(const k of this.buffers.keys())if(!keep.has(k))this.buffers.delete(k)
    if(!busLevel[mode])return
    if(this.mixLevels.voices && !this.muted)this.loadVoices()

    const themeReady=this.layer(scene,theme,this.score,busLevel[mode])
    themeReady.then(track=>{if(scene===this.scene)this.track=track})
    if(!ride&&!defense&&!boss)return
    this.layer(scene,'market',this.outdoors,ride ? .076 : .117)
    this.layer(scene,skies[region],this.outdoors,[.109,.158,.131][region])
    if(ride||boss){
      for(const source of wheels)this.layer(scene,source,this.outdoors,0,true)
      if(boss||escape)return
      this.load('dispatch-'+region).then(buffer=>{
        if(!buffer||this.scene!==scene||this.pendingVoice||c.currentTime-now>1.3||!this.canSpeak())return
        this.dialogue(buffer,0,buffer.duration,1,.6,true)
      })
    } else {
      // The late-wave stem joins at the precise sample of the march, even
      // when the second download arrives a few measures later.
      this.load('tension')
      themeReady.then(track=>{
        if(track && scene===this.scene)this.layer(scene,'tension',this.score,0,false,track.start)
      })
    }
  }

  async layer(scene,name,destination,gain,steer=false,sync=null) {
    const buffer=await this.load(name)
    if(!buffer||this.scene!==scene)return null
    const c=this.ctx, start=c.currentTime+.012
    const player=c.createBufferSource(), envelope=bus(c,destination,0)
    const pan=steer&&c.createStereoPanner ? c.createStereoPanner() : null
    player.buffer=buffer
    player.loop=scene.mode!=='dance'
    if(pan)player.connect(pan).connect(envelope)
    else player.connect(envelope)
    const layer=scene.layers[name]={player,envelope,pan,start}
    player.start(start,sync===null?0:(start-sync)%buffer.duration)
    set(envelope.gain,gain,c.currentTime,.09)
    if(scene.mode==='defense')this.balanceWave(scene,c.currentTime)
    return layer
  }

  balanceWave(scene,now) {
    const {defense,tension,market}=scene.layers, v=scene.heat
    if(defense)set(defense.envelope.gain,busLevel.defense*(1-.18*v),now,.3)
    if(tension)set(tension.envelope.gain,.364*v,now,.22)
    if(market)set(market.envelope.gain,.113+.091*v,now,.45)
  }

  intensity(value) {
    const s=this.scene,v=unit(value)
    if(s?.mode!=='defense'||Math.abs(s.heat-v)<.006)return
    s.heat=v
    this.balanceWave(s,this.ctx.currentTime)
  }

  ride(dt,speed,steer,boost) {
    const s=this.scene
    if(!s||!['ride','boss','downhill'].includes(s.mode)||this.paused)return
    // Limit parameter traffic on fast displays. Interpolate on the audio
    // clock, so a stuttering video frame never produces a pitch step.
    s.elapsed+=Math.max(.001,dt||0)
    if(s.elapsed<.035)return
    const now=this.ctx.currentTime,v=unit(speed/13.5), turn=signed(steer)
    const coast=unit((s.speed-speed)/s.elapsed/9), force=unit((speed-s.speed)/s.elapsed/8)
    s.speed=speed
    s.elapsed=0
    const turbo=boost?1:0
    const drive=(key,rate,vol,pan)=>{
      const layer=s.layers[key]
      if(!layer)return
      set(layer.player.playbackRate,rate,now,.078)
      set(layer.envelope.gain,vol,now,.076)
      if(layer.pan)set(layer.pan.pan,pan,now,.081)
    }
    drive('motor',.43+1.12*v+.045*turbo,v*(.099+.052*turbo+.03*force)*(1-.69*coast),turn*.15)
    drive('cassette',.24+1.42*v,v*(.052+.14*coast),.21+turn*.12)
    drive('tyres',.43+v,v*(.157+.078*Math.abs(turn)+.084*coast),turn*.27)
    drive('wind',.59+.69*v,v*(.059+.119*v+.064*turbo),-turn*.44)
  }

  stopVoice() {
    this.pendingVoice=null
    this.voice?.stop()
    this.voice=null
    this.nextVoice=0
    if(this.ctx)for(const node of [this.score,this.outdoors]){
      node.gain.cancelScheduledValues(this.ctx.currentTime)
      node.gain.setValueAtTime(1,this.ctx.currentTime)
    }
  }

  canSpeak(){
    return this.ctx && !this.muted && !this.paused && this.mixLevels.voices>0 &&
      this.ctx.currentTime>=this.nextVoice
  }

  duck(duration) {
    const now=this.ctx.currentTime
    this.nextVoice=now+duration+.17
    for(const node of [this.score,this.outdoors]){
      node.gain.cancelScheduledValues(now)
      set(node.gain,node===this.score ? .42 : .51,now,.036)
      set(node.gain,1,now+duration,.124)
    }
  }

  dialogue(buffer,offset,length,rate,volume=1,dispatch=false){
    const c=this.ctx,player=c.createBufferSource()
    player.buffer=buffer
    player.connect(bus(c,this.channels.voices,volume))
    player.playbackRate.value=rate
    player.start(c.currentTime,offset,length)
    this.voice=player
    player.onended=()=>{if(this.voice===player)this.voice=null}
    this.duck(length/rate)
    if(dispatch)this.nextVoice=0 // The first resident always takes priority.
  }

  endReplay(){
    this.replayId=(this.replayId||0)+1
    this.replayPlayer?.stop()
    this.replayPlayer=null
    if(this.replayContext){
      this.replayContext.close().catch(()=>{})
      this.replayContext=null
    }
  }

  async replay(text,variant=0){
    this.endReplay()
    if(this.muted||!this.mixLevels.voices)return 0
    if(!this.ctx)this.unlock()
    if(!this.ctx)return 0
    const id=this.replayId
    // A separate short-lived audio graph leaves the game and its music frozen.
    const c=this.paused?(this.replayContext=new (window.AudioContext||window.webkitAudioContext)()):this.ctx
    if(c.state!=='running')await c.resume()
    await this.loadVoices()
    const cue=this.cues?.[text]?.[variant]
    if(!cue||!this.voices||this.replayId!==id||this.muted)return 0
    const player=c.createBufferSource()
    this.replayPlayer=player
    player.buffer=this.voices
    player.connect(bus(c,c.destination,.8*this.mixLevels.voices))
    player.start(c.currentTime,cue[0],cue[1])
    player.onended=()=>{if(this.replayId===id)this.endReplay()}
    return cue[1]
  }

  speak(text,variant=0,onDelayedStart) {
    if(!this.canSpeak()||!text)return
    const cue=this.cues[text]?.[variant]
    if(!cue)return
    const [offset,length]=cue
    if(this.voice||this.pendingVoice)this.stopVoice()
    if(this.voices) {
      this.dialogue(this.voices,offset,length,1)
    } else {
      // Only a matching ElevenLabs take may play. If the file arrives late,
      // keep the caption and never read an old line over the next scene.
      const request=this.pendingVoice={until:this.ctx.currentTime+1.6}
      this.loadVoices().then(()=>{
        if(this.pendingVoice!==request)return
        this.pendingVoice=null
        if(!this.voices||this.ctx.currentTime>request.until||!this.canSpeak())return
        this.dialogue(this.voices,offset,length,1)
        onDelayedStart?.(length)
      })
    }
    return length
  }

  play(name,pan=0) {
    const c=this.ctx
    if(!c||this.muted||this.paused||!this.mixLevels.sfx)return
    const now=c.currentTime
    if(now-this.last[name]<(interval[name]||.05))return
    if(name==='perfect')this.scene.chain=now-this.last.perfect<3.12 ? Math.min(4,this.scene.chain+1) : 0
    if(name==='hit'||name==='deliver')delete this.last.perfect
    this.last[name]=now
    const duel=this.mode==='boss'&&this.duelBank&&this.duelCues?.[name]
    const cue=duel||this.sounds?.[name]
    if(!cue||(!duel&&!this.effects)){
      // A short confirmation while the first asset bank is still in flight.
      if(name==='click'||name==='bell'||name==='countdown'){
        const osc=c.createOscillator(),gain=bus(c,this.channels.sfx,.122)
        osc.frequency.value=name==='bell'?1430:860
        gain.gain.exponentialRampToValueAtTime(.0001,now+.103)
        osc.connect(gain);osc.start(now);osc.stop(now+.11)
      }
      return
    }
    const player=c.createBufferSource()
    player.buffer=duel?this.duelBank:this.effects
    if(name==='throw'||name==='hit'||interval[name])player.playbackRate.value=.961+Math.random()*.078
    // The reward flourish climbs D-E-F-G-A for consecutive perfect deliveries.
    if(name==='perfect')player.playbackRate.value=2**([0,2,3,5,7][this.scene.chain]/12)
    if(pan && c.createStereoPanner){
      const p=c.createStereoPanner(),side=signed(pan)
      player.connect(p).connect(this.channels.sfx)
      if(name==='pass'||name==='near'||name==='throw'){
        p.pan.setValueAtTime(side*.21,now)
        p.pan.linearRampToValueAtTime(side,now+cue[1]*.365)
        p.pan.linearRampToValueAtTime(side*.68,now+cue[1])
      } else p.pan.value=side
    } else player.connect(this.channels.sfx)
    player.start(now,cue[0],cue[1])
  }
}
