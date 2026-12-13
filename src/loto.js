import './loto.css'
import {icon,refreshIcons} from './icons.js'

const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shuffle=list=>{
  const copy=list.slice()
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
const pad=n=>String(n).padStart(2,'0')
const objects={
  drum:['Boulier','circle-dollar-sign','#ffcb51'],
  card:['Carton','tickets','#76e5fa'],
  wire:['Panneau','zap','#9cf9a0'],
  safe:['Coffre','coins','#ffd56a'],
  exit:['Sortie','arrow-right','#fbf3dd']
}
const words=['drum','card','wire']
const ticket=[6,22,34,58,77,12,19,44,55,89,9,24,39,68,81]
const path=[0,3,4,1,2,5]
const correct=[2,1,2,0,3,0]
const round=n=>Math.round(n*10)/10
const ballColors=['#ed3a2f','#2a9bd7','#ffc52a','#0ba786','#9955cd']
const svg=(body,w=100,h=100)=>'<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+body+'</svg>'
const group=(x,y,k,inside)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+inside+'</g>'
const bulbs=(x,y,dx,dy,n)=>repeat(n,i=>'<use href="#ltBulb" x="'+(x+i*dx)+'" y="'+(y+i*dy)+'"/>')
function token(x,y,r,i,num){
  return `<g transform="translate(${x} ${y}) rotate(${(i%5-2)*12})">
  <circle cy="3" r="${r}" fill="#180b26" opacity=".55"/>
  <circle r="${r}" fill="${ballColors[i%5]}"/><circle r="${r}" fill="url(#ltPearl)"/>
  <circle r="${r*.68}" fill="#fff5d8"/><text y="${r*.33}" fill="#1b2233" font-size="${r*.95}">${num}</text>
  <ellipse cx="${-r*.4}" cy="${-r*.61}" rx="${r*.3}" ry="${r*.13}" fill="#fff" opacity=".65"/>
  </g>`
}

// The hall is a theatre set. Reposition scenery and its hit targets together
// when changing orientation, preserving the proportions of the main props.
function hall(portrait){
  const w=portrait?940:1600,h=portrait?1340:900,c=w/2
  const base=portrait?820:586,stage=portrait?1.06:1
  const pos={
    drum:[c,base-126*stage,stage,144],
    card:portrait?[249,1005,1.04,147]:[333,683,1,98],
    wire:portrait?[139,base-242,.83,170]:[245,base-211,1.04,148],
    safe:portrait?[699,1011,1.08,141]:[1197,676,.98,112],
    exit:portrait?[w-139,base-260,.84,191]:[w-211,base-189,1,168]
  }
  const obj=(name,body)=>group(...pos[name].slice(0,3),body)
  const percent=(n,max)=>round(100*n/max)+'%'
  const tags=Object.entries(pos).map(([id,[x,y,k,dy]])=>{
    const [label,symbol]=objects[id]
    return `<button data-spot="${id}" style="left:${percent(x,w)};top:${percent(y+dy*k,h)};--ltReach:${percent(dy*k,h)}">
      <span>${icon(symbol)}${label}</span></button>`
  }).join('')
  const textile=`<g id="ltVelvet"><path d="M-330 0H0Q-120 210 -264 291Q-213 356 -192 492H-340Z" fill="url(#ltVelvetRed)" stroke="#460c23" stroke-width="8"/>
    ${repeat(10,i=>`<path d="M${-310+i*30} 0Q${-302+i*20} 220 -267 285Q${-330+i*12} 361 ${-332+i*14} 492" stroke="${i%2?'#ff8b6b':'#420927'}" stroke-width="${6+i*.7}" fill="none" opacity=".33"/>`)}
    <path d="M-5 0Q-120 210 -264 291Q-213 356 -192 492" fill="none" stroke="#f19d38" stroke-width="7"/>
    <path d="M-324 272Q-281 303 -245 279" stroke="url(#ltBrass)" stroke-width="18" fill="none"/><path d="M-265 290q33 36 11 67" stroke="#f4ba4b" stroke-width="7" fill="none"/></g>`
  const defs=`<defs>
    <linearGradient id="ltWall" x2="0" y2="1"><stop stop-color="#122038"/><stop offset=".42" stop-color="#275565"/><stop offset="1" stop-color="#152a40"/></linearGradient>
    <linearGradient id="ltWood" x2="0" y2="1"><stop stop-color="#e39853"/><stop offset=".16" stop-color="#aa5a37"/><stop offset=".84" stop-color="#632c27"/><stop offset="1" stop-color="#3e1723"/></linearGradient>
    <linearGradient id="ltVelvetRed"><stop stop-color="#4f0e2e"/><stop offset=".5" stop-color="#bb1b36"/><stop offset=".8" stop-color="#ed4b3b"/><stop offset="1" stop-color="#75182e"/></linearGradient>
    <linearGradient id="ltGold" x2="0" y2="1"><stop stop-color="#ffebae"/><stop offset=".4" stop-color="#e8992d"/><stop offset=".67" stop-color="#9c4a24"/><stop offset="1" stop-color="#ffcd5f"/></linearGradient>
    <linearGradient id="ltBrass"><stop stop-color="#9d4929"/><stop offset=".22" stop-color="#ffe295"/><stop offset=".47" stop-color="#d88726"/><stop offset=".71" stop-color="#fff5a6"/><stop offset="1" stop-color="#c88130"/></linearGradient>
    <linearGradient id="ltCab" x2=".28" y2="1"><stop stop-color="#507a83"/><stop offset=".33" stop-color="#214554"/><stop offset="1" stop-color="#112437"/></linearGradient>
    <radialGradient id="ltGlow"><stop stop-color="#ffffce"/><stop offset=".15" stop-color="#ffcf4b" stop-opacity=".85"/><stop offset="1" stop-color="#fb663a" stop-opacity="0"/></radialGradient>
    <radialGradient id="ltPearl" cx=".28" cy=".21" r=".79"><stop stop-color="#fff7cf" stop-opacity=".69"/><stop offset=".56" stop-color="#ffffff" stop-opacity=".05"/><stop offset="1" stop-color="#11092c" stop-opacity=".55"/></radialGradient>
    <radialGradient id="ltShade" r=".7"><stop offset=".5" stop-color="#031223" stop-opacity="0"/><stop offset="1" stop-color="#020d1e" stop-opacity=".75"/></radialGradient>
    <pattern id="ltCheck" width="57" height="57" patternUnits="userSpaceOnUse"><rect width="57" height="57" fill="#ffefda"/><path d="M0 14H57M14 0V57" stroke="#c01e2e" opacity=".56" stroke-width="28"/></pattern>
    <pattern id="ltBoards" width="53" height="400" patternUnits="userSpaceOnUse"><rect width="53" height="400" fill="#642a28"/><path d="M0 0V400M47 0V400" stroke="#36162a" stroke-width="5"/><path d="M5 0V400" stroke="#ea905b" stroke-width="3"/><path d="M25 0Q35 72 22 161T34 400" stroke="#c16041" fill="none" stroke-width="4"/></pattern>
    <pattern id="ltStar" width="74" height="52" patternUnits="userSpaceOnUse"><path fill="#f3b65b" d="M29 2l3 9 10 2-10 3-3 10-3-10-10-3 10-2z"/><circle cx="65" cy="36" r="2" fill="white"/></pattern>
    <g id="ltBulb"><circle r="18" fill="url(#ltGlow)"/><circle r="4.3" fill="#fffbc6"/></g>
    <g id="ltLamp"><circle cy="12" r="90" fill="url(#ltGlow)"/><path d="M0 -240V-38" stroke="#151320" stroke-width="6"/><path d="M-38 0L-13-36H13L38 0" fill="url(#ltBrass)"/><ellipse rx="39" ry="9" fill="#ffdc82"/><circle r="14" cy="5" fill="#fffbca"/></g>
    ${textile}
  </defs>`
  const string=(y,dip,n,offset)=>`<path d="M0 ${y}Q${c} ${y+dip*2} ${w} ${y}" stroke="#100f24" stroke-width="5" fill="none"/>`+repeat(n,i=>{
    const p=(i+.5)/n
    const a=round(y+dip*(1-(p*2-1)**2))
    const col=['#f24a3b','#ffbe32','#2ebdb4','#fff0ac','#478ae2'][(i+offset)%5]
    return group(round(w*p),a,1,`<g transform="rotate(${round((.5-p)*36)})"><path d="M-23 0H23L0 44Z" fill="${col}"/><path d="M0 0H23L0 44Z" opacity=".19" fill="#fff"/><use href="#ltBulb" x="-29"/></g>`)
  })
  const background=`<rect width="${w}" height="${h}" fill="url(#ltWall)"/><rect width="${w}" height="${base}" fill="url(#ltStar)" opacity=".15"/>
    <rect y="${base-151}" width="${w}" height="164" fill="url(#ltBoards)"/>
    ${[base-155,base-11,base-490].map(y=>`<rect y="${y}" width="${w}" height="22" fill="url(#ltWood)"/>`).join('')}
    ${[0,w].map((x,i)=>group(x,base-330,1,`<g transform="scale(${i?-1:1} 1)">
      <path d="M-100 254V-100Q0 -230 124 -105V254Z" fill="#183050" stroke="#7d4933" stroke-width="22"/>
      <image href="./chapitres.webp" width="940" height="1020" x="-620" y="-442" preserveAspectRatio="none" clip-path="inset(34% 21% 33% 55%)"/>
      <path d="M-100 254V-100Q0 -230 124 -105V254Z" fill="none" stroke="#2a1923" stroke-width="16"/>
      <path d="M0 -166V246M61 -147V246M-100 -64H120M-100 49H120M-100 152H120" stroke="#452637" stroke-width="10"/>
      <rect x="-32" y="238" width="181" height="18" fill="url(#ltWood)"/>
      ${repeat(32,j=>`<path d="M${j*37%116} ${(j*97)%311-77}l-4 18" stroke="#94e9ff" opacity=".42" stroke-width="2"/>`)}
    </g>`)).join('')}
    <rect x="0" y="${base}" width="${w}" height="${h-base}" fill="url(#ltWood)"/>
    ${repeat(47,i=>`<path d="M${c+(i-23)*37} ${base}L${c+(i-23)*128} ${h}" stroke="#421c27" opacity=".65" stroke-width="4"/>`)}
    ${repeat(12,i=>`<path d="M0 ${base+Math.pow(i,1.65)*10}H${w}" stroke="#fbc47e" opacity=".28" stroke-width="3"/>`)}
    <ellipse cx="${c}" cy="${base+60}" rx="541" ry="275" fill="url(#ltGlow)" opacity=".4"/>
    ${repeat(86,i=>`<rect x="${i*277%w}" y="${base+25+i*131%(h-base-25)}" width="14" height="5" transform="rotate(${i*17%33} ${i*277%w} ${base+25+i*131%(h-base-25)})" fill="${ballColors[i%5]}"/>`)}
    ${[c-297,c+297].map(x=>group(x,base-426,.88,'<use href="#ltLamp"/>')).join('')}`
  const stageSet=group(c,base,stage,`<rect x="-341" y="-498" width="682" height="475" fill="#10203d"/>
    <rect x="-296" y="-433" width="592" height="410" fill="url(#ltStar)" opacity=".42"/>
    <ellipse cx="0" cy="-314" rx="245" ry="308" fill="url(#ltGlow)" opacity=".39"/>
    <use href="#ltVelvet" y="-509"/><use href="#ltVelvet" transform="translate(0 -509) scale(-1 1)"/>
    <path d="M-330 -500Q-206 -323 0 -469Q206 -323 330 -500" fill="#a22539" stroke="#ffa940" stroke-width="7"/>
    <path d="M-325 -66H325L387 -19V30H-387V-19Z" fill="url(#ltWood)" stroke="#411c29" stroke-width="7"/>
    <path d="M-381 -16H381" stroke="url(#ltGold)" stroke-width="9"/>
    ${bulbs(-350,6,35,0,21)}
    <rect x="-241" y="-470" width="482" height="191" rx="39" fill="#411021" stroke="#260d20" stroke-width="11"/>
    <rect x="-236" y="-465" width="472" height="180" rx="33" fill="url(#ltVelvetRed)" stroke="url(#ltBrass)" stroke-width="10"/>
    <rect x="-210" y="-442" width="420" height="134" rx="17" fill="#142139" stroke="#fec671" stroke-width="4"/>
    <text fill="#ffc959" y="-403" font-size="29" style="letter-spacing:5px">PONT-L’ÉVÊQUE</text>
    <text fill="#ffb529" y="-329" font-size="71" font-family="Anton" style="letter-spacing:1px">GRAND LOTO</text>
    <text fill="#fff7d5" y="-333" font-size="71" font-family="Anton" style="letter-spacing:1px">GRAND LOTO</text>
    <g class="ltBlink">${bulbs(-190,-454,20,0,20)}${bulbs(-190,-297,20,0,20)}${bulbs(-223,-429,0,22,6)}${bulbs(223,-429,0,22,6)}</g>
    ${[-201,201].map(x=>group(x,-116,1,`<rect x="-44" y="-70" width="88" height="137" rx="7" fill="#091627" stroke="#633947" stroke-width="5"/>${[-38,23].map((y,i)=>`<circle cy="${y}" r="${i?34:22}" stroke="url(#ltGold)" stroke-width="3" fill="#253848"/><circle cy="${y}" r="${i?25:14}" fill="#071325"/><circle cy="${y}" r="8" fill="#636674"/>`).join('')}`)).join('')}`)
  const cage=obj('drum',`<ellipse cy="97" rx="183" ry="28" fill="#321321" opacity=".65"/>
    <path d="M-151 98H151L109 64H-109Z" fill="url(#ltBrass)" stroke="#521623" stroke-width="6"/>
    <rect x="-137" y="53" width="274" height="42" rx="10" fill="url(#ltVelvetRed)" stroke="url(#ltGold)" stroke-width="9"/>
    <path d="M-114 60V-45H115V60" fill="none" stroke="#77321d" stroke-width="21"/>
    <path d="M-114 60V-45H115V60M122-45H155V-83" fill="none" stroke="url(#ltBrass)" stroke-width="14"/>
    <rect x="142" y="-100" width="37" height="25" rx="12" fill="#e52b29" stroke="#762331" stroke-width="4"/>
    <circle cy="-44" r="109" fill="#25162b" stroke="#522a2a" stroke-width="11"/>
    <g class="ltCage">
      ${repeat(19,i=>token(round(Math.cos(i*2.39)*Math.sqrt(i)*19),round(Math.sin(i*2.39)*Math.sqrt(i)*19-42),21,i,(i*17%87)+1))}
      ${[20,53,85,106].map(r=>`<ellipse cy="-44" rx="${r}" ry="106" fill="none" stroke="url(#ltBrass)" stroke-width="4"/>`).join('')}
      <circle cy="-44" r="106" fill="none" stroke="url(#ltGold)" stroke-width="8"/>
    </g>
    <path d="M-102 -44H102" stroke="url(#ltBrass)" stroke-width="6"/>`)
  const table=obj('card',`<ellipse cy="102" rx="275" ry="46" fill="#2b1323" opacity=".6"/>
    <rect x="-260" y="1" width="520" height="134" rx="9" fill="url(#ltCheck)"/><rect x="-265" y="11" width="530" height="145" fill="url(#ltWood)" opacity=".56"/>
    <path d="M-217-88H203L264 17H-265Z" fill="url(#ltCheck)" stroke="#f8d194" stroke-width="8"/>
    <g transform="translate(-124 -70) skewX(-5)"><rect width="257" height="114" rx="7" fill="#072135" opacity=".56" transform="translate(5 8)"/>
    <rect width="257" height="114" rx="7" fill="#ffeabd" stroke="#ab282a" stroke-width="9"/>
    ${ticket.map((n,i)=>group(30+i%5*49,23+Math.floor(i/5)*34,1,`<rect x="-22" y="-15" width="44" height="31" fill="#fff7dc" stroke="#cead73"/><text y="9" fill="#193756" font-size="26">${n}</text>${[1,5,8,14].includes(i)?'<circle r="15" fill="#de3436" opacity=".86" stroke="#ae1432" stroke-width="2"/>':''}`)).join('')}
    </g>
    ${token(173,-24,24,2,50)}${token(209,-3,19,0,8)}
    <ellipse cx="-184" cy="-31" rx="40" ry="13" fill="#d2a774"/><path d="M-216-91H-151L-158-38Q-181-22-209-38Z" fill="#fffce1"/><ellipse cx="-183" cy="-91" rx="33" ry="10" fill="#4a1f27" stroke="white" stroke-width="5"/>`)
  const power=obj('wire',`<path d="M-47 -96V-210H-12M-20 66V161H154" fill="none" stroke="#091b2b" stroke-width="16"/><path d="M-46 -96V-210H-10M-20 66V161H154" fill="none" stroke="#7c9691" stroke-width="6"/>
    <rect x="-102" y="-118" width="216" height="231" rx="15" fill="#091421" stroke="#132238" stroke-width="8"/>
    <rect x="-104" y="-121" width="209" height="221" rx="12" fill="url(#ltCab)" stroke="#a9bbb0" stroke-width="6"/>
    <rect x="-91" y="-107" width="182" height="193" rx="8" fill="#1c2b36" stroke="#111927" stroke-width="4"/>
    <path d="M0-94L74 21H-74Z" fill="#ffc12c" stroke="#ec8e21" stroke-width="5" stroke-linejoin="round"/>
    <path d="M9 -77L-30 -22H-5L-13 12 30 -42H6Z" fill="#071d2c"/>
    ${repeat(4,i=>`<rect x="${i*38-72}" y="40" width="29" height="28" rx="4" fill="url(#ltGold)"/><rect x="${i*38-68}" y="36" width="21" height="20" rx="4" fill="#c3d1c9"/>`)}`)
  const safe=obj('safe',`<ellipse cy="109" rx="217" ry="45" fill="#311528" opacity=".69"/>
    <path d="M-165 -121L-108-156H150L178-119V76L147 101H-165Z" stroke="#051729" stroke-width="8" fill="#375365"/>
    <rect x="-169" y="-121" width="313" height="222" rx="17" fill="url(#ltCab)" stroke="#0a222f" stroke-width="9"/>
    <rect x="-146" y="-99" width="263" height="177" rx="8" fill="#132c3b" stroke="url(#ltBrass)" stroke-width="6"/>
    <rect x="-134" y="-86" width="240" height="151" rx="5" stroke="#9bb0a6" stroke-width="2" fill="url(#ltCab)"/>
    <circle cx="-56" cy="-13" r="57" fill="#12263c" stroke="url(#ltGold)" stroke-width="10"/>
    ${repeat(8,i=>`<path d="M-56-14V-64" transform="rotate(${i*45} -56 -14)" stroke="url(#ltGold)" stroke-width="9"/>`)}
    <circle cx="-56" cy="-13" r="22" fill="url(#ltGold)"/>
    <rect x="18" y="-67" width="70" height="107" rx="5" fill="#061a2b" stroke="#74939a" stroke-width="3"/>
    <rect x="24" y="-60" width="58" height="22" rx="3" fill="#742730"/><text x="53" y="-42" fill="#ffaf87" font-size="23">•••</text>
    ${repeat(9,i=>`<rect x="${24+i%3*20}" y="${-30+Math.floor(i/3)*21}" width="16" height="17" fill="#c6cbb4" rx="2"/>`)}`)
  const door=obj('exit',`<rect x="-122" y="-184" width="244" height="383" fill="#231c2a" stroke="#c57f48" stroke-width="9"/>
    <rect x="-102" y="-166" width="204" height="350" fill="#174c4b" stroke="#3b8076" stroke-width="6"/>
    <rect x="-75" y="-136" width="150" height="119" fill="#92d7b4" stroke="#183444" stroke-width="13"/>
    <path d="M-55-128L-69-104V-56L-27-128M46-128L-14-25H12L70-128Z" fill="#e9fff0" opacity=".34"/>
    <path d="M-84 30H83" stroke="#0c2532" stroke-width="26"/><path d="M-84 23H83" stroke="url(#ltGold)" stroke-width="17"/>
    <rect x="-102" y="-251" width="204" height="60" rx="9" fill="#087652" stroke="#aaffd6" stroke-width="4"/>
    <text y="-207" fill="#f6fff4" font-size="42">SORTIE →</text>
    <g class="ltLock"><rect x="-22" y="16" width="44" height="53" rx="8" fill="url(#ltGold)"/><path d="M-14 16V4a14 14 0 0128 0v12" fill="none" stroke="url(#ltGold)" stroke-width="7"/><path d="M0 33v19" stroke="#102231" stroke-width="9"/></g>`)
  const flags=string(portrait?160:28,portrait?115:70,portrait?14:23,0)
  return `<svg class="ltHall" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true" text-anchor="middle">${defs+background+stageSet+flags+power+door}<g class="ltDrum">${cage}</g>${table+safe}
  <rect width="${w}" height="${h}" fill="url(#ltShade)"/></svg>${tags}`
}

export function createLoto(api){
  const {hud,sound}=api
  const get=sel=>hud.querySelector(sel)
  const all=sel=>[...hud.querySelectorAll(sel)]
  let view='',seconds=120,ended=false,closing=0,lastSec=-1,errors=0,aids=0
  let lastOrientation,notice=0,stuck=0,firstTalk=false,started=false
  const digits=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3)
  const order=shuffle(words)
  const solved=new Set(),hints={},marked=new Set()
  let key=false,code='',first=null,spun=false
  const pair=12+Math.floor(Math.random()*9)
  const draw=shuffle([pair,50-pair,7,11,24,28])
  const row=Math.floor(Math.random()*3)
  const full=ticket.slice(row*5,row*5+5)
  const shown=shuffle([...full,...shuffle(ticket.filter(n=>!full.includes(n))).slice(0,3)])
  const wires=correct.map(n=>(n+1+Math.floor(Math.random()*3))%4)
  const digit=id=>digits[words.indexOf(id)]
  const solution=order.map(digit).join('')
  const checkpoint=()=>words.find(id=>!solved.has(id))||(key?'exit':'safe')
  const labels={drum:'Le boulier',wire:'Les lumières du loto',card:'Le carton gagnant',safe:'Le coffre municipal'}
  const recording=(id,known)=>`<span style="--symbol:${objects[id][2]}" aria-label="${objects[id][0]} ${known?digit(id):'inconnu'}">${icon(objects[id][1])}<b>${known?digit(id):'?'}</b></span>`
  hud.innerHTML=`<div class="ltBoard"></div>
    <div class="ltTop">
      <div class="ltClock">${icon('timer')}<b>02:00</b><span>Dernier tirage</span></div>
      <div class="ltNotes"></div>
    </div>
    <div class="ltPuzzle" hidden></div>
    <div class="ltBottom"><div role="status" class="ltAdvice"></div><button data-lt="hint">${icon('circle-help')} Indice</button></div>
    <div id="dialogue" hidden></div>`
  const board=get('.ltBoard'),puzzle=get('.ltPuzzle'),advice=get('.ltAdvice'),clock=get('.ltClock b')
  const focus=b=>{if(b)b.focus({preventScroll:true})}
  const defaultButton=()=>view?get('.ltPuzzle [data-play]')||get('[data-lt="back"]'):get('[data-spot="'+checkpoint()+'"]')
  const tell=(text,tone='',duration=4)=>{
    advice.textContent=text;advice.className='ltAdvice '+tone;notice=duration
  }
  function information(){
    if(!view)return key?'La clé est à vous. Ouvrez la sortie !':solved.size===3?'Les trois chiffres sont réunis. Ouvrez le coffre.':'Trouvez trois chiffres dans le boulier, le carton et le panneau.'
    if(view==='drum')return spun?'Choisissez deux boules qui font 50 au total.':'Tournez la manivelle pour faire sortir six boules.'
    if(view==='card')return 'Cochez les cinq cases de la seule ligne horizontale entièrement tirée.'
    if(view==='wire')return 'Tournez les coudes pour relier l’éclair à l’ampoule.'
    if(view==='safe')return solved.size<3?'Il manque des chiffres. Continuez à fouiller la salle.':'Tapez les chiffres dans l’ordre des symboles du coffre.'
    return 'Prenez la clé et rejoignez la sortie.'
  }
  function refreshBoard(){
    get('.ltNotes').innerHTML=key?'<strong>Clé obtenue !</strong>':order.map(id=>recording(id,solved.has(id))).join('')
    board.classList.toggle('ltOpen',key)
    for(const btn of all('[data-spot]')){
      const id=btn.dataset.spot,done=solved.has(id)||id==='safe'&&key
      btn.classList.toggle('ltDone',done)
      btn.classList.toggle('ltNext',id===checkpoint())
      btn.classList.toggle('ltQuiet',id==='exit'&&!key||id==='safe'&&solved.size<3)
      btn.innerHTML='<span>'+icon(done?'check':objects[id][1])+objects[id][0]+(solved.has(id)?' · '+digit(id):'')+'</span>'
    }
    refreshIcons()
  }
  function resize(){
    const portrait=innerWidth<innerHeight*1.04
    if(portrait===lastOrientation)return
    lastOrientation=portrait;board.innerHTML=hall(portrait)
    refreshBoard()
  }
  function back(){
    view='';puzzle.innerHTML='';puzzle.hidden=true;board.inert=false
    get('#dialogue').hidden=true
    refreshBoard()
    tell(information(),'',0)
    if(keyboard())focus(defaultButton())
  }
  function error(text){
    errors++
    sound.play('hit');api.rumble?.(85,.24)
    tell(text,'bad',3.3)
  }
  function reward(id){
    solved.add(id);sound.play('perfect');api.rumble?.(90,.32)
    back()
    tell(objects[id][0]+' · Chiffre '+digit(id)+' trouvé ! '+(solved.size===3?'Ouvrez le coffre.':(3-solved.size===1?'Encore une énigme.':'Encore deux énigmes.')),'good')
    api.say?.(['foot','scooter','walker'][solved.size-1])
  }
  function connections(){
    const lit=new Set()
    let port=3,idx=0
    // Directions run clockwise from north. Every bend has two open ends.
    while(!lit.has(idx)){
      const a=wires[idx],b=(a+1)%4
      if(a!==port&&b!==port)break
      lit.add(idx)
      const out=a===port?b:a
      const x=idx%3+[0,1,0,-1][out],y=Math.floor(idx/3)+[-1,0,1,0][out]
      if(x>=3||y<0||x<0||y>=2)break
      idx=y*3+x;port=(out+2)%4
    }
    return lit
  }
  const keyboard=()=>api.pad?.active||hud.classList.contains('ltUsingKeys')
  const item=(act,name,content,extra='')=>`<button data-play="${act}" aria-label="${name}" ${extra}>${content}</button>`
  const lotteryBall=(n,i)=>`<span class="ltBall" style="--paint:${ballColors[i%5]};--delay:${i*.055}s"><b>${n}</b></span>`
  const keyArt=svg(`<path d="M37 39H96V47H89V58H81V48H73V55H66V48H37" stroke="#92501a" stroke-width="2" fill="#ffce39"/><circle cx="23" cy="43" r="17" stroke="#ffce39" stroke-width="9" fill="none"/><circle cx="23" cy="43" r="18" stroke="#fff194" stroke-width="2" fill="none"/><path d="M42 41H94" stroke="#fff194" stroke-width="2"/>`,100,80)
  function panel(id,moveFocus=true){
    view=id
    board.inert=true
    get('#dialogue').hidden=true
    let body=''
    if(id==='drum'){
      if(!spun){
        body=item('spin','Tourner la manivelle',`<span class="ltWheel">${repeat(6,i=>lotteryBall('?',i))}</span><b>Tourner la manivelle</b>`)
      }else body='<div class="ltDraw">'+draw.map((n,i)=>item('ball'+i,'Boule '+n,lotteryBall(n,i),'aria-pressed="false"')).join('')+'</div><div class="ltSum">? + ? = 50</div>'
    }else if(id==='card'){
      body='<div class="ltDrawn">'+shown.map(lotteryBall).join('')+'</div><div class="ltTicket">'+ticket.map(n=>item('cell'+n,'Numéro '+n,n,'aria-pressed="'+marked.has(n)+'"')).join('')+'</div>'
    }else if(id==='wire'){
      body='<div class="ltCircuit"><span>'+icon('zap')+'</span><div>'+wires.map((r,i)=>item('wire'+i,'Coude '+(i+1),svg('<path d="M50 0V26Q50 50 76 50H100" fill="none" stroke="#081625" stroke-width="29"/><path d="M50 0V26Q50 50 76 50H100" fill="none" stroke="currentColor" stroke-width="17"/><path d="M50 0V26Q50 50 76 50H100" fill="none" stroke="#fff" opacity=".37" stroke-width="4"/>'))).join('')+'</div><span>'+svg('<path d="M39 78h22m-19 10h16M35 68C32 48 18 49 18 33a32 31 0 0164 0C82 49 68 48 65 68z" fill="none" stroke="currentColor" stroke-width="7"/>')+'</span></div>'
    }else if(id==='safe'){
      body='<div class="ltCode">'+order.map((obj,i)=>'<span style="color:'+objects[obj][2]+'">'+icon(objects[obj][1])+'<b>'+(code[i]||'·')+'</b></span>').join('')+'</div>'
      if(solved.size===3)body+='<div class="ltKeypad">'+repeat(9,i=>item('digit'+(i+1),'Chiffre '+(i+1),i+1))+item('erase','Effacer le dernier chiffre',icon('arrow-left'))+'</div>'
      else body+='<div class="ltLocked">'+solved.size+' / 3 chiffres trouvés</div>'
    }else body=item('take','Prendre la clé',keyArt+'<b>Prendre la clé</b>')
    puzzle.hidden=false
    puzzle.innerHTML=`<div class="ltInspect lt-${id}"><button data-lt="back" aria-label="Retour dans la salle">${icon('x')}</button>
      <small>Pont-l’Évêque · Salle des fêtes</small><h2>${labels[id]||'La clé de la sortie'}</h2>
      <div class="ltGame">${body}</div></div>`
    if(id==='wire')light()
    tell(information(),'',0)
    refreshIcons()
    if(moveFocus&&keyboard())focus(defaultButton())
  }
  function light(){
    const energized=connections()
    all('.ltCircuit button').forEach((btn,i)=>{
      btn.classList.toggle('hot',energized.has(i))
      btn.style.setProperty('--angle',wires[i]*90+'deg')
      btn.setAttribute('aria-label','Coude '+(i+1)+' · '+['haut et droite','droite et bas','bas et gauche','gauche et haut'][wires[i]]+(energized.has(i)?' · allumé':''))
    })
    if(energized.size===6&&wires[5]===0)reward('wire')
  }
  function play(action,btn){
    if(action==='spin'){
      spun=true;sound.play('bingo');panel('drum');return
    }
    if(action.startsWith('ball')){
      const n=draw[+action.slice(4)]
      if(first===null||first===n){
        first=first===n?null:n
        btn.setAttribute('aria-pressed',String(!!first))
        get('.ltSum').textContent=(first||'?')+' + ? = 50'
        sound.play('place')
      }else{
        const sum=first+n
        first=null
        if(sum===50){reward('drum');return}
        all('.ltDraw button').forEach(el=>el.setAttribute('aria-pressed','false'))
        get('.ltSum').textContent='? + ? = 50'
        error('Total '+sum+'. Il faut exactement 50.')
      }
    }else if(action.startsWith('cell')){
      const n=+action.slice(4)
      if(!shown.includes(n)){error('Le '+n+' ne figure pas dans le tirage.');return}
      if(marked.has(n))marked.delete(n)
      else marked.add(n)
      sound.play('bingo')
      btn.setAttribute('aria-pressed',String(marked.has(n)))
      if(marked.size===5){
        if(full.every(n=>marked.has(n)))reward('card')
        else{
          marked.clear()
          all('.ltTicket button').forEach(b=>b.setAttribute('aria-pressed','false'))
          error('Les cinq jetons doivent être sur la même ligne.')
        }
      }
    }else if(action.startsWith('wire')){
      const i=+action.slice(4)
      wires[i]=(wires[i]+1)%4
      sound.play('place');light()
    }else if(action.startsWith('digit')||action==='erase'){
      if(view!=='safe'||solved.size<3)return
      code=action==='erase'?code.slice(0,-1):code+action.slice(5)
      sound.play('radio')
      if(code.length===3){
        if(code===solution){code='';sound.play('upgrade');panel('key');return}
        error('Code incorrect. Suivez les symboles de gauche à droite.')
        code=''
      }
      all('.ltCode b').forEach((b,i)=>b.textContent=code[i]||'·')
    }else if(action==='take'){
      key=true;back();sound.play('pickup')
    }
  }
  function visit(id){
    if(solved.has(id)){tell('Chiffre du '+objects[id][0].toLowerCase()+' · '+digit(id),'good');return}
    if(id==='exit'){
      if(!key){tell('La porte est verrouillée. La clé est dans le coffre.');return}
      closing=1.1;board.classList.add('ltLeaving');sound.play('upgrade')
      tell('Libre avant le dernier tirage !','good');return
    }
    if(key){tell('Vous avez déjà la clé. Ouvrez la sortie.','good');return}
    if(id==='drum')first=null
    panel(id)
  }
  function hint(){
    const id=view||'room'
    const step=hints[id]=(hints[id]||0)+1
    aids++
    if(view==='wire'){
      const index=path.find(i=>wires[i]!==correct[i])
      const clicks=(correct[index]-wires[index]+4)%4
      if(step===1)tell('Le courant part en haut à gauche. Reliez les six coudes en zigzag.','tip',7)
      else{
        const target=get('[data-play="wire'+index+'"]')
        all('.ltGuide').forEach(b=>b.classList.remove('ltGuide'))
        target.classList.add('ltGuide');if(keyboard())focus(target)
        tell('Tournez le coude entouré '+clicks+' fois, puis suivez le courant.','tip',7)
      }
    }else if(view==='drum')tell(!spun?'Appuyez sur la manivelle pour tirer les boules.':step<2?'La première boule est le '+pair+'. Calculez ce qui manque pour atteindre 50.':'Associez le '+pair+' et le '+(50-pair)+'.','tip',7)
    else if(view==='card')tell(step===1?'Le tirage est au-dessus du carton. Repérez la ligne qui commence par '+full[0]+'.':'Cochez uniquement la ligne '+(row+1)+' · '+full.join(', ')+'.','tip',7)
    else if(view==='safe')tell(solved.size<3?'Fermez le coffre et ouvrez l’objet « '+objects[checkpoint()][0]+' ».':step===1?'Reportez les chiffres des icônes de gauche à droite.':'Code du coffre · '+solution,'tip',7)
    else if(view==='key')tell('Cliquez sur la clé pour la prendre.','tip')
    else{
      const target=get('[data-spot="'+checkpoint()+'"]')
      if(keyboard())focus(target)
      tell('Sélectionnez « '+objects[checkpoint()][0]+' » dans la salle.','tip')
    }
    sound.play('coffee')
  }
  function click(e){
    const btn=e.target.closest('button')
    if(!btn||ended||closing)return
    stuck=0
    if(btn.dataset.spot&&!view)visit(btn.dataset.spot)
    else if(btn.dataset.lt==='back')back()
    else if(btn.dataset.lt==='hint')hint()
    else if(btn.dataset.play&&view){
      if(notice>0){tell(information(),'',0)}
      btn.classList.remove('ltGuide')
      play(btn.dataset.play,btn)
    }
  }
  function handle(code){
    if(ended||closing)return
    hud.classList.add('ltUsingKeys')
    if(code==='KeyI'){hint();return}
    if(view==='safe'&&solved.size===3){
      if(/^(Digit|Numpad)[1-9]$/.test(code)){play('digit'+code.at(-1));return}
      if(code==='Backspace'){play('erase');return}
    }
    if(code==='KeyR'&&view){back();return}
    const active=document.activeElement
    const buttons=all('button').filter(el=>!el.closest('[inert]')&&el.getClientRects().length)
    const current=buttons.includes(active)?active:null
    if(code==='Space'){(current||defaultButton())?.click();return}
    const direction={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[code]
    if(!direction)return
    if(!current){focus(defaultButton());return}
    const [dx,dy]=direction
    const rect=current.getBoundingClientRect()
    let best,score=Infinity
    for(const b of buttons){
      const other=b.getBoundingClientRect()
      const x=other.left+other.width/2-rect.left-rect.width/2
      const y=other.top+other.height/2-rect.top-rect.height/2
      const f=x*dx+y*dy,across=Math.abs(dx*y-dy*x)
      if(f<=3)continue
      const d=f+across*2+across**2/f
      if(d<score){score=d;best=b}
    }
    focus(best||buttons[(buttons.indexOf(current)+(dx||dy)+buttons.length)%buttons.length])
  }
  function finish(ok){
    ended=true
    api.end(ok,{lotoBonus:ok?Math.max(300,1000+5*Math.ceil(seconds)-25*aids-10*errors):0})
  }
  function update(dt){
    if(ended)return
    if(closing){
      closing-=dt
      if(closing<=0)finish(true)
      return
    }
    seconds=Math.max(0,seconds-dt)
    const left=Math.ceil(seconds)
    if(left!==lastSec){
      lastSec=left;clock.textContent=pad(Math.floor(left/60))+':'+pad(left%60)
      if(left<=15){clock.parentElement.classList.add('urgent');sound.play('countdown')}
    }
    if(!seconds){finish(false);return}
    stuck+=dt
    if(notice>0&&(notice-=dt)<=0)tell(information(),'',0)
    if(stuck>15){stuck=0;tell('Besoin d’un coup de pouce ? Utilisez le bouton Indice.','tip')}
    if(!started&&seconds<119.7){started=true;if(api.pad?.active)focus(defaultButton())}
    if(!firstTalk&&!view&&seconds<117&&seconds>115){firstTalk=true;api.say?.('walker')}
  }
  function pointer(){hud.classList.remove('ltUsingKeys')}
  resize();back()
  hud.addEventListener('click',click)
  hud.addEventListener('pointerdown',pointer)
  return {update,handle,resize,render(){},suspendMeter(){},dispose(){
    ended=true
    hud.removeEventListener('click',click)
    hud.removeEventListener('pointerdown',pointer)
    hud.classList.remove('ltUsingKeys')
    hud.replaceChildren()
  }}
}
