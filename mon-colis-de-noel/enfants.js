import * as T from 'three'

const {sin,cos,PI,abs,max,min}=Math,TAU=PI*2
const wool=0xfff5dd,ink=0x291e34,leather=0x673e3b,honey=0xffbd36
// Parka, scarf, hat, hair, skin, cheeks, eyes. The children have individual
// silhouettes as well as different colours, all sharing the same animation rig.
const wardrobe=[
  [0x07877f,0xffbb27,0xd7162e,0x783c23,0xffc096,0xec6b57,0x227e90],
  [0xf8a01c,0x19629e,0x09bac9,0x2a1921,0x965039,0xdb6857,0x693a26],
  [0x1d61ae,0xe23937,0x22bddd,0xc35322,0xffceac,0xe87267,0x16735d],
  [0xc12641,0x26b49f,0x794731,0x27202a,0xe8a575,0xdf5545,0x86552e],
  [0x9d40bc,0xffc64a,0xf74383,0xefa43b,0xffcda3,0xf87869,0x4777ac],
  [0xf34620,0xffe994,0x188359,0x3f2224,0xc18357,0xc65049,0x524024]
]
const sides=[-1,1]
const vec=(...a)=>new T.Vector3(...a)
const up=vec(0,1,0)
const egg=new T.SphereGeometry(1,14,9),small=new T.SphereGeometry(1,8,5),bead=new T.SphereGeometry(1,6,4)
const tube=new T.CylinderGeometry(1,1,1,8,1,true)
const tint=(c,k)=>new T.Color(c).multiplyScalar(k)

// Each rigid part is a single mesh with baked vertex colours. Only the eyes,
// brows and mouth need morph targets. Instances share all geometry buffers.
class Part{
  p=[];n=[];c=[];ids=[];ranges=[]
  add(g,color,at,size,rot,paint){
    const tr=new T.Matrix4(),q=rot?.isQuaternion?rot:new T.Quaternion().setFromEuler(new T.Euler(...(rot||[])))
    tr.compose(vec(...at),q,vec(...size))
    const normal=new T.Matrix3().getNormalMatrix(tr)
    const v=vec(),n=vec(),rgb=new T.Color(),base=new T.Color(color)
    const {position,normal:ns}=g.attributes,start=this.p.length/3
    for(let i=0;i<position.count;i++){
      v.fromBufferAttribute(position,i).applyMatrix4(tr)
      n.fromBufferAttribute(ns,i).applyNormalMatrix(normal)
      this.p.push(v.x,v.y,v.z)
      this.n.push(n.x,n.y,n.z)
      rgb.copy(base)
      if(paint)paint(v,rgb)
      const occlusion=.94+.058*n.y+min(0,n.y)*.19
      this.c.push(rgb.r*occlusion,rgb.g*occlusion,rgb.b*occlusion)
    }
    for(const i of g.index.array)this.ids.push(start+i)
  }
  ball(c,x,y,z,w,h=w,d=w,r=null){
    this.add(max(w,h,d)>.08?egg:max(w,h,d)>.021?small:bead,c,[x,y,z],[w,h,d],r)
  }
  rod(c,r,a,b){
    const p=vec(...a),dir=vec(...b).sub(p)
    const q=new T.Quaternion().setFromUnitVectors(up,dir.clone().normalize())
    this.add(tube,c,p.addScaledVector(dir,.5).toArray(),[r,dir.length(),r],q)
  }
  arc(c,r,points){
    const curve=new T.CatmullRomCurve3(points.map(p=>vec(...p)))
    this.add(new T.TubeGeometry(curve,points.length*2,r,5),c,[0,0,0],[1,1,1])
  }
  // Ring profiles let the jacket and hat bulge between stitched seams.
  shell(c,rows,depth=1){
    const g=new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),18)
    this.add(g,c,[0,0,0],[1,1,depth])
  }
  key(channel,build,shape){
    const start=this.p.length
    build()
    this.ranges.push([channel,start,this.p.length,shape])
  }
  mesh(parent,name,material,x=0,y=0,z=0){
    const geo=new T.BufferGeometry()
    for(const [key,data] of [['position',this.p],['normal',this.n],['color',this.c]])geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
    geo.setIndex(this.ids)
    if(this.ranges.length){
      const blend=[0,1].map(()=>new Float32Array(this.p.length))
      for(const [ch,start,end,map] of this.ranges){
        for(let i=start;i<end;i+=3)blend[ch].set(map(this.p[i],this.p[i+1],this.p[i+2]),i)
      }
      geo.morphTargetsRelative=true
      geo.morphAttributes.position=blend.map(a=>new T.BufferAttribute(a,3))
    }
    const mesh=new T.Mesh(geo,material)
    mesh.position.set(x,y,z);mesh.name=name
    mesh.castShadow=mesh.receiveShadow=true
    parent.add(mesh)
    return mesh
  }
}

function face(b,k){
  const [,,hat,hair,skin,rose,iris]=wardrobe[k]
  const blush=new T.Color(rose),shade=tint(skin,.72)
  const base=new T.SphereGeometry(1,30,20)
  // Soft cheeks, a tiny chin and a blush painted directly onto the face.
  const v=base.attributes.position
  for(let i=0;i<v.count;i++){
    const y=v.getY(i),z=v.getZ(i),x=v.getX(i)
    const cheeks=Math.exp(-((y+.34)**2)*13)
    v.setXYZ(i,x*(1+.075*cheeks),y,z+.035*cheeks*max(0,z))
  }
  base.computeVertexNormals()
  b.add(base,skin,[0,0,0],[.185,.184,.174],null,(p,c)=>{
    if(p.z>0)c.lerp(blush,.78*Math.exp(-((abs(p.x)-.105)**2+(p.y+.048)**2)*605))
    if(p.y>.045)c.lerp(shade,min(1,(p.y-.045)*13))
  })
  b.ball(hair,0,.043,-.055,.199,.168,.161)
  b.ball(skin,0,-.038,.174,.029,.022,.024)
  b.ball(tint(rose,1.15),0,-.035,.194,.015,.009,.005)
  for(const s of sides){
    b.ball(skin,s*.181,-.016,0,.036,.047,.03)
    b.ball(rose,s*.191,-.017,.02,.018,.026,.008)
    b.ball(hair,s*.162,.042,.034,.034,.082,.038,[0,0,s*.14])
    const x=s*.071
    b.key(0,()=>{
      b.ball(tint(skin,.58),x,.002,.146,.052,.059,.022,[0,s*.31,0])
      b.ball(0xfffaf3,x,0,.15,.049,.054,.024,[0,s*.31,0])
      b.ball(ink,x-s*.007,.000,.171,.035,.041,.013,[0,s*.23,0])
      b.ball(iris,x-s*.007,.000,.175,.032,.038,.012,[0,s*.23,0])
      b.ball(0x151020,x-s*.007,.004,.181,.025,.031,.011,[0,s*.23,0])
      b.ball(0xffffff,x-s*.007-.01,.018,.194,.009)
      b.ball(0xd0ffff,x-s*.007+.01,-.011,.194,.004)
      b.arc(ink,.0042,[[s*.032,.03,.17],[s*.056,.054,.155],[s*.088,.051,.143],[s*.113,.029,.128]])
    },(x,y,z)=>[0,-.958*y,-.115*max(0,z-.15)])
    b.key(1,()=>b.arc(hair,.007,[[s*.036,.055,.166],[s*.068,.069,.154],[s*.108,.059,.129]]),
      x=>[0,.01+( .11-abs(x))*.09,-.006])
    if(k===2||k===0||k===5)for(let j=0;j<3;j++){
      const u=.084+.016*j,y=-.049-(j%2)*.012
      const z=.18*Math.sqrt(1-(u/.198)**2-(y/.184)**2)
      b.ball(0xa65234,u*s,y,z,.0042)
    }
  }
  // Fit the smile to the curved cheek surface. The surprise morph keeps
  // the teeth and tongue just inside the lips throughout the change.
  const lips=(x,y)=>
    .174*(Math.sqrt(1-(x/.193)**2-(y/.184)**2)+.035*Math.exp(-((y/.184+.34)**2)*13))
  b.key(1,()=>{
    const n=b.p.length
    b.ball(0x651925,0,-.091,0,.048,.019,.0016)
    b.ball(0xfa8190,0,-.101,.0015,.027,.006,.0014)
    b.ball(wool,0,-.082,.002,.034,.006,.0009)
    for(let i=n;i<b.p.length;i+=3){
      const x=b.p[i]
      b.p[i+1]+=.008*(x/.048)**2
      b.p[i+2]+=.003+lips(x,b.p[i+1])
    }
  },(x,y)=>{
    const u=.49*x,v=1.69*(y+.091-.008*(x/.048)**2)-.091
    return [u-x,v-y,lips(u,v)-lips(x,y)]
  })
  if(k===2||k===5){
    for(const s of sides){
      const g=new T.TorusGeometry(.065,.005,5,21)
      b.add(g,k===2?ink:0x3f286f,[s*.076,.002,.195],[1,.99,1],[0,s*.25,0])
      b.rod(ink,.005,[s*.14,.009,.18],[s*.19,.01,.015])
    }
    b.arc(ink,.005,[[-.016,.005,.21],[0,.012,.214],[.016,.005,.21]])
  }
  for(let j=-2;j<=2;j++){
    const x=j*.052,z=.106+Math.sqrt(1-(j/2.6)**2)*.032
    b.ball(j%2?hair:tint(hair,1.16),x,.109+.011*sin(j*2.7),z,.042,.045,.026,[0,j*.22,-.56])
  }
}

function bonnet(b,k){
  const [,scarf,hat,hair]=wardrobe[k]
  const trim=k===0||k===4?wool:scarf
  const pom=(x,y,z,r,c)=>{
    b.ball(c,x,y,z,r)
    for(let j=0;j<10;j++){
      const angle=j*2.4,h=-.8+j*.166,a=Math.sqrt(1-h*h)
      b.ball(c,x+r*.66*sin(angle)*a,y+h*r*.66,z+r*.66*cos(angle)*a,r*.47)
    }
  }
  if(k===1||k===3){
    b.arc(hat,.019,[[-.204,.016,.005],[-.158,.158,0],[0,.222,0],[.158,.158,0],[.204,.016,.005]])
    for(const s of sides){
      b.ball(wool,s*.205,-.002,0,.045,.083,.073)
      b.ball(hat,s*.226,-.002,0,.038,.065,.061)
      b.ball(scarf,s*.254,-.003,0,.013,.04,.039)
      if(k===1){
        pom(s*.163,.181,-.07,.091,hair)
        b.ball(scarf,s*.13,.148,-.037,.066,.028,.072,[0,0,-s*.7])
      }else{
        const twig=0x974720
        b.arc(twig,.017,[[s*.099,.18,-.009],[s*.147,.226,0],[s*.163,.306,.02]])
        for(const [u,v] of [[.205,.265],[.111,.288],[.163,.306]]){
          b.rod(twig,.013,[s*.15,.243,.005],[s*u,v,.018])
          b.ball(twig,s*u,v,.018,.014)
        }
        b.ball(0xdd2131,s*.096,.204,.014,.025)
      }
    }
    for(let i=-3;i<=3;i++)b.ball(hair,i*.044,.134+.039*cos(i*.53),.08,.055,.05,.058)
    return
  }
  if(k===0||k===5){
    const s=k===0?1:-1
    b.shell(hat,[[.09,.15],[.138,.19],[.179,.18],[.246,.129],[.277,.083],[.293,0]])
    b.ball(hat,.118*s,.237,-.035,.155,.066,.085,[0,0,-s*.48])
    b.ball(hat,.216*s,.15,-.045,.047,.099,.063,[0,0,s*.22])
    pom(.231*s,.081,-.044,.047,k===0?wool:honey)
  }else{
    b.shell(hat,[[.095,.185],[.15,.202],[.195,.191],[.232,.162],[.263,.113],[.279,.055],[.282,0]])
    b.shell(wool,[[.182,.198],[.201,.192]])
    pom(0,.307,-.008,.056,trim)
    if(k===4)for(const s of sides){
      b.ball(hat,s*.187,.04,0,.039,.127,.072)
      for(let j=0;j<6;j++)b.ball(hair,s*(.168+.012*cos(j*PI)),-.04-.029*j,.047,.032,.035,.038)
      b.ball(hat,s*.165,-.194,.047,.035,.024,.034)
    }
  }
  b.shell(trim,[[.084,.17],[.084,.2],[.097,.209],[.144,.209],[.157,.195],[.15,.147]])
  for(let j=0;j<24;j++){
    const a=TAU*j/24
    b.ball(trim,.207*sin(a),.12,.207*cos(a),.013,.033,.007,[0,a,.13])
  }
  // A small brooch with a six-point snowflake.
  b.ball(hat,.075,.119,.201,.039,.038,.012)
  for(let j=0;j<3;j++){
    const a=j*PI/3
    b.rod(wool,.0038,[.075-.028*cos(a),.119-.028*sin(a),.214],[.075+.028*cos(a),.119+.028*sin(a),.214])
  }
}

function outfit(b,k){
  const [coat,scarf,hat]=wardrobe[k],shaded=tint(coat,.6)
  // Geometry below the scarf lives relative to the hip.
  b.shell(shaded,[[-.036,0],[-.037,.142],[-.025,.169],[.257,.13],[.295,.06],[.304,0]],.83)
  for(let i=0;i<4;i++){
    const y=-.03+.073*i,r=.174-.009*i
    b.shell(coat,[[y,.88*r],[y+.008,.97*r],[y+.031,r],[y+.056,.995*r],[y+.07,.956*r],[y+.077,.89*r]],.838)
  }
  b.ball(coat,0,.238,-.016,.158,.074,.121)
  b.ball(shaded,0,.233,-.094,.18,.094,.1)
  b.ball(wool,0,.267,-.092,.183,.072,.113)
  b.rod(ink,.011,[0,-.021,.145],[0,.252,.123])
  b.rod(tint(wool,.69),.005,[0,-.021,.155],[0,.252,.133])
  for(const s of sides){
    const p=[s*.077,.034,.133],q=[s*.119,.106,.096]
    b.rod(shaded,.011,p,q)
    b.rod(wool,.004,[p[0],p[1],p[2]+.01],[q[0],q[1],q[2]+.01])
    b.ball(0xd39940,...q,.011)
  }
  // Light and dark ribs alternate on the scarf tail.
  for(let i=0;i<9;i++){
    const x=-.067-.007*i,y=.262-.021*i,z=.136-.0026*i
    b.ball(i===5||i===7?wool:scarf,x,y,z,.041,.018,.02,[0,-.45,-.27])
  }
  for(let j=0;j<5;j++){
    const u=-.15+.012*j
    b.rod(scarf,.0045,[u,.092,.123+.006*j],[u-.003,.052+.006*cos(j),.13+.006*j])
  }
  b.ball(wardrobe[k][4],0,.348,.007,.084,.085,.081)
  b.ball(tint(scarf,.62),0,.28,.009,.182,.058,.151)
  b.ball(scarf,0,.299,.022,.184,.062,.157,[.045,0,-.065])
  b.ball(scarf,0,.324,.015,.17,.047,.146,[.059,0,.085])
  b.ball(scarf,-.062,.261,.142,.054,.04,.038,[0,0,-.38])
  b.ball(hat,.063,.193,.123,.028,.027,.009,[0,.36,0])
  for(const s of sides)b.rod(wool,.005,[.057+.008*s,.184,.137],[.066+.008*s,.204,.137])
}

function sleeve(b,k,side){
  const [coat,scarf,hat]=wardrobe[k]
  const s=side
  b.ball(coat,0,-.04,0,.064,.083,.064,[0,0,s*.22])
  b.ball(coat,s*.027,-.108,0,.063,.063,.062)
  b.ball(coat,s*.04,-.146,.018,.059,.058,.061)
  b.ball(coat,s*.052,-.177,.066,.059,.056,.064,[.56,0,0])
  b.ball(tint(coat,.55),s*.055,-.192,.101,.056,.053,.036,[.46,0,0])
  b.ball(wool,s*.058,-.198,.116,.056,.054,.03,[.4,0,0])
  b.ball(hat,s*.064,-.208,.155,.052,.054,.063,[.29,0,0])
  b.ball(hat,s*.027,-.184,.161,.027,.029,.037,[.1,0,0])
  b.ball(scarf,s*.111,-.202,.154,.01,.024,.024)
}

function boot(b,k){
  const [coat,scarf]=wardrobe[k],dark=tint(leather,.34)
  b.ball(dark,0,-.041,.027,.074,.032,.109)
  b.ball(leather,0,-.019,.025,.073,.042,.105)
  b.ball(tint(leather,1.35),0,.019,-.002,.068,.071,.071)
  b.ball(wool,0,.063,-.003,.071,.025,.069)
  b.ball(tint(coat,.5),0,.026,-.003,.07,.012,.071)
  for(const s of sides){
    b.rod(scarf,.005,[s*.033,.044,.058],[-s*.03,.005,.089])
    b.ball(scarf,s*.03,.005,.089,.006)
  }
}

function template(k,material){
  const root=new T.Group()
  const hips=new T.Group();hips.name='hips'
  root.add(hips)
  const jacket=new Part()
  outfit(jacket,k)
  const torso=jacket.mesh(hips,'coat',material)
  const head=new Part()
  face(head,k);bonnet(head,k)
  head.mesh(torso,'head',material,0,.505,.017)
  const jeans=k%2?0x203a63:0x353853
  for(const s of sides){
    const arm=new Part();sleeve(arm,k,s)
    arm.mesh(torso,'arm'+s,material,s*.133,.208,-.008)
    const leg=new Part()
    leg.ball(jeans,0,-.079,0,.063,.124,.065)
    leg.ball(tint(jeans,.84),0,-.16,.004,.059,.054,.059)
    const thigh=leg.mesh(hips,'leg'+s,material,s*.073)
    const shin=new Part()
    shin.ball(jeans,0,-.08,0,.054,.108,.056)
    const calf=shin.mesh(thigh,'shin'+s,material,0,-.17)
    const foot=new Part()
    boot(foot,k)
    foot.mesh(calf,'boot'+s,material,0,-.183)
  }
  return root
}

const clamp=x=>max(0,min(1,x))
const strideLength=.90
// Anchor the sole on the road through stance, bend the knee on the swing
// phase and point the toe slightly down as the boot leaves the pavement.
function legs(parts,side,u,run,height){
  const stance=u<.345
  const p=stance?u/.345:(u-.345)/.655
  const rise=stance?0:sin(PI*p)
  const z=(stance?.5-p:p-.5-.22*sin(TAU*p))*strideLength*.345*run
  const pitch=run*(stance?.2*(p-.5):.77*rise*rise+.1-.2*p)
  const sole=.072+.045*abs(sin(pitch))+.024*sin(pitch)
  const h=height-sole-.157*rise*rise*run
  const d=min(.35299,max(.029,Math.hypot(h,z))),a=.17,b=.183
  const thigh=-Math.atan2(z,h)-Math.acos((a*a+d*d-b*b)/(2*a*d))
  const knee=Math.acos((d*d-a*a-b*b)/(2*a*b))
  parts['leg'+side].rotation.x=thigh
  parts['shin'+side].rotation.x=knee
  parts['boot'+side].rotation.set(pitch-thigh-knee,.09*side,0)
}

export function createEnfants(){
  const templates=new Map()
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.72})
  function kid(index=0){
    const k=((index%wardrobe.length)+wardrobe.length)%wardrobe.length
    if(!templates.has(k))templates.set(k,template(k,material))
    const root=templates.get(k).clone()
    const parts={}
    root.traverse(o=>{if(o.name)parts[o.name]=o})
    const hand=new T.Object3D(),side=k%2?-1:1
    hand.name='friandise'
    const tilt=new T.Quaternion().setFromAxisAngle(vec(0,0,1),-.28*side)
    hand.position.set(.069*side,-.228,.201)
    parts['arm'+side].add(hand)
    const {hips,coat,head}=parts
    const build=[1,.94,1.08,1.01,.96,1.07][k]
    coat.scale.set(build,1,build)
    head.scale.set(1/build,1,1/build)
    let phase=index*2.381,clock=0
    function update(dt,{time,surprise=0,run=0}={}){
      clock=time??clock+dt
      phase=(phase+dt*16.8*clamp(run))%TAU
      const t=clock+index*2.39
      const pace=clamp(run),idle=1-pace,start=clamp(surprise)
      const wave=sin(phase),breath=sin(t*3.2)
      const lean=.032*wave*pace+.01*idle*sin(t*2.1)
      const bob=(.5-.5*cos(phase*2-2.16))**2
      const height=.417+.003*breath*idle+(.061*bob-.032)*pace
      hips.position.y=height
      hips.rotation.z=lean
      coat.rotation.x=.021*breath-.14*start+.19*pace
      coat.rotation.y=.048*sin(t*1.9)*idle+.133*sin(phase+.42)*pace
      for(const s of sides){
        const u=((phase/TAU+(s<0?.5:0))%1+1)%1
        legs(parts,s,u,pace,height+s*.073*sin(lean))
        const arm=parts['arm'+s]
        const holding=s===side
        const reach=holding?-.83-.055*sin(t*2.35):.13+.09*sin(t*2.17)
        arm.rotation.x=idle*(reach-(holding?.4:.9)*start)+pace*(.22+.83*cos(TAU*u+.58))
        arm.rotation.z=s*(idle*(.127+.043*cos(t*2.4)+start*.79)+pace*.27)
        arm.rotation.y=-s*.07
      }
      hand.quaternion.copy(coat.quaternion).multiply(parts['arm'+side].quaternion).invert().multiply(tilt)
      head.rotation.x=-.118-.23*start+.045*sin(t*2.84)-.067*pace
      head.rotation.z=side*(.04*idle*cos(t*2.7)+.09*start)-.029*pace*wave
      head.rotation.y=.123*sin(t*1.86)+.05*side-.06*pace*wave
      head.morphTargetInfluences[0]=max(0,cos(1.9*t+sin(t*.75)*.26))**230
      head.morphTargetInfluences[1]=start
    }
    update(0)
    return {root,hand,update}
  }
  function dispose(){
    for(const root of templates.values())root.traverse(o=>o.geometry?.dispose())
    templates.clear()
    material.dispose()
  }
  return {kid,dispose}
}
