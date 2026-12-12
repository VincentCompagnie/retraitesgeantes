import './style.css'
import './game.css'
import {refreshIcons,icon} from './icons.js'
import {lines} from './bingo.js'
import {stages,personas,portrait,found,read,save,nextLine} from './story.js'
import {AudioGame} from './sound.js'

const $=sel=>document.querySelector(sel)
const hud=$('#hud'),home=$('#home'),veil=$('#veil'),panel=$('#panel'),pauseBtn=$('#pause')
const sound=new AudioGame(),keys=new Set()
let game,mode='',level=0,paused=false,closeAction=null,last=0,voiceTime=0,muted=!!read('mute',false)
let delivered=0,reports=[],loaded=null
function preload(){
  if(!loaded)loaded=Promise.all([import('./render.js'),import('./ride.js'),import('./defense.js')])
  return loaded
}
function volume(){
  sound.mute(muted);save('mute',muted)
  const b=$('#sound')
  b.title=muted?'Activer le son':'Couper le son'
  b.setAttribute('aria-label',b.title)
  b.innerHTML=icon(muted?'volume-x':'volume-2');refreshIcons()
}
volume()
document.addEventListener('pointerdown',()=>sound.unlock(),{capture:true})
document.addEventListener('click',e=>{if(e.target.closest('button'))sound.play('click')},true)
$('#sound').onclick=()=>{muted=!muted;volume();if(!mode)sound.music('menu')}
const full=$('#full')
if(!document.fullscreenEnabled)full.hidden=true
full.onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()}
  catch{full.hidden=true}
}
document.onfullscreenchange=()=>{
  const on=!!document.fullscreenElement
  full.title=on?'Quitter le plein écran':'Plein écran';full.setAttribute('aria-label',full.title)
  full.innerHTML=icon(on?'minimize':'maximize');refreshIcons()
}
function modal({kicker='',heading,body='',actions=[],back=null,style=''}){
  keys.clear();closeAction=back;veil.hidden=false;panel.className=style
  panel.innerHTML=`${back?'<button class="dismiss" aria-label="Fermer">'+icon('x')+'</button>':''}
    ${kicker?'<div class="kicker">'+kicker+'</div>':''}
    <h2 id="heading">${heading}</h2>${body}
    <div class="actions">${actions.map(([label,,pic],i)=>'<button class="'+(i?'link':'cta')+'">'+(pic?icon(pic):'')+label+'</button>').join('')}</div>`
  refreshIcons()
  if(back)$('.dismiss').onclick=back
  panel.querySelectorAll('.actions button').forEach((el,i)=>el.onclick=actions[i][1])
  panel.scrollTop=0
  panel.setAttribute('tabindex','-1');panel.focus({preventScroll:true})
}
function close(){closeAction=null;veil.hidden=true;panel.innerHTML=''}
veil.onclick=e=>{if(e.target===veil)closeAction?.()}
function menu(){
  close();keys.clear();game?.dispose();game=null;mode='';paused=false
  sound.pause(false);sound.music('menu');hud.innerHTML=''
  hud.hidden=pauseBtn.hidden=true;home.hidden=false
  document.body.className=''
}
function help(back=close){
  if(!game)sound.music('menu')
  modal({kicker:'Guide de survie',heading:'Comment jouer',back,
    body:`<div class="chapter"><h3>${icon('bike')} 1. La tournée</h3>
      <p>Le vélo avance seul. Visez les boîtes aux lettres en or. Distribuez un avis par maison et évitez les habitants qui déboulent. Cinq chocs et la tournée s’arrête.</p>
      <div class="desktopRules"><kbd>←</kbd><kbd>→</kbd> Diriger <kbd>↑</kbd> Turbo <kbd>↓</kbd> Freiner <kbd>Espace</kbd> Distribuer</div>
      <p class="mobileRules">Utilisez les flèches pour tourner, l’éclair pour accélérer et l’enveloppe pour distribuer.</p></div>
      <div class="chapter"><h3>${icon('landmark')} 2. La défense de la mairie</h3>
      <p>Chaque avis distribué rapporte un crédit. Choisissez un stand et touchez un <strong>+</strong> pour le construire. Le café ralentit, le loto distrait les groupes et la sono calme les plus tenaces. Touchez un stand pour l’améliorer.</p>
      <p>Lancez la vague. Chaque seuil franchi par la foule coûte du budget. Sonnez la cloche pour gagner du temps. À 0 %, la mairie cède.</p></div>
      <p class="fine">Les répliques entendues remplissent votre grille de bingo. La collection reste sur cet appareil.</p>`,
    actions:[[game?'Retour':'Jouer',game?back:()=>brief(0),game?'arrow-left':'play']]})
}
function bingo(back=close){
  if(!game)sound.music('menu')
  modal({kicker:found.size===25?'Carton plein !':found.size+' répliques sur 25',heading:'Bingo des retraités',style:'large',back,
    body:`<div class="grid">${[...'BINGO'].map(c=>'<b>'+c+'</b>').join('')}${lines.map((l,i)=>'<div class="'+(found.has(i)?'marked':'')+'">'+l+'</div>').join('')}</div>
    <p class="fine">Chaque réplique entendue en partie coche sa case. Collection sauvegardée sur cet appareil.</p>`})
}
function facts(back=close){
  modal({kicker:'Derrière le jeu',heading:'Satire et chiffres',back,
    body:`<div class="chapter"><h3>Les 50 € de la tournée</h3>
    <p>Dans cette fiction, une pension de 2 000 € devait être revalorisée de 2,5 %. Le gel la laisse à 2 000 € au lieu de 2 050 €. Les 50 € représentent une hausse mensuelle manquée. Pour une pension de 4 000 €, l’écart est de 100 €.</p></div>
    <div class="chapter"><h3>Que représente l’indexation ?</h3>
    <p>Elle vise à préserver le pouvoir d’achat face à l’inflation. Dans le projet initial pour 2027, le gel partiel des retraites de base devait économiser <strong>4,1 milliards d’euros</strong> par rapport à une indexation complète.</p>
    <p>Cela représente environ <strong>31 %</strong> des 13,4 milliards de crédits de paiement proposés pour la mission Justice. Ce rapport compare deux ordres de grandeur du projet. Les pourcentages de budget et toutes les coupes racontées dans le jeu sont inventés.</p></div>
    <p class="fine">Rapports du Sénat sur les projets pour 2027 · <a target="_blank" rel="noopener" href="https://www.senat.fr/rap/l26-144-2/l26-144-25.html#toc49">Retraites, article 35</a> · <a target="_blank" rel="noopener" href="https://www.senat.fr/rap/l26-156-318/l26-156-3180.html">Mission Justice</a></p>
    <p class="fine">Un jeu de Vincent Flibustier · <a href="./sounds/credits.txt" target="_blank" rel="noopener">Crédits audio</a></p>`})
}
function brief(n){
  level=n;if(n===0)reports=[]
  preload().catch(()=>{loaded=null})
  sound.music('menu')
  const s=stages[n]
  modal({kicker:'Étape 0'+(n+1)+' / 03   ·   '+s.region,heading:s.name,
    body:`<div class="dispatch">${portrait('bike')}<div><h3>Gel des retraites</h3>
    <p>${['« Vous deviez toucher 2 050 € par mois. Vous resterez à 2 000 €. Merci de votre compréhension. »','« Les 50 € de hausse restent gelés. La mairie vous offre ses meilleurs vœux. »','« Pas de dégel pour vos 50 €, même au printemps. Les réclamations se font en mairie. »'][n]}</p></div></div>
    <p>Distribuez l’avis à <strong>${s.count} maisons</strong> et esquivez les retraités en colère. Chaque lettre vous donne un crédit pour défendre la mairie.</p>
    <div class="desktopRules"><kbd>←</kbd><kbd>→</kbd> Diriger <kbd>↑</kbd> Turbo <kbd>Espace</kbd> Distribuer</div>
    <p class="mobileRules">Flèches pour diriger, éclair pour le turbo, enveloppe pour distribuer.</p>`,
    actions:[['Partir en tournée',()=>start('ride',true),'bike']],back:menu})
}
function say(type){
  if(voiceTime>.14)return
  const {text}=nextLine()
  const b=$('#dialogue');if(!b)return
  const [name,,variant]=personas[type]
  const caption=variant?text.replace('agriculteur','agricultrice').replace('bricoleur','bricoleuse').replace('étranger','étrangère').replace('croyant','croyante').replace(' né ',' née ').replace(' marié ',' mariée '):text
  b.innerHTML=portrait(type)+'<div><strong>'+name+'</strong><span>« '+caption+' ! »</span></div>'
  b.hidden=false;voiceTime=2.35;sound.speak(text,variant)
}
async function start(which,intro=false){
  modal({kicker:'Étape 0'+(level+1),heading:which==='ride'?'En selle…':'Tous à la mairie…',body:'<div class="loading"></div>'})
  game?.dispose();game=null;paused=false;keys.clear();sound.pause(false)
  mode=which
  try{
    const [stage,ride,defense]=await preload()
    await stage.initialize()
    hud.className=which
    const api={hud,sound,keys,say,level,delivered,end,intro}
    game=which==='ride'?ride.createRide(api):defense.createDefense(api)
    game.render()
  }catch(e){
    console.error(e);loaded=null
    modal({heading:'Démarrage interrompu',body:'<p>Le jeu a besoin de WebGL 2 et de ses fichiers 3D. Vérifiez la connexion et l’accélération graphique de votre navigateur.</p>',actions:[['Réessayer',()=>start(which),'rotate-ccw'],['Menu principal',menu]]})
    return
  }
  close();home.hidden=true;pauseBtn.hidden=hud.hidden=false
  document.body.className='playing '+which
  game.resize();voiceTime=0;last=performance.now()
  sound.music(mode);sound.play('bell')
}
function end(win,result){
  paused=true;pauseBtn.hidden=true;keys.clear()
  sound.music('off');sound.play(win?'win':'lose')
  const s=stages[level]
  if(mode==='ride'){
    delivered=result.delivered
    if(win){
      modal({kicker:'Tournée terminée   ·   '+delivered+' / '+s.count+' avis',heading:'La mairie est assiégée !',
        body:`<div class="dispatch">${portrait('scooter')}<div><h3>Chantal mobilise le quartier</h3><p>« Mes 50 €, j’irai les chercher moi-même ! »</p></div></div>
        <p>Vous avez <strong>${10+delivered} crédits</strong>. Choisissez un stand, puis un emplacement <strong>+</strong>. Lancez la vague quand vous êtes prêt.</p>
        <p>Calmez la foule avant qu’elle n’atteigne la mairie. Chaque avancée peut coûter une part du budget public.</p>`,
        actions:[['Défendre la mairie',()=>start('defense'),'landmark'],['Menu principal',menu]]})
      return
    }
  }
  if(!win){
    modal({kicker:s.name,heading:mode==='ride'?'Vélo hors service !':'La mairie a cédé !',
      body:'<p>'+(mode==='ride'?delivered+' avis distribués. Évitez les voitures et changez de côté dès qu’un habitant arrive sur la route.':'Le budget est épuisé. Placez les stands entre deux allées pour calmer la foule à chacun de ses passages.')+'</p>',
      actions:[['Réessayer',()=>start(mode),'rotate-ccw'],['Menu principal',menu,'home']]})
    return
  }
  reports[level]={...result,delivered}
  const final=level===stages.length-1,score=reports.reduce((a,r)=>a+100*r.delivered+10*r.budget+25*r.calm,0)
  if(final)save('best',Math.max(read('best',0),score))
  const allCuts=reports.flatMap(r=>r.cuts)
  const list=final?allCuts:result.cuts
  modal({kicker:final?'Les trois mairies ont tenu':s.name+'   ·   Étape réussie',heading:final?'Tournée générale !':'Mairie sauvée !',
    body:`<div class="result"><b>${final?reports.reduce((a,r)=>a+r.delivered,0):delivered}<small>Avis</small></b><b>${final?score:result.budget+' %'}<small>${final?'Points':'Budget restant'}</small></b><b>${found.size}/25<small>Bingo</small></b></div>
    ${final?'<p>Meilleur score sur cet appareil · <strong>'+read('best',0)+' points</strong></p>':''}
    <h3>Arbitrages fictifs</h3>${list.length?'<div class="report">'+list.map(c=>'<p><strong>'+c[0]+'</strong> · '+c[1]+'</p>').join('')+'</div>':'<p>Aucune coupe. Le conseil municipal demande un recomptage.</p>'}`,
    actions:[[final?'Rejouer':'Étape suivante',()=>brief(final?0:level+1),final?'rotate-ccw':'arrow-right'],['Menu principal',menu,'home']]})
}
function resume(){
  close();last=performance.now();paused=false;keys.clear();sound.pause(false)
}
function pause(){
  if(!game||pauseBtn.hidden)return
  paused=true;keys.clear();sound.pause(true)
  modal({kicker:stages[level].name,heading:'Pause',back:resume,actions:[
    ['Reprendre',resume,'play'],['Comment jouer',()=>help(pause),'gamepad-2'],['Bingo des retraités',()=>bingo(pause),'grid-3x3'],['Recommencer la phase',()=>start(mode),'rotate-ccw'],['Menu principal',menu,'home']
  ]})
}
$('#play').onclick=()=>brief(0)
$('#guide').onclick=()=>help()
$('#facts').onclick=()=>facts()
$('#bingo').onclick=()=>bingo()
pauseBtn.onclick=()=>paused?resume():pause()
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(e.code==='Escape'||e.code==='KeyP'&&game){
    if(!veil.hidden)closeAction?.()
    else pause()
    return
  }
  if(!veil.hidden){
    if(e.code==='Enter'&&e.target===panel&&!e.repeat)panel.querySelector('.cta')?.click()
    if(e.code==='Tab'){
      const els=[...panel.querySelectorAll('button,a')],i=els.indexOf(document.activeElement)
      if(els.length){e.preventDefault();els[(i+(e.shiftKey?-1:1)+els.length)%els.length].focus()}
    }
    return
  }
  if(!game){if(e.code==='Enter'&&e.target===document.body)brief(0);return}
  if(paused)return
  if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()
  keys.add(e.code);if(!e.repeat)game.handle(e.code)
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>keys.clear())
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(game&&!paused)pause();sound.pause(true)}
  else if(!game||!paused||pauseBtn.hidden)sound.pause(false)
})
window.addEventListener('resize',()=>{if(game){game.resize();game.render()}})
function frame(now){
  requestAnimationFrame(frame)
  const dt=Math.max(0,Math.min(.1,(now-last)/1000))
  last=now
  if(!game||paused)return
  if(voiceTime>0){voiceTime-=dt;if(voiceTime<=0&&$('#dialogue'))$('#dialogue').hidden=true}
  game.update(dt);game.render()
}
requestAnimationFrame(frame)
