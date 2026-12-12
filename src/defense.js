import * as T from 'three'
import {createStage,enemy,fxPool} from './render.js'
import {createKiosk} from './kiosks.js'
import {createPlaza} from './plaza.js'
import {stages,cuts} from './story.js'
import {icon,refreshIcons} from './icons.js'

const slots=[[-11,-3],[-4,-3],[3,-3],[10,-3],[-12,3],[-5,3],[2,3],[8,3]]
const stands=[
  {id:'coffee',label:'Café',icon:'coffee',desc:'Ralentit',price:5,range:5.7,delay:.81,care:1.04,color:0xff744e},
  {id:'bingo',label:'Loto',icon:'tickets',desc:'En groupe',price:7,range:6.1,delay:1.13,care:1.63,color:0xee8cff},
  {id:'radio',label:'Sono',icon:'megaphone',desc:'Puissante',price:9,range:7.25,delay:.72,care:2.08,color:0xffdf36}
]
const stats={
  walker:[3.05,5],foot:[4,6],scooter:[4.95,7],hunter:[3.65,8],car:[5.5,11]
}
const route=new T.CurvePath()
function addLine(a,b){route.add(new T.LineCurve3(new T.Vector3(a[0],.06,a[1]),new T.Vector3(b[0],.06,b[1])))}
function turn(a,b,c){route.add(new T.QuadraticBezierCurve3(...[a,b,c].map(([x,z])=>new T.Vector3(x,.06,z))))}
addLine([-18,-6],[5.8,-6]);turn([5.8,-6],[7,-6],[7,-4.8]);addLine([7,-4.8],[7,-1.2])
turn([7,-1.2],[7,0],[5.8,0]);addLine([5.8,0],[-7.8,0]);turn([-7.8,0],[-9,0],[-9,1.2])
addLine([-9,1.2],[-9,4.8]);turn([-9,4.8],[-9,6],[-7.8,6]);addLine([-7.8,6],[10,6])

export function createDefense(api){
  const {hud,level,sound,delivered}=api
  const stage=createStage(true),{scene}=stage
  const map=createPlaza(scene,level),effects=fxPool(scene)
  const {waves}=stages[level]
  let balance=10+delivered,budget=100,wave=0,left=0,clock=0,number=0,calm=0,ring=0,hold=0
  let active=false,finished=false,chosen=0,mult=1,advance=0,alertTime=0
  const mobs=[],towers=[],rays=[],lost=[]
  hud.innerHTML=`
    <div class="vignette"></div>
    <div id="treasury" class="slab">${icon('landmark')}<div>Budget <b>100 %</b></div><i></i>${icon('coins')}<span>${balance}</span></div>
    <div id="wave" class="slab">Vague 1 / ${waves}</div>
    <div id="squares"></div>
    <div class="standBar">${stands.map((s,i)=>`<button class="stand" data-type="${i}">${icon(s.icon)}<span>${s.label} <b>${s.price} ${icon('coins')}</b><small>${s.desc}</small></span></button>`).join('')}
      <button id="bell" title="Sonnez pour immobiliser la foule pendant deux secondes">${icon('bell-ring')}<span>Cloche</span></button>
      <button id="launch">${icon('play')}<span>Lancer la vague</span></button>
    </div>
    <div id="nudge">Choisissez un stand et touchez un +</div>
    <div id="dialogue" hidden></div>
    <div id="alert" hidden></div>`
  refreshIcons()
  const $=s=>hud.querySelector(s)
  const shelf=[...hud.querySelectorAll('.stand')]
  const money=$('#treasury span'),health=$('#treasury b'),waveLabel=$('#wave')
  const launch=$('#launch'),bell=$('#bell'),alert=$('#alert'),dialog=$('#dialogue'),status=$('#nudge')
  const ringGeo=new T.RingGeometry(1.04,1.18,30)
  const ringMat=new T.MeshBasicMaterial({color:0xffe6a3,transparent:true,opacity:.9})
  const range=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0xffdf42,transparent:true,opacity:.22,depthWrite:false}))
  range.rotation.x=-Math.PI*.5;scene.add(range);range.visible=false
  const pads=slots.map(([x,z],i)=>{
    const circle=new T.Mesh(ringGeo,ringMat)
    circle.rotation.x=-Math.PI*.5;circle.position.set(x,.11,z);scene.add(circle)
    const b=document.createElement('button')
    b.className='pad';b.textContent='+';b.setAttribute('aria-label','Emplacement '+(i+1))
    $('#squares').append(b)
    b.onclick=()=>place(i)
    b.onpointerenter=()=>radius(i)
    b.onpointerleave=()=>{range.visible=false}
    return {circle,b,x,z}
  })
  function radius(i){
    const t=towers[i],p=pads[i]
    range.position.set(p.x,.08,p.z)
    range.scale.setScalar(t?t.range:stands[chosen].range);range.visible=true
  }
  function position(){
    const a=stage.project(0,0,0),b=stage.project(1,0,0)
    const size=T.MathUtils.clamp(Math.hypot(a[0]-b[0],a[1]-b[1])*1.34,32,55)
    pads.forEach(({x,z,b},i)=>{
      const [px,py]=stage.project(x,towers[i]?1.12:.17,z)
      b.style.left=px+'px';b.style.top=py+'px';b.style.width=size+'px'
    })
  }
  function show(msg,time=2.1){
    status.textContent=msg;status.hidden=false;hold=time
  }
  function counters(){
    money.textContent=balance;health.textContent=budget+' %'
    health.classList.toggle('low',budget<=40)
    shelf.forEach((b,i)=>{
      b.classList.toggle('selected',chosen===i)
      b.classList.toggle('poor',balance<stands[i].price)
      b.setAttribute('aria-pressed',String(chosen===i))
    })
    launch.disabled=!active&&!towers.some(Boolean)
    bell.disabled=!active||ring>0
  }
  function choose(i){chosen=i;counters();show(stands[i].label+' · '+stands[i].desc+' · Choisissez un +')}
  shelf.forEach((b,i)=>b.onclick=()=>choose(i))
  function place(i){
    const t=towers[i],p=pads[i],s=stands[chosen]
    if(t&&t.rank===3){show('Stand au maximum');return}
    const price=t?t.rank*4:s.price
    if(balance<price){show('Il manque '+(price-balance)+' crédit'+(price-balance>1?'s':'')+' !');return}
    balance-=price
    if(t){
      t.rank++;t.range+=.48;t.care*=1.6;t.delay*=.92
      t.root.scale.setScalar(1+.08*(t.rank-1))
      show(t.label+' · Niveau '+t.rank)
    }else{
      const root=createKiosk(s.id)
      root.position.set(p.x,.09,p.z)
      if(innerHeight>innerWidth)root.rotation.y=Math.PI/2
      scene.add(root)
      towers[i]={...s,root,time:0,rank:1}
      show(s.label+' installé · Touchez-le pour l’améliorer')
    }
    const now=towers[i]
    p.b.classList.add('built')
    p.b.innerHTML='<span>'+'★'.repeat(now.rank)+'</span>'
    p.b.title=now.label+' niveau '+now.rank+(now.rank<3?' · Améliorer pour '+now.rank*4+' crédits':' · Maximum')
    p.b.setAttribute('aria-label',p.b.title);p.circle.visible=false
    sound.play('place')
    effects.burst(new T.Vector3(p.x,1.5,p.z),now.color,14)
    counters();position();if(range.visible)radius(i)
  }
  function stopCrowd(){
    if(!active||ring>0)return
    sound.play('bell');ring=14;bell.disabled=true
    mobs.forEach(m=>{m.sleep=2.5;effects.burst(m.actor.root.position,0x88faff,6)})
    show('Pause syndicale · 2,5 s')
  }
  function begin(){
    if(launch.disabled)return
    if(active){mult=mult===1?2:1;launch.querySelector('span').textContent='Vitesse ×'+mult;return}
    active=true;wave++;left=6+wave*2+level*2;number=0;advance=0;clock=.1;ring=0
    launch.innerHTML=icon('fast-forward')+'<span>Vitesse ×'+mult+'</span>'
    refreshIcons();sound.play('wave');waveLabel.textContent='Vague '+wave+' / '+waves
    show('La cloche immobilise la foule',2.4);counters()
  }
  launch.onclick=begin;bell.onclick=stopCrowd
  function spawn(){
    const kind=['foot','walker','scooter','hunter','car','scooter','walker','foot','hunter','car'][(number+level+wave-1)%10]
    const [speed,base]=stats[kind]
    const max=base*(1+.26*level+.26*(wave-1))
    const actor=enemy(kind,number++)
    actor.root.scale.setScalar(1.12);scene.add(actor.root)
    const bar=document.createElement('div')
    bar.className='temper';bar.innerHTML='<div></div>';$('#squares').append(bar)
    mobs.push({actor,bar,speed,max,hp:max,dist:0,slow:0,sleep:0,half:kind==='car'?2:kind==='scooter'?.92:.63})
    left--
    if(!alertTime)api.say(kind)
  }
  function cut(amount){
    budget=Math.max(0,budget-amount)
    const c=cuts[(level*4+lost.length)%cuts.length];lost.push(c)
    alert.hidden=false;dialog.hidden=true;alertTime=4.2
    alert.innerHTML='<strong>−'+amount+' % · '+c[0]+' <small>Fiction</small></strong>'+c[1]
    counters();sound.play('cut')
  }
  const beamGeo=new T.CylinderGeometry(.065,.065,1,6)
  const rayMats=stands.map(s=>new T.MeshBasicMaterial({color:s.color}))
  const up=new T.Vector3(0,1,0)
  function pulse(t,m){
    const a=t.root.position.clone();a.y=2.4
    const b=m.actor.root.position.clone();b.y=1
    const ray=new T.Mesh(beamGeo,rayMats[stands.findIndex(s=>s.id===t.id)])
    ray.position.lerpVectors(a,b,.5)
    ray.scale.y=a.distanceTo(b)
    ray.quaternion.setFromUnitVectors(up,a.sub(b).normalize())
    rays.push({ray,time:.17});scene.add(ray)
    m.hp-=t.care
    if(t.id==='coffee')m.slow=1.65
    effects.burst(b,t.color,4)
  }
  function fire(t,dt){
    t.time-=dt;if(t.time>0)return
    const {x,z}=t.root.position
    const near=mobs.filter(m=>{
      const p=m.actor.root.position
      return m.hp>0&&Math.hypot(p.x-x,p.z-z)<=t.range
    }).sort((a,b)=>b.dist-a.dist)
    if(!near.length)return
    for(const m of near.slice(0,t.id==='bingo'?3:1))pulse(t,m)
    t.time=t.delay;sound.play('pulse')
  }
  function advanceMob(m,dt,ahead){
    m.slow-=dt;m.sleep-=dt
    const speed=m.speed*(m.sleep>0?0:m.slow>0?.49:1)
    const limit=ahead?Math.max(m.dist,ahead.dist-m.half-ahead.half-.27):Infinity
    m.dist=Math.min(m.dist+dt*speed,limit)
    const u=Math.min(1,m.dist/route.getLength())
    const p=route.getPoint(u)
    m.actor.root.position.copy(p)
    const tan=route.getTangent(u)
    m.actor.root.rotation.y=Math.atan2(tan.x,tan.z)
    m.actor.update(dt,m.dist===limit?0:speed)
    const [x,y]=stage.project(p.x,2.4,p.z)
    m.bar.style.transform='translate3d('+x+'px,'+y+'px,0) translateX(-50%)'
    m.bar.firstChild.style.width=Math.max(0,100*m.hp/m.max)+'%'
    m.bar.classList.toggle('slow',m.slow>0||m.sleep>0)
    if(u>=.38&&advance===0){advance=1;cut(10)}
    if(u>=.73&&advance===1){advance=2;cut(10)}
    if(u===1){cut(20);return true}
    return false
  }
  function finish(ok){
    finished=true
    api.end(ok,{budget,calm,cuts:lost})
  }
  function update(elapsed){
    if(finished)return
    hold-=elapsed;alertTime=Math.max(0,alertTime-elapsed)
    alert.hidden=alertTime<=0;status.hidden=hold<=0
    const dt=elapsed*mult
    effects.update(dt)
    for(let i=rays.length-1;i>=0;i--){
      const r=rays[i];r.time-=dt
      if(r.time<=0){r.ray.removeFromParent();rays.splice(i,1)}
    }
    if(!active)return
    ring=Math.max(0,ring-dt)
    bell.disabled=ring>0;bell.querySelector('span').textContent=ring>0?Math.ceil(ring)+' s':'Cloche'
    if(left&&(clock-=dt)<=0){clock=1.61-.09*level-.11*wave;spawn()}
    for(let i=mobs.length-1;i>=0;i--){
      const m=mobs[i]
      if(m.hp<=0||advanceMob(m,dt,mobs[i-1])){
        if(m.hp<=0){
          balance++;calm++;counters()
          effects.burst(m.actor.root.position,0xffd132,12,.21)
        }
        m.bar.remove();m.actor.root.removeFromParent();mobs.splice(i,1)
        if(budget===0){finish(false);return}
      }
    }
    towers.forEach(t=>fire(t,dt))
    if(!left&&!mobs.length){
      if(wave===waves){finish(true);return}
      active=false;mult=1;balance+=3
      launch.innerHTML=icon('play')+'<span>Vague suivante</span>'
      bell.querySelector('span').textContent='Cloche'
      refreshIcons();counters();sound.play('win')
      show('Vague repoussée ! +3 crédits',6)
    }
  }
  position();counters();hold=12
  return {...stage,update,handle(code){
    if(code==='Space')active?stopCrowd():begin()
    if(['Digit1','Digit2','Digit3'].includes(code))choose(+code.slice(-1)-1)
  },resize(){
    stage.resize();position();towers.forEach(t=>t.root.rotation.y=innerHeight>innerWidth?Math.PI/2:0)
  },dispose(){
    effects.dispose();ringGeo.dispose();ringMat.dispose();range.geometry.dispose();range.material.dispose()
    beamGeo.dispose();rayMats.forEach(m=>m.dispose())
    map.dispose();stage.dispose()
  }}
}
