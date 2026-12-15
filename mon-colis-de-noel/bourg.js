import * as T from 'three'
import {random,storefrontMap,paving,posters,sidewalk} from './bourg-details.js'

const {PI:pi,cos,sin,abs,hypot}=Math
const TAU=pi*2,edges=[-1,1]
const navy=0x141d3c, dark=0x301b31, iron=0x16243c, wood=0x603231
const pine=0x095546,red=0xc51e41,gold=0xfeb644,cream=0xffedc4
const white=0xe6f3ff,snow=0xf5fbff,frost=0xacc7e0
const paints=[0xe5886b,0xfcc572,0x7bc2b1,0xc35352,0xa9d2dc,0xf7e5cd,0xe08d74,0x73a89e]
const trims=[0x8c1f37,0x154d55,0x862b3d,0x354c81,0x702d38,0x193e59]
const bulbs=[0xffcf6e,0xff3655,0xfff0a2,0x51e9ef,0xffbb4a,0xfff7cc]
const angle=new T.Euler(),local=new T.Matrix4(),rotation=new T.Matrix4(),frame=new T.Matrix4()
const position=new T.Vector3(),vector=new T.Vector3(),normal=new T.Matrix3(),pigment=new T.Color()

function wedge(){
  const shape=new T.Shape()
  shape.moveTo(-.5,0);shape.lineTo(.5,0);shape.lineTo(0,1);shape.closePath()
  return new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false}).translate(0,0,-.5)
}
// A scalloped crown on each tier of a fir. Offset the snow cap above the
// needles for a soft, layered silhouette without alpha-tested foliage.
function crown(){
  const points=[],idx=[]
  const n=24
  for(const [r,h] of [[.9,.09],[1,.17],[.78,.42],[.44,.7],[.014,1]]){
    const j=points.length/3
    for(let i=0;i<n;i++){
      const a=i*TAU/n
      const factor=1+(.09*cos(8*a)+.035*sin(11*a))*(1-h)
      points.push(cos(a)*r*factor,h+(.12*(1-h)*cos(8*a)),sin(a)*r*factor)
      const p=j+i,q=j+(i+1)%n
      if(j)idx.push(p-n,p,q-n,q-n,p,q)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
const shapes={
  box:new T.BoxGeometry(),ball:new T.SphereGeometry(1,8,6),
  bauble:new T.IcosahedronGeometry(1,0),cylinder:new T.CylinderGeometry(1,1,1,9),
  cone:new T.ConeGeometry(1,1,10),cap:new T.CylinderGeometry(.46,1,1,6),
  wedge:wedge(),tree:crown(),pane:new T.PlaneGeometry()
}

// Each block has a single opaque batch, an emissive one and an atlas of
// glass and lettering. Draw the fine detail only in the two closest blocks.
class Geometry {
  constructor(textured=false){
    this.p=[];this.c=[];this.n=[];this.uv=textured?[]:null
    this.i=[[],[],[]]
  }
  add(geo,col,m,lod,gain,uv){
    const pos=geo.attributes.position,n=geo.attributes.normal
    const base=this.p.length/3
    normal.getNormalMatrix(m)
    pigment.setHex(col).multiplyScalar(gain)
    for(let k=0;k<pos.count;k++){
      vector.fromBufferAttribute(pos,k).applyMatrix4(m)
      this.p.push(vector.x,vector.y,vector.z)
      vector.fromBufferAttribute(n,k).applyNormalMatrix(normal)
      this.n.push(vector.x,vector.y,vector.z)
      this.c.push(pigment.r,pigment.g,pigment.b)
      if(this.uv){
        const [x,y,w,h]=uv
        const src=geo.attributes.uv
        this.uv.push((x+3+src.getX(k)*(w-6))/2048,1-(y+h-3-src.getY(k)*(h-6))/(uv[4]?1200:2048))
      }
    }
    const idx=geo.index?.array,out=this.i[lod]
    for(let k=0;k<(idx?idx.length:pos.count);k++)out.push(base+(idx?idx[k]:k))
  }
  finish(root,material,shadow,levels){
    if(!this.p.length)return
    const g=new T.BufferGeometry()
    for(const [key,data] of [['position',this.p],['color',this.c],['normal',this.n],['uv',this.uv]]){
      if(data)g.setAttribute(key,new T.Float32BufferAttribute(data,key==='uv'?2:3))
    }
    const [far,middle,close]=this.i
    g.setIndex(far.concat(middle,close))
    const b=new T.Mesh(g,material)
    b.castShadow=b.receiveShadow=shadow
    root.add(b)
    if(levels)levels.push([g,far.length,far.length+middle.length,g.index.count])
    return b
  }
}
function painter(seed){
  const rand=random(seed),body=new Geometry(),lit=new Geometry(),panes=new Geometry(true)
  const ads=new Geometry(true),glow={pos:[],color:[],width:[]}
  const matrix=new T.Matrix4()
  let lod=0
  function origin(x=0,z=0,yaw=0){
    frame.makeRotationY(yaw).setPosition(x,0,z)
  }
  origin()
  function place(shape,col,x,y,z,w,h,d,rz=0,rx=0,ry=0,brightness=0,uv=null){
    rotation.makeRotationFromEuler(angle.set(rx,ry,rz,'YXZ')).scale(vector.set(w,h,d))
    local.copy(rotation).setPosition(x,y,z)
    matrix.multiplyMatrices(frame,local)
    const group=uv?(uv[4]?ads:panes):brightness?lit:body
    group.add(shapes[shape],col,matrix,lod,brightness||1,uv)
  }
  const box=(...args)=>place('box',...args)
  const tube=(col,x,y,z,r,h)=>place('cylinder',col,x,y,z,r,h,r)
  const cone=(col,x,y,z,r,h)=>place('cone',col,x,y,z,r,h,r)
  const oval=(col,x,y,z,r,h=r,d=r,rz=0)=>place('ball',col,x,y,z,r,h,d,rz)
  const bead=(col,x,y,z,r,brightness=0)=>place('bauble',col,x,y,z,r,r,r,0,0,0,brightness)
  const line=(col,x1,y1,x2,y2,z,w,d,light=0)=>{
    place('box',col,(x1+x2)/2,(y1+y2)/2,z,hypot(x1-x2,y1-y2),w,d,Math.atan2(y2-y1,x2-x1),0,0,light)
  }
  const halo=(col,x,y,z,width,brightness=.5)=>{
    position.set(x,y,z).applyMatrix4(frame)
    pigment.setHex(col).multiplyScalar(brightness)
    glow.pos.push(position.x,position.y,position.z)
    glow.color.push(pigment.r,pigment.g,pigment.b)
    glow.width.push(width)
  }
  const glass=(id,x,y,z,w,h,brightness=1,ry=0)=>{
    const tile=id<16?[id%4*512,Math.floor(id/4)*192,512,192]:[(id%4)*512,768+Math.floor((id-16)/4)*512,512,512]
    place('pane',0xffffff,x,y,z,w,h,1,0,0,ry,brightness,tile)
  }
  function finish(root,mats,levels){
    body.finish(root,mats.body,true,levels)
    lit.finish(root,mats.lit,false,levels)
    panes.finish(root,mats.panes,false,levels)
    ads.finish(root,mats.ads,false,levels)
    if(glow.pos.length){
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(glow.pos,3))
      geo.setAttribute('tint',new T.Float32BufferAttribute(glow.color,3))
      geo.setAttribute('width',new T.Float32BufferAttribute(glow.width,1))
      const points=new T.Points(geo,mats.halo)
      points.onBeforeRender=renderer=>{
        mats.halo.uniforms.uSize.value=renderer.getRenderTarget()?.height||renderer.domElement.height
      }
      root.add(points)
    }
  }
  return {place,box,line,tube,cone,bead,oval,glass,halo,rand,origin,detail:v=>lod=v,finish}
}
function lightsMaterial(){
  return new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    uniforms:{uSize:{value:700},uTime:{value:0}},
    vertexShader:`
      attribute float width;
      attribute vec3 tint;
      varying vec3 vTint;
      uniform float uSize,uTime;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        float z=max(.01,-mv.z);
        gl_PointSize=clamp(width*uSize*projectionMatrix[1][1]*.5/z,1.,210.);
        float twinkle=.9+.1*sin(uTime*2.35+position.y*1.7+position.z*5.);
        vTint=tint*twinkle*(1.-smoothstep(24.,101.,z));
      }`,
    fragmentShader:`
      varying vec3 vTint;
      void main(){
        vec2 st=(gl_PointCoord-.5)*2.;
        float d=dot(st,st);
        float mask=exp(-6.*d)*.65+exp(-42.*d)*.35;
        gl_FragColor=vec4(vTint,mask);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
}
function bow(p,x,y,z,s){
  p.oval(red,x-.105*s,y+.025*s,z,.13*s,.078*s,.066*s,-.35)
  p.oval(red,x+.105*s,y+.025*s,z,.13*s,.078*s,.066*s,.35)
  for(const a of edges)p.box(red,x+.074*a*s,y-.116*s,z,.082*s,.23*s,.045*s,.39*a)
  p.bead(gold,x,y,z+.055*s,.062*s)
}
function wreath(p,x,y,z,r){
  for(let j=0;j<16;j++){
    const a=TAU*j/16
    p.bead(j%2?pine:0x22704e,x+r*sin(a),y+r*cos(a),z,.34*r)
    if(!(j%3))p.bead(j%2?gold:red,x+r*sin(a),y+r*cos(a),z+r*.29,.16*r,.95)
  }
  bow(p,x,y+r*.92,z+r*.33,r*2.3)
}
function windowUnit(p,x,y,w,k,trim){
  const {box,glass,detail,rand}=p
  const h=1.48
  box(dark,x,y,.09,w+.17,h+.17,.16)
  glass(20+k,x,y,.185,w,h,k===3?.77:1.75)
  detail(1)
  box(cream,x,y-.82,.13,w+.28,.115,.38)
  box(white,x,y-.747,.15,w+.31,.064,.39)
  box(wood,x,y,.21,.062,h,.065)
  box(wood,x,y+.11,.214,w,.046,.071)
  for(const a of edges){
    const u=x+a*(w*.72+.1)
    box(trim,u,y,.12,w*.39,h+.1,.179)
    box(frost,u,y+.81,.12,w*.4,.043,.19)
    detail(2)
    for(const b of [-1,0,1])box(dark,u,y+b*.51,.223,w*.38,.045,.02)
    detail(1)
  }
  if(rand()<.43){
    box(wood,x,y-.65,.32,w+.12,.18,.28)
    detail(2)
    for(let j=0;j<7;j++){
      const xx=x+w*(j-3)/6
      p.bead(pine,xx,y-.54,.32,.151)
      p.bead(j%2?red:gold,xx,y-.54,.46,.065)
    }
  }
  detail(0)
}

function townHouse(p,n,z,side,id){
  const {box,place,detail,rand,glass,line,halo,bead,oval}=p
  const tint=paints[(n+id)%paints.length],trim=trims[(n+id)%trims.length]
  const floors=(n+id)%3===1?2:1,top=3.82+2.55*floors,w=7.65
  const depth=6.9,peak=3.15+rand()*1.75
  p.origin(side*(9.27+rand()*1.33),z,-side*pi/2)
  box(tint,0,top*.5,-depth*.5,w,top,depth)
  box(trim,0,1.73,.048,w+.05,3.54,.18)
  place('wedge',tint,0,top,-depth*.5,w,peak,depth)
  for(const a of edges){
    const end=top-.23
    line(dark,0,top+peak,a*4.05,end,-3.15,.33,8.2)
    line(snow,0,top+peak+.21,a*4.09,end+.21,-3.15,.225,8.36)
    line(trim,0,top+peak-.02,a*4.03,end,.99,.275,.16)
    box(dark,a*3.59,top*.5,.135,.23,top,.26)
    box(wood,a*3.3,1.78,.17,.48,3.55,.29)
    for(const y of [.42,3.24])box(gold,a*3.3,y,.18,.58,.13,.32)
    box(navy,a*1.89,1.46,.17,2.38,2.63,.18)
    glass(16+(id+(a===1?1:0))%4,a*1.89,1.42,.275,2.15,2.18,1.45)
    halo(0xff8034,a*1.89,1.47,.36,4,.21)
  }
  box(wood,.12,3.55,.19,7.88,.21,.5)
  for(let f=0;f<=floors;f++)box(dark,0,3.75+2.55*f,.146,w,.188,.29)
  box(wood,0,1.45,.21,1.37,2.82,.31)
  glass(21,0,1.74,.374,1.032,1.72,1.24)
  box(wood,0,3.22,.37,4.21,.86,.27)
  glass(id,0,3.22,.519,4.1,.78,1.55)
  for(let f=0;f<floors;f++){
    for(let i=-1;i<=1;i++)windowUnit(p,i*2.39,5.04+2.55*f,1.06,rand()<.13?3:(f+n+(i+1))%3,trim)
    detail(1)
    for(const a of edges){
      box(dark,a*1.19,5.04+2.55*f,.14,.12,2.51,.22)
      line(dark,a*3.59,4.41+f*2.55,a*2.96,3.76+f*2.55,.163,.125,.23)
    }
    detail(0)
  }
  box(wood,0,top+1.6,.02,.15,3.07,.23)
  for(const a of edges){
    line(wood,a*2.82,top,a*.18,top+peak*.59,.05,.164,.25)
    line(wood,a*1.94,top,a*1.94,top+peak*.48,.046,.136,.23)
    if(floors===2)box(trim,a*2.75,top-.62,-3.6,.19,1.13,7.1)
  }
  windowUnit(p,0,top+1.269,.92,n%3,trim)
  box(0x833e34,1.61,top+peak-.6,-2.36,.63,2.98,.61)
  box(wood,1.61,top+peak+.83,-2.36,.76,.14,.73)
  box(snow,1.61,top+peak+.95,-2.36,.82,.16,.79)
  detail(1)
  for(const a of edges){
    const cx=a*1.89
    box(trim,cx,1.46,.3,.091,2.21,.104)
    box(trim,cx,2.08,.305,2.22,.073,.105)
    box(cream,cx,.27,.25,2.34,.09,.38)
    box(snow,cx,.33,.31,2.37,.074,.29)
    for(let i=0;i<8;i++){
      const x=cx+(i-3.5)*.303
      const color=i%2?cream:trim
      box(color,x,2.63,.734,.31,.069,1.09,0,.37)
      box(color,x,2.37,1.23,.31,.17,.067)
    }
    for(let i=0;i<8;i++){
      const x=a*(i+.33)*.476,y=top+peak-.28-(peak+.23)*abs(x)/4.05
      bead(0xffde81,x,y,1.03,.074,3.48)
      if(i%2===0)halo(0xffcd6b,x,y,1.054,.94,.46)
    }
    line(dark,a*3.25,4.08,a*3.25,3.39,.18,.18,.43)
    detail(2)
    for(let i=0;i<17;i++){
      const x=a*(i+.33)*.228,y=top+peak+.28-(peak+.23)*abs(x)/4.05
      place('cone',0xc2e9fe,x,y-.21,1.054,.045,.13+rand()*.45,.042,pi)
    }
    detail(1)
  }
  // The blade signs face an approaching player even in a narrow portrait view.
  box(iron,3.22*side,3.81,1.18,.109,.13,2.2)
  for(const dz of [.89,2.03])box(iron,3.22*side,3.58,dz,.085,.44,.071)
  box(wood,3.22*side,3.19,1.46,.16,.81,1.88)
  box(snow,3.22*side,3.636,1.46,.21,.12,1.91)
  glass(id,3.34*side,3.19,1.46,1.83,.77,1.74,side*pi/2)
  detail(2)
  box(cream,0,1.5,.394,.071,2.31,.048)
  box(cream,0,1.79,.396,1.02,.079,.049)
  oval(gold,.47,.88,.419,.068)
  wreath(p,0,1.81,.498,.343)
  box(snow,.12,3.68,.37,7.73,.075,.36)
  for(let i=0;i<24;i++){
    const x=(i-11.5)*.304,y=3.72+.072*cos(x*2.62)
    bead(pine,x,y,.485,.195)
    bead(i%3===0?red:0xffe185,x,y,.71,.054,i%3?3:1.15)
  }
  detail(0)
}

function lamp(p,x,z){
  const {box,place,tube,line,detail,halo,bead,oval}=p
  tube(iron,x,2.1,z,.078,4.2)
  tube(iron,x,.42,z,.176,.64)
  place('cap',iron,x,.84,z,.178,.24,.178)
  for(const [y,r] of [[.23,.222],[.73,.19],[1,.126],[2.99,.097],[3.57,.112],[3.72,.23]]){
    tube(iron,x,y,z,r,.082)
    tube(gold,x,y+.05,z,r,.029)
  }
  box(iron,x,3.8,z,.434,.086,.434)
  place('box',0xffd385,x,4.124,z,.369,.598,.369,0,0,0,3.18)
  halo(0xff9b37,x,4.151,z+.206,4.45,.64)
  halo(0xffeb9a,x,4.151,z+.206,1.81,.9)
  box(iron,x,4.463,z,.617,.089,.617)
  place('cap',iron,x,4.598,z,.417,.25,.417)
  place('cap',snow,x,4.67,z,.435,.229,.435)
  bead(gold,x,4.865,z,.095)
  detail(1)
  for(const a of edges){
    for(const b of edges)box(iron,x+a*.203,4.12,z+b*.203,.047,.618,.047)
    line(iron,x,3.18,x+a*.23,3.751,z,.057,.061)
  }
  box(iron,x,4.127,z,.44,.038,.44)
  for(let i=0;i<13;i++){
    const a=TAU*i/7
    bead(pine,x+.107*sin(a),1.68+.086*i,z+.107*cos(a),.128)
    if(i%2)bead(i%3?red:gold,x+.196*sin(a),1.68+.086*i,z+.196*cos(a),.06,1.4)
  }
  bow(p,x,2.71,z+.124,1.53)
  detail(2)
  oval(snow,x,4.846,z,.089,.077,.089)
  for(const a of edges){
    tube(gold,x+a*.204,4.127,z+.203,.023,.55)
  }
  detail(0)
}

function fir(p,x,z,h,party=true){
  const {place,detail,bead,halo,tube,rand}=p
  tube(wood,x,.37,z,h*.046,.65)
  const r=h*.235
  for(let i=0;i<4;i++){
    const taper=1-i*.196
    const radius=r*taper, height=h*(i===3?.324:.396),y=.26+i*h*.208
    place('tree',i%2?pine:0x07433d,x,y,z,radius,height,radius,0,0,i)
    place('tree',snow,x,y+.055*h,z,radius*.95,height*.963,radius*.95,0,0,i)
    if(!party)continue
    detail(1)
    for(let j=0;j<13;j++){
      const a=j*TAU/13+i,xx=x+sin(a)*radius*.97,zz=z+cos(a)*radius*.97
      const yy=y+h*.079+.062*h*sin(a*2)
      const tint=bulbs[(i+j)%bulbs.length]
      bead(tint,xx,yy,zz,.059,3)
      if(j%2===1)halo(tint,xx,yy,zz,.74,.85)
    }
    detail(2)
    for(let j=0;j<9;j++){
      const a=j*TAU/9+i,xx=x+sin(a)*radius*.865,zz=z+cos(a)*radius*.865
      const yy=y+h*(.12+rand()*.051)
      bead(j%2?red:gold,xx,yy,zz,.109)
      bead(cream,xx-.012,yy+.033,zz+.078,.028,2)
    }
    detail(0)
  }
  if(party){
    star(p,x,h+.334,z,.33,0xffcf44)
    halo(0xffac2d,x,h+.334,z+.03,1.74,1.2)
  }
}
function star(p,x,y,z,r,col){
  for(let j=0;j<5;j++){
    const a=j*TAU/5
    p.place('wedge',col,x+sin(a)*r*.16,y+cos(a)*r*.16,z,r*.76,r*.85,r*.154,-a,0,0,2.8)
  }
}
function snowman(p,x,z){
  const {oval,tube,box,bead,place,line}=p
  p.detail(1)
  oval(snow,x,.674,z,.539,.567,.502)
  oval(snow,x,1.25,z,.43,.48,.425)
  oval(snow,x,1.853,z,.388,.369,.367)
  tube(navy,x,2.278,z,.278,.437)
  tube(navy,x,2.086,z,.455,.072)
  tube(red,x,2.17,z,.29,.098)
  tube(white,x,2.516,z,.291,.071)
  tube(red,x,1.54,z,.422,.131)
  box(red,x-.148,1.321,z+.412,.153,.477,.069,-.183)
  for(const s of edges){
    bead(navy,x+s*.158,1.922,z+.34,.04)
    line(wood,x+s*.23,1.21,x+s*.695,1.45,z,.064,.046)
    line(wood,x+s*.57,1.396,x+s*.58,1.53,z,.041,.046)
    bead(red,x+s*.22,1.82,z+.296,.048)
  }
  for(let j=0;j<3;j++)bead(navy,x,1.29-.244*j,z+.433,.047)
  for(let j=-2;j<3;j++)bead(navy,x+j*.048,1.716+.011*j*j,z+.342,.019)
  place('cone',0xff7623,x,1.831,z+.463,.074,.309,.074,0,pi/2)
  p.detail(0)
}
function gift(p,x,z,side,c){
  const {box}=p
  p.detail(1)
  const y=.18+side*.48
  box(c,x,y,z,side,side*.92,side)
  box(c,x,y+.41*side,z,side*1.11,side*.214,side*1.11)
  box(gold,x,y,z,side*1.13,side*1.08,side*.155)
  box(gold,x,y,z,side*.175,side*1.082,side*1.13)
  bow(p,x,y+.553*side,z,side)
  p.detail(0)
}
function market(p,side,z,k){
  // A low timber stand leaves the Alpine skyline visible above its awning.
  const {box,place,detail,glass,line,halo,bead,oval}=p
  p.origin(side*9.39,z,-side*pi/2)
  const color=k%2?0xa52931:0x216254
  box(wood,0,.8,-1,6.51,1.42,2.7)
  box(dark,0,1.83,-2.36,6.4,3.53,.14)
  box(wood,0,1.488,.23,6.81,.116,.61)
  glass(16+(k%4),0,2.21,-2.21,6.41,2.01,1.51)
  for(const a of edges){
    box(wood,a*3.13,1.57,.24,.223,3.2,.219)
    box(wood,a*3.13,1.56,-1,.18,2.89,2.37)
    line(wood,a*3.13,2.27,a*2.35,3.29,.24,.14,.181)
    line(color,0,4.54,a*3.73,3.03,-.87,.195,3.83)
    line(white,0,4.65,a*3.75,3.14,-.87,.188,3.87)
    halo(0xff952d,a*1.52,2.57,.31,3.8,.33)
  }
  place('wedge',wood,0,3.03,-.96,7.44,1.52,3.13)
  glass(12+(k%4),0,3.572,.643,3.47,.84,1.9)
  detail(1)
  for(let j=-11;j<=11;j++){
    const u=j*.274
    box(j%2?0x9a5944:0x7d4636,u,.795,.38,.258,1.18,.082)
    if(j%2===0)box(cream,u,1.3,.466,.25,.141,.174)
    oval(j%3===0?red:0xff9c42,u,1.672,.025,.141,.153,.129)
    bead(0xffdb94,u,2.923+.16*cos(u*1.66),.653,.073,3.33)
  }
  for(const a of edges)wreath(p,a*2.21,1,.536,.42)
  detail(0)
}
function belfry(p,x,z){
  const {box,glass,place,cone,bead}=p
  p.origin(x,z)
  box(0xe1b57c,0,5.75,0,5.89,11.51,5.9)
  for(const s of edges){
    box(wood,s*2.54,5.77,2.961,.29,11.59,.18)
    glass(21,s*1.137,9.276,2.964,1.09,2.56,1.74)
    box(cream,0,11.01,0,6.41,.4,6.27)
  }
  place('cap',0x385278,0,12.493,0,4.659,2.483,4.659)
  place('cap',snow,0,12.706,0,4.64,2.332,4.64)
  box(wood,0,14.741,0,3.581,2.052,3.581)
  glass(22,0,14.79,1.827,1.84,1.73,1.76)
  cone(navy,0,19.031,0,2.567,7.662)
  cone(snow,0,19.337,0,2.541,7.431)
  bead(gold,0,23.092,0,.408,2)
  box(gold,0,23.747,0,.117,1.456,.117)
  box(gold,0,23.86,0,1.042,.118,.121)
}
function advertising(p,x,z,side,n){
  p.origin(side*x,z,-side*.26)
  const {box,place,halo,detail,bead}=p
  for(const d of edges){
    box(iron,d*.957,.53,0,.159,1.016,.156)
    box(iron,d*.957,.235,0,.38,.175,.42)
  }
  box(iron,0,1.908,0,2.966,2.667,.254)
  box(gold,0,1.908,.132,2.853,2.55,.036)
  place('pane',0xffffff,0,1.913,.156,2.763,2.447,1,0,0,0,1.135,[n%3*680,Math.floor(n/3)*600,680,600,true])
  box(white,0,3.257,.019,3.055,.129,.312)
  detail(1)
  for(let i=0;i<11;i++){
    const u=(i-5)*.255
    bead(pine,u,3.289,.149,.174)
    bead(i%2?red:gold,u,3.27,.303,.066,i%2?1:2.44)
  }
  bow(p,0,3.292,.388,1.3)
  halo(0xffd26e,0,3.31,.2,2,.29)
  p.origin();detail(0)
}
function block(index,materials){
  const root=new T.Group(),levels=[]
  const p=painter(1992+index*73)
  const {box,oval,rand,origin}=p
  box(0xbdd2eb,0,-.268,-12,134,.48,24.01)
  for(const side of edges){
    const shift=side>0?0:1
    origin()
    box(frost,side*12.98,.026,-12,14,.26,24)
    box(snow,side*12.98,.14,-12,13.97,.087,24)
    for(let i=0;i<3;i++){
      const n=index*3+i,z=-4-i*8
      const type=(n*5+shift*7+Math.floor(n/3))%12
      if((n+shift*4)%7===3)market(p,side,z,n)
      else townHouse(p,n,z,side,type)
      origin()
      const x=side*(7.09+rand()*.39)
      if((n+shift)%3===1){
        advertising(p,7.63,z,side,(index*2+i)%6)
      }else if((n+shift)%2===0){
        fir(p,x,z+1.11,3.048+rand()*2.13)
        gift(p,x-side*.339,z+2.139,.47,red)
        gift(p,x+side*.16,z+2.039,.582,0x126685)
      }else if((n+shift)%3===0){
        snowman(p,x,z)
        gift(p,x-side*.616,z+.64,.414,0xed3c3b)
      }else{
        const a=7.21*side
        box(wood,a,.613,z,1.43,.872,.941)
        for(let k=-2;k<3;k++)box(0x9b6244,a+k*.263,.607,z+.485,.231,.803,.055)
        box(dark,a,.387,z+.511,1.46,.06,.044)
        box(dark,a,.889,z+.511,1.46,.06,.044)
        bow(p,a,.736,z+.559,1.8)
        box(frost,a,1.046,z,1.54,.169,1.024)
        for(let j=-1;j<2;j++){
          oval(pine,a+j*.459,1.348,z,.506,.414,.43)
          oval(snow,a+j*.462,1.574,z,.451,.246,.43)
        }
      }
      // A second row closes the side streets when looking down from above.
      const bh=7+rand()*7.8
      box(paints[(n+shift*4)%8],side*21.6,bh/2,z,8,bh,7.48)
      for(const a of edges)box(white,side*21.6,bh+.84,z+2.09*a,8.34,.283,5.34,0,.652*a)
      if((n+shift*3)%9===3)belfry(p,side*14,z)
    }
    origin()
    for(const z of [-6,-18])lamp(p,side*6.395,z)
    for(let j=0;j<12;j++){
      const z=-1-2*j
      box(0x819ebd,side*5.973,.042,z,.219,.198,1.953)
      oval(white,side*6.221,.105,z,.369+rand()*.128,.185+rand()*.184,1.26)
    }
    for(let j=0;j<8;j++){
      const x=side*(25+rand()*12),z=rand()*-24
      const h=7+rand()*11
      p.cone(0x225062,x,h*.41,z,h*.232,h*.91)
      p.cone(frost,x,h*.56,z,h*.186,h*.82)
    }
  }
  p.finish(root,materials,levels)
  return {root,levels}
}

function arch(n,materials){
  const root=new T.Group(),p=painter(109+18*n)
  const {line,bead,rand,halo}=p
  // Real catenaries, with each light sitting just under its cable.
  for(const [h,sag] of [[.23,1.159],[.94,1.76]]){
    const y=x=>h+4.05*sag*(Math.cosh(x/13)-1)
    for(let i=-19;i<19;i++){
      const x=.5*i,b=x+.25
      line(iron,x,y(x),x+.5,y(x+.5),-.08,.037,.039)
      const tone=n%2&&i%3===0?0xff5944:0xffe896
      bead(tone,b,y(b)-.086,0,.074,3.54)
      halo(tone,b,y(b)-.086,.1,1.07,.72)
      if(h>.5||abs(x)<1.02||abs(x)>8.67)continue
      const length=.13+rand()*.46
      line(0xffbf57,b,y(b),b,y(b)-length,-.08,.015,.022,2)
      bead(cream,b,y(b)-length,-.07,.049,4.27)
      if(i%8===0)star(p,x,y(x)-.54,0,.33,0xffd442)
    }
  }
  if(n%2){
    star(p,0,-.37,.19,.834,0xffda49)
    halo(0xffb63e,0,-.35,.248,4.11,.88)
  }else{
    for(let i=0;i<6;i++){
      const a=i/6*TAU
      line(0xedfeff,0,-.47,.86*sin(a),-.47+.86*cos(a),.25,.063,.042,3.3)
      for(const d of edges){
        line(0x99deff,.48*sin(a),-.47+.48*cos(a),.751*sin(a+d*.303),-.47+.751*cos(a+d*.303),.25,.056,.042,2.1)
      }
    }
    halo(0x5daaff,0,-.47,.28,3.57,.82)
  }
  p.finish(root,materials)
  root.traverse(o=>{if(o.isMesh)o.castShadow=false})
  return root
}

// The distant ridge uses its own aerial perspective. Fog on the street
// would otherwise turn the skyline into a solid band of the same colour.
function mountains(){
  const root=new T.Group(),rand=random(8440)
  const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})
  for(let k=0;k<2;k++){
    const p=[],tints=[],idx=[]
    const n=176
    for(let i=0;i<=n;i++){
      const t=(i-n/2)/n,a=t*pi*1.22
      const radius=k?96:138
      const jagged=2.2*sin(12*a)+3.6*cos(a*17)+2*sin(27*a)+1.4*rand()
      const h=k?10+8*abs(sin(a))+jagged:21+17*abs(sin(1.72*a))+jagged*1.66
      const base=p.length/3,lean=rand()*4-2
      const colors=k?[0x486294,0x405987,0x486594,0x6683af]:[0x4a6395,0x5c75a0,0x7897bd,0xb7d4ed]
      for(let j=0;j<4;j++){
        const theta=a+(.9-j*.3)*.035*lean,far=radius-9+j*3+rand()*1.7
        const y=j===3?h:j===2?h*(.76+rand()*.18):j===1?h*.4:-9
        p.push(sin(theta)*far,y,-cos(theta)*far)
        pigment.setHex(colors[j]).multiplyScalar(j>1?.76+.34*rand():1)
        tints.push(pigment.r,pigment.g,pigment.b)
        if(j&&i)idx.push(base+j-5,base+j-4,base+j,base+j-5,base+j,base+j-1)
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(tints,3))
    geo.setIndex(idx)
    root.add(new T.Mesh(geo,material))
  }
  return root
}
export function createBourg(scene){
  const root=new T.Group()
  root.name='Rue du marché de Noël'
  scene.add(root)
  const {base,lights}=paving(),atlas=storefrontMap(),ads=posters()
  const [pavement,reflection]=sidewalk()
  const sidewalkMat=new T.MeshStandardMaterial({map:pavement,emissiveMap:reflection,
    emissive:0xffffff,emissiveIntensity:.72,roughness:.7})
  const path=new T.PlaneGeometry(5.6,24).rotateX(-pi/2)
  const roadMat=new T.MeshStandardMaterial({map:base,roughness:.48,metalness:.18,
    emissive:0xffffff,emissiveMap:lights,emissiveIntensity:1.04})
  const materials={
    body:new T.MeshStandardMaterial({vertexColors:true,roughness:.77}),
    lit:new T.MeshBasicMaterial({vertexColors:true}),
    ads:new T.MeshBasicMaterial({map:ads,vertexColors:true}),
    panes:new T.MeshBasicMaterial({map:atlas,vertexColors:true}),
    halo:lightsMaterial()
  }
  const ridge=mountains();root.add(ridge)
  const slabs=new T.PlaneGeometry(12,24).rotateX(-pi/2)
  const blocks=Array.from({length:7},(_,i)=>{
    const segment=block(i,materials)
    const road=new T.Mesh(slabs,roadMat)
    road.receiveShadow=true
    road.position.z=-12
    segment.root.add(road)
    for(const side of edges){
      const curb=new T.Mesh(path,sidewalkMat)
      curb.receiveShadow=true
      curb.position.set(side*8.784,.19,-12)
      curb.scale.x=side
      segment.root.add(curb)
    }
    root.add(segment.root)
    const archway=arch(i,materials)
    segment.root.add(archway)
    return {...segment,archway}
  })
  let lastTime=0
  function update(distance,time=lastTime,dt=0,eyeY=3.4){
    lastTime=time
    ridge.position.z=-distance
    ridge.rotation.y=.025*sin(distance*.023)
    materials.halo.uniforms.uTime.value=time
    const count=blocks.length,len=24
    const baseIndex=Math.floor(distance/len)-2
    for(let j=0;j<count;j++){
      const i=baseIndex+j,{root:group,levels,archway}=blocks[(i%count+count)%count]
      group.position.z=-i*len
      const ahead=i*len-distance
      group.visible=ahead>=-24-Math.max(11,eyeY*1.72)&&ahead<=105
      const lod=ahead>38||ahead<-38?1:ahead>13||ahead<-25?2:3
      for(const [geo,far,middle,close] of levels){
        geo.setDrawRange(0,lod===1?far:lod===2?middle:close)
      }
      const gap=ahead+12
      archway.visible=gap>3&&gap<78
      archway.position.set(0,7.44+Math.max(0,eyeY-3)*1.48+Math.max(0,21-gap)**2*.058+Math.max(0,gap-61)**2*.03,-12)
      archway.rotation.z=.013*sin(time*1.5+i)
    }
  }
  update(0,0)
  return {update,dispose(){
    root.removeFromParent()
    const buffers=new Set(),mats=new Set()
    root.traverse(mesh=>{
      if(mesh.geometry)buffers.add(mesh.geometry)
      if(mesh.material)mats.add(mesh.material)
    })
    for(const obj of [...buffers,...mats,atlas,base,lights,ads,pavement,reflection])obj.dispose()
  }}
}
