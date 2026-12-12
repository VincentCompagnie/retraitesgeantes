import * as THREE from 'three'

const pi = Math.PI
const red=0xdd4137, blue=0x1558aa, cream=0xffefcf, iron=0x233d48, gold=0xf2a622, white=0xfffcf4
const styles=[
  {grass:'#85af52', leaf:[0x529039,0x78ae45,0x80a939], bloom:[0x9d73dc,0xfe638b,0xffd351], roof:0xce6533},
  {grass:'#71a752', leaf:[0x498839,0x639b36,0x599838], bloom:[white,0xf0493e,0xffc634], roof:0x3e5164},
  {grass:'#a2ac5d', leaf:[0xeda02f,0xdb642a,0x366946], bloom:[0xff9644,0xc43d27,0xffdb55], roof:0x8e4840}
]

function canvas(width,height){
  const c=document.createElement('canvas')
  c.width=width;c.height=height
  return c.getContext('2d')
}

// Coordinates in the painted ground texture match world metres. Keep the edges
// continuous around bends so every unit follows one legible path to the town hall.
function garden(style,rand) {
  const ctx=canvas(2048,1536)
  ctx.translate(1024,768)
  ctx.scale(2048/68,2048/68)
  ctx.fillStyle=style.grass;ctx.fillRect(-34,-25.5,68,51)
  ctx.save()
  ctx.rotate(-.43)
  ctx.fillStyle='#fffb8a12'
  for(let x=-42;x<42;x+=3.4)ctx.fillRect(x,-42,1.7,84)
  ctx.restore()
  for(let i=0;i<16000;i++){
    const x=rand()*44-22,z=rand()*26-13
    ctx.fillStyle=rand()<.48?'#3a671e38':'#fff79f36'
    ctx.fillRect(x,z,.02+rand()*.1,.02+rand()*.05)
  }
  for(let i=0;i<270;i++){
    const x=rand()*40-20,z=rand()*23-11.5
    ctx.fillStyle=rand()<.58?'#fff5b293':'#355d2368'
    for(let j=0;j<4;j++)ctx.fillRect(x+rand()*.36,z+rand()*.32,.06,.049)
  }
  const route=new Path2D()
  route.moveTo(-34,-6)
  route.arcTo(7,-6,7,0,1.15)
  route.arcTo(7,0,-9,0,1.15)
  route.arcTo(-9,0,-9,6,1.15)
  route.arcTo(-9,6,10,6,1.15)
  route.lineTo(13,6)
  const stroke=(color,width)=>{
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(route)
  }
  stroke('#375a2530',3.09)
  stroke('#36552870',2.93)
  stroke('#765d4a',2.71)
  ctx.setLineDash([.44,.031])
  stroke('#f6d5a5',2.66)
  ctx.setLineDash([])
  stroke('#9d754a',2.39)
  const pave=canvas(384,384)
  pave.fillStyle='#cea572';pave.fillRect(0,0,384,384)
  for(let j=0;j<24;j++)for(let i=-1;i<12;i++){
    const x=32*i+(j%2)*16
    pave.fillStyle=['#e5bf8b','#eec894','#e8c490','#f2d09a','#eaca9f'][Math.floor(rand()*5)]
    pave.beginPath();pave.roundRect(x,16*j,31,15,2);pave.fill()
  }
  const pattern=ctx.createPattern(pave.canvas,'repeat')
  pattern.setTransform(new DOMMatrix().scale(1/58))
  stroke(pattern,2.32)
  stroke('#ffdcad54',2.06)
  stroke('#ffe1ac47',1.72)
  stroke('#fff2d081',1.1)
  for(const [x,z,a] of [[-13,-6,0],[-5,-6,0],[3,-6,0],[7,-3,pi/2],[2,0,pi],[-5.5,0,pi],[-9,3,pi/2],[-4,6,0],[4,6,0]]){
    ctx.save();ctx.translate(x,z);ctx.rotate(a)
    for(const dx of [-.22,.16]){
      ctx.beginPath();ctx.moveTo(dx-.14,-.38);ctx.lineTo(dx+.18,0);ctx.lineTo(dx-.14,.38)
      ctx.strokeStyle='#a56b368c';ctx.lineWidth=.138;ctx.stroke()
    }
    ctx.restore()
  }
  return ctx
}

export function createPlaza(scene, level=0) {
  const style=styles[level]||styles[0]
  let seed=341+level*111
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
  const choose=a=>a[Math.floor(rand()*a.length)]
  const root=new THREE.Group()
  root.name='Place de la mairie'
  scene.add(root)
  const ground=garden(style,rand)
  const wedge=new THREE.Shape()
  wedge.moveTo(-.5,0);wedge.lineTo(.5,0);wedge.lineTo(0,1);wedge.closePath()
  const primitives={
    box:new THREE.BoxGeometry(),
    round:new THREE.CylinderGeometry(.5,.5,1,16),
    pine:new THREE.ConeGeometry(.5,1,8),
    dome:new THREE.IcosahedronGeometry(.5,1),
    bud:new THREE.IcosahedronGeometry(.5,0),
    pediment:new THREE.ExtrudeGeometry(wedge,{bevelEnabled:false,depth:1}).translate(0,0,-.5),
  }
  const batches={}
  for(const [name,geo] of Object.entries(primitives)){
    const pos=geo.attributes.position, colors=[]
    const foliage=['dome','bud','pine'].includes(name)
    for(let i=0;i<pos.count;i++){
      const v=foliage?.79+pos.getY(i)*.78:.88+pos.getY(i)*.26
      colors.push(v,v,v)
    }
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
    batches[name]={matrix:[],color:[]}
  }
  const dummy=new THREE.Object3D(), tint=new THREE.Color()
  function place(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz)
    dummy.updateMatrix()
    const batch=batches[shape]
    dummy.matrix.toArray(batch.matrix,batch.matrix.length)
    tint.set(c).toArray(batch.color,batch.color.length)
  }
  const box=(...args)=>place('box',...args)
  const disk=(c,x,y,z,d,h)=>place('round',c,x,y,z,d,h,d)
  const bud=(...args)=>place('bud',...args)
  const globe=(...args)=>place('dome',...args)
  const ao=(x,z,w,d)=>{
    ground.save();ground.translate(x,z);ground.scale(w,d)
    const shade=ground.createRadialGradient(0,0,0,0,0,1)
    shade.addColorStop(0,'#1b28159f');shade.addColorStop(.51,'#1b281550');shade.addColorStop(1,'#1b281500')
    ground.fillStyle=shade;ground.fillRect(-1,-1,2,2);ground.restore()
  }
  const textures=[],materials=[]
  function panel(ctx,x,y,z,w,h,tilt=0) {
    const map=new THREE.CanvasTexture(ctx.canvas)
    map.colorSpace=THREE.SRGBColorSpace
    map.anisotropy=4
    textures.push(map)
    const mat=new THREE.MeshLambertMaterial({map})
    materials.push(mat)
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat)
    m.position.set(x,y,z);m.rotation.x=tilt;m.receiveShadow=true
    root.add(m)
    return m
  }

  function planter(x,z,w,h=.41){
    ao(x,z,w*.77,.68)
    box(0xc39561,x,.14,z,w,.24,.64)
    box(cream,x,.26,z,w+.055,.125,.68)
    box(0x35722d,x,.33,z,w-.093,.2,.52)
    const color=choose(style.bloom)
    for(let i=0;i<w*4;i++) {
      const px=x-w*.5+.15+i*.244
      bud(i%3?color:choose(style.bloom),px,h+.07+rand()*.11,z+rand()*.22-.13,.295,.25,.31)
    }
  }

  function bench(x,z) {
    ao(x,z,1.4,.63)
    for(const s of [-1,1]){
      box(iron,x+s*.73,.285,z,.13,.56,.48)
      box(iron,x+s*.73,.56,z-.26,.11,.93,.1,-.12)
    }
    for(let i=0;i<3;i++)box(0xb7602c,x,.51,z+(i-1)*.201,1.97,.115,.18)
    for(let i=0;i<2;i++)box(0xc87431,x,.78+i*.24,z-.31-.034*i,1.97,.202,.095,-.12)
  }

  function hedge(x,z,w,d,h=.64){
    ao(x,z,w*.73,d*.88)
    box(0x387339,x,h*.48,z,w,h,d)
    box(0x609734,x,h,z,w+.04,.18,d+.04)
    const count=Math.ceil(Math.max(w,d)*1.6)
    for(let i=0;i<count;i++){
      const k=(i+.5)/count-.5
      bud(i%2?0x52953b:0x65a048,x+(w>d?w*k:0),h+.09,z+(w>d?0:d*k),.72,.47,.74)
    }
  }

  function tree(x,z,size,pine=false){
    ao(x,z,2.06*size,1.83*size)
    disk(0x68462c,x,1.05*size,z,.49*size,2.12*size)
    if(pine){
      for(let j=0;j<3;j++){
        const w=(2.88-.56*j)*size
        place('pine',[0x295a3a,0x396c42,0x4c8246][j],x,(1.8+j*.92)*size,z,w,size*2.15,w,0,j*.63)
      }
    } else {
      const c=choose(style.leaf)
      globe(c,x,2.76*size,z,2.84*size,3.2*size,2.82*size)
      for(let i=0;i<5;i++){
        const a=i*2*pi/5,r=(1.68+rand()*.42)*size
        bud(i===0?choose(style.leaf):c,x+Math.cos(a)*size,2.22*size+rand()*.58,z+Math.sin(a)*size,r,r,r,0,a)
      }
    }
  }

  function fountain(x,z,r){
    ao(x,z,r*1.41,r*1.39)
    disk(0xaa825c,x,.17,z,r*2,.29)
    disk(cream,x,.4,z,r*2.03,.22)
    disk(0x0b8994,x,.517,z,r*1.72,.053)
    disk(0x37c7ca,x,.552,z,r*1.64,.033)
    for(const [h,w,d] of [[.72,.64,.36],[1.13,.37,.75],[1.52,1.43,.2],[1.86,.22,.59]])disk(cream,x,h,z,w,d)
    disk(0x42c7d2,x,1.64,z,1.22,.061)
    globe(gold,x,2.15,z,.36,.33,.36)
    for(let i=0;i<8;i++){
      const a=i*pi/4
      for(let j=0;j<5;j++){
        const k=.48+(j+1)*.115
        bud(0xaffeef,x+Math.sin(a)*k,1.77-j*j*.064,z+Math.cos(a)*k,.101,.14+j*.088,.101)
      }
      globe(0x96ebe9,x+1.09*Math.sin(a),.586,z+1.09*Math.cos(a),.36,.097,.285)
    }
  }

  function market(x,z,c) {
    ao(x,z,2.61,1.6)
    for(const s of [-1,1])box(0x865439,x+s*1.56,1.11,z,.13,2.17,.13)
    box(0x9c5e33,x,.39,z+.32,3.52,.72,.92)
    box(0xf1ba6d,x,.8,z+.32,3.7,.15,1.065)
    for(let i=0;i<10;i++) {
      const px=x+(i-4.5)*.381,t=i%2?cream:c
      for(const s of [-1,1])box(t,px,2.2,z+s*.525,.382,.143,1.18,s*.45)
      box(t,px,1.815,z+1.044,.382,.33,.1)
      for(let j=0;j<3;j++)bud(i<3?red:i<7?gold:0x77ae27,px,.99,z+.09+.27*j,.31,.29,.26)
    }
  }

  function building(x,z,w) {
    const h=4.8+rand()*2.2
    box(choose([0xe5a472,0xf1d79e,0xffdeb7,0xd1936a]),x,h/2,z,w,h,6)
    box(cream,x,h,z,w+.28,.24,6.24)
    for(const s of [-1,1]){
      box(style.roof,x,h+.97,z+s*1.54,w+.41,.22,3.63,s*.53)
      const xx=x+w*.5*s
      place('pediment',0xe8c299,xx,h,z,6,1.8,.103,0,pi/2)
      for(const row of [1.73,h-.97]){
        box(cream,xx,row,z,.15,1.91,1.55)
        box(iron,xx+s*.074,row,z,.094,1.63,1.33)
        box(cream,xx+s*.138,row,z,.057,1.63,.085)
        box(cream,xx+s*.138,row+.156,z,.057,.086,1.38)
      }
    }
    box(0x743c2e,x,h+1.93,z,w+.41,.19,.186)
    box(0xc39c7c,x+w*.25,h+1.94,z,.77,1.43,.91)
    box(style.roof,x+w*.25,h+2.7,z,.9,.16,1.045)
    const wood=choose([0x256962,0x95442a,0x455b70])
    box(wood,x,1.43,z+3.03,1.35,2.86,.15)
    for(const s of [-1,1])for(const y of [1.73,h-.97]){
      const xx=x+w*.287*s
      box(cream,xx,y,z+3.01,1.51,1.77,.16)
      box(iron,xx,y,z+3.1,1.18,1.52,.13)
      box(cream,xx,y,z+3.194,.065,1.54,.06)
      box(cream,xx,y+.19,z+3.19,1.18,.06,.06)
      for(const a of [-1,1])box(wood,xx+.951*a,y,z+3.08,.44,1.62,.12)
    }
  }
  function gate(x,z){
    for(const s of [-1,1]){
      const zz=z+s*1.64
      ao(x,zz,.92,.89)
      box(0xc49268,x,1.66,zz,.65,3.28,.6)
      box(cream,x,.34,zz,.82,.59,.78)
      box(cream,x,3.2,zz,.79,.43,.75)
      globe(gold,x,3.64,zz,.44,.49,.44)
      hedge(x,zz+1.15*s,.7,1.8,1.1)
    }
    box(iron,x,2.95,z,.53,.73,3.22)
    for(const s of [-1,1]) {
      for(const [j,color] of [blue,white,red].entries()){
        box(color,x+s*.29,2.95,z+(j-1)*.92,.1,.57,.95)
      }
    }
  }
  function mairie(){
    const x=13,z=6
    ao(x,z,4.7,3.92)
    for(let i=0;i<4;i++)box(i%2?0xd4bb9b:0xf8dfb4,x,.109+i*.15,z,6.31-.33*i,.168,4.95-.33*i)
    box(0xffddaa,x,2.19,z,5.25,3.25,3.41)
    box(0xb79770,x,3.82,z,5.65,.21,3.79)
    for(const s of [-1,1])box(0x30445d,x,4.29,z+s*.897,5.68,.22,2.065,s*.4)
    box(0x668097,x,4.68,z,5.65,.13,.16)
    box(cream,x,3.36,z+1.84,5.63,.69,.52)
    box(0x19314d,x,1.74,z+1.74,1.43,2.38,.11)
    box(0xd0a367,x,1.71,z+1.82,.05,2.19,.041)
    for(const s of [-1,1]){
      box(0x4b647a,x+s*1.585,2.022,z+1.711,.67,1.63,.13)
      box(cream,x+s*1.585,2.19,z+1.79,.67,.074,.04)
      for(const dist of [1.005,2.21]){
        const xx=x+s*dist
        disk(cream,xx,1.86,z+1.944,.293,2.63)
        for(const y of [.65,2.92])disk(0xe9c9a0,xx,y,z+1.944,.44,.28)
      }
      for(let j=0;j<3;j++)box([blue,white,red][j],x+s*2.244+(j-1)*.21,2.29,z+2.19,.215,1.7,.04)
      globe(gold,x+s*.158,1.7,z+1.859,.123,.123,.123)
    }
    place('pediment',cream,x,3.69,z+1.28,5.4,1.16,1.52)
    for(const s of [-1,1])box(0xf7dfb0,x+s*1.324,4.3,z+1.26,3.021,.18,1.73,0,0,-s*.397)
    place('round',iron,x,4.154,z+2.063,.786,.08,.786,pi/2)
    place('round',white,x,4.154,z+2.11,.657,.04,.657,pi/2)
    box(iron,x+.09,4.19,z+2.157,.195,.057,.042,0,0,.53)
    box(iron,x-.094,4.206,z+2.158,.236,.065,.044,0,0,-.56)
    disk(iron,x,5.62,z+.89,.068,2.37)
    globe(gold,x,6.82,z+.89,.193,.193,.193)
    for(let j=0;j<3;j++)box([blue,white,red][j],x+.285+j*.54,6.13-j*.071,z+.88+.12*Math.sin(j*1.7),.584,1.06,.07,0,.22*Math.cos(j*2.69),-.095)
    const ctx=canvas(512,112)
    ctx.fillStyle='#1b3556';ctx.fillRect(0,0,512,112)
    ctx.lineWidth=5;ctx.strokeStyle='#f9c978';ctx.strokeRect(4,4,504,104)
    ctx.fillStyle='#fff4d5';ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='bold 86px Georgia, serif';ctx.fillText('MAIRIE',256,59,465)
    const plaque=panel(ctx,x,3.37,z+2.17,3.01,.67,-.23)
    // The camera looks along the other axis in portrait mode.
    const east=new THREE.Mesh(plaque.geometry.clone(),plaque.material)
    east.position.set(x+2.84,3.27,z)
    east.rotation.set(-.23,pi/2,0,'YXZ')
    root.add(east)
    box(cream,x+2.68,3.27,z,.12,.76,3.27)
    box(iron,x+2.67,1.76,z,.13,2.4,1.25)
    for (const s of [-1,1]){
      disk(cream,x+2.74,1.82,z+s*1.14,.28,2.46)
      box(s<0?red:blue,x+2.9,2.18,z+s*1.14,.093,1.31,.365)
    }
  }

  for(let i=-6;i<=6;i++){
    const x=i*7.7
    building(x,-16.43,7.53)
    building(x,22.4,7.54)
    if(i>2||i<-2)building(x+Math.sign(x)*2.8,3.8,7.43)
    tree(x-2.37,12.38,1.08+rand()*.28,level===2)
    tree(x-.29,13.2,1.16+rand()*.24)
    tree(x,-11.89,1.18+rand()*.28,level===2)
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const z=4.8+i*3.4
      tree(s*18.6,z,1.04+rand()*.27,level===2)
    }
    for(let i=0;i<3;i++)market(s*(22+4.64*i),-8.5,i%2?blue:red)
  }
  for(const x of [-7,-2.5,2.4,7.2])hedge(x,-8.13,4.35,.76)
  for(const x of [-5.59,0,5.79]){
    planter(x,-8.14,2.65,.88)
    planter(x,8.29,3.71)
  }
  for(const x of [-8.71,-2.79,3.12,8.62])hedge(x,8.64,1.89,.9)
  tree(-9.85,-8.78,.77)
  tree(-16.15,-9.41,1.17,level===2)
  market(-13,-9.24,red)
  market(11.37,-7.7,level===1?blue:red)
  market(15.56,-7.66,level===1?red:0x23867d)
  tree(17.16,-3.45,1.05,level===2)
  for(const x of [-16.41,-13.75])hedge(x,-3.02,2.37,.78)
  planter(-15.17,-2.95,2.1,.89)
  hedge(9.46,.11,1.44,.75)
  tree(-15.77,-.57,.96)
  tree(16.85,3.32,1,level===2)
  fountain(-15.37,3.52,1.69)
  fountain(13.45,-1.37,1.97)
  hedge(-12.82,6.81,3.71,.89)
  tree(-14.65,8.5,.87,level===2)
  bench(-11.92,5.81)
  bench(10.73,-.49)
  bench(16.38,-1.14)
  planter(13.38,1.59,3.04)
  hedge(17.34,6.36,.74,4.7)
  mairie()
  gate(-20.67,-6)

  panel(ground,0,.026,0,68,51,-pi/2)
  box(new THREE.Color(style.grass),0,-.071,0,96,.134,77)
  const mat=new THREE.MeshLambertMaterial({vertexColors:true})
  materials.push(mat)
  for(const [name,geo] of Object.entries(primitives)){
    const batch=batches[name]
    const mesh=new THREE.InstancedMesh(geo,mat,batch.matrix.length/16)
    mesh.instanceMatrix.array.set(batch.matrix)
    mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(batch.color),3)
    mesh.castShadow=true;mesh.receiveShadow=true
    root.add(mesh)
  }

  return {
    dispose(){
      root.removeFromParent()
      for(const child of root.children){
        if(child.isInstancedMesh)child.dispose()
        child.geometry.dispose()
      }
      for(const item of [...textures,...materials])item.dispose()
    }
  }
}
