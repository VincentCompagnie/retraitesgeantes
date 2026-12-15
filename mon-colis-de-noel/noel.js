import './noel.css'
import * as T from 'three'
import {createIcons,Gift,Play,Wind,Pause,Volume2,VolumeX,Maximize,Minimize,Radio,ChevronLeft,ChevronRight,SkipForward,Timer,X,Home,RotateCcw} from 'lucide'
import {createEcrin} from './ecrin.js'
import {createMonique} from './monique.js'
import {createReveillon} from './reveillon.js'
import {createFestins} from './festins.js'
import {createPartie,clock} from './partie.js'
import {createFrance} from './france.js'
import {soundtrack,radio} from './son.js'

const icons={Gift,Play,Wind,Pause,Volume2,VolumeX,Maximize,Minimize,Radio,ChevronLeft,ChevronRight,SkipForward,Timer,X,Home,RotateCcw}
const $=s=>document.querySelector(s),paint=()=>createIcons({icons,attrs:{'aria-hidden':'true'}})
const icon=id=>'<i data-lucide="'+id+'"></i>'
const read=(k,fb)=>{try{return JSON.parse(localStorage.getItem('colis1.'+k))??fb}catch{return fb}}
const save=(k,v)=>{try{localStorage.setItem('colis1.'+k,JSON.stringify(v))}catch{}}
const settings=read('options',{muted:false,quality:'auto'})
const canvas=$('#jeu'),veil=$('#veil'),panel=$('#panel'),ticker=$('#ticker'),voice=$('#voice')
const sound=soundtrack(settings.muted),camera=new T.PerspectiveCamera(51,innerWidth/innerHeight,.04,180)
const held=new Set(),controls={target:null,x:0,boost:false}
let engine,mono,scene,stage,foods,mode='loading',dialog='',time=0,last=0,clockStart=0,pausedAt=0
let current=null,speaking=0,bodyTime=0,transition=false,round=read('parties',0),index=0,record=null,stick=0,lineAt=0
const film=[
  [.32,0],[2.28,'open'],[3.4,'spark'],[3.76,1],[8.46,2],[8.6,'spark'],[10.33,'spark'],[12.08,'spark'],
  [14.5,'spark'],[14.97,20],[20.56,3],[25,'slam'],[26.41,4],[28.42,'door']
]
const finale=[[.08,'space'],[.46,19],[3.58,'spark'],[5.4,'vacuum'],[8.65,'gulp'],[9.35,10]]
const stations=[12,21,22,23,24,25,26,28,29,30,31,32,33,35,37,39,11,13,14,15,16,17,18,19]
function soundButton(){
  $('#audio').innerHTML=icon(settings.muted?'volume-x':'volume-2')
  $('#audio').setAttribute('aria-label',settings.muted?'Activer le son':'Couper le son')
  sound.mute(settings.muted);paint()
}
function clear(){
  controls.target=null;controls.x=0;controls.boost=false
  held.clear();stick=0
  document.querySelectorAll('.held').forEach(el=>el.classList.remove('held'))
}
function reveal(){
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#wipe').animate([{opacity:.95},{opacity:0}],{duration:500,easing:'ease-out'})
}
function silence(){
  current=null;voice.hidden=ticker.hidden=true;speaking=0
}
function say(id,offset=0){
  const line=radio[id]
  if(mode==='play'&&line.type!=='mono')sound.play(line.type==='tv'?'tv':'radio')
  sound.say(id,offset);current=line;speaking=0
  voice.querySelector('b').textContent=line.name+(line.type==='mono'?'':' · Parodie')
  voice.querySelector('span').textContent=line.text.replace(/ ([?!:])/g,'\u00a0$1')
  voice.hidden=false;voice.dataset.who=line.type
  ticker.hidden=mode!=='play'||line.type!=='tv'
  if(!ticker.hidden)ticker.querySelector('strong').textContent=line.title
  return line
}
function lips(dt){
  if(!current)return 0
  speaking+=dt
  if(speaking>current.duration+.08){silence();return 0}
  if(current.type!=='mono')return 0
  const p=Math.floor(speaking*40)
  return parseInt(current.lip[p]||'0',16)/15
}
function view(state){
  mode=state;time=0;clockStart=performance.now();last=clockStart;silence();clear()
  document.body.dataset.mode=state
  $('#accueil').hidden=$('#signature').hidden=state!=='home'
  $('#partie').hidden=state!=='play'
  $('#skip').hidden=state!=='intro'
  $('#win').hidden=state!=='win'
  $('#pause').hidden=state==='win'||state==='home'
  $('#tools').hidden=false
  $('#load').hidden=true
}
function replace(state){
  sound.track('')
  stage?.dispose();foods?.dispose();foods=null
  scene?.clear()
  camera.far=190;camera.up.set(0,1,0);camera.aspect=innerWidth/innerHeight
  mono.root.scale.setScalar(1);mono.root.position.set(0,0,0);mono.root.rotation.set(0,0,0)
  scene=new T.Scene()
  view(state)
  if(state==='home'||state==='intro'){
    foods=createFestins()
    stage=createReveillon(scene,camera,mono,foods.food)
  }else if(state==='play'){
    stage=createPartie(scene,camera,mono,{$,sound,say},round)
    round++;save('parties',round)
    stage.update(0,controls,0)
  }else stage=createFrance(scene,camera,mono)
  if(state!=='play')stage.update(0,0,0)
  engine.render(scene,camera,0,0)
  sound.track(({intro:'intro',play:'rue',earth:'terre'})[state])
  clockStart=last=performance.now()
  if(state!=='home')reveal()
}
function fail(err){
  console.error(err)
  $('#load').innerHTML='<h2>Mon colis de Noël</h2><p>Le jeu nécessite WebGL 2 et une accélération graphique.</p><button class="candy">Réessayer</button>'
  $('#load').hidden=false;$('#load button').onclick=()=>location.reload()
}
async function go(next){
  if(transition)return
  transition=true
  clear();sound.pause(false);sound.init();sound.hush();sound.play('click')
  if(dialog){dialog='';veil.hidden=true}
  try{
    if(next==='intro'&&mode==='home'){
      $('#start').disabled=true
      await Promise.race([sound.ready(),new Promise(r=>setTimeout(r,1600))])
      $('#start').disabled=false
      view('intro');sound.track('intro')
    }else{
      $('#load p').textContent=next==='earth'?'On passe au plat de résistance…':next==='play'?'La rue s’illumine…':'On remplit le colis…'
      $('#load').hidden=false
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      replace(next)
    }
  }catch(e){fail(e)}finally{transition=false}
}
function end(){
  view('win')
  const former=Number(read('best',0))
  const best=!former||record.time<former
  if(best)save('best',record.time)
  sound.track('');sound.play('win')
  $('#win').innerHTML='<small class="eyebrow">90 bouchées · '+(best?'Nouveau record !':'Record '+clock(former))+'</small><h2>La France est avalée !</h2><p>'+clock(record.time)+' · '+record.bonus+' boîte'+(record.bonus===1?'':'s')+' de foie gras · Meilleure série ×'+record.peak+'</p><div class="links"><button class="candy" id="again">'+icon('rotate-ccw')+'Rejouer</button><button id="review">Revoir le film</button><button id="retour">'+icon('home')+'Accueil</button></div>'
  $('#again').onclick=()=>go('play');$('#review').onclick=()=>go('intro');$('#retour').onclick=()=>go('home')
  paint()
}
function close(){
  if(!dialog)return
  if(dialog==='radio')sound.hush()
  veil.hidden=true;dialog='';panel.replaceChildren()
  clockStart+=performance.now()-pausedAt;last=performance.now()
  sound.pause(false);clear()
}
function open(name){
  if(transition||mode==='loading')return
  clear()
  if(!dialog)pausedAt=performance.now()
  dialog=name;veil.hidden=false
  const help=name==='how',radioMode=name==='radio'
  const head='<button class="circle" id="x" aria-label="Fermer">'+icon('x')+'</button><small class="eyebrow">Mon colis de Noël</small>'
  if(radioMode){
    sound.init()
    panel.innerHTML=head+'<h2>Radio Noël</h2><p class="station"></p><div class="radioText"></div><div class="links"><button id="prev" aria-label="Extrait précédent">'+icon('chevron-left')+' Précédent</button><button id="listen">'+icon('play')+' Réécouter</button><button id="next" aria-label="Extrait suivant">Suivant '+icon('chevron-right')+'</button></div><p>Fiction satirique · Voix de synthèse</p>'
    const tune=(d)=>{
      index=(index+d+stations.length)%stations.length
      const id=stations[index],line=radio[id]
      $('.station').textContent=(index+1)+' / '+stations.length+' · '+line.name
      $('.radioText').textContent='« '+line.text+' »'
      if(settings.muted){settings.muted=false;soundButton();save('options',settings)}
      sound.play(line.type==='tv'?'tv':'radio');sound.say(id)
    }
    $('#prev').onclick=()=>tune(-1);$('#next').onclick=()=>tune(1);$('#listen').onclick=()=>tune(0);tune(0)
  }else{
    sound.pause(true)
    panel.innerHTML=head+'<h2>'+(help?'Comment jouer':'En pause')+'</h2><p>Attrape les bonbons, dévalise le buffet et grandis jusqu’à avaler la France en <strong>90 bouchées</strong>.</p><p>Glisse le doigt ou utilise les flèches et les touches Q et D pour diriger Monique. Presse <strong>Espace</strong> ou <strong>Aspirer</strong> pour attirer les aliments autour de toi. Chaque boîte de foie gras vaut trois bouchées.</p><label>Qualité graphique <select id="quality"><option value="auto">Automatique</option><option value="cinema">Cinéma</option><option value="eco">Économique</option></select></label><button class="candy" id="resume">'+icon('play')+(help?'Compris !':'Reprendre')+'</button>'+(help?'<p>Fiction satirique. Les reportages et annonces sont inventés. Voix générées avec ElevenLabs.</p>':'<div class="links"><button id="restart">Rejouer la course</button><button id="backHome">Accueil</button></div>')
    $('#quality').value=settings.quality
    $('#quality').onchange=e=>{settings.quality=e.target.value;save('options',settings);engine.quality(settings.quality);resize()}
    $('#resume').onclick=close
    if(!help){$('#backHome').onclick=()=>go('home');$('#restart').onclick=()=>go('play')}
  }
  $('#x').onclick=close;paint();panel.focus();panel.scrollTop=0
}
function resize(){
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  if(!engine||!stage||transition)return
  engine.resize()
  if(mode!=='play')stage.update(mode==='win'?12+time:time,0,lips(0))
  if(dialog)engine.render(scene,camera,time,0)
}
function frame(now){
  requestAnimationFrame(frame)
  if(!stage||transition||dialog||document.hidden)return
  const delta=Math.max(0,(now-last)/1000)
  if((mode==='home'||mode==='win')&&delta<1/32)return
  last=now;bodyTime+=Math.min(.1,delta)
  const dt=Math.min(.09,delta),prev=time
  if(mode==='intro'||mode==='earth'){
    time=Math.max(0,(now-clockStart)/1000)
    for(const [t,cue] of mode==='intro'?film:finale)if(t>prev&&t<=time){
      if(typeof cue==='string')sound.play(cue)
      else {lineAt=t;say(cue,time-t)}
    }
    if(current)speaking=time-lineAt
    stage.update(time,dt,lips(0))
    if(mode==='intro'&&time>=30){go('play');return}
    if(mode==='earth'&&time>=12.15){end();return}
  }else if(mode==='play'){
    const keyboard=(held.has('ArrowRight')||held.has('KeyD')?1:0)-(held.has('ArrowLeft')||held.has('KeyA')||held.has('KeyQ')?1:0)
    controls.x=stick||keyboard
    controls.boost=held.has('Space')
    let left=dt
    while(left>.00001){
      const step=Math.min(1/40,left)
      time+=step;record=stage.update(step,controls,lips(step));left-=step
      if(record){go('earth');return}
    }
  }else{
    if(mode==='win')time+=dt
    stage.update(mode==='win'?12+time:0,dt,0)
  }
  engine.render(scene,camera,bodyTime,stage.boostLevel||0)
}
function onKey(e){
  if(e.code==='Escape'){
    if(dialog)close()
    else if(!$('#pause').hidden)open('pause')
    return
  }
  if(dialog||transition||mode==='loading')return
  if(e.target.closest?.('button')&&(e.code==='Enter'||e.code==='Space')&&e.target.matches(':focus-visible')&&mode!=='play')return
  if((e.code==='Enter'||e.code==='Space')&&mode==='home'&&!e.repeat){e.preventDefault();go('intro');return}
  if((e.code==='Enter'||e.code==='Space')&&mode==='intro'&&!e.repeat){e.preventDefault();go('play');return}
  if(mode==='play'&&['ArrowLeft','ArrowRight','KeyA','KeyD','KeyQ','Space'].includes(e.code)){
    e.preventDefault();controls.target=null;held.add(e.code)
    if(e.code==='Space'&&!e.repeat)stage.boost()
  }
  if(e.code==='KeyP'&&!$('#pause').hidden)open('pause')
}
window.addEventListener('keydown',onKey)
window.addEventListener('keyup',e=>held.delete(e.code))
window.addEventListener('blur',clear)
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&stage&&!dialog&&!transition&&['intro','play','earth'].includes(mode))open('pause')
})
window.addEventListener('resize',resize)
canvas.onpointerdown=e=>{
  if(mode!=='play'||dialog||transition)return
  canvas.setPointerCapture(e.pointerId)
  controls.target=(e.clientX/innerWidth-.5)*11
}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))controls.target=(e.clientX/innerWidth-.5)*11}
for(const [id,d] of [['left',-1],['right',1]]){
  const el=$('#'+id)
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);controls.target=null;stick=d;el.classList.add('held')}
  el.onlostpointercapture=()=>{stick=0;el.classList.remove('held')}
}
$('#vacuum').onclick=()=>{if(mode==='play'&&!dialog&&!transition)stage.boost()}
$('#audio').onclick=()=>{sound.init();settings.muted=!settings.muted;save('options',settings);soundButton()}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}}
document.addEventListener('fullscreenchange',()=>{$('#full').innerHTML=icon(document.fullscreenElement?'minimize':'maximize');paint()})
$('#start').onclick=()=>go('intro')
$('#direct').onclick=$('#skip').onclick=()=>go('play')
$('#pause').onclick=()=>open('pause')
$('#how').onclick=()=>open('how')
$('#radio').onclick=()=>open('radio')
veil.onclick=e=>{if(e.target===veil)close()}
async function boot(){
  await Promise.all(['400 72px Anton','800 20px "Barlow Condensed"','600 18px Barlow'].map(f=>document.fonts.load(f)))
  engine=createEcrin(canvas)
  engine.quality(settings.quality)
  mono=createMonique()
  soundButton()
  replace('home')
  requestAnimationFrame(frame)
}
boot().catch(fail)
