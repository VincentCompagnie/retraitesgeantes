import * as T from 'three'
import {createPensioner} from './pensioners.js'

import {bosses} from './bosses.js'
const {sin,cos,PI,abs,max,min}=Math
const TAU=2*PI,sides=[-1,1]
const gold=0xffb333,light=0xffdf7c,bronze=0xad591e,cream=0xfff1cf,red=0xc91429
const ice=0x6dd6ff,azure=0x165bad,blue=0x163588,white=0xf5ffff
const shapes={
  sphere:new T.SphereGeometry(1,10,7),gem:new T.OctahedronGeometry(1),
  disk:new T.CylinderGeometry(1,1,1,24).rotateX(PI/2),
  box:new T.BoxGeometry(1,1,1),point:new T.ConeGeometry(1,1,7),
  ring:new T.TorusGeometry(1,.064,6,36),
  arc:new T.TorusGeometry(1,.164,6,20,1.52*PI).rotateZ(.24*PI)
}
// Jewellery, enamel and set stones are baked into a single draw per joint.
function ornaments(){
  const p=[],n=[],c=[],i=[],m=new T.Matrix4(),normal=new T.Matrix3(),v=new T.Vector3(),col=new T.Color()
  function stamp(name,tint,x,y,z,w,h=w,d=w,roll=0,pitch=0,yaw=0){
    const g=shapes[name]
    const {position,normal:ns}=g.attributes
    col.set(tint)
    m.makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')).scale(v.set(w,h,d)).setPosition(x,y,z)
    normal.getNormalMatrix(m)
    const start=p.length/3
    for(let k=0;k<position.count;k++){
      v.fromBufferAttribute(position,k).applyMatrix4(m)
      p.push(v.x,v.y,v.z)
      v.fromBufferAttribute(ns,k).applyNormalMatrix(normal)
      n.push(v.x,v.y,v.z)
      const a=1+v.y*.13
      c.push(a*col.r,a*col.g,a*col.b)
    }
    const ids=g.index?.array
    for(let k=0;k<(ids?.length||position.count);k++)i.push(start+(ids?ids[k]:k))
  }
  function finish(parent,material){
    const geometry=new T.BufferGeometry()
    for(const [name,data] of [['position',p],['normal',n],['color',c]])geometry.setAttribute(name,new T.Float32BufferAttribute(data,3))
    geometry.setIndex(i)
    const mesh=new T.Mesh(geometry,material)
    mesh.castShadow=mesh.receiveShadow=true
    parent.add(mesh)
    return mesh
  }
  return {stamp,finish}
}
function euro(b,x,y,z,r){
  b.stamp('disk',bronze,x,y,z,r,r,r*.18)
  b.stamp('disk',gold,x,y,z+r*.08,r*.94,r*.94,r*.16)
  b.stamp('ring',light,x,y,z+r*.15,r*.89)
  for(const [hue,d] of [[bronze,.165],[cream,.22]]){
    const u=y+(d-.22)*r*1.35
    b.stamp('arc',hue,x+r*.117,u,z+r*d,r*.46,r*.55,r*.46)
    for(const s of sides)b.stamp('box',hue,x-.13*r,u+r*.135*s,z+r*d,r*.92,r*.132,r*.09)
  }
}
function apple(b,x,y,z,r){
  b.stamp('box',0x563027,x,y+r,z,.16*r,.63*r,.16*r,.22)
  for(const s of sides){
    b.stamp('sphere',s>0?0xef2927:0xd1192c,x+s*r*.271,y,z,.79*r,.954*r,.924*r,-s*.2)
    b.stamp('sphere',s>0?0x47a443:0x84c735,x+s*r*.49,y+1.07*r,z,.61*r,.211*r,.243*r,s*.46)
  }
  b.stamp('sphere',0xffd383,x-.49*r,y+.27*r,z+.847*r,.11*r,.18*r,.052*r,-.32)
}
function snowflake(b,x,y,z,r){
  for(let i=0;i<6;i++){
    const a=TAU*i/6
    b.stamp('box',white,x+r*.5*sin(a),y+r*.5*cos(a),z,.103*r,r,.07*r,-a)
    for(const s of sides){
      const angle=a+s*.92
      b.stamp('box',white,x+r*(.55*sin(a)+.21*sin(angle)),y+r*(.55*cos(a)+.21*cos(angle)),z,.084*r,.42*r,.08*r,-angle)
    }
  }
  b.stamp('gem',ice,x,y,z,.24*r)
}
function regalia(level,parts,metal){
  const crown=ornaments(), chest=ornaments(),rig=ornaments()
  const b=crown.stamp
  if(level===0){
    // Gilt circlet on his tilted beret with coins in place of crown points.
    for(const s of sides){
      b('ring',s===1?light:bronze,-12,193+s*17,0,237,228,237,0,1.57)
      chest.stamp('sphere',gold,s*.266,.454,.004,.143,.073,.178,-s*.26)
      chest.stamp('sphere',red,s*.266,.471,.009,.114,.068,.142,-s*.26)
      for(let j=0;j<9;j++){
        const a=j*PI/8
        chest.stamp('point',j%2?gold:light,s*(.259+.131*cos(a)),.416-.05*cos(a),.149*sin(a),.018,.143,.018,s*(PI+.22))
      }
      for(let j=0;j<8;j++){
        const f=j/8
        chest.stamp('sphere',j%2?gold:light,s*(.18-.172*f),.46-.31*sin(1.57*f),.171+.058*f,.017)
      }
    }
    for(let i=0;i<14;i++){
      const a=TAU*i/14,x=236*sin(a)-12,z=234*cos(a)
      b('gem',gold,x,226,z,56,i%2?64:109,46)
      b('sphere',i%2?0xa50421:light,x,242,z+6,25)
      if(!(i%2))b('sphere',light,x,327,z,17)
    }
    euro(crown,-12,238,270,73)
    euro(chest,0,.148,.23,.103)
  }else if(level===1){
    // A racing scooter with a Normandy orchard spilling out of the sidecars.
    for(const s of sides){
      b('sphere',0xab1834,s*105,238,-12,120,54,112,-s*.39)
      b('sphere',red,s*104,253,-13,102,47,101,-s*.39)
      for(let j=0;j<4;j++){
        const x=s*(.247+j*.05),h=.39+.041*j
        rig.stamp('sphere',j%2?cream:red,x,h,-.563,.056,.197,.089,-s*.24)
        rig.stamp('sphere',gold,x+s*.044,h+.18,-.563,.049)
      }
      rig.stamp('sphere',red,s*.398,.473,-.323,.154,.144,.295)
      rig.stamp('ring',gold,s*.398,.522,-.323,.154,.285,.182,0,1.57)
      for(let j=0;j<3;j++)apple(rig,s*(.423+.014*cos(j*3)),.592+.042*sin(j*1.57),-.46+.145*j,.076)
      rig.stamp('ring',cream,s*.393,.196,-.463,.142,.142,.19,0,0,PI/2)
      rig.stamp('disk',light,s*.394,.196,-.463,.073,.073,.016,0,0,PI/2)
    }
    apple(crown,0,266,96,98)
    rig.stamp('disk',gold,0,.632,.86,.143,.143,.024)
    rig.stamp('ring',light,0,.632,.881,.128)
    apple(rig,0,.612,.885,.089)
    rig.stamp('ring',gold,0,.997,.639,.14)
  }else{
    // An Alpine tiara, a fur mantle, and a glacé blue racing rollator.
    for(let i=-5;i<=5;i++){
      const a=i*.228,y=191-6*abs(i)
      b('gem',i%2?ice:white,sin(a)*261,y+44,cos(a)*286,38,151-abs(i)*15,36,-a*.59)
      b('sphere',blue,sin(a)*250,y-19,cos(a)*278,39)
      b('gem',ice,sin(a)*255,y-14,cos(a)*304,27)
    }
    snowflake(crown,0,196,325,72)
    for(const s of sides){
      for(let i=0;i<8;i++){
        const a=i*.31
        chest.stamp('sphere',i%2?white:0xb8dbff,s*(.23+.082*sin(a)),.442-.026*sin(a),.127*cos(a),.08,.085,.076)
      }
      for(let i=0;i<4;i++){
        rig.stamp('gem',i%2?ice:white,s*(.057+.066*i),.57,.571,.054,.18-.017*i,.045,-s*.18*i)
      }
      rig.stamp('gem',ice,s*.321,.391,.49,.055,.318,.053,0,-.39)
      rig.stamp('disk',azure,s*.365,.109,.593,.094,.094,.024,0,0,PI/2)
    }
    for(let i=-3;i<=3;i++)rig.stamp('gem',i%2?ice:white,i*.074,.267,.656,.049,.097+.061*cos(i*2),.027)
    rig.stamp('box',blue,0,.39,.641,.574,.248,.041)
    for(const s of sides)rig.stamp('box',ice,0,.39+s*.116,.664,.576,.018,.024)
    snowflake(rig,0,.39,.675,.123)
    euro(chest,0,.18,.246,.063)
  }
  crown.finish(parts.head,metal)
  if(level!==1)chest.finish(parts.torso,metal)
  if(level!==0)rig.finish(parts[level===1?'scooter':'walker'],metal)
}

// Stage silhouettes, photographed from below. Keep the centre hollow so the
// expression and silhouette of the face survive the low-angle bike camera.
function standard(level,parent,metal){
  const mount=new T.Group()
  mount.position.set(0,level===1?1.218:1.193,[-.35,-.73,-.51][level])
  parent.add(mount)
  if(level===2){
    const wings=sides.map(s=>{
      const b=ornaments()
      for(let j=0;j<7;j++){
        const a=.42+j*.225,d=.76-.038*j,r=.085
        const x=s*(.096+sin(a)*d*.5),y=cos(a)*d*.5
        b.stamp('gem',j%3===0?0xc0ffff:j%3===1?ice:azure,x,y,-j*.016,r,d*.53,r,-s*a)
        b.stamp('gem',j%3===0?ice:white,x+.055*s*sin(a),y+.055*cos(a),.045-j*.016,.021,d*.39,.03,-s*a)
        b.stamp('sphere',ice,x*.92,y*.91,.06-j*.016,.044)
      }
      snowflake(b,.37*s,.15,.084,.173)
      return b.finish(mount,metal)
    })
    return (t,w,k,u,h)=>{
      wings.forEach((m,i)=>{
        const s=sides[i]
        m.rotation.z=s*(-.11+.06*sin(t*2.7)+w*.29-k*.4-u*.23)
        m.rotation.y=s*(.04*sin(t*3)+w*.29-k*.38)
        m.scale.setScalar(.91+.14*(1-h))
      })
    }
  }
  const b=ornaments()
  if(level===0){
    for(let i=0;i<32;i++){
      const a=i/32*TAU
      const x=sin(a),y=cos(a),length=i%2?.13:.194
      b.stamp('gem',i%2?gold:light,.509*x,.509*y,-.035,.059,length,.034,-a)
      if(i%4===0)euro(b,.53*x,.53*y,0,.074)
      if(i%4===2)b.stamp('sphere',red,.53*x,.53*y,0,.029)
    }
    for(const [r,c] of [[.436,bronze],[.405,gold],[.381,light]])b.stamp('ring',c,0,0,-.013,r)
  }else{
    // Striped seaside whorl on a pearlescent racing fan.
    for(let i=0;i<10;i++){
      const a=i*TAU/10,x=sin(a),y=cos(a)
      b.stamp('sphere',i%2?red:cream,.373*x,.373*y,0,.174,.342,.038,-a-.44,.04,-.083)
      b.stamp('gem',i%2?gold:0xe7462b,.573*x,.573*y,.015,.069,.112,.04,-a-.44)
      b.stamp('sphere',gold,.636*x,.636*y,.017,.024)
      if(i%2===0)apple(b,.504*x,.504*y,.054,.072)
    }
    b.stamp('ring',light,0,0,.017,.329)
    b.stamp('disk',red,0,0,.02,.312,.312,.032)
  }
  const ornament=b.finish(mount,metal)
  ornament.castShadow=false
  let a=0
  return (t,w,k,u,h,dt)=>{
    a+=dt*(level===0?.104:.416)*(1+3*w+1.6*(1-h))*(u?.14:1)
    ornament.rotation.z=a
    ornament.rotation.x=-.113+.084*sin(2*t)
    ornament.scale.setScalar(1+.024*sin(t*3)+.12*w+.11*k)
  }
}
function mantle(level,torso){
  const W=37,H=15,indices=[],pos=new T.BufferAttribute(new Float32Array(W*H*3),3),colors=[]
  const geometry=new T.BufferGeometry()
  const color=new T.Color()
  const fabric=new T.MeshStandardMaterial({roughness:.8,side:T.DoubleSide,vertexColors:true})
  const m=new T.Mesh(geometry,fabric)
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const a=i+j*W,x=i/(W-1),f=j/(H-1)
    const edge=i===0||i===W-1||j===H-1
    color.set(edge?(level===2?white:gold):[0xc42233,0xa51930,0x443bc9][level])
    color.multiplyScalar((.89+.31*cos(12*PI*x))*(.6+.55*f))
    colors.push(color.r,color.g,color.b)
    if(i<W-1&&j<H-1)indices.push(a,a+1,a+W,a+1,a+W+1,a+W)
  }
  geometry.setIndex(indices)
  geometry.setAttribute('position',pos)
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  m.castShadow=true
  m.frustumCulled=false
  torso.add(m)
  return (t,w,k,u,h,dt,speed)=>{
    const breeze=min(1,speed*.08)+w*.35+k*.6
    for(let i=0;i<W;i++){
      const x=i/(W-1)*2-1,q=abs(x),a=x*PI*6
      for(let j=0;j<H;j++){
        const f=j/(H-1),d=f*f,phase=x*3+5*f-5*t
        const ripple=sin(phase)+.47*sin(phase*1.41)
        pos.setXYZ(i+j*W,
          x*(.199+f*(.213+.132*breeze))+.049*d*sin(t*3),
          .453-f*(1.025-.173*q*q-.17*breeze)+d*.048*ripple,
          -.106-.27*f-.12*sin(f*PI)-.29*d*breeze+.027*cos(a-.47*phase)+.068*d*ripple)
      }
    }
    pos.needsUpdate=true
    geometry.computeVertexNormals()
  }
}
function floorShadow(parent,level){
  const geom=new T.RingGeometry(.001,1,44,7)
  const p=geom.getAttribute('position'),rgba=[]
  for(let i=0;i<p.count;i++){
    const r=Math.hypot(p.getX(i),p.getY(i))
    rgba.push(.027,.009,.052,max(0,1-r*r)**3*.66)
  }
  geom.setAttribute('color',new T.Float32BufferAttribute(rgba,4))
  const m=new T.Mesh(geom,new T.MeshBasicMaterial({transparent:true,vertexColors:true,depthWrite:false}))
  m.rotation.x=-PI/2
  m.scale.set(.67,level===0?.67:1.26,1)
  m.position.y=.018
  parent.add(m)
}
function dazed(parent,metal){
  const b=ornaments()
  for(let i=0;i<5;i++){
    const a=TAU*i/5
    for(let k=0;k<5;k++){
      const phase=k*TAU/5+a
      b.stamp('point',light,.404*sin(a)+sin(phase)*.034,cos(a)*.09+.034*cos(phase),.404*cos(a),.032,.094,.027,-phase)
    }
  }
  const stars=b.finish(parent,metal)
  stars.position.y=1.858
  return (t,u)=>{
    stars.visible=u
    stars.rotation.y=t*3.1
    stars.rotation.z=.137*cos(t*4.2)
  }
}
// The shared street actor must keep its own materials. Cloning the material
// only preserves the geometry/morph buffers, even for the enlarged face.
function stageLight(model,colors,level){
  const frontKey=['.14','.48','.57'][level]
  const clones=new Map()
  const edge={value:new T.Color()},flash={value:new T.Color()}
  const charge=new T.Color(colors)
  model.traverse(o=>{
    if(o.isLOD){
      o.autoUpdate=false
      for(let i=0;i<o.levels.length;i++)o.levels[i].object.visible=i===0
    }
    if(!o.isMesh||!o.visible||o.material.transparent)return
    const base=o.material
    if(!clones.has(base)){
      const mat=base.clone()
      mat.customProgramCacheKey=()=>base.customProgramCacheKey()+'giant-v1'+level
      mat.onBeforeCompile=(shader,renderer)=>{
        base.onBeforeCompile(shader,renderer)
        shader.uniforms.uFury=edge
        shader.uniforms.uStrike=flash
        shader.fragmentShader='uniform vec3 uFury; uniform vec3 uStrike;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
          float border=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          outgoingLight += uFury*(.07+.93*border*border)+uStrike;
          outgoingLight += diffuseColor.rgb*vec3(1.,.876,.789)*${frontKey}*max(normal.z,0.);
          #include <opaque_fragment>
        `)
      }
      clones.set(base,mat)
    }
    o.material=clones.get(base)
  })
  return (t,w,k,u,h,hit)=>{
    const glow=.11+.93*w+1.1*k+.38*(1-h)*(.66+.31*sin(t*6))
    edge.value.copy(charge).multiplyScalar(u?.086:glow)
    flash.value.setRGB(hit*1.94,hit*1.09,hit*.65)
  }
}
// Keep the riders' hands planted, even as the upper body recoils. Preserve the
// street models since they can be on screen again in the very next phase.
function tailor(level,p){
  const g=p.torsoDetail.geometry.clone()
  p.torsoDetail.geometry=g
  const {color,position}=g.attributes
  for(let i=0;i<position.count;i++){
    const y=position.getY(i),z=position.getZ(i)
    if(level===1){
      const lift=.17*T.MathUtils.smoothstep(y,-.05,.51)*(1-T.MathUtils.smoothstep(z,.235,.529))
      position.setY(i,y+lift)
      position.setZ(i,z+lift*.51)
    }else{
      const r=color.getX(i),v=color.getY(i),b=color.getZ(i)
      if(v>r&&v>b*2.15)color.setXYZ(i,v*.21,v*1.41,v*3.59)
    }
  }
  g.computeBoundingSphere()
  return g
}
export function createGiant(level){
  const actor=createPensioner(bosses[level].type)
  const parts={}
  const root=new T.Group(),body=new T.Group()
  root.name=bosses[level].name
  root.add(body)
  body.add(actor.root)
  actor.root.traverse(o=>{if(o.name)parts[o.name]=o})
  const height=[4.81,4.89,4.87][level]
  const geometrySet=new Set()
  if(level>0)geometrySet.add(tailor(level,parts))
  if(level===1)parts.head.position.z+=.091
  parts.head.scale.multiplyScalar([1.04,1.126,1.031][level])
  const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:.245,roughness:.294})
  const glow=stageLight(actor.root,[0xffb521,0xff4326,0x67d9ff][level],level)
  regalia(level,parts,metal)
  const animate=standard(level,actor.root,metal)
  const cape=level===1?null:mantle(level,parts.torso)
  const dizzy=dazed(actor.root,metal)
  floorShadow(body,level)
  // Collect just the owned attachments, never the source template buffers.
  const materials=new Set([metal])
  body.traverse(o=>{
    if(!o.isMesh)return
    if(o.material===metal||o.parent===parts.torso&&o.material.side===T.DoubleSide||o.parent===body){
      geometrySet.add(o.geometry)
      materials.add(o.material)
    }else if(o.visible&&!o.material.transparent)materials.add(o.material)
  })
  let fatigue=0
  const p=parts,animatedFace=p.headDetail.morphTargetInfluences
  function update(dt,state={}){
    const {time:t=0,hp:h=1,windup:w=0,strike:k=0,hit=0,stun=false,defeat:d=0,speaking=false,speed=0}=state
    const moving=Math.abs(speed)
    const recoil=hit*hit
    const down=T.MathUtils.smoothstep(d,.15,.85)
    const tired=stun||d>0
    fatigue=T.MathUtils.damp(fatigue,tired?1:0,9,dt)
    actor.update(dt,moving/height)
    const breath=(1+.3*(1-h))*sin(3*t)
    const jerk=sin(39*t)*hit
    const spring=sin(d*PI)*(1-down)
    const size=height*(1-.806*down+.049*spring)
    body.scale.setScalar(size)
    actor.root.position.set(.03*jerk,.08*spring+.37*sin(PI*down),0)
    actor.root.rotation.y=TAU*2*down
    actor.root.rotation.z=.035*jerk+.22*sin(PI*down)
    if(level===1){
      // Rear wheel stays planted as the seat pitches backward.
      const tilt=-.093*w-.017*k-.055*recoil-.011*abs(breath)
      actor.root.rotation.x=tilt
      actor.root.position.y+=.196*(1-cos(tilt))-.463*sin(tilt)
      actor.root.position.z+=.463*(cos(tilt)-1)-.196*sin(tilt)
    }
    const roll=-.19*w+.247*k-.16*recoil+.184*fatigue
    p.torso.rotation.x+=.014*breath+(level===0?roll:.1*roll)
    p.torso.rotation.z=.013*cos(t*3.1)+(level===0?.09:.028)*fatigue*sin(t*3.6)
    if(level===0){
      const lively=min(1,moving/7)
      for(const s of sides){
        const arm=p['arm'+s]
        arm.rotation.x=arm.rotation.x*lively*.35-.483-.133*sin(3*t*s)-1.4*w+.625*k+.735*fatigue
        arm.rotation.z=s*(.176+.162*sin(t*2+s)+.71*w+.58*k-.19*fatigue)
        arm.rotation.y=-s*(.314+.238*cos(t*3)+.231*w)
        p['arm'+s+'Detail'].morphTargetInfluences[0]=.541+.33*sin(t*4+s)+.173*w
      }
    }
    if(level===1)p.head.position.y+=.17+.02*sin(t*4.05)
    p.head.rotation.x=.242-p.torso.rotation.x*.8+.036*breath+.173*k-(level===1?-.083:.148)*w+.317*fatigue-.106*recoil
    p.head.rotation.y*=.524
    p.head.rotation.z+=.158*fatigue*cos(4.37*t)
    animatedFace[0]=max(animatedFace[0],.72*recoil,.48*fatigue)
    animatedFace[1]=tired?.29:speaking?.432+.34*sin(22*t)+.18*sin(39*t):max(.015,.87-.62*w-.84*k-.146*breath-.26*hit)
    animatedFace[2]=min(1,animatedFace[2]+.32*w+.47*k-.23*fatigue)
    glow(t,w,k,tired,h,recoil)
    animate(t,w,k,tired,h,dt)
    cape?.(t,w,k,tired,h,dt,moving)
    dizzy(t,tired)
  }
  update(0)
  return {root,update,dispose(){
    root.removeFromParent()
    for(const g of geometrySet)g.dispose()
    for(const m of materials)m.dispose()
  }}
}
