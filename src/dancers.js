import * as T from 'three'
import {createDanceGuest} from './pensioners.js'

const {sin,cos,abs,PI,exp,min,max,sqrt}=Math
const TAU=2*PI
const {lerp,clamp,smoothstep}=T.MathUtils
const down=new T.Vector3(0,-1,0)
const line=new T.Vector3(),pole=new T.Vector3(),knee=new T.Vector3()
const hip=new T.Vector3(),hand=new T.Vector3(),reach=new T.Vector3()
const sides=[-1,1]
const axes=new T.Matrix4(),twist=new T.Quaternion()

// Solve the bend in the plane of the limb. Orient the knee toward the toes;
// elbows follow a separate downward, outward pole during the larger gestures.
function limb(upper,lower,start,end,lengthA,lengthB,side,arm=false){
  line.subVectors(end,start)
  const dist=max(.001,line.length())
  line.divideScalar(dist)
  const h=.5*(dist+(lengthA*lengthA-lengthB*lengthB)/dist)
  if(arm)pole.set(.71*side,-.92,-.57)
  else pole.set(.27*side,0,1)
  pole.addScaledVector(line,-pole.dot(line)).normalize()
  knee.copy(start).addScaledVector(line,h).addScaledVector(pole,sqrt(max(0,lengthA*lengthA-h*h)))
  upper.position.copy(start)
  upper.quaternion.setFromUnitVectors(down,line.subVectors(knee,start).normalize())
  lower.position.copy(knee)
  lower.quaternion.setFromUnitVectors(down,line.subVectors(end,knee).normalize())
}

// The bike meshes, pedals, brake sprites and the rider's current transforms
// must stay on the road. Only the cloned clothing, limbs and head are used.
function courier(hero,owned){
  const root=new T.Group()
  const source=hero.root.clone()
  const part=name=>{
    const mesh=source.getObjectByName(name)
    root.add(mesh)
    mesh.position.set(0,0,0)
    mesh.quaternion.identity()
    return mesh
  }
  const body=part('Body'),head=part('Head')
  // The windy hem rides high in the saddle. Let it drape over the waistband
  // in the standing pose and take the padding out of the seat of the jeans.
  body.geometry=body.geometry.clone()
  owned.push(body.geometry)
  const cloth=body.geometry.attributes.position
  for(let i=0;i<cloth.count;i++){
    const y=cloth.getY(i),z=cloth.getZ(i)
    if(y<.121&&abs(z)<.18&&abs(cloth.getX(i))<.192){
      cloth.setZ(i,z*.76)
      if(y<0)cloth.setY(i,y*.64)
    }
    if(y>.018&&y<.375){
      const drop=.067*exp(-(((y-.104)/.16)**2))*smoothstep(-z,-.11,.04)
      cloth.setY(i,y-drop)
    }
  }
  body.geometry.computeVertexNormals()
  const face=head.geometry.clone()
  owned.push(face)
  head.geometry=face
  const p=face.attributes.position
  const blink=new Float32Array(p.count*3),laugh=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){
    const x=abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
    if(z>-.126)continue
    // Relax the brow and lift the corners of the mouth for the finale.
    const cheek=exp(-(((x-.052)/.032)**2+((y+.108)/.033)**2))
    const brow=exp(-(((x-.032)/.03)**2+((y-.038)/.014)**2))
    p.setY(i,y+.024*cheek+.008*brow)
    const eye=smoothstep(.04-abs(y),0,.017)*smoothstep(.049-abs(x-.057),0,.011)
    blink[i*3+1]=(.077*(x-.057)-.004-y)*eye
    blink[i*3+2]=.009*eye*smoothstep(-z,.164,.177)
    const jaw=exp(-((x/.046)**2+((y+.129)/.028)**2))
    laugh[i*3+1]=.004*cheek-.011*jaw+.004*brow
  }
  face.computeVertexNormals()
  face.morphTargetsRelative=true
  face.morphAttributes.position=[blink,laugh].map(data=>new T.BufferAttribute(data,3))
  head.updateMorphTargets()
  const limbs=sides.map(s=>{
    const suffix=s===1?'L':'R'
    const shoe=part('Shoe'+suffix)
    const shape=shoe.geometry.clone()
    const pos=shape.attributes.position
    // An isolated box below the sole is the pedal of the original rig.
    const ids=shape.index.array,remove=new Set(),triangles=[]
    for(let i=0;i<pos.count;i++)if(pos.getY(i)<-.11)remove.add(i)
    for(let pass=0;pass<6;pass++){
      for(let j=0;j<ids.length;j+=3)
        if(remove.has(ids[j])||remove.has(ids[j+1])||remove.has(ids[j+2]))
          remove.add(ids[j]).add(ids[j+1]).add(ids[j+2])
    }
    for(let j=0;j<ids.length;j+=3)if(!remove.has(ids[j]))triangles.push(ids[j],ids[j+1],ids[j+2])
    shape.setIndex(triangles)
    shoe.geometry=shape
    owned.push(shape)
    return {s,shoe,upper:part('UpperLeg'+suffix),lower:part('LowerLeg'+suffix),
      sleeve:part('Sleeve'+suffix),cuff:part('Cuff'+suffix),glove:part('Glove'+suffix)}
  })
  return {root,body,head,limbs,lead:true,energy:1,lag:0,phase:0,face:head.morphTargetInfluences}
}

// In the crowd each boot, shin and thigh is driven in body space. The
// standing guests keep their own pose and share the costume geometry.
function guest(type,index,side,row,slot){
  const root=createDanceGuest(type)
  const bones={}
  root.traverse(node=>{if(node.name)bones[node.name]=node})
  const part=name=>{
    const o=bones[name]
    root.add(o)
    return o
  }
  const body=part('torso'),head=part('head')
  const limbs=sides.map(s=>({
    s,upper:part('thigh'+s),lower:part('shin'+s),shoe:part('shoe'+s),
    sleeve:part('arm'+s),elbow:bones['arm'+s+'Detail'].morphTargetInfluences
  }))
  const phase=index*2.39996
  const energy=.78+.15*sin(phase*1.78)
  const featured=!row&&!slot
  const size=(type==='scooter'?.965:type==='walker'?.92:1.04)+.055*cos(phase)
  root.scale.set(size*(1.015+.108*sin(phase)),size,size)
  root.rotation.y=-side*(.21+.055*slot)
  const lag=.037+.08*(.5+.5*cos(phase))+.018*row
  return {root,body,head,limbs,lead:false,featured,side,row,slot,phase,energy,lag,
    face:bones.headDetail.morphTargetInfluences}
}

// Retain facial animation for the two partners. More distant guests use
// instanced copies of the alternate index supplied by the existing LOD rig.
function crowdBatches(guests,scene,owned){
  const groups=new Map()
  const tints=[0xffd792,0xd1ffff,0xcac0ff,0xffa6cd,0xffffff,0x88f8ff]
  for(const [i,d] of guests.entries()){
    if(d.featured){
      scene.add(d.root)
      continue
    }
    const add=(part,key,tint=0xffffff)=>{
      const mesh=part.isMesh?part:part.children[0].levels[1].object
      const tag=key||mesh.geometry.uuid
      if(!groups.has(tag))groups.set(tag,{mesh,entries:[]})
      groups.get(tag).entries.push({part,tint:new T.Color(tint),d})
    }
    const tint=tints[i%tints.length]
    add(d.head)
    add(d.body,null,tint)
    for(const l of d.limbs){
      add(l.upper,'thigh',tints[(i+2)%tints.length])
      add(l.lower,'shin'+l.s,tints[(i+2)%tints.length])
      add(l.shoe,'shoe')
      add(l.sleeve,null,tint)
    }
  }
  for(const batch of groups.values()){
    const {mesh,entries}=batch
    const draw=new T.InstancedMesh(mesh.geometry,mesh.material,entries.length)
    draw.frustumCulled=false
    draw.instanceMatrix.setUsage(T.DynamicDrawUsage)
    draw.receiveShadow=true
    batch.draw=draw
    scene.add(draw)
    owned.push(draw)
  }
  return ()=>{
    for(const {draw,entries} of groups.values()){
      let index=0
      for(const entry of entries){
        if(!entry.d.root.visible)continue
        draw.setMatrixAt(index,entry.part.matrixWorld)
        draw.setColorAt(index++,entry.tint)
      }
      draw.count=index
      draw.visible=index>0
      draw.instanceMatrix.needsUpdate=true
      if(draw.instanceColor)draw.instanceColor.needsUpdate=true
    }
  }
}

function contacts(scene,owned,cast){
  const c=document.createElement('canvas')
  c.width=c.height=64
  const ctx=c.getContext('2d')
  const grad=ctx.createRadialGradient(32,32,1,32,32,32)
  grad.addColorStop(0,'#110816e6')
  grad.addColorStop(.46,'#10072286')
  grad.addColorStop(1,'#04071300')
  ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
  const map=new T.CanvasTexture(c)
  const quad=new T.PlaneGeometry(1,1).rotateX(-PI/2)
  const ink=new T.MeshBasicMaterial({map,transparent:true,opacity:.72,depthWrite:false})
  const shadows=new T.InstancedMesh(quad,ink,cast.length*2)
  shadows.frustumCulled=false
  shadows.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(shadows)
  owned.push(map,quad,ink,shadows)
  const matrix=new T.Matrix4(),point=new T.Vector3()
  return ()=>{
    let count=0
    for(const d of cast){
      if(!d.root.visible)continue
      for(const {shoe} of d.limbs){
        point.setFromMatrixPosition(shoe.matrixWorld)
        const scale=clamp(1.37-point.y*4.3,.28,1.04)*d.root.scale.y
        matrix.makeScale(.44*scale,1,.62*scale)
        matrix.setPosition(point.x,.014,point.z+.034)
        shadows.setMatrixAt(count++,matrix)
      }
    }
    shadows.count=count
    shadows.instanceMatrix.needsUpdate=true
  }
}

// Each leg supports one beat and swings on the next. Interpolate the next
// landing only in the swing interval, keeping the planted shoe stationary.
function foot(l,beat,style,amplitude,lead,step){
  const s=l.s
  const phase=beat+(s>0?0:1)
  const cycle=Math.floor(phase/2)
  const u=phase-2*cycle
  const air=max(0,u-1)
  const swing=sin(air*PI)**2
  const transfer=smoothstep(air,.09,.91)
  const side=(cycle%2===0?1:-1)*(1-2*transfer)
  const twist=sin(PI*air*2)*swing
  const kick=style===2?.257:style===1?.193:.123
  const width=style===2?.215:.172
  const height=(style===2?.208:.139)*swing*amplitude
  const extra=step*s>0?abs(step):0
  const pitch=amplitude*swing*(-.19+.45*twist)-extra*.13
  const floor=lead?.096:.078
  const sole=floor+abs(sin(pitch))*.093+max(0,(lead?-1:1)*sin(pitch))*.054
  const x=s*width+.093*side*amplitude-.06*s*swing+step*.28*extra
  const z=s*.067*side*amplitude+kick*swing*amplitude+.076*twist
  l.shoe.position.set(x,sole+height,z)
  l.shoe.rotation.set(pitch,(lead?PI:0)+s*(.12+amplitude*swing*.23),0,'YXZ')
}

function soloArms(l,d,beat,style,step,hands,groove){
  const {s,sleeve,cuff,glove}=l
  const swing=sin(beat*PI-.56)*s
  const high=.5+.5*s*sin(beat*PI/2+.24)
  const diagonal=high**2
  const lift=step*s>0?abs(step):0
  const cross=step*s<0?abs(step):0
  // The sleeve and torso were modelled leaning forward on the bike.
  // Counter-rotate the chest, then drive each wrist in the stage frame.
  hip.set(-s*.206,.457,-.183).applyQuaternion(d.body.quaternion).add(d.body.position)
  let x,y,z
  if(style===0){
    x=.122+.22*high+.075*swing;y=-.255+.31*high;z=.33-.12*swing
  }else if(style===1){
    x=.142+.257*diagonal+.05*swing;y=-.32+.81*diagonal;z=.21+.08*swing
  }else{
    x=.26+.19*high;y=.12+.28*swing;z=.32-.125*groove
  }
  x=lerp(x,.614,lift);y=lerp(y,.108,lift);z=lerp(z,.103,lift)
  x=lerp(x,-.205,cross);y=lerp(y,.083,cross);z=lerp(z,.38,cross)
  x=lerp(x,.235,hands);y=lerp(y,.595,hands);z=lerp(z,.11,hands)
  reach.set(s*x,y,z).clampLength(.15,.683)
  hand.copy(hip).add(reach)
  limb(sleeve,cuff,hip,hand,.35,.338,s,true)
  glove.position.copy(hand)
  // Keep the thumbs on the inside, including as the fist passes overhead.
  line.subVectors(cuff.position,hand).normalize()
  pole.set(-1,0,s*.38)
  pole.addScaledVector(line,-pole.dot(line)).normalize()
  glove.quaternion.setFromRotationMatrix(axes.makeBasis(pole,knee.crossVectors(line,pole),line))
  cuff.quaternion.copy(glove.quaternion)
  cuff.rotateX(PI/2)
}

// Frame of the shoulder-to-hand line with the elbow on the second axis.
// The dinner jackets are each one mesh, so keep the original elbow bend
// and rotate them from their modelled arm frame into the dance pose.
function armFrame(x,y,z,ex,ey,ez){
  line.set(x,y,z).normalize()
  pole.set(ex,ey,ez)
  pole.addScaledVector(line,-pole.dot(line)).normalize()
  knee.crossVectors(line,pole)
  return twist.setFromRotationMatrix(axes.makeBasis(line,pole,knee))
}

function partyArms(l,d,beat,style,step,hands){
  const {s,sleeve}=l
  const offset=d.featured?0:sin(d.phase)*.7
  const wave=sin(beat*PI-.45+offset)*s
  const high=.5+.5*sin(beat*PI*.5+.35+offset)*s
  const reach=step*s>0?abs(step):0
  const energy=d.energy
  const waveUp=style===0?.34+.26*high+.115*wave:style===1?high**2:.5+.4*wave
  const raise=lerp(energy*waveUp,1,hands)
  const x=s*lerp(.081+.056*wave+.15*raise,.64,reach)
  const y=lerp(-.294+.79*raise,.1,reach)
  const z=lerp(.37-.28*raise,.055,reach)
  const bend=d.featured?(.38+.22*wave)*(1-raise):0
  l.elbow[0]=bend
  sleeve.position.set(.224*s,.414,.028).applyQuaternion(d.body.quaternion).add(d.body.position)
  sleeve.quaternion.copy(armFrame(s*.094,-.366+bend*.109,.235+bend*.025,s*.106,-.252,-.015))
  sleeve.quaternion.invert().premultiply(armFrame(x,y,z,.8*s,-.67,-.53)).premultiply(d.body.quaternion)
}

function animate(d,beat,level,shift,up){
  const {root,body,head,limbs,lead,energy,phase}=d
  const b=beat-d.lag
  const step=shift*(lead?1:.69),hands=up*(lead?1:.97)
  const sway=sin(PI*b+.58)
  const bounce=.5-.5*cos(TAU*b)
  const groove=sin(b*PI*.5)
  const jump=energy*(.054*hands**2+(level===2?max(0,sin(PI*b-1.6))**4*.096:0))
  const width=lead?.103:.111
  const a=lead?.44:.364,c=lead?.435:.344
  // A soft landing at the beat, a lifted heel on the upbeat and a
  // counter-rotation between the pelvis, rib cage and head.
  const px=(.086*sway+.058*groove)*energy+step*.245
  const pz=.033*cos(PI*b+.3)
  let py=(lead?.849:.665)+(.077+.018*level)*bounce*energy+.029*hands
  for(const leg of limbs){
    foot(leg,b,level,energy,lead,step)
    const p=leg.shoe.position
    const sq=(p.x-px-leg.s*width)**2+(p.z-pz)**2
    py=min(py,p.y+sqrt(max(.001,(a+c-.002)**2-sq)))
  }
  body.position.set(px,py+jump,pz)
  for(const leg of limbs){
    leg.shoe.position.y+=jump
    hip.set(px+leg.s*width,py+jump,pz)
    limb(leg.upper,leg.lower,hip,leg.shoe.position,a,c,leg.s)
  }
  const roll=-.094*sway*energy-.114*step
  const yaw=energy*((level===1?.54:.27)*cos(PI*b)+.17*groove)+step*.31
  const nod=.067*cos(TAU*b-.4)*energy
  body.rotation.set((lead?.397:.017)+nod-.064*hands,(lead?PI:0)+yaw,roll,'ZYX')
  head.position.set(0,lead?.703:.706,lead?-.38:.115).applyQuaternion(body.quaternion).add(body.position)
  head.rotation.set((lead?-.042:.04)+nod-.16*hands,(lead?PI:0)+yaw*.46+sin(.72*b+phase)*.132,
    roll*.67+.036*groove,'ZYX')
  if(lead){
    d.face[0]=max(0,cos(.866*b+1.23))**155
    d.face[1]=.33+.25*sin(PI*b)+.43*hands
  }else{
    d.face[0]=max(0,cos(.94*b+phase))**128
    d.face[1]=.19+.154*cos(TAU*b+phase)
    d.face[2]=.44*cos(PI*b-.3+phase)
    d.face[3]=sin(.62*b+phase)*.78
  }
  for(const l of limbs){
    if(lead)soloArms(l,d,b,level,step,hands,groove)
    else partyArms(l,d,b,level,step,hands)
  }
  root.updateMatrixWorld(true)
}

// Critically damp the two gestures on the song clock. At a new input the
// wrist accelerates into the pose, reaching full extension on the upbeat.
function gesture(){
  let position=0,velocity=0
  return (dt,target)=>{
    const gap=position-target
    const speed=17
    const decay=exp(-speed*dt)
    const delta=dt*(velocity+speed*gap)
    position=target+(gap+delta)*decay
    velocity=(velocity-speed*delta)*decay
    return position
  }
}

export function dancers(stage,level=0){
  const world=new T.Group()
  world.name='Bal des seniors'
  stage.scene.add(world)
  const owned=[]
  const lead=courier(stage.hero,owned)
  world.add(lead.root)
  const guests=[]
  const rows=[
    [['scooter','foot'],['car','walker'],['foot','scooter']],
    [['walker','car'],['foot','scooter'],['walker','car']],
    [['car','scooter'],['foot','walker']]
  ]
  for(const [row,pairs] of rows.entries()){
    for(const [slot,pair] of pairs.entries()){
      for(const side of sides){
        guests.push(guest(pair[side<0?0:1],guests.length,side,row,slot))
      }
    }
  }
  const cast=[lead,...guests]
  const batch=crowdBatches(guests,world,owned)
  const shadows=contacts(world,owned,cast)
  const sideways=gesture(),overhead=gesture()
  let previous
  function update(beat,move=0,power=0){
    const dt=previous===undefined?1:clamp(beat-previous,0,1)
    previous=beat
    const impulse=.34+.66*smoothstep(power,.02,.6)
    const shift=sideways(dt,abs(move)===1?move*impulse:0)
    const up=overhead(dt,move===2?impulse:0)
    const narrow=stage.camera.aspect<.82
    const small=stage.settings?.quality==='performance'||narrow
    for(const d of cast){
      if(!d.lead){
        const {row,slot,side}=d
        d.root.visible=!(small&&(slot===2||(narrow&&slot>0)))
        if(!d.root.visible)continue
        const x=narrow?[.84,1.36,.74][row]:[1.32+1.57*slot,.95+1.88*slot,1.95+2.03*slot][row]
        const z=narrow?[-1.03,-2.61,-4.32][row]:[-.48,-2.36,-4.32][row]
        d.root.position.set(side*x,0,z-.17*slot)
      }
      animate(d,beat,level,shift,up)
    }
    batch()
    shadows()
  }
  function dispose(){
    world.removeFromParent()
    for(const asset of owned)asset.dispose()
  }
  update(0)
  return {update,dispose}
}
