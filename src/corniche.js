import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'

const {sin,cos,PI}=Math
const cream=0xffecc9,white=0xf5fbff,iron=0x20323b,wood=0x63382a
const tricolor=[0x1956a2,0xfffcf2,0xe83229]
const towns=[
  {name:'SAINT-RÉMY',shop:['LE PETIT ZINC','CONFISERIE','HÔTEL DU SOLEIL','LE MOULIN','SAVONNERIE','MARCHÉ PROVENÇAL'],
    walls:[0xf6c999,0xf6ac70,0xffe6bc,0xeaa57b],shutter:[0x217872,0x34678a,0x84914c,0x187674],roof:0xba4b29,green:[0x658237,0xb0be44,0x72a13c,0x4f912f],grass:0x97a947},
  {name:'PONT-L’ÉVÊQUE',shop:['CIDRERIE','AU BON BEURRE','HÔTEL NORMAND','LA FROMAGERIE','LE BON COIN','LES POMMIERS'],
    walls:[0xffead1,0xead8b9,0xf5d5bb,0xffebd8],shutter:[0x456456,0x784138,0xa44042,0x33536c],roof:0x3c4656,green:[0x417850,0x659849,0x527953,0x46673f],grass:0x609252},
  {name:'CHAMONIX',shop:['LE CHAMOIS','AU VIEUX CHALET','HÔTEL DES ALPES','CRÊPERIE','LE TÉLÉPHÉRIQUE','ÉCOLE DE SKI'],
    walls:[0xf5d5ab,0xebc19c,0xffe5b4,0xd1a77d],shutter:[0x8e3030,0x3d554b,0x824038,0x635246],roof:0xe6ecff,green:[0x345457,0x366866,0x38656a,0x26485c],grass:0xd9e8ff}
]
function canvas(w,h=w){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c.getContext('2d')
}
function map(ctx,repeat=false){
  const texture=new T.CanvasTexture(ctx.canvas)
  texture.colorSpace=T.SRGBColorSpace
  if(repeat)texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.anisotropy=4
  return texture
}

function asphalt(level,rand){
  const c=canvas(1024)
  c.fillStyle=['#7b716b','#46505a','#707689'][level]
  c.fillRect(0,0,1024,1024)
  for(const n of [16,64,256]){
    const p=canvas(n),im=p.createImageData(n,n)
    for(let i=0;i<im.data.length;i+=4){
      const k=rand()*255
      im.data[i]=im.data[i+1]=im.data[i+2]=k;im.data[i+3]=25
    }
    p.putImageData(im,0,0);c.drawImage(p.canvas,0,0,1024,1024)
  }
  for(const x of [126,379,633,888]){
    const g=c.createLinearGradient(x-72,0,x+72,0)
    g.addColorStop(0,'#1a1b2000');g.addColorStop(.5,'#1a1b2037');g.addColorStop(1,'#1a1b2000')
    c.fillStyle=g;c.fillRect(x-72,0,144,1024)
  }
  for(let i=0;i<20;i++){
    let x=rand()*1024,y=rand()*1024
    c.strokeStyle='#22233759';c.lineWidth=rand()*1.9+.3
    c.beginPath();c.moveTo(x,y)
    for(let j=0;j<14;j++)c.lineTo(x+=rand()*22-9,y+=rand()*33-12)
    c.stroke()
  }
  c.fillStyle='#fffae7';c.fillRect(504,300,16,277)
  for(const flip of [false,true]){
    c.save()
    if(flip){c.translate(1024,0);c.scale(-1,1)}
    c.fillStyle='#aca09a';c.fillRect(0,0,32,1024)
    for(let y=0;y<1024;y+=64){
      c.fillStyle='#3c3635';c.fillRect(0,y,32,2)
      c.fillStyle='#ded1c1';c.fillRect(31,y,2,63)
    }
    c.fillStyle='#f9efd6';c.fillRect(52,0,11,1024)
    for(let j=0;j<12;j++){c.fillStyle='#302e2a';c.fillRect(2,290+j*7,28,5)}
    if(level===2){
      c.fillStyle='#d5e0ed';c.fillRect(0,0,52,1024)
      for(let j=0;j<2000;j++){
        c.fillStyle=rand()<.4?'#dceaffad':'#edf8fff0'
        c.beginPath();c.ellipse(rand()**2.5*113,rand()*1024,2+rand()*12,3+rand()*24,rand()*.45,0,2*PI);c.fill()
      }
    }
    const shade=c.createLinearGradient(0,0,195,0)
    shade.addColorStop(0,'#131622a6');shade.addColorStop(.23,'#15192136');shade.addColorStop(1,'#1b243900')
    c.fillStyle=shade;c.fillRect(0,0,195,1024);c.restore()
  }
  const pixels=c.getImageData(0,0,1024,1024)
  for(let i=0;i<pixels.data.length;i+=4){
    const l=(rand()-.5)*53-(rand()<.014?63:0)
    for(let j=0;j<3;j++)pixels.data[i+j]+=l
  }
  c.putImageData(pixels,0,0)
  return map(c,true)
}

// Builders work in absolute z. A narrow, curved strip follows the road
// centreline and samples the same height function as the rider every 50 cm.
function street(root,route,level,rand,clock){
  const data=[],uv=[],indices=[]
  for(let z=-116;z<=route.length+40;z+=.5){
    const n=data.length/3
    for(const s of [-1,1]){
      data.push(route.x(z)+s*4.3,route.y(z)-.002,z)
      uv.push(s<0?0:1,-z/10)
    }
    if(n)indices.push(n-2,n,n-1,n-1,n,n+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(data,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  const texture=asphalt(level,rand)
  const mat=new T.MeshStandardMaterial({map:texture,roughness:level===1?.4:.84,bumpMap:texture,bumpScale:.042})
  const road=new T.Mesh(g,mat);road.receiveShadow=true;root.add(road)
  if(level!==1)return {update(){},dispose(){}}
  // A single short-range reflection plane follows the local tangent. The far
  // reflection fades out before the slope changes become visible.
  const mirror=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:448,textureHeight:256,clipBias:.001,multisample:0})
  mirror.getRenderTarget().texture.type=T.UnsignedByteType
  const proj={value:new T.Matrix4()},inverse=new T.Matrix4(),live={value:0}
  road.onBeforeRender=(renderer,scene,camera)=>{
    live.value=renderer.shadowMap.enabled?1:0
    if(!live.value)return
    road.visible=false
    mirror.onBeforeRender(renderer,scene,camera)
    road.visible=true
    proj.value.copy(mirror.material.uniforms.textureMatrix.value).multiply(inverse)
  }
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uPlane=proj
    shader.uniforms.uMirror=mirror.material.uniforms.tDiffuse
    shader.uniforms.uLive=live
    shader.uniforms.uTime=clock
    shader.vertexShader='varying vec3 vStreet;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vStreet=position;
    `)
    shader.fragmentShader='varying vec3 vStreet; uniform mat4 uPlane; uniform sampler2D uMirror; uniform float uLive,uTime;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(uLive>.5){
        vec4 st=uPlane*vec4(vStreet,1.);
        vec2 p=vStreet.xz;
        vec2 perturb=vec2(sin(p.x*39.+p.y*47.+uTime*2.),cos(p.y*18.-p.x*29.+uTime*3.));
        vec2 lookup=clamp(st.xy/st.w+perturb*.003,vec2(.01),vec2(.99));
        vec3 reflection=texture2D(uMirror,lookup).rgb*.6+
          .2*(texture2D(uMirror,lookup+vec2(.0,.006)).rgb+texture2D(uMirror,lookup-vec2(.0,.006)).rgb);
        float puddle=.38+.1*cos(p.x*4.+sin(p.y*3.))+.07*sin(p.y*9.+cos(p.x*3.));
        float amount=(1.-smoothstep(12.,32.,abs(vStreet.z-cameraPosition.z)))*(1.-smoothstep(.19,.62,diffuseColor.g));
        outgoingLight=mix(outgoingLight,reflection*vec3(.67,.81,1.),puddle*amount);
      }
      #include <opaque_fragment>
    `)
  }
  return {
    update(d){
      mirror.position.set(route.x(d),route.y(d),d)
      mirror.rotation.x=-PI/2-Math.atan(route.slope(d))
      mirror.updateMatrixWorld()
      inverse.copy(mirror.matrixWorld).invert()
    },
    dispose(){mirror.geometry.dispose();mirror.dispose()}
  }
}

function atlas(style,level,rand){
  const c=canvas(1024,2048)
  const texts=[...style.shop,'DÉPART','ARRIVÉE',style.name,'LA DESCENTE','DANGER','LE COL']
  const bg=['#1b5553','#962c31','#274062','#af4134','#386055','#174265']
  for(let i=0;i<texts.length;i++){
    const y=i*96
    c.fillStyle=i===7?'#d62128':bg[i%6];c.fillRect(0,y,1024,96)
    c.fillStyle=c.strokeStyle=i===2?'#ffcd68':'#fff3da';c.lineWidth=2
    c.strokeRect(9,y+6,1006,84)
    if(i===6||i===7)for(const x of [12,850])for(let j=0;j<4;j++)for(let k=0;k<8;k++)if((j+k)%2===0)c.fillRect(x+k*20,y+8+j*20,20,20)
    c.font=i<6?'bold 68px Georgia, serif':'900 87px "Barlow Condensed", sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    c.fillText(texts[i],512,y+51,868)
  }
  // Lit windows, café drapes and reflections, inset into real shutters.
  for(let i=0;i<4;i++){
    const hot=level===2?i!==1:level===1&&i===0
    c.save();c.translate(i*256,1152);c.beginPath();c.rect(0,0,256,384);c.clip()
    const shade=c.createLinearGradient(0,0,0,384)
    shade.addColorStop(0,hot?'#ffcf6d':'#2e4559');shade.addColorStop(.5,hot?'#ffe8a6':'#87adbe')
    shade.addColorStop(1,hot?'#a44627':'#273445')
    c.fillStyle=shade;c.fillRect(0,0,256,384)
    if(hot){
      c.fillStyle='#5e3325';c.fillRect(127,0,3,103)
      c.beginPath();c.moveTo(117,89);c.lineTo(141,89);c.lineTo(164,117);c.lineTo(93,117);c.fill()
      c.fillStyle='#ffffdb';c.beginPath();c.arc(128,115,15,0,Math.PI);c.fill()
    }else{
      c.fillStyle='#1022349c'
      for(let j=-1;j<3;j++){
        const x=104*j,y=144+rand()*71
        c.beginPath();c.moveTo(x,y);c.lineTo(x+52,y-50);c.lineTo(x+104,y);c.lineTo(x+104,390);c.lineTo(x,390);c.fill()
        c.fillRect(x+6,y-38,15,54)
      }
    }
    if(i!==3){
      c.fillStyle='#ffecc277'
      for(const x of [0,256]){
        c.beginPath();c.moveTo(x,0);c.lineTo(x===0?94:162,0)
        c.quadraticCurveTo(x===0?32:224,155,x===0?11:245,277)
        c.lineTo(x===0?47:209,384);c.lineTo(x,384);c.fill()
      }
    }
    c.fillStyle=hot?'#623726':'#ebdbc0'
    for(const x of [0,126,250])c.fillRect(x,0,7,384)
    for(const y of [0,122,258,379])c.fillRect(0,y,256,8)
    c.restore()
  }
  for(let i=0;i<4;i++){
    const x=i*256
    c.fillStyle='#c83022';c.beginPath();c.arc(x+128,1664,123,0,2*PI);c.fill()
    c.fillStyle='#fff9ef';c.beginPath();c.arc(x+128,1664,103,0,2*PI);c.fill()
    c.fillStyle='#142637';c.font='900 115px sans-serif';c.fillText(['30','50','18%','!'][i],x+128,1672,192)
  }
  c.fillStyle='#143755';c.fillRect(0,1792,1024,256)
  c.strokeStyle='#fffbec';c.strokeRect(8,1800,1008,240)
  c.font='900 120px "Barlow Condensed",sans-serif';c.fillStyle='#ffffff'
  c.fillText(style.name,512,1926,950)
  return map(c)
}

function leafMap(snow,rand){
  const c=canvas(256)
  c.translate(128,128)
  if(snow){
    c.lineCap='round'
    for(let i=0;i<46;i++){
      const y=-111+i*4.6,w=12+2.06*i
      for(const s of [-1,1]){
        const end=s*w*(.72+rand()*.45)
        for(let j=0;j<2;j++){
          c.beginPath();c.moveTo(0,y-j*4)
          c.quadraticCurveTo(end*.7,15+y-j*4,end,y+6+rand()*12-j*6)
          c.lineWidth=j?5+rand()*6:14
          c.strokeStyle=j?'#edf7ff':'#163b42';c.stroke()
        }
      }
    }
  }else{
    for(let i=0;i<245;i++){
      const angle=i*2.39,r=111*rand()**.59
      const x=cos(angle)*r,y=sin(angle)*r,g=Math.floor(154+76*rand()-y*.23)
      c.fillStyle='rgb('+g+','+g+','+Math.floor(.87*g)+')'
      c.beginPath();c.ellipse(x,y,6+rand()*14,5+rand()*7,angle,0,2*PI);c.fill()
    }
  }
  return map(c)
}

// Layered ridges beyond the visible end of the road. Near objects remain
// fixed on the slope, distant silhouettes follow the rider beneath the sky.
function ridge(level,rand){
  const pos=[],rgb=[],tint=new T.Color(),haze=new T.Color([0xffdfb8,0xacc5da,0xc5c7ef][level])
  const stone=[0xae8272,0x628392,0x6e7299][level]
  const fog=new T.Color([0xffdeb5,0xa4bbc8,0xb2b4d2][level])
  const vertex=(p,c,v)=>{
    pos.push(...p);tint.setHex(c).multiplyScalar(v).lerp(haze,.39)
    tint.lerp(fog,1-T.MathUtils.smoothstep(p[1]/Math.hypot(p[0],p[2]),.16,.33))
    rgb.push(tint.r,tint.g,tint.b)
  }
  for(let layer=0;layer<3;layer++){
    const r=86+layer*22
    let previous
    for(let i=0;i<180;i++){
      const a=i/179*2.7-1.35,t=a+layer*2.34
      const k=.48+.31*Math.abs(cos(t*5))+.31*sin(t*9)+.09*cos(t*26)+.08*rand()
      const h=.163+layer*.025+k*[.129,.101,.223][level]
      const point=(v,y,tilt=0)=>[v*sin(a+tilt),y,-v*cos(a+tilt)]
      const current=[point(r-13,-8,.083*sin(3*t)),point(r-6,h*r*(.61+.083*cos(4*t)+.06*rand()),.055*sin(6*t)),point(r,h*r)]
      if(previous){
        const [p,q,b]=previous,[x,y,z]=current
        const snowy=level===2&&h>.322
        const peak=snowy?0xffefe3:stone,slope=snowy?0x7594c1:stone,v=(z[1]>b[1]?1.16:.76)*(1+layer*.09)
        vertex(p,stone,.55);vertex(x,stone,.55);vertex(y,slope,v)
        vertex(p,stone,.55);vertex(q,slope,v);vertex(y,slope,v)
        vertex(q,slope,v);vertex(y,slope,v);vertex(b,peak,v)
        vertex(b,peak,v);vertex(y,slope,v*.88);vertex(z,peak,v)
      }
      previous=current
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  return new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}))
}

function plaster(){
  const grain=canvas(256),pixels=grain.createImageData(256,256)
  let seed=873
  for(let i=0;i<pixels.data.length;i+=4){
    seed=Math.imul(seed,1664525)+1013904223>>>0
    pixels.data[i]=seed&255;pixels.data[i+1]=(seed>>>8)&255
    pixels.data[i+2]=(seed>>>16)&255;pixels.data[i+3]=255
  }
  grain.putImageData(pixels,0,0)
  const field=map(grain,true)
  field.colorSpace=T.NoColorSpace
  const mat=new T.MeshLambertMaterial()
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uGrain={value:field}
    shader.vertexShader='varying vec3 vHouse;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vHouse=(instanceMatrix*vec4(position,1.)).xyz;
    `)
    shader.fragmentShader='varying vec3 vHouse; uniform sampler2D uGrain;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 uvMeters=vHouse.xz+vHouse.y*vec2(.36,.63);
      vec3 fleck=texture2D(uGrain,uvMeters*.53).rgb-.5;
      vec3 broad=texture2D(uGrain,uvMeters*.028).rgb-.5;
      diffuseColor.rgb*=1.+dot(fleck,vec3(.18,.085,.07))+dot(broad,vec3(.074,.042,.032));
    `)
  }
  mat.addEventListener('dispose',()=>field.dispose())
  return mat
}

export function corniche(scene,route,level=0){
  let seed=8077+level*177
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
  const choose=a=>a[Math.floor(rand()*a.length)]
  const snow=level===2,wet=level===1,style=towns[level],end=route.length
  const root=new T.Group(),clock={value:0}
  root.name='Descente · '+style.name
  scene.add(root)
  const road=street(root,route,level,rand,clock)
  const hills=ridge(level,rand);root.add(hills)
  const decals=new T.MeshLambertMaterial({map:atlas(style,level,rand),alphaTest:.48,side:T.DoubleSide})
  const leaves=new T.MeshLambertMaterial({map:leafMap(snow,rand),alphaTest:.39,side:T.DoubleSide})
  const lit=new T.MeshBasicMaterial()
  const solids=plaster()
  const occlusion=canvas(96)
  const gradient=occlusion.createRadialGradient(48,48,1,48,48,48)
  gradient.addColorStop(0,'#1b1020b7');gradient.addColorStop(.28,'#15132656')
  gradient.addColorStop(1,'#27172a00');occlusion.fillStyle=gradient;occlusion.fillRect(0,0,96,96)
  const contact=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:map(occlusion)})
  leaves.onBeforeCompile=shader=>{
    shader.uniforms.uTime=clock
    shader.vertexShader='uniform float uTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      transformed.x+=.014*sin(uTime*1.72+instanceMatrix[3].z*2.1)*(.5+position.y);
    `)
  }
  const triangle=new T.Shape()
  triangle.moveTo(-.5,0);triangle.lineTo(.5,0);triangle.lineTo(0,1);triangle.closePath()
  const shapes={
    block:new T.BoxGeometry(),lamp:new T.BoxGeometry(),leaf:new T.PlaneGeometry(),shadow:new T.PlaneGeometry().rotateX(-PI/2),
    log:new T.CylinderGeometry(.42,.52,1,7),cone:new T.ConeGeometry(.5,1,8),
    bush:new T.IcosahedronGeometry(.5,0),
    gable:new T.ExtrudeGeometry(triangle,{bevelEnabled:false,depth:1}).translate(0,0,-.5),
  }
  const chunks=new Map(),length=26
  const section=z=>{
    const i=Math.floor(z/length)
    if(!chunks.has(i))chunks.set(i,{i,parts:{},labels:[],uv:[],group:new T.Group()})
    return chunks.get(i)
  }
  const matrix=new T.Matrix4(),point=new T.Vector3(),size=new T.Vector3(),rot=new T.Quaternion(),e=new T.Euler(),tint=new T.Color()
  function part(kind,c,x,y,z,w,h,d,pitch=0,yaw=0,roll=0,shear=false){
    const items=section(z).parts
    const base=items[kind]??={positions:[],colors:[],fine:{positions:[],colors:[]}}
    const fine=Math.max(w,h,d)<.65||(Math.min(w,h,d)<.1&&Math.max(w,h,d)<2.9)
    const batch=fine?base.fine:base
    rot.setFromEuler(e.set(pitch,yaw,roll,'YXZ'))
    matrix.compose(point.set(route.x(z)+x,y,z),rot,size.set(w,h,d))
    if(shear){
      const slope=route.x(z+.5)-route.x(z-.5)
      matrix.elements[8]+=slope*matrix.elements[10]
      matrix.elements[4]+=slope*matrix.elements[6]
    }
    matrix.toArray(batch.positions,batch.positions.length)
    tint.setHex(c)
    if(kind==='lamp')tint.multiplyScalar(level===0?1.13:2.68)
    tint.toArray(batch.colors,batch.colors.length)
  }
  const block=(...args)=>part('block',...args)
  const pole=(c,x,y,z,w,h)=>part('log',c,x,y,z,w,h,w)
  const bush=(...args)=>part('bush',...args)
  // Opposite faces use opposite U directions so shop names read correctly.
  function sign(id,x,y,z,w,h,side=0){
    const {labels,uv}=section(z)
    const cx=route.x(z)+x,dx=side===0?w/2:0,dz=side*w/2
    let a=0,b=id*96,tw=1024,th=96
    if(id>=12&&id<16){a=(id-12)*256;b=1152;tw=256;th=384}
    if(id>=16&&id<20){a=(id-16)*256;b=1536;tw=256;th=256}
    if(id===20){b=1792;th=256}
    for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
      labels.push(cx+s*dx,y+t*h/2,z+s*dz)
      uv.push((a+(s<0?2:tw-2))/1024,1-(b+(t<0?th-2:2))/2048)
    }
  }

  function shadow(x,z,width,depth){
    part('shadow',0xffffff,x,route.y(z)+.137,z,width,1,depth,-Math.atan(route.slope(z)),0,0,true)
  }
  function ground(){
    // Slabs touch at their sloped ends. Each curb tile stays outside the
    // rideable 8.6 m strip, including in the S bends.
    for(let z=-110;z<end+34;z++){
      const y=route.y(z),tilt=-Math.atan(route.slope(z)),d=1/cos(tilt)
      block(style.grass,0,y-.21,z,72,.36,d+.03,tilt)
      for(const s of [-1,1]){
        const tone=snow?0xe7eeff:choose([0xd4c0a3,0xc9ae9b,0xcdbaa7])
        block(snow?0xd4e1f6:0x9d8b7b,s*7.14,y+.004,z,5.3,.185,d+.02,tilt,0,0,true)
        for(let j=0;j<4;j++)block(tone,s*(5.17+1.31*j),y+.055,z,1.298,.133,d-.013,tilt,0,0,true)
        block(snow?0xeeeefb:0xecddc5,s*4.407,y+.073,z,.207,.16,d-.012,tilt,0,0,true)
        if(snow&&rand()>.42)bush(white,s*(4.73+rand()*.16),y+.128,z,.5,.18+rand()*.23,.99)
      }
    }
    for(let z=-40;z<end+18;z+=78){
      for(let j=-4;j<=4;j++)block(cream,j*.88,route.y(z)+.008,z,.48,.009,2.2,-Math.atan(route.slope(z)))
    }
    for(const z of [0,end])for(let i=0;i<16;i++)for(let row=0;row<2;row++){
      const t=z+.53*row
      if((i+row)%2===0)block(white,(i-7.5)*.53,route.y(t)+.008,t,.53,.01,.546,-Math.atan(route.slope(t)))
    }
  }

  function tree(s,z,x,scale){
    const y=route.y(z),a=s*x
    if(x<10)shadow(a,z,2.3*scale,2.23*scale)
    pole(wood,a,y+scale*1.9,z,.32*scale,scale*4)
    if(snow){
      const size=scale*8
      for(let j=0;j<3;j++){
        const w=(.52-.101*j)*size,b=y+size*(.35+.19*j)
        part('cone',choose(style.green),a,b,z,w,.53*size,w)
        part('cone',0xf3faff,a,b+size*.062,z,w*.78,.45*size,w*.78)
        for(let k=0;k<6;k++){
          const ang=k*PI/3+j*.58
          part('leaf',0xf5fbff,a+sin(ang)*w*.29,b-.05*size,z+cos(ang)*w*.29,w*.97,.57*size,1,-.38,ang)
        }
      }
      for(let j=0;j<5;j++)part('leaf',0xffffff,a,y+size*.55,z,size*.74,size,1,0,j*.63)
    }else{
      const slender=!level&&rand()<.25
      for(let j=0;j<7;j++){
        const r=slender?.55:1.24,ang=j*2.4
        const width=scale*(slender?1.4:2.61),b=y+scale*(slender?2+j*.81:6.25-j*.33)
        const px=a+r*cos(ang),pz=z+r*sin(ang),color=choose(style.green)
        bush(color,px,b,pz,width,width*1.21,width)
        for(let i=0;i<4;i++)part('leaf',color,px+cos(i*1.6)*width*.28,b,pz+sin(i*1.6)*width*.28,width*1.45,width*1.4,1,-.3,i*1.57,ang)
      }
    }
  }
  function flowers(x,y,z,w){
    block(0x964934,x,y,z,.39,.29,w)
    block(0x4e692a,x,y+.18,z,.44,.17,w)
    for(let i=0;i<w*5;i++){
      const c=snow?white:choose([0xff4266,0xffccb9,0xc42947,0xe9528d,0xffc539])
      bush(c,x,y+.21+rand()*.18,z-w*.5+i*.2,.36,.25,.3)
    }
  }
  function house(s,z,index){
    const f=7.65+rand()*1.5,w=8.24+rand()*.74,base=route.y(z)
    const shutter=choose(style.shutter),wall=choose(style.walls),trim=snow?wood:cream
    const stories=1+Math.floor(rand()*2.38),h=4.2+stories*2.86
    const shop=index%3!==0,id=(index+(s>0?3:0)+60)%6
    // Sills and balconies stay level on cut-in foundations even on steep slopes.
    const cx=route.x(z)
    const facade=(c,depth,y,u,width,height,thickness,roll=0)=>block(c,s*(f-depth)+cx-route.x(z+u),base+y,z+u,thickness,height,width,0,0,roll)
    const panel=(n,depth,y,u,width,height)=>sign(n,s*(f-depth)+cx-route.x(z+u),base+y,z+u,width,height,s)
    block(wall,s*(f+3.1),base+h/2-.91,z,6.2,h+1.82,w)
    facade(0x9a7965,.03,-.57,0,w,2.36,.16)
    for(const j of [-1,1])facade(trim,.1,h/2,w*.475*j,.34,h,.22)
    const pitch=wet?.8:snow?.52:.37
    const rise=Math.tan(pitch)*(w+.69)*.5
    part('gable',wall,s*(f+3.1),base+h,z,w,rise,6.2,0,PI/2)
    facade(snow?white:trim,.35,h,0,w+.68,.21,.65)
    for(const j of [-1,1]){
      const zz=z+j*(w+.69)*.25
      block(style.roof,s*(f+3.1)+cx-route.x(zz),base+h+rise*.5,zz,7.46,.21,(w+.69)*.5/cos(pitch),pitch*j)
    }
    block(wet?0x8e5142:0xcc9b77,s*(f+3.2),base+h+rise*.94,z-1.89,.81,2.52,.71)
    block(snow?white:iron,s*(f+3.2),base+h+rise*.94+1.25,z-1.89,1,.21,.96)
    if(wet){
      for(let k=0;k<8;k++)facade(wood,.12,h*.52,(k-3.5)*w/7,.18,h,.23)
      for(let k=0;k<7;k++){
        const u=(k-3)*w/7
        const depth=h*.6
        block(wood,s*(f-.03)+cx-route.x(z+u),base+depth,z+u,.21,2.67,.16,k%2?.44:-.44)
      }
      for(let k=-2;k<=2;k++)facade(wood,.08,h+rise*(.42-.113*Math.abs(k)),k*1.32,.19,rise*(.97-.26*Math.abs(k)),.18)
    }
    for(let j=0;j<stories;j++){
      const y=5.31+j*2.86,balcony=snow||j===0&&rand()<.52
      facade(snow?wood:wet?wood:cream,.14,y-1.29,0,w,.19,.31)
      if(snow)facade(0x8b5136,.09,y+.09,0,w,2.7,.21)
      for(const u of [-2.57,0,2.57]){
        facade(trim,.19,y,u,1.52,2.12,.21)
        panel(12+Math.floor(rand()*4),.31,y,u,1.33,1.89)
        for(const a of [-1,1]){
          facade(shutter,.23,y,u+a*.98,.43,1.97,.18)
          for(const k of [-1,1])facade(iron,.34,y+k*.65,u+a*.98,.36,.058,.07)
        }
        facade(snow?white:cream,.29,y-1,u,1.68,.16,.53)
        if(!balcony&&rand()<.56)flowers(s*(f-.46)+cx-route.x(z+u),base+y-.84,z+u,1.26)
      }
      if(balcony){
        facade(trim,.57,y-1.22,0,w-.61,.18,1.38)
        facade(snow?white:iron,1.26,y-.23,0,w-.62,.083,.103)
        for(let k=-13;k<=13;k++)facade(snow?wood:iron,1.26,y-.72,k*(w-.73)/26,snow?.16:.054,.92,.07)
        if(!snow)flowers(s*(f-1.42),base+y-.43,z,2.27)
      }
    }
    for(const u of [-2.35,0,2.35]){
      facade(shop?shutter:trim,.155,1.16,u,2.27,4.14,.28)
      panel(shop?12+id%4:13,.316,1.12,u,1.99,3.54)
    }
    if(shop){
      facade(shutter,.24,3.57,0,w-.52,.81,.41)
      panel(id,.46,3.57,0,w-.65,.71)
      for(let j=-8;j<=8;j++){
        const u=j*(w-.58)/17
        facade(j%2?cream:shutter,.82,2.94,u,(w-.58)/17+.004,.12,1.44,.28*s)
        facade(j%2?cream:shutter,1.47,2.66,u,(w-.58)/17+.004,.31,.08)
      }
    }else{
      for(let j=0;j<6;j++)facade(0xc9b099,j*.22,.08-j*.14,0,2.5,.24,.31)
      panel(20,.44,3.44,0,2.7,.62)
    }
  }
  function post(s,z){
    const y=route.y(z),x=s*5.19
    shadow(x,z,1.15,1.65)
    pole(iron,x,y+.51,z,.31,.95)
    pole(iron,x,y+2.25,z,.122,4.32)
    pole(iron,x,y+4.05,z,.51,.19)
    part('lamp',0xffda83,x,y+4.52,z,.47,.74,.47)
    part('cone',iron,x,y+5.08,z,1.08,.56,1.08)
    for(const a of [-1,1])pole(iron,x+a*.23,y+4.52,z+.23,.034,.81)
    pole(iron,x,y+5.34,z,.07,.45)
    if(!snow)flowers(x,y+3.26,z,.87)
    if(snow)bush(white,x,y+5.27,z,.74,.28,.7)
  }
  function overhead(z,type){
    const y=route.y(z)
    for(const s of [-1,1]){
      pole(iron,s*4.85,y+3.55,z,.105,7.03)
      if(type)block(0x951b32,s*4.85,y+.81,z,.68,1.45,.64)
    }
    const drop=x=>5.83+.05*x*x
    for(let i=0;i<21;i++){
      const x=(i-10)*9.7/21
      block(iron,x,y+drop(x),z,.54,.04,.04,0,0,Math.atan(.1*x))
      if(type===0){
        if(i%2!==0)part('lamp',0xffe7a6,x,y+drop(x)-.086,z,.12,.17,.12)
        else part('gable',tricolor[i%3],x,y+drop(x),z,.54,.65,.065,0,.24*sin(i),PI)
      }
    }
    if(type){
      block(iron,0,y+4.41,z,9.75,.97,.19)
      sign(type,0,y+4.41,z+.115,9.59,.91)
      for(const s of [-1,1]){
        block(iron,s*4.32,y+4.63,z,.1,1.56,.11,0,0,-s*.75)
        pole(iron,s*1.52,y+5.39,z,.053,1.34)
      }
      sign(8,0,y+5.17,z+.105,3.55,.56)
      for(let j=0;j<20;j++)part('lamp',0xffc248,(j-9.5)*.49,y+3.86,z+.1,.111,.111,.13)
    }
  }
  function clocktower(s,z){
    const x=s*13,y=route.y(z),height=wet?22:18
    block(cream,x,y+height/2,z,5,height,5)
    for(const h of [height-5,height])block(0xd2956d,x,y+h,z,5.62,.31,5.62)
    const faceZ=z+2.51,cx=x+route.x(z)-route.x(faceZ)
    block(iron,cx,y+height-2.5,faceZ,3.54,3.54,.18)
    part('lamp',0xffe29b,cx,y+height-2.5,faceZ+.11,3.28,3.28,.08)
    for(let j=0;j<12;j++){
      const a=j*PI/6
      block(iron,cx+sin(a)*1.33,y+height-2.5+cos(a)*1.33,faceZ+.17,.128,.3,.11,0,0,-a)
    }
    block(iron,cx-.34,y+height-2.28,faceZ+.23,.14,.95,.1,0,0,.97)
    block(iron,cx+.43,y+height-2.12,faceZ+.23,.12,1.2,.1,0,0,-.8)
    const spire=wet?8:4
    part('cone',style.roof,x,y+height+spire/2,z,7.69,spire,7.69)
    pole(iron,x,y+height+spire,z,.083,2.4)
  }
  const spans=[0,end]
  for(let z=39;z<end-18;z+=48)spans.push(z)
  const clear=z=>spans.every(t=>Math.abs(t-z)>1.65)
  ground()
  for(let i=-11;i<end/10+3;i++){
    const z=i*10+4
    for(const s of [-1,1]){
      const garden=(i*s+70)%7===0||rand()<.16
      if(garden){
        for(let j=0;j<3;j++)tree(s,z-3+j*3,9+rand()*2,.96+rand()*.45)
        for(let j=0;j<5;j++){
          const t=z-4+j*2
          block(snow?0xa9b8cb:0xbd976e,s*7,route.y(t)+.3,t,.65,1.16,2.15)
          flowers(s*7,route.y(t)+.94,t,2)
        }
      }else house(s,z,i)
      if((i+12)%4!==2)tree(s,z+5.15,7.77+rand()*1.24,.72+rand()*.48)
      tree(s,z+rand()*5,18+rand()*9,1.63+rand()*.73)
      if(i%2===0)post(s,clear(z-1.6)?z-1.6:z+2)
      if((i+12)%5===0){
        const x=s*4.95,t=clear(z+.6)?z+.6:z+3.1,y=route.y(t)
        shadow(x,t,.55,.81)
        pole(iron,x,y+1.35,t,.073,2.54)
        sign((i+12)%10===0?18:s>0?16:19,x,y+2.43,t+.061,.81,.81)
      }
    }
  }
  clocktower(1,-75)
  for(let z=58;z<end+16;z+=156)clocktower(z%312===58?-1:1,z)
  overhead(0,6);overhead(end,7)
  for(let z=39;z<end-18;z+=48)overhead(z,0)
  for(const chunk of chunks.values()){
    const {parts,group,labels,uv}=chunk
    root.add(group)
    for(const [kind,batch] of Object.entries(parts)){
      const mat=kind==='shadow'?contact:kind==='lamp'?lit:kind==='leaf'?leaves:solids
      const poses=batch.positions.concat(batch.fine.positions)
      const mesh=new T.InstancedMesh(shapes[kind],mat,poses.length/16)
      mesh.instanceMatrix.array.set(poses)
      mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(batch.colors.concat(batch.fine.colors)),3)
      mesh.userData.coarse=batch.positions.length/16
      mesh.receiveShadow=mat===solids
      group.add(mesh)
    }
    if(labels.length){
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(labels,3))
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      geo.computeVertexNormals()
      const signs=new T.Mesh(geo,decals)
      signs.receiveShadow=true;group.add(signs)
    }
    chunk.parts=chunk.labels=chunk.uv=null
  }
  function update(d,dt=0){
    clock.value+=dt
    road.update(d)
    hills.position.set(route.x(d),route.y(d),d)
    for(const {i,group} of chunks.values()){
      const delta=d-i*length
      group.visible=delta>-9&&delta<length+93
      if(!group.visible)continue
      for(const m of group.children)if(m.isInstancedMesh){
        m.count=delta<length+31?m.instanceMatrix.count:m.userData.coarse
        m.castShadow=delta<length+22&&m.material!==lit&&m.material!==contact
      }
    }
  }
  update(0)
  return {update,dispose(){
    root.removeFromParent();road.dispose()
    const materials=new Set([solids,leaves,lit,decals]),geometries=new Set(Object.values(shapes)),maps=new Set()
    root.traverse(o=>{
      if(!o.isMesh)return
      if(o.isInstancedMesh)o.dispose()
      geometries.add(o.geometry);materials.add(o.material)
    })
    for(const item of materials){if(item.map)maps.add(item.map);item.dispose()}
    for(const item of [...geometries,...maps])item.dispose()
  }}
}
