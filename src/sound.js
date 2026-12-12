// All assets, including both French voices, are local. Rendering the score
// offline keeps the main thread free for animation on mobile.
const base = './sounds/'
const busLevel = { menu: 0.42, ride: 0.53, defense: 0.54 }

export class AudioGame {
  constructor() {
    this.mode = 'off'
    this.buffers = new Map()
    this.last = {}
    this.nextVoice = 0
    this.muted = this.paused = false
  }

  unlock() {
    const Context = window.AudioContext || window.webkitAudioContext
    if (!Context || this.paused) return
    if (!this.ctx) {
      try { this.ctx = new Context({latencyHint: 'interactive'}) }
      catch { return }
      const c = this.ctx
      this.master = c.createGain()
      this.master.gain.value = this.muted ? 0 : .82
      this.master.connect(c.destination)
      this.score = c.createGain()
      this.score.connect(this.master)
      this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate)
      const n = this.noise.getChannelData(0)
      for (let i=0; i<n.length; i++) n[i] = Math.random()*2 - 1
      this.loadMusic()
      fetch(base+'voix.json').then(r=>r.json()).then(cues=>{this.cues=cues}).catch(()=>{})
      this.load('voix').then(buf=>{this.voices=buf})
    }
    if (this.ctx.state!=='running') this.ctx.resume().catch(()=>{})
  }

  load(name) {
    if (!this.buffers.has(name)) {
      const promise = fetch(base+name+'.mp3')
        .then(r=>r.arrayBuffer()).then(raw=>this.ctx.decodeAudioData(raw))
        .catch(()=>{this.buffers.delete(name); return null})
      this.buffers.set(name,promise)
    }
    return this.buffers.get(name)
  }

  music(mode) {
    if (this.mode === mode) return
    this.mode = mode
    this.loadMusic()
  }

  async loadMusic() {
    const c = this.ctx, mode = this.mode
    if (!c) return
    if (this.track) {
      this.track.envelope.gain.setTargetAtTime(0,c.currentTime,.065)
      this.track.player.stop(c.currentTime+.4)
      this.track = null
    }
    if (!busLevel[mode]) return
    const buffer = await this.load(mode)
    if (!buffer || this.mode !== mode || this.track) return
    const player = c.createBufferSource(), envelope = c.createGain()
    player.buffer = buffer
    player.loop = true
    player.connect(envelope).connect(this.score)
    envelope.gain.value = 0
    envelope.gain.linearRampToValueAtTime(busLevel[mode],c.currentTime+.15)
    player.start()
    this.track = {player,envelope}
  }

  mute(on) {
    this.muted = on
    if (!this.ctx) return
    this.master.gain.value = on ? 0 : .82
    if (on) this.stopVoice()
  }

  pause(on) {
    this.paused = on
    if (!this.ctx) return
    if (on) {
      this.stopVoice()
      this.ctx.suspend().catch(()=>{})
    }
    else this.ctx.resume().catch(()=>{})
  }

  stopVoice() {
    if (this.utterance) window.speechSynthesis?.cancel()
    this.utterance = null
    this.voice?.stop()
    this.voice = null
    this.nextVoice = 0
    if (this.score) {
      this.score.gain.cancelScheduledValues(this.ctx.currentTime)
      this.score.gain.value = 1
    }
  }

  speak(text,variant=0) {
    const c = this.ctx
    if (!c || this.muted || this.paused || c.currentTime<this.nextVoice || !text) return
    const index = Math.abs(Math.round(variant))%2 || 0
    const cue = this.cues?.[text.replace(/[ !?.]+$/u,'')]?.[index]
    const now = c.currentTime
    let duration
    if (cue && this.voices) {
      const player = c.createBufferSource()
      player.buffer = this.voices
      player.connect(this.master)
      player.playbackRate.value = 1 + .03*Math.sin(variant*2.7 + now)
      duration = cue[1] / player.playbackRate.value
      player.start(now,cue[0],cue[1])
      this.voice = player
      player.onended = ()=>{if (this.voice===player) this.voice=null}
    } else {
      // Only local French voices. No network speech provider or English default.
      const speech = window.speechSynthesis
      if (!speech || speech.speaking || !window.SpeechSynthesisUtterance) return
      const voices = speech.getVoices().filter(v=>v.localService && /^fr[-_]/i.test(v.lang))
      if (!voices.length) return
      const u = new SpeechSynthesisUtterance(text)
      u.voice = voices[index%voices.length]
      u.lang = u.voice.lang
      u.pitch = index ? 1.08 : .88
      u.rate = 1.08
      u.volume = .7
      this.utterance = u
      u.onend = u.onerror = ()=>{ if (this.utterance===u) this.utterance=null }
      speech.speak(u)
      duration = 2.2
    }
    this.nextVoice = now + duration + .26
    this.score.gain.cancelScheduledValues(now)
    this.score.gain.setTargetAtTime(.42,now,.04)
    this.score.gain.setTargetAtTime(1,now+duration,.12)
  }

  play(name) {
    const c = this.ctx
    if (!c || this.muted || this.paused) return
    const now = c.currentTime
    if (now-this.last[name] < (name==='pulse' ? .13 : .05)) return
    this.last[name] = now
    // Filtered paper and air sounds use the same envelope as tonal effects.
    const note = (type,pitch,end,len,amp,delay=0,attack=.004,sustain=0) => {
      const t = now+delay
      const air = type==='noise'
      const osc = air ? c.createBufferSource() : c.createOscillator()
      const band = air ? c.createBiquadFilter() : osc
      if (air) {
        osc.buffer = this.noise
        band.type = 'bandpass'
        band.Q.value = .8
        osc.connect(band)
      } else osc.type = type
      band.frequency.setValueAtTime(pitch,t)
      band.frequency.exponentialRampToValueAtTime(end,t+len)
      const vol = c.createGain()
      vol.gain.setValueAtTime(0,t)
      vol.gain.linearRampToValueAtTime(amp,t+attack)
      vol.gain.linearRampToValueAtTime(.95*amp,t+attack+sustain)
      vol.gain.exponentialRampToValueAtTime(.0001,t+len)
      band.connect(vol).connect(this.master)
      osc.start(t)
      osc.stop(t+len+.01)
    }
    const chime = (base,delay,amp=.13) => {
      note('sine',base,base,.62,amp,delay)
      note('sine',base*2.02,base*2.02,.32,amp*.33,delay)
      note('sine',base*3.13,base*3.13,.21,amp*.16,delay)
    }
    switch (name) {
      case 'click':
        note('triangle',920,540,.095,.15)
        note('noise',2900,860,.053,.08)
        break
      case 'bell':
        chime(1450,0,.115)
        chime(1443,.106,.1)
        note('noise',4700,2000,.08,.13)
        break
      case 'throw':
        note('noise',5200,530,.27,.25,0,.045)
        note('noise',800,2500,.16,.13,.057,.023)
        note('sine',545,210,.16,.048)
        break
      case 'deliver':
        chime(880,0)
        chime(1318,.078)
        note('triangle',440,440,.17,.1)
        break
      case 'hit':
        note('noise',4200,190,.41,.42,0,.005,.014)
        note('sine',180,49,.46,.39,0,.007,.022)
        note('triangle',320,100,.32,.16,.055)
        note('noise',1700,530,.31,.16,.105)
        break
      case 'boost':
        note('noise',490,3220,.72,.24,0,.23,.04)
        note('triangle',92,540,.74,.15,0,.085,.24)
        note('sine',185,1090,.76,.065,.036,.16,.16)
        break
      case 'horn':
        for (const p of [369,440]) {
          note('sawtooth',p,p*.96,.17,.052,0,.02,.061)
          note('sawtooth',p,p*.93,.36,.065,.185,.021,.18)
        }
        break
      case 'place':
        note('sine',240,85,.21,.3)
        note('noise',890,430,.18,.19)
        chime(740,.04,.12)
        break
      case 'pulse':
        note('triangle',720,164,.18,.078)
        note('sine',260,84,.125,.11)
        break
      case 'cut':
        note('noise',650,3800,.32,.3,0,.026)
        note('sawtooth',296,98,.42,.074,0,.006,.11)
        note('triangle',146,49,.48,.19,.04,.018,.1)
        break
      case 'wave':
        for (const p of [196,294,392]) {
          note('triangle',p,p,.24,.14,0,.02,.085)
          note('triangle',p*1.12,p*1.12,.68,.14,.22,.025,.22)
        }
        note('sine',130,55,.47,.3,.22)
        break
      case 'win':
        ;[392,494,587,784,988,1175,1568].forEach((p,i)=>{
          chime(p,.104*i)
          note('triangle',p/2,p/2,.72,.12,.104*i,.008,.088)
        })
        break
      case 'lose':
        ;[330,311,294,247].forEach((p,i)=>{
          const length = i===3 ? 1.25 : .31
          note('triangle',p,p*.96,length,.24,.28*i,.026,length*.58)
          note('sawtooth',p/2,p*.48,length,.074,.28*i,.035,length*.5)
        })
        break
    }
  }
}
