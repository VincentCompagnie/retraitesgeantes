import './style.css'
import './game.css'
import './interface.css'
import './epreuves.css'
import {challenges,challengeGrid,moveInGrid} from './epreuves.js'
import {controller} from './controller.js'
import {photoMode} from './photo.js'
import {settings,writeBadge,checkpoint,saved,stars,record,points,weatherNames,weatherIcons,number,chapterList,rating,preferences} from './profile.js'
import {refreshIcons,icon} from './icons.js'
import {showCard} from './card.js'
import {bosses} from './bosses.js'
import {stages,personas,portrait,found,read,save,nextLine} from './story.js'
import {AudioGame} from './sound.js'

const $=sel=>document.querySelector(sel)
const hud=$('#hud'),home=$('#home'),veil=$('#veil'),panel=$('#panel'),pauseBtn=$('#pause')
const sound=new AudioGame(),keys=new Set()
let game,mode='',level=0,paused=false,closeAction=null,last=0,voiceTime=0,muted=!!read('mute',false)
let delivered=0,reports=[],loaded=null,selection=-1
const control=controller(settings,keys)
let photo=null,single=false,road={},town=null,duelOnly=false,soloPhase=false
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
  selection=-1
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
      <div class="chapter"><h3>${icon('bike')} 4. La grande échappée</h3>
      <p>La caméra vous précède. Le panneau en bas annonce la prochaine rangée. Allez à gauche ou à droite pour viser les étoiles et les tremplins. Les croix signalent des caisses. Sautez les barrières avec Espace, ✕ / A ou le bouton vert. Chaque choc rapproche la foule. À zéro mètre, elle vous rattrape.</p></div>
      <div class="chapter"><h3>${icon('music')} 5. Le bal des seniors</h3>
      <p>Quand une note passe dans l’anneau, appuyez sur la flèche correspondante. Pour les bras en l’air, utilisez ↑, Espace ou ✕ / A. Réussissez au moins la moitié des pas.</p></div>
      <div class="chapter"><h3>${icon('train-front')} 6. Le dernier TER</h3>
      <p>Les trains doivent rejoindre les quais de même lettre. Touchez les aiguillages avant le passage du train ou utilisez les touches 1 à 3. Vous pouvez aussi choisir un aiguillage avec les flèches et le basculer avec Espace ou ✕ / A. La troisième erreur termine la partie.</p></div>
      <div class="chapter"><h3>${icon('map')} Normandie et Haute-Savoie</h3>
      <p>En Normandie, déjouez les énigmes du loto, servez les croisiéristes puis défiez Chantal. À Chamonix, inspectez les valises de Bernard, protégez les rayons de l’Hyper 8 puis affrontez Monique. Les règles de chaque défi s’affichent avant le départ.</p><p>En partie libre, les six phases du circuit de Provence sont aussi disponibles sous la pluie normande et dans la neige de Chamonix.</p></div>
      <div class="chapter"><h3>${icon('shopping-cart')} La ruée à l’hyper</h3>
      <p>Gardez au moins un frigo et un pack de Cristaline pendant trois vagues. Posez les stands sur les <strong>+</strong> pour rallonger le trajet des clients. La dégustation les ralentit, les bons de réduction distraient tout un groupe et la caisse express arrête les clients chargés. Une annonce au micro immobilise la foule.</p>
      <p>Touchez un stand pour l’améliorer. Vous pouvez le revendre entre les vagues. Tant qu’un article n’a pas franchi la caisse, vous pouvez encore le récupérer.</p>
      <div class="desktopRules"><kbd>1</kbd> à <kbd>3</kbd> Stand <kbd>Flèches</kbd> Viser <kbd>Espace</kbd> Poser ou améliorer <kbd>Suppr</kbd> Revendre <kbd>Entrée</kbd> Vague <kbd>M</kbd> Micro <kbd>F</kbd> Vitesse <kbd>C</kbd> Caméra rapprochée</div>
      <p class="padRules">Stick gauche ou croix · Viser   L1 / R1 · Stand   ✕ / A · Poser ou améliorer   ○ / B · Revendre   □ / X · Vague   △ / Y · Micro   L2 · Caméra   R2 · Vitesse</p></div>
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
const later=['downhill','dance','terminal']
const phaseName={ride:'La tournée',defense:'La défense',boss:'Le duel',downhill:'La grande échappée',dance:'Le bal des seniors',terminal:'Le dernier TER'}
const danceNames=['Le slow des impôts','Disco Biscottes','Panique au thé dansant']
function newBrief(phase){
  const n=level,place=stages[n],order=later.indexOf(phase)
  const next=stages[n+1]?.name||'le terminus'
  const detail=[
    [portrait('scooter'),'Chantal a appelé le club cycliste','« Après lui ! J’ai annulé l’aquagym pour ça ! »',
      'Dévalez les '+[420,510,600][n]+' mètres avant que la foule vous rattrape. Le panneau annonce les trois files. Suivez les étoiles et les tremplins pour creuser l’écart. Évitez les croix rouges. Sautez les barrières quand le compte à rebours touche à sa fin.',
      '<kbd>←</kbd><kbd>→</kbd> Changer de file <kbd>Espace</kbd> Sauter','Flèches pour changer de file, bouton vert pour sauter.','Stick gauche · File   ✕ / A · Sauter','Prendre la fuite','bike'],
    [portrait('foot'),danceNames[n]+' · '+[108,120,132][n]+' BPM','« Tout le monde en piste ! Je veux voir qui connaît encore les pas ! »',
      'Fondez-vous dans la foule. Appuyez sur la flèche indiquée au moment où elle traverse l’anneau blanc. Réussissez au moins la moitié des pas pour rejoindre la gare incognito.',
      '<kbd>←</kbd><kbd>→</kbd> Pas de côté <kbd>↑</kbd> ou <kbd>Espace</kbd> Bras en l’air','Touchez la flèche correspondante au bon moment.','Croix directionnelle · Pas   ✕ / A · Bras en l’air','Entrer dans la danse','music'],
    [portrait('walker'),'En route pour '+next,'« Les actifs peuvent bien attendre le prochain train, ils sont encore jeunes. »',
      'Guidez chaque TER vers le quai de même lettre. Le tracé éclairé indique sa route. Basculez les aiguillages avant le passage de la locomotive. Il faut guider '+(6+n)+' trains sur '+(8+n)+'. La troisième erreur vous fait rater le départ.',
      '<kbd>1</kbd> à <kbd>3</kbd> Aiguillages ou <kbd>←</kbd><kbd>→</kbd> Choisir <kbd>Espace</kbd> Basculer','Touchez les aiguillages numérotés pour changer de voie.','Croix directionnelle · Choisir   ✕ / A · Basculer','À vos aiguillages','train-front']
  ][order]
  const [face,title,quote,goal,kb,mobile,pad,button,symbol]=detail
  if(phase==='dance'&&sound.ctx)sound.load('bal-'+n)
  const back=soloPhase?()=>brief(n,true):menu
  modal({kicker:place.name+'   ·   Phase 0'+(4+order)+' / 06',heading:phaseName[phase],back,
    body:`<div class="dispatch">${face}<div><h3>${title}</h3><p>${quote}</p></div></div><p>${goal}</p>
      <div class="desktopRules">${kb}</div><p class="mobileRules">${mobile}</p><p class="padRules">${pad}</p>`,
    actions:[[button,()=>start(phase),symbol]]})
}
function directResult(win,result){
  const {starsCaught,metres,danceHits,danceTotal,danceCombo,trains,missed}=result
  const label=mode==='downhill'?[metres+' m','Descente',starsCaught,'Étoiles']:
    mode==='dance'?[danceHits+'/'+danceTotal,'Pas réussis',danceCombo,'Meilleure série']:[trains+'/'+(8+level),'Bons quais',missed,'Erreurs']
  const h=win?{downhill:'Vous les avez semés !',dance:'Incognito !',terminal:'En voiture !'}:
    {downhill:'Ils vous ont rattrapé !',dance:'Démasqué !',terminal:'Train manqué !'}
  const advice={downhill:'Regardez les trois cases en bas de l’écran. Passez sur les étoiles pour reprendre de l’avance. Sautez juste avant les barrières.',
    dance:'Laissez venir les flèches dans le cercle blanc avant de faire le pas. La flèche du haut correspond aux bras en l’air.',
    terminal:'Repérez la lettre du quai sur le train. Changez les aiguillages pour que le tracé éclairé mène au bon quai.'}
  modal({kicker:stages[level].name+'   ·   '+phaseName[mode],heading:h[mode],body:`
    <div class="result"><b>${label[0]}<small>${label[1]}</small></b><b>${label[2]}<small>${label[3]}</small></b>
    <b>${number(result.chaseBonus??result.danceBonus??result.railBonus??0)}<small>Points</small></b></div>
    ${!win?'<p>'+advice[mode]+'</p>':''}`,
    actions:challengeActions(win)})
}

const special={
  loto:{
    heading:'L’évasion du loto',title:'Deux minutes avant le tirage',speaker:'scooter',
    quote:'« Je garde la porte. Personne ne sort avant le gros lot ! »',
    goal:'Fouillez le boulier, le carton et le panneau électrique. Chaque énigme donne un chiffre. Suivez les symboles du coffre pour composer le code, puis ouvrez la sortie avec la clé.',
    action:'Fouiller la salle',icon:'tickets',tip:'Les symboles indiquent l’ordre des chiffres. Utilisez le bouton Indice si vous êtes bloqué.',
    kb:'<kbd>Flèches</kbd> Choisir <kbd>Espace</kbd> Agir <kbd>I</kbd> Indice',touch:'Touchez les objets pour les examiner. Utilisez Indice pour obtenir un coup de pouce.'
  },
  buffet:{
    heading:'Le buffet à volonté',title:'Un bateau, six plats, cinquante secondes',speaker:'foot',
    quote:'« J’ai payé le supplément tout compris. Remettez-moi la même chose ! »',
    goal:'Servez dix croisiéristes en 50 secondes. Reproduisez la commande de gauche à droite. Le dernier plat part tout seul. Une erreur entame la patience du client.',
    action:'Ouvrir le buffet',icon:'coffee',tip:'Regardez le premier plat encore demandé et servez les plats dans l’ordre.',
    kb:'<kbd>1</kbd> à <kbd>6</kbd> Plats ou <kbd>Flèches</kbd> Choisir <kbd>Espace</kbd> Servir',touch:'Touchez les plats dans l’ordre de la commande.'
  },
  valises:{
    heading:'Les valises de Bernard',title:'Seize valises à la gare',speaker:'car',
    quote:'« Du liquide ? C’est juste une bouteille de génépi pour les enfants ! »',
    goal:'Au scanner, laissez passer les souvenirs. Si vous repérez des liasses de billets ou des lingots, saisissez la valise. Il faut prendre au moins 12 bonnes décisions sur 16 avant que le tapis ne les emporte.',
    action:'Démarrer le tapis',icon:'briefcase',tip:'Saisissez les billets et les lingots. Laissez passer les autres souvenirs avant la fin du compte à rebours.',
    kb:'<kbd>←</kbd> Laisser passer <kbd>→</kbd> Saisir',touch:'Touchez le bouton de gauche pour laisser passer, celui de droite pour saisir.'
  },
  hyper:{
    heading:'La ruée à l’hyper',title:'Hyper 8 · Ouverture à 8 h',speaker:'walker',
    quote:'« Si je n’achète pas ce troisième frigo, je perds la remise ! »',
    goal:'Trois vagues, six frigos à −50 % et six packs de Cristaline. Gardez <strong>au moins un de chaque</strong> ! Posez vos stands sur les <strong>+</strong> pour intercepter les chariots avant la caisse.',
    action:'Installer les stands',icon:'shopping-cart',tip:'Essayez la dégustation pour ralentir la foule, puis la caisse express sur le chemin du retour.',
    kb:'<kbd>1–3</kbd> Stand <kbd>Flèches</kbd> Viser <kbd>Espace</kbd> Poser ou améliorer <kbd>Entrée</kbd> Vague <kbd>M</kbd> Micro',
    touch:'Touchez un stand pour l’améliorer.',
    pad:'Croix · Viser   L1 / R1 · Stand   ✕ / A · Poser ou améliorer   □ / X · Vague   △ / Y · Micro'
  }
}
const challengeList=challenges(phaseName,special)
function selectChallenge(){
  const focus=Math.max(0,selection)
  menu()
  modal({kicker:'Partie libre   ·   12 épreuves',heading:'Choisir une épreuve',style:'challenges',
    body:challengeGrid(challengeList),back:()=>{close();$('#challenges').focus()}})
  const cards=panel.querySelectorAll('.challengeCard')
  const tip=panel.querySelector('.challengeTip')
  const grid=panel.querySelector('.challengeGrid')
  function showTip(e){
    tip.textContent=e.target.closest('.challengeCard')?.getAttribute('aria-description')||''
  }
  grid.addEventListener('mouseover',showTip)
  grid.addEventListener('focusin',showTip)
  grid.addEventListener('mouseleave',()=>{tip.textContent=''})
  grid.addEventListener('focusout',()=>{tip.textContent=''})
  cards.forEach((card,i)=>card.onclick=()=>{
    const item=challengeList[i]
    selection=i
    single=soloPhase=true
    duelOnly=item.phase==='boss'
    level=item.level
    delivered=item.phase==='defense'?stages[level].count:0
    reports=[];road={};town=null
    start(item.phase,item.phase==='ride')
  })
  cards[focus].focus({preventScroll:true})
  cards[focus].scrollIntoView({block:'nearest'})
}
function challengeActions(win){
  const back=selection>=0?[['Choisir une épreuve',selectChallenge,'gamepad-2']]:
    soloPhase?[['Choisir un défi',()=>brief(level,true),'map']]:[]
  return [[win?'Rejouer':'Réessayer',()=>start(mode),'rotate-ccw'],...back,['Menu principal',menu,'home']]
}
function arcadeResult(win,r){
  const [success,failure,stats]=mode==='ride'?
    ['Tournée terminée !','Vélo hors service !',[[r.delivered+'/'+stages[level].count,'Avis'],[r.perfect,'Parfaits'],[number(100*r.delivered+r.bonus),'Points']]]:
    mode==='defense'?['Mairie sauvée !','La mairie a cédé !',[[r.budget+' %','Budget'],[r.calm,'Calmés'],[r.cuts.length,'Coupes']]]:
    ['Géant calmé !','Vélo hors service !',[[r.hits,'Avis'],[r.dodges,'Esquives'],[number(r.duelBonus||0),'Points']]]
  modal({kicker:challengeList[selection].name,heading:win?success:failure,
    body:'<div class="result">'+stats.map(([value,label])=>'<b>'+value+'<small>'+label+'</small></b>').join('')+'</div>',
    actions:challengeActions(win)})
}
function specialBrief(phase){
  const info=special[phase]
  const city=stages[level]
  modal({kicker:city.name+'   ·   '+city.region,heading:info.heading,style:'mission place'+level,
    body:`<div class="dispatch">${portrait(info.speaker)}<div><h3>${info.title}</h3><p>${info.quote}</p></div></div>
      <p>${info.goal}</p><div class="desktopRules">${info.kb}</div><p class="mobileRules">${info.touch}</p>
      <p class="padRules">${info.pad||(phase==='valises'?'Gauche · Laisser passer   Droite · Saisir':'Croix directionnelle · Choisir   ✕ / A · Valider')}</p>`,
    actions:[[info.action,()=>start(phase),info.icon]],back:soloPhase?()=>brief(level,true):menu})
}
function specialResult(win,result){
  const info=special[mode]
  const losses={buffet:'Service débordé !',valises:'Bernard est passé !',loto:'Salle verrouillée !',hyper:'Rayon dévalisé !'}
  const stats=mode==='hyper'?`<div class="result"><b>${result.savedStock}/12<small>Préservés</small></b><b>${result.recovered}<small>Récupérés</small></b><b>${result.escaped}<small>Emportés</small></b></div>`:''
  modal({kicker:info.heading,heading:win?'Défi réussi !':losses[mode],
    body:stats+'<p><strong>'+number(result[mode+'Bonus']||0)+' points</strong></p><p>'+(win?'Vous avez déjoué les plans des retraités.':info.tip)+'</p>',
    actions:challengeActions(win)})
}
function freeBrief(n){
  const city=stages[n]
  const pick=phase=>()=>{soloPhase=true;special[phase]?specialBrief(phase):newBrief(phase)}
  modal({kicker:'Partie libre   ·   '+city.region,heading:city.name,style:'mission place'+n+' shortcuts',
    body:'<p>Faites le circuit complet de la tournée au TER ou lancez directement un défi. Votre campagne reste intacte.</p>',
    actions:[['Circuit complet',()=>start('ride',true),'bike'],
      ['Affronter le boss directement',()=>{duelOnly=true;bossBrief()},'trophy'],
      ...later.map((key,i)=>[phaseName[key],pick(key),['bike','music','train-front'][i]]),
      ...city.extra.map(key=>[special[key].heading,pick(key),special[key].icon])],back:chapterSelect})
}
function enterTown(n){
  level=n;single=soloPhase=duelOnly=false;delivered=0;road={delivered:0,perfect:0,bonus:0,streak:0}
  town={budget:0,calm:0,cuts:[],short:true}
  const phase=stages[n].extra[0]
  checkpoint(n,phase,reports,road,town)
  specialBrief(phase)
}

function chapterSelect(){
  sound.music('menu')
  modal({kicker:'Partie libre',heading:'Choix de l’étape',back:menu,style:'routes',
    body:'<div class="itineraries">'+chapterList()+'</div><p class="fine">Jouez une étape au choix. Votre campagne reste sauvegardée.</p>'})
  for(const b of panel.querySelectorAll('[data-jump]'))b.onclick=()=>brief(+b.dataset.jump,true)
}
function brief(n,free=false){
  level=n;single=free;duelOnly=soloPhase=false
  if(n===0||free)reports=[]
  preload().catch(()=>{loaded=null})
  sound.music('menu')
  if(free)return freeBrief(n)
  const s=stages[n]
  modal({kicker:'Étape 0'+(n+1)+' / 03   ·   '+s.region,heading:s.name,style:'mission place'+n,
    body:`<div class="missionInfo">
       <span>${icon(weatherIcons[n])}${weatherNames[n]}</span><span>${icon('mail')}${s.count} maisons</span><span>${icon('landmark')}6 phases</span></div>
    <div class="dispatch">${portrait('bike')}<div><h3>${['Avis de gel','La pluie des réclamations','Dernier avis avant dégel'][n]}</h3>
    <p>${['« Vous deviez toucher 2 050 € par mois. Vous resterez à 2 000 €. Merci de votre compréhension. »','« Les 50 € de hausse restent gelés. La mairie vous offre ses meilleurs vœux. »','« Pas de dégel pour vos 50 €, même au printemps. Les réclamations se font en mairie. »'][n]}</p></div></div>
    <p>Distribuez les avis et évitez les retraités. Visez le repère <strong class="perfectText">turquoise</strong> pour un lancer parfait. Chaque lettre rapporte un crédit pour la mairie.</p>
    <div class="desktopRules"><kbd>←</kbd><kbd>→</kbd> Diriger <kbd>↑</kbd> Turbo <kbd>↓</kbd> Freiner <kbd>Espace</kbd> Distribuer</div>
    <p class="mobileRules">Flèches pour diriger, éclair pour accélérer, main pour freiner et enveloppe pour distribuer.</p>
    <p class="padRules">Stick gauche · Direction   R2 · Turbo   L2 · Frein   ✕ / A · Distribuer</p>`,
    actions:[['Partir en tournée',()=>start('ride',true),'bike'],['Choisir une étape',chapterSelect,'map']],back:menu})
}
function continueRun(){
  const state=saved()
  if(!state)return brief(0)
  level=state.level;single=duelOnly=soloPhase=false;town=state.defense;reports=state.reports;road=state.ride;delivered=road.delivered
  if(state.phase==='ride')brief(level)
  else if(state.phase==='boss')bossBrief()
  else if(special[state.phase])specialBrief(state.phase)
  else if(later.includes(state.phase))newBrief(state.phase)
  else start('defense')
}
function bossBrief(){
  const {name,type}=bosses[level]
  modal({kicker:(duelOnly?'Duel libre':town?.short?'Dernier obstacle':'Mairie sauvée !')+'   ·   '+stages[level].name,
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
  const {text}=nextLine()
  const [name,,variant]=personas[type]
  b.innerHTML=portrait(type)+'<div><strong>'+(alias||name)+'</strong><span>« '+text+' »</span></div>'
  b.hidden=false
  const holdCaption=seconds=>{voiceTime=Math.max(2.1,seconds||text.length/16)+.2}
  holdCaption(sound.speak(text,variant,holdCaption))
}
async function start(which,intro=false){
  modal({kicker:'Étape 0'+(level+1),heading:(phaseName[which]||special[which].heading)+'…',body:'<div class="loading"></div>'})
  game?.dispose();game=null;paused=false;keys.clear();sound.pause(false)
  mode=which
  try{
    const [stage,ride,defense,boss]=await preload()
    const factory={ride:ride.createRide,boss:boss.createBoss,defense:defense.createDefense}
    if(which==='downhill')factory.downhill=(await import('./downhill.js')).createDownhill
    if(which==='dance')factory.dance=(await import('./dance.js')).createDance
    if(which==='terminal')factory.terminal=(await import('./terminal.js')).createTerminal
    if(which==='loto')factory.loto=(await import('./loto.js')).createLoto
    if(which==='buffet')factory.buffet=(await import('./buffet.js')).createBuffet
    if(which==='valises')factory.valises=(await import('./valises.js')).createValises
    if(which==='hyper')factory.hyper=(await import('./hyper.js')).createHyper
    await stage.initialize()
    hud.className=which
    sound.level(level)
    const api={hud,sound,keys,say,level,delivered,end,intro,settings,pad:control.pad,rumble:control.rumble}
    game=factory[which](api)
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
  sound.music(mode);if(mode!=='dance')sound.play('bell')
}
function end(win,result){
  paused=true;pauseBtn.hidden=true;keys.clear()
  sound.music('off');sound.play(win?'win':'lose')
  control.rumble(win?110:260,win?.4:.9)
  const s=stages[level]
  if(selection>=0&&!special[mode]&&!later.includes(mode))return arcadeResult(win,result)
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
  if(special[mode]){
    if(!win||soloPhase){specialResult(win,result);return}
    const bonusKey=mode+'Bonus'
    town={...town,[bonusKey]:result[bonusKey],short:true}
    const next=s.extra[s.extra.indexOf(mode)+1]||'boss'
    checkpoint(level,next,reports,road,town)
    if(next==='boss')bossBrief()
    else specialBrief(next)
    return
  }
  if(later.includes(mode)&&(!win||soloPhase)){
    directResult(win,result)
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
  if((mode==='boss'&&!town.short)||mode==='downhill'||mode==='dance'){
    town={...town,...result}
    const next=later[later.indexOf(mode)+1]
    if(!single)checkpoint(level,next,reports,road,town)
    newBrief(next)
    return
  }
  result={...town,...result}
  const report={...result,...road,delivered}
  const best=record(level,report)
  if(!single)reports[level]=report
  const final=!single&&level===stages.length-1
  const score=single?points(report):reports.reduce((a,r)=>a+points(r),0)
  if(final){
    save('best',Math.max(read('best',0),score))
    save('progress',null)
  }else if(!single)checkpoint(level+1,stages[level+1].extra[0],reports,null,{budget:0,calm:0,cuts:[],short:true})
  if(report.short){
    const summary=s.extra.filter(key=>report[key+'Bonus']!==undefined).map(key=>'<p>'+special[key].heading+' · <strong>'+number(report[key+'Bonus']||0)+' pts</strong></p>').join('')
    modal({kicker:final?'Trois villes traversées':s.name,heading:final?'Tournée générale !':'Cap sur Chamonix !',style:'debrief',
      body:`${rating(stars(report,level))}<div class="result"><b>${report.hits}<small>Avis au boss</small></b><b>${number(score)}<small>Points cumulés</small></b><b>${found.size}/25<small>Bingo</small></b></div>
      ${summary}<p>${bosses[level].name} · <strong>${number(report.duelBonus)} pts</strong></p><p class="fine">${final?'Record de campagne · '+number(read('best',0))+' points':'À la gare, Bernard a oublié quelques millions dans ses bagages.'}</p>`,
      actions:[[final?'Rejouer':'Étape suivante',()=>final?brief(0):enterTown(level+1),final?'rotate-ccw':'flag'],['Menu principal',menu,'home']]})
    return
  }
  const list=final?reports.flatMap(r=>r.cuts):result.cuts
  modal({kicker:final?'Les trois mairies ont tenu':s.name+'   ·   Étape réussie',heading:final?'Tournée générale !':'En voiture !',style:'debrief',
    body:`${rating(stars(report,level))}
    <div class="result"><b>${result.budget} %<small>Budget restant</small></b><b>${number(score)}<small>Points${single?'':' cumulés'}</small></b><b>${found.size}/25<small>Bingo</small></b></div>
    <p>${report.starsCaught} étoiles en descente, ${report.danceHits} pas dans le rythme et ${report.trains} TER à bon port.</p>
    <p><strong>${bosses[level].name} · +${number(report.duelBonus)} pts</strong><br>${report.boss?'<strong>Roi des retraites calmé · +500 pts</strong><br>':''}${final?'Record de campagne · '+number(read('best',0)):'Record de l’étape · '+number(best.score)} points</p>
    <p class="fine">Une étoile pour la mairie, une pour la tournée complète et une pour ${Math.floor(s.count/3)} lancers parfaits avec 80 % du budget préservé.</p>
    <h3>Arbitrages fictifs</h3>${list.length?'<div class="report">'+list.map(c=>'<p><strong>'+c[0]+'</strong> · '+c[1]+'</p>').join('')+'</div>':'<p>Aucune coupe. Le conseil municipal demande un recomptage.</p>'}`,
    actions:[[single?'Choisir une étape':final?'Rejouer':'Étape suivante',single?chapterSelect:()=>final?brief(0):enterTown(level+1),final?'rotate-ccw':'flag'],['Menu principal',menu,'home']]})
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
    ['Reprendre',resume,'play'],['Comment jouer',()=>help(pause),'gamepad-2'],['Le bingo boomer',()=>bingo(pause),'grid-3x3'],...(mode==='ride'?[['Mode photo',takePhoto,'camera']]:[]),['Réglages',()=>preferences(modal,pause,sound,true),'settings'],['Recommencer la phase',()=>start(mode),'rotate-ccw'],...(selection>=0?[['Choisir une épreuve',selectChallenge,'gamepad-2']]:[]),['Menu principal',menu,'home']
  ]})
}
$('#continue').onclick=continueRun
$('#settings').onclick=()=>{sound.music('menu');preferences(modal,close,sound,false)}
$('#play').onclick=()=>brief(0)
$('#challenges').onclick=selectChallenge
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
    if(panel.classList.contains('challenges')&&e.code.startsWith('Arrow'))moveInGrid(e,panel)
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
  if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)||(mode==='hyper'&&e.code==='Enter'))e.preventDefault()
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

// Share an individual challenge without touching campaign progress.
function shortcut(){
  const target=new Map([
    ['descente',[0,'downhill']],['bal',[0,'dance']],['ter',[0,'terminal']],
    ['loto',[1,'loto']],['buffet',[1,'buffet']],['valises',[2,'valises']],['hyper',[2,'hyper']]
  ]).get(location.hash.slice(1))
  if(!target||game)return
  level=target[0];single=soloPhase=true;duelOnly=false
  if(special[target[1]])specialBrief(target[1])
  else newBrief(target[1])
}
window.addEventListener('hashchange',shortcut)
shortcut()
