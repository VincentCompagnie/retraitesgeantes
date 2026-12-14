import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// One sheet of printed surfaces shared by the whole store. Unprinted vertices
// sample the white margin. Each rigid part, including its labels, is one draw.
const prints={
  ticket:[8,8,296,300], belt:[320,8,374,207], screen:[704,8,306,211],
  price:[8,321,304,176], water:[325,245,476,140], food:[325,400,476,97],
  badge:[816,234,188,119], keys:[816,366,188,132]
}
const gold=0xffb514,cream=0xfff3d9,ink=0x102036,silver=0xb3cede,white=0xfaffff
const pi=Math.PI, vector=a=>new T.Vector3(...a), up=new T.Vector3(0,1,0)
function labels(){
  const sheet=document.createElement('canvas')
  sheet.width=1024;sheet.height=512
  const p=sheet.getContext('2d')
  p.fillStyle='white';p.fillRect(0,0,1024,512)
  for(const [name,[x,y,w,h]] of Object.entries(prints)){
    p.save()
    p.translate(x,y)
    p.beginPath();p.rect(0,0,w,h);p.clip()
    function fill(color,x=0,y=0,width=w,height=h){p.fillStyle=color;p.fillRect(x,y,width,height)}
    function text(str,color,size,baseline,max=w*.94){
      p.font='900 '+size+'px Arial, sans-serif'
      p.fillStyle=color;p.textAlign='center';p.fillText(str,w*.5,baseline,max)
    }
    function code(y,h){
      for(let i=0;i<45;i++)fill('#171727',w*.08+w*.019*i,y,2+(7*i%5),h)
    }
    if(name==='ticket'){
      fill('#fffce7')
      fill('#f10052',7,9,w-14,214)
      text('%','#82002a',230,207)
      text('%','#fff6a1',230,198)
      code(237,40)
    }else if(name==='belt'){
      fill('#191a32')
      for(let i=0;i<12;i++)fill('#3e4659',-1,i*18,w,2)
      p.fillStyle='#22e8d2'
      for(const y of [65,131]){
        p.beginPath()
        for(const [dx,dy] of [[-90,-31],[0,6],[90,-31],[90,0],[0,37],[-90,0]])p.lineTo(.5*w+dx,y+dy)
        p.fill()
      }
    }else if(name==='screen'){
      fill('#003446')
      for(let i=0;i<20;i++)fill('#00485c',0,i*11,w,4)
      text('EXPRESS','#91fff1',64,66)
      p.fillStyle='#ffde00';p.beginPath()
      for(const [dx,dy] of [[-33,79],[78,79],[17,124],[67,124],[-59,208],[-18,151],[-83,151]])p.lineTo(w*.5+dx,dy)
      p.fill()
      for(const x of [22,w-72]) for(const y of [103,139])fill('#2df9e1',x,y,50,12)
    }else if(name==='price'){
      fill('#ffdb25');fill('#e70420',8,8,w-16,h-16)
      text('−50%','#940725',119,140)
      text('−50%','#fff9bd',119,131)
    }else if(name==='water'){
      fill('#0057ad')
      p.fillStyle='white';p.beginPath();p.ellipse(w*.5,h*.5,w*.515,h*.43,-.028,0,pi*2);p.fill()
      p.rotate(-.048)
      text('Cristaline','#04549e',101,111)
      fill('#ed143b',19,123,w-38,10)
    }else if(name==='food'){
      fill('#8c280a')
      text('DÉGUSTATION','#ffed82',79,81)
    }else if(name==='badge'){
      fill('#f60046')
      text('6 × 1,5 L','#fffcdc',73,85)
    }else if(name==='keys'){
      fill('#253249')
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)
        fill(i<3?'#eceeed':['#fa3350','#ffbe22','#36eda3'][j],9+i*44,6+j*42,36,32)
    }
    p.restore()
  }
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace
  // Isotropic sampling also works for solid faces with zero UV gradients.
  return map
}

class Batch{
  pos=[];normal=[];rgb=[];uv=[];indices=[]
  put(geo,color,at,rot,label){
    if(rot?.isQuaternion)geo.applyQuaternion(rot)
    else if(rot)geo.rotateZ(rot[2]).rotateX(rot[0]).rotateY(rot[1])
    geo.translate(...at)
    const {position,normal,uv}=geo.attributes, offset=this.pos.length/3, tint=new T.Color(color)
    const area=prints[label]
    for(let i=0;i<position.count;i++){
      const ny=normal.getY(i)
      const occlusion=.88+.12*ny+.19*Math.min(0,ny)
      this.rgb.push(tint.r*occlusion,tint.g*occlusion,tint.b*occlusion)
      if(area){
        const [u,v,w,h]=area
        this.uv.push((u+1+uv.getX(i)*(w-2))/1024,1-(v+1+(1-uv.getY(i))*(h-2))/512)
      }else this.uv.push(610/1024,1-229/512)
    }
    this.pos.push(...position.array);this.normal.push(...normal.array)
    for(let i=0;i<(geo.index?.count??position.count);i++)this.indices.push(offset+(geo.index?.array[i]??i))
  }
  box(color,at,size,r=0,rot){this.put(r?new RoundedBoxGeometry(...size,1,r):new T.BoxGeometry(...size),color,at,rot)}
  plate(label,at,w,h,rot){this.put(new T.PlaneGeometry(w,h),0xffffff,at,rot,label)}
  disc(color,at,r,h,rot,n=14){this.put(new T.CylinderGeometry(r,r,h,n),color,at,rot)}
  pipe(color,a,b,r){
    const d=vector(b).sub(vector(a)),q=new T.Quaternion().setFromUnitVectors(up,d.clone().normalize())
    this.disc(color,vector(a).lerp(vector(b),.5).toArray(),r,d.length(),q,8)
  }
  geo(){
    const g=new T.BufferGeometry()
    for(const k of ['pos','normal','rgb','uv']){
      const name=k==='pos'?'position':k==='rgb'?'color':k
      g.setAttribute(name,new T.Float32BufferAttribute(this[k],k==='uv'?2:3))
    }
    g.setIndex(this.indices)
    return g
  }
}

// Contrasting rims and metal feet follow each stand's footprint. The second
// rank adds a raised gold surround and two stars on the customer side.
function counter(base,plus,color,trim){
  base.box(ink,[0,.09,0],[1.73,.16,1.52],.065)
  base.box(color,[0,.43,0],[1.64,.64,1.46],.073)
  base.box(trim,[0,.17,0],[1.69,.06,1.49],.022)
  base.box(ink,[0,.75,0],[1.79,.12,1.58],.044)
  base.box(trim,[0,.818,0],[1.81,.061,1.6],.027)
  for(const side of [-1,1]){
    base.box(trim,[side*.723,.461,.728],[.068,.44,.03])
    for(let i=0;i<5;i++)base.box(ink,[side*.822,.28+i*.056,.03],[.01,.026,.55])
    plus.box(gold,[side*.886,.77,0],[.12,.18,1.68],.037)
    plus.box(gold,[0,.77,side*.8],[1.84,.18,.1],.026)
    const star=new T.Shape()
    for(let i=0;i<10;i++){
      const a=i*pi/5,r=i%2 ? .09 : .21
      star.lineTo(r*Math.sin(a),r*Math.cos(a))
    }
    plus.put(new T.ExtrudeGeometry(star,{depth:.027,bevelEnabled:false}),0xfff295,[side*.625,.826,.85])
  }
}

function sample(b,canopy,plus){
  counter(b,plus,0xe06b0a,0xffcb2d)
  b.plate('food',[0,.47,.733],1.29,.29)
  b.box(0x9d4821,[0,.863,0],[1.72,.048,1.51],.019)
  for(let i=-3;i<=3;i++)b.box(i%2?0xf8c172:0xf9ac56,[0,.901,i*.21],[1.71,.045,.2])
  b.disc(0xb54115,[0,1.37,-.216],.058,.93)
  b.disc(cream,[0,.99,-.216],.12,.14)
  // Two tasting plates, triangular Emmental and a fan of sliced saucisson.
  for(const x of [-.424,.424]){
    b.disc(0x86613f,[x,.943,.409],.384,.04)
    b.disc(cream,[x,.983,.409],.374,.064,null,26)
    b.disc(0xfffcf4,[x,1.016,.409],.326,.024,null,26)
  }
  const wedge=new T.Shape()
  wedge.moveTo(-.31,-.224);wedge.lineTo(.3,-.148);wedge.lineTo(-.19,.281);wedge.closePath()
  b.put(new T.ExtrudeGeometry(wedge,{depth:.22,bevelSegments:1,bevelSize:.02,bevelThickness:.017}),0xffc91c,
    [-.4,1.046,.39],[-pi/2,0,0])
  for(const [x,z,r] of [[-.57,.44,.066],[-.38,.486,.056],[-.552,.292,.043]])
    b.disc(0xe47905,[x,1.284,z],r,.007)
  for(let i=0;i<5;i++){
    const a=pi*.386*i,x=.42+.169*Math.cos(a),z=.407+.157*Math.sin(a),y=1.044+i*.018
    b.disc(0xa0141a,[x,y,z],.157,.041)
    b.disc(0xf15947,[x,y+.023,z],.137,.01)
    for(let k=0;k<3;k++)b.disc(cream,[x+.06*Math.sin(k*2),y+.029,z+.065*Math.cos(k*2)],.021,.003,null,6)
  }
  for(const x of [-.63,.32,.55]){
    b.pipe(0xe08f3d,[x,1.12,.4],[x-.03,1.4,.4],.01)
    b.box(0x449a38,[x+.035,1.355,.4],[.13,.067,.017])
  }
  // Alternate wide sectors on a gently curved canopy. The lower edge is
  // scalloped, so the parasol reads as fabric even from almost straight above.
  for(let i=0;i<12;i++){
    const a=i*pi/6, color=i%2?cream:0xff7000, dark=i%2?0xffbe56:0xd43b07
    const profile=[[.749,-.065],[.752,.021],[.558,.205],[.197,.313],[0,.354]]
    const cloth=new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),6,a,pi/6)
    const points=cloth.attributes.position
    for(let k=0;k<=6;k++){
      const index=k*profile.length
      points.setY(index,-.045-.118*Math.sin(k*pi/6))
    }
    canopy.put(cloth,color,[0,0,0])
    const trim=new T.LatheGeometry([new T.Vector2(.751,-.05),new T.Vector2(.752,-.021)],6,a,pi/6)
    for(let k=0;k<=6;k++){
      const y=-.06-.118*Math.sin(k*pi/6)
      trim.attributes.position.setY(k*2,y);trim.attributes.position.setY(k*2+1,y+.03)
    }
    canopy.put(trim,dark,[0,0,0])
  }
  canopy.disc(0xdf4412,[0,.334,0],.134,.08)
  canopy.put(new T.SphereGeometry(.08,10,6),gold,[0,.418,0])
}

function coupon(b,bill,plus){
  counter(b,plus,0xc3065d,0xff609d)
  b.box(0xb5004a,[0,1.05,-.16],[1.57,.408,1.03],.124)
  b.box(0xff186b,[0,1.19,-.17],[1.49,.347,.96],.12)
  b.box(ink,[0,1.354,-.032],[1.19,.045,.15],.018)
  for(const side of [-1,1]){
    b.disc(0x660d38,[side*.642,1.385,-.438],.275,.187,[0,0,pi/2],18)
    b.disc(0xffd139,[side*.742,1.385,-.438],.167,.04,[0,0,pi/2],18)
  }
  b.disc(cream,[0,1.385,-.438],.25,1.16,[0,0,pi/2],26)
  b.box(ink,[0,.988,.35],[1.14,.135,.04],.019)
  for(let i=0;i<3;i++){
    const x=(i-1)*.52
    b.box(cream,[x,.88,.59],[.434,.048,.347],0,[0,.11-i*.1,0])
    b.plate('ticket',[x,.906,.59],.405,.335,[-pi/2,.11-i*.1,0])
  }
  // Tilt a concertina ticket toward the high camera.
  bill.box(cream,[0,0,0],[1.046,1.048,.053],.02)
  bill.plate('ticket',[0,0,.028],1.009,1.012)
  for(let i=-5;i<=5;i++)bill.box(cream,[i*.09,-.511,0],[.062,.062,.032],0,[0,0,pi/4])
  for(let i=-3;i<=3;i++)b.box(i%2?0xffbf18:cream,[i*.183,.459,.748],[.126,.31,.05],0,[0,0,-.23])
}

function till(b,screen,plus){
  counter(b,plus,0x027d8b,0x24ecd6)
  b.box(0x294552,[0,.884,0],[1.756,.081,1.49],.036)
  // Conveyor with side rails, optical reader and an open cash drawer.
  b.box(ink,[-.344,.936,.01],[.956,.087,1.401],.03)
  b.plate('belt',[-.344,.985,.01],.852,1.28,[-pi/2,0,0])
  for(const x of [-.809,.12])b.box(silver,[x,1,.012],[.057,.154,1.4],.021)
  b.box(0xbf0035,[-.34,1,.44],[.863,.022,.103])
  b.box(0xff7094,[-.34,1.013,.44],[.845,.009,.038])
  b.box(cream,[.49,1.041,.174],[.568,.258,.841],.064)
  b.box(ink,[.49,1.042,.611],[.45,.081,.043])
  b.box(0x347351,[.46,1.042,.687],[.288,.018,.158])
  b.plate('keys',[.49,1.173,.232],.489,.489,[-pi/2,0,0])
  b.disc(ink,[.49,1.25,-.345],.068,.69)
  b.pipe(ink,[.49,1.412,-.345],[.011,1.412,-.345],.061)
  for(let i=-3;i<=3;i++)b.box(i%2?0x35dec6:0x9cfff0,[i*.173,.455,.751],[.19,.128,.05],0,[0,0,.49])
  screen.box(ink,[0,0,0],[1.523,.936,.222],.081)
  screen.box(0x12edd8,[0,0,.098],[1.398,.823,.077],.033)
  screen.plate('screen',[0,0,.139],1.315,.736)
}

function dolly(b,color){
  b.box(ink,[0,.207,0],[.985,.081,.861],.034)
  b.box(color,[0,.26,0],[.993,.063,.892],.031)
  for(const s of [-1,1]){
    for(const z of [-.307,.307]){
      b.disc(ink,[s*.394,.091,z],.087,.089,[0,0,pi/2],10)
      b.disc(silver,[s*.443,.091,z],.047,.015,[0,0,pi/2],10)
    }
    b.pipe(silver,[s*.398,.25,-.36],[s*.398,.988,-.458],.024)
  }
  b.pipe(color,[-.447,.977,-.458],[.447,.977,-.458],.047)
}
function fridge(b){
  dolly(b,0xdc1824)
  b.box(0x9eadbb,[0,.86,-.034],[.762,1.14,.648],.07)
  b.box(white,[0,.904,-.016],[.781,1.113,.678],.07)
  b.box(ink,[0,.906,.303],[.756,1.051,.1],.035)
  b.box(white,[0,.735,.352],[.77,.713,.136],.047)
  b.box(white,[0,1.279,.352],[.769,.301,.136],.047)
  for(const y of [.942,1.185])b.box(0x55738b,[-.205,y,.439],[.206,.05,.083],.019)
  b.box(0x708495,[.194,1.278,.422],[.177,.053,.019])
  b.plate('price',[0,.718,.425],.677,.39,[0,0,.117])
  b.plate('price',[0,1.464,-.017],.615,.384,[-pi/2,.12,0])
  for(const side of [-1,1]){
    b.plate('price',[side*.392,.973,0],.534,.325,[0,side*pi/2,-.12])
  }
}

function water(b){
  dolly(b,0x0169cd)
  for(const x of [-.302,0,.302])for(const z of [-.155,.155]){
    // PET ribs and a strip of reflected skylight, rendered in the same opaque
    // batch as the wrapping so overlapping bottles don't need depth sorting.
    b.put(new T.LatheGeometry([[.104,0],[.145,.04],[.145,.099],[.127,.12],[.142,.155],[.142,.482],[.13,.507],[.146,.529],[.14,.568],[.059,.644],[.057,.702]].map(a=>new T.Vector2(...a)),10),
      0x62dafa,[x,.285,z])
    b.disc(0x014eaf,[x,.996,z],.083,.081,null,10)
    b.disc(0x187bef,[x,1.041,z],.069,.011,null,10)
    b.pipe(0xe4fdff,[x-.051,.454,z+.124],[x-.054,.832,z+.124],.011)
    b.pipe(0xe4fdff,[x-.054,.832,z+.124],[x-.031,.921,z+.053],.011)
  }
  b.box(0x0076cc,[0,.629,0],[.966,.323,.654],.049)
  for(const s of [-1,1]){
    b.plate('water',[0,.636,s*.329],.903,.254,[0,s>0?0:pi,0])
    b.plate('badge',[s*.484,.635,0],.446,.244,[0,s*pi/2,0])
    b.pipe(0xc9f9ff,[s*.398,.705,-.297],[s*.398,.87,.248],.012)
    b.pipe(0xaff3ff,[s*.386,.832,0],[s*.295,1.046,0],.033)
  }
  b.box(0x3fbcff,[0,1.052,0],[.668,.04,.16],.019)
  b.plate('water',[0,1.074,0],.616,.159,[-pi/2,0,0])
}

const builders={sample,coupon,till,fridge,water}
const shared=new Map()
let paint
function build(kind){
  if(!paint)paint=new T.MeshStandardMaterial({map:labels(),vertexColors:true,roughness:.43,metalness:.08})
  if(!shared.has(kind)){
    const parts=[new Batch(),new Batch(),new Batch()]
    builders[kind](...parts)
    shared.set(kind,{users:0,buffers:parts.filter(p=>p.pos.length).map(p=>p.geo())})
  }
  const resource=shared.get(kind),root=new T.Group()
  root.name=kind
  resource.users++
  for(const geometry of resource.buffers){
    const part=new T.Mesh(geometry,paint)
    part.castShadow=part.receiveShadow=true
    root.add(part)
  }
  let released=false
  function dispose(){
    if(released)return
    released=true
    root.removeFromParent()
    if(--resource.users===0){
      resource.buffers.forEach(g=>g.dispose())
      shared.delete(kind)
    }
    if(!shared.size){
      paint.map.dispose()
      paint.dispose()
      paint=null
    }
  }
  return {root,dispose}
}

export function createStand(kind){
  const stand=build(kind)
  const [,top,plus]=stand.root.children
  function update(time,level=1,kick=0){
    plus.visible=level>1
    const lift=plus.visible ? .059 : 0
    const wave=Math.sin(time*2.7+stand.root.position.x),pulse=Math.min(1,Math.max(0,kick))
    if(kind==='sample'){
      top.position.set(0,1.677+.017*wave+.047*pulse,-.216)
      top.rotation.y=.179*wave+.31*pulse
      top.rotation.z=.026*wave
    }else if(kind==='coupon'){
      top.position.set(0,1.587+lift+.019*wave+.172*pulse,.008+.082*pulse)
      top.rotation.set(-.83+.059*wave-.135*pulse,0,-.076+.037*wave)
    }else{
      top.position.set(.033,1.645+lift+.104*pulse,-.286)
      top.rotation.set(-.734-.193*pulse,.13*wave,0)
    }
  }
  update(0)
  return {...stand,update}
}

export function createLoot(index){
  return build(index===0?'fridge':'water')
}
