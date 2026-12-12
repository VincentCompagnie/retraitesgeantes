import * as T from 'three'
import {createStage,enemy} from './render.js'
import {createKiosk} from './kiosks.js'
import {createPlaza} from './plaza.js'
import {stages,cuts,portrait,personas} from './story.js'
import {icon,refreshIcons} from './icons.js'
import {createDefenseFX} from './defense-fx.js'
import './defense.css'

const slots=[[-11,-3],[-4,-3],[3,-3],[10,-3],[-12,3],[-5,3],[2,3],[8,3]]
const stands=[
  {id:'coffee',label:'Café',icon:'coffee',desc:'Ralentit',price:5,range:5.7,delay:.78,care:1.04,color:0xff8237,
    tip:'Ralentit de moitié et amplifie le loto.'},
  {id:'bingo',label:'Loto',icon:'tickets',desc:'En groupe',price:7,range:6.1,delay:1.09,care:1.45,color:0xe389ff,
    tip:'Jusqu’à trois cibles. +50 % après un café.'},
  {id:'radio',label:'Sono',icon:'megaphone',desc:'En continu',price:9,range:7.15,delay:.72,care:2.08,color:0x50eaff,
    tip:'Monte en puissance sur une même cible (+60 % max.).'}
]
const stats={
  walker:[3.05,5],foot:[4,6],scooter:[4.95,7],hunter:[3.65,8],car:[5.5,11]
}
// One letter per visitor, punctuation sets the cadence of the next rush.
// A pause lets slow walkers rally a following group before the bend.
const forecast=[
  '',
  'Pluie · Voitures et scooters 20 % plus rapides.',
  'Gel · La colère remonte de 10 % à chaque seuil.'
]
const profiles={P:'foot',D:'walker',S:'scooter',C:'hunter',V:'car',R:'car'}
const formations=[
  [
    ['Les lève-tôt','PDSP CDSP','Placez vos stands entre deux allées.'],
    ['L’appel du marché','DPC SS VPC SV','Le café regroupe les visiteurs pour le loto.']
  ],[
    ['Alerte aux scooters','PS SS DC PP SV','Les scooters foncent. Un café les freine.'],
    ['Le grand carrefour','CVD SS PCD PP VV','Un barrage de marcheurs couvre les voitures.'],
    ['Sortie de messe','VC PPV SS CVD PP VV','La sono gagne en puissance contre les voitures.']
  ],[
    ['Course en altitude','SVP SS CPD SS CV','Améliorez les stands proches du premier virage.'],
    ['Les rois de la glisse','CCP DD SSS PV SSVV','La cloche met toute la foule en pause.'],
    ['Le roi des retraites','VSPV SSC PCD SV R PPS','La voiture royale coûte 40 % si elle passe.']
  ]
]
function buildWave(level,n){
  const [name,formation,hint]=formations[level][n]
  const order=[]
  let wait=.16
  for(const key of formation){
    if(key===' '){wait+=.64;continue}
    const boss=key==='R'
    order.push({kind:profiles[key],boss,delay:wait+(boss?1.12:0)})
    wait=(boss?1.48:key==='V'?1.31:1.2)-n*.09-level*.10
  }
  return {order,name,hint}
}

const route=new T.CurvePath()
const v=([x,z])=>new T.Vector3(x,.06,z)
function line(a,b){route.add(new T.LineCurve3(v(a),v(b)))}
function turn(a,b,c){route.add(new T.QuadraticBezierCurve3(v(a),v(b),v(c)))}
line([-18,-6],[5.8,-6]);turn([5.8,-6],[7,-6],[7,-4.8]);line([7,-4.8],[7,-1.2])
turn([7,-1.2],[7,0],[5.8,0]);line([5.8,0],[-7.8,0]);turn([-7.8,0],[-9,0],[-9,1.2])
line([-9,1.2],[-9,4.8]);turn([-9,4.8],[-9,6],[-7.8,6]);line([-7.8,6],[10,6])
const length=route.getLength()
const bellDuration=2.5
const cooldown=14
const checkpoints=[.38,.73]

export function createDefense(api){
  const {hud,level,sound,delivered}=api
  const stage=createStage(true,level,api.settings),{scene}=stage
  const map=createPlaza(scene,level)
  const fx=createDefenseFX(scene,api.settings)
  const {waves}=stages[level]
  let balance=10+delivered,budget=100,wave=0,left=0,clock=0,calm=0,ring=0,hold=0
  let active=false,finished=false,chosen=0,mult=1,advance=0,alertTime=0
  let sell=false,focus=-1,freeze=0,bossDown=false,cleared=0,plan=buildWave(level,0)
  const mobs=[],towers=[],lost=[],floats=[]
  const $=s=>hud.querySelector(s)
  hud.innerHTML=`
    <div class="vignette"></div>
    <div id="treasury">
      ${icon('landmark')}
      <div class="civic">Budget <b>100 %</b><div class="civicTrack"><div></div></div></div>
      <i></i>${icon('coins')}<span aria-label="Crédits disponibles">${balance}</span>
    </div>
    <div id="wave"><div><strong></strong><span></span></div><div class="waveTrack"><div></div></div><div class="rollcall"></div></div>
    <div id="squares"></div>
    <div id="tdConsole">
      <div id="nudge" role="status"></div>
      <div class="standBar">${stands.map((s,i)=>`<button class="stand" data-type="${i}" style="--td-tone:#${s.color.toString(16).padStart(6,'0')}" aria-label="${s.label}, ${s.price} crédits. ${s.tip}">${icon(s.icon)}<span>${s.label}<b>${s.price} ${icon('coins')}</b><small>${s.desc}</small></span></button>`).join('')}
        <button id="sale" title="Revendre un stand avant la vague" aria-label="Revendre un stand" aria-pressed="false">${icon('hand-coins')}<span>Revendre</span></button>
        <button id="bell" title="La cloche immobilise la foule pendant 2,5 secondes" aria-label="Cloche, pause syndicale">${icon('bell-ring')}<span>Cloche</span></button>
        <button id="launch">${icon('play')}<span>Lancer la vague</span></button>
      </div>
    </div>
    <div id="dialogue" hidden></div>
    <div id="alert" hidden role="status"></div>
    <div id="bossHealth" hidden><div>Roi des retraites <span></span></div><div class="waveTrack"><div></div></div></div>`
  refreshIcons()
  const shelf=[...hud.querySelectorAll('.stand')]
  const money=$('#treasury span'),health=$('#treasury b'),healthFill=$('.civicTrack div')
  const waveName=$('#wave span'),waveTitle=$('#wave strong'),waveFill=$('#wave .waveTrack div')
  const launch=$('#launch'),bell=$('#bell'),sale=$('#sale'),bellText=$('#bell span')
  const alert=$('#alert'),dialog=$('#dialogue'),status=$('#nudge')
  const bossBox=$('#bossHealth'),bossFill=$('#bossHealth .waveTrack div'),bossPercent=$('#bossHealth span')
  const field=$('#squares')
  const pads=slots.map(([x,z],i)=>{
    const b=document.createElement('button')
    b.className='pad';b.textContent='+';b.setAttribute('aria-label','Emplacement '+(i+1))
    field.append(b)
    b.onclick=()=>place(i)
    b.onpointerenter=e=>{if(e.pointerType!=='touch')inspect(i)}
    b.onpointerleave=()=>clearInspect(i)
    b.onfocus=()=>{if(api.pad?.active||b.matches(':focus-visible'))inspect(i)}
    b.onblur=()=>clearInspect(i)
    return {b,x,z}
  })
  const markers=checkpoints.map(u=>{
    const p=route.getPoint(u),tan=route.getTangent(u)
    const el=document.createElement('div')
    el.className='fiscalGate'
    el.innerHTML='<span>−10 %</span>'
    field.append(el)
    return {p,tan,el}
  })
  function anchor(el,px,py){
    el.style.left=px+'px';el.style.top=py+'px'
  }
  function position(){
    const a=stage.project(0,0,0),b=stage.project(1,0,0)
    const size=T.MathUtils.clamp(Math.hypot(a[0]-b[0],a[1]-b[1])*1.66,35,62)
    pads.forEach(({x,z,b},i)=>{
      const [px,py]=stage.project(x,towers[i]?1.12:.17,z)
      anchor(b,px,py);b.style.width=size+'px'
      const t=towers[i]
      if(t)t.root.rotation.y=innerWidth/innerHeight<.93?Math.PI/2:0
    })
    markers.forEach(({p,tan,el})=>{
      const [x,y]=stage.project(p.x,.14,p.z)
      const [tx,ty]=stage.project(p.x-tan.z*1.1,.14,p.z+tan.x*1.1)
      anchor(el,x,y)
      el.style.width=2*Math.hypot(tx-x,ty-y)+'px'
      el.style.setProperty('--tilt',Math.atan2(ty-y,tx-x)+'rad')
    })
    for(const m of mobs)positionBar(m)
  }
  function message(text,seconds=2.15){
    status.textContent=text;status.hidden=false;hold=seconds
  }
  function statusHint(){
    if(focus>=0)inspect(focus)
    else if(sell)message('Sélectionnez un stand à revendre.',Infinity)
    else if(active){hold=0;status.hidden=true}
    else message(towers.some(Boolean)?plan.hint:'Choisissez un stand, puis un emplacement +',Infinity)
  }
  function inspect(i){
    const t=towers[i],p=pads[i],s=t||stands[chosen]
    focus=i
    fx.preview(p.x,p.z,s.range,sell?0xff7857:s.color)
    if(sell)message(t?'Revendre « '+t.label+' » · +'+t.paid+' crédits':'Choisissez un stand à revendre.',Infinity)
    else if(t)message(t.label+' · Niv. '+t.rank+' · '+(t.rank<3?'Améliorer pour '+t.rank*4+' crédits':'Puissance maximale'),Infinity)
    else message(s.label+' · '+s.price+' crédits · '+s.tip,Infinity)
  }
  function clearInspect(i){
    if(i!==focus)return
    focus=-1;fx.hide()
    statusHint()
  }
  function float(pos,text,tint='gold'){
    if(api.settings?.motion===false)return
    const el=document.createElement('div')
    el.className='fieldPop '+tint
    el.textContent=text
    anchor(el,...stage.project(pos.x,2.38,pos.z))
    field.append(el)
    floats.push({el,t:.82})
  }
  function counters(){
    money.textContent=balance;health.textContent=budget+' %'
    healthFill.style.width=budget+'%'
    $('#treasury').classList.toggle('low',budget<=40)
    shelf.forEach((b,i)=>{
      b.classList.toggle('selected',!sell&&chosen===i)
      b.classList.toggle('poor',balance<stands[i].price)
      b.setAttribute('aria-pressed',String(!sell&&chosen===i))
    })
    const empty=!towers.some(Boolean)
    sale.disabled=empty||active;sale.setAttribute('aria-pressed',String(sell))
    field.classList.toggle('selling',sell)
    launch.disabled=!active&&empty
    bell.disabled=!active||ring>0
  }
  function setWave(){
    waveTitle.textContent='Vague '+(active?wave:wave+1)+' / '+waves
    waveName.textContent=plan.name
    waveFill.style.width=active?'0%':'100%'
    const queue=$('.rollcall')
    queue.hidden=active
    if(!active){
      const team=new Map()
      for(const unit of plan.order){
        const id=unit.boss?'boss':unit.kind
        team.set(id,(team.get(id)||0)+1)
      }
      queue.innerHTML=[...team].map(([id,count])=>{
        const isBoss=id==='boss',label=isBoss?'Roi des retraites':personas[id][0]
        return '<div title="'+label+'" aria-label="'+label+' × '+count+'">'+
          (isBoss?'<b>♛</b>':portrait(id))+'×'+count+'</div>'
      }).join('')
    }
    $('#wave').classList.toggle('running',active)
    markers.forEach(({el})=>el.classList.remove('passed'))
  }
  function choose(i){
    sell=false;chosen=i;counters()
    if(focus>=0&&!towers[focus]){inspect(focus);return}
    focus=-1;fx.hide()
    message(stands[i].label+' · '+stands[i].tip,4)
  }
  shelf.forEach((b,i)=>b.onclick=()=>choose(i))
  sale.onclick=()=>{
    if(sale.disabled)return
    focus=-1;fx.hide()
    sell=!sell;counters();statusHint()
  }
  function sellTower(i){
    const t=towers[i]
    if(!t||active)return
    const p=pads[i]
    balance+=t.paid
    t.root.removeFromParent()
    delete towers[i]
    p.b.classList.remove('built')
    p.b.textContent='+'
    p.b.setAttribute('aria-label','Emplacement '+(i+1))
    p.b.removeAttribute('title')
    sell=false;fx.hide();focus=-1
    fx.burst(t.root.position,t.color)
    float(t.root.position,'+'+t.paid)
    sound.play('place',p.x/16)
    counters();position()
    message(t.label+' revendu · +'+t.paid+' crédits')
  }
  function place(i){
    if(finished)return
    if(sell){sellTower(i);return}
    const t=towers[i],p=pads[i],s=stands[chosen]
    if(t&&t.rank===3){message('Stand au maximum');return}
    const price=t?t.rank*4:s.price
    if(balance<price){message('Il manque '+(price-balance)+' crédit'+(price-balance>1?'s':'')+' !');return}
    balance-=price
    if(t){
      t.rank++;t.range+=.48;t.care*=1.6;t.delay*=.92;t.paid+=price
      t.root.scale.setScalar(1+.075*(t.rank-1))
      message(t.label+' · Niveau '+t.rank+(t.rank===2?' · Prochain niveau pour 8 crédits':' · Puissance maximale'))
      sound.play('upgrade',p.x/16);api.rumble?.(85,.24)
    }else{
      const root=createKiosk(s.id)
      root.position.set(p.x,.09,p.z)
      scene.add(root)
      towers[i]={...s,root,time:0,rank:1,paid:price,lock:null,chain:0}
      message(s.label+' installé · Touchez-le pour l’améliorer (4 crédits).',3)
      sound.play('place',p.x/16)
    }
    const now=towers[i]
    p.b.classList.add('built')
    p.b.innerHTML='<span>'+'★'.repeat(now.rank)+'</span>'
    p.b.setAttribute('aria-label',now.label+' niveau '+now.rank+(now.rank<3?' · Améliorer pour '+now.rank*4+' crédits':' · Maximum'))
    fx.burst(now.root.position,now.color,14)
    fx.ripple(now.root.position,now.color,1.7)
    counters();position()
    if(focus===i)fx.preview(p.x,p.z,now.range,now.color)
  }
  function stopCrowd(){
    if(!active||ring>0)return
    sound.play('bell');ring=cooldown;freeze=bellDuration;bell.disabled=true
    for(const m of mobs)fx.ripple(m.actor.root.position,0x88faff,1.3)
    fx.ripple(new T.Vector3(10,0,6),0x6ef7ff,22)
    api.rumble?.(160,.35)
    message('Pause syndicale · 2,5 s',1.8)
  }
  function begin(){
    if(launch.disabled||finished)return
    if(active){mult=mult===1?2:1;launch.querySelector('span').textContent='Vitesse ×'+mult;return}
    active=true;wave++;left=plan.order.length;advance=0;clock=plan.order[0].delay
    ring=0;freeze=0;cleared=0;sell=false;focus=-1;fx.hide()
    launch.innerHTML=icon('fast-forward')+'<span>Vitesse ×'+mult+'</span>'
    refreshIcons();sound.play('wave');sound.intensity?.(.32+.3*wave/waves)
    setWave()
    const tip=wave===1?(forecast[level]||'La cloche immobilise la foule pendant 2,5 s.'):plan.hint
    message(tip,3.8)
    counters()
  }
  launch.onclick=begin;bell.onclick=stopCrowd
  function spawn(unit,index){
    const {kind,boss}=unit
    const [speed,base]=stats[kind]
    const max=boss?155:base*(1+.35*level+.35*(wave-1))
    const actor=enemy(kind,boss?99:index)
    actor.root.scale.setScalar(1.12)
    actor.root.position.copy(route.getPoint(0))
    scene.add(actor.root)
    const bar=document.createElement('div')
    bar.className='temper';bar.innerHTML='<div></div>';field.append(bar)
    const wet=level===1&&(kind==='car'||kind==='scooter')
    mobs.push({actor,bar,speed:boss?3.13:wet?1.2*speed:speed,max,hp:max,dist:0,slow:0,boss,checkpoint:0,
      half:boss?2.45:kind==='car'?2:kind==='scooter'?.92:.63})
    left--
    if(boss){
      sound.play('boss',-.65)
      api.rumble?.(320,.6)
      bossBox.hidden=false
      dialog.hidden=true
      sound.intensity?.(1)
      message('Le roi des retraites arrive ! −40 % s’il passe.',4.2)
      fx.burst(actor.root.position,0xffcf27,34)
      fx.ripple(actor.root.position,0xffcf27,3)
    }
    if(!alertTime&&bossBox.hidden)api.say(kind)
  }
  function cut(amount){
    budget=Math.max(0,budget-amount)
    const c=cuts[(level*4+lost.length)%cuts.length];lost.push(c)
    alert.hidden=false;dialog.hidden=true;alertTime=4.2
    alert.innerHTML='<strong>−'+amount+' % · '+c[0]+' <small>Fiction</small></strong>'+c[1]
    counters();sound.play('cut')
    api.rumble?.(220,.45)
  }
  function pulse(t,m){
    const combo=t.id==='bingo'&&m.slow>0
    const amp=t.id==='radio'?1+t.chain*.2:combo?1.5:1
    m.hp-=t.care*amp
    if(t.id==='coffee')m.slow=1.65
    if(combo||t.chain===3&&t.id==='radio'){
      if(!m.tagged)float(m.actor.root.position,combo?'+50 %':'+60 %','combo')
      m.tagged=true
    }
    fx.shot(t,m,combo)
  }
  function fire(t,dt){
    t.time-=dt;if(t.time>0)return
    const {x,z}=t.root.position
    let count=0
    // Queueing preserves order along the road, so first in range is nearest city hall.
    for(const m of mobs){
      const p=m.actor.root.position
      if(m.hp<=0||Math.hypot(p.x-x,p.z-z)>t.range)continue
      if(t.id==='radio'){
        t.chain=t.lock===m?Math.min(3,t.chain+1):0
        t.lock=m
      }
      pulse(t,m)
      if(++count===(t.id==='bingo'?3:1))break
    }
    if(!count){t.lock=null;t.chain=0;return}
    t.time=t.delay
    t.root.userData.pulse?.()
    sound.play(t.id,x/16)
  }
  function positionBar(m){
    const p=m.actor.root.position
    const [x,y]=stage.project(p.x,2.4,p.z)
    m.bar.style.transform='translate3d('+x+'px,'+y+'px,0) translateX(-50%)'
    const percent=Math.max(0,100*m.hp/m.max)
    m.bar.firstChild.style.width=percent+'%'
    m.bar.classList.toggle('slow',m.slow>0||freeze>0)
    if(m.boss){
      bossFill.style.width=percent+'%'
      bossPercent.textContent=Math.ceil(percent)+' %'
    }
  }
  function advanceMob(m,dt,ahead){
    m.slow-=dt
    const speed=m.speed*(freeze>0?0:m.slow>0?.49:1)
    const limit=ahead?Math.max(m.dist,ahead.dist-m.half-ahead.half-.27):Infinity
    m.dist=Math.min(m.dist+dt*speed,limit)
    const u=Math.min(1,m.dist/length)
    const p=route.getPoint(u)
    m.actor.root.position.copy(p)
    const tan=route.getTangent(u)
    m.actor.root.rotation.y=Math.atan2(tan.x,tan.z)
    m.actor.update(dt,m.dist===limit?0:speed)
    if(m.checkpoint<checkpoints.length&&u>=checkpoints[m.checkpoint]){
      m.checkpoint++
      if(level===2&&m.hp<m.max){
        m.hp=Math.min(m.max,m.hp+.1*m.max)
        float(p,'Colère !','anger')
        fx.ripple(p,0xff653b,1)
      }
    }
    positionBar(m)
    if(advance<checkpoints.length&&u>=checkpoints[advance]){
      markers[advance++].el.classList.add('passed')
      cut(10);fx.ripple(p,0xf84226,2)
    }
    if(u===1){cut(m.boss?40:20);return true}
    return false
  }
  function finish(ok){
    finished=true
    sound.intensity?.(0)
    api.end(ok,{budget,calm,cuts:lost,boss:bossDown})
  }
  function update(elapsed){
    if(finished)return
    map.update?.(elapsed);stage.weather?.(elapsed,0,0,false)
    hold-=elapsed;alertTime=Math.max(0,alertTime-elapsed)
    alert.hidden=alertTime<=0
    if(hold<=0&&!status.hidden)statusHint()
    const dt=elapsed*mult
    towers.forEach(t=>t.root.userData.update?.(dt))
    fx.update(dt)
    for(let i=floats.length-1;i>=0;i--){
      const f=floats[i]
      f.t-=elapsed
      if(f.t<=0){f.el.remove();floats.splice(i,1)}
      else{
        f.el.style.transform='translate(-50%,'+((f.t-.82)*56)+'px)'
        f.el.style.opacity=Math.min(1,f.t*3)
      }
    }
    if(!active)return
    ring=Math.max(0,ring-dt);freeze=Math.max(0,freeze-dt)
    bell.disabled=ring>0
    bell.classList.toggle('shouting',freeze>0)
    bell.style.setProperty('--recharged',(1-ring/cooldown)*100+'%')
    bellText.textContent=ring>0?Math.ceil(ring)+' s':'Cloche'
    if(left&&freeze<=0&&(clock-=dt)<=0){
      const n=plan.order.length-left
      const unit=plan.order[n],prev=mobs.at(-1)
      const spacing=unit.kind==='car'?2.8:1.1
      if(!prev||prev.dist>prev.half+spacing){
        spawn(unit,n)
        if(left)clock=plan.order[n+1].delay
      }
    }
    for(let i=mobs.length-1;i>=0;i--){
      const m=mobs[i]
      if(m.hp<=0||advanceMob(m,dt,mobs[i-1])){
        if(m.hp<=0){
          balance++;calm++;counters()
          fx.burst(m.actor.root.position,0xffd132,m.boss?38:9)
          float(m.actor.root.position,m.boss?'Roi calmé !':'+1')
          if(m.boss){bossDown=true;sound.play('win')}
        }
        if(m.boss)bossBox.hidden=true
        m.bar.remove();m.actor.root.removeFromParent();mobs.splice(i,1)
        waveFill.style.width=(100*++cleared/plan.order.length)+'%'
        if(budget===0){finish(false);return}
      }
    }
    towers.forEach(t=>fire(t,dt))
    if(!left&&!mobs.length){
      if(wave===waves){finish(true);return}
      active=false;mult=1;balance+=3;plan=buildWave(level,wave)
      launch.innerHTML=icon('play')+'<span>Vague suivante</span>'
      bellText.textContent='Cloche'
      bell.classList.remove('shouting');bell.style.removeProperty('--recharged')
      refreshIcons();counters();setWave();sound.play('win');sound.intensity?.(.15)
      message('Vague repoussée ! +3 crédits',3.3)
    }
  }
  position();counters();setWave();statusHint()
  return {...stage,update,handle(code){
    if(code==='Space')active?stopCrowd():begin()
    if(['Digit1','Digit2','Digit3'].includes(code))choose(+code.slice(-1)-1)
    if(code==='Delete'||code==='Backspace')sale.click()
  },resize(){
    stage.resize();position()
  },dispose(){
    fx.dispose();map.dispose();stage.dispose()
  }}
}
