import './card.css'
import {lines,spoken} from './bingo.js'
import {found,portrait,personas,voiceTypes} from './story.js'
import {icon} from './icons.js'

// Narrow cards use a short cue, with the full quote in the reading strip.
const cues=[
  'Les vieux','Cotisé','Ingrats','Enfants','???!!!',
  'À 8 ans','Bobards','Parents','Petit con…','Tes aînés',
  'Au boulot','Costa','Bloqué','Faibles','Les RTT',
  'Le GIF','OK ?','L’argent','2 500 €','Complot',
  'Crédit','Voleurs !','Asso','Société','La paix !!'
]
const names=voiceTypes.map(type=>personas[type][0])
const typeset=text=>text.replace(/ (?=[?!%€]|h,|500)/g,'\u00a0')

export function showCard(modal,back,sound,playing){
  if(!playing)sound.music('menu')
  const count=found.size
  let selected=-1,variant=0,request=0,timer
  function stop(){
    ++request
    clearTimeout(timer)
    sound.endReplay()
  }
  function leave(){
    stop()
    back()
  }
  modal({
    style:'boomer',back:leave,
    heading:'Le bingo boomer',
    kicker:count===lines.length?'Carton plein !':count+' / '+lines.length+' répliques',
    body:`<div class="cardBody">
      <div class="grid" role="group" aria-label="Grille des répliques">
        ${[...'BINGO'].map(letter=>'<b aria-hidden="true">'+letter+'</b>').join('')}
        ${lines.map((text,i)=>{
          const unlocked=found.has(i)
          return `<div class="${unlocked?'marked':''}">
            <button type="button" aria-label="${text} ${unlocked?'Réécouter':'À découvrir'}" aria-pressed="false">
              <span>${typeset(text)}</span><small>${cues[i]}</small>
              ${unlocked?icon('volume-2'):''}
            </button></div>`
        }).join('')}
      </div>
      <section class="quoteStrip">
        <div class="cardReadout" aria-live="polite">
          <strong></strong><blockquote></blockquote>
        </div>
        <div class="cardVoices" role="group" aria-label="Réécouter la réplique">
          ${names.map((name,i)=>`<button type="button" aria-label="Écouter ${name}" aria-pressed="false">${portrait(voiceTypes[i])}<span>${name}</span>${icon('circle-play')}</button>`).join('')}
        </div>
        <p>Les cases s’allument en partie. Touchez une case dorée pour la réécouter.</p>
      </section>
    </div>`
  })
  const card=document.querySelector('#panel .cardBody')
  const buttons=[...card.querySelectorAll('.grid button')]
  const voices=[...card.querySelectorAll('.cardVoices button')]
  const status=card.querySelector('.cardReadout strong')
  const quote=card.querySelector('blockquote')
  const ready=()=>{
    for(const [i,btn] of voices.entries()){
      btn.classList.remove('listening')
      btn.setAttribute('aria-pressed',String(i===variant))
    }
    status.textContent=found.has(selected)?'Réécouter avec…':'À découvrir en partie'
  }
  function select(index){
    if(index===selected)return
    if(selected>=0){
      stop()
      buttons[selected].setAttribute('aria-pressed','false')
    }
    selected=index
    buttons[index].setAttribute('aria-pressed','true')
    quote.textContent='« '+typeset(lines[index])+' »'
    card.querySelector('.cardVoices').hidden=!found.has(index)
    card.querySelector('.quoteStrip p').hidden=found.has(index)
    ready()
  }
  async function replay(voice){
    if(!found.has(selected))return
    stop()
    const id=request
    variant=voice
    ready()
    status.textContent=names[voice]+' au micro'
    voices[voice].classList.add('listening')
    let duration=0
    try{duration=await sound.replay(lines[selected],voice,spoken[selected])}catch{}
    if(id!==request)return
    if(!duration)status.textContent='Vérifiez le son et le volume des voix'
    timer=setTimeout(ready,duration>0?duration*1000:2400)
  }
  for(const [index,button] of buttons.entries()){
    button.onfocus=()=>select(index)
    button.onclick=()=>{select(index);replay(variant)}
    button.onkeydown=e=>{
      const move={ArrowRight:1,ArrowLeft:-1,ArrowDown:5,ArrowUp:-5}[e.key]
      if(move){
        e.preventDefault()
        if(move===5&&index>=20&&found.has(index))voices[variant].focus()
        else buttons[(index+move+buttons.length)%buttons.length].focus()
      }
    }
  }
  voices.forEach((button,i)=>{
    button.onclick=()=>replay(i)
    button.onkeydown=e=>{
      if(!['ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return
      e.preventDefault()
      if(e.key==='ArrowUp')buttons[selected].focus()
      else voices[(i+(e.key==='ArrowLeft'?-1:1)+voices.length)%voices.length].focus()
    }
  })
  const latest=[...found].at(-1)
  select(buttons[latest]?latest:0)
  if(document.documentElement.classList.contains('using-pad'))buttons[selected].focus({preventScroll:true})
}
