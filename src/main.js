import './style.css'
import './game.css'
import './interface.css'
import {controller} from './controller.js'
import {photoMode} from './photo.js'
import {settings,writeBadge,checkpoint,saved,stars,record,points,weatherNames,weatherIcons,number,chapterList,rating,preferences} from './profile.js'
import {refreshIcons,icon} from './icons.js'
import {spoken} from './bingo.js'
import {showCard} from './card.js'
import {bosses} from './bosses.js'
import {stages,personas,portrait,found,read,save,nextLine} from './story.js'
import {AudioGame} from './sound.js'

const $=sel=>document.querySelector(sel)
const hud=$('#hud'),home=$('#home'),veil=$('#veil'),panel=$('#panel'),pauseBtn=$('#pause')
const sound=new AudioGame(),keys=new Set()
let game,mode='',level=0,paused=false,closeAction=null,last=0,voiceTime=0,muted=!!read('mute',false)
let delivered=0,reports=[],loaded=null
const control=controller(settings,keys)
let photo=null,single=false,road={},town=null,duelOnly=false
document.documentElement.classList.toggle('still',!settings.motion)
sound.mix(settings)
writeBadge()
for(let i=0;i<32;i++){
  const fleck=document.createElement('i')
  fleck.style.cssText='left:'+Math.random()*83+'%;top:'+(42+Math.random()*62)+'%;animation-delay:-'+Math.random()*9+'s;animation-duration:'+(5+Math.random()*7)+'s'
  $('.embers').append(fleck)
}
function preload(){
  if(!loaded)loaded=Promise.all([import('./render.js'),import('./ride.js'),import('./defense.js'),import('./boss.js')])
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
document.addEventListener('keydown',e=>{if(!e.repeat&&!sound.ctx)sound.unlock()},{capture:true})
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
  if(style.includes('mission')){
    const banner=document.createElement('div')
    banner.className='banner'
    panel.prepend(banner)
    banner.append($('.kicker'),$('#heading'))
  }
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
  writeBadge()
}
function help(back=close){
  if(!game)sound.music('menu')
  modal({kicker:'Guide de survie',heading:'Comment jouer',back,
    body:`<div class="chapter"><h3>${icon('bike')} 1. La tournée</h3>
      <p>Le vélo avance seul. Visez les boîtes aux lettres en or. Distribuez un avis par maison et évitez les habitants qui déboulent. Chaque choc coûte un cœur. À zéro, la tournée s’arrête. Maintenez la commande de distribution pour envoyer automatiquement les avis, ou relâchez-la et visez la zone turquoise pour enchaîner les parfaits. Ramassez les étoiles (+25 points), les cœurs (+1 vie) et les éclairs (+45 % de batterie).</p>
      <div class="desktopRules"><kbd>←</kbd><kbd>→</kbd> Diriger <kbd>↑</kbd> Turbo <kbd>↓</kbd> Freiner <kbd>Espace</kbd> Distribuer</div>
      <p class="mobileRules">Utilisez les flèches pour tourner, la main pour freiner, l’éclair pour accélérer et l’enveloppe pour distribuer.</p></div>
      <div class="chapter"><h3>${icon('landmark')} 2. La défense de la mairie</h3>
      <p>Chaque avis distribué rapporte un crédit. Choisissez un stand et touchez un <strong>+</strong> pour le construire. Le café ralentit la foule et rend le loto 50 % plus efficace. Le loto distrait jusqu’à trois personnes et la sono gagne en puissance quand elle vise la même personne. Touchez un stand pour l’améliorer. Vous pouvez aussi le revendre entre les vagues.</p>
      <p>Lancez la vague. Chaque seuil franchi par la foule coûte du budget. Sonnez la cloche pour gagner du temps. À 0 %, la mairie cède.</p></div>
      <div class="chapter"><h3>${icon('trophy')} 3. Le duel des géants</h3>
      <p>La mairie a tenu. Un géant débarque dans l’arène ! Tournez à vélo avec les flèches gauche et droite. Maintenez Espace ou l’enveloppe pour envoyer des avis à la chaîne. Le coursier vise tout seul.</p>
      <p>Sortez des zones rouges. Quand l’onde de choc arrive, appuyez sur Maj ou l’éclair. Une esquive au bon moment renforce le prochain avis. Quand le géant s’essouffle, les avis comptent double.</p></div>
      <div class="chapter"><h3>${icon('gamepad-2')} Manette</h3>
      <p>Stick gauche pour diriger. ✕ / A pour distribuer ou valider, R2 pour le turbo et L2 pour freiner. En défense, utilisez la croix directionnelle pour viser, □ / X pour la vague, △ / Y pour la cloche. Dans l’arène, maintenez ✕ / A pour les avis et utilisez R2 pour esquiver. Options met en pause.</p></div>
      <p class="fine">Les répliques entendues remplissent votre grille de bingo. La collection reste sur cet appareil.</p>`,
    actions:[[game?'Retour':'Jouer',game?back:()=>brief(0),game?'arrow-left':'play']]})
}
function bingo(back=close){
  showCard(modal,back,sound,!!game)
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
function chapterSelect(){
  sound.music('menu')
  modal({kicker:'Partie libre',heading:'Choix de l’étape',back:menu,style:'routes',
    body:'<div class="itineraries">'+chapterList()+'</div><p class="fine">Jouez une étape au choix. Votre campagne reste sauvegardée.</p>'})
  for(const b of panel.querySelectorAll('[data-jump]'))b.onclick=()=>brief(+b.dataset.jump,true)
}
function brief(n,free=false){
  level=n;single=free;duelOnly=false
  if(n===0||free)reports=[]
  preload().catch(()=>{loaded=null})
  sound.music('menu')
  const s=stages[n]
  modal({kicker:'Étape 0'+(n+1)+' / 03   ·   '+s.region,heading:s.name,style:'mission place'+n,
    body:`<div class="missionInfo">
       <span>${icon(weatherIcons[n])}${weatherNames[n]}</span><span>${icon('mail')}${s.count} maisons</span><span>${icon('landmark')}${s.waves} vagues · 1 boss</span></div>
    <div class="dispatch">${portrait('bike')}<div><h3>${['Avis de gel','La pluie des réclamations','Dernier avis avant dégel'][n]}</h3>
    <p>${['« Vous deviez toucher 2 050 € par mois. Vous resterez à 2 000 €. Merci de votre compréhension. »','« Les 50 € de hausse restent gelés. La mairie vous offre ses meilleurs vœux. »','« Pas de dégel pour vos 50 €, même au printemps. Les réclamations se font en mairie. »'][n]}</p></div></div>
    <p>Distribuez les avis et évitez les retraités. Visez le repère <strong class="perfectText">turquoise</strong> pour un lancer parfait. Chaque lettre rapporte un crédit pour la mairie.</p>
    <div class="desktopRules"><kbd>←</kbd><kbd>→</kbd> Diriger <kbd>↑</kbd> Turbo <kbd>↓</kbd> Freiner <kbd>Espace</kbd> Distribuer</div>
    <p class="mobileRules">Flèches pour diriger, éclair pour accélérer, main pour freiner et enveloppe pour distribuer.</p>
    <p class="padRules">Stick gauche · Direction   R2 · Turbo   L2 · Frein   ✕ / A · Distribuer</p>`,
    actions:[['Partir en tournée',()=>start('ride',true),'bike'],...(free?[["Affronter le boss directement",()=>{duelOnly=true;bossBrief()},'trophy']]:n===0?[['Choisir une étape',chapterSelect,'map']]:[])],back:free?chapterSelect:menu})
}
function continueRun(){
  const state=saved()
  if(!state)return brief(0)
  level=state.level;single=duelOnly=false;town=state.defense;reports=state.reports;road=state.ride;delivered=road.delivered
  if(state.phase==='ride')brief(level)
  else if(state.phase==='boss')bossBrief()
  else start('defense')
}
function bossBrief(){
  const {name,type}=bosses[level]
  modal({kicker:(duelOnly?'Duel libre':'Mairie sauvée !')+'   ·   '+stages[level].name,
    heading:name,style:'showdown',
    body:`<div class="dispatch">${portrait(type)}<div><h3>${['Le roi des pièces jaunes','La terreur du rond-point','La reine du déambulateur'][level]}</h3>
    <p>${['Bernard fait pleuvoir les euros. Faufilez-vous entre les pièces !','Son scooter de compétition fonce en ligne droite. Sortez de la trajectoire rouge !','Monique fait tomber des blocs de glace. Ne restez pas sur les cercles rouges !'][level]}</p></div></div>
    <p>Tournez autour du géant, maintenez la distribution et esquivez les ondes de choc au dernier moment. Quand le géant s’essouffle, les avis comptent double.</p>
    <div class="desktopRules"><kbd>←</kbd><kbd>→</kbd> Tourner <kbd>Espace</kbd> Avis <kbd>Maj</kbd> Esquive</div>
    <p class="mobileRules">Flèches pour tourner, enveloppe pour les avis et éclair pour esquiver.</p>
    <p class="padRules">Stick gauche · Tourner   ✕ / A · Avis   R2 · Esquive</p>`,
    actions:[['Entrer dans l’arène',()=>start('boss'),'trophy'],[duelOnly?'Choisir une étape':'Menu principal',duelOnly?chapterSelect:menu,duelOnly?'map':'home']]})
}
function say(type,alias){
  if(voiceTime>0||(sound.ctx&&!muted&&settings.voices&&!sound.canSpeak()))return
  const b=$('#dialogue');if(!b)return
  const {text,index}=nextLine()
  const [name,,variant]=personas[type]
  b.innerHTML=portrait(type)+'<div><strong>'+(alias||name)+'</strong><span>« '+text+' »</span></div>'
  b.hidden=false
  const duration=sound.speak(text,variant,spoken[index])
  voiceTime=Math.max(2.1,duration||text.length/16)+.2
}
async function start(which,intro=false){
  modal({kicker:'Étape 0'+(level+1),heading:which==='ride'?'En selle…':which==='boss'?'Place au géant…':'Tous à la mairie…',body:'<div class="loading"></div>'})
  game?.dispose();game=null;paused=false;keys.clear();sound.pause(false)
  mode=which
  try{
    const [stage,ride,defense,boss]=await preload()
    await stage.initialize()
    hud.className=which
    sound.level(level)
    const api={hud,sound,keys,say,level,delivered,end,intro,settings,pad:control.pad,rumble:control.rumble}
    game=which==='ride'?ride.createRide(api):which==='boss'?boss.createBoss(api):defense.createDefense(api)
    game.render()
  }catch(e){
    console.error(e);loaded=null
    modal({heading:'Démarrage interrompu',body:'<p>Le jeu a besoin de WebGL 2 et de ses fichiers 3D. Vérifiez la connexion et l’accélération graphique de votre navigateur.</p>',actions:[['Réessayer',()=>start(which),'rotate-ccw'],['Menu principal',menu]]})
    return
  }
  if(mode==='ride'&&!single)checkpoint(level,'ride',reports,null)
  close();home.hidden=true;pauseBtn.hidden=hud.hidden=false
  document.body.className='playing '+which
  game.resize();voiceTime=0;last=performance.now()
  sound.music(mode);sound.play('bell')
}
function end(win,result){
  paused=true;pauseBtn.hidden=true;keys.clear()
  sound.music('off');sound.play(win?'win':'lose')
  control.rumble(win?110:260,win?.4:.9)
  const s=stages[level]
  if(mode==='ride'){
    delivered=result.delivered
    road=result
    if(win){
      if(!single)checkpoint(level,'defense',reports,road)
      modal({kicker:'Tournée terminée   ·   '+number(100*delivered+road.bonus)+' points',heading:'La mairie est assiégée !',
        body:`<div class="result"><b>${delivered}/${s.count}<small>Avis</small></b><b>${road.perfect}<small>Parfaits</small></b><b>×${road.streak}<small>Meilleure série</small></b></div>
        <div class="dispatch">${portrait('scooter')}<div><h3>Chantal mobilise le quartier</h3><p>« Mes 50 €, j’irai les chercher moi-même ! »</p></div></div>
        <p>Vous avez <strong>${10+delivered} crédits</strong>. Choisissez un stand, puis un emplacement <strong>+</strong>. Lancez la vague quand vous êtes prêt.</p>
        <p>${['Calmez la foule avant qu’elle n’atteigne la mairie. Chaque avancée peut coûter une part du budget public.','Sous la pluie, les véhicules vont plus vite. Placez les cafés en tête de parcours.','À la dernière vague, sonnez la cloche quand le Roi des retraites arrive dans sa décapotable dorée !'][level]}</p>`,
        actions:[['Défendre la mairie',()=>start('defense'),'landmark'],['Menu principal',menu]]})
      return
    }
  }
  if(mode==='defense'&&win){
    town=result
    if(!single)checkpoint(level,'boss',reports,road,town)
    bossBrief()
    return
  }
  if(mode==='boss'&&!win){
    modal({kicker:bosses[level].name,heading:'Vélo hors service !',
      body:'<p>Le géant tient encore debout après '+result.hits+' avis. Sortez des zones rouges, puis utilisez l’esquive quand le cercle atteint votre vélo.</p>',
      actions:[['Retenter le duel',()=>start('boss'),'rotate-ccw'],['Menu principal',menu,'home']]})
    return
  }
  if(!win){
    modal({kicker:s.name,heading:mode==='ride'?'Vélo hors service !':'La mairie a cédé !',
      body:'<p>'+(mode==='ride'?delivered+' avis distribués. Évitez les voitures et changez de côté dès qu’un habitant arrive sur la route.':'Le budget est épuisé. Placez les stands entre deux allées pour calmer la foule à chacun de ses passages.')+'</p>',
      actions:[['Réessayer',()=>start(mode),'rotate-ccw'],['Menu principal',menu,'home']]})
    return
  }
  if(duelOnly){
    modal({kicker:bosses[level].name,heading:'Géant calmé !',
      body:`<div class="result"><b>${result.hits}<small>Avis</small></b><b>${result.dodges}<small>Esquives parfaites</small></b><b>${number(result.duelBonus)}<small>Points</small></b></div>`,
      actions:[['Choisir une étape',chapterSelect,'map'],['Rejouer le duel',()=>start('boss'),'rotate-ccw'],['Menu principal',menu,'home']]})
    return
  }
  result={...town,...result}
  const report={...road,...result,delivered}
  const best=record(level,report)
  if(!single)reports[level]=report
  const final=!single&&level===stages.length-1
  const score=single?points(report):reports.reduce((a,r)=>a+points(r),0)
  if(final){
    save('best',Math.max(read('best',0),score))
    save('progress',null)
  }else if(!single)checkpoint(level+1,'ride',reports,null)
  const list=final?reports.flatMap(r=>r.cuts):result.cuts
  modal({kicker:final?'Les trois mairies ont tenu':s.name+'   ·   Étape réussie',heading:final?'Tournée générale !':'Géant calmé !',style:'debrief',
    body:`${rating(stars(report,level))}
    <div class="result"><b>${result.budget} %<small>Budget restant</small></b><b>${number(score)}<small>Points${single?'':' cumulés'}</small></b><b>${found.size}/25<small>Bingo</small></b></div>
    <p><strong>${bosses[level].name} · +${number(report.duelBonus)} pts</strong><br>${report.boss?'<strong>Roi des retraites calmé · +500 pts</strong><br>':''}${final?'Record de campagne · '+number(read('best',0)):'Record de l’étape · '+number(best.score)} points</p>
    <p class="fine">Une étoile pour la mairie, une pour la tournée complète et une pour ${Math.floor(s.count/3)} lancers parfaits avec 80 % du budget préservé.</p>
    <h3>Arbitrages fictifs</h3>${list.length?'<div class="report">'+list.map(c=>'<p><strong>'+c[0]+'</strong> · '+c[1]+'</p>').join('')+'</div>':'<p>Aucune coupe. Le conseil municipal demande un recomptage.</p>'}`,
    actions:[[single?'Choisir une étape':final?'Rejouer':'Étape suivante',single?chapterSelect:()=>brief(final?0:level+1),final?'rotate-ccw':'flag'],['Menu principal',menu,'home']]})
}
function takePhoto(){
  close()
  photo=photoMode(game,()=>{photo.exit();photo=null;pause()})
}
function goBack(){
  if(photo){$('#leaveCamera').click();return}
  if(!veil.hidden)closeAction?.()
  else pause()
}
function resume(){
  close();last=performance.now();paused=false;keys.clear();sound.pause(false)
}
function pause(){
  if(!game||pauseBtn.hidden)return
  paused=true;keys.clear();game.suspendMeter();sound.pause(true)
  modal({kicker:stages[level].name,heading:'Pause',back:resume,actions:[
    ['Reprendre',resume,'play'],['Comment jouer',()=>help(pause),'gamepad-2'],['Le bingo boomer',()=>bingo(pause),'grid-3x3'],...(mode==='ride'?[['Mode photo',takePhoto,'camera']]:[]),['Réglages',()=>preferences(modal,pause,sound,true),'settings'],['Recommencer la phase',()=>start(mode),'rotate-ccw'],['Menu principal',menu,'home']
  ]})
}
$('#continue').onclick=continueRun
$('#settings').onclick=()=>{sound.music('menu');preferences(modal,close,sound,false)}
$('#play').onclick=()=>brief(0)
$('#guide').onclick=()=>help()
$('#facts').onclick=()=>facts()
$('#bingo').onclick=()=>bingo()
pauseBtn.onclick=()=>paused?resume():pause()
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(e.code==='Escape'||e.code==='KeyP'&&game){
    goBack()
    return
  }
  if(!veil.hidden){
    if(e.code==='Enter'&&e.target===panel&&!e.repeat)panel.querySelector('.cta')?.click()
    if(e.code==='Tab'){
      const els=[...panel.querySelectorAll('button,a,input')],i=els.indexOf(document.activeElement)
      if(els.length){e.preventDefault();els[(i+(e.shiftKey?-1:1)+els.length)%els.length].focus()}
    }
    return
  }
  if(photo){
    const moves={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.12],ArrowDown:[0,-.12],Equal:[0,0,-.4],Minus:[0,0,.4]}
    if(moves[e.code])photo.move(...moves[e.code])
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
window.addEventListener('resize',()=>{if(game){game.resize();if(photo)photo.move();else game.render(paused)}})
function frame(now){
  requestAnimationFrame(frame)
  const dt=Math.max(0,Math.min(.1,(now-last)/1000))
  last=now
  control.update(now,!game||paused?'':mode,code=>game?.handle(code),goBack,photo)
  if(control.pad.active&&!sound.ctx&&!paused)sound.unlock()
  if(!game||paused)return
  if(voiceTime>0){voiceTime-=dt;if(voiceTime<=0&&$('#dialogue'))$('#dialogue').hidden=true}
  game.update(dt);game.render()
}
requestAnimationFrame(frame)
