import * as T from 'three'
import {createStage,enemy} from './render.js'
import {createVillage} from './village.js'
import {rideFX} from './ride-fx.js'
import {icon,refreshIcons} from './icons.js'
import {chase} from './chase.js'
import {stages} from './story.js'
import './ride.css'

const {damp,clamp}=T.MathUtils
const near=-1.7,far=17
const onTime=distance=>distance>=6&&distance<=10
const pan=x=>clamp(x/4,-1,1)
const typeOrder=['scooter','foot','walker','hunter','car']
const tools=[
  ['ArrowLeft','arrow-left','Gauche'],['ArrowRight','arrow-right','Droite'],
  ['ArrowDown','hand','Freiner'],['ArrowUp','zap','Turbo'],['Space','mail','Distribuer']
]
const heading={car:[3.7,1.9,1.15],foot:[1.7,.64,.65],hunter:[1.6,.64,.68],
  scooter:[2.4,.98,.74],walker:[1.1,.64,.66]}

function buildHUD(api,config,houses,toss,motion){
  const {hud,keys}=api
  hud.classList.add('ride')
  hud.classList.toggle('still',!motion)
  hud.innerHTML=`
    <div class="vignette"></div><div id="flash"></div>
    <div class="rush" hidden></div>
    <div id="markers"></div>
    <div class="rideStats slab"><span class="hearts"></span><b>${icon('mail')} <span id="delivered">0 / ${config.count}</span></b></div>
    <div class="rideScore"><strong>0</strong><small>pts</small><span hidden></span></div>
    <div class="route slab"><span>${icon('map-pin')}${config.name}</span><div class="meter"><div></div></div></div>
    <div class="speed slab">
      <svg class="dial" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" pathLength="100" />
        <circle cx="50" cy="50" r="44" pathLength="100" class="needle" />
      </svg>
      <b><span id="speed">0</span><small>km/h</small></b>
      <div>${icon('zap')}<div class="meter"><div></div></div></div>
    </div>
    <div class="throwHint" hidden>
      <div class="hintTitle">${icon('mail')}<strong>Distribuer</strong><kbd>Espace</kbd></div>
      <div class="timing"><span></span><i></i></div>
    </div>
    <div class="rideCall" hidden></div>
    <div class="rideLoot" hidden></div>
    <div class="touch">${tools.map(([key,i,title])=>`<button data-key="${key}" aria-label="${title}">${icon(i)}</button>`).join('')}</div>
    <div id="dialogue" hidden></div>
    <div class="keys"><kbd>←</kbd><kbd>→</kbd> Diriger <kbd>↑</kbd> Turbo <kbd>↓</kbd> Freiner</div>`
  const $=s=>hud.querySelector(s)
  const meter=$('.route .meter div'),battery=$('.speed .meter div'),hint=$('.throwHint'),damage=$('#flash')
  const digits=$('#speed'),mail=$('#delivered'),score=$('.rideScore strong'),combo=$('.rideScore span')
  const call=$('.rideCall'),loot=$('.rideLoot'),needle=$('.needle'),gauge=$('.speed'),rush=$('.rush')
  const aim=$('.timing i'),label=$('.hintTitle strong'),shortcut=$('.hintTitle kbd')
  const button=$('[data-key="Space"]'),legend=$('.keys')
  const hearts=Array.from({length:5},()=>{
    const heart=document.createElement('span')
    heart.className='alive';heart.innerHTML=icon('heart')
    $('.hearts').append(heart)
    return heart
  })
  for(const h of houses){
    const tag=document.createElement('div')
    tag.className='mailbox'
    tag.innerHTML=icon('mail')+icon('check')
    tag.hidden=true
    $('#markers').append(tag)
    h.tag=tag
  }
  refreshIcons()
  for(const btn of hud.querySelectorAll('[data-key]')){
    const code=btn.dataset.key
    btn.onpointerdown=e=>{
      e.preventDefault();e.stopPropagation()
      btn.setPointerCapture(e.pointerId)
      keys.add(code);btn.classList.add('held')
      if(code==='Space')toss()
    }
    btn.onlostpointercapture=()=>{keys.delete(code);btn.classList.remove('held')}
  }
  $('#markers').onpointerdown=hint.onpointerdown=()=>toss()
  let messageTime=0,lootTime=0
  function notify(text,tone,duration=.75){
    call.className='rideCall '+tone
    call.textContent=text
    call.hidden=false;messageTime=duration
  }
  function pickup(text,tone){
    loot.className='rideLoot '+tone
    loot.textContent=text
    loot.hidden=false;lootTime=.66
  }
  function tallies(hp,delivered,bonus,chain){
    for(let i=0;i<hearts.length;i++)hearts[i].classList.toggle('alive',i<hp)
    mail.textContent=delivered+' / '+config.count
    score.textContent=(delivered*100+bonus).toLocaleString('fr-FR')
    combo.hidden=chain<2
    combo.textContent='Série ×'+chain
  }
  function markers(stage,active,d,t,cool){
    const gap=active?active.d-d:Infinity
    const ready=gap<=far&&cool<=.05
    const perfect=ready&&onTime(gap)
    hint.hidden=!ready
    button.classList.toggle('ready',ready)
    button.classList.toggle('perfect',perfect)
    if(ready){
      const title=perfect?'Parfait !':keys.has('Space')?'Assisté':'Distribuer'
      if(label.textContent!==title)label.textContent=title
      hint.classList.toggle('perfect',perfect)
      const key=api.pad?.active?'✕ / A':'Espace'
      if(shortcut.textContent!==key)shortcut.textContent=key
      aim.style.left=(100*clamp((far-gap)/(far-near),0,1))+'%'
    }
    for(const h of houses){
      const diff=h.d-d,tag=h.tag
      tag.hidden=diff<near||diff>39
      if(tag.hidden)continue
      const [px,py]=stage.project(h.side*5.45,2.1+(motion?.07*Math.sin(5*t):0),-h.d)
      const focus=h===active&&ready
      const size=clamp(1.34-.028*diff,.53,1.13)*(focus&&perfect?1.13:1)
      const left=clamp(px,33,innerWidth-33)
      const classes='mailbox'+(h.sent?' sent':focus?(perfect?' ready perfect':' ready'):'')
      if(tag.className!==classes)tag.className=classes
      tag.style.transform='translate3d('+left+'px,'+py+'px,0) translate(-50%,-90%) scale('+size+')'
    }
  }
  function update(dt,progress,speed,power,flash,boost,brake,invuln){
    messageTime-=dt;lootTime-=dt
    call.hidden=messageTime<=0;loot.hidden=lootTime<=0
    damage.style.opacity=motion?flash:Math.min(.2,flash)
    rush.hidden=!boost||!motion
    gauge.classList.toggle('boosting',boost)
    gauge.classList.toggle('slowing',brake)
    gauge.classList.toggle('empty',power<15)
    legend.hidden=!!api.pad?.active
    meter.style.width=clamp(100*progress,0,100)+'%'
    const kmh=String(Math.round(speed*3.6))
    if(digits.textContent!==kmh)digits.textContent=kmh
    battery.style.width=power+'%'
    needle.style.strokeDasharray=clamp(speed*5.7,0,76)+' 100'
    hud.classList.toggle('recovering',motion&&invuln>0)
  }
  function setMotion(value){
    motion=value
    hud.classList.toggle('still',!motion)
  }
  return {notify,pickup,tallies,markers,update,setMotion}
}

export function createRide(api){
  const {hud,level,sound,keys}=api,config=stages[level]
  const end=24+(config.count-1)*config.spacing+23
  const houses=Array.from({length:config.count},(_,i)=>({i,d:24+i*config.spacing,side:(i+level)%2?1:-1}))
  const settings=api.settings||{}
  let motion=settings.motion??!matchMedia('(prefers-reduced-motion: reduce)').matches
  const stage=createStage(false,level,settings)
  const {scene,hero,camera}=stage
  const village=createVillage(scene,houses,level,end)
  const fxOptions={...settings,motion}
  const fx=rideFX(stage,config,level,end,fxOptions)
  const crowd=[]
  let hp=5,power=100,delivered=0,t=0,d=0,x=0,vx=0,speed=0,stun=0,flash=0,cool=0,hand=0
  let nextHazard=39,number=0,pack=0,boost=false,finished=false,buffer=0,invuln=0
  let bonus=0,perfect=0,streak=0,chain=0,braking=false,brakeCooldown=0
  let follow=0,yaw=0,bank=0,push=0,assist=0
  const target=()=>houses.find(h=>!h.sent&&h.d-d>near)
  const ui=buildHUD(api,config,houses,toss,motion)
  scene.add(hero.root)
  hero.reset()
  hero.root.visible=true;hero.root.rotation.set(0,0,0)
  let intro=api.intro&&motion?chase(stage,hud,config,level):null

  function finish(win){
    finished=true
    api.end(win,{delivered,perfect,bonus,streak})
  }
  function readout(){ui.tallies(hp,delivered,bonus,chain)}

  function spawn(kind,side,at,lane,traffic=false){
    const actor=enemy(kind,number++)
    actor.root.position.set(traffic?lane:side*5.2,.03,-at)
    const [howFast,len,width]=heading[kind]
    crowd.push({actor,traffic,lane,len,width,howFast,age:0,kind,closest:Infinity})
    scene.add(actor.root)
    if(kind==='car')sound.play('horn',pan(actor.root.position.x-x))
  }
  function react(h){
    if(h.active)return
    h.active=true
    const type=typeOrder[(h.i+level*3)%typeOrder.length]
    const lane=h.sent?h.side*[1.47,.12,2.1,-.54,1.22,-.12][h.i%6]:0
    spawn(type,h.side,h.d+1.6,lane)
    api.say(type)
  }
  function traffic(){
    if(d<nextHazard-27||nextHazard>=end-4)return
    // Each group occupies at most one half plus the centre. Opposing
    // vehicles hold their lane so the gap is readable from the horizon.
    const lane=[.05,-3.36,1.46,3.54,-.22,-2.62,3.35,-1.62,0][pack%9]
    const side=lane>0?1:-1
    spawn((pack+level)%3===1?'scooter':'car',side,nextHazard,lane,true)
    if(level>0||nextHazard>90){
      spawn(pack%2?'foot':'walker',side,nextHazard+3.6,side*(Math.abs(lane)>1.8?1.1:2.52),true)
      if(level===2)spawn('hunter',side,nextHazard+7.7,side*(Math.abs(lane)>1.8?2.16:.42),true)
    }
    pack++
    nextHazard+=39-level*4
  }
  function toss(automatic=false){
    if(finished||cool>0||intro)return
    const h=target()
    if(!h||h.d-d>far){buffer=.23;return}
    const accurate=!automatic&&onTime(h.d-d)
    const sprint=boost
    buffer=0;h.sent=true
    hand=h.side;cool=.54
    const origin=new T.Vector3(x+h.side*.57,1.48,-d-.31)
    sound.play('throw',h.side*.58)
    fx.throwLetter(h,accurate,origin,()=>{
      delivered++
      if(accurate){
        perfect++;chain++
        streak=Math.max(streak,chain)
        const extra=75+10*(chain-1)+(sprint?25:0)
        bonus+=extra
        ui.notify((sprint?'Parfait turbo !':'Parfait !')+' +'+(100+extra),'perfect',.92)
        sound.play('perfect',h.side*.58)
        api.rumble?.(48,.28)
      }else{
        chain=0
        ui.notify('Distribué +100','sent')
        sound.play('deliver',h.side*.58)
      }
      readout()
    })
    react(h)
  }
  function pickup(kind,where){
    const heal=kind==='heart'&&hp<5
    const pts=heal||kind==='energy'?15:kind==='heart'?50:25
    if(heal)hp++
    if(kind==='energy')power=Math.min(100,power+45)
    bonus+=pts
    const name=kind==='star'?'Étoile +25':kind==='heart'?(heal?'Vie +1':'Santé max +50'):'Batterie +45 %'
    ui.pickup(name,kind)
    sound.play('pickup',pan(where))
    api.rumble?.(24,.16)
    readout()
  }
  function drive(dt){
    const pad=api.pad
    const px=pad?.active?pad.x||0:0,py=pad?.active?pad.y||0:0
    const turbo=keys.has('ArrowUp')||keys.has('KeyW')||keys.has('ShiftLeft')||keys.has('ShiftRight')||py<-.55
    const brake=keys.has('ArrowDown')||keys.has('KeyS')?1:clamp((py-.15)/.73,0,1)
    if(brake>.5&&!braking&&speed>4&&brakeCooldown<=0){
      sound.play('brake')
      brakeCooldown=.7
      api.rumble?.(55,.16)
    }
    braking=brake>.08
    const can=turbo&&power>(boost?0:15)&&!braking&&stun<=0
    if(!boost&&can){
      sound.play('boost')
      api.rumble?.(70,.25)
    }
    boost=can
    power=clamp(power+dt*(boost?-28:braking&&speed>1?17:7),0,100)
    const goal=config.speed*(1-brake)*(stun>0?.4:boost?1.63:1)
    if(braking&&speed>goal)speed=Math.max(goal,speed-(8+9*brake)*dt)
    else speed=damp(speed,goal,stun>0?11:boost?4.7:4,dt)
    const left=keys.has('ArrowLeft')||keys.has('KeyA')||keys.has('KeyQ')
    const right=keys.has('ArrowRight')||keys.has('KeyD')
    const dir=right||left?Number(right)-Number(left):px
    const steerSpeed=Math.min(boost?7.95:6.8,speed*1.52)
    vx=damp(vx,dir*steerSpeed*(stun>.29?.6:1),dir===0?16:12,dt)
    if(speed===0)vx=0
    x+=dt*vx
    if(Math.abs(x)>3.92){
      x=clamp(x,-3.92,3.92)
      vx=0
    }
    d+=dt*speed
    const steer=clamp(vx/6.8,-1,1)
    yaw=damp(yaw,-Math.atan2(vx,Math.max(3,speed))*.44,12,dt)
    hero.root.position.set(x,.03,-d)
    hero.root.rotation.y=yaw
    hero.update(dt,speed,steer,cool>.1?hand:0,boost,braking,stun)
    sound.ride?.(dt,speed,steer,boost)
  }
  function followCamera(dt){
    const narrow=camera.aspect<.9
    const travelling=motion?clamp(speed/config.speed,0,1.63):1
    follow=damp(follow,x*(narrow?.89:.78),motion?9:30,dt)
    bank=damp(bank,motion?vx*.0046:0,5.6,dt)
    push=damp(push,travelling-1,4,dt)
    const shake=motion?flash:0
    const base=narrow?68:56
    const fov=base+push*(push>0?10:2.4)
    if(Math.abs(camera.fov-fov)>.02){
      camera.fov=fov
      camera.updateProjectionMatrix()
    }
    const bob=motion?Math.sin(d*1.01)*.014:0
    camera.position.set(follow+.12*shake*Math.sin(t*56),
      (narrow?3.9:3.18)+bob-.24*push,-d+(narrow?6.08:5.63)-.24*push)
    camera.lookAt(x*(narrow?.52:.4)+bank*4,narrow?.94:.85,-d-6)
    camera.rotateZ(-bank+shake*Math.sin(t*38)*.022)
    camera.updateMatrixWorld()
    stage.moveLight(d)
  }
  function encounter(dt){
    for(let i=crowd.length-1;i>=0;i--){
      const mob=crowd[i],actor=mob.actor,p=actor.root.position
      mob.age+=dt
      const lateral=mob.traffic?0:clamp((mob.lane-p.x)*2.65,-6.4,6.4)
      p.x+=dt*lateral
      p.z+=dt*mob.howFast
      actor.root.rotation.y=Math.atan2(lateral,mob.howFast)*.92
      actor.update(dt,Math.hypot(mob.howFast,lateral))
      const along=p.z+d,margin=Math.abs(p.x-x)-mob.width
      if(Math.abs(along)<mob.len+.56){
        mob.closest=Math.min(mob.closest,margin)
        if(margin<0&&!mob.hit&&invuln<=0){
          mob.hit=true
          hp--;stun=.58;invuln=2;flash=1;chain=0
          readout()
          fx.burst(new T.Vector3(x,1.2,-d),0xff5836,22)
          sound.play('hit',pan(p.x-x))
          api.rumble?.(200,.84)
          if(hp===0){finish(false);return}
        }
      }else if(along>=mob.len+.56&&!mob.passed){
        mob.passed=true
        const side=Math.sign(p.x-x)
        if(mob.closest>=0&&mob.closest<.52&&invuln<=0&&speed>2){
          bonus+=35
          power=Math.min(100,power+10)
          ui.pickup('Frôlé ! +35','near')
          sound.play('near',side*.75)
          readout()
        }else if(!mob.hit&&mob.kind==='car'&&mob.closest<3.2)sound.play('pass',side*.8)
      }
      if(along>6){actor.root.removeFromParent();crowd.splice(i,1)}
    }
  }
  function update(dt){
    if(finished)return
    if(typeof settings.motion==='boolean'&&motion!==settings.motion){
      motion=fxOptions.motion=settings.motion
      ui.setMotion(motion)
      if(!motion)intro?.skip()
    }
    if(intro){
      village.update(35,dt)
      if(intro.update(dt)){
        stage.weather?.(dt,-hero.root.position.z,4.3,false)
        return
      }
      intro=null
    }
    t+=dt;cool-=dt;buffer-=dt;stun-=dt;invuln-=dt;brakeCooldown-=dt
    flash=Math.max(0,flash-2.8*dt)
    drive(dt)
    village.update(d,dt)
    followCamera(dt)
    stage.weather?.(dt,d,speed,boost)
    traffic()
    for(const h of houses){
      // A late warning sends the resident to the centre, where a rider who
      // ignores both steering and deliveries will run out of hearts.
      if(!h.active&&h.d-d<7.8)react(h)
      if(!h.missed&&!h.sent&&h.d-d<near){
        h.missed=true
        chain=0;readout()
        ui.notify('Boîte manquée','missed')
      }
    }
    assist=keys.has('Space')?assist+dt:0
    if(buffer>0&&target()?.d-d<=far)toss()
    else if(assist>.2&&target()?.d-d<=11.7)toss(true)
    ui.markers(stage,target(),d,t,cool)
    fx.update(dt,t,d,x,vx,speed,boost,braking,pickup)
    encounter(dt)
    if(finished)return
    ui.update(dt,d/end,speed,power,flash,boost,braking,invuln)
    if(d>=end)finish(true)
  }
  update(0)
  function resize(){
    stage.resize()
    if(!intro){
      followCamera(0)
      ui.markers(stage,target(),d,t,cool)
    }
  }
  return {...stage,resize,update,
    photoView(enabled){village.update(enabled?-hero.root.position.z:intro?35:d,0,enabled)},
    handle:code=>{if(intro){intro.skip();return}if(code==='Space')toss()},dispose(){
    fx.dispose();village.dispose();stage.dispose()
  }}
}
