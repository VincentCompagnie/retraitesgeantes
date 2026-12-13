import * as T from 'three'
import {createStage} from './render.js'
import {createGiant} from './giant.js'
import {bosses} from './bosses.js'
import {createArena} from './arena.js'
import {icon,refreshIcons} from './icons.js'
import './boss.css'

const {sin,cos,PI,abs,hypot,max,min}=Math
const {damp,clamp,smoothstep}=T.MathUtils
const tau=2*PI
const patterns=[
  ['spread','rain','wave','charge','spread'],
  ['charge','rain','charge','wave','spread'],
  ['rain','spread','wave','charge','rain','spread']
]
const titles={
  spread:['Pluie de pièces','Pépins de discorde','Éclats de givre'],
  charge:['Coup de tête','Scooter fou','Déambulateur express'],
  wave:['Onde de choc','Onde de choc','Onde de choc'],
  rain:['Impôt céleste','Averse de pommes','Avalanche']
}
const colors=[0xffb20a,0xff3d28,0x4adfff]

function combatFX(scene,level,settings){
  const pool=new T.Group()
  scene.add(pool)
  const materials=[],geometries=[]
  const mat=(color,opacity=1,lit=false)=>{
    const params={color,transparent:opacity<1,opacity,depthWrite:opacity===1,side:T.DoubleSide}
    const m=lit?new T.MeshStandardMaterial({...params,roughness:.36,metalness:.35}):new T.MeshBasicMaterial(params)
    materials.push(m);return m
  }
  const geo=g=>{geometries.push(g);return g}
  const ground=geo(new T.CircleGeometry(1,64).rotateX(-PI/2))
  const edge=geo(new T.RingGeometry(.94,1,80).rotateX(-PI/2))
  const block=geo(new T.BoxGeometry())
  const ball=geo(new T.SphereGeometry(1,14,9))
  const gem=geo(new T.OctahedronGeometry(1))
  const coin=geo(new T.CylinderGeometry(1,1,.28,24).rotateX(PI/2))
  const coinRim=geo(new T.TorusGeometry(.86,.06,6,24))
  const loops=geo(new T.TorusGeometry(1,.038,5,96).rotateX(PI/2))
  const gold=mat(0xffcb29),cyan=mat(0x5bfcff),red=mat(0xff3e1a)
  const orange=mat(0xffac20,.36),white=mat(0xfff9dd)
  const blush=mat(0xff172d,.32),signal=mat(0xff3717,.96)
  const enamel=mat(colors[level],1,true),rim=mat(level===1?0x72d421:0xfff1a3)
  function add(parent,g,m,x=0,y=0,z=0,w=1,h=w,d=w){
    const o=new T.Mesh(g,m)
    o.position.set(x,y,z);o.scale.set(w,h,d)
    parent.add(o);return o
  }
  function group(parent=pool){
    const o=new T.Group();parent.add(o);return o
  }
  const template=group()
  if(!level){
    add(template,coin,enamel);add(template,coinRim,rim,0,0,.15)
    for(const z of [-.16,.16]){
      add(template,block,rim,0,0,z,.14,1.08,.04)
      add(template,block,rim,-.1,.42,z,.3,.16,.04).rotation.z=.62
      add(template,block,rim,0,-.52,z,.58,.13,.04)
    }
  }else if(level===1){
    for(const x of [-.28,.28])add(template,ball,enamel,x,0,0,.77,.94,.88)
    add(template,block,rim,.14,1.02,0,.29,.69,.16).rotation.z=-.66
    add(template,ball,rim,-.3,1.1,0,.4,.15,.25).rotation.z=-.52
  }else{
    add(template,gem,enamel,0,0,0,.92,1.48,.93)
    add(template,gem,cyan,-.56,-.11,.07,.32,.88,.36).rotation.z=.5
    add(template,gem,cyan,.52,-.12,.15,.36,.95,.32).rotation.z=-.45
  }
  template.removeFromParent()
  const paper=group()
  add(paper,block,white,0,0,0,.78,.49,.055)
  for(const s of [-1,1])add(paper,block,red,s*.183,.103,.04,.45,.05,.01).rotation.z=s*.62
  add(paper,block,red,0,0,.044,.11,.11,.02)
  paper.removeFromParent()
  const particles=[],missiles=[]
  function burst(pos,tint,count=12,size=.17){
    for(let i=0;i<(settings.motion===false?3:count)&&particles.length<110;i++){
      const m=add(pool,i%2?block:gem,i%3?tint:white,pos.x,pos.y,pos.z)
      const scale=size*(Math.random()+.4)
      particles.push({m,scale,v:new T.Vector3((Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8),t:.35+Math.random()*.42})
    }
  }
  function letter(origin,side,power,impact){
    const m=paper.clone()
    const shade=power?gold:cyan
    if(power)m.children[0].material=gold
    const trail=add(pool,block,shade)
    pool.add(m)
    missiles.push({m,origin,side,power,impact,t:0,trail})
  }
  function marker(x,z,r){
    const m=group()
    m.position.set(x,.055,z)
    add(m,ground,blush,0,0,0,r)
    add(m,edge,signal,0,.018,0,r)
    add(m,edge,white,0,.028,0,r)
    return m
  }
  function lane(x,z,dir,length,width){
    const m=group()
    m.position.set(x,.06,z);m.rotation.y=dir
    add(m,block,blush,0,0,length*.5,width*2,.011,length)
    for(const s of [-1,1]){
      add(m,block,signal,s*width,.01,length*.5,.135,.022,length)
      for(let d=3;d<length;d+=3.5)add(m,block,orange,s*.63,.018,d,1.64,.018,.28).rotation.y=s*.48
    }
    return m
  }
  function wave(){
    const m=group()
    add(m,loops,signal,0,.28)
    add(m,loops,white,0,.56)
    add(m,loops,orange,0,.14)
    return m
  }
  const halo=group()
  add(halo,loops,cyan);add(halo,loops,white,0,.22,0,.83)
  function update(dt,aim,player,shield){
    halo.visible=shield
    if(shield){
      halo.position.copy(player);halo.position.y+=.62;halo.scale.setScalar(1.43)
      halo.rotation.z=.35*sin(performance.now()*.012)
    }
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i]
      p.t-=dt;p.v.y-=12*dt
      p.m.position.addScaledVector(p.v,dt)
      p.m.rotation.x+=dt*7;p.m.rotation.z+=dt*10
      const size=p.scale*min(1,p.t*3)
      p.m.scale.set(size,size*.47,size*.34)
      if(p.t<=0){p.m.removeFromParent();particles.splice(i,1)}
    }
    for(let i=missiles.length-1;i>=0;i--){
      const p=missiles[i],a=p.t=min(1,p.t+dt*2.7),arc=sin(PI*a)
      const o=p.m
      o.position.lerpVectors(p.origin,aim,a);o.position.y+=1.02*arc
      o.position.x+=arc*p.side*.37
      o.lookAt(p.origin);o.rotateZ(a*4*p.side)
      o.scale.setScalar((p.power?1.55:1)*(1+arc*.42))
      p.trail.position.copy(o.position);p.trail.lookAt(p.origin)
      p.trail.scale.set(.07,.07,arc*2.3);p.trail.translateZ(arc*1.15)
      if(a>=1){
        burst(aim,p.power?gold:cyan,p.power?17:6)
        o.removeFromParent();p.trail.removeFromParent();missiles.splice(i,1)
        p.impact()
      }
    }
  }
  return {marker,lane,wave,letter,update,
    object(){const m=template.clone();pool.add(m);return m},
    spark(pos,n,hot=false){burst(pos,hot?red:gold,n,.22)},
    dispose(){pool.removeFromParent();for(const r of [...materials,...geometries])r.dispose()}
  }
}

export function createBoss(api){
  const {hud,keys,sound,level,settings={},pad}=api
  const stage=createStage(false,level,settings)
  const {scene,camera,hero}=stage
  scene.fog.near=30;scene.fog.far=108
  stage.moveLight(-8)
  const arena=createArena(scene,level,settings)
  const giant=createGiant(level),info=bosses[level]
  const fx=combatFX(scene,level,settings)
  scene.add(giant.root,hero.root)
  hero.reset();hero.root.visible=true;hero.root.rotation.set(0,0,0)
  const maxHealth=[360,435,510][level],maxLife=5
  const state={time:0,hp:1,windup:0,strike:0,hit:0,stun:false,defeat:0,speaking:false,speed:0}
  const target=new T.Vector3(),position=hero.root.position,enemy=giant.root.position
  const attacks=[],radius=12
  const $=sel=>hud.querySelector(sel)
  hud.innerHTML=`<div class="duelShade"></div><div class="duelImpact"></div>
    <div class="duelLives"><div>${icon('heart').repeat(maxLife)}</div><span>${icon('mail')} <b>0</b> avis</span></div>
    <div class="duelBar"><div class="duelTitle"><span>${info.name}</span><b>100 %</b></div><div class="duelMeter"><div></div></div></div>
    <div id="dialogue" hidden></div>
    <div class="duelCall" hidden></div>
    <div class="duelShield">${icon('zap')} <span>Esquive prête</span><div></div></div>
    <div class="duelLegend"></div>
    <div class="duelPad">
      <button data-key="ArrowLeft" aria-label="Tourner à gauche">${icon('arrow-left')}</button>
      <button data-key="ArrowRight" aria-label="Tourner à droite">${icon('arrow-right')}</button>
      <button data-key="ShiftLeft" aria-label="Esquive">${icon('zap')}</button>
      <button data-key="Space" aria-label="Envoyer les avis">${icon('mail')}</button>
    </div>`
  refreshIcons()
  const call=$('.duelCall'),label=$('.duelLegend'),shield=$('.duelShield'),life=$('.duelLives')
  const hpText=$('.duelTitle b'),bar=$('.duelMeter div'),flash=$('.duelImpact')
  let angle=0,vel=0,face=0,hp=maxHealth,lives=maxLife,t=0,reload=0,iframes=0,damage=0,screen=0
  let dash=0,dir=1,rest=0,ready=0,shots=0,hits=0,hand=0,bonus=0,dodges=0
  let cycle=0,next=2.2,wind=null,charge=null,stun=0,announce=0,speech=.54,angry=false,defeat=0,done=false
  let rhythm=0,lastInput,auto=0,finalScore=0
  const plan=patterns[level]
  function notify(message,kind='',duration=1.1){
    call.className='duelCall '+kind;call.textContent=message;call.hidden=false;announce=duration
  }
  function hurt(){
    if(done||defeat||iframes>0)return
    if(dash>0){
      if(!bonus){
        bonus=1;dodges++;sound.play('shield');api.rumble?.(55,.38)
        notify('Esquive parfaite !','positive',.76)
      }
      return
    }
    lives--;damage=.44;iframes=1.65;screen=.47
    life.querySelectorAll('svg')[lives].classList.add('lost')
    fx.spark(position,22,true);sound.play('hit');api.rumble?.(230,.82)
    if(!lives){done=true;api.end(false,{duel:false,hits,dodges})}
  }
  function finishHit(power){
    if(done||defeat)return
    hits++
    hp=max(0,hp-(power?13:stun>0?8:4));state.hit=1;state.hp=hp/maxHealth
    life.querySelector('b').textContent=hits
    bar.style.width=state.hp*100+'%';hpText.textContent=Math.ceil(state.hp*100)+' %'
    sound.play('crumple',sin(hits)*.33)
    if(!hp){
      for(const m of wind?.marks||[])m.removeFromParent()
      for(const item of attacks)item.mark?.removeFromParent()
      defeat=.001;wind=charge=null
      for(const item of attacks)item.m.removeFromParent()
      attacks.length=0
      notify('Dossier classé !','positive',3)
      sound.play('defeated');api.rumble?.(250,.69)
      finalScore=500+100*lives+50*dodges
    }else if(!angry&&state.hp<=.5){
      angry=true;$('.duelBar').classList.add('fury')
      sound.play('fury');speech=0
      if(!wind&&!charge)notify('Colère maximale !','danger',1.22)
    }
  }
  function send(){
    if(done||defeat||reload>0)return
    const power=bonus>0
    bonus=0
    const side=++shots%2?1:-1
    reload=.325;hand=.26
    sound.play('paper',side*.35)
    fx.letter(hero.handPosition(side,new T.Vector3()),side,power,()=>finishHit(power))
  }
  function handle(code){
    if(done||defeat)return
    if(code==='Space'){auto=.08;send()}
    if(['ShiftLeft','ShiftRight','ArrowUp','KeyW','KeyZ'].includes(code)&&rest<=0){
      const stick=steering()
      if(stick)dir=Math.sign(stick)
      dash=.52;rest=1.95;ready=.3
      api.rumble?.(85,.45);sound.play('dash')
    }
  }
  for(const button of hud.querySelectorAll('[data-key]')){
    const code=button.dataset.key
    button.onpointerdown=e=>{
      e.preventDefault();button.setPointerCapture(e.pointerId)
      keys.add(code);button.classList.add('held');handle(code)
    }
    button.onlostpointercapture=()=>{keys.delete(code);button.classList.remove('held')}
  }
  function steering(){
    const right=keys.has('ArrowRight')||keys.has('KeyD')
    const left=keys.has('ArrowLeft')||keys.has('KeyA')||keys.has('KeyQ')
    return left||right?Number(right)-Number(left):pad?.active?pad.x:0
  }
  function prepare(){
    const type=plan[cycle++%plan.length]
    const delay=[1.33,1.21,1.12][level]-(angry?.16:0)
    const a=angle
    wind={type,a,duration:delay,left:delay,marks:[]}
    const marks=wind.marks
    if(type==='charge'){
      marks.push(fx.lane(0,0,a,16.9,2.7))
    }else if(type==='spread'){
      const gap=level===0?.37:level===1?.32:.30
      for(let i=-2-level;i<=2+level;i++){
        const d=a+i*gap
        marks.push(fx.lane(0,0,d,17,.64))
      }
    }else if(type==='rain'){
      const offsets=level===0?[0,-.68,.68]:[0,-.52,.52,-1.23,1.23]
      for(const offset of offsets)marks.push(fx.marker(radius*sin(a+offset),radius*cos(a+offset),2.15))
    }else marks.push(fx.marker(0,0,3.8))
    notify(type==='wave'?'Onde de choc · Attention !':titles[type][level]+' · Bougez !','danger',delay+.27)
    sound.play('warn')
  }
  function release(){
    const {type,a,marks}=wind
    wind=null;state.windup=0;state.strike=1
    screen=.21
    sound.play(type==='wave'?'wave':type==='charge'?'slam':'stomp')
    for(const m of marks){
      m.removeFromParent()
      if(type==='wave'){
        const m=fx.wave()
        attacks.push({type,m,r:2.9})
      }else if(type==='charge'){
        charge={t:0,a}
      }else if(type==='spread'){
        const o=fx.object(),direction=m.rotation.y
        o.scale.setScalar(.9)
        attacks.push({type,m:o,r:2.6,a:direction})
      }else{
        const o=fx.object()
        o.position.copy(m.position);o.position.y=10
        o.scale.setScalar(1.65)
        scene.add(m)
        attacks.push({type,m:o,t:0,mark:m})
      }
    }
    next=t+(angry?2.05:2.65)-level*.15+(charge?.48:0)
  }
  function dangers(dt){
    if(!wind&&!charge&&stun<=0&&t>=next)prepare()
    if(wind){
      wind.left-=dt;state.windup=1-max(0,wind.left)/wind.duration
      for(const marker of wind.marks){
        marker.position.y=.056+.02*sin(t*16)
        if(marker.children.length===3)marker.children[2].scale.setScalar(marker.children[0].scale.x*state.windup)
      }
      if(wind.left<=0)release()
    }
    if(charge){
      charge.t+=dt
      const a=charge.a,p=charge.t
      const travel=p<.72?smoothstep(p,0,.72):1-smoothstep(p,.92,1.77)
      enemy.set(13.45*sin(a)*travel,0,13.45*cos(a)*travel)
      state.speed=p<.72?12:p>.92?6:0
      if(p<.94&&hypot(position.x-enemy.x,position.z-enemy.z)<3)hurt()
      if(p>1.77){charge=null;state.speed=0;enemy.set(0,0,0)}
    }
    for(let i=attacks.length-1;i>=0;i--){
      const item=attacks[i],{type,m}=item
      let remove=false
      if(type==='wave'){
        item.r+=dt*9.3
        m.scale.set(item.r,1,item.r)
        if(abs(item.r-radius)<.66&&!item.touched){
          item.touched=true;hurt()
        }
        if(item.r>radius-4&&item.r<radius-1)notify('Esquivez !','danger',.32)
        remove=item.r>18.3
      }else if(type==='spread'){
        item.r+=dt*(angry?13:11)
        m.position.set(item.r*sin(item.a),1.02,item.r*cos(item.a))
        m.rotation.set(item.r*1.13,item.a,item.r*.43)
        if(hypot(m.position.x-position.x,m.position.z-position.z)<1.49){hurt();remove=true}
        if(item.r>18)remove=true
      }else{
        item.t+=dt
        m.rotation.y+=dt*6
        m.position.y=10-66*item.t*item.t
        if(m.position.y<.92){
          if(hypot(m.position.x-position.x,m.position.z-position.z)<2.21)hurt()
          fx.spark(m.position,10,true);item.mark.removeFromParent();remove=true
        }
      }
      if(remove){m.removeFromParent();attacks.splice(i,1)}
    }
    if(!charge&&!wind&&!attacks.length&&cycle>0&&cycle%3===0&&stun<=0&&rhythm!==cycle){
      rhythm=cycle;stun=2.5;next=t+stun+.32
      sound.play('stunned');notify('À bout de souffle · Avis ×2','positive',2.45)
    }
  }
  function view(){
    const portrait=camera.aspect<.87,moving=settings.motion!==false
    const sweep=moving?1-smoothstep(t,0,1.72):0
    const incoming=clamp((enemy.x*sin(angle)+enemy.z*cos(angle)-3)/10,0,1)
    const z=5.12+1.4*sweep+(portrait?1.44:0)+incoming*3.4
    const shake=moving?screen*.24:0
    const eye=angle-(portrait?.027:.061)-sweep*(portrait?.066:.34)
    const distance=radius+z
    camera.position.set(distance*sin(eye),2.31+.8*sweep+2.3*incoming+shake*sin(57*t),distance*cos(eye))
    const lean=angle+.045
    camera.lookAt(sin(lean)*.48,2.65+(portrait?.14:0)+sweep*1.8+1.2*incoming,cos(lean)*.48)
    camera.rotateZ(moving?vel*.0014+shake*.21*sin(48*t):0)
    const fov=(portrait?65:59)+incoming*8+(moving?ready*16:0)
    if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
    camera.updateMatrixWorld()
  }
  function update(dt){
    if(done)return
    t+=dt
    rest=max(0,rest-dt);ready=max(0,ready-dt);reload-=dt;damage=max(0,damage-dt);screen=max(0,screen-dt)
    dash=max(0,dash-dt);iframes=max(0,iframes-dt);stun=max(0,stun-dt);hand-=dt;auto-=dt
    announce-=dt;call.hidden=announce<=0
    if(!defeat){
      const steer=steering()
      if(abs(steer)>.12&&dash<=0)dir=Math.sign(steer)
      vel=damp(vel,dash>0?dir*19:steer*9,dash>0?24:11,dt)
      angle+=dt*vel/radius
      position.set(radius*sin(angle),.035,radius*cos(angle))
      hero.root.rotation.y=angle-Math.atan(vel*.43)
      dangers(dt)
      if(done)return
      if(keys.has('Space')||auto>0)send()
      speech-=dt
      if(speech<=0){
        api.say(info.type,info.name)
        speech=5.8+Math.random()*1.25
      }
    }else{
      defeat+=dt
      state.defeat=min(1,defeat/1.82)
      if(Math.floor(defeat*9)!==Math.floor((defeat-dt)*9))fx.spark(target,22)
      vel=damp(vel,0,8,dt)
      if(defeat>=2.18){
        done=true;api.end(true,{duel:true,duelBonus:finalScore,hits,dodges,lives})
        return
      }
    }
    hero.update(dt,abs(vel),clamp(vel*.072,-1,1),hand>0?(shots%2?1:-1):0,dash>0,false,damage)
    state.time=t;state.stun=stun>0;state.hit=max(0,state.hit-dt*5);state.strike=max(0,state.strike-dt*2.1)
    state.speaking=!$('#dialogue').hidden
    const aim=charge?.a??wind?.a??angle
    face+=Math.atan2(sin(aim-face),cos(aim-face))*min(1,dt*7)
    giant.root.rotation.y=face
    giant.update(dt,state)
    target.copy(enemy);target.y+=5.2+sin(t*3)*.13-state.defeat*3
    target.x+=sin(face)*.98;target.z+=cos(face)*.98
    fx.update(dt,target,position,dash>0||iframes>.3)
    arena.update(dt)
    stage.weather(dt,0,abs(vel),dash>0);view()
    sound.ride?.(dt,abs(vel),vel/14,dash>0)
    flash.style.opacity=damage*(settings.motion===false?.4:1.55)
    shield.style.setProperty('--ready',(1-rest/1.95)*100+'%')
    shield.classList.toggle('wait',rest>0)
    shield.querySelector('span').textContent=rest>0?'Esquive · '+rest.toFixed(1)+' s':'Esquive prête'
    if(lastInput!==!!pad?.active){
      lastInput=!!pad?.active
      label.innerHTML=lastInput?'<kbd>Stick</kbd> Tourner <kbd>✕ / A</kbd> Avis <kbd>R2</kbd> Esquive':
        '<kbd>←</kbd><kbd>→</kbd> Tourner <kbd>Espace</kbd> Avis <kbd>Maj</kbd> Esquive'
    }
  }
  update(0)
  return {...stage,update,handle,resize(){stage.resize();view()},dispose(){
    arena.dispose();giant.dispose();fx.dispose();stage.dispose()
  }}
}
