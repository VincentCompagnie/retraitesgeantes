import * as THREE from 'three'

const pi = Math.PI
const red=0xdd4137, blue=0x1558aa, cream=0xffefcf, iron=0x233d48, gold=0xf2a622, white=0xfffcf4
const styles=[
  {grass:'#85af52', leaf:[0x417932,0x6d9d3c,0x749239], bloom:[0x9d73dc,0xfe638b,0xffd351], roof:0xce6533},
  {grass:'#71a752', leaf:[0x276754,0x32774e,0x3a7851], bloom:[white,0xf0493e,0xffc634], roof:0x3e5164},
  {grass:'#d2e0eb', leaf:[0x285460,0x426c64,0x3f7850], bloom:[0xff9644,0xc43d27,0xffdb55], roof:0x8e4840}
]

function canvas(width,height){
  const c=document.createElement('canvas')
  c.width=width;c.height=height
  return c.getContext('2d')
}

const pads=[[-11,-3],[-4,-3],[3,-3],[10,-3],[-12,3],[-5,3],[2,3],[8,3]]
const walkways=[[-15.37,3.52,2.58],[13.45,-1.37,2.98],[13,6,3.8]]

// Grout, chipped edges and subtle height variation. One atlas for the whole
// plaza keeps the turned corners continuous on every mobile texture sampler.
function garden(style,rand,level) {
  const ctx=canvas(2048,1536)
  const wet=level===1, snow=level===2
  ctx.translate(1024,768)
  ctx.scale(2048/68,2048/68)
  ctx.fillStyle=style.grass;ctx.fillRect(-34,-25.5,68,51)
  for(const n of [20,48,128,384,1024]){
    const noise=canvas(n,n)
    const pixels=noise.createImageData(n,n)
    for(let i=0;i<pixels.data.length;i+=4){
      const k=rand()
      const a=snow?[65,91,139]:[22,57,35],b=snow?[251,253,255]:[230,242,115]
      for(let j=0;j<3;j++)pixels.data[i+j]=a[j]+k*(b[j]-a[j])
      pixels.data[i+3]=(n>300 ? .26 : .37)*255
    }
    noise.putImageData(pixels,0,0)
    ctx.drawImage(noise.canvas,-34,-25.5,68,51)
  }
  ctx.fillStyle=wet?'#033d4377':snow?'#eaf5ffac':'#23692f64'
  ctx.fillRect(-34,-25.5,68,51)
  for(let i=0;i<22000;i++){
    const x=rand()*50-25,z=rand()*30-15
    ctx.fillStyle=rand()<.48?(snow?'#40538d37':'#012f1450'):(snow?'#fffaff96':'#fbfa8a44')
    ctx.fillRect(x,z,.02+rand()*.1,.02+rand()*.065)
  }

  const pave=canvas(384,384)
  pave.fillStyle='#534c46';pave.fillRect(0,0,384,384)
  const palette=wet?['#a3afa9','#9ea8ad','#d5d8ce','#bdbdb7','#c8c0b5']:
    snow?['#958c7c','#998989','#b9ac9c','#bea99d','#91857e']:
    ['#d4a875','#cd9e69','#ecc086','#f0c992','#ddbe9a']
  for(let j=0;j<16;j++)for(let i=-1;i<10;i++){
    const x=38.4*i+(j%2)*19.2,y=j*24
    const grad=pave.createLinearGradient(x,y,x+5,y+22)
    grad.addColorStop(0,'#ffffe4')
    grad.addColorStop(.14,palette[Math.floor(rand()*5)])
    grad.addColorStop(.87,palette[Math.floor(rand()*5)])
    grad.addColorStop(1,'#756251')
    pave.fillStyle=grad;pave.beginPath();pave.roundRect(x,y,37,23,2+rand()*5);pave.fill()
  }
  for(let i=0;i<7800;i++){
    pave.fillStyle=rand()<.45?'#3b261b33':'#fffbe334'
    pave.fillRect(rand()*384,rand()*384,rand()*4,rand()*2)
  }
  function pattern(scale){
    const p=ctx.createPattern(pave.canvas,'repeat')
    p.setTransform(new DOMMatrix().scale(1/scale))
    return p
  }
  ctx.save()
  ctx.fillStyle=pattern(75)
  const squares=new Path2D()
  squares.rect(-34,-25,68,14.7)
  squares.rect(-34,10,68,15)
  squares.rect(-34,-10.3,14,20.3)
  squares.rect(19,-10.3,15,20.3)
  ctx.fill(squares)
  ctx.fillStyle=snow?'#dceaffc5':wet?'#14344767':'#51372a36'
  ctx.fill(squares)
  for(const [x,z,r] of walkways){
    ctx.save();ctx.translate(x,z)
    ctx.beginPath();ctx.arc(0,0,r,0,2*pi)
    ctx.fillStyle=pattern(94);ctx.fill()
    ctx.lineWidth=.2;ctx.strokeStyle=snow?'#ddeaf4':'#edd1a0';ctx.stroke()
    ctx.setLineDash([.18,.15]);ctx.strokeStyle='#4b433166';ctx.stroke()
    ctx.restore()
  }
  ctx.restore()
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
  stroke('#102c261e',3.42)
  stroke('#122a2846',3.11)
  stroke('#15232070',2.93)
  stroke('#493e3a',2.78)
  ctx.setLineDash([.4,.039])
  stroke(snow?'#f1f8ff':'#ffe6b7',2.73)
  ctx.setLineDash([])
  stroke('#705042',2.36)
  stroke(pattern(64),2.29)
  stroke('#3a292826',2.26)
  stroke(wet?'#f0f7ff66':'#ffe6b673',2.07)
  stroke('#fff2d637',1.45)
  if(snow){
    ctx.setLineDash([.4,.1,.3,1,.6,.7])
    stroke('#eff8fff1',2.8)
    ctx.setLineDash([])
    stroke(pattern(64),2.1)
    stroke('#fff0d959',2)
  }
  for(const [x,z,a] of [[-13,-6,0],[-5,-6,0],[3,-6,0],[7,-3,pi/2],[2,0,pi],[-5.5,0,pi],[-9,3,pi/2],[-4,6,0],[4,6,0]]){
    ctx.save();ctx.translate(x,z);ctx.rotate(a)
    for(const dx of [-.22,.16]){
      ctx.beginPath();ctx.moveTo(dx-.14,-.38);ctx.lineTo(dx+.18,0);ctx.lineTo(dx-.14,.38)
      ctx.strokeStyle=wet?'#374f66a6':'#854721b0';ctx.lineWidth=.138;ctx.stroke()
    }
    ctx.restore()
  }
  // Diffuse breakup over large features, dried leaves and the occasional chip.
  for(let i=0;i<850;i++){
    const x=rand()*44-22,z=rand()*25-12.5
    ctx.fillStyle=snow?'#ecf6ffff':rand()<.5?'#79472191':'#f8cb5795'
    ctx.beginPath();ctx.ellipse(x,z,.05+rand()*.088,.045,rand()*pi,0,pi*2);ctx.fill()
  }
  if(snow){
    for(const [x,z,a] of [[-18.66,6,.1],[18.2,-4,-.14],[13,-11.16,-pi/2],[-7.6,13,-pi/2]]){
      ctx.save();ctx.translate(x,z);ctx.rotate(a)
      for(let i=-11;i<11;i++){
        const s=i%2 ? .13 : -.13
        ctx.fillStyle='#475d7954'
        ctx.beginPath();ctx.ellipse(s,i*.459,.081,.164,-s,0,2*pi);ctx.fill()
      }
      ctx.restore()
    }
  }
  return ctx
}

// Cutout leaf sprays fill in the broad shapes of the trees. The smaller
// lobes catch the sky at a grazing angle and cast mottled light within a crown.
function foliageMap(snow){
  const c=canvas(256,256)
  let seed=339
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
  c.translate(128,128)
  if(snow){
    c.lineCap='round'
    c.translate(0,104)
    for(let i=0;i<36;i++){
      const y=-i*5.2,x=Math.sin(i*.47)*6,r=(1-i*.019)*(63+rand()*44)
      for(const s of [-1,1]){
        c.save();c.translate(x,y)
        c.rotate(s*(.19+rand()*.36))
        c.lineWidth=7+rand()*13;c.strokeStyle='#213d37'
        c.beginPath();c.moveTo(0,0);c.lineTo(s*r,-30);c.stroke()
        c.lineWidth=4+rand()*9
        c.strokeStyle=rand()<.22?'#aacadd':'#e5f3ff'
        c.beginPath();c.moveTo(0,-6);c.lineTo(s*r*.82,-32);c.stroke()
        c.restore()
      }
    }
  }else{
    for(let i=0;i<96;i++){
      const a=i*2.39,r=11+rand()**.59*91
      const x=Math.cos(a)*r,y=Math.sin(a)*r
      const g=Math.floor(148+rand()*107)
      c.save();c.translate(x,y);c.rotate(a+rand()*.96-.48)
      c.beginPath();c.moveTo(-14,-1);c.quadraticCurveTo(-3,-19,23,0)
      c.quadraticCurveTo(-2,20,-14,-1)
      c.shadowColor='#17211eba';c.shadowBlur=6;c.shadowOffsetY=5
      c.fillStyle='rgb('+g+','+g+','+Math.floor(g*.9)+')'
      c.fill();c.restore()
    }
  }
  const map=new THREE.CanvasTexture(c.canvas)
  map.colorSpace=THREE.SRGBColorSpace
  return map
}

export function createPlaza(scene, level=0) {
  const style=styles[level]||styles[0]
  let seed=341+level*111
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
  const choose=a=>a[Math.floor(rand()*a.length)]
  const root=new THREE.Group()
  root.name='Place de la mairie'
  scene.add(root)
  const wet=level===1,snow=level===2
  const ground=garden(style,rand,level)
  const anim=[]
  const cyan=0x5bced6, frost=0xeaf5ff,amber=0xffcb70
  const wedge=new THREE.Shape()
  wedge.moveTo(-.5,0);wedge.lineTo(.5,0);wedge.lineTo(0,1);wedge.closePath()
  const primitives={
    box:new THREE.BoxGeometry(),
    leaf:new THREE.PlaneGeometry(),
    glow:new THREE.PlaneGeometry(),
    round:new THREE.CylinderGeometry(.5,.5,1,24),
    rim:new THREE.TorusGeometry(.48,.02,6,36),
    orb:new THREE.IcosahedronGeometry(.5,0),
    sprig:new THREE.OctahedronGeometry(.5),
    shard:new THREE.TetrahedronGeometry(.5),
    glass:new THREE.BoxGeometry(),
    spike:new THREE.ConeGeometry(.5,1,5),
    pine:new THREE.ConeGeometry(.5,1,8),
    dome:new THREE.IcosahedronGeometry(.5,1),
    bud:new THREE.IcosahedronGeometry(.5,0),
    pediment:new THREE.ExtrudeGeometry(wedge,{bevelEnabled:false,depth:1}).translate(0,0,-.5),
  }
  const batches={}
  for(const [name,geo] of Object.entries(primitives)){
    const pos=geo.attributes.position, colors=[]
    const foliage=['dome','sprig','shard','bud','pine','spike'].includes(name)
    for(let i=0;i<pos.count;i++){
      const v=foliage ? .79+pos.getY(i)*.78 : .88+pos.getY(i)*.26
      colors.push(v,v,v)
    }
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
    batches[name]={matrix:[],color:[]}
  }
  const dummy=new THREE.Object3D(), tint=new THREE.Color()
  function place(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz,'YXZ')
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
  const halo=canvas(64,64)
  const gradient=halo.createRadialGradient(32,32,0,32,32,32)
  gradient.addColorStop(0,'#fff')
  gradient.addColorStop(.17,'#fffffff0')
  gradient.addColorStop(.48,'#ffffff3c')
  gradient.addColorStop(1,'#ffffff00')
  halo.fillStyle=gradient;halo.fillRect(0,0,64,64)
  const soft=new THREE.CanvasTexture(halo.canvas)
  const lampMat=new THREE.MeshBasicMaterial({map:soft,color:0xffbd63,opacity:snow ? .72 : wet ? .57 : .25,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})
  textures.push(soft);materials.push(lampMat)
  function light(x,y,z,r){
    place('glow',white,x,y,z,r,r,1,-pi/2)
    ground.save();ground.translate(x,z);ground.scale(r*1.25,r*1.25)
    const glow=ground.createRadialGradient(0,0,0,0,0,1)
    glow.addColorStop(0,snow?'#ffd27cd0':'#ffb94b7a');glow.addColorStop(1,'#ffc14000')
    ground.fillStyle=glow;ground.fillRect(-1,-1,2,2);ground.restore()
  }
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

  const ring=(c,x,y,z,r)=>place('rim',c,x,y,z,r,.98*r,r,pi/2)
  function orb(c,x,y,z,r){
    place('orb',c,x,y,z,r,r,r)
    if(level&&c===amber)place('glow',white,x,y+r*.51,z,r*5.4,r*5.4,1,-pi/2)
  }
  const grass=[0x398342,0x4e942b,0x83a636,0x6a9c2f,0x38613f]
  const stone=snow?0xbbc5d5:wet?0x9ca5a1:0xd9bf93
  const accents=snow?[red,0xd95146,0xffae14]:wet?[0xac86ec,0x7f9efe,0xf0f0fd]:[0xad8beb,0xa18bd8,0x8662cd]
  const treeShadow=(x,z,r)=>{ao(x,z,r,r);ao(x,z,r*.58,r*.58)}
  function flower(x,z,base,shade,r=.13){
    const y=base+r*(.9+rand())
    for(let i=0;i<3;i++){
      const a=rand()*2*pi
      place('sprig',choose(grass),x+Math.sin(a)*r*.9,y-.11,z+Math.cos(a)*r*.94,.177,r*2.7,.164,.77,a,0)
    }
    const a=rand()*pi,d=r*.52
    for(let i=0;i<3;i++){
      const u=a+i*2*pi/3
      place('sprig',shade,x+Math.sin(u)*d,y,z+Math.cos(u)*d,r*1.35,r*1.47,r*1.45,.42,u)
    }
    place('shard',gold,x,y+r*.49,z,r*.78,r*.78,r*.83)
  }

  function planter(x,z,w,h=.41){
    ao(x,z,w*.77,.68)
    box(0xa3673c,x,h*.45,z,w,h*.79,.61)
    box(stone,x,h*.84,z,w+.055,h*.31,.68)
    box(0x24451d,x,h,z,w-.093,.085,.52)
    if(snow)box(frost,x,h+.043,z,w,.071,.5)
    const color=choose(style.bloom)
    for(let i=0;i<w*7;i++){
      const px=x-w*.5+.14+i*.139
      flower(px,z+rand()*.36-.18,h+.08,i%4?color:choose(style.bloom),.105+rand()*.065)
    }
  }

  function bench(x,z) {
    ao(x,z,1.4,.63)
    for(const s of [-1,1]){
      box(iron,x+s*.73,.285,z,.13,.56,.48)
      box(iron,x+s*.73,.56,z-.26,.11,.93,.1,-.12)
      box(iron,x+s*.78,.745,z,.08,.08,.56)
      box(iron,x+s*.78,.63,z+.23,.08,.24,.08)
      for(let i=0;i<3;i++)disk(gold,x+s*.72,.566,z+(i-1)*.201,.055,.025)
    }
    for(let i=0;i<3;i++)box(i%2?0xa64624:0xb7602c,x,.51,z+(i-1)*.201,1.97,.115,.18)
    for(let i=0;i<2;i++)box(0xc87431,x,.78+i*.24,z-.31-.034*i,1.97,.202,.095,-.12)
    if(snow)box(frost,x,1.14,z-.34,1.97,.067,.16)
  }

  // Irregular clusters of pointed leaves break the silhouette in both camera
  // orientations. Each cluster shares the geometry for the whole village.
  const hue=new THREE.Color()
  function shrub(x,y,z,w,d,h,color,count=14){
    bud(hue.set(color).multiplyScalar(.69),x,y,z,w,h,d,0,rand()*pi)
    for(let j=0;j<count;j++){
      const ax=rand()*2*pi,lat=rand()*1.38-.12,size=(.28+rand()*.19)
      const xx=x+w*Math.cos(ax)*Math.cos(lat)*.407
      const yy=y+h*Math.sin(lat)*.423
      const zz=z+d*Math.sin(ax)*Math.cos(lat)*.407
      const c=snow&&lat>.63?frost:color
      place('sprig',hue.set(c).multiplyScalar(.86+rand()*.35+Math.sin(lat)*.25),xx,yy,zz,w*size,h*size*1.15,d*size,.4+rand(),ax,rand())
    }
  }
  function hedge(x,z,w,d,h=.64){
    ao(x,z,w*.73,d*.88)
    box(snow?0x1b4e43:0x295a31,x,h*.4,z,w,h*.8,d)
    const count=Math.ceil(Math.max(w,d)*2.65)
    for(let i=0;i<count;i++){
      const k=(i+.5)/count-.5
      shrub(x+(w>d?w*k:0),h*.84,z+(w>d?0:d*k),.7,.72,.56,choose(style.leaf),11)
    }
  }

  function tree(x,z,size,pine=false){
    treeShadow(x,z,2.4*size)
    disk(0x63412d,x,1.05*size,z,.39*size,2.12*size)
    for(let j=0;j<4;j++){
      const a=j*pi*.5,r=.405*size
      place('spike',0x654230,x+Math.sin(a)*r,.245*size,z+Math.cos(a)*r,.3*size,1.34*size,.34*size,-.94,a)
      place('spike',0x805034,x+Math.sin(a)*r,1.83*size,z+Math.cos(a)*r,.21*size,1.93*size,.32*size,.75,a)
    }
    if(pine){
      const offset=rand()*pi
      for(let j=0;j<6;j++){
        const w=(2.57-.347*j)*size,y=(1.51+j*.575)*size
        const base=choose(style.leaf)
        place('pine',base,x,y,z,w*.879,size*1.87,w*.879,0,j*.63)
        for(let i=0;i<12;i++){
          const a=offset+i*pi/6+j*1.7+(rand()-.5)*.136
          const r=w*(.28+rand()*.129)
          const xx=x+r*Math.sin(a),zz=z+r*Math.cos(a),yy=y-size*(.24+rand()*.15)
          place('spike',base,xx,yy,zz,w*.24,size*.75,w*.29,-1.21,a)
          place('spike',frost,xx,yy+size*.183,zz,w*.207,size*.71,w*.194,-1.08,a)
          place('leaf',white,xx,yy+size*.448,zz,w*.446,w*.748,1,1.9+rand()*.193,a,0)
          if(i%3===0)orb(i%2?amber:red,x+r*1.62*Math.sin(a),yy+size*.048,z+r*1.62*Math.cos(a),size*.149)
        }
        place('pine',frost,x,y+size*.319,z,w*.599,size*1.42,w*.599,0,j*.63)
      }
    } else {
      const col=choose(style.leaf)
      const n=8
      for(let i=0;i<n;i++){
        const a=i*2*pi/n,r=(1.44+rand()*.61)*size
        const xx=x+Math.cos(a)*size,zz=z+Math.sin(a)*size
        const yy=2*size+rand()*.75*size
        shrub(xx,yy,zz,r,r,r,i%4?col:choose(style.leaf),21)
      }
      shrub(x,3.04*size,z,2.75*size,2.88*size,2.715*size,col,31)
      for(let i=0;i<82;i++){
        const a=i*2.39,r=Math.sqrt(rand())*size*1.96
        const xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r
        const h=size*(4.417-(r/size)**1.92*.475+rand()*.38)
        const width=(.68+rand()*.57)*size
        const c=snow?white:hue.set(col).multiplyScalar((1.28+rand()*.96)*(.63+h*.125))
        place('leaf',c,xx,h,zz,width,width,1,-1.39+rand()*.53,pi/2-a,rand()*pi)
      }
    }
  }

  function lamp(x,z,height=2.1){
    ao(x,z,.58,.61)
    disk(iron,x,.14,z,.345,.27);disk(gold,x,.285,z,.254,.067)
    disk(iron,x,height*.51,z,.129,height-.14)
    disk(iron,x,height-.24,z,.452,.086)
    place('glass',amber,x,height,z,.32,.414,.32)
    for(const a of [-1,1])for(const b of [-1,1])box(iron,x+.161*a,height,z+.161*b,.037,.431,.037)
    place('pine',iron,x,height+.342,z,.546,.309,.546)
    if(snow)place('pine',frost,x,height+.413,z,.592,.273,.592)
    orb(amber,x,height+.565,z,.147)
    light(x,height+.284,z,1.91)
  }

  // Animated ballistic jets, breaking foam and concentric ripples. The water
  // continues moving while the player chooses their next kiosk.
  const drops=[],ripples=[]
  const arcMat=new THREE.MeshPhongMaterial({color:0xb4faff,emissive:0x1a6c85,shininess:85,transparent:true,opacity:.77})
  const rippleMat=new THREE.MeshBasicMaterial({color:0xd2fcff,transparent:true,opacity:.81})
  materials.push(arcMat,rippleMat)
  function fountain(x,z,r){
    ao(x,z,r*1.41,r*1.39)
    disk(0x97805b,x,.17,z,r*2,.29)
    disk(stone,x,.4,z,r*2.03,.22)
    ring(cream,x,.526,z,2*r)
    disk(0x0b8994,x,.517,z,r*1.72,.053)
    disk(0x36b1c2,x,.552,z,r*1.64,.033)
    ring(cyan,x,.585,z,r*1.51)
    for(const [h,w,d] of [[.72,.64,.36],[1.13,.37,.75],[1.52,1.43,.2],[1.86,.22,.59]])disk(cream,x,h,z,w,d)
    for(let i=0;i<28;i++){
      const a=i*pi/14
      box(snow?frost:i%3===0?0xd4ba8a:0xe9d5a9,x+r*.927*Math.sin(a),.535,z+r*.927*Math.cos(a),r*.201,.119,r*.19,0,a)
    }
    ring(gold,x,1.622,z,1.448)
    disk(cyan,x,1.64,z,1.22,.061)
    orb(amber,x,2.15,z,.36)
    // Each fountain repeats a single local arc at eight different angles.
    const distance=t=>.48+(r*.644-.48)*t
    const elevation=t=>1.64+t*1.958-t*t*3.018
    const path=new THREE.CatmullRomCurve3(Array.from({length:8},(_,j)=>
      new THREE.Vector3(0,elevation(j/7),distance(j/7))))
    const jets=new THREE.InstancedMesh(new THREE.TubeGeometry(path,12,.028,5),arcMat,8)
    jets.position.set(x,0,z)
    root.add(jets)
    for(let i=0;i<8;i++){
      const a=i*pi/4,s=Math.sin(a),c=Math.cos(a)
      const pos=(t,out=new THREE.Vector3())=>{
        const k=distance(t)
        return out.set(x+s*k,elevation(t),z+c*k)
      }
      jets.setMatrixAt(i,new THREE.Matrix4().makeRotationY(a))
      for(let k=0;k<4;k++)drops.push({pos,phase:k*.25+rand()*.06})
      const splash=pos(1)
      globe(0x96ebe9,splash.x,.585,splash.z,.39,.066,.36)
      splash.y=.616
      ripples.push(splash)
    }
  }

  function market(x,z,c) {
    ao(x,z,2.61,1.6)
    for(const s of [-1,1])for(const t of [-1,1]){
      box(0x865439,x+s*1.56,1.11,z+t*.71,.13,2.17,.13)
      disk(gold,x+s*1.56,1.52,z+t*.71,.183,.105)
    }
    box(0x754622,x,.39,z+.62,3.52,.72,.92)
    box(0xd18c52,x,.76,z+.67,3.7,.105,1.065)
    for(let i=0;i<12;i++) {
      const px=x+(i-5.5)*.331,t=i%2?cream:c
      for(const s of [-1,1]){
        box(t,px,2.258,z+s*.479,.332,.105,1.081,s*.443)
        box(t,px,1.96,z+s*1.07,.332,.083,.281,s*.733)
      }
      box(t,px,1.758,z+1.173,.331,.24,.1)
      place('round',t,px,1.641,z+1.177,.331,.112,.295,pi/2)
      if(snow)bud(frost,px,2.54,z-.027,.63,.24,.41)
      for(let j=0;j<3;j++)bud(i<3?red:i<7?gold:0x77ae27,px,.99,z+.32+.325*j,.262,.275,.25)
      box(i%2?0xa35e2d:0x9a5621,px,.39,z+1.086,.306,.62,.063)
    }
    box(0x754728,x,2.495,z,4.14,.093,.122)
    for(const s of [-1,1]){
      orb(amber,x+s*2.028,2.52,z,.213)
      const xx=x+s*1.36
      box(0x744429,xx,.238,z+1.614,.825,.44,.69)
      for(let i=0;i<3;i++)box(0xce8a45,xx,.125+i*.167,z+1.966,.88,.108,.053)
      for(let i=0;i<3;i++)for(let j=0;j<2;j++)globe(s===1?0xdf5523:0x899e36,xx+(i-1)*.248,.486,z+1.48+j*.263,.242,.235,.243)
    }
  }
  function building(x,z,w) {
    const h=4.8+rand()*2.2
    box(snow?0x8e4a2d:wet?0xf4dfbc:choose([0xe5a472,0xf1d79e,0xffdeb7,0xd1936a]),x,h/2,z,w,h,6)
    if(wet){
      const timber=choose([0x362a23,0x5c2a22,0x314b51])
      for(let i=-3;i<=3;i++)box(timber,x+i*w*.155,h*.5,z+3.06,.154,h,.163)
      for(const y of [.51,h*.47,h-.35])box(timber,x,y,z+3.08,w,.173,.166)
      for(const s of [-1,1])box(timber,x+s*.65,h*.73,z+3.085,.14,h*.5,.17,0,0,s*.389)
    }else if(snow){
      for(let i=0;i<h/.32;i++)box(0x6a371c,x,.32*i,z+3,w+.28,.068,.071)
      for(const s of [-1,1])box(frost,x,h+1.119,z+s*1.54,w+.47,.154,3.68,s*.53)
    }else{
      for(let i=0;i<19;i++)box(0xb64122,x+(i-9)*.39,h+1.081,z+1.54,.091,.073,3.58,.53)
    }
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
    if(snow)for(let j=0;j<7;j++){
      const xx=x+(j-3)*1.025
      bud(frost,xx,.134,z+3.173,1.858,.368,1.072)
    }
    box(0xc39c7c,x+w*.25,h+1.94,z,.77,1.43,.91)
    box(style.roof,x+w*.25,h+2.7,z,.9,.16,1.045)
    const wood=choose([0x256962,0x95442a,0x455b70])
    box(wood,x,1.43,z+3.03,1.35,2.86,.15)
    for(const s of [-1,1])for(const y of [1.73,h-.97]){
      const xx=x+w*.287*s
      box(cream,xx,y,z+3.01,1.51,1.77,.16)
      place('glass',level&&rand()<.87?amber:iron,xx,y,z+3.1,1.18,1.52,.13)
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
      disk(iron,x,4.24,zz,.05,1.23)
      flag(x,4.46,zz,1.18)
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
    box(snow?0xf0ca9a:0xffddaa,x,2.19,z,5.25,3.25,3.41)
    for(let i=0;i<29;i++){
      const xx=x+(i-14)*.19
      box(cream,xx,3.71,z+2.035,.085,.123,.114)
      for(const s of [-1,1])box(snow?frost:0x546479,xx,4.38,z+s*.897,.035,.063,2.016,s*.4)
    }
    for(const s of [-1,1]){
      disk(0x485460,x+s*2.52,4.61,z-.15,.19,1.09)
      disk(amber,x+s*2.52,5.18,z-.15,.26,.14)
      orb(amber,x+s*2.52,5.39,z-.15,.224)
      if(snow)box(frost,x,4.41,z+s*.897,5.69,.08,2.08,s*.4)
    }
    box(0xb79770,x,3.82,z,5.65,.21,3.79)
    for(const s of [-1,1])box(0x30445d,x,4.29,z+s*.897,5.68,.22,2.065,s*.4)
    box(0x668097,x,4.68,z,5.65,.13,.16)
    box(cream,x,3.36,z+1.84,5.63,.69,.52)
    for(let i=0;i<14;i++){
      const a=i/7*pi
      place('orb',gold,x+.29*Math.sin(a),4.154+.29*Math.cos(a),z+2.128,.044,.044,.044)
    }
    for(const s of [-1,1]){
      const xx=x+s*1.8
      // Copper roof lights with their own zinc flashing.
      box(iron,xx,4.528,z+.582,.716,.329,.697,.392)
      place('glass',level?amber:0xacc0ca,xx,4.7,z+.554,.582,.063,.583,.392)
      box(0x455b70,xx,4.74,z+.569,.044,.041,.588,.392)
      box(0x455b70,xx,4.74,z+.569,.588,.042,.044,.392)
      for(let j=0;j<12;j++)box(0xc8ab82,xx+.49*Math.cos(j*pi/6),3.37+.201*Math.sin(j*pi/6),z+2.119,.043,.039,.036)
    }
    box(0x19314d,x,1.74,z+1.74,1.43,2.38,.11)
    box(0xd0a367,x,1.71,z+1.82,.05,2.19,.041)
    for(const s of [-1,1]){
      place('glass',level?amber:0x4b647a,x+s*1.585,2.022,z+1.711,.67,1.63,.13)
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
    orb(amber,x,6.82,z+.89,.193)
    flag(x,6.13,z+.89,1.79)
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

  function flag(x,y,z,length){
    // One connected, double-sided cloth prevents daylight between stripes.
    const n=18,geo=new THREE.PlaneGeometry(length,length*.64,n,3)
    const rgb=[]
    for(let i=0;i<geo.attributes.position.count;i++){
      const u=i%(n+1)
      const c=new THREE.Color(u<6?blue:u>12?red:white)
      rgb.push(c.r,c.g,c.b)
    }
    geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3))
    const material=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})
    materials.push(material)
    const cloth=new THREE.Mesh(geo,material)
    cloth.position.set(x,y,z);root.add(cloth)
    const v=geo.attributes.position
    anim.push(t=>{
      for(let j=0;j<=3;j++)for(let i=0;i<=n;i++){
        const u=i/n,phase=8*u-4.1*t+.38*j+x
        v.setXYZ(j*(n+1)+i,length*u*(.94+.044*Math.cos(phase)),length*(.31-.203*j-.15*u+.031*u*Math.sin(phase)),length*u*(.24*Math.sin(phase)+.132-u*.34)-length*.085*j)
      }
      v.needsUpdate=true
      geo.computeVertexNormals()
    })
  }
  function garland(x,z,end,y){
    const count=Math.ceil((end-x)/.75)
    for(let i=0;i<=count;i++){
      const u=i/count,a=pi*u,k=x+u*(end-x),h=y-.75*Math.sin(a)
      if(i<count)box(iron,k+.37,h-.053*Math.cos(a),z,.81,.039,.037,0,0,-.17*Math.cos(a))
      orb(amber,k,h-.094,z,.143)
      if(i>0&&i<count){
        const c=[blue,white,red][(i-1)%3]
        place('pediment',c,k,h-.11,z+.06,.57,.634,.034,-.48,0,pi)
      }
    }
    for(const xx of [x,end]){
      disk(iron,xx,y*.49,z,.089,y)
      orb(amber,xx,y+.075,z,.19)
    }
  }
  function flowerbed(x,z,w,d){
    const r=.5*d
    ao(x,z,w*.69,d*.87)
    box(0x754c2e,x,.148,z,w,.263,d)
    for(const s of [-1,1]){
      box(stone,x,.183,z+s*r,w+.16,.192,.087)
      box(stone,x+s*w*.5,.183,z,.091,.192,d)
    }
    const a=choose(accents),b=choose(style.bloom)
    for(let i=0;i<w*3.2;i++){
      const xx=x-.5*w+.13+i*.303
      shrub(xx,.317,z,.59,.79,.51,choose(style.leaf),5)
      for(let j=-1;j<2;j++)flower(xx+rand()*.19-.095,z+j*d*.295,.39,j?b:a,.147)
    }
  }

  function pad(x,z){
    treeShadow(x,z,1.71)
    disk(0x283739,x,.038,z,2.428,.046)
    disk(wet?0x566271:0x765d46,x,.065,z,2.304,.028)
    disk(wet?0x82919c:0xb8a17a,x,.081,z,1.992,.011)
    for(let i=0;i<28;i++){
      const a=i/14*pi,s=Math.sin(a),c=Math.cos(a)
      box(i%2?stone:cream,x+s*1.202,.061,z+c*1.202,.232,.085,.181,0,a)
      if(i%7===0)disk(iron,x+s*.878,.092,z+c*.878,.092,.012)
    }
  }

  // Warm lamps, ribbon beds and benches leave the full path and pad footprints clear.
  for(const [x,z] of pads)pad(x,z)
  for(const [x,z,w] of [[-.5,-3,3.11],[-7.5,-3,2.63],[-1.5,3,2.73],[5,3,1.93],[13.45,-4.88,3.7],[-13,-11.3,3.1],[-3,9.52,4.81]]){
    flowerbed(x,z,w,.796)
  }
  for(const [x,z,h] of [[-17.35,-3.96],[-8.75,-8.13],[8.95,-7.95],[-6.96,2.48,1.91],[4.86,-2.61,1.9],
    [-10.6,7.36],[10.06,8.29],[16.19,8.26],[11.3,-4.58],[15.61,-4.56],[-17.63,3.6],[-13.49,4.66],[.03,8.28]]){
    lamp(x,z,h)
  }
  garland(-9.33,-9.6,8.57,2.45)
  garland(-9.6,10.66,9.45,2.59)
  // Narrow grass tufts catch the light beside the kerb.
  for(const [a,b,z] of [[-19,7,-6],[-9,7,0],[-9,10,6]])for(let i=0;i<(b-a)*10;i++){
    const x=a+rand()*(b-a),s=rand()<.5?-1:1,zz=z+s*(1.412+rand()*.16)
    if((x>5.46&&z<6)||(x<-7.46&&z>-6))continue
    for(let j=0;j<3;j++){
      const h=.12+rand()*.244
      place('spike',snow?frost:choose(grass),x+rand()*.119,h*.5,zz,.07,h,.06,rand()*.6,rand()*pi)
    }
    if(i%11===0)flower(x,zz,.072,choose(style.bloom),.079)
  }
  for(let i=-5;i<=5;i++){
    const x=i*7.7
    building(x,-15.58,7.53)
    building(x,22.4,7.54)
    if(i>2||i<-2)building(x+Math.sign(x)*2.8,3.8,7.43)
    if(Math.abs(i)>3)continue
    tree(x-2.37,12.38,.88+rand()*.28,snow)
    tree(x-.29,13.61,1.03+rand()*.27,snow)
    tree(x+1.24,-11.69,.88+rand()*.4,snow)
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
  tree(-9.85,-8.78,.77,snow)
  tree(-16.15,-9.41,1.17,level===2)
  market(-13,-9.24,red)
  market(11.37,-8.57,level===1?blue:red)
  market(15.69,-8.66,level===1?red:0x23867d)
  tree(17.16,-3.45,1.05,level===2)
  for(const x of [-16.41,-13.75])hedge(x,-3.02,2.37,.78)
  planter(-15.17,-2.95,2.1,.89)
  hedge(9.46,.11,1.44,.75)
  tree(-15.77,-.57,.96,snow)
  tree(16.85,3.32,1,level===2)
  fountain(-15.37,3.52,1.69)
  fountain(13.45,-1.37,1.97)
  hedge(-12.82,6.81,3.71,.89)
  tree(-14.65,8.5,.87,level===2)
  bench(-11.92,5.81)
  bench(10.45,-.49)
  bench(16.65,-1.14)
  planter(13.38,1.59,3.04)
  hedge(17.34,6.36,.74,4.7)
  mairie()
  gate(-20.67,-6)

  const terrain=panel(ground,0,.026,0,68,51,-pi/2)
  box(new THREE.Color(style.grass),0,-.071,0,96,.134,77)
  const mat=new THREE.MeshLambertMaterial({vertexColors:true})
  const bright=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false})
  const foliage=foliageMap(snow)
  const leaves=new THREE.MeshLambertMaterial({map:foliage,alphaTest:.49,side:THREE.DoubleSide,emissive:snow?0x2d3e51:0x061205})
  textures.push(foliage)
  materials.push(mat,bright,leaves)
  for(const [name,geo] of Object.entries(primitives)){
    const batch=batches[name]
    if(!batch.matrix.length){geo.dispose();continue}
    const lit=name==='orb'||name==='glass'||name==='glow'
    const finish=name==='glow'?lampMat:lit?bright:name==='leaf'?leaves:mat
    const mesh=new THREE.InstancedMesh(geo,finish,batch.matrix.length/16)
    mesh.instanceMatrix.array.set(batch.matrix)
    mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(batch.color),3)
    mesh.castShadow=!lit&&name!=='shard'&&name!=='leaf'
    mesh.receiveShadow=!lit
    root.add(mesh)
    batch.color.length=batch.matrix.length=0
  }
  if(wet){
    // Metallic puddles borrow reflections from the same probe as the vehicles.
    const ice=new THREE.MeshStandardMaterial({color:0x6885a4,roughness:.083,metalness:.71,envMapIntensity:1.04,transparent:true,opacity:.57,depthWrite:false})
    materials.push(ice)
    const puddles=new THREE.InstancedMesh(new THREE.CircleGeometry(1,17),ice,149)
    const rings=new THREE.InstancedMesh(new THREE.RingGeometry(.87,1,16),rippleMat,31)
    for(let i=0;i<puddles.count;i++){
      let x=0,z=0
      if(i<54){
        const [a,b,c]=[[-16,6,-6],[-8,6,0],[-8,10,6]][i%3]
        x=a+(b-a)*rand();z=c+(rand()-.5)*1.32
      }else{x=rand()*50-25;z=rand()*26-13}
      dummy.position.set(x,.032,z);dummy.scale.set(.23+rand()*.742,.085+rand()*.22,1)
      dummy.rotation.set(-pi/2,0,(rand()-.5)*.81)
      dummy.updateMatrix();puddles.setMatrixAt(i,dummy.matrix)
      if(i<rings.count)anim.push(t=>{
        const u=.065+.162*((2*t+i*.337)%1)
        dummy.position.set(x,.038,z);dummy.scale.set(u,u,1);dummy.rotation.set(-pi/2,0,0)
        dummy.updateMatrix();rings.setMatrixAt(i,dummy.matrix)
        if(i===rings.count-1)rings.instanceMatrix.needsUpdate=true
      })
    }
    rings.frustumCulled=false;root.add(puddles,rings)
    rings.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    terrain.material=new THREE.MeshStandardMaterial({map:terrain.material.map,metalness:.1,roughness:.52,envMapIntensity:.35})
    materials.push(terrain.material)
  }

  const wavelets=new THREE.InstancedMesh(new THREE.RingGeometry(.19,.213,20),rippleMat,ripples.length)
  wavelets.frustumCulled=false
  wavelets.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  root.add(wavelets)
  const spray=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.048,0),rippleMat,drops.length)
  spray.frustumCulled=false
  spray.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  root.add(spray)
  let time=0
  function update(dt){
    time+=dt
    for(const tick of anim)tick(time)
    dummy.rotation.set(-pi/2,0,0)
    for(let i=0;i<ripples.length;i++){
      const radius=.43+((time*1.89+i*.356)%1)*1.12
      dummy.position.copy(ripples[i]);dummy.scale.set(radius,radius,1)
      dummy.updateMatrix();wavelets.setMatrixAt(i,dummy.matrix)
    }
    wavelets.instanceMatrix.needsUpdate=true
    for(let j=0;j<drops.length;j++){
      const d=drops[j]
      d.pos((time*1.42+d.phase)%1,dummy.position)
      dummy.scale.set(1,1.66,1)
      dummy.rotation.set(0,0,0)
      dummy.updateMatrix();spray.setMatrixAt(j,dummy.matrix)
    }
    spray.instanceMatrix.needsUpdate=true
  }
  update(0)
  return {
    update,
    dispose(){
      root.removeFromParent()
      for(const child of root.children){
        if(child.isInstancedMesh)child.dispose()
        if(!child.isSprite)child.geometry.dispose()
      }
      for(const item of [...textures,...materials])item.dispose()
    }
  }
}
