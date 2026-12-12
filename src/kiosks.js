import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const pi = Math.PI, up = new T.Vector3(0,1,0)
const ivory = 0xfff8dd, gold = 0xffb122, light = 0xffdc63, navy = 0x17354b
const red = 0xde2335, wine = 0x8e112d, plum = 0x492277, violet = 0x8c45ec
const vector = a => new T.Vector3(...a)
const radial = (angle,y,r) => [r*Math.sin(angle),y,r*Math.cos(angle)]
const geometries = new Map()
const paint = new T.MeshStandardMaterial({vertexColors:true, metalness:.16, roughness:.47})

// The foam, numerals and grilles are geometry, avoiding texture and label fetches.
class Parts {
  pos=[]; rgb=[]; normals=[]; indices=[]
  add(g,color,at,rotation) {
    const index = this.pos.length/3, c = new T.Color(color)
    if (rotation) {
      if (rotation.isQuaternion) g.applyQuaternion(rotation)
      else g.rotateX(rotation[0]).rotateY(rotation[1]).rotateZ(rotation[2])
    }
    g.translate(...at)
    const {position, normal} = g.attributes
    for (let i=0; i<position.count; i++) {
      const brightness = .92+.08*normal.getY(i)+.23*Math.min(normal.getY(i),0)
      this.rgb.push(c.r*brightness,c.g*brightness,c.b*brightness)
    }
    this.pos.push(...position.array)
    this.normals.push(...normal.array)
    for (let i=0; i<(g.index?.count ?? position.count); i++) this.indices.push(index+(g.index?.array[i] ?? i))
  }
  box(c,at,size,r=0,rot) {
    this.add(r ? new RoundedBoxGeometry(...size,1,r) : new T.BoxGeometry(...size),c,at,rot)
  }
  ball(c,at,r) {
    this.add(new T.SphereGeometry(r,r>.2 ? 24:10,r>.2 ? 16:6),c,at)
  }
  disc(c,y,base,top,h,n=12) {
    this.add(new T.CylinderGeometry(top,base,h,n),c,[0,y,0])
  }
  line(c,a,b,r) {
    const axis = vector(b).sub(vector(a)), at = vector(a).lerp(vector(b),.5)
    this.add(new T.CylinderGeometry(r,r,axis.length(),8),c,at.toArray(),new T.Quaternion().setFromUnitVectors(up,axis.normalize()))
  }
  curl(c,points,r) {
    this.add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vector)),16,r,7),c,[0,0,0])
  }
  lathe(c,points,at,rotation) {
    this.add(new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),28),c,at,rotation)
  }
  finish() {
    const geo = new T.BufferGeometry()
    geo.setIndex(this.indices)
    for (const [k,v] of [['position',this.pos],['normal',this.normals],['color',this.rgb]]) {
      geo.setAttribute(k,new T.Float32BufferAttribute(v,3))
    }
    return geo
  }
}

function coffee(b,crown,leds) {
  // Wood-lined kiosk, red lacquered panels, brass foot rail and service counter.
  b.box(wine,[0,.1,0],[2.05,.2,1.63],.06)
  b.box(red,[0,.51,0],[1.94,.76,1.5],.04)
  b.box(0x743c26,[0,1.24,-.68],[1.89,1,.12])
  for (const x of [-.87,.87]) {
    b.box(wine,[x,1.45,-.6],[.12,1.04,.12])
    b.box(wine,[x,1.38,.6],[.12,.91,.12])
    b.box(light,[x,.54,.75],[.043,.61,.038])
    b.line(gold,[x,.18,.72],[x,.18,.92],.032)
  }
  b.box(wine,[0,.526,.758],[1.59,.439,.018])
  b.box(red,[0,.526,.78],[1.5,.367,.032])
  b.line(gold,[-.93,.18,.92],[.93,.18,.92],.034)
  b.box(0x582c23,[0,.94,.04],[2.15,.135,1.78],.045)
  b.box(gold,[0,.94,.932],[2.04,.04,.021])
  for(const x of [-.54,-.22,.39]) {
    b.add(new T.CylinderGeometry(.098,.069,.168,12),ivory,[x,1.08,.72])
    b.add(new T.CircleGeometry(.074,12),0x6a2c15,[x,1.166,.72],[-pi/2,0,0])
  }
  // The awning rolls over at the front and ends in alternating scallops.
  for(let i=-4;i<=4;i++) {
    const x=i*.28, c = i%2 ? ivory : red
    b.box(c,[x,1.971,-.3],[.28,.116,1.18],0,[.084,0,0])
    b.box(c,[x,1.842,.672],[.28,.114,.843],0,[.318,0,0])
    b.box(c,[x,1.65,1.054],[.28,.21,.093])
    b.add(new T.CylinderGeometry(.14,.14,.093,14),c,[x,1.55,1.054],[pi/2,0,0])
  }

  for(const s of [-1,1]){
    for(let i=0;i<6;i++)b.box(i%2?wine:0xa92622,[s*.985,.516,(i-2.5)*.212],[.064,.588,.18])
    b.line(gold,[s*1.225,2.079,-.89],[s*1.225,1.959,.251],.032)
    b.line(gold,[s*1.225,1.959,.251],[s*1.225,1.704,1.074],.032)
    b.line(gold,[s*1.204,1.62,1.094],[s*1.204,.81,1.094],.036)
    b.ball(gold,[s*1.217,2.044,-.865],.092)
  }
  for(let i=-4;i<=4;i++)leds.ball(i%2?light:ivory,[i*.28,1.569,1.113],.046)
  b=crown
  // Oversized cup, saucer, crema and a pour of heart-shaped foam.
  const porcelain = 0xfffbef, at = [-.12,2.04,-.045]
  b.lathe(porcelain,[[0,0],[.51,0],[.79,.084],[.795,.124],[.7,.117],[.36,.06],[0,.06]],at)
  b.lathe(wine,[[.788,.082],[.798,.105]],at)
  b.lathe(porcelain,[[.35,.055],[.35,.11],[.43,.13],[.59,.25],[.665,.46],[.688,.65],[.675,.676],[.604,.676],[.588,.55]],at)
  b.lathe(gold,[[.687,.596],[.695,.626],[.69,.654]],at)
  b.lathe(0x85441e,[[.627,.618],[0,.618]],at)
  b.lathe(0xc97b35,[[.616,.625],[.526,.625]],at)
  b.curl(porcelain,[[.484,2.536,-.05],[.83,2.56,-.055],[.97,2.402,-.018],[.844,2.246,.04],[.4,2.21,.046]],.088)
  const heart = new T.Shape()
  heart.moveTo(0,-.34)
  heart.bezierCurveTo(-.77,.065,-.25,.49,0,.199)
  heart.bezierCurveTo(.25,.49,.77,.065,0,-.34)
  b.add(new T.ShapeGeometry(heart),ivory,[-.12,2.673,-.022],[-pi/2,0,0])
  for(const i of [-1,0,1]) {
    const x = -.12+i*.27
    b.curl(0xffffff,[[x,2.70,-.392],[x+.064,2.83,-.462],[x-.05,3,-.55],[x,3.21-.11*Math.abs(i),-.625]],.033)
  }
}

// Raised enamel medallions point toward the oblique game camera. Vector digits
// stay aligned with the balls when the whole kiosk bounces on placement.
function bingoBall(b,c,at,r,digit,tilt) {
  b.ball(c,at,r)
  const q = new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.971)
  q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),tilt))
  const center = d=>vector([0,0,d*r]).applyQuaternion(q).add(vector(at)).toArray()
  b.add(new T.CylinderGeometry(.672*r,.68*r,.307*r,32),ivory,center(.86),
    q.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),pi/2)))
  const shape = new T.Shape()
  if(digit===7) {
    shape.moveTo(-.3,.426); shape.lineTo(.33,.426); shape.lineTo(.33,.256)
    shape.lineTo(-.026,-.426); shape.lineTo(-.25,-.426)
    shape.lineTo(.09,.236); shape.lineTo(-.3,.236)
  } else if(digit===5) {
    shape.moveTo(.27,.426); shape.lineTo(-.244,.426); shape.lineTo(-.285,-.029)
    shape.bezierCurveTo(.26,.108,.188,-.42,-.22,-.17)
    shape.lineTo(-.288,-.352); shape.bezierCurveTo(.36,-.77,.592,.276,-.067,.151)
    shape.lineTo(-.06,.244); shape.lineTo(.27,.244)
  } else {
    shape.moveTo(-.32,.22);shape.lineTo(-.082,.426);shape.lineTo(.116,.426)
    shape.lineTo(.116,-.25);shape.lineTo(.285,-.25);shape.lineTo(.285,-.428)
    shape.lineTo(-.29,-.428);shape.lineTo(-.29,-.25);shape.lineTo(-.1,-.25)
    shape.lineTo(-.1,.176);shape.lineTo(-.215,.065)
  }
  b.add(new T.ShapeGeometry(shape).scale(r,r,r),0x151433,center(1.026),q)
}

function bingo(b,crown,leds) {
  b.disc(plum,.11,.986,.96,.22)
  b.disc(violet,.51,.907,.98,.656)
  b.disc(gold,.856,1.083,1.083,.095)
  b.disc(plum,.94,1.072,1,.085)
  b.disc(0x301c45,1.29,.642,.642,.743)
  for(let i=0;i<12;i++){
    const a=pi*(i+.5)/6
    b.box(0xb974ff,radial(a,.535,.919),[.068,.533,.036],0,[0,a,0])
  }
  for(let i=0;i<8;i++) {
    const a=pi*(i+.5)/4
    b.line(gold,radial(a,.955,.878),radial(a,1.676,.878),.054)
    b.ball(i%2 ? 0x25dadd : 0xf25d9b,radial(a,1.06,.868),.108)
  }
  b.disc(plum,1.641,1.251,1.251,.225,24)
  b.disc(gold,1.756,1.257,1.257,.05,24)
  b.disc(violet,1.858,1.25,1.13,.185,24)
  b.disc(0xae6cff,1.963,1.137,.88,.083,24)
  for(let i=0;i<20;i++) {
    const a=pi*i/10
    leds.ball(i%2 ? light : ivory,radial(a,1.84,1.184),.081)
  }
  for(let i=0;i<16;i++){
    const a=pi*i/8
    b.ball(i%2?0x44e7de:0xffe47d,radial(a,1.943,1.064),.073)
    b.line(gold,radial(a,.178,.962),radial(a,.325,.933),.031)
  }
  b=crown
  bingoBall(b,0xf33054,[0,2.579,-.358],.623,7,-.048)
  bingoBall(b,gold,[-.552,2.352,.525],.482,5,.181)
  bingoBall(b,0x04acce,[.552,2.352,.525],.482,1,-.147)
}

function radio(b,crown,leds) {
  // Gold lattice, enamel municipal badge and splayed blue loudspeakers.
  b.disc(navy,.119,1.065,1.035,.238,8)
  b.disc(gold,.406,.988,.895,.336,8)
  b.disc(light,.615,.953,.953,.113,8)
  b.disc(0x8e5017,.712,.845,.77,.093,8)
  b.disc(0xcd7010,1.269,.522,.361,1.17,8)
  for(let i=0;i<4;i++) {
    const a = pi*(i+.5)/2
    const base=radial(a,.617,.841), crown=radial(a,1.95,.482)
    b.line(light,base,crown,.105)
    b.line(gold,base,radial(a+pi/2,1.95,.482),.073)
    b.line(gold,crown,radial(a+pi/2,.617,.841),.073)
  }
  b.box(navy,[0,1.21,.66],[.763,.499,.13],.056,[-.314,0,0])
  for(const s of [-1,0,1]) {
    b.box([0x2977e6,ivory,red][s+1],[s*.202,1.242,.736],[.202,.338,.046],0,[-.314,0,0])
  }
  b.disc(navy,1.86,.616,.708,.204,8)
  b.disc(light,2.017,.749,.746,.12,8)
  b.disc(gold,2.184,.702,.445,.26,8)
  for(let i=0;i<8;i++){
    const a=i*pi/4
    leds.ball(i%2?0x88f8ff:ivory,radial(a,.63,.903),.068)
    b.ball(navy,radial(a,2.097,.661),.064)
    b.line(navy,radial(a,.23,.927),radial(a,.488,.902),.054)
  }
  b=crown
  b.disc(gold,2.467,.187,.158,1.04,12)
  b.ball(0xeb4131,[0,3,-.055],.189)
  b.ball(0xffc46a,[.025,3.101,.043],.062)
  for(const i of [-1,0,1]) {
    const q = new T.Quaternion().setFromUnitVectors(up,vector([i*.86,i ? .51 : .73,i ? -.028 : .78]).normalize())
    const at = [i*.08,2.204,i ? -.115 : .063]
    b.lathe(navy,[[.17,0],[.18,.386],[.255,.412]],at,q)
    b.lathe(0x2689e8,[[.177,.245],[.23,.511],[.31,.71],[.478,.933],[.488,1.017]],at,q)
    b.lathe(0x6ad5ff,[[.483,.94],[.521,.97],[.521,1.025],[.483,1.062],[.419,1.062]],at,q)
    b.lathe(0x0b376c,[[.422,1.065],[.359,.993],[.233,.741],[.14,.615]],at,q)
    b.lathe(0x2674c0,[[.144,.61],[.154,.908],[.13,.974],[0,.974]],at,q)
    b.lathe(ivory,[[.118,.978],[0,.978]],at,q)
    b.lathe(gold,[[.269,.571],[.289,.613],[.293,.637]],at,q)
    for(let j=0;j<12;j++){
      const n=vector(radial(pi*j/6,1.056,.469)).applyQuaternion(q).add(vector(at))
      b.ball(navy,n.toArray(),.025)
    }
  }
}

// All stands of a given kind share their buffers and materials. The upper
// portion uses a local pivot at the roof, so the shot can recoil independently.
const pivot={coffee:2.036,bingo:1.961,radio:2.177}
const glaze=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.27,envMapIntensity:.91})
const bulb=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
export function createKiosk(type) {
  const offset=pivot[type]
  if (!geometries.has(type)) {
    const parts = new Parts(), crown=new Parts(), leds=new Parts()
    const build = {coffee,bingo,radio}[type]
    build(parts,crown,leds)
    geometries.set(type,[parts.finish(),crown.finish().translate(0,-offset,0),leds.finish()])
  }
  const stand = new T.Group()
  stand.name = type
  const [base,cap,batch]=geometries.get(type)
  const mesh = new T.Mesh(base,paint)
  const upper=new T.Mesh(cap,glaze), leds=new T.Mesh(batch,bulb)
  upper.position.y=offset
  mesh.castShadow=mesh.receiveShadow=upper.castShadow=upper.receiveShadow=true
  stand.add(mesh,upper,leds)

  let time=0,kick=0
  stand.userData.pulse=()=>{kick=1}
  stand.userData.update=dt=>{
    time+=dt
    kick=Math.max(0,kick-dt*3)
    const recoil=Math.sin(pi*kick)*kick
    const sway=Math.sin(2.35*time+stand.position.x)
    const landing=Math.min(time/.34,1)
    const bounce=Math.sin(pi*landing)*(1-landing)*.52
    upper.position.y=offset+bounce+recoil*.244
    upper.rotation.y=sway*(type==='radio' ? .42 : .04)
    upper.rotation.z=sway*(type==='bingo' ? .087 : .021)+recoil*.095
    upper.scale.setScalar(1+recoil*.119)
    leds.scale.set(1+.027*Math.abs(sway),1,1+.027*Math.abs(sway))
  }
  return stand
}
