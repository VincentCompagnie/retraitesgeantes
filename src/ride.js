import * as T from 'three'
import {createStage,enemy,fxPool} from './render.js'
import {createVillage} from './village.js'
import {icon,refreshIcons} from './icons.js'
import {chase} from './chase.js'
import {stages} from './story.js'

function letter(){
  const c=document.createElement('canvas');c.width=256;c.height=160
  const g=c.getContext('2d')
  g.fillStyle='#fffae5';g.fillRect(0,0,256,160)
  g.lineWidth=7;g.strokeStyle='#7a5a46'
  g.beginPath();g.moveTo(0,0);g.lineTo(128,97);g.lineTo(256,0);g.stroke()
  g.fillStyle='#fd3423';g.fillRect(112,82,32,28)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return new T.Mesh(new T.BoxGeometry(.78,.5,.04),new T.MeshBasicMaterial({map}))
}
export function createRide(api){
  const {hud,level,sound,keys}=api,config=stages[level]
  const end=24+(config.count-1)*config.spacing+23
  const houses=Array.from({length:config.count},(_,i)=>({d:24+i*config.spacing,side:(i+level)%2?1:-1}))
  const stage=createStage(), {scene,hero,camera}=stage
  const village=createVillage(scene,houses,level,end)
  const effects=fxPool(scene),paper=letter()
  const crowd=[],flights=[]
  let hp=5,power=100,delivered=0,t=0,d=0,x=0,vx=0,speed=0,stun=0,flash=0,cool=0,hand=0
  let nextHazard=39,number=0,boost=false,finished=false,buffer=0,invuln=0
  const target=()=>houses.find(h=>!h.sent&&h.d-d> -1.7)
  const controls=[['ArrowLeft','arrow-left','Gauche'],['ArrowRight','arrow-right','Droite'],['ArrowUp','zap','Turbo'],['Space','mail','Distribuer']]
  hud.innerHTML=`
    <div class="vignette"></div><div id="flash"></div>
    <div class="rideStats slab"><span class="hearts"></span><b>${icon('mail')} <span id="delivered">0 / ${config.count}</span></b></div>
    <div class="route slab"><span>${icon('map-pin')}${config.name}</span><div class="meter"><div></div></div></div>
    <div class="speed slab"><b><span id="speed">0</span> <small>km/h</small></b><div>${icon('zap')}<div class="meter"><div></div></div></div></div>
    <div class="throwHint" hidden>${icon('mail')}<strong>Distribuer</strong><kbd>Espace</kbd></div>
    <div id="markers"></div>
    <div class="touch">${controls.map(([key,i,title])=>`<button data-key="${key}" aria-label="${title}">${icon(i)}</button>`).join('')}</div>
    <div id="dialogue" hidden></div>
    <div class="keys"><kbd>←</kbd><kbd>→</kbd> Diriger <kbd>↑</kbd> Turbo <kbd>↓</kbd> Freiner</div>`
  const $=s=>hud.querySelector(s)
  const meter=$('.route .meter div'),battery=$('.speed .meter div'),hint=$('.throwHint'),hearts=$('.hearts'),damage=$('#flash')
  const digits=$('#speed'),mail=$('#delivered')
  for(const h of houses){
    const tag=document.createElement('div')
    tag.className='mailbox'
    tag.innerHTML=icon('mail')+icon('check')
    $('#markers').append(tag)
    h.tag=tag
  }
  function showHp(){hearts.innerHTML=Array.from({length:5},(_,i)=>'<span class="'+(i<hp?'alive':'')+'">'+icon('heart')+'</span>').join('');refreshIcons()}
  showHp()
  hud.querySelectorAll('[data-key]').forEach(btn=>{
    const code=btn.dataset.key
    btn.onpointerdown=e=>{
      e.preventDefault();e.stopPropagation()
      btn.setPointerCapture(e.pointerId)
      keys.add(code);btn.classList.add('held')
      if(code==='Space')toss()
    }
    btn.onlostpointercapture=()=>{keys.delete(code);btn.classList.remove('held')}
  })
  const hitArea=$('#markers')
  hitArea.onpointerdown=()=>toss()
  hint.onpointerdown=()=>toss()
  scene.add(hero.root)
  hero.root.visible=true;hero.root.rotation.set(0,0,0)
  let intro=api.intro&&!matchMedia('(prefers-reduced-motion: reduce)').matches?chase(stage,hud,config,level):null
  function spawn(kind,side,at,hazard=false){
    const actor=enemy(kind,number++)
    actor.root.position.set(hazard?-side*3:side*5.2,.03,-at)
    const lane=hazard?[0,-3.43,3.43,0][number%4]:side*(number%3===0?-.63:1.52)
    const howFast={car:3.7,foot:1.7,hunter:1.6,scooter:2.4,walker:1.1}[kind]
    const len=kind==='car'?1.9:kind==='scooter'?.98:.64
    const width=kind==='car'?1.13:.72
    crowd.push({actor,hazard,lane,len,width,howFast,age:0,kind})
    scene.add(actor.root)
    if(kind==='car')sound.play('horn')
  }
  function react(h){
    if(h.active)return
    h.active=true
    const type=['scooter','foot','walker','hunter','car'][(houses.indexOf(h)+level*3)%5]
    spawn(type,h.side,h.d+1.6)
    api.say(type)
  }
  function toss(){
    if(finished||cool>0)return
    const h=target()
    if(!h||h.d-d>17){buffer=.32;return}
    buffer=0;h.sent=true
    hand=h.side;cool=.6
    const m=paper.clone()
    scene.add(m)
    const start=new T.Vector3(x+h.side*.55,1.47,-d-.3)
    const dest=new T.Vector3(h.side*5.45,1.13,-h.d)
    m.position.copy(start)
    flights.push({m,start,dest,h,a:0})
    sound.play('throw')
    react(h)
  }
  function update(dt){
    if(finished)return
    if(intro){
      village.update(35)
      if(intro.update(dt))return
      intro=null
    }
    t+=dt;cool-=dt;buffer-=dt;stun-=dt;invuln-=dt;flash=Math.max(0,flash-2*dt)
    const wantsBoost=keys.has('ArrowUp')||keys.has('KeyW')||keys.has('ShiftLeft')
    const braking=keys.has('ArrowDown')||keys.has('KeyS')
    const can=wantsBoost&&power>(boost?0:15)&&!braking&&stun<=0
    if(!boost&&can)sound.play('boost')
    boost=can
    power=T.MathUtils.clamp(power+dt*(boost?-28:7),0,100)
    speed=T.MathUtils.damp(speed,config.speed*(stun>0?.48:braking?.54:boost?1.57:1),4,dt)
    const dir=+(keys.has('ArrowRight')||keys.has('KeyD'))- +(keys.has('ArrowLeft')||keys.has('KeyA'))
    vx=T.MathUtils.damp(vx,dir*(boost?7.4:6.4),10,dt)
    x=T.MathUtils.clamp(x+vx*dt,-3.93,3.93)
    d+=dt*speed
    village.update(d,dt)
    hero.root.position.set(x,.03,-d);hero.root.rotation.y=-vx*.046
    hero.update(dt,speed,vx/6.4,cool>.1?hand:0)
    const narrow=camera.aspect<.9
    camera.position.set((narrow?.79:.69)*x+.12*flash*Math.sin(t*56),narrow?3.7:3.04+.04*Math.sin(t*3),-d+(narrow?5.8:5.25)+.22*Number(boost))
    camera.lookAt(x*.47,1.05,-d-6)
    camera.rotateZ(-.004*vx+flash*Math.sin(t*38)*.022)
    camera.updateMatrixWorld()
    stage.moveLight(d)
    if(d>=nextHazard-27&&nextHazard<end-4){
      spawn((number+level)%3===1?'car':'scooter',number%2?1:-1,nextHazard,true)
      if(level>0||nextHazard>90){
        const packSide=crowd.at(-1).lane>0?1:-1
        spawn(number%2?'foot':'walker',packSide,nextHazard+2.6,true)
        crowd.at(-1).lane=packSide*2.26
        if(level===2){
          spawn('hunter',packSide,nextHazard+6.6,true)
          crowd.at(-1).lane=packSide*1.03
        }
      }
      nextHazard+=39-level*4
    }
    if(buffer>0&&target()?.d-d<=17)toss()
    const active=target()
    hint.hidden=!active||active.d-d>17||cool>.05
    for(const h of houses){
      const diff=h.d-d
      if(!h.active&&diff<5.9)react(h)
      const tag=h.tag
      tag.hidden=diff< -1.7||diff>43
      if(tag.hidden)continue
      const [px,py]=stage.project(h.side*5.45,2.1+.08*Math.sin(5*t),-h.d)
      const size=T.MathUtils.clamp(1.37-.028*diff,.55,1.16)
      const left=T.MathUtils.clamp(px,30,innerWidth-30)
      tag.className='mailbox'+(h.sent?' sent':h===active&&diff<=17?' ready':'')
      tag.style.transform='translate3d('+left+'px,'+py+'px,0) translate(-50%,-90%) scale('+size+')'
    }
    for(let i=flights.length-1;i>=0;i--){
      const f=flights[i]
      f.a=Math.min(1,f.a+dt*2.15)
      f.m.position.lerpVectors(f.start,f.dest,f.a)
      f.m.position.y+=Math.sin(f.a*Math.PI)*1.48
      f.m.rotation.set(f.a*6.28,0,f.a*3*f.h.side)
      if(f.a>=1){
        mail.textContent=++delivered+' / '+config.count
        sound.play('deliver');effects.burst(f.dest,0xffd321,16)
        f.m.removeFromParent();flights.splice(i,1)
      }
    }
    for(let i=crowd.length-1;i>=0;i--){
      const mob=crowd[i],actor=mob.actor,p=actor.root.position
      mob.age+=dt
      const dx=(mob.lane-p.x)*Math.min(1,dt*(mob.hazard?1.2:1.85))
      p.x+=dx
      p.z+=dt*mob.howFast
      actor.root.rotation.y=Math.atan2(dx,dt*mob.howFast)*.92
      actor.update(dt,Math.hypot(mob.howFast,dt?dx/dt:0))
      if(Math.abs(p.x-x)<mob.width&&Math.abs(p.z+d)<mob.len+.56&&invuln<=0&&!mob.hit){
        mob.hit=true;hp--;showHp();stun=.6;invuln=2;flash=1
        effects.burst(new T.Vector3(x,1.2,-d),0xff5836,22)
        sound.play('hit')
        if(hp===0){finished=true;api.end(false,{delivered});return}
      }
      if(p.z+d>6){actor.root.removeFromParent();crowd.splice(i,1)}
    }
    effects.update(dt)
    damage.style.opacity=flash
    meter.style.width=(100*d/end)+'%'
    digits.textContent=Math.round(speed*3.6)
    battery.style.width=power+'%'
    if(d>=end){finished=true;api.end(true,{delivered})}
  }
  update(0)
  return {...stage,update,handle:code=>{if(intro){intro.skip();return}if(code==='Space')toss()},dispose(){
    paper.material.map.dispose();paper.geometry.dispose();paper.material.dispose()
    effects.dispose();village.dispose();stage.dispose()
  }}
}
