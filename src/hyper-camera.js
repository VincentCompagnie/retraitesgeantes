import * as T from 'three'
import {waves} from './hyper-rules.js'

// The tactical camera never moves when the shop is being edited. The second
// camera actually travels through the same scene, at the shoppers' height.
export function shopCamera(hud,model,people,settings,onSwitch){
  const lens=new T.PerspectiveCamera(45,1,.07,110)
  const button=hud.querySelector('.hyperCam'),banner=hud.querySelector('.hyperLive')
  const label=button.querySelector('small'),caption=banner.querySelector('b')
  const focus=new T.Vector3(),target=new T.Vector3()
  let mode='',shot=null,seconds=0,hold=0,side=1
  function state(next){
    if(mode!==next)onSwitch(!!next)
    mode=next
    shot=null
    seconds=hold=0
    hud.classList.toggle('hyperClose',!!mode)
    button.setAttribute('aria-pressed',String(!!mode))
    button.title=mode?'Revenir à la vue tactique (C)':'Caméra rapprochée (C)'
    button.setAttribute('aria-label',button.title)
    label.textContent=mode?'Retour':'Caméra'
    banner.hidden=!mode
    if(mode)caption.textContent=mode==='door'?waves[model.wave].title:model.active?'Dans les rayons':'Avant l’ouverture'
  }
  const exit=()=>{if(mode)state('')}
  const toggle=()=>{if(mode)exit();else{state('track');update(0)}}
  const launch=()=>{
    if(mode==='track')caption.textContent='Dans les rayons'
    if(!mode&&settings.motion!==false)state('door')
    if(mode)update(0)
  }
  function resize(){
    lens.aspect=innerWidth/innerHeight
    lens.fov=lens.aspect<.8?68:lens.aspect<1.2?54:46
    lens.updateProjectionMatrix()
    if(mode)update(0)
  }
  function update(dt){
    if(!mode)return
    seconds+=dt
    if(mode==='door'&&(seconds>1.45||!settings.motion)){exit();return}
    const wave=model.wave
    const z=wave===1?4.6:-4.6
    // A view through the sliding doors, pulling back as the first customer
    // comes through. Stay inside the strip where stands cannot be placed.
    const first=people.keys().next().value
    const lead=people.get(first)?.actor.root.position
    if(!lead||(mode==='door'&&seconds<.81&&lead.x<-15.02)){
      const d=lead?lead.x+16.8:0
      lens.position.set(-13.33+Math.min(.88,.77*d),1.25+.29*d,z+(wave===1?-1:1)*(.84+.44*d))
      lens.lookAt(lead?.x??-17.7,(wave===1?1.18:1.39),z)

      return
    }
    hold-=dt
    if(mode==='door'){
      // Cut wide before the runner can reach the lens, even at 2x.
      lens.position.set(lead.x+2.94,3.8+seconds,lead.z+3.35)
      lens.lookAt(lead.x-.24,1.04,lead.z)
      return
    }
    const old=shot
    if(!people.has(shot)||hold<=0){
      const carrier=Array.from(people.keys()).find(m=>m.carry&&!m.wait)
      shot=carrier||first
      hold=2.1
    }
    const entity=people.get(shot)
    if(!entity)return
    side=shot.carry||shot.x>11.2?-1:1
    const title=shot.carry?(shot.target?'Alerte au pack !':'Alerte au frigo !'):'Dans les rayons'
    if(caption.textContent!==title)caption.textContent=title
    target.copy(entity.actor.root.position)
    target.y=1
    if(entity.loot){
      target.x=(target.x+entity.loot.root.position.x)*.5
      target.z=(target.z+entity.loot.root.position.z)*.5
    }
    if(!old||target.distanceToSquared(focus)>22)focus.copy(target)
    else focus.lerp(target,1-Math.exp(-11*dt))
    const portrait=lens.aspect<1
    lens.position.set(focus.x+side*(portrait?2.45:3.26),portrait?4.33:5.03,focus.z+(portrait?2.62:3.15))
    lens.lookAt(focus)
  }
  button.onclick=()=>{button.blur();toggle()}
  banner.onclick=exit
  state('')
  return {exit,launch,toggle,update,resize,get active(){return !!mode},get view(){return mode?lens:undefined}}
}
