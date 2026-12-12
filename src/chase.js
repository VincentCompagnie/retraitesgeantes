import * as T from 'three'
import {enemy} from './render.js'

// A short live shot with the actual actors. The camera tracks backwards
// ahead of the peloton in the same village as the delivery route.
export function chase(stage,hud,config,level){
  const {scene,camera,hero}=stage
  let time=0
  const fog=[scene.fog.near,scene.fog.far]
  const duration=3.25
  const key=new T.DirectionalLight(0xffe6cc,level===2?.84:1.52)
  key.position.set(6,5,-4)
  scene.add(key)
  const runners=[
    ['scooter',-1.28,1.22],['foot',1.18,1.53],['hunter',-2.52,2.1],['walker',2.45,2.38],
    ['car',1.22,5.27],['foot',-1.32,4.52],['scooter',-3.46,4.92],['foot',3.65,4.32]
  ].map(([kind,x,z],i)=>{
    const actor=enemy(kind,i<5?0:1)
    actor.root.rotation.y=Math.PI
    scene.add(actor.root)
    return {actor,x,z}
  })
  const note=document.createElement('button')
  note.className='intro'
  note.setAttribute('aria-label','Passer la poursuite')
  note.innerHTML='<span><small>Étape 0'+(level+1)+' / 03</small>'+config.name+'</span><b>Passer</b>'
  hud.classList.add('starting')
  hud.append(note)
  note.onclick=()=>time=duration
  const baseFov=camera.fov
  function update(dt){
    time+=dt
    if(time>=duration){
      key.removeFromParent()
      for(const r of runners)r.actor.root.removeFromParent()
      hud.classList.remove('starting');note.remove()
      camera.fov=baseFov;camera.updateProjectionMatrix()
      ;[scene.fog.near,scene.fog.far]=fog
      return false
    }
    const progress=time/duration,z=(1-progress)*10.8-100
    const small=camera.aspect<.94
    stage.moveLight(-z)
    scene.fog.near=11;scene.fog.far=67
    hero.root.position.set(.13*Math.sin(time*3),.03,z)
    hero.update(dt,4.3,.14*Math.cos(time*3))
    for(const [i,r] of runners.entries()){
      r.actor.root.position.set(r.x+.08*Math.sin(i+time*3),.03,z+r.z+(1-progress)*.46)
      r.actor.update(dt,i===3?1.75:3.85)
    }
    const ease=Math.min(1,progress*2.7)
    camera.fov=small?65:46+ease*3
    camera.updateProjectionMatrix()
    camera.position.set((small?.37:.69)-progress*(small?.66:1.41),1.11+.54*Math.sin(ease*1.57)+.1*progress,z-(small?2.36:1.64)-.94*progress-.7*(1-ease))
    camera.lookAt(0,1.38-.12*progress,z+.8)
    camera.rotateZ(.082-.111*progress)
    return true
  }
  return {update,skip:()=>{time=duration}}
}
