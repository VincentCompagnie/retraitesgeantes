import * as T from 'three'

const palette = {
  star:   ['#ffb000','#ffef75','#be6807'],
  energy: ['#09d6e0','#acffff','#017691'],
  heart:  ['#ff3e53','#ffaca1','#b81a2b']
}

function map(width,height,draw) {
  const c=document.createElement('canvas')
  c.width=width;c.height=height
  draw(c.getContext('2d'))
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace
  return t
}

function letter(){
  const paper=map(384,240,g=>{
    g.fillStyle='#fffbec';g.fillRect(0,0,384,240)
    g.lineWidth=7;g.strokeStyle='#7d6254'
    g.beginPath();g.moveTo(0,233);g.lineTo(192,91);g.lineTo(384,233);g.stroke()
    g.fillStyle='#fffef9'
    g.beginPath();g.moveTo(0,0);g.lineTo(192,145);g.lineTo(384,0);g.fill();g.stroke()
    for(let i=0;i<16;i++){
      g.fillStyle=i%2?'#d94433':'#1668a2'
      g.fillRect(i*24,3,14,7);g.fillRect(i*24,230,14,7)
    }
    g.fillStyle='#bc1b20'
    g.beginPath();g.arc(192,142,24,0,2*Math.PI);g.fill()
    g.fillStyle='#ee4133'
    g.beginPath();g.arc(192,140,17,0,2*Math.PI);g.fill()
  })
  return new T.Mesh(new T.BoxGeometry(.72,.45,.025),new T.MeshBasicMaterial({map:paper}))
}

// Enamel badges float above a matching ring of light. Their silhouettes carry
// the same information as their colours, even at the edge of the screen.
function badge(kind){
  const [ink,highlight,shade]=palette[kind]
  const texture=map(256,256,g=>{
    const disk=(r,c)=>{
      g.fillStyle=c
      g.beginPath();g.arc(128,128,r,0,2*Math.PI);g.fill()
    }
    disk(128,shade)
    const rim=g.createLinearGradient(0,0,135,238)
    rim.addColorStop(0,'#fff');rim.addColorStop(.4,highlight);rim.addColorStop(.7,ink);rim.addColorStop(1,'#fffbd9')
    disk(124,rim);disk(110,shade)
    const core=g.createLinearGradient(40,40,205,225)
    core.addColorStop(0,highlight);core.addColorStop(.4,ink);core.addColorStop(1,shade)
    disk(104,core)
    g.fillStyle='#fff';g.strokeStyle=shade;g.lineWidth=10;g.lineJoin='round'
    g.beginPath()
    if(kind==='star'){
      for(let i=0;i<10;i++){
        const angle=(i/5-.5)*Math.PI,r=i%2?40:85
        g.lineTo(128+Math.cos(angle)*r,128+Math.sin(angle)*r)
      }
    }else if(kind==='heart'){
      g.moveTo(128,201)
      g.bezierCurveTo(87,173,46,134,54,102)
      g.bezierCurveTo(62,65,108,58,128,92)
      g.bezierCurveTo(148,58,194,65,202,102)
      g.bezierCurveTo(210,134,169,173,128,201)
    }else{
      g.moveTo(153,42);g.lineTo(63,143);g.lineTo(119,143)
      g.lineTo(102,215);g.lineTo(193,109);g.lineTo(137,109)
    }
    g.closePath();g.stroke();g.fill()
    g.fillStyle='#ffffff33'
    g.beginPath();g.ellipse(99,66,55,17,-.42,0,Math.PI*2);g.fill()
  })
  const badge=new T.Group()
  const edge=new T.Mesh(new T.CylinderGeometry(.405,.405,.13,32,1,true),
    new T.MeshStandardMaterial({color:ink,metalness:.25,roughness:.34,emissive:shade,emissiveIntensity:.28}))
  edge.rotation.x=Math.PI/2
  const image=new T.Mesh(new T.PlaneGeometry(.82,.82),new T.MeshBasicMaterial({map:texture,alphaTest:.5}))
  image.position.z=.068
  badge.add(edge,image)
  const glow=map(128,128,g=>{
    const grad=g.createRadialGradient(64,64,10,64,64,64)
    grad.addColorStop(0,'#fff');grad.addColorStop(.52,highlight+'80')
    grad.addColorStop(1,ink+'00');g.fillStyle=grad;g.fillRect(0,0,128,128)
  })
  const halo=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,opacity:.66,blending:T.AdditiveBlending,depthWrite:false}))
  halo.scale.setScalar(1.75);halo.position.z=-.12
  const ground=new T.Mesh(new T.RingGeometry(.35,.38,26),new T.MeshBasicMaterial({color:highlight,transparent:true,opacity:.87,depthWrite:false}))
  ground.rotation.x=-Math.PI/2
  ground.position.y=.045
  const light=ground.clone()
  light.geometry=new T.PlaneGeometry(1.45,1.45)
  light.position.y=.04
  light.material=new T.MeshBasicMaterial({map:glow,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false})
  const group=new T.Group()
  group.add(badge,halo,ground,light)
  return group
}

function finishLine(distance){
  const t=map(512,64,g=>{
    for(let i=0;i<16;i++)for(let j=0;j<2;j++){
      g.fillStyle=(i+j)%2?'#fff6dc':'#142b3c'
      g.fillRect(i*32,j*32,32,32)
    }
    g.fillStyle='#ffbc21'
    g.fillRect(0,0,512,4);g.fillRect(0,60,512,4)
  })
  const line=new T.Mesh(new T.PlaneGeometry(8.9,1.1),new T.MeshLambertMaterial({map:t}))
  line.rotation.x=-Math.PI/2
  line.position.set(0,.026,-distance)
  line.receiveShadow=true
  return line
}

// Single draw call for airborne paper scraps, wheel spray, sparks and trails.
// The pool has a hard limit even if many deliveries arrive simultaneously.
function particles(scene,options,low){
  const count=low?56:156
  const pool=Array.from({length:count},()=>({p:new T.Vector3(),v:new T.Vector3(),life:0}))
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({
    transparent:true,depthWrite:false,opacity:.86
  }),count)
  mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.count=0
  scene.add(mesh)
  const obj=new T.Object3D(),color=new T.Color()
  let cursor=0
  function spawn(x,y,z,dx,dy,dz,life,size,kind,ink){
    const piece=pool[cursor++%count]
    piece.p.set(x,y,z);piece.v.set(dx,dy,dz)
    piece.life=piece.total=life
    piece.kind=kind;piece.size=size;piece.ink=ink
    piece.spin=Math.random()*12-6
  }
  function burst(pos,tint,n=20){
    const amount=options.motion?(low?Math.round(.5*n):n):4
    for(let i=0;i<amount;i++){
      const a=i/amount*Math.PI*2,r=1.8+Math.random()*1.7
      spawn(pos.x,pos.y,pos.z,Math.cos(a)*r,1+Math.random()*3,Math.sin(a)*r,
        options.motion?.5+Math.random()*.54:.2,.085+Math.random()*.045,'paper',i%3?tint:0xfffaeb)
    }
  }
  function update(dt){
    mesh.count=0
    for(const piece of pool){
      piece.life-=dt
      if(piece.life<=0)continue
      const {life,total,size,p,v,kind,spin,ink}=piece
      const ratio=life/total,s=size*Math.sqrt(ratio)
      p.addScaledVector(v,dt)
      if(kind==='paper')v.y-=8.8*dt
      if(p.y<.03){piece.life=0;continue}
      obj.position.copy(p)
      if(kind==='spark'){
        obj.rotation.set(0,0,0);obj.scale.set(s,s,s*5.5)
      }else{
        obj.rotation.set(spin*life*2,spin*life,spin*life*.75)
        obj.scale.set(s,s*.52,s*.07)
      }
      obj.updateMatrix()
      mesh.setMatrixAt(mesh.count,obj.matrix)
      mesh.setColorAt(mesh.count++,color.set(ink))
    }
    mesh.instanceMatrix.needsUpdate=true
    if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  }
  return {mesh,spawn,burst,update}
}

// Two tapered ribbons follow the rear axle, not the camera. Drive them by
// travelled distance so a fast turn leaves a curve instead of a straight beam.
function wake(scene){
  const n=14
  const path=Array.from({length:n},()=>new T.Vector3())
  const geometry=new T.BufferGeometry()
  const position=new T.BufferAttribute(new Float32Array(2*2*n*3),3)
  const rgb=new T.BufferAttribute(new Float32Array(2*2*n*3),3)
  const indices=[]
  for(let i=0;i<n;i++){
    const fade=(1-i/(n-1))**2.25
    for(let edge=0;edge<2;edge++){
      const index=i*4+edge*2
      if(i)indices.push(index-4,index-3,index,index-3,index+1,index)
      rgb.setXYZ(index,.01*fade,.03*fade,.1*fade)
      rgb.setXYZ(index+1,.63*fade,.98*fade,fade)
    }
  }
  geometry.setAttribute('position',position.setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('color',rgb)
  geometry.setIndex(indices)
  const material=new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,
    vertexColors:true,blending:T.AdditiveBlending,depthWrite:false,forceSinglePass:true})
  const mesh=new T.Mesh(geometry,material)
  mesh.frustumCulled=false
  mesh.visible=false
  scene.add(mesh)
  const point=new T.Vector3(),up=new T.Vector3(0,1,0)
  let light=0
  function update(dt,hero,active){
    light=T.MathUtils.damp(light,active?.97:0,11,dt)
    const reset=!mesh.visible
    mesh.visible=light>.035
    if(!mesh.visible)return
    point.set(0,.12,.65).applyAxisAngle(up,hero.root.rotation.y).add(hero.root.position)
    if(reset)for(const p of path)p.copy(point)
    // Resample every 12 cm, including when a single frame spans several steps.
    while(point.distanceToSquared(path[1])>.0144){
      const step=.12/point.distanceTo(path[1])
      path.unshift(path.pop())
      path[1].lerpVectors(path[2],point,step)
    }
    path[0].copy(point)
    for(let i=0;i<n;i++){
      const {x,y,z}=path[i],fade=i/(n-1)
      for(let j=0;j<2;j++){
        const side=j?1:-1
        const base=x+side*(.053+fade*.22)
        const offset=side*.112*(1-fade)
        position.setXYZ(i*4+j*2,base+offset,y-.046*fade,z)
        position.setXYZ(i*4+j*2+1,base,y-.07*fade,z)
      }
    }
    position.needsUpdate=true
    material.opacity=light
  }
  return {mesh,update}
}

export function rideFX(stage,config,level,end,options){
  const {scene}=stage
  const low=options.quality==='performance'
  const dust=particles(scene,options,low)
  const trail=wake(scene)
  const envelopes=letter()
  const line=finishLine(end)
  scene.add(line)
  const templates={star:badge('star'),energy:badge('energy'),heart:badge('heart')}
  const bonuses=[],flights=[]
  const world=new T.Vector3()
  let spray=0

  // Short arcs of pickups lead from one side of the street to the other.
  for(let i=0;i<config.count;i+=2){
    const side=(i/2+level)%2?-1:1
    const base=11+i*config.spacing
    const last=['energy','star','heart','energy','heart','star'][i/2%6]
    for(let j=0;j<3;j++){
      const kind=j===2?last:'star'
      const group=templates[kind].clone()
      const x=side*(1.45+j*.59)
      const d=base+j*3.65
      group.position.set(x,0,-d)
      group.visible=false
      scene.add(group)
      bonuses.push({kind,x,d,group})
    }
  }
  function throwLetter(h,isPerfect,origin,arrive){
    const paper=envelopes.clone()
    scene.add(paper)
    const dest=new T.Vector3(h.side*5.14,1.32,-h.d)
    const duration=.25+Math.min(.13,origin.distanceTo(dest)*.008)
    paper.position.copy(origin)
    flights.push({h,paper,origin,dest,duration,isPerfect,arrive,t:0})
  }
  function update(dt,t,d,x,vx,speed,boost,braking,grab){
    const motion=options.motion
    line.visible=end-d<48
    trail.update(dt,stage.hero,boost&&motion)
    for(const item of bonuses){
      if(item.collected)continue
      const distance=item.d-d,{group,kind}=item
      group.visible=distance<39&&distance> -2
      if(!group.visible)continue
      const [coin,glow]=group.children
      coin.position.y=glow.position.y=.85+(motion?.115*Math.sin(3.9*t+item.d):0)
      coin.rotation.set(-.12,motion?.58*Math.sin(2.7*t+item.d):0,motion?.1*Math.cos(2*t+item.d):0)
      if(distance<.88&&distance>-.88&&Math.abs(item.x-x)<.89){
        item.collected=true
        group.visible=false
        world.set(item.x,.85,-item.d)
        dust.burst(world,palette[kind][0],14)
        grab(kind,item.x)
      }
    }
    for(let i=flights.length-1;i>=0;i--){
      const f=flights[i],m=f.paper
      f.t+=dt
      if(f.t<=.11){
        stage.hero.handPosition(f.h.side,f.origin)
        f.origin.x+=f.h.side*.09
        m.position.copy(f.origin)
        m.scale.setScalar(.52+f.t*4.4)
        continue
      }
      const a=Math.min(1,(f.t-.11)/f.duration)
      m.position.lerpVectors(f.origin,f.dest,a)
      m.position.y+=4*a*(1-a)*(f.isPerfect?1.94:1.55)
      m.rotation.set(motion?.16+Math.PI*a*2.35:0,.2*f.h.side,motion?a*f.h.side*3.2:0)
      m.scale.setScalar(1.15-.45*a)
      if(motion&&a<.92){
        const p=m.position
        dust.spawn(p.x,p.y,p.z,-.6*f.h.side,-.4,.15,.23,.076,'paper',f.isPerfect?0x61ffdc:0xffde6b)
      }
      if(a>=1){
        dust.burst(f.dest,f.isPerfect?0x31ffdf:0xffce34,f.isPerfect?29:16)
        m.removeFromParent()
        flights.splice(i,1)
        f.arrive()
      }
    }
    if(motion&&speed>2){
      spray+=dt*(boost?65:braking?38:(level?speed*2.1:0)+Math.abs(vx)*2)
      while(spray>=1){
        spray--
        const sign=Math.random()<.5?-1:1
        const hue=boost?(sign>0?0x80eaff:0xfff9cd):[0xddc9a1,0x92bed7,0xf2f9ff][level]
        dust.spawn(x+.07*sign,.11,-d+.68,vx*.2+sign*Math.random()*1.36,Math.random()*1.14,2,.22,boost?.037:.03,boost?'spark':'paper',hue)
      }
    }
    dust.update(dt)
  }
  function dispose(){
    const assets=new Set()
    for(const obj of [envelopes,line,trail.mesh,dust.mesh,...Object.values(templates)]){
      obj.traverse(n=>{
        // THREE.Sprite uses a shared quad across unrelated scenes.
        if(n.geometry&&!n.isSprite)assets.add(n.geometry)
        if(n.material)assets.add(n.material)
        if(n.material?.map)assets.add(n.material.map)
      })
    }
    for(const a of assets)a.dispose()
    dust.mesh.dispose()
  }
  return {update,throwLetter,burst:dust.burst,dispose}
}
