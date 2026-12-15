import * as T from 'three'
import {createStage,enemy} from './render.js'
import {createDefenseFX} from './defense-fx.js'
import {createHyperStore} from './hyper-store.js'
import {createStand,createLoot} from './hyper-props.js'
import {cell,col,row,entries,queueFor,trace,sites,offers,waves,HyperRush,PITCH,STOCK,intercomDelay,upgradeCost} from './hyper-rules.js'
import {icon,refreshIcons} from './icons.js'
import {hyperFX} from './hyper-fx.js'
import {shopCamera} from './hyper-camera.js'
import './hyper.css'

const shelfNames=['Frigos','Cristaline']
const goods=['Frigo','Pack']
const colors=['#ff572a','#118dfb']
const hints=[
  'La dégustation ralentit les clients et renforce les bons.',
  'Les bons distraient trois clients à la fois.',
  'La caisse express gagne 60 % d’efficacité sur les chariots.'
]
const xyz=id=>[(col(id)-6)*PITCH,0,(row(id)-3)*PITCH]
const money=v=>v+' '+(v>1?'crédits':'crédit')

export function createHyper(api){
  const {hud,sound,settings={}}=api
  const stage=createStage(true,0,settings),{scene,camera,project}=stage
  // Fluorescent fill and a warmer key from the shop windows.
  for(const light of scene.children){
    if(light.isHemisphereLight){light.color.setHex(0xe4f6ff);light.groundColor.setHex(0xa6b8da);light.intensity=1.50}
    if(light.isDirectionalLight&&light.intensity>1){light.color.setHex(0xffefd7);light.position.set(-16,31,16);light.intensity=2.42}
    if(light.material?.uniforms?.uTravel)light.visible=false
  }
  scene.background=new T.Color(0x7dacc8)
  const rim=new T.DirectionalLight(0xc8eeff,1.08)
  rim.position.set(1,1.2,-1.7)
  scene.add(rim)
  const store=createHyperStore(scene)
  const markings=hyperFX(scene,settings)
  const fx=createDefenseFX(scene,settings)
  const model=new HyperRush(event)
  const builds=new Map(), people=new Map(), cells=new Map(), pops=[]
  const $=s=>hud.querySelector(s)
  let portrait=false,mode=0,aim=-1,selling=false,speed=1,open=0,elapsed=0
  let accumulator=0,infoTime=0,dialogueTime=0,endDelay=0,disposed=false,hover=-1,microLabel=''
  const setText=(el,str)=>{if(el.textContent!==String(str))el.textContent=str}
  hud.innerHTML=`
    <div class="hyperShade"></div>
    <button class="hyperLive" aria-label="Retour à la vue tactique" hidden>
      <span>Hyper 8</span><b></b><small>Vue tactique ${icon('grid-3x3')}</small>
    </button>
    <div class="hyperLedger">
      <div class="hyperCoin">${icon('coins')}<b></b><small>Crédits</small></div>
      ${shelfNames.map((name,i)=>`<div class="hyperStock" data-stock="${i}"><img class="hyperModel" alt="" src="./hyper/${i?'water':'fridge'}.webp"><div><small>${name}</small><b></b><span></span></div></div>`).join('')}
    </div>
    <div class="hyperWave"><strong></strong><span></span><i></i></div>
    <svg class="hyperMap" width="100%" height="100%" aria-hidden="true"></svg>
    <div class="hyperSpots"></div>
    <div class="hyperActors"></div>
    <div class="hyperConsole">
      <div class="hyperFeedback"><div class="hyperInfo" role="status"></div><div id="dialogue" hidden></div></div>
      <div class="hyperTools">
        ${offers.map((offer,n)=>`<button class="hyperOffer" data-kind="${n}" style="--accent:#${offer.color.toString(16)}" title="${hints[n]}" aria-label="${offer.name}, ${money(offer.price)}. ${hints[n]}">
          <span class="hyperSymbol"><img class="hyperModel" src="./hyper/${offer.id}.webp" alt=""></span>
          <span class="hyperDesc"><b>${offer.name}</b><small>${offer.desc}</small></span>
          <span class="hyperCost">${offer.price}${icon('coins')}</span>
        </button>`).join('')}
        <button class="hyperSell" title="Revendre entre les vagues" aria-label="Revendre un stand">${icon('hand-coins')}<small>Revendre</small></button>
        <button class="hyperCam">${icon('camera')}<small>Caméra</small></button>
        <button class="hyperSpeed" title="Vitesse de la partie" aria-label="Vitesse de la partie">${icon('fast-forward')}<small>×1</small></button>
        <button class="hyperGo">${icon('play')}<span>Ouvrir à 8 h</span></button>
        <button class="hyperMic" aria-label="Annonce micro pour immobiliser la foule" title="L’annonce immobilise les clients pendant 2,8 secondes" hidden>${icon('megaphone')}<span>Annonce micro</span></button>
      </div>
    </div>`
  refreshIcons()
  const shots=shopCamera(hud,model,people,settings,close=>{
    if(close)releaseAim()
    infoTime=0
    defaultHint(close)
  })
  const info=$('.hyperInfo'),dialogue=$('#dialogue'),bar=$('.hyperActors'),aisles=$('.hyperMap')
  const go=$('.hyperGo'),mic=$('.hyperMic'),sell=$('.hyperSell'),boost=$('.hyperSpeed')
  const choices=[...hud.querySelectorAll('.hyperOffer')],stocks=[...hud.querySelectorAll('.hyperStock')]
  const waveTitle=$('.hyperWave strong'),waveLabel=$('.hyperWave span'),waveProgress=$('.hyperWave i')
  const credits=$('.hyperCoin b'),creditLabel=$('.hyperCoin small')
  const setMessage=(line,seconds=2.5,warn=false)=>{
    infoTime=seconds
    info.classList.toggle('warn',warn)
    info.textContent=line
    if(warn)dialogue.hidden=true
  }
  function defaultHint(close=shots.active){
    if(infoTime>0)return
    const hint=close?'Touchez la scène pour revenir à la vue tactique.':selling?'Touchez un stand pour récupérer tous ses crédits.':model.active?
      'Interceptez les chariots avant la caisse !':!model.stands.size?
      'Choisissez un stand et touchez un + pour le placer.':'Touchez un stand pour l’améliorer. Gardez un article de chaque.'
    setMessage(hint,0)
  }
  function stock(){
    setText(credits,model.credits)
    setText(creditLabel,model.credits>1?'Crédits':'Crédit')
    for(const [i,el] of stocks.entries()){
      const remaining=STOCK-model.lost[i],carts=remaining-model.stock[i]
      setText(el.querySelector('b'),remaining+'/'+STOCK)
      setText(el.querySelector('span'),carts?'dont '+carts+' en route':'')
      el.classList.toggle('low',remaining<=2)
      el.setAttribute('aria-label',shelfNames[i]+' · '+remaining+' sur '+STOCK+', '+carts+' en chariot')
    }
    for(const [i,btn] of choices.entries())btn.classList.toggle('tooDear',offers[i].price>model.credits)
  }
  function progress(){
    const wave=waves[model.wave],done=model.spawned-model.shoppers.length
    setText(waveTitle,'Vague '+(model.wave+1)+' / '+waves.length)
    const count=model.active?wave.count-done:wave.count
    setText(waveLabel,wave.title+' · '+count+(count===1?' client':' clients'))
    waveProgress.style.transform='scaleX('+(model.active?done/wave.count:1)+')'
  }
  function buttons(){
    sell.disabled=model.active
    sell.setAttribute('aria-pressed',String(selling))
    go.hidden=model.active;mic.hidden=!model.active
    setText(go.querySelector('span'),model.wave?'Vague suivante':'Ouvrir à 8 h')
    boost.setAttribute('aria-pressed',String(speed===2))
    setText(boost.querySelector('small'),'×'+speed)
    for(const [i,btn] of choices.entries())btn.setAttribute('aria-pressed',String(!selling&&i===mode))
    hud.classList.toggle('hyperSelling',selling)
    hud.classList.toggle('hyperRush',model.active)
    progress();stock()
  }
  function micro(){
    if(!model.active)return
    const lock=model.mic>0
    const label=model.freeze>0?'Stop !':lock?Math.ceil(model.mic)+' s':'Annonce micro'
    if(label===microLabel)return
    microLabel=label
    mic.disabled=lock
    mic.classList.toggle('onAir',model.freeze>0)
    mic.style.setProperty('--ready',((1-model.mic/intercomDelay)*100)+'%')
    mic.querySelector('span').textContent=label
  }
  function setSlot(id){
    const t=model.stands.get(id)
    const b=cells.get(id)
    b.classList.toggle('placed',!!t)
    b.classList.toggle('maxed',t?.level===2)
    b.setAttribute('aria-label',t?t.type.name+' · '+(t.level===2?'niveau 2':'Améliorer pour '+money(upgradeCost(t))):
      'Poser un stand, colonne '+col(id)+', rangée '+(row(id)+1))
  }
  function drawRoutes(paths=model.paths){
    aisles.style.display=model.active?'none':''
    if(model.active)return
    const stroke=(id,dest,color)=>{
      const points=trace(id,dest,paths).map(k=>project(...xyz(k)).map(Math.round).join(',')).join(' ')
      return '<polyline class="hyperPathBorder" points="'+points+'"/><polyline stroke="'+color+'" points="'+points+'"/>'
    }
    aisles.innerHTML=entries.map((id,i)=>stroke(id,i,colors[i])).join('')
  }
  function preview(id){
    if(hover!==-1)cells.get(hover)?.classList.remove('lit','forbidden')
    hover=id
    fx.hide()
    const b=cells.get(id)
    if(!b){drawRoutes();return}
    const t=model.stands.get(id)
    const [x,,z]=xyz(id),item=t?.type||offers[mode]
    b.classList.add('lit')
    if(selling){drawRoutes();return}
    const paths=t?model.paths:model.preview(id)
    if(paths){
      fx.preview(x,z,PITCH*(item.range+(t?.level===2?.46:0)),item.color)
      drawRoutes(paths)
    }else{
      b.classList.add('forbidden')
      drawRoutes()
    }
    if(t&&infoTime<.6)setMessage(t.type.name+' · '+(t.level===2?'Niveau maximum':'Améliorer pour '+money(upgradeCost(t))),.55)
  }
  function activate(id){
    if(model.finished)return
    const error=selling?model.sell(id):model.buy(id,mode)
    if(error){setMessage(error,1.9,true);sound.play('brake');return}
    if(selling)selling=false
    buttons();setSlot(id);preview(aim)
  }
  function choose(n){
    shots.exit()
    mode=(n+offers.length)%offers.length
    selling=false
    buttons();preview(aim);setMessage(hints[mode])
  }
  function releaseAim(){aim=-1;preview(-1)}
  for(const id of sites){
    const b=document.createElement('button')
    b.className='hyperSpot';b.dataset.site=String(id);b.tabIndex=-1
    cells.set(id,b);setSlot(id)
    b.onpointerenter=e=>{if(e.pointerType==='mouse'){aim=-1;preview(id)}}
    b.onpointerleave=()=>{if(hover===id&&aim===-1)preview(-1)}
    b.onclick=()=>{b.blur();aim=-1;activate(id)}
    $('.hyperSpots').appendChild(b)
  }
  choices.forEach((b,i)=>b.onclick=()=>{b.blur();choose(i)})
  go.onclick=()=>{go.blur();model.launch()}
  mic.onclick=()=>{mic.blur();model.announce()}
  boost.onclick=()=>{boost.blur();speed=3-speed;buttons()}
  sell.onclick=()=>{
    shots.exit();sell.blur();selling=!selling
    infoTime=0;preview(aim);buttons();defaultHint()
  }
  function handle(code){
    if(model.finished)return
    if(code==='KeyC'){shots.toggle();return}
    if(shots.active&&(code.startsWith('Arrow')||['Space','Delete','Backspace'].includes(code)))shots.exit()
    if(code==='Enter'||code==='NumpadEnter')model.launch()
    if(code==='KeyM')model.announce()
    if(code==='KeyF')boost.click()
    if(code==='BracketLeft'||code==='BracketRight')choose(mode+(code==='BracketLeft'?-1:1))
    if(/^Digit[123]$/.test(code))choose(+code.slice(-1)-1)
    if(code==='Delete'||code==='Backspace'){
      if(aim>=0&&model.stands.has(aim)&&!model.active){selling=true;activate(aim)}
      else if(!model.active)sell.click()
    }
    if(code==='Space'){
      if(aim===-1){aim=cell(5,3);preview(aim)}
      else activate(aim)
    }
    if(!code.startsWith('Arrow'))return
    const dx=Number(code==='ArrowRight')-Number(code==='ArrowLeft')
    const dy=Number(code==='ArrowDown')-Number(code==='ArrowUp')
    if(aim===-1)aim=cell(5,3)
    else{
      let x=col(aim),y=row(aim)
      for(let n=0;n<12;n++){
        x+=portrait?-dy:dx;y+=portrait?dx:dy
        if(x<1||x>11||y<0||y>6)break
        if(cells.has(cell(x,y))){aim=cell(x,y);break}
      }
    }
    preview(aim)
  }

  function float(root,text,flavor=''){
    const el=document.createElement('span')
    const p=root.position
    const [x,y]=project(p.x,1.95,p.z)
    el.className='hyperFloat '+flavor;el.textContent=text
    el.style.left=x+'px';el.style.top=y+'px'
    bar.appendChild(el);pops.push({el,t:.94})
  }
  // The customers waiting at each sliding door join the actual rush.
  // Keep the head of each queue visible without drawing the whole coach.
  const queues=[[],[]]
  function fillQueues(){
    queues.forEach((q,door)=>{
      for(const [i,kind] of queueFor(model.wave,door).slice(0,4).entries()){
        const a=enemy(kind,i+3*door)
        a.root.scale.setScalar(kind==='scooter'?1:1.13)
        a.root.position.set(-17.48-Math.floor(i/2)*1.47,.026,(door?4.6:-4.6)+(i%2?.72:-.72))
        a.root.rotation.y=Math.PI/2+(i%2?.14:-.14)
        scene.add(a.root)
        q.push(a)
      }
    })
  }
  function advanceQueues(dt){
    queues.forEach((q,door)=>{
      for(const [i,a] of q.entries()){
        const p=a.root.position,prev=p.x
        p.x=T.MathUtils.damp(p.x,-17.48-Math.floor(i/2)*1.47,6,dt)
        p.z=T.MathUtils.damp(p.z,(door?4.6:-4.6)+(i%2?.72:-.72),5,dt)
        a.update(dt,(p.x-prev)/Math.max(dt,.001))
      }
    })
  }
  function spawn(m){
    const actor=queues[m.target].shift()||enemy(m.kind,m.slot)
    actor.root.scale.setScalar(m.kind==='scooter'?1.09:m.kind==='foot'?1.30:1.23)
    const label=document.createElement('div')
    label.className='hyperMeter';label.innerHTML='<i></i>'
    bar.appendChild(label)
    const entity={actor,label,fill:label.firstChild,angle:Math.PI/2,x:m.x,y:m.y}
    people.set(m,entity)
    scene.add(actor.root)
    sync(m,entity,0)
    if(dialogueTime<=0&&infoTime<1){
      api.say?.(m.kind)
      dialogueTime=6
    }
    progress()
  }
  function sync(m,e,dt){
    const dx=m.x-e.x,dy=m.y-e.y
    const v=Math.hypot(dx,dy)
    const {root}=e.actor
    if(v>.0001){
      const diff=Math.atan2(dx,dy)-e.angle
      e.angle+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*18)
    }
    root.rotation.y=e.angle
    const offset=m.drift
    root.position.set((m.x-6)*PITCH+Math.cos(e.angle)*offset,.026,(m.y-3)*PITCH-Math.sin(e.angle)*offset)
    e.actor.update(dt,v*PITCH/Math.max(.0001,dt))
    e.x=m.x;e.y=m.y
    if(e.loot){
      const cart=e.loot.root
      cart.position.copy(root.position)
      const reach=m.kind==='foot'?1.04:1.47
      cart.position.x+=Math.sin(e.angle)*reach;cart.position.z+=Math.cos(e.angle)*reach
      cart.rotation.y=e.angle
    }
    const [x,y]=project(root.position.x,m.kind==='scooter'?2.16:2.55,root.position.z)
    e.label.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)'
    const ratio=Math.max(0,m.hp/m.max)
    e.fill.style.transform='scaleX('+ratio+')'
    e.label.classList.toggle('full',ratio===1&&!m.carry)
    e.label.classList.toggle('dazed',m.slow>0||model.freeze>0)
  }
  function despawn(e){
    e.actor.root.removeFromParent()
    e.label.remove()
    e.loot?.root.removeFromParent();e.loot?.dispose()
  }
  function event(name,item,targets){
    if(name==='place'||name==='upgrade'||name==='sale'){
      if(name==='place'){
        const prop=createStand(item.type.id)
        prop.root.position.set(...xyz(item.id))
        prop.root.rotation.y=portrait?-Math.PI/2:0
        prop.kick=1
        builds.set(item,prop);scene.add(prop.root)
      }
      const prop=builds.get(item)
      fx.burst(prop.root.position,item.type.color,14)
      if(name==='sale'){
        float(prop.root,'+'+item.paid);prop.root.removeFromParent();prop.dispose()
        builds.delete(item);sound.play('pickup')
        setMessage('Stand revendu · +'+money(item.paid),1.25)
      }else{
        sound.play(name)
        prop.kick=1
        setMessage(name==='upgrade'?item.type.name+' · Niveau 2':item.type.name+' · '+item.type.desc,1.3)
      }
    }
    if(name==='launch'){
      selling=false;microLabel='';releaseAim()
      sound.play('wave');api.rumble?.(105,.26)
      buttons();micro();shots.launch()
      setMessage(['8 h pile ! Les portes s’ouvrent.','Un car entier devant chaque porte !','Dernière démarque !'][item],1.3)
    }
    if(name==='break'){
      shots.exit();dialogue.hidden=true;speed=1;fillQueues()
      setMessage('Vague repoussée ! +4 crédits pour équiper les allées.',3)
      sound.play('win');buttons();releaseAim()
    }
    if(name==='announce'){
      dialogue.hidden=true
      sound.play('bell');api.rumble?.(145,.49)
      setMessage('« Une Clio beige gêne le passage. »   ·   File à l’arrêt !',2.75)
      for(const {actor} of people.values())fx.ripple(actor.root.position,0x55efff,1.62)
    }
    if(name==='arrive')spawn(item)
    if(name==='fire'){
      const creator=builds.get(item)
      const cue={sample:'coffee',coupon:'bingo',till:'radio'}[item.type.id]
      creator.kick=1
      sound.play(cue,creator.root.position.x/21)
      for(const m of targets){
        const e=people.get(m)
        fx.shot({root:creator.root,id:cue,color:item.type.color,height:1.75},e,m.carry)
      }
    }
    if(name==='take'){
      const e=people.get(item)
      e.loot=createLoot(item.target)
      e.loot.root.scale.setScalar(1.14)
      scene.add(e.loot.root)
      e.label.classList.add('carrying')
      e.label.style.setProperty('--loot','url("./hyper/'+(item.target?'water':'fridge')+'.webp")')
      e.label.dataset.loot=item.target?'EAU':'−50 %'
      e.label.style.setProperty('--type',colors[item.target])
      const stockEl=stocks[item.target]
      stockEl.getAnimations().forEach(a=>a.cancel())
      if(settings.motion)stockEl.animate([{transform:'scale(1)'},{transform:'scale(1.09)',filter:'brightness(1.65)'},{transform:'scale(1)'}],{duration:420})
      fx.ripple(e.actor.root.position,0xfe6622)
      sound.play('cut');stock()
    }
    if(name==='calm'||name==='escape'){
      const e=people.get(item)
      const lost=name==='escape'
      if(lost){
        float(e.actor.root,'−1 '+goods[item.target],'theft')
        setMessage(item.target?'Un pack en moins. La piscine ferme le lundi.':'Un frigo en moins. Adieu la cantine du mercredi.',2.2,true)
        sound.play('hit');api.rumble?.(170,.42)
      }else{
        float(e.actor.root,item.carry?goods[item.target]+' sauvé !':'+1',item.carry?'saved':'')
        sound.play(item.carry?'perfect':'pickup')
      }
      fx.burst(e.actor.root.position,lost?0xff492b:item.carry?0x16ffbe:0xffcb22,item.carry?20:9)
      despawn(e);people.delete(item)
      stock()
    }
    if(name==='end'){
      shots.exit();endDelay=.8;dialogue.hidden=true
      setMessage(item.win?'Inventaire terminé !':'Rupture de stock !',1,!item.win)
    }
  }
  function resize(){
    stage.resize()
    portrait=innerWidth<innerHeight*.94
    store.resize(portrait);shots.resize()
    const top=waveTitle.parentNode.getBoundingClientRect().bottom+5
    const footer=innerHeight-$('.hyperConsole').getBoundingClientRect().top+2
    const scale=Math.max((portrait?17.1:38.2)/(innerWidth-6),(portrait?33.6:16.55)/Math.max(100,innerHeight-top-footer))
    const w=innerWidth*scale,h=innerHeight*scale
    const offset=(top-footer)*.5*scale+(portrait?.16:1.01),center=portrait?0:-1.04
    Object.assign(camera,{left:center-w/2,right:center+w/2,top:h/2+offset,bottom:-h/2+offset})
    camera.position.set(portrait?-22:0,portrait?32.62:28.6,portrait?0:22)
    camera.lookAt(0,0,0)
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
    hud.style.setProperty('--hyperUnit',PITCH/scale+'px')
    for(const [id,b] of cells){
      const [x,y]=project(...xyz(id))
      b.style.left=x+'px';b.style.top=y+'px'
    }
    for(const prop of builds.values())prop.root.rotation.y=portrait?-Math.PI/2:0
    for(const [m,e] of people)sync(m,e,0)
    for(const p of pops)p.el.remove()
    pops.length=0;drawRoutes()
  }
  function update(dt){
    if(disposed)return
    if(endDelay>0){
      endDelay-=dt
      if(endDelay<=0)api.end(model.outcome.win,model.outcome.result)
      return
    }
    const delta=dt*speed
    // Substep movement independently from rendering, including at double speed.
    accumulator+=delta
    while(accumulator>=1/60){
      model.tick(1/60)
      accumulator-=1/60
    }
    advanceQueues(delta)
    elapsed+=delta
    dialogueTime-=dt
    if(infoTime>0){infoTime-=dt;if(infoTime<=0)defaultHint()}
    for(const [m,e] of people)sync(m,e,delta)
    for(const [t,p] of builds){
      p.kick=Math.max(0,p.kick-delta*4.8)
      p.update(settings.motion?elapsed:0,t.level,settings.motion?p.kick:0)
    }
    for(let n=pops.length-1;n>=0;n--){
      const p=pops[n]
      p.t-=dt
      if(p.t<=0){p.el.remove();pops.splice(n,1);continue}
      p.el.style.opacity=Math.min(1,3*p.t)
      p.el.style.transform='translate(-50%, '+(-100-(settings.motion?100*(1-p.t):0))+'%)'
    }
    open=T.MathUtils.damp(open,model.active?1:0,10,delta)
    store.update(delta,open,model.stock)
    shots.update(dt);fx.update(delta)
    markings.update(people,elapsed,model.freeze>0)
    progress();micro()
  }
  fillQueues();buttons();defaultHint();resize()
  setMessage('Gardez un frigo et un pack ! Placez vos stands sur les +.',5)
  store.update(0,0,model.stock)
  return {...stage,handle,resize,update,
    render(frozen){stage.render(frozen,shots.view)},
    dispose(){
      disposed=true
      for(const e of people.values())despawn(e)
      for(const p of builds.values())p.dispose()
      markings.dispose();fx.dispose();store.dispose();stage.dispose()
    }}
}
