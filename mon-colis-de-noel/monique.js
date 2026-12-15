import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {createPensioner} from '../src/pensioners.js'

const {PI,sin,cos,min,max,abs,hypot}=Math
const TAU=2*PI
const at=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const mix=T.MathUtils.lerp
const gold=0xffbf39,high=0xffefa0,shadow=0x9b4917,cream=0xffefce,red=0xc0102a
const evergreen=0x037059,turquoise=0x0d9377,oxblood=0x600f26,ink=0x311728
const up=new T.Vector3(0,1,0)

// The repeating jacquard is drawn stitch by stitch. The same UVs stay on the
// fabric as its silhouette changes, so the motifs enlarge with the coat.
function cardigan(){
  const tile=document.createElement('canvas'),c=tile.getContext('2d')
  const rows=80,cols=200,step=8
  tile.width=cols*step;tile.height=rows*step
  const snow=[
    '   #   #   ',' #  # #  # ','  # ### #  ','#  # # #  #',
    ' #### #### ','  #  #  #  ','##### #####','  #  #  #  ',
    ' #### #### ','#  # # #  #','  # ### #  ',' #  # #  # ','   #   #   '
  ]
  const pine=['   #   ','  ###  ','   #   ','  ###  ',' ##### ','  ###  ',' ##### ','#######','   #   ']
  const white='#fff4d9',green='#006350',yellow='#ffbd45',wine='#930d28'
  function yarn(i,j){
    const v=j%4,u=i%4
    if([8,17,45,63,74].includes(j))return yellow
    if([9,15,20,43,47,61,72].includes(j))return white
    if(j>=49&&j<=59){
      const k=j-49
      if(k===5&&i%10===5)return yellow
      return pine[k-1]?.[i%10-2]==='#'?white:green
    }
    if(j>=22&&j<=41){
      const a=i%20
      if(snow[j-25]?.[a-5]==='#')return white
      if(a>15||a<5){
        const x=min(a,20-a),d=x+abs(j-31)
        if(d===3)return yellow
        if(d<2)return white
      }
      if(a===10&&j===31)return yellow
    }
    if((j>=10&&j<=14)||(j>=65&&j<=70)){
      const d=(j>=65?j-65:j-10)
      return Math.abs(4-i%8)===d?white:(d%2===0&&i%4===0?yellow:wine)
    }
    if(i%10===5&&j%10===1)return '#fc7270'
    return v===u?'#e11d34':'#cd122d'
  }
  c.lineCap='round'
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const col=yarn(i,j),x=i*step,y=j*step
    c.fillStyle=col;c.fillRect(x,y,step,step)
    c.fillStyle='rgba(40,0,20,.2)';c.fillRect(x,y,step,step)
    for(const k of [-1,1]){
      c.strokeStyle=col;c.lineWidth=3.55
      c.beginPath();c.moveTo(x+4+k*2.35,y+.5);c.lineTo(x+4+k*.63,y+6.6);c.stroke()
      c.lineWidth=.85;c.strokeStyle='rgba(255,235,214,.34)';c.stroke()
    }
  }
  const map=new T.CanvasTexture(tile)
  map.wrapS=T.RepeatWrapping
  map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
  return map
}

// Baked vertex colours and contact shading keep the accessories inexpensive.
// Each moving part uses a single vertex/index buffer.
class Trim {
  p=[];n=[];c=[];ids=[]
  stamp(g,tint,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0){
    const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ'))
    m.scale(new T.Vector3(w,h,d));m.setPosition(x,y,z)
    const nm=new T.Matrix3().getNormalMatrix(m)
    const v=new T.Vector3(),rgb=new T.Color(tint)
    const {position,normal}=g.attributes,offset=this.p.length/3
    for(let i=0;i<position.count;i++){
      v.fromBufferAttribute(position,i).applyMatrix4(m)
      this.p.push(v.x,v.y,v.z)
      v.fromBufferAttribute(normal,i).applyNormalMatrix(nm)
      this.n.push(v.x,v.y,v.z)
      const k=.95+.15*v.y
      this.c.push(k*rgb.r,k*rgb.g,k*rgb.b)
    }
    for(let i=0;i<(g.index?.count??position.count);i++)this.ids.push(offset+(g.index?.array[i]??i))
  }
  oval(c,x,y,z,w,h=w,d=w,...r){this.stamp(w<.023?bud:orb,c,x,y,z,w,h,d,...r)}
  box(c,x,y,z,w,h,d,...r){this.stamp(cube,c,x,y,z,w,h,d,...r)}
  fur(x,y,z,w,d,r,steps){
    for(let i=0;i<steps;i++){
      const a=TAU*i/steps
      const cx=x+w*sin(a),cy=y+.002*cos(3*a)+.14*r*sin(i*7),cz=z+d*cos(a)
      this.stamp(puff,i%3?cream:0xfffaeb,cx,cy,cz,
        r*(1.22+.16*cos(i*13)),r*(1.15+.12*sin(7*i)),r,.36*sin(i),a,.29*cos(i*4))
      this.stamp(bud,i%2?0xf9ebd2:0xfff6dc,cx+r*.82*sin(a+.45),cy+.28*r*sin(i*3),cz+r*.82*cos(a+.45),
        .61*r,.66*r,.34*r,.23,a,.38*cos(i*2))
    }
  }
  mesh(parent,mat){
    const geometry=new T.BufferGeometry()
    for(const [key,data] of [['position',this.p],['normal',this.n],['color',this.c]])
      geometry.setAttribute(key,new T.Float32BufferAttribute(data,3))
    geometry.setIndex(this.ids)
    const mesh=new T.Mesh(geometry,mat)
    mesh.castShadow=mesh.receiveShadow=true
    parent.add(mesh)
    return mesh
  }
}
const orb=new T.SphereGeometry(1,14,10),bud=new T.SphereGeometry(1,8,6)
const puff=new T.SphereGeometry(1,10,7)
const cube=new RoundedBoxGeometry(1,1,1,1,.12)
const cylinder=new T.CylinderGeometry(1,1,1,18)
const ring=new T.TorusGeometry(1,.13,7,28)
const tapered=new T.CylinderGeometry(.89,1,1,20)

function holly(b,x,y,z,k=1){
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      const t=(.013+i*.015)*k
      b.oval(i%2?evergreen:turquoise,x+s*t,y+.52*t,z-.16*t,(.033-i*.004)*k,.016*k,.012*k,0,.2*s,.54*s)
    }
  }
  for(const [u,v] of [[-.015,.004],[.015,.004],[0,-.015]]){
    b.oval(oxblood,x+u*k,y+(v-.004)*k,z,.017*k)
    b.oval(0xf01332,x+u*k,y+v*k,z+.004*k,.016*k)
    b.oval(0xffad81,x+(u-.004)*k,y+(v+.005)*k,z+.018*k,.004*k)
  }
}

function tailoring(round,hd){
  const n=hd?152:96,m=hd?96:60
  const geometry=new T.PlaneGeometry(1,1,n,m)
  const {position,uv}=geometry.attributes
  const rows=[
    [.327,.048,.045],[.29,.19,.132],[.239,.26,.17],[.17,.264,.216],
    [.09,.27,.24],[.021,.265,.255],[-.05,.275,.26],[-.116,.3,.265],
    [-.215,.31,.267],[-.288,.314,.273],[-.336,.31,.27],[-.345,.19,.17],[-.348,.012,.014]
  ]
  const path=new T.CatmullRomCurve3(rows.map(row=>new T.Vector3(...row)))
  for(let j=0;j<=m;j++){
    const t=j/m,p=path.getPoint(t)
    for(let i=0;i<=n;i++){
      const k=j*(n+1)+i,a=TAU*(i/n-.5)
      let f=1+.016*cos(8*a+5*t)+.013*sin(14*a)*t
      if(hd){
        // Raised placket, ruching at the waist and folds under the arms.
        const side=sin(a)**4
        const pinch=t-.51-.038*sin(3*a+.3)
        f+=.017*Math.exp(-a*a*56)-.012*Math.exp(-((abs(a)-.127)**2)*630)
        f+=.036*side*Math.exp(-pinch*pinch*46)*sin(72*pinch+2.6*a)
        f+=.009*cos(29*a+sin(11*t))*at(t,.46,.74)
        f+=.018*side*sin(52*t+2*cos(3*a))*Math.exp(-((t-.257)**2)*82)
      }
      const w=round?1.043*sin(PI*t):p.y
      const h=round?1.06*cos(PI*t):p.x
      const d=round?1.047*sin(PI*t):p.z
      position.setXYZ(k,w*f*sin(a),h,d*f*cos(a)+(round?0:.025))
      uv.setXY(k,i/n,1-t)
    }
  }
  geometry.computeVertexNormals()
  return geometry
}

function coat(parent,mat,hd){
  const geo=tailoring(false,hd),ball=tailoring(true,hd)
  geo.morphAttributes.position=[ball.attributes.position]
  geo.morphAttributes.normal=[ball.attributes.normal]
  const m=new T.MeshStandardMaterial({map:cardigan(),roughness:.89})
  if(hd){
    // Relief stays in registration with the V-shaped stitches of the knit.
    const size=64
    const height=new Uint8Array(size*size)
    for(let j=0;j<size;j++)for(let i=0;i<size;i++){
      const u=abs((i+.5)/size-.5),v=1-(j+.5)/size
      const d=u-.318+.233*v
      height[j*size+i]=Math.round(255*Math.exp(-39*d*d)*(.58+.42*sin(PI*v)))
    }
    const bump=new T.DataTexture(height,size,size,T.RedFormat)
    bump.wrapS=bump.wrapT=T.RepeatWrapping
    bump.repeat.set(200,80)
    bump.magFilter=T.LinearFilter;bump.minFilter=T.LinearMipMapLinearFilter
    bump.generateMipmaps=true;bump.needsUpdate=true
    m.bumpMap=bump
  }
  const mesh=new T.Mesh(geo,m);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh)
  const edge=new Trim()
  edge.fur(0,0,.025,.298,.253,.039,42)
  const hem=edge.mesh(parent,mat)
  const fasteners=new Trim()
  for(let i=-1;i<=1;i++){
    const y=i*.099
    fasteners.oval(oxblood,0,y,.001,.031,.031,.013)
    fasteners.oval(shadow,0,y,.015,.025,.025,.014)
    fasteners.oval(gold,0,y,.023,.022,.022,.014)
    fasteners.oval(high,-.006,y+.009,.035,.008,.005,.003)
    if(hd){
      fasteners.stamp(ring,high,0,y,.031,.018,.018,.019)
      fasteners.stamp(ring,shadow,0,y,.036,.009,.009,.011)
      fasteners.box(oxblood,0,y,.039,.009,.002,.003)
    }
    for(const k of [-1,1])fasteners.oval(shadow,k*.004,y,.037,.0026)
  }
  const buttons=fasteners.mesh(parent,mat)
  return g=>{
    mesh.morphTargetInfluences[0]=g
    if(hd)m.bumpScale=.00059+.00125*g
    hem.position.y=mix(-.297,-.941,g)
    hem.scale.set(1+.35*g,1+.55*g,1+.74*g)
    // Fastenings slip into the knit as the coat rolls on the ground.
    const bottom=at(sin(parent.rotation.x),.74,.94)
    buttons.position.set(0,.01,mix(.279,1.055,g)*(hd?1.014:1)-.132*bottom)
    buttons.scale.setScalar(1+g*.94)
  }
}

function collar(parent,mat){
  const c=new Trim()
  for(let i=0;i<4;i++){
    c.oval(i%2?evergreen:0x07503f,0,.018*i,.0,.261-.014*i,.063,.217-.01*i,0,0,.04*Math.cos(i*.84))
  }
  for(let j=0;j<83;j++){
    const a=TAU*j/83
    c.oval(j%2?evergreen:0x087d65,.25*sin(a),-.004+.016*sin(a),.207*cos(a),.019,.05,.019,.16,a,.29)
  }
  c.fur(0,-.065,0,.252,.214,.041,40)
  // Brass sleigh bell and the satin ribbon fastening it to the scarf.
  c.stamp(ring,shadow,0,-.091,.258,.026,.03,.021)
  c.oval(shadow,0,-.136,.264,.054,.056,.055)
  c.oval(gold,0,-.13,.267,.052,.054,.056)
  c.stamp(ring,high,0,-.127,.267,.052,.052,.049,PI/2)
  c.oval(high,-.017,-.103,.308,.011,.008,.006)
  c.oval(ink,0,-.153,.318,.007,.008,.004)
  c.box(shadow,0,-.166,.312,.003,.022,.01)
  for(const s of [-1,1]){
    c.oval(oxblood,s*.047,-.034,.261,.052,.034,.028,0,0,s*.14)
    c.oval(red,s*.054,-.03,.276,.047,.03,.022,0,0,s*.26)
    c.oval(0xef3748,s*.067,-.018,.291,.031,.011,.009,0,0,s*.28)
    c.box(red,s*.041,-.066,.262,.031,.079,.017,0,0,s*.55)
  }
  c.oval(red,0,-.032,.286,.024,.026,.023)
  const scarf=c.mesh(parent,mat)
  const flaps=[]
  for(const s of [-1,1]){
    const b=new Trim()
    const l=s<0?.29:.39
    b.box(evergreen,0,-l/2,0,.111,l,.038)
    for(const q of [-1,1])b.box(turquoise,q*.047,-l/2,0,.006,l,.039)
    for(let i=0;i<3;i++)b.box(i===1?gold:cream,0,-l+.024+.016*i,0,.112,.009,.041)
    for(let i=0;i<8;i++)b.oval(i%2?evergreen:turquoise,.014*(i-3.5),-l-.02+.008*sin(i*3),0,.007,.035,.01,0,0,.08*sin(i))
    const strip=b.mesh(scarf,mat)
    strip.position.set(s*.05,-.01,-.212)
    flaps.push(strip)
  }
  return (g,h,t,v)=>{
    scarf.position.set(0,h-.23*(1+g*.67),.008+.56*g)
    scarf.scale.setScalar(1+g*.65)
    for(let i=0;i<2;i++)flaps[i].rotation.set(.46+v*(.6+.17*cos(8*t+i))+.46*g,0,(i?1:-1)*.23+.14*sin(5*t-i))
  }
}

function gloves(parent,mat,s){
  const arm=new Trim(),fore=new Trim(),glove=new Trim()
  arm.stamp(tapered,red,0,.146,0,.1,.292,.098)
  arm.oval(0xcf132d,0,.015,0,.101,.102,.099)
  arm.oval(0xa5112b,0,.28,0,.09,.092,.09)
  for(let j=0;j<5;j++)arm.stamp(cylinder,j===2?gold:j===1||j===3?oxblood:cream,0,.13+j*.012,0,.098,.012,.097)
  fore.stamp(tapered,red,0,.116,0,.093,.233,.091)
  fore.oval(red,0,.002,0,.094,.094,.093)
  for(let j=0;j<3;j++)fore.oval(0xbe1127,0,.053+j*.026,0,.096-j*.003,.025,.094-j*.003,.09*j)
  fore.stamp(cylinder,gold,0,.17,0,.091,.022,.091)
  fore.fur(0,.205,0,.077,.077,.033,17)
  glove.oval(0x01513e,0,.048,0,.073,.092,.066)
  glove.oval(evergreen,0,.082,0,.076,.084,.063)
  glove.oval(turquoise,-.061*s,.049,.019,.036,.059,.038,0,0,.55*s)
  for(let i=0;i<4;i++)glove.oval(0x0a7d6a,(i-1.5)*.032,.12,0,.025,.04,.045)
  for(let i=0;i<4;i++)glove.box(cream,0,.08,-.064,.066,.007,.005,0,0,i*PI/4)
  glove.oval(gold,0,.08,-.067,.013,.012,.005)
  const upper=arm.mesh(parent,mat),lower=fore.mesh(parent,mat),hand=glove.mesh(parent,mat)
  const shoulder=new T.Vector3(),wrist=new T.Vector3(),elbow=new T.Vector3(),dir=new T.Vector3()
  function bone(obj,start,end,len,r){
    dir.subVectors(end,start)
    obj.position.copy(start);obj.scale.set(r,dir.length()/len,r)
    obj.quaternion.setFromUnitVectors(up,dir.normalize())
  }
  return (h,g,phase,effort,reach,anger,t)=>{
    const swing=effort*s*sin(phase),tuck=at(g,.31,.98)
    const width=1+g*.74
    const base=h-.326*(1+.62*g)
    shoulder.set(s*(.226+.683*g),base-.25*g,.019+.02*g)
    elbow.set(s*(.32+.724*g),base-.264-.236*g+.039*abs(swing),.021+.211*swing+.13*g)
    wrist.set(s*(.325+.706*g),base-.442+.13*effort+.235*swing-.21*g,.139+.28*effort+.116*swing+.246*g)
    elbow.z+=reach*.177
    wrist.z=mix(wrist.z,.382,reach)
    wrist.y=mix(wrist.y,1.065,reach)
    wrist.x=mix(wrist.x,s*.32,reach)
    const rage=anger*(1-reach)*(1-effort*.7)*(1-tuck)
    elbow.x+=s*.19*rage
    wrist.x+=s*.111*rage
    wrist.y+=rage*(.47+.053*sin(t*16+s))
    wrist.z+=rage*.128
    elbow.y+=rage*.118
    wrist.y+=tuck*(.48+.135*sin(t*6+s))
    wrist.z+=tuck*.12
    wrist.x-=s*.072*tuck
    bone(upper,shoulder,elbow,.288,width)
    bone(lower,elbow,wrist,.233,width)
    hand.position.copy(wrist)
    hand.scale.setScalar(width)
    hand.quaternion.copy(lower.quaternion)
    hand.rotateY(s*.33)
  }
}

// Cubic Hermite edges on the head. Project both endpoint tangents onto
// the smooth face before evaluating the midpoint. Each indexed edge is
// split only once so shared vertices stay welded through all five poses.
function sculpt(source){
  const pos=source.attributes.position,norm=source.attributes.normal
  const indices=source.index.array,base=pos.count
  const edge=new Map(),left=[],right=[]
  const triangles=new Uint32Array(indices.length*4)
  function midpoint(a,b){
    const key=min(a,b)*base+max(a,b)
    const known=edge.get(key)
    if(known!==undefined)return known
    const id=base+left.length
    left.push(a);right.push(b)
    edge.set(key,id)
    return id
  }
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2]
    const ab=midpoint(a,b),bc=midpoint(b,c),ca=midpoint(c,a)
    triangles.set([a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca],i*4)
  }
  // The colour, hair fibre, gaze, blink and mouth coordinates are authored
  // on the source mesh. Transfer them across the same edge map as the skin.
  function transfer(attr){
    const src=attr.array,n=attr.itemSize
    const values=new Float32Array((base+left.length)*n)
    values.set(src)
    let offset=base*n
    for(let i=0;i<left.length;i++){
      const a=left[i]*n,b=right[i]*n
      for(let j=0;j<n;j++)values[offset++]=.5*(src[a+j]+src[b+j])
    }
    return new T.BufferAttribute(values,n)
  }
  const geo=new T.BufferGeometry()
  geo.setIndex(new T.BufferAttribute(triangles,1))
  for(const [name,attr] of Object.entries(source.attributes))geo.setAttribute(name,transfer(attr))
  geo.morphTargetsRelative=true
  geo.morphAttributes.position=source.morphAttributes.position.map(transfer)
  const p=new T.Vector3(),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3()
  const out=geo.attributes.position
  for(let i=0;i<left.length;i++){
    const l=left[i],r=right[i],j=i+base
    a.fromBufferAttribute(norm,l);b.fromBufferAttribute(norm,r)
    const d=a.dot(b)
    if(d<=.12)continue
    v.fromBufferAttribute(pos,r).sub(p.fromBufferAttribute(pos,l))
    // Preserve hard folds on the frames and the narrow gaps between teeth.
    const blend=at(d,.12,.65)*.125
    p.fromBufferAttribute(out,j)
    p.addScaledVector(a,-v.dot(a)*blend)
    p.addScaledVector(b,v.dot(b)*blend)
    out.setXYZ(j,p.x,p.y,p.z)
  }
  geo.normalizeNormals()
  return geo
}

// Give this character a local blend shape for the oversized final bite.
// Clone only the jaw stream, leaving the crowd's shared face unmodified.
function hungryFace(head,hd){
  const lod=head.children[0],face=head.getObjectByName('headDetail')
  lod.autoUpdate=false
  const source=face.geometry,g=new T.BufferGeometry()
  for(const name in source.attributes)g.setAttribute(name,source.attributes[name])
  g.setIndex(source.index)
  const pos=g.attributes.position
  const bite=new Float32Array(pos.count*3)
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),dy=y+130
    if(z<75||abs(x)>136||y>-67)continue
    const weight=(1-at(abs(x),57,136))*at(z,75,170)*(1-at(y,-110,-67))
    bite[i*3]=x*.54*weight*(1-at(abs(dy),19,81))
    bite[i*3+1]=Math.tanh(dy/16)*(dy>0?24:67)*weight
    bite[i*3+2]=6*weight
  }
  g.morphAttributes.position=[...source.morphAttributes.position,new T.BufferAttribute(bite,3)]
  g.morphTargetsRelative=true
  face.geometry=hd?sculpt(g):g;face.updateMorphTargets()
  return {weights:face.morphTargetInfluences,dispose:()=>face.geometry.dispose()}
}

function shoes(parent,model,mat,s){
  const thigh=model.getObjectByName('thigh'+s)
  parent.add(thigh)
  const shin=thigh.getObjectByName('shin'+s),shoe=shin.getObjectByName('shoe'+s)
  const cuff=new Trim()
  cuff.stamp(tapered,oxblood,0,-.243,0,.088,.173,.087)
  cuff.stamp(cylinder,shadow,0,-.203,0,.089,.012,.09)
  cuff.stamp(cylinder,gold,0,-.195,0,.09,.009,.091)
  cuff.fur(0,-.157,0,.074,.074,.022,18)
  cuff.box(gold,s*.09,-.232,.013,.008,.031,.038)
  cuff.mesh(shin,mat)
  const boot=new Trim()
  boot.oval(oxblood,0,-.006,.052,.082,.057,.127)
  boot.oval(0x9b2b36,0,-.022,.114,.081,.037,.074)
  boot.box(ink,0,-.053,.044,.166,.043,.282)
  for(let i=0;i<3;i++)boot.box(gold,0,.043-.007*i,.035*(i+1),.072,.009,.011)
  boot.mesh(shoe,mat)
  return (g,cycle,v,speed,rate,bob)=>{
    const tuck=at(g,.32,.71)
    const u=((cycle/TAU+(s<0?.5:0))%1+1)%1,contact=.365
    const planted=u<contact
    const t=planted?u/contact:(u-contact)/(1-contact),lift=planted?0:sin(PI*t)
    const travel=min(.63,speed*TAU*contact/rate)
    const z=travel*(planted?.5-t:t-.5-.21*sin(TAU*t))
    const pitch=v*(planted?-.14+.39*t:.25-.39*t+.58*lift*sin(TAU*t))
    const h=.76+bob-.078-.12*abs(sin(pitch))-.207*v*lift*lift
    const d=min(.7079,max(.076,hypot(z,h)))
    const upper=-Math.atan2(z,h)-Math.acos((.364**2+d*d-.344**2)/(.728*d))
    const knee=Math.acos((d*d-.364**2-.344**2)/(.728*.344))
    const scale=max(.15,1-g)
    thigh.position.set(s*(.119+.18*g),(.76+bob)*scale+.1*tuck,.028-.13*tuck)
    thigh.rotation.set(upper-.38*tuck,0,s*.14*tuck)
    shin.rotation.x=knee+tuck
    shoe.rotation.x=pitch-upper-knee
    thigh.scale.set(1+.12*g,scale,1+.12*g)
    thigh.visible=tuck<.923
  }
}

// Fine woven ribs in the cuffs and velvet ribbons, sampled in local space
// and attenuated below the pixel footprint. Warm metal stays polished.
function textile(shader){
  const varying='varying vec3 vStitch;\n'
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n vStitch=position;')
  shader.fragmentShader=varying+shader.fragmentShader
    .replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 warp=vStitch*810.;
      float fine=1.-smoothstep(.72,3.8,length(fwidth(warp)));
      float fleck=sin(warp.x*1.52+sin(warp.z*1.4))*cos(warp.y*1.67+warp.z);
      float ribs=sin(warp.y*.32+sin(warp.x*.42)+warp.z*.11);
      float metal=smoothstep(.57,.86,diffuseColor.r)*smoothstep(.17,.48,diffuseColor.g-diffuseColor.b);
      float cloth=(1.-metal)*fine;
      diffuseColor.rgb*=1.+(.108*fleck+.061*ribs)*cloth;
    `)
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.24,metal);
    `)
    .replace('#include <opaque_fragment>',`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight+=sqrt(max(diffuseColor.rgb,vec3(0.)))*edge*.14*(1.-metal);
      #include <opaque_fragment>
    `)
}

export function createMonique(hd=true){
  const root=new T.Group()
  root.name='Monique de Noël'
  const original=createPensioner('walker',1).root
  const head=original.getObjectByName('head')
  const mouth=hungryFace(head,hd)
  const trim=new T.MeshStandardMaterial({vertexColors:true,roughness:.65})
  if(hd)trim.onBeforeCompile=textile
  const body=new T.Group()
  root.add(body,head)
  const dress=coat(body,trim,hd),scarf=collar(root,trim)
  const arms=[],legs=[]
  const hair=new Trim()
  // Swept back locks meet below the chignon. A velvet bow covers the pin.
  hair.oval(0xbab5b4,0,.071,-.152,.16,.17,.07)
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const u=i/5
      hair.oval(i%2?0xd4c9c4:0xd9d3d1,s*(.04+u*.068),.035+.034*i,-.192,.083,.086,.038,-.18,.21*s,-.69*s)
      hair.oval(0xf9f3ec,s*(.054+u*.059),.04+.034*i,-.226,.009,.071,.005,-.05,.19*s,-.68*s)
    }
    hair.oval(oxblood,s*.09,.207,-.209,.09,.062,.047,0,s*.14,s*.29)
    hair.oval(red,s*.086,.214,-.226,.088,.054,.041,0,s*.15,s*.35)
    hair.oval(0xf72d41,s*.092,.233,-.256,.057,.015,.013,0,s*.3,s*.39)
    hair.box(red,s*.061,.142,-.234,.065,.158,.024,-.19,0,s*.58)
    hair.box(gold,s*.09,.103,-.261,.066,.012,.008,-.25,0,s*.58)
  }
  hair.oval(shadow,0,.205,-.236,.047,.045,.04)
  hair.oval(gold,0,.208,-.245,.04,.039,.037)
  hair.oval(high,.011,.223,-.278,.011,.01,.006)
  holly(hair,.131,.218,.173,1.3)
  hair.stamp(ring,gold,.132,.224,.147,.072,.054,.083,.15,.41,.13)
  hair.oval(0x8c1039,.136,.208,.186,.018)
  if(hd){
    for(const s of [-1,1]){
      // Small holly-red cabochons sit just proud of the brass hinges.
      hair.stamp(ring,high,.149*s,-.004,.203,.007,.007,.008,0,.4*s)
      hair.oval(0xc1102a,.15*s,-.004,.206,.0052,.0052,.004)
      hair.oval(cream,.15*s,-.002,.21,.0018)
      for(let j=0;j<7;j++){
        const a=TAU*j/7
        hair.oval(gold,s*(.184+.009*sin(a)),-.079,.032+.012*cos(a),.004,.004,.004)
      }
      hair.stamp(ring,gold,s*.184,-.114,.033,.007,.007,.008,PI/2)
      hair.oval(0xb2132c,s*.184,-.122,.034,.007,.01,.007)
      hair.oval(0xffaf79,s*.183,-.119,.04,.003,.003,.002)
    }
  }
  const pin=hair.mesh(head,trim)
  pin.scale.setScalar(1000)
  for(const s of [-1,1]){
    arms.push(gloves(root,trim,s))
    legs.push(shoes(root,original,trim,s))
  }
  // Distances are local to Monique. The outer world scale is controlled by
  // the game and never feeds back into the leg solver or facial expressions.
  let phase=0,clock=0
  function update(dt,{time,growth=0,speed=0,roll=0,talk=0,anger=0,reach=0,eat=0}={}){
    clock=time??clock+dt
    const t=clock,g=max(0,min(1,growth)),run=abs(speed),v=at(run,0,1.68),tuck=at(g,.28,.81)
    const rate=6+min(12,run*2.7)
    phase+=dt*v*rate
    const gait=v*(1-tuck)
    const bob=gait*(.043*sin(phase*2-.45)-.035)+(1-v)*.006*sin(t*3.1)
    const settle=.666*(1-g)*at(g,.32,.71)
    body.position.set(0,1.013+.069*g+bob-settle,0)
    body.rotation.set(roll+.032*gait,.073*gait*sin(phase),.041*gait*cos(phase),'ZYX')
    dress(g)
    const h=1.526+.504*g+bob-settle-.052*reach+.014*anger*cos(15*t)+.014*talk*sin(13*t)
    scarf(g,h,t,v)
    for(const arm of arms)arm(h,g,phase,gait,reach,anger,t)
    for(const leg of legs)leg(g,phase,v,run,rate,bob)
    const glance=sin(t*2.38)+.17*sin(t*6.9)
    const voice=talk*(.21+.53*abs(sin(t*11.74))+.26*sin(t*32.1))
    const scale=.000929+.00054*g
    head.scale.set(scale*(1.015+.075*g),scale,scale)
    head.position.set(0,h,.088+.64*g+.077*reach+.025*gait)
    head.rotation.set(.019*sin(5.3*t)+.33*reach+.09*anger-.081*voice-.094*g,
      .075*glance-.104*gait*sin(phase),.038*cos(3.2*t)+.03*gait*sin(phase))
    const w=mouth.weights
    w[0]=Math.pow(max(0,cos(2.2*t+1.12+.55*sin(1.22*t))),159)
    w[1]=.29*(1-talk)*(1-eat)
    w[2]=.44*sin(4*t)+.92*anger+.36*voice
    w[3]=-1.12*glance
    w[4]=max(.5*voice,eat)
  }
  update(0)
  return {root,body,update,dispose(){
    root.removeFromParent()
    const own=new Set()
    root.traverse(o=>{
      if(!o.isMesh)return
      if(o.material===trim||o.parent===body)own.add(o.geometry)
      if(o.material.map&&o.parent===body){
        o.material.map.dispose()
        o.material.bumpMap?.dispose()
        o.material.dispose()
      }
    })
    for(const geo of own)geo.dispose()
    trim.dispose()
    mouth.dispose()
  }}
}
