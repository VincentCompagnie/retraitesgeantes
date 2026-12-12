import * as THREE from 'three'

const PI = Math.PI
const cream = 0xffedc7, stone = 0xd7b691, iron = 0x243e42, glass = 0x294653
const flag = [0x19529e, 0xfff9e6, 0xde3634]
const districts = [
  { walls:[0xf8ce92,0xffe6bb,0xe89a76,0xf5c880,0xe4c3a6], roof:[0xc96139,0xd66f40,0xbc5130], wood:[0x1d7b79,0x457995,0x728a47,0x963c28], lawn:0x9cad52, leaf:[0x669739,0x94b637,0x819c31,0xb7bf38], pitch:.43 },
  { walls:[0xffead2,0xf2ddba,0xf7ebd8,0xdaaa87], roof:[0x48536a,0x394659,0x557180], wood:[0x405e6a,0xb24434,0x3e766b,0x4c683c], lawn:0x7faf4c, leaf:[0x5a932e,0x97be50,0x5d9b40,0x507b38], pitch:.75 },
  { walls:[0xffdba8,0xf4cf9f,0xebbd99,0xffe6bc], roof:[0x774644,0x8c5141,0x584752], wood:[0x6d3e2b,0x305f46,0x85352c,0x613524], lawn:0x9faa54, leaf:[0xe78825,0xda532e,0xbac13c,0xe9a633], pitch:.54 }
]
function noise(seed) {
  return () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296
}

function paint(w,h,draw) {
  const canvas = document.createElement('canvas')
  canvas.width=w; canvas.height=h
  draw(canvas.getContext('2d'), w,h)
  const map=new THREE.CanvasTexture(canvas)
  map.wrapS=map.wrapT=THREE.RepeatWrapping
  map.anisotropy=4
  map.colorSpace=THREE.SRGBColorSpace
  return map
}

// Small, tileable textures. The asphalt, pavement and slate are drawn once per stage.
function streetTexture() {
  const rand=noise(175)
  return paint(1024,1024,(ctx,w,h)=>{
    ctx.fillStyle='#77757a'; ctx.fillRect(0,0,w,h)
    for (let i=0;i<190;i++) {
      const x=rand()*w, y=rand()*h, r=rand()*110+20
      const shade=ctx.createRadialGradient(x,y,0,x,y,r)
      shade.addColorStop(0,rand()<.5?'#20233028':'#bb976520'); shade.addColorStop(1,'#59585400')
      ctx.fillStyle=shade; ctx.fillRect(x-r,y-r,2*r,2*r)
    }
    for (const x of [128,389,635,896]) {
      const g = ctx.createLinearGradient(x-80,0,x+80,0)
      g.addColorStop(0,'#00000000'); g.addColorStop(.5,'#18273620'); g.addColorStop(1,'#00000000')
      ctx.fillStyle=g;ctx.fillRect(x-80,0,160,h)
    }
    for (let i=0;i<12;i++){
      let x=rand()*w,y=rand()*h
      ctx.strokeStyle='#28263960'; ctx.lineWidth=rand()*2+.7; ctx.beginPath();ctx.moveTo(x,y)
      for(let j=0;j<20;j++)ctx.lineTo(x+=rand()*26-15,y+=rand()*27-11)
      ctx.stroke()
    }
    for (const side of [0,1]) {
      ctx.save()
      if (side) {ctx.translate(w,0);ctx.scale(-1,1)}
      ctx.fillStyle='#91877e';ctx.fillRect(0,0,42,h)
      ctx.fillStyle='#474649';ctx.fillRect(41,0,3,h)
      for(let i=0;i<16;i++)ctx.fillRect(0,i*64,41,2)
      ctx.fillStyle='#283037';ctx.fillRect(3,240,32,70)
      for(let i=0;i<9;i++){ctx.fillStyle='#615f5a';ctx.fillRect(3,241+i*8,32,3)}
      let g=ctx.createLinearGradient(0,0,100,0)
      g.addColorStop(0,'#1915269c');g.addColorStop(.16,'#29203244');g.addColorStop(1,'#29253300')
      ctx.fillStyle=g;ctx.fillRect(0,0,100,h)
      ctx.fillStyle='#f0e2c6'
      ctx.fillRect(64,0,10,h)
      ctx.restore()
    }
    ctx.fillStyle='#fff5dc';ctx.fillRect(w/2-9,90,18,259)
    // Worn paint, aggregate in the sun, and scattered gravel.
    const pixels=ctx.getImageData(0,0,w,h)
    for(let i=0;i<pixels.data.length;i+=4){
      const g=(rand()-.5)*43-(rand()>.985 ? 45:0)
      for(let c=0;c<3;c++)pixels.data[i+c]+=g
    }
    ctx.putImageData(pixels,0,0)
  })
}

function roofTexture(level) {
  return paint(512,256,(ctx,w,h)=>{
    const rand=noise(44)
    ctx.fillStyle='#eee';ctx.fillRect(0,0,w,h)
    for(let y=-16;y<h;y+=16)for(let x=((y/16)%2)*8-16;x<w;x+=16) {
      ctx.fillStyle='#888';ctx.fillRect(x,y,16,16)
      const g=ctx.createLinearGradient(x,y,x+16,y)
      const tone=Math.floor(211+rand()*42)
      g.addColorStop(0,`rgb(${tone-35},${tone-35},${tone-35})`)
      g.addColorStop(.4,`rgb(${tone},${tone},${tone})`)
      g.addColorStop(1,level===0?'#aaa':'#ccc')
      ctx.fillStyle=g;ctx.fillRect(x,y+1,15,14)
    }
  })
}

function signsTexture() {
  return paint(1024,1024,(ctx)=>{
    ctx.save()
    ctx.scale(1,.5)
    const labels=['BOULANGERIE','CAFÉ DES SPORTS','LA POSTE','PHARMACIE','MAIRIE','LE PETIT MARCHÉ']
    const palette=['#903220','#145760','#f6ba20','#13865f','#e9d8bd','#d44726']
    for(let i=0;i<labels.length;i++){
      const y=i*128
      ctx.fillStyle=palette[i];ctx.fillRect(0,y,1024,128)
      ctx.fillStyle=ctx.strokeStyle=(i===2||i===4)?'#25435b':'#ffedd1';ctx.lineWidth=3
      ctx.strokeRect(10,y+10,1004,108)
      ctx.font='bold 80px Georgia, serif';ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.fillText(labels[i],512,y+68,940)
    }
    ctx.strokeStyle='#1b3c58';ctx.lineWidth=12
    ctx.fillStyle='#fff4d8';ctx.fillRect(0,768,384,256)
    ctx.strokeRect(7,775,370,242);ctx.beginPath()
    ctx.moveTo(6,775);ctx.lineTo(192,923);ctx.lineTo(377,775);ctx.stroke()
    for (const [x,speed] of [[512,30],[768,50]]){
      ctx.beginPath();ctx.arc(x+128,896,126,0,2*PI);ctx.fillStyle='#fbf1dc';ctx.fill()
      ctx.beginPath();ctx.arc(x+128,896,114,0,2*PI);ctx.strokeStyle='#c32d22';ctx.lineWidth=22;ctx.stroke()
      ctx.font='bold 139px Arial, sans-serif';ctx.fillStyle='#1e2732';ctx.fillText(String(speed),x+128,903)
    }
    ctx.restore()
    const rand=noise(345)
    // Glass, reflected rooftops and curtains.
    for(let i=0;i<4;i++){
      ctx.save()
      ctx.translate(i*256,512)
      ctx.beginPath();ctx.rect(0,0,256,320);ctx.clip()
      const g=ctx.createLinearGradient(0,0,0,320)
      g.addColorStop(0,'#2d4453');g.addColorStop(.4,'#75929c');g.addColorStop(1,'#21333b')
      ctx.fillStyle=g;ctx.fillRect(0,0,256,320)
      for(let j=0;j<3;j++){
        const x=j*118-40,y=112+rand()*65
        ctx.fillStyle='#1f3443a0'
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+52,y-37);ctx.lineTo(x+118,y);ctx.lineTo(x+118,320);ctx.lineTo(x,320);ctx.fill()
        ctx.fillRect(x+6,y-29,13,35)
        ctx.fillStyle='#ffba592e'
        for(let k=0;k<3;k++)ctx.fillRect(x+13+k*33,y+10,20,34)
      }
      if(i<2)for(let k=0;k<2;k++){
        ctx.fillStyle=i?'#fff3c788':'#fcd2ba9e'
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(80,0)
        ctx.bezierCurveTo(75,90,25,156,29,181);ctx.lineTo(54,320);ctx.lineTo(0,320);ctx.fill()
        ctx.translate(256,0);ctx.scale(-1,1)
      }
      ctx.fillStyle='#d5eeff22'
      ctx.beginPath();ctx.moveTo(209,0);ctx.lineTo(261,0);ctx.lineTo(20,320);ctx.lineTo(-42,320);ctx.fill()
      ctx.strokeStyle='#22303b';ctx.lineWidth=12;ctx.strokeRect(0,0,256,320)
      ctx.fillStyle=i===3?'#3c4c51':'#ffecd3'
      ctx.fillRect(123,0,10,320)
      if(i!==3)ctx.fillRect(0,210,256,9)
      ctx.fillRect(0,104,256,9)
      ctx.restore()
    }
    // Warm limestone masonry and individual mortar seams.
    ctx.fillStyle='#887666';ctx.fillRect(0,832,1024,192)
    for(let row=0;row<6;row++){
      let x=-42*rand()
      while(x<1024){
        const w=30+rand()*85
        ctx.fillStyle=['#b79e86','#d7bb9c','#cdb598','#d0b596','#e0c3a3'][Math.floor(rand()*5)]
        ctx.fillRect(x,833+32*row,w-3,30)
        ctx.fillStyle='#fff4c880';ctx.fillRect(x,833+32*row,w-3,3)
        x+=w
      }
    }
    const g=ctx.createLinearGradient(0,832,0,1024)
    g.addColorStop(0,'#412a2280');g.addColorStop(.16,'#412a2200');g.addColorStop(.65,'#35262300');g.addColorStop(1,'#3526236e')
    ctx.fillStyle=g;ctx.fillRect(0,832,1024,192)
  })
}

function primitive(shape,low=0.76,high=1.04){
  shape.computeBoundingBox()
  const p=shape.attributes.position, b=shape.boundingBox
  const colors=[]
  for(let i=0;i<p.count;i++){
    const t=(p.getY(i)-b.min.y)/(b.max.y-b.min.y)
    const v=low+(high-low)*t
    colors.push(v,v,v)
  }
  shape.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  return shape
}

export function createVillage(scene, houses, level, endDist) {
  const style=districts[level]||districts[0]
  const random=noise(713+17*level)
  const choose=a=>a[Math.floor(random()*a.length)]
  const range=(a,b)=>a+(b-a)*random()
  const root=new THREE.Group()
  root.name='Village';scene.add(root)
  const asphalt=streetTexture(), tile=roofTexture(level), signs=signsTexture()
  const lambert=new THREE.MeshLambertMaterial({vertexColors:true})
  const roofMat=new THREE.MeshLambertMaterial({vertexColors:true,map:tile})
  const signMat=new THREE.MeshLambertMaterial({map:signs,side:THREE.DoubleSide,alphaTest:.5})
  const roadMat=new THREE.MeshLambertMaterial({map:asphalt})
  const aoMat=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide})
  const wedge = new THREE.Shape()
  wedge.moveTo(-.5,0);wedge.lineTo(.5,0);wedge.lineTo(0,1);wedge.closePath()
  const shapes = {
    block: primitive(new THREE.BoxGeometry()),
    roof: primitive(new THREE.BoxGeometry()),
    gable: primitive(new THREE.ExtrudeGeometry(wedge,{bevelEnabled:false,depth:1}).translate(0,0,-.5)),
    log: primitive(new THREE.CylinderGeometry(.42,.5,1,7)),
    point: primitive(new THREE.ConeGeometry(.5,1,7),.59,1.14),
    leaf: primitive(new THREE.IcosahedronGeometry(.5,0),.44,1.18),
    globe: primitive(new THREE.IcosahedronGeometry(.5,1),.5,1.12)
  }
  const chunks=new Map()
  const color=new THREE.Color(), matrix=new THREE.Matrix4()
  const quat=new THREE.Quaternion(), angles=new THREE.Euler()
  const from=new THREE.Vector3(), to=new THREE.Vector3(), up=new THREE.Vector3(0,1,0)

  function section(z) {
    const n=Math.floor(-z/25)
    if(!chunks.has(n)) chunks.set(n,{n,items:{},verts:[],uv:[],ao:[],alpha:[],group:new THREE.Group()})
    return chunks.get(n)
  }
  function place(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    const {items}=section(z)
    const base=items[shape]??={positions:[],colors:[],details:{positions:[],colors:[]}}
    const small=Math.max(w,h,d)<.47 || (Math.min(w,h,d)<.105 && Math.max(w,h,d)<2.5) || (Math.abs(x)>14&&shape==='leaf')
    const batch=small?base.details:base
    if (rx!==null)quat.setFromEuler(angles.set(rx,ry,rz))
    matrix.compose(from.set(x,y,z),quat,to.set(w,h,d))
    matrix.toArray(batch.positions,batch.positions.length)
    color.set(c).toArray(batch.colors,batch.colors.length)
  }
  const box=(...args)=>place('block',...args)
  const leaf=(...args)=>place('leaf',...args)
  const globe=(...args)=>place('globe',...args)
  function beam(c,x,y,z,x2,y2,z2,w,shape='log'){
    to.set(x2-x,y2-y,z2-z)
    const len=to.length()
    quat.setFromUnitVectors(up,to.normalize())
    place(shape,c,(x+x2)/2,(y+y2)/2,(z+z2)/2,w,len,w,null)
  }
  function contact(x,y,z,w,d){
    const {ao,alpha}=section(z)
    for(let i=0;i<10;i++){
      const a=i*PI/5,b=(i+1)*PI/5
      ao.push(x,y,z,x+w*Math.cos(a),y,z+d*Math.sin(a), x+w*Math.cos(b),y,z+d*Math.sin(b))
      alpha.push(.024,.012,.02,.55, 0,0,0,0, 0,0,0,0)
    }
  }
  // One shared atlas for signs, windows and stone walls.
  function sign(id,x,y,z,w,h,side=0) {
    const {verts,uv}=section(z)
    const a=side?0:w/2, b=side*w/2
    let l=id<=6 ? 0:(id===7?.5:.75), r=id<6 ? 1:(id===6?.375:l+.25)
    let v=id<6?1-id/16:.625,u=id<6?v-.0625:.5
    if(id>=9){ l=(id-9)/4;r=l+.25;v=.5;u=.1875 }
    if(id===13){l=0;r=1;v=.1875;u=0}
    l+=.002;r-=.002;u+=.002;v-=.002
    const ul=[x-a,y+h/2,z-b],ur=[x+a,y+h/2,z+b],ll=[x-a,y-h/2,z-b],lr=[x+a,y-h/2,z+b]
    verts.push(...ll,...lr,...ul,...ul,...lr,...ur)
    uv.push(l,u,r,u,l,v,l,v,r,u,r,v)
  }

  const roadLength=endDist+150
  asphalt.repeat.set(1,roadLength/12)
  const road=new THREE.Mesh(new THREE.PlaneGeometry(9,roadLength).rotateX(-PI/2),roadMat)
  road.receiveShadow=true
  road.position.z=20-roadLength/2
  root.add(road)
  for(let z=20;z>20-roadLength;z-=12) {
    box(style.lawn,0,-.14,z-6,100,.25,12)
    for(const s of [-1,1]){
      box(0xc9bbab,s*5.61,.045,z-6,1.8,.14,12)
      for(let i=0;i<10;i++){
        box(choose([0xdcd2bc,0xe1d6c3,0xe9dfca]),s*4.61,.055,z-1.2*i-.6,.22,.15,1.185)
        box(choose([0xd6cbb7,0xd3c5af,0xd0c2ae]),s*5.61,.118,z-1.2*i-.6,1.78,.018,1.187)
      }
    }
  }
  for(let d=18;d<endDist+70;d+=72) {
    for(let i=-4;i<=4;i++) box(0xffefd7,i*.91,.003,-d,.53,.003,2.4)
    for(const s of [-1,1]){
      const close=houses.some(h=>h.side===s&&Math.abs(h.d-d+2.7)<2.35)
      const x=s*5, z=-d+(close?5.4:2.7)
      contact(x,.132,z,.39,.45)
      place('log',iron,x,1.25,z,.067,2.5,.067)
      sign(level===2?8:7,x,2.35,z+.055,.69,.69)
      sign(level===2?8:7,x,2.35,z-.055,-.69,.69)
    }
  }

  function tree(x,z,size,species=0) {
    const y=size*3.4, trunk=0x775033
    if(Math.abs(x)<15)contact(x,-.007,z,size*1.6,size*1.7)
    if(species===1 || species===2){
      const w=size*(species===1 ? 1.65:3.3)
      place('log',trunk,x,y*.43,z,.37*size,y*.86,.37*size)
      if(species===1) {
        globe(0x375934,x,y*1.04,z,w,y*1.9,w)
        place('point',0x446930,x,1.65*y,z,w*.77,y*1.15,w*.77)
      } else {
        for(let i=0;i<4;i++)place('point',[0x214a3a,0x2d5943,0x346443,0x47754f][i],x,y*(.7+i*.37),z,w*(1-.15*i),y*(.95-i*.04),w*(1-.15*i),0,i*.71)
      }
      return
    }
    place('log',trunk,x,y*.46,z,.45*size,y*.92,.45*size)
    const c=choose(style.leaf)
    globe(c,x,y*1.42,z,3.8*size,4*size,4*size)
    for(let i=0;i<8;i++){
      const dx=Math.cos(i*2.39)*size,dz=Math.sin(i*2.39)*size
      const h=y*range(.92,1.49)
      if(i<4)beam(trunk,x,y*.46,z,x+dx*1.65,h,z+dz*1.65,.21*size)
      const r=range(1.7,2.7)*size
      leaf(i%4?c:choose(style.leaf),x+dx*1.63,h,z+dz*1.63,r,r*range(.85,1.35),r,0,i)
    }
  }

  function lantern(side,z) {
    const x=side*4.95
    contact(x,.132,z,.55,.69)
    for(const [h,w,y] of [[.14,.42,.19],[.62,.26,.56],[.23,.32,.95],[3.32,.12,2.65],[.14,.24,4.31],[.09,.64,4.48]])
      place('log',iron,x,y,z,w,h,w)
    box(0xffe3a0,x,4.82,z,.39,.61,.39)
    for(const a of [-1,1])for(const b of [-1,1])box(iron,x+a*.208,4.82,z+b*.208,.045,.61,.045)
    box(iron,x,5.13,z,.59,.08,.59)
    place('point',iron,x,5.32,z,.91,.35,.91)
    globe(iron,x,5.54,z,.14,.17,.14)
  }

  function flowers(x,y,z,side=1,length=1.2) {
    box(0x486828,x,y,z,.32,.15,length)
    const c=choose([0xe32f34,0xff4890,0xffed7c,0xa977df,0xe7421b])
    const count=Math.ceil(length*5)
    for(let i=0;i<count;i++) {
      leaf(i%4?c:cream,x-side*range(.03,.16),y+range(.04,.18),z+length*((i+.5)/count-.5),.22,.2,.24)
    }
  }

  function mailbox(side,z){
    const x=side*5.45
    contact(x,.132,z,.6,.77)
    place('log',iron,x,.55,z,.11,.88,.11)
    place('log',0x354752,x,.2,z,.24,.14,.24)
    box(0xd68415,x,1.13,z,.57,.53,.74)
    box(0xffbf15,x,1.17,z,.62,.49,.79)
    box(0xffce29,x,1.44,z,.69,.09,.86)
    box(0x282e40,x-side*.321,1.31,z,.028,.064,.56)
    sign(6,x-side*.33,1.099,z,.35,.22,side)
    sign(6,x,1.16,z+.401,.37,.24)
  }

  function windows(side,front,z,y,wood,garden) {
    const face=(depth,h,u,w,t,r,c)=>box(c,side*(front-depth),y+h,z+u,r,t,w)
    face(.02,.05,0,1.53,1.99,.16,cream)
    sign(choose([9,10,11]),side*(front-.124),y+.02,z,1.23,1.75,side)
    for(const s of [-1,1]){
      face(.14,.02,1.018*s,.553,1.78,.1,wood)
      for(const h of [-.61,.61])face(.205,h,1.018*s,.55,.09,.04,wood)
      face(.23,.48,.86*s,.19,.04,.034,iron)
    }
    face(.11,-.93,0,1.67,.156,.43,stone)
    if(garden){
      face(.36,-.74,0,1.3,.28,.3,0xa74c2e)
      flowers(side*(front-.37),y-.56,z,side)
    }
  }

  function flagpole(side,x,y,z){
    const dx=x-side*1.85
    beam(iron,x,y,z,dx,y+1.3,z,.065)
    globe(0xfac450,dx,y+1.3,z,.11,.11,.11)
    for(let i=0;i<3;i++){
      box(flag[i],dx+side*i*.371,y+.72-i*.16,z+Math.sin(i*1.68)*.08,.385,1.02,.054,0,.26*Math.cos(i*1.74)*side,-side*.19)
    }
  }

  function house(side,z,length,target,shop=-1) {
    const x=shop>=0?6.84:range(8.7,11.8)
    const w=Math.min(length-.46,shop>=0?11:range(7.5,9.5))
    const depth=range(5.4,7.3), mid=side*(x+depth*.5)
    const floors=shop>=0&&random()>.55?3:2, eave=floors*3.12+.27
    const wall=choose(style.walls), wood=choose(style.wood), roof=choose(style.roof)
    const peak=depth*.5*style.pitch
    const angle=Math.atan(style.pitch)
    const half=depth*.5+.53
    box(wall,mid,eave*.5,z,depth,eave,w)
    box(stone,mid,.26,z,depth+.11,.53,w+.11)
    place('gable',wall,mid,eave,z,depth,peak,w)
    const dark=level===1?0x543b32:level===2?0x683729:0xd9b48c
    box(dark,mid,eave-.07,z,depth+.28,.18,w+.27)
    for(const s of [-1,1]) {
      const sx=mid+s*half*.5
      box(dark,side*(x-.05),eave*.5,z+s*(w/2-.155),.2,eave,.32)
      place('roof',roof,sx,eave+peak+.13-half*.5*style.pitch,z,half/Math.cos(angle),.19,w+.76,0,0,-s*angle)
      box(dark,mid+s*(half-.13),eave-.148,z,.205,.26,w+.76)
      if(level===1){
        box(dark,side*(x-.12),4.82,z+s*w*.184,.17,3.14,.16)
        beam(dark,mid,eave+peak,z+w/2+.03,mid+s*depth*.47,eave,z+w/2+.03,.17,'block')
        for(let i=1;i<5;i++){
          const len=peak*(1-i/5)
          box(dark,mid+s*i*depth*.1,eave+len/2,z+w/2+.035,.1,len,.09)
        }
      }
    }
    box(roof,mid,eave+peak+.21,z,.24,.23,w+.93)
    const cz=z+w*.26
    box(stone,mid+.53,eave+peak+.28,cz,.69,1.44,.78)
    box(roof,mid+.53,eave+peak+.93,cz,.77,.17,.91)
    for(const s of [-1,1])place('log',0xa65333,mid+.53,eave+peak+1.17,cz+s*.23,.26,.38,.26)

    const bays=w>8?3:2
    for(let f=0;f<floors;f++){
      if(f>0)box(dark,mid,f*3.12+.15,z,depth+.21,.13,w+.22)
      for(let i=0;i<bays;i++) {
        const offset=(i-(bays-1)/2)*(w-.18)/bays
        if(f===0&&(shop>=0||bays===2||Math.abs(offset)<1.9))continue
        windows(side,x,z+offset,1.79+3.12*f,wood,random()>.58)
      }
      if(f===0&&bays===2&&shop<0) windows(side,x,z-w*.295,1.79,wood,false)
      // Windows on the gable that faces the approaching player.
      for(const s of [-1,1]){
        const xx=mid+depth*.24*s, yy=1.8+3.12*f, zz=z+w*.5
        box(cream,xx,yy,zz,1.47,1.92,.17)
        sign(9+f,xx,yy,zz+.1,1.2,1.69)
        for(const a of [-1,1])box(wood,xx+a*.976,yy,zz+.104,.51,1.76,.095)
        box(stone,xx,yy-.96,zz+.17,1.62,.145,.45)
      }
    }
    if(level===2) {
      const bx=side*(x-.59)
      box(dark,bx,3.37,z,1.51,.18,w-.5)
      box(dark,side*(x-1.28),4.4,z,.15,.13,w-.5)
      for(let i=-w/2+.34;i<w/2-.24;i+=.28)box(dark,side*(x-1.28),3.88,z+i,.118,1,.142)
    }
    const bx=side*(x-.11)
    if(shop>=0) {
      box(wood,bx,1.49,z,.35,2.94,w-.46)
      for(const s of [-1,1]){
        sign(12,side*(x-.32),1.52,z+s*w*.275,w*.307,1.87,side)
      }
      sign(shop,side*(x-.33),3.06,z,4.65,.58,side)
      if(shop===4)flagpole(side,side*x,3.7,z)
      else for(let j=0;j<16;j++){
        const color=j%2 ? cream : [0xc1442c,0x177373,0xe7a11a,0x318d5a,null,0xd83429][shop]
        box(color,side*(x-.881),2.56,z+(j-7.5)*(w-.55)/16,1.5,.12,(w-.55)/16,0,0,.27*side)
        box(color,side*(x-1.6),2.27,z+(j-7.5)*(w-.55)/16,.077,.238,(w-.55)/16)
      }
    }
    const dx=shop<0?.29:.42
    box(cream,bx,1.45,z,.46,2.8,1.94)
    box(wood,side*(x-dx-.08),1.37,z,.19,2.65,1.56)
    for (const s of [-1,1]) {
      box(glass,side*(x-dx-.19),1.93,z+s*.299,.07,.85,.474)
      box(wood,side*(x-dx-.19),.8,z+s*.319,.08,.87,.52)
    }
    globe(0xffc553,side*(x-dx-.32),1.21,z+.52,.16,.16,.16)
    if(shop<0) {
      box(0xdcc6ac,side*((x+6.49)*.5),.059,z,x-6.49,.12,1.8)
      for (const s of [-1,1]){
        const len=w/2-1.19, pos=z+s*(len/2+1.17)
        box(0xc7a883,side*6.75,.4,pos,.47,.85,len)
        sign(13,side*6.504,.44,pos,len,.755,side)
        contact(side*6.5,.131,pos,.53,len*.71)
        box(cream,side*6.75,.85,pos,.59,.115,len+.06)
        box(stone,side*6.75,.66,z+s*1.15,.54,1.34,.49)
        box(cream,side*6.75,1.32,z+s*1.15,.61,.11,.62)
        if(random()>.42)flowers(side*6.74,1,pos,side,len-.27)
        if(random()>.47)box(0x588337,side*7.33,.68,pos,.83,1.34,len-.21)
      }
    }
    if (target)mailbox(side,z)
    tree(side*range(7.4,9.4),z+length/2-.14,range(.85,1.5),random()<.58?0:(level===0?1:level===2?2:0))
  }

  function belfry(x,z){
    const wall=0xe9c999, roof=level===0?0xa94427:0x3e4c66
    box(wall,x,6.65,z,5.3,13.3,5.3)
    box(cream,x,13.32,z,5.58,.39,5.58)
    for(const s of [-1,1]) {
      box(stone,x+s*2.52,6.59,z+2.52,.62,13,.62)
      box(stone,x+s*2.52,6.59,z-2.52,.62,13,.62)
      box(iron,x+s*.84,11.39,z+2.663,.92,2.38,.13)
      box(iron,x+2.66*s,11.39,z,.13,2.38,1.42)
      for(let j=0;j<6;j++)box(0x443336,x+s*.84,10.36+.36*j,z+2.751,.94,.13,.08)
    }
    place('log',iron,x,8.24,z+2.7,2.52,.2,2.52,PI/2)
    place('log',cream,x,8.24,z+2.83,2.24,.15,2.24,PI/2)
    beam(iron,x,8.24,z+2.93,x+.56,8.68,z+2.93,.115)
    beam(iron,x,8.24,z+2.93,x-.71,8.7,z+2.93,.12)
    box(stone,x,9.78,z,5.82,.38,5.82)
    place('point',roof,x,17.42,z,7.77,8.24,7.77)
    globe(0xefa749,x,21.5,z,.34,.34,.34)
    beam(iron,x,21.58,z,x,22.94,z,.112)
    beam(iron,x-.43,22.49,z,x+.43,22.49,z,.13)
  }

  const shops=[]
  function storefront(d){
    if(random()>.56)return -1
    const available=[0,1,2,3,5].filter(id=>!shops.some(entry=>entry.id===id&&Math.abs(entry.d-d)<82))
    if(!available.length)return -1
    const id=choose(available)
    shops.push({id,d})
    return id
  }
  for(const s of [-1,1]) {
    const targets=houses.filter(h=>h.side===s).map(h=>h.d).sort((a,b)=>a-b)
    const free=(d,gap)=>targets.every(t=>Math.abs(t-d)>gap)
    let start=-13
    for(const target of [...targets,endDist+31]){
      const gap=target-5.3-start
      if(gap>7.7) {
        const n=Math.max(1,Math.floor((gap+1.6)/10)), len=gap/n
        for(let i=0;i<n;i++) {
          const d=start+len*(i+.5)
          if(random()<.18){
            for(let j=0;j<5;j++)tree(s*range(9,14),-d+range(-len*.48,len*.48),range(.8,1.48),level===2?2:0)
          }else{
            house(s,-d,len,false,storefront(d))
          }
        }
      }
      if(target<=endDist) house(s,-target,10.6,true)
      start=target+5.3
    }
    for (let d=6;d<endDist+22;d+=21) {
      if(!free(d,1.55)) d+=3
      if(Math.abs((d-15.3+36)%72-36)>1.3)lantern(s,-d)
    }
    for(let d=-8;d<endDist+100;d+=8.5) {
      const species=level===2?2:0
      tree(s*range(17,26),-d,range(1.15,2.3),species)
      place('globe',choose(style.leaf),s*range(35,44),.5,-d,21,range(8,21),23)
    }
  }

  function garland(d) {
    const z=-d
    for(const s of [-1,1])place('log',iron,s*4.85,3.54,z,.09,7,.09)
    const y=x=>5.9+1.12*(x/4.85)**2
    for(let i=0;i<19;i++){
      const x=-4.85+9.7*i/19, end=x+9.7/19
      beam(iron,x,y(x),z,end,y(end),z,.028)
      place('gable',flag[i%3],(x+end)/2,(y(x)+y(end))/2,z,.385,.48,.035,0,.25*Math.sin(i),PI)
    }
  }
  for(let d=20;d<endDist-24;d+=71) {
    const close=houses.find(h=>Math.abs(h.d-d)<3.7)
    garland(close?close.d-4:d)
  }
  garland(endDist)
  belfry(-11,-68)
  belfry(9,-endDist-21)
  const townZ=-endDist-27
  box(0xe4c097,0,4,townZ,17,8,7)
  box(cream,0,8.14,townZ,17.6,.33,7.42)
  place('gable',0xd1a87c,0,8.27,townZ,17.75,3.24,7.42)
  box(iron,0,2.51,townZ+3.51,3.2,5,.25)
  sign(4,0,6.6,townZ+3.65,5.2,.83)
  for(const s of [-1,1]){
    flagpole(s,s*2.9,6.28,townZ+4.41)
    for(let i=0;i<3;i++){
      const x=s*(3.25+2.24*i)
      place('log',cream,x,3.9,townZ+4.3,.77,7.74,.77)
      box(glass,x,4.27,townZ+3.57,1.45,3.65,.18)
    }
  }

  // Reuse a handful of primitive meshes across the entire route. Chunk-level visibility
  // also bounds the shadow work on mobile, independent of the total length of a round.
  for(const chunk of chunks.values()){
    const {items,group,verts,uv,ao,alpha}=chunk
    root.add(group)
    for(const [kind,batch] of Object.entries(items)) {
      const positions=batch.positions.concat(batch.details.positions)
      const m=new THREE.InstancedMesh(shapes[kind],kind==='roof'?roofMat:lambert,positions.length/16)
      m.instanceMatrix.array.set(positions)
      m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(batch.colors.concat(batch.details.colors)),3)
      m.userData.coarse=batch.positions.length/16
      m.computeBoundingSphere()
      m.castShadow=true;m.receiveShadow=true
      group.add(m)
    }
    if(verts.length) {
      const geo=new THREE.BufferGeometry()
      geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3))
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
      geo.computeVertexNormals()
      const m=new THREE.Mesh(geo,signMat);m.receiveShadow=true
      group.add(m)
    }
    if(ao.length) {
      const geo=new THREE.BufferGeometry()
      geo.setAttribute('position',new THREE.Float32BufferAttribute(ao,3))
      geo.setAttribute('color',new THREE.Float32BufferAttribute(alpha,4))
      group.add(new THREE.Mesh(geo,aoMat))
    }
    chunk.items=chunk.verts=chunk.uv=chunk.ao=chunk.alpha=null
  }

  // Distant hills beyond the fog. Keep them on the horizon as the cyclist moves.
  const skyline=new THREE.Group()
  root.add(skyline)
  const hillsGeo=new THREE.BufferGeometry(), positions=[], shades=[]
  for(let i=0;i<3;i++) {
    const base=level===2?[15,10,5][i]:[7.5,4.8,3.5][i]
    const tint=new THREE.Color([0xb0bec1,0x97a8a4,0x939e8b][i])
    const ridge=[]
    for(let j=-60;j<=60;j++){
      const h=base*(1+.2*Math.sin(j*.42+i)+.13*random())
      ridge.push([j*1.65+.71*random(),h,-98+8*i])
    }
    for(let j=0;j<ridge.length-1;j++){
      const [x,y,z]=ridge[j],[x2,y2]=ridge[j+1]
      positions.push(x,y,z,x2,y2,z,x,-1,z, x2,y2,z,x2,-1,z,x,-1,z)
      const snow=level===2&&i===0?new THREE.Color(0xfff2d9):tint
      const bottom=new THREE.Color(0xffe6c6)
      for(const c of [snow,snow,bottom,snow,bottom,bottom])shades.push(c.r,c.g,c.b)
    }
  }
  hillsGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  hillsGeo.setAttribute('color',new THREE.Float32BufferAttribute(shades,3))
  const hillsMat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,vertexColors:true,fog:false})
  skyline.add(new THREE.Mesh(hillsGeo,hillsMat))

  function update(distance) {
    skyline.position.z=-distance
    for(const {n,group} of chunks.values()){
      group.visible=n*25<distance+99&&(n+1)*25>distance-10
      if(!group.visible)continue
      const near=n*25<distance+45
      for(const m of group.children) {
        if(m.isInstancedMesh)m.count=near?m.instanceMatrix.count:m.userData.coarse
        if(m.material===aoMat)m.visible=near
      }
    }
  }
  update(0)
  return {
    update,
    dispose(){
      root.removeFromParent()
      root.traverse(obj=>{
        if(obj.isInstancedMesh)obj.dispose()
        else if(obj.isMesh)obj.geometry.dispose()
      })
      for(const res of [...Object.values(shapes),lambert,roofMat,signMat,roadMat,aoMat,hillsMat,asphalt,tile,signs])res.dispose()
    }
  }
}
