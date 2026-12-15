import {icon} from './icons.js'
import {stages} from './story.js'
import {bosses} from './bosses.js'

const tips={
  ride:'Distribuez les 12 avis à vélo sans perdre vos cinq cœurs.',
  defense:'Avec 22 crédits, défendez la mairie contre deux vagues.',
  boss0:'Esquivez la pluie de pièces de Bernard.',
  downhill:'Semez le peloton sur les 420 mètres de descente.',
  dance:'Gardez le rythme et réussissez au moins la moitié des pas.',
  terminal:'Guidez six trains vers le bon quai.',
  loto:'Résolvez les trois énigmes pour ouvrir la porte.',
  buffet:'Servez dix croisiéristes en 50 secondes.',
  boss1:'Évitez les charges de Chantal sur son scooter.',
  valises:'Saisissez les valises remplies de billets ou de lingots.',
  hyper:'Gardez un frigo et un pack de Cristaline pendant trois vagues.',
  boss2:'Échappez aux blocs de glace de Monique.'
}

// The cards follow campaign order. Each boss has its own arena.
export function challenges(phaseName,special){
  return stages.flatMap((city,level)=>{
    const phases=level===0?['ride','defense','boss','downhill','dance','terminal']:[...city.extra,'boss']
    return phases.map(phase=>({
      phase,level,city:city.region,
      key:phase==='boss'?'boss'+level:phase,
      name:phase==='boss'?bosses[level].name:phase==='defense'?'La défense de la mairie':special[phase]?.heading||phaseName[phase]
    }))
  })
}

export function challengeGrid(list){
  return `<div class="challengeGrid">${list.map(({key,name,phase,level,city},i)=>`
    <button class="challengeCard area${level}" data-challenge="${key}" aria-label="${name}, ${city}" aria-description="${tips[key]}">
      <img src="./epreuves/${key}.webp" width="640" height="360" alt="" draggable="false">
      <span class="challengeIndex">${String(i+1).padStart(2,'0')}</span>
      ${phase==='hyper'?'<span class="challengeNew">Nouveau</span>':''}
      <span class="challengeCaption"><small>${city}${phase==='boss'?' · Boss':''}</small>${name}</span>
      <span class="challengePlay">${icon('play')}</span>
    </button>`).join('')}</div>
    <div class="challengeFoot"><span>${icon('save')}Votre campagne reste sauvegardée.</span><span class="challengeTip"></span></div>`
}

export function moveInGrid(event,panel){
  const cards=[...panel.querySelectorAll('.challengeCard')]
  const i=cards.indexOf(event.target)
  if(i<0)return
  const cols=getComputedStyle(panel.querySelector('.challengeGrid')).gridTemplateColumns.split(' ').length
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[event.code]
  if(delta){
    event.preventDefault()
    cards[(i+delta+cards.length)%cards.length].focus()
  }
}
