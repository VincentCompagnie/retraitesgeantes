import './valises.css'
import {icon,refreshIcons} from './icons.js'

const total=16,goal=12
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const intermission=1.02,rollTime=.46
const two=n=>String(n).padStart(2,'0')
function shuffle(values){
  const copy=values.slice()
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[j],copy[i]]=[copy[i],copy[j]]
  }
  return copy
}

// Objects drawn in a common 120 × 100 space. Restrict lime and gold to
// Bernard's fortune. Each silhouette also has a distinctive internal mark.
const objects={
  cash:['liasse de billets','#98ff55','#14a65e',`
    <path d="M5 32L27 12L113 18V74L93 91L5 85Z"/>
    <path d="M5 79L93 85L113 68M5 73L93 79L113 62M5 67L93 73L113 56" fill="none" stroke-width="1.5"/>
    <path d="M5 30L26 12L113 18L94 72L5 66Z" fill="#249b60"/>
    <path d="M5 21L94 27V72L5 66Z"/>
    <path d="M10 31Q15 31 16 26L84 31Q85 37 89 37V62Q84 62 84 67L15 62Q15 56 10 56Z" fill="#1e7a52"/>
    <circle cx="47" cy="47" r="20" fill="#147453"/>
    <path d="M55 36C39 28 34 58 52 58M34 43L52 44M34 49L50 50" fill="none" stroke="#dcffa1" stroke-width="4.3"/>
    <path d="M68 25L83 26V90L68 89Z" fill="#efffc4" stroke="none"/>
    <path d="M68 71L83 72V90L68 89Z" fill="#51c769" stroke="none"/>
    <circle cx="20" cy="44" r="3" fill="#eaffcd"/>`],
  gold:['lingots d’or','#ffed62','#ff8a08',`
    <path d="M12 45H102L113 64L90 89H4Z"/>
    <path d="M5 69L32 44H102L79 69Z" fill="#ffef82"/>
    <path d="M79 69L102 44L113 64L90 89Z" fill="#f37117"/>
    <path d="M12 36L31 12H97L109 32L89 57H4Z"/>
    <path d="M12 36L31 12H97L79 36Z" fill="#fff5a4"/>
    <path d="M79 36L97 12L109 32L89 57Z" fill="#ff8411"/>
    <path d="M20 31L33 16H82M11 73H63" fill="none" stroke="#fffde1" stroke-width="4"/>
    <g fill="none" stroke="#ab4b09" stroke-width="3.3"><circle cx="36" cy="46" r="6"/>
      <path d="M48 52V40H54Q61 46 53 47H48M53 47L59 52"/></g>
    <path d="M99 2L103 15L116 19L103 23L99 36L95 23L82 19L95 15Z" fill="#fff" stroke="none"/>`],
  photo:['appareil photo','#75f9ff','#247ba9',`
    <path d="M9 29H35L40 17H78L85 29H108Q115 29 115 38V79Q115 87 107 87H13Q5 87 5 79V37Q5 29 9 29Z"/>
    <rect x="14" y="21" width="14" height="8" rx="2"/>
    <path d="M5 45H115V73H5Z" fill="#10406e"/>
    <rect x="91" y="33" width="14" height="7" rx="2" fill="#e9fff8"/>
    <circle cx="56" cy="57" r="32" fill="#227799"/>
    <circle cx="56" cy="57" r="25" fill="#102955"/>
    <circle cx="56" cy="57" r="16" stroke="#287ea0" stroke-width="6" fill="#0d3453"/>
    <circle cx="49" cy="49" r="7" fill="#e2ffff"/><circle cx="65" cy="64" r="3"/>
    <path d="M15 49H25M15 56H21M15 63H24" stroke-width="2"/>`],
  cheese:['tomme de Savoie','#ffb591','#ee5421',`
    <path d="M6 57L69 14Q110 17 114 40V78L6 91Z" />
    <path d="M6 57L69 14Q110 17 114 40Z" fill="#ffa36b"/>
    <g fill="#982d30" stroke-width="1.5"><ellipse cx="70" cy="31" rx="10" ry="5"/>
    <ellipse cx="50" cy="42" rx="5" ry="2"/>
    <circle cx="25" cy="73" r="5"/><circle cx="51" cy="64" r="7"/>
    <circle cx="77" cy="72" r="4"/><circle cx="99" cy="58" r="10"/></g>
    <path d="M10 86L110 73" fill="none" stroke-width="2"/>`],
  cap:['bonnet à pompon','#ff9adc','#b32f92',`
    <path d="M17 76C17 3 98 3 103 76Z"/>
    <path d="M20 54L31 46L41 55L53 45L65 54L77 44L89 53L96 46M21 63H97" fill="none" stroke="#ffbed6" stroke-width="5"/>
    <circle cx="57" cy="14" r="13" fill="#ff6195"/>
    <rect x="10" y="66" width="100" height="23" rx="8" fill="#f34a89"/>
    ${repeat(10,i=>`<path d="M${18+9*i} 72v12" stroke-width="3"/>`)}`],
  ball:['ballon de plage','#aeb6ff','#4e62db',`
    <circle cx="59" cy="50" r="45"/>
    <path d="M18 32Q39 29 79 36Q43 10 57 5C39 5 23 19 18 32ZM79 36Q106 56 82 88Q77 50 79 36ZM79 36Q100 36 103 58L103 41Q99 26 79 36ZM79 36Q48 62 25 79Q45 88 51 94Q54 69 79 36Z" fill="#cadbff" stroke="none"/>
    <circle cx="79" cy="36" r="9" fill="#4336a3"/><path d="M28 34Q33 22 48 16" stroke="#fff" stroke-width="4" fill="none"/>`],
  globe:['boule à neige','#7cedff','#1675bc',`
    <circle cx="60" cy="43" r="40" fill="#19558a"/>
    <path d="M26 58L43 34L49 45L64 25L93 58Z" fill="#46baff"/>
    <path d="M56 37L64 25L76 42L64 36L60 42Z" stroke="none" fill="#dbffff"/>
    <path d="M25 57Q59 51 95 59Q63 104 25 57" fill="#9ce5ff"/>
    <path d="M31 38Q33 21 51 14" stroke="#fff" stroke-width="5" fill="none"/>
    <path d="M35 72H86L98 93H22Z"/><path d="M40 82H80" stroke-width="5"/>
    <circle cx="78" cy="22" r="2"/><circle cx="51" cy="28" r="1"/><circle cx="89" cy="44" r="1"/>`],
  shades:['lunettes de soleil','#ff9eab','#6f2360',`
    <path d="M9 39L28 21Q34 16 49 18M111 39L91 21Q86 16 71 18" fill="none" stroke-width="5"/>
    <path d="M4 35Q29 28 55 38H65Q87 28 116 35V44L112 46Q108 80 82 76Q67 74 64 48Q60 43 56 48Q52 74 37 76Q13 80 8 46L4 44Z" stroke-width="5"/>
    <path d="M19 54L31 42M27 60L44 43M76 58L92 42M91 56L103 44" fill="none" stroke="#ffeeef" stroke-width="4"/>`],
  card:['carte postale','#ffb493','#c04f74',`
    <rect x="8" y="13" width="104" height="73" rx="4" fill="#eb8960"/>
    <path d="M14 19H106V70H14Z" fill="#732e5b"/>
    <circle cx="80" cy="35" r="10" fill="#ffd7a3"/>
    <path d="M14 63L42 31L59 50L66 44L79 59L91 49L106 64V70H14Z" fill="#e15645"/>
    <path d="M31 43L42 31L55 45L41 40Z" fill="white"/>
    <path d="M58 77H96" stroke="#992852" stroke-width="3"/>`],
  shoe:['chaussure de randonnée','#c9a6ff','#6b40c7',`
    <path d="M13 18H52L62 40L80 50Q113 51 113 73V83H8V69Z"/>
    <path d="M13 18H52L57 29H14ZM9 69Q30 49 51 69H113V83H8Z" fill="#9c7bfe"/>
    <path d="M8 80H114V90H9Z" fill="#392f85"/>
    <path d="M43 40L60 34M50 49L67 42M61 56L76 49" stroke="#f6efff" stroke-width="5"/>
    <circle cx="27" cy="45" r="6"/>`],
  teddy:['ours en peluche','#ff9b9e','#b1355f',`
    <g fill="#d94269"><ellipse cx="60" cy="68" rx="27" ry="25"/><circle cx="32" cy="20" r="15"/><circle cx="88" cy="20" r="15"/>
    <ellipse cx="60" cy="32" rx="31" ry="26"/><circle cx="32" cy="80" r="15"/><circle cx="88" cy="80" r="15"/></g>
    <path d="M38 52Q7 48 21 68L36 66M82 52Q113 48 99 68L84 66" />
    <ellipse cx="60" cy="41" rx="15" ry="11" fill="#ffb5a2"/>
    <g fill="#722440" stroke="none"><circle cx="45" cy="28" r="4"/><circle cx="75" cy="28" r="4"/><ellipse cx="60" cy="38" rx="6" ry="4"/></g>
    <path d="M49 57L71 67V57L49 67Z" fill="#ffcac3"/>`],
  headphones:['casque audio','#8cb9ff','#374ad5',`
    <path d="M16 65V51A44 44 0 0 1 104 51V65H95V51A35 35 0 0 0 25 51V65Z"/>
    <rect x="11" y="53" width="26" height="37" rx="10"/>
    <rect x="83" y="53" width="26" height="37" rx="10"/>
    <rect x="30" y="48" width="13" height="46" rx="6" fill="#7998ff"/>
    <rect x="77" y="48" width="13" height="46" rx="6" fill="#7998ff"/>
    <path d="M20 64V76M100 64V76" stroke="white" stroke-width="3"/>`]
}
const drawings=Object.entries(objects).map(([id,[,rim,base,paths]])=>
  `<linearGradient id="luggage-${id}" x2=".28" y2="1"><stop stop-color="${rim}"/><stop offset="1" stop-color="${base}"/></linearGradient>
  <g id="souvenir-${id}" stroke-linejoin="round" stroke-linecap="round" stroke="${rim}" stroke-width="3" fill="url(#luggage-${id})">${paths}</g>`).join('')
const souvenirs=Object.keys(objects).slice(2)

// A postcard of the Mont-Blanc massif through the station canopy.
const station=`<svg class="vVista" viewBox="0 0 1600 520" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
  <defs>${drawings}
    <linearGradient id="vDawn" x2="0" y2="1"><stop stop-color="#4f6ca7"/><stop offset=".48" stop-color="#fc967e"/><stop offset="1" stop-color="#fce8a5"/></linearGradient>
    <linearGradient id="vShade" x2="0" y2="1"><stop stop-color="#222f60"/><stop offset="1" stop-color="#7387bc"/></linearGradient>
    <linearGradient id="vSun" x2="0" y2="1"><stop stop-color="#ffdeb4"/><stop offset=".42" stop-color="#efd6dc"/><stop offset="1" stop-color="#90a5d2"/></linearGradient>
    <radialGradient id="vLight"><stop stop-color="#fff3ac"/><stop offset=".22" stop-color="#ffae5d" stop-opacity=".43"/><stop offset="1" stop-color="#ff9b43" stop-opacity="0"/></radialGradient>
    <g id="vFir"><path d="M-5 -149L-26 -97L-16 -96L-43 -54L-30 -54L-51 -20L-35 -22L-54 9L46 9L30 -20L43 -15L20 -58L32 -53L13 -92L22 -90Z" fill="#192d47"/>
      <path d="M-5 -149L-26 -97L-9 -109L-8 -99L1 -118L21 -91ZM-19 -91L-43 -54L-21 -69L-12 -67L-9 -88L-16 -80ZM-37 -45L-51 -20L-27 -30L-25 -37L-9 -43Z" fill="#95abcf"/></g>
    <g id="vChalet"><path d="M-65 -66H65V15H-65Z" fill="#783e42"/><path d="M-75 -66L-2 -111L75 -66Z" fill="#472d3e"/>
      <path d="M-72 -64L-2 -107L76 -62M-64 -32H65" stroke="#ecdaee" stroke-width="8" fill="none"/>
      <path d="M-11 -85H10V-71H-11Z" fill="#ffd677"/>
      ${repeat(5,i=>`<path d="M${i*25-57} -58h14v21h-14Z" fill="${i===3?'#3b3557':'#ffc775'}"/><path d="M${i*25-57} -24h14v21h-14Z" fill="${i===2?'#422d40':'#ffaf5d'}"/>`)}</g>
    <g id="vCanopy">
      <path d="M0 0H734L0 138Z" fill="#1e2b43"/>
      <path d="M0 116L633 -3M0 77L250 -3M0 0L45 108L91 0L153 87L216 0L278 63" fill="none" stroke="#364059" stroke-width="10"/>
      <path d="M0 145L755 0" fill="none" stroke="#0c1a31" stroke-width="20"/>
      <path d="M0 155L755 10" fill="none" stroke="#715567" stroke-width="4"/>
      <path d="M12 164L148 139M179 133L294 111" stroke="#ffc99b" stroke-width="7"/>
      <path d="M61 132V400M65 225L169 108M61 202L-18 159" fill="none" stroke="#172639" stroke-width="21"/>
      <path d="M71 155V409M80 224L167 124" stroke="#54566d" stroke-width="5"/>
      <path d="M220 118V180" stroke="#252437" stroke-width="6"/><path d="M199 181L214 165H226L241 181Z" fill="#2a203b"/>
      <circle cx="220" cy="183" r="8" fill="#fffdb1"/><circle cx="220" cy="185" r="62" fill="url(#vLight)"/>
    </g>
  </defs>
  <rect width="1600" height="520" fill="url(#vDawn)"/>
  <path d="M0 202L120 182L350 180L90 215ZM101 144L290 120L511 135ZM1080 165L1290 136L1570 162L1216 155ZM1280 216L1400 182L1600 187L1600 224Z" fill="#ffd9bc" opacity=".55"/>
  <circle cx="1349" cy="188" r="154" fill="url(#vLight)"/><circle cx="1349" cy="188" r="43" fill="#ffefc0"/>
  <path d="M0 185L56 149L133 217L226 136L264 144L339 85L392 121L458 86L573 192L770 107L890 202L1060 182L1223 83L1247 123L1263 119L1390 231L1457 164L1486 197L1532 180L1600 219V480H0Z" fill="url(#vSun)"/>
  <path d="M0 188L57 150L45 178L72 170L87 219L133 217L226 136L178 216L207 191L173 260L233 200L242 206L269 164L339 85L321 132L302 130L311 142L254 219L328 152L320 194L357 143L339 85L393 123L397 159L458 86L421 183L784 150L940 260L1223 83L1179 183L1213 172L1216 145L1258 211L1256 172L1223 83L1247 123L1263 119L1330 232L1287 203L1343 259L1354 244L1390 231L1457 164L1440 203L1456 199L1412 265L1550 200L1600 238V478H0Z" fill="url(#vShade)"/>
  <path d="M0 316L80 253L110 279L215 239L207 253L285 224L264 249L355 228L480 263L1244 283L1305 261L1354 267L1413 244L1447 245L1600 203V520H0Z" fill="#455583"/>
  ${repeat(28,i=>`<use href="#vFir" transform="translate(${i*61} ${327+31*Math.cos(i*3.4)}) scale(${.31+.12*Math.sin(i*1.78)})"/>`)}
  ${repeat(13,i=>`<use href="#vChalet" transform="translate(${i*134} ${385+17*Math.sin(i)}) scale(${1+.14*Math.cos(i*2.7)})"/>`)}
  ${repeat(12,i=>`<use href="#vFir" transform="translate(${i*146} 408) scale(${1+.23*Math.cos(i*4.2)})"/>`)}
  <use href="#vCanopy"/><use href="#vCanopy" transform="translate(1600) scale(-1 1)"/>
  <path d="M0 350H1600V520H0Z" fill="#1f2c42"/><path d="M0 347H1600" stroke="#8395b8" stroke-width="11"/>
  ${repeat(78,i=>`<circle cx="${(i*217.18)%1600}" cy="${(i*149.71)%360}" r="${i%4*.51+.9}" fill="#f3f5ff" opacity=".66"/>`)}
</svg>`

const holidays=[
  ['CÔTE D’AZUR','#c64c31','#ff9175','#73253a'],
  ['ÉTRETAT','#6055b2','#bb9af8','#342463'],
  ['MONT-BLANC','#209295','#67d3cc','#12566e'],
  ['AVORIAZ','#d79441','#ffdaa0','#a04929'],
  ['PROVENCE','#b63364','#ff78bb','#6e2643']
]
function labelBag(el,index){
  const [town,leather,seam,shade]=holidays[index%holidays.length]
  el.style.setProperty('--seam',seam)
  el.style.setProperty('--leather',leather)
  el.style.setProperty('--shade',shade)
  el.querySelector('text').textContent=town
}
function baggage(right){
  const [leather,seam,shade]=['var(--leather)','var(--seam)','var(--shade)']
  return `<svg class="vBag ${right?'vRight':'vLeft'}" viewBox="0 0 500 350" aria-hidden="true">
    <g stroke-linejoin="round">
      <path d="M189 55V22Q189 10 203 10H303Q314 10 314 22V54" stroke="#132337" stroke-width="20" fill="none"/>
      <path d="M190 56V21Q190 8 203 8H303Q314 10 314 22V54" stroke="#65758c" stroke-width="4" fill="none"/>
      <path d="M57 296V337H93V296M408 296V337H444V296" stroke="#0c172e" stroke-width="13" fill="#23374a"/>
      <rect x="7" y="46" width="486" height="268" rx="33" fill="${shade}" stroke="#11192d" stroke-width="10"/>
      <rect x="12" y="43" width="462" height="249" rx="29" fill="${leather}" stroke="${seam}" stroke-width="4"/>
      ${repeat(7,i=>`<rect x="${42+i*58}" y="66" width="39" height="212" rx="14" fill="${shade}" opacity=".37"/><path d="M${81+i*58} 82v174" stroke="${seam}" stroke-width="3"/>`)}
      ${[74,357].map(x=>`<path d="M${x} 39h35v277h-35Z" fill="#312e3a" stroke="#0f182a" stroke-width="4"/>
        <path d="M${x+4} 44v255M${x+30} 44v255" stroke="#f4b892" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="${x-4}" y="96" width="43" height="32" fill="#ba7739" stroke="#ffc16e" stroke-width="4"/>`).join('')}
      <g transform="translate(${right?198:256} 172) rotate(${right?14:-15})">
        <circle r="71" fill="#fff0cb" stroke="#10213d" stroke-width="3"/><circle r="63" fill="#174771"/>
        <circle cy="-11" cx="26" r="24" fill="#ffba40"/>
        <path d="M-59 13L-15 -44L6 -11L22 -26L60 13Z" fill="#9dbfdb"/>
        <path d="M-36 -17L-15 -44L1 -19L-13 -23L-18 -15L-22 -23Z" fill="white"/>
        <path d="M-78 10H78V45H-78Z" fill="#c64729" stroke="#fff4cc" stroke-width="4"/>
        <text y="36" text-anchor="middle" fill="#fff4cc" style="font:400 22px Anton"></text>
      </g>
    </g>
  </svg>`
}

const scanner=`<svg class="vFilm" viewBox="0 0 740 390" aria-hidden="true">
  <defs>
    <linearGradient id="luggage-glass" x2=".8" y2="1">
      <stop stop-color="#329fc6" stop-opacity=".35"/><stop offset=".4" stop-color="#2381bd" stop-opacity=".09"/>
      <stop offset="1" stop-color="#347aac" stop-opacity=".32"/>
    </linearGradient>
  </defs>
  <g class="vSuitcase" stroke-linejoin="round">
    <g fill="#093e66" stroke="#52c0e0" stroke-width="4">
      <path d="M288 41V17Q288 6 300 6H440Q452 6 452 17V41H439V19H301V41Z"/>
      <path d="M129 350V377H174V350M565 350V377H610V350"/>
      <rect x="17" y="126" width="38" height="131" rx="13"/>
      <rect x="32" y="34" width="676" height="327" rx="41" fill="url(#luggage-glass)" stroke-width="6"/>
      <rect x="41" y="44" width="658" height="307" rx="34" fill="none" stroke-width="2" stroke-dasharray="6 3"/>
      <path d="M109 29h32v21h-32ZM601 29h32v21h-32Z"/>
      <path d="M145 58H595M145 335H595M56 82V310M684 82V310" opacity=".27"/>
    </g>
    <g class="vItems"></g>
  </g>
</svg>`

function deck(){
  const cash=shuffle(['cash','cash','cash','gold','gold','gold','both','both'])
  // Each half has both kinds of decision, but the order varies on replay.
  return [0,1].flatMap(()=>shuffle([null,null,null,null,...cash.splice(0,4)]))
}
function pack(loot,index){
  const cols=index<4?3:index<10?4:5
  const goods=loot==='both'?['cash','gold']:loot?[loot]:[]
  const items=shuffle([...goods,...shuffle(souvenirs).slice(0,cols*2-goods.length)])
  const width=614/cols,scale=Math.min(1.29,width/124)
  const html=items.map((id,i)=>{
    const x=63+width*(i%cols+.5)
    const y=i<cols?132:265
    const turn=Math.round((Math.random()-.5)*(cols===3?34:22))
    const offset=Math.round((Math.random()-.5)*8)
    return `<g transform="translate(${x} ${y+offset}) rotate(${turn}) scale(${scale})">
        ${goods.includes(id)?'<rect class="vFocus" x="-60" y="-50" width="120" height="100" rx="16" stroke-width="4" fill="none"/>':''}
        <use href="#souvenir-${id}" x="-60" y="-50"/>
      </g>`
  }).join('')
  return {html,label:items.map(id=>objects[id][0]).join(', '),millions:goods.reduce((n,id)=>n+(id==='cash'?1:2),0)}
}

export function createValises(api){
  const {hud,sound,settings}=api
  hud.classList.add('valises')
  hud.innerHTML=`
    ${station}
    <div class="vStation">Chamonix <i></i> Mont-Blanc</div>
    <div class="vBelt" aria-hidden="true"><div class="vRoll"></div>${baggage(false)}${baggage(true)}</div>
    <div class="vScores slab">
      <div>${icon('check')}<span><small>Objectif</small><b class="vCount">0</b> / ${goal}</span></div>
      <div>${icon('coins')}<span><small>Saisies</small><b class="vCash">0</b> M€</span></div>
    </div>
    <div class="vScanner">
      <div class="vHeader">
        <span>Valise <b class="vIndex">01</b> / ${total}</span>
        <div class="vBar"><i></i></div>
        <b class="vTime"></b>
      </div>
      <div class="vScreen" role="img">
        ${scanner}
        <div class="vBeam"></div>
        <div class="vCorners"></div>
        <div class="vScanlines"></div>
      </div>
      <i class="vSide"></i><i class="vSide"></i>
    </div>
    <div class="vChoices">
      <div class="vCall" role="status"></div>
      <button class="vPass" aria-keyshortcuts="ArrowLeft">${icon('arrow-left')}<span>Laisser passer<small>Souvenirs</small></span></button>
      <button class="vSeize" aria-keyshortcuts="ArrowRight"><span>Saisir<small>Billets ou lingot</small></span>${icon('arrow-right')}</button>
    </div>
    <div id="dialogue" hidden></div>`
  refreshIcons()
  const $=s=>hud.querySelector(s)
  const count=$('.vCount'),cash=$('.vCash'),pass=$('.vPass'),seize=$('.vSeize')
  const shell=$('.vScanner'),screen=$('.vScreen'),bag=$('.vSuitcase'),items=$('.vItems')
  const bar=$('.vBar i'),beam=$('.vBeam'),time=$('.vTime'),message=$('.vCall')
  const left=$('.vLeft'),right=$('.vRight'),roller=$('.vRoll')
  const contents=deck(),motion=settings?.motion!==false
  let index=0,correct=0,amount=0,valisesBonus=0,streak=0,done=false
  let age=0,duration=0,phase='scan',parcel,warning=false,voice=4
  function load(){
    phase='scan';age=0;warning=false
    duration=3-.1*index
    parcel=pack(contents[index],index)
    labelBag(left,index+2)
    labelBag(right,index)
    items.innerHTML=parcel.html
    screen.setAttribute('aria-label','Dans la valise, '+parcel.label)
    $('.vIndex').textContent=two(index+1)
    shell.className='vScanner'
    message.className='vCall'
    message.textContent='Des billets ou un lingot ?'
    pass.classList.remove('vPressed')
    seize.classList.remove('vPressed')
    if(index){
      sound.play('place',.39)
      phase='roll'
    }
    render()
  }
  function decide(choice){
    if(done||phase==='result'||(phase==='roll'&&age<.20))return
    const late=choice===null
    const target=parcel.millions>0
    const ok=choice===target
    age=0;phase='result'
    const result=ok?'vGood':'vBad'
    shell.className='vScanner '+result
    message.className='vCall '+result
    if(!late)(choice?seize:pass).classList.add('vPressed')
    if(ok){
      streak++;correct++
      amount+=parcel.millions
      valisesBonus+=50+25*parcel.millions+Math.min(streak-1,4)*5
      count.textContent=correct
      cash.textContent=amount
      message.textContent=target?'+'+parcel.millions+' M€ saisi'+(parcel.millions>1?'s':'')+' !':'Bon voyage !'
      sound.play(target?'pickup':'deliver',.62)
      if(target)api.rumble?.(48,.17)
    }else{
      streak=0
      message.textContent=late?'Trop tard !':target?'Fortune envolée !':'Juste des souvenirs !'
      sound.play('cut',.56)
      api.rumble?.(135,.56)
    }
    render()
  }
  function handle(code){
    if(code==='ArrowLeft')decide(false)
    if(code==='ArrowRight')decide(true)
  }
  pass.onclick=()=>decide(false)
  seize.onclick=()=>decide(true)
  function update(dt){
    if(done)return
    age+=dt;voice-=dt
    if(voice<=0){
      api.say?.(['foot','scooter','car','walker'][Math.floor(index/4)])
      voice=10.4
    }
    if(phase==='roll'&&age>=rollTime){
      phase='scan';age=0
    }
    if(phase==='scan'){
      if(!warning&&duration-age<.55){
        warning=true
        shell.classList.add('vUrgent')
        sound.play('countdown',.39)
      }
      if(age>=duration)decide(null)
    }else if(phase==='result'&&age>=intermission){
      if(++index===total){
        done=true
        api.end(correct>=goal,{valisesBonus})
      }else load()
    }
  }
  function render(){
    const entering=motion&&phase==='roll'
    const leaving=motion&&phase==='result'&&index<total-1&&age>intermission-rollTime
    const travel=entering?-((1-age/rollTime)**2):leaving?((age-intermission+rollTime)/rollTime)**2:0
    const direction='translateX('+(travel*88)+'%)'
    left.style.transform=right.style.transform=travel?direction:'none'
    roller.style.backgroundPositionX=travel?(travel*60)+'em':'0px'
    const f=phase==='scan'?Math.max(0,1-age/duration):phase==='result'?0:1
    bag.style.transform=travel?'translateX('+(travel*101)+'%)':'none'
    beam.hidden=!motion||phase!=='scan'
    if(!beam.hidden)beam.style.transform='translateX('+(100*(1-f))+'%)'
    bar.style.transform='scaleX('+f+')'
    const label=phase==='result'?'—':(Math.ceil(f*duration*10)/10).toFixed(1).replace('.',',')+' s'
    if(time.textContent!==label)time.textContent=label
  }
  function dispose(){
    done=true
    pass.onclick=seize.onclick=null
    hud.classList.remove('valises')
  }
  load()
  return {update,render,handle,dispose,resize:render,suspendMeter(){}}
}
