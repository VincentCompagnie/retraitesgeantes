import {read,save,stages,cuts} from './story.js'
import {icon} from './icons.js'

const options=read('options',{})
const check=(v,f)=>typeof v==='boolean'?v:f
const volume=v=>Number.isFinite(v)?Math.min(1,Math.max(0,v)):1
export const settings={
  quality:['auto','cinema','performance'].includes(options.quality)?options.quality:'auto',
  motion:check(options.motion,!matchMedia('(prefers-reduced-motion: reduce)').matches),
  vibrate:check(options.vibrate,true),
  music:volume(options.music),sfx:volume(options.sfx),voices:volume(options.voices)
}
export const weatherNames=['Grand soleil','Pluie battante','Neige']
export const weatherIcons=['sun','cloud-rain','snowflake']
export const stars=(r,n)=>r.short?1+Number(r.hits>0)+Number((r.dodges||0)>0):1+Number(r.delivered===stages[n].count)+Number(r.budget>=80&&r.perfect>=Math.floor(stages[n].count/3))
export const points=r=>r.delivered*100+r.budget*10+r.calm*25+(r.bonus||0)+(r.boss?500:0)+(r.duelBonus||0)+(r.chaseBonus||0)+(r.danceBonus||0)+(r.railBonus||0)+(r.buffetBonus||0)+(r.valisesBonus||0)+(r.hyperBonus||0)+(r.lotoBonus||0)
export const number=v=>v.toLocaleString('fr-FR')
const safe=v=>Number.isSafeInteger(v)&&v>=0&&v<1e6?v:0
export function record(n,r){
  const best=read('record'+n,{})
  const result={score:Math.max(safe(best.score),points(r)),stars:Math.max(safe(best.stars),stars(r,n))}
  save('record'+n,result)
  return result
}
export function checkpoint(level,phase,reports,ride,defense=null){
  const pack=r=>({...r,cuts:r.cuts.map(c=>cuts.indexOf(c))})
  save('progress',{level,phase,reports:reports.map(pack),ride,defense:defense&&pack(defense)})
}
export function saved(){
  const data=read('progress',null)
  if(!data||![0,1,2].includes(data.level)||!['ride','defense','boss','downhill','dance','terminal',...stages[data.level].extra].includes(data.phase)||!Array.isArray(data.reports)||data.level!==data.reports.length)return null
  const road=r=>({delivered:safe(r?.delivered),perfect:safe(r?.perfect),bonus:safe(r?.bonus),streak:safe(r?.streak)})
  const unpack=r=>({...road(r),duelBonus:safe(r?.duelBonus),short:!!r?.short,dodges:safe(r?.dodges),lotoBonus:safe(r?.lotoBonus),buffetBonus:safe(r?.buffetBonus),valisesBonus:safe(r?.valisesBonus),
    hyperBonus:r?.hyperBonus===undefined?undefined:safe(r.hyperBonus),chaseBonus:safe(r?.chaseBonus),danceBonus:safe(r?.danceBonus),railBonus:safe(r?.railBonus),hits:safe(r?.hits),danceHits:safe(r?.danceHits),starsCaught:safe(r?.starsCaught),
    budget:safe(r?.budget),calm:safe(r?.calm),boss:!!r?.boss,
    cuts:(Array.isArray(r?.cuts)?r.cuts:[]).filter(i=>Number.isInteger(i)&&cuts[i]).map(i=>cuts[i])})
  const reports=data.reports.map(unpack)
  if(!['ride','defense'].includes(data.phase)&&!data.defense)return null
  return {level:data.level,phase:data.phase,reports,ride:road(data.ride),defense:data.defense&&unpack(data.defense)}
}
export function writeBadge(){
  const node=document.querySelector('#continue'),state=saved()
  node.hidden=!state
  if(state)node.querySelector('span').textContent='Continuer · '+stages[state.level].region
  document.querySelector('#home').classList.toggle('has-save',!!state)
}
export const rating=n=>'<span class="rating">'+[1,2,3].map(i=>'<b class="'+(i<=n?'lit':'')+'">'+icon('star')+'</b>').join('')+'</span>'
export function chapterList(){
  return stages.map((s,i)=>{
    const best=read('record'+i,{})
    return `<button data-jump="${i}" class="itinerary place${i}">
     <span><small>${icon(weatherIcons[i])} 0${i+1} · ${s.region}</small>${s.name}</span>
     <span>${rating(safe(best.stars))}<small>${best.score?number(safe(best.score))+' pts':['6 épreuves','Loto et buffet','Valises et hyper'][i]}</small></span></button>`
  }).join('')
}
export function preferences(modal,back,sound,playing){
  const systems=[['music','Musique'],['sfx','Bruitages et ambiance'],['voices','Voix et radio']]
  const variants=[['auto','Auto'],['cinema','Cinéma'],['performance','Fluidité']]
  modal({kicker:'Réglages',heading:'Image et son',back,
    body:`<div class="choiceRow" role="group" aria-label="Rendu graphique">${variants.map(([id,text])=>'<button data-quality="'+id+'">'+text+'</button>').join('')}</div>
    <p id="preset" class="fine"></p>
    <div class="mixer">${systems.map(([id,label])=>`<label class="volume">${label}<input type="range" min="0" max="100" step="5" data-mix="${id}" value="${Math.round(settings[id]*100)}"><output>${Math.round(settings[id]*100)} %</output></label>`).join('')}</div>
    <div class="toggles"><label>Mouvements de caméra et météo<input type="checkbox" data-choice="motion"></label>
    <label>Vibrations de la manette<input type="checkbox" data-choice="vibrate"></label></div>
    <p class="fine">${playing?'Les changements prennent effet à la reprise. ':''}Réglages sauvegardés sur cet appareil.</p>`,
    actions:[['Terminé',back,'check']]})
  const disp=document.querySelector('#preset')
  const modes=[...document.querySelectorAll('[data-quality]')]
  function apply(){
    for(const button of modes)button.setAttribute('aria-pressed',String(button.dataset.quality===settings.quality))
    disp.textContent={
      auto:'Le jeu adapte la résolution et les effets à votre appareil.',
      cinema:'Ombres détaillées, occlusion ambiante et halos lumineux. Pour les cartes graphiques puissantes.',
      performance:'Résolution allégée et effets lumineux simplifiés pour une conduite plus fluide.'
    }[settings.quality]
    document.documentElement.classList.toggle('still',!settings.motion)
    sound.mix(settings)
    save('options',settings)
  }
  for(const button of modes)button.onclick=()=>{settings.quality=button.dataset.quality;apply()}
  for(const input of document.querySelectorAll('[data-mix]'))input.oninput=()=>{
    settings[input.dataset.mix]=+input.value/100
    input.nextElementSibling.textContent=input.value+' %'
    apply()
  }
  for(const toggle of document.querySelectorAll('[data-choice]')){
    toggle.checked=settings[toggle.dataset.choice]
    toggle.onchange=()=>{settings[toggle.dataset.choice]=toggle.checked;apply()}
  }
  apply()
}
