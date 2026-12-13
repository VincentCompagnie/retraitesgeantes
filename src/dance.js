import {createStage} from './render.js'
import {ballroom} from './ballroom.js'
import {dancers} from './dancers.js'
import {icon,refreshIcons} from './icons.js'
import './dance.css'

const tracks=[
  {name:'Le slow des impôts',bpm:108,bars:['L.R.L.R.','LLR.RRL.','LRU.RLU.','LLR.RRL.','RUL.LUR.','LRL.RLR.','LLR.RRU.']},
  {name:'Disco Biscottes',bpm:120,bars:['LRU.RLU.','LLRRULU.','RRLLURU.','LRULRLU.','LRRLURU.','RULLRUL.','LURLRUU.']},
  {name:'Panique au thé dansant',bpm:132,bars:['LLRRULRU','RRLLURLU','LURLRUUL','RUULRLRU','LLURLRRU','RRULRLLU','LURULRUU']}
]
const moves={
  L:{key:'ArrowLeft',arrow:'arrow-left',label:'Gauche',pose:-1},
  U:{key:'Space',arrow:'arrow-up',label:'Bras en l’air',pose:2},
  R:{key:'ArrowRight',arrow:'arrow-right',label:'Droite',pose:1}
}
const bindings={ArrowLeft:'L',KeyQ:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyZ:'U',KeyW:'U',Space:'U'}
const opening=8, length=64

// Seven eight-count phrases follow the band's two-bar introduction.
export function danceChart(level){
  const notes=[]
  Array.from(tracks[level].bars.join('')).forEach((letter,i)=>{
    if(moves[letter])notes.push({beat:opening+i,code:moves[letter].key})
  })
  return notes
}

export function createDance(api){
  const {hud,level,settings={},sound={},pad}=api
  const stage=createStage(false,level,settings)
  const {camera}=stage
  const hall=ballroom(stage,level),actors=dancers(stage,level)
  const track=tracks[level],period=60/track.bpm
  const notes=danceChart(level),goal=notes.length/2
  // At 132 BPM adjacent windows still leave a gap between adjacent steps.
  const windowSec=[.21,.20,.19][level],perfect=.09
  const $=selector=>hud.querySelector(selector)
  const circles=Object.entries(moves).map(([id,m])=>
    '<button class="step'+id+'" data-key="'+m.key+'" aria-label="'+m.label+'">'+
      icon(m.arrow)+'<span>'+m.label+'</span></button>').join('')
  hud.innerHTML=`
    <div class="danceShade"></div>
    <div class="danceScore"><div><strong>0</strong> pts</div><span>Série ×0</span></div>
    <div class="danceInfo">
      <div class="song"><span class="songTitle">${icon('headphones')}${track.name}</span>
      <span class="tempo">${track.bpm} BPM</span></div>
      <div class="danceMeter"><span></span></div>
      <div class="danceGoal"><span>Objectif</span><strong>0 / ${goal} pas</strong></div>
    </div>
    <div class="danceDeck">
      <div class="danceLane">
        <div class="danceHint"></div>
        <div class="danceZone"></div>
        <div class="danceRoad">
          <div class="beatMarks">${'<i></i>'.repeat(9)}</div>
          ${notes.map(({beat,code})=>'<div class="danceNote step'+bindings[code]+'" data-beat="'+beat+'" data-code="'+code+'" hidden><b>'+icon(moves[bindings[code]].arrow)+'</b></div>').join('')}
        </div>
        <div class="danceTarget">${icon('check')}${icon('x')}</div>
        <div class="danceBurst">${Array.from({length:12},(_,i)=>'<i style="--ray:'+30*i+'deg"></i>').join('')}</div>
      </div>
      <div class="danceButtons">${circles}</div>
    </div>`
  refreshIcons()
  const lane=$('.danceLane'),target=$('.danceTarget'),hint=$('.danceHint'),burst=$('.danceBurst')
  const points=$('.danceScore strong'),streakLabel=$('.danceScore span')
  const gauge=$('.danceMeter span'),goalText=$('.danceGoal strong'),goalLabel=$('.danceGoal span')
  const marks=$('.beatMarks'),buttons=Array.from(hud.querySelectorAll('.danceButtons button'))
  const nodes=Array.from(hud.querySelectorAll('.danceNote'))
  let elapsed=0,waiting=0,beat=0,next=0,hits=0,combo=0,best=0,score=0,move=0
  let clock='waiting',done=false,power=0,poseUntil=0,feedbackUntil=0,holdUntil=0,lastPad
  let preview=5

  function view(){
    const moving=settings.motion!==false
    const sway=moving?Math.sin(beat*Math.PI/8)*.13:0
    const distance=4.55+(moving ? .09*Math.cos(beat*Math.PI/4)-.08*power : 0)
    camera.position.set(sway,1.35,distance)
    camera.lookAt(0,.82,0)
    const fov=camera.aspect<1?Math.min(67,43+27*(1-camera.aspect)):43
    if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
    camera.updateMatrixWorld()
  }
  function resize(){
    stage.resize()
    preview=innerWidth<530?4:5
    view()
  }

  // The actual source start includes both decoding and the Web Audio
  // scheduling delay. Suspending the context in pause freezes this clock.
  function musicTime(){
    const start=sound.track?.start,now=sound.ctx?.currentTime
    if((sound.mode&&sound.mode!=='dance')||!Number.isFinite(start)||!Number.isFinite(now))return null
    return Math.max(0,now-start)
  }
  function sync(dt){
    if(clock==='waiting'){
      waiting+=dt
      if(musicTime()!==null&&sound.ctx.state!=='suspended')clock='music'
      else if(!sound.ctx||waiting>=2)clock='local'
    }
    if(clock==='music'){
      const t=musicTime()
      if(t===null)clock='local'
      else elapsed=t
    }
    if(clock==='local')elapsed+=dt
    beat=elapsed/period
  }

  function show(text,tone){
    if(hint.textContent!==text)hint.textContent=text
    hint.dataset.tone=tone
    hint.hidden=!text
  }
  function feedback(label,tone){
    feedbackUntil=elapsed+.38
    target.dataset.tone=tone
    show(label,tone)
    if(tone==='perfect'&&settings.motion!==false){
      for(const effect of burst.getAnimations({subtree:true}))effect.cancel()
      burst.animate([{opacity:1,transform:'scale(.64)'},{opacity:0,transform:'scale(1.7)'}],
        {duration:355,easing:'ease-out'})
    }
  }
  function resolve(ok,exact=false){
    nodes[next++].hidden=true
    if(ok){
      combo++;hits++
      best=Math.max(best,combo)
      score+=(exact?30:20)+Math.min(10,combo-1)
      power=exact?1:.8
      points.textContent=score.toLocaleString('fr-FR')
      gauge.style.width=Math.min(100,hits/goal*100)+'%'
      goalText.textContent=hits+' / '+(hits>=goal?notes.length:goal)+' pas'
      if(hits===goal){
        goalLabel.textContent='Atteint !'
        $('.danceInfo').classList.add('qualified')
      }
      sound.play?.(hits===goal?'perfect':combo%8===0?'pickup':'click')
      api.rumble?.(exact?38:20,exact ? .24 : .12)
      feedback(hits===goal?'Objectif atteint !':exact?'Parfait !':'Bien !',exact?'perfect':'good')
    }else{
      combo=0
      feedback('Raté !','miss')
    }
    streakLabel.textContent='Série ×'+combo
    streakLabel.classList.toggle('onFire',combo>=8)
  }
  function expire(now){
    while(next<notes.length&&now-notes[next].beat*period>windowSec)resolve(false)
  }
  function handle(code){
    const id=bindings[code]
    if(!id||done)return
    const input=clock==='music'?(musicTime()??elapsed):elapsed
    const m=moves[id]
    move=m.pose;poseUntil=input+.8*period;holdUntil=input+.14
    for(const button of buttons)button.classList.toggle('pressed',button.dataset.key===m.key)
    expire(input)
    if(next===notes.length)return
    const note=notes[next],gap=Math.abs(input-note.beat*period)
    if(gap<=windowSec)resolve(note.code===m.key,gap<=perfect)
    else if(input>=opening*period&&input>feedbackUntil)feedback('Trop tôt','early')
  }
  for(const button of buttons){
    button.onpointerdown=e=>{e.preventDefault();handle(button.dataset.key)}
    // Keyboard activation and assistive-technology clicks lack a pointer event.
    button.onclick=e=>{if(e.detail===0)handle(button.dataset.key)}
  }

  function drawHUD(){
    const phase=beat-Math.floor(beat)
    const pulse=settings.motion===false?0:(1-phase)**3
    target.style.setProperty('--pulse',pulse)
    const distance=80/preview
    marks.style.transform='translateX('+(-phase*distance)+'%)'
    marks.style.setProperty('--step',distance+'%')
    for(let i=next;i<notes.length;i++){
      const delta=notes[i].beat-beat
      if(delta>preview+1)break
      const node=nodes[i]
      node.hidden=false
      node.style.transform='translateX('+(delta*distance)+'%)'
      node.classList.toggle('inTime',Math.abs(delta*period)<=windowSec)
    }
    lane.classList.toggle('catchable',next<notes.length&&Math.abs(notes[next].beat-beat)*period<=windowSec)
    if(elapsed>=holdUntil)for(const button of buttons)button.classList.remove('pressed')
    if(elapsed>=feedbackUntil){
      target.dataset.tone=''
      if(beat<4)show('Appuyez quand la flèche entre dans le cercle','guide')
      else if(beat<opening)show(String(Math.ceil(opening-beat)),'count')
      else show('','')
    }
    if(lastPad!==!!pad?.active){
      lastPad=!!pad?.active
      $('.danceButtons .stepU span').textContent=lastPad?'✕ / A':matchMedia('(pointer:coarse)').matches?'Bras en l’air':'Espace'
    }
  }
  function update(dt){
    if(done)return
    sync(dt)
    expire(elapsed)
    power=Math.max(0,power-dt*3)
    if(elapsed>=poseUntil)move=0
    drawHUD()
    hall.update(beat,power)
    actors.update(beat,move,power)
    view()
    if(beat>=length){
      done=true
      api.end(hits>=goal,{danceHits:hits,danceTotal:notes.length,danceCombo:best,danceBonus:score})
    }
  }
  resize()
  drawHUD()
  hall.update(0,0)
  actors.update(0,0,0)
  return {...stage,update,resize,handle,dispose(){
    done=true
    for(const effect of burst.getAnimations({subtree:true}))effect.cancel()
    actors.dispose();hall.dispose();stage.dispose()
  }}
}
