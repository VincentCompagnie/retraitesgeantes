import * as T from 'three'

const {sin,cos,PI}=Math,turn=PI*2
const blue=0x1767ad,red=0xe93831,white=0xfff9e3,gold=0xffb936,iron=0x253448
const colours=[
  {roof:0xcc5b30,wall:[0xffdb9d,0xf5c38a,0xffedc4,0xe29b6c],leaf:[0x63833c,0x829e41,0x4e863e]},
  {roof:0x34455d,wall:[0xf6e0c3,0xe6d7bf,0xe6c6bc,0xf9eccd],leaf:[0x26554a,0x3b684f,0x407452]},
  {roof:0x592c27,wall:[0x985e3a,0x894834,0x844e38,0x623936],leaf:[0x153346,0x2d594f,0x336356]}
]
function canvas(w,h=w){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c.getContext('2d')
}
function map(ctx){
  const texture=new T.CanvasTexture(ctx.canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  return texture
}

// Whole-square UVs keep the paint and kerbs concentric even on the joins
// between paving stones. The paint is broken up with the same aggregate.
function court(level,rand){
  const ctx=canvas(2048),snow=level===2,wet=level===1
  const p=canvas(256),tiles=[
    ['#bf956d','#cfa87f','#d3ac83','#c6a785','#bfa083'],
    ['#4c5967','#596477','#626678','#5f6b76','#55616e'],
    ['#8589a0','#898da0','#89899b','#8b8da5','#8b91ad']
  ][level]
  p.fillStyle=['#7b6254','#3e424b','#525c72'][level];p.fillRect(0,0,256,256)
  for(let j=0;j<12;j++)for(let i=-1;i<6;i++){
    const x=(i+.5*(j%2))*256/6,y=j*256/12
    const grad=p.createLinearGradient(x,y,x+.35,y+21)
    grad.addColorStop(0,snow?'#dce4ec':'#ccc0ad')
    grad.addColorStop(.1,tiles[Math.floor(rand()*5)])
    grad.addColorStop(.88,tiles[Math.floor(rand()*5)])
    grad.addColorStop(1,snow?'#66647c':wet?'#49454f':'#a68c77')
    p.fillStyle=grad;p.beginPath();p.roundRect(x,y,41.7,20.45,1.3+rand()*2.9);p.fill()
  }
  ctx.fillStyle=ctx.createPattern(p.canvas,'repeat')
  ctx.fillRect(0,0,2048,2048)
  ctx.translate(1024,1024);ctx.scale(32,32)
  function ring(radius,width,color,dash=[]){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash)
    ctx.beginPath();ctx.arc(0,0,radius,0,turn);ctx.stroke()
  }
  ring(23,11,'#172a4385')
  ring(21.3,4.6,snow?'#f0f9ffda':'#20344055')
  ring(20.3,1.6,'#ffe9b528',[.14,.28])
  const shade=ctx.createRadialGradient(0,0,15,0,0,17.7)
  shade.addColorStop(0,'#00000000');shade.addColorStop(.86,'#131e3b25');shade.addColorStop(1,'#0e133594')
  ring(16.35,2.7,shade)
  ring(17,.18,'#fffae8c9')
  ring(16.63,.18,'#ffe066b5',[.7,.29])
  ring(14,.05,'#fffdf498')
  ring(9.2,.085,'#ffefcc96',[.86,.24])
  ring(5.5,.1,'#fff8dfb2')
  ring(4.72,.99,'#173a5d7a')
  ring(4.72,.08,'#fffae5ab',[.4,.18])
  ring(4.02,.08,'#fff9deb9')
  ctx.save()
  for(let i=0;i<24;i++){
    ctx.rotate(turn/24)
    ctx.fillStyle='#fffbec99';ctx.fillRect(-.06,5.75,.12,.43)
    ctx.fillRect(-.07,13.43,.14,.57)
    for(const s of [-1,1]){
      ctx.beginPath();ctx.moveTo(s*.16,15.1);ctx.lineTo(s*.72,15.56)
      ctx.lineTo(s*.16,16.02);ctx.lineTo(s*.45,15.56)
      ctx.fillStyle='#fff9d6ad';ctx.fill()
    }
    if(i%3===0){
      const size=i%2?2.45:3.72
      for(const s of [-1,1]){
        ctx.fillStyle=s===1?'#fff6cab8':'#233c5d78'
        ctx.beginPath();ctx.moveTo(0,size);ctx.lineTo(0,0);ctx.lineTo(s*.52,1.15);ctx.fill()
      }
    }
  }
  ctx.restore()
  ring(.94,1.88,'#173658bd');ring(.99,.1,'#ffda78')
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='900 1.6px sans-serif';ctx.fillStyle='#ffd064';ctx.fillText('€',0,.1)
  // Scuffed tyre marks and slush collect beside the perimeter.
  for(let i=0;i<35;i++){
    const a=rand()*turn,r=5+rand()*11
    ctx.setLineDash([]);ctx.beginPath();ctx.arc(rand()-.5,rand()-.5,r,a,a+.17+rand()*.65)
    ctx.lineWidth=.035+rand()*.08;ctx.strokeStyle='#1f223115';ctx.stroke()
  }
  if(snow||wet){
    for(let i=0;i<1700;i++){
      const a=rand()*turn,r=17.7+rand()*.53-1.6*Math.pow(rand(),3)
      ctx.beginPath();ctx.ellipse(r*sin(a),r*cos(a),.02+rand()*.57,.012+rand()*.33,-a,0,turn)
      ctx.fillStyle=snow?'#e7f5ff84':'#b0d7f44d';ctx.fill()
    }
  }
  for(const n of [24,96,512]){
    const speck=canvas(n),image=speck.createImageData(n,n)
    for(let j=0;j<image.data.length;j+=4){
      const v=rand()*255
      image.data[j]=image.data[j+1]=image.data[j+2]=v
      image.data[j+3]=n===512?34:27
    }
    speck.putImageData(image,0,0);ctx.drawImage(speck.canvas,-32,-32,64,64)
  }
  for(let i=0;i<18000;i++){
    const x=(rand()-.5)*36,z=(rand()-.5)*36
    ctx.fillStyle=rand()<.3?'#1e2d4042':'#fffcca66'
    ctx.fillRect(x,z,.02+rand()*.085,.011+rand()*.04)
  }
  return map(ctx)
}

// Each supporter is a cutout painted into one shared atlas. Animated upper
// bodies wave in a ripple around the tiers, leaving feet fixed to the benches.
function publicAtlas(level,rand){
  const ctx=canvas(1024,512),jackets=['#2a4b70','#c13c35','#b17187','#326d6c','#6d617e','#da8b32','#755343','#4a84b5']
  const skin=['#e5af89','#ba7556','#ffceaa','#8f533a']
  function oval(x,y,w,h,c){
    const light=ctx.createRadialGradient(x-.31*w,y-.38*h,0,x,y,Math.max(w,h))
    light.addColorStop(0,c);light.addColorStop(.52,c)
    light.addColorStop(1,'#36283a')
    ctx.fillStyle=light;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,turn);ctx.fill()
  }
  function line(x,y,X,Y,w,c){
    ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round'
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
  }
  for(let i=0;i<32;i++){
    ctx.save();ctx.translate(i%8*128+64,Math.floor(i/8)*128)
    const coat=jackets[(i*3+Math.floor(i/8))%8],face=skin[rand()<.6?2:Math.floor(rand()*4)],hair=i%4?'#e4e0d9':'#8d8887'
    for(const side of [-1,1]){
      const x=side*20,y=rand()<.48?12+rand()*27:60+rand()*29
      line(x,76,x*1.9,71,16,coat);line(x*1.9,71,x*2.35,y,15,coat)
      oval(x*2.35,y,8,10,face)
    }
    oval(0,106,35,48,coat)
    oval(0,70,12,12,face)
    line(-19,71,4,82,9,i%2?'#f4cb48':'#efdccc');line(18,71,2,82,9,i%2?'#f4cb48':'#efdccc')
    oval(0,42,30,25,hair)
    oval(0,48,23,24,face)
    for(const s of [-1,1]){
      oval(s*11,45,9,7,'#342b36');oval(s*11,45,6,4,'#c4c9c4')
      oval(s*10,46,3,3,'#211622');oval(s*24,35,5,11,hair)
    }
    if(i%3===0||(level===2&&i%2===0))oval(-3,24,27,11,i%2?'#354062':'#a63534')
    else if(i%4===1)oval(6,23,19,10,hair)
    oval(0,60,8,6,'#542122')
    if(i%2===0)oval(0,55,14,4,hair)
    ctx.restore()
  }
  return map(ctx)
}

function banners(level){
  const c=canvas(1024,1024)
  const labels=[['SAINT-RÉMY','PONT-L’ÉVÊQUE','CHAMONIX'][level],'TOUCHE PAS À MA PENSION','NON AU GEL !','RENDEZ NOS 50 €','VIVE LE LOTO !','ON A COTISÉ !','LA RETRAITE OU RIEN','50 € • 50 € • 50 €']
  labels.forEach((text,i)=>{
    const y=i*128
    c.fillStyle=['#172f4b','#a52223','#133c63','#164d5a'][i%4];c.fillRect(0,y,1024,128)
    c.fillStyle='#ffdd83';c.fillRect(0,y+8,1024,3);c.fillRect(0,y+117,1024,3)
    c.font='900 88px "Barlow Condensed", sans-serif';c.textAlign='center';c.textBaseline='middle'
    c.fillStyle=i%3?'#fff4d8':'#ffd76c';c.fillText(text,512,y+70,904)
    for(let k=0;k<1024;k+=34){c.fillStyle='#00000009';c.fillRect(k,y,14,128)}
  })
  return map(c)
}

// Three irregular crests give the skyline real parallax over a complete orbit.
function skyline(level,rand){
  const pos=[],rgb=[],tint=new T.Color(),mist=new T.Color([0xffdbad,0xabbac8,0xc0c7ed][level])
  const put=(p,colour,shade)=>{
    pos.push(...p)
    tint.setHex(colour).multiplyScalar(shade).lerp(mist,.31)
    rgb.push(tint.r,tint.g,tint.b)
  }
  for(let layer=0;layer<3;layer++){
    const radius=60+layer*31
    const light=[0x747c5d,0x536e76,0x73698d][level],dark=[0x596956,0x345467,0x3c5176][level]
    const profile=[],N=202
    for(let i=0;i<N;i++){
      const a=i*turn/N,b=a+.93*layer
      const h=(level===2?.37:level===1?.18:.2)+layer*.043
      const scale=h*(.57+.27*Math.abs(sin(4*b))+.2*cos(7*b)+.11*sin(23*b)+rand()*.09)
      const point=(r,y,d=0)=>[sin(a+d)*r,y,cos(a+d)*r]
      profile.push([point(radius-10,-9),point(radius-3,scale*radius*.71,.018),point(radius,scale*radius)])
    }
    for(let i=0;i<N;i++){
      const [a,b,c]=profile[i],[d,e,f]=profile[(i+1)%N]
      const side=c[1]>f[1]?.86:1.13
      const snow=level===2&&c[1]/radius>.29
      const top=snow?0xffeadf:light,base=snow?0xa9bad9:dark
      const shade=(.92+layer*.09)*side
      put(a,dark,.72);put(d,dark,.72);put(b,base,shade)
      put(b,base,shade);put(d,dark,.72);put(e,base,shade*.95)
      put(b,base,shade);put(e,base,shade);put(c,top,shade)
      put(c,top,shade);put(e,base,shade*.86);put(f,top,shade*.96)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  return new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}))
}

// Broken silhouettes around the simple volumetric canopies. One alpha-tested
// material lets branches, snow and the gaps between shoots share a draw.
function twigMap(snow,rand){
  const c=canvas(256)
  c.translate(128,128)
  if(snow){
    c.lineCap='round'
    for(let i=0;i<30;i++){
      const y=-111+i*7.1,w=12+3.1*i
      for(const s of [-1,1]){
        const end=s*w*(.72+rand()*.45)
        for(let j=0;j<2;j++){
          c.beginPath()
          c.moveTo(0,y-j*4)
          c.quadraticCurveTo(end*.7,15+y-j*4,end,y+6+rand()*12-j*6)
          c.lineWidth=j?5+rand()*6:14
          c.strokeStyle=j?'#edf7ff':'#163b42';c.stroke()
        }
      }
    }
  }else{
    for(let i=0;i<235;i++){
      const angle=i*2.39,r=111*rand()**.59
      const x=cos(angle)*r,y=sin(angle)*r
      const g=Math.floor(154+76*rand()-y*.23)
      c.fillStyle='rgb('+g+','+g+','+Math.floor(.87*g)+')'
      c.beginPath();c.ellipse(x,y,6+rand()*14,5+rand()*7,angle,0,turn);c.fill()
    }
  }
  return map(c)
}

export function createArena(scene,level,settings={}){
  const wet=level===1,snow=level===2,palette=colours[level]
  let seed=381+level
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
  const pick=a=>a[Math.floor(rand()*a.length)]
  const root=new T.Group()
  scene.add(root)
  const clock={value:0},oldFog=scene.fog
  if(oldFog)scene.fog=new T.Fog(oldFog.color,27,wet?103:121)
  const paving=court(level,rand)
  const floor=new T.Mesh(new T.PlaneGeometry(64,64),new T.MeshStandardMaterial({
    map:paving,roughness:wet?.29:snow?.67:.86,metalness:wet?.21:.015,bumpMap:paving,bumpScale:.035
  }))
  floor.rotation.x=-PI/2;floor.receiveShadow=true
  root.add(floor,skyline(level,rand))
  // Batch repeated parts around the ring. Tangent x is positive towards
  // screen-right seen from the middle. Negative radial offsets face inwards.
  const body=new T.MeshLambertMaterial()
  const lit=new T.MeshBasicMaterial()
  const batches=new Map()
  const matrix=new T.Matrix4(),v=new T.Vector3(),q=new T.Quaternion(),sc=new T.Vector3(),euler=new T.Euler(),tint=new T.Color()
  function part(shape,c,a,r,x,y,w,h,d,tilt=0,roll=0){
    let batch=batches.get(shape)
    if(!batch){batch={poses:[],colors:[]};batches.set(shape,batch)}
    v.set(r*sin(a)-x*cos(a),y,r*cos(a)+x*sin(a))
    q.setFromEuler(euler.set(tilt,a+PI,roll,'YXZ'))
    matrix.compose(v,q,sc.set(w,h,d))
    matrix.toArray(batch.poses,batch.poses.length)
    tint.setHex(c)
    if(shape==='lamp')tint.multiplyScalar(wet||snow?2.45:1.32)
    tint.toArray(batch.colors,batch.colors.length)
  }
  const block=(...args)=>part('block',...args)
  const lamp=(...args)=>part('lamp',...args)
  const pole=(c,a,r,x,y,w,h)=>part('pole',c,a,r,x,y,w,h,w)
  const flags={pos:[],uv:[],motion:[]},fans={pos:[],uv:[],motion:[]}
  function billboard(batch,a,r,x,y,w,h,column,row,nx,ny){
    const l=column/nx+.001,u=(column+1)/nx-.001,b=1-(row+1)/ny+.003,t=1-row/ny-.003
    for(const [side,top] of [[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){
      const offset=x+side*w*.5
      batch.pos.push(sin(a)*r-cos(a)*offset,y+top*h,cos(a)*r+sin(a)*offset)
      batch.uv.push(side<0?l:u,top?t:b)
      batch.motion.push(top)
    }
  }
  function crowd(){
    for(let i=0;i<32;i++){
      const a=i*turn/32
      for(let tier=0;tier<5;tier++){
        const r=25.8+tier*.97,y=1.92+tier*.59
        block(tier%2?0x667176:0x344351,a,r,0,y/2,2*r*Math.tan(PI/32)+.01,y,1.08)
        block(iron,a,r-.51,0,y-.06,2*r*Math.tan(PI/32),.14,.11)
        const n=tier<2?6:7
        for(let j=0;j<n;j++){
          if(rand()<.09)continue
          const x=(j-(n-1)*.5)*.81
          const pattern=Math.floor(rand()*32)
          billboard(fans,a,r,x+rand()*.19-.095,y-.11,1.01,1+rand()*.27,pattern%8,Math.floor(pattern/8),8,4)
        }
      }
      const width=2*25.18*Math.tan(PI/32)
      block(iron,a,25.17,0,.94,width,1.88,.31)
      block(gold,a,25,0,1.84,width,.083,.15)
      block(white,a,25,0,.53,width,.11,.15)
      if(i%2===0){
        const id=i%8===0?0:1+((i/2)%7)
        billboard(flags,a,24.96,0,.63,width-.13,1.14,0,id,1,8)
      }else{
        for(let j=0;j<3;j++)block([blue,white,red][j],a,24.96,(j-1)*width/3,1.2,width/3,1.14,.035)
      }
    }
    for(const batch of [fans,flags]){
      const geo=new T.BufferGeometry(),animated=batch===fans
      geo.setAttribute('position',new T.Float32BufferAttribute(batch.pos,3))
      geo.setAttribute('uv',new T.Float32BufferAttribute(batch.uv,2))
      const material=new T.MeshBasicMaterial({map:animated?publicAtlas(level,rand):banners(level),alphaTest:.48})
      if(animated){
        material.color.setHex(0xdacdc3)
        geo.setAttribute('tip',new T.Float32BufferAttribute(batch.motion,1))
        material.onBeforeCompile=shader=>{
          shader.uniforms.uWave=clock
          shader.vertexShader='uniform float uWave; attribute float tip;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
            vec3 transformed=position;
            float wave=sin(uWave*4.+position.x*.61+position.z*.74);
            transformed.y+=tip*(.08*wave+.19*pow(max(0.,wave),5.));
            transformed.x+=tip*.06*sin(uWave*3.+position.x*.48);
          `)
        }
      }
      root.add(new T.Mesh(geo,material))
    }
  }
  function rim(){
    for(let i=0;i<128;i++){
      const a=i*turn/128
      const color=[blue,white,red,white][Math.floor(i/4)%4]
      block(iron,a,17.92,0,.074,.9,.148,.69)
      block(snow?0xe2eefa:color,a,17.89,0,.159,.84,.075,.61)
      if(i%2===0)lamp(gold,a,17.55,0,.09,.43,.06,.025)
      if(i%4===0){
        block(0x293848,a,24.53,0,.1,4.87,.21,.41)
        block(snow?0xf9fcff:0x679333,a,24.52,0,.25,4.87,.14,.49)
        for(let j=-4;j<=4;j++){
          const tint=snow?pick([red,white]):pick([0xff8962,0xdf434b,0xfed334,0x904bb4])
          part('shrub',tint,a,24.48,j*.5,.33,.54,.17+rand()*.19,.48)
        }
      }
    }
  }
  function town(){
    const wood=0x5c362a
    for(let i=0;i<22;i++){
      const a=i*turn/22,r=37+rand()*2,h=7+rand()*6.7,w=8+rand()*2
      const color=pick(palette.wall),trim=snow?wood:0xf0dac0
      block(color,a,r+3,0,h/2,w,h,6)
      const roof=snow?0xf7fbff:palette.roof
      for(const s of [-1,1]){
        block(roof,a,r+3+1.66*s,0,h+1.01,w+.72,.49,4.09,-s*.55)
        block(wood,a,r+3+3.38*s,0,h,w+.6,.27,.39)
      }
      block(trim,a,r+2,2.4,h+1.74,.84,2.6,.81)
      block(snow?white:wood,a,r+2,2.4,h+3.15,1.02,.29,1.01)
      for(let j=0;j<3;j++){
        const y=h-1.6-j*2.88
        if(y<3)continue
        if(snow||wet)block(wood,a,r-.06,0,y-1.22,w,.24,.21)
        for(const x of [-2.86,0,2.86]){
          block(trim,a,r-.09,x,y,1.66,2,.22)
          const light=rand()>(level===0?.94:level===1?.63:.22)
          if(light)lamp(pick([0xffb456,0xffd683]),a,r-.22,x,y,1.4,1.76,.11)
          else block(0x23415a,a,r-.22,x,y,1.4,1.76,.11)
          block(trim,a,r-.31,x,y,.095,1.83,.08)
          block(trim,a,r-.31,x,y+.18,1.42,.09,.08)
          if(!level)for(const s of [-1,1])block(i%2?0x587a70:0x587694,a,r-.21,x+s*1.1,y,.46,1.9,.13)
          if(wet)block(wood,a,r-.08,x+1.43,y,.19,2.65,.21)
        }
        if(snow){
          block(wood,a,r-.66,0,y-.87,w,.27,1.37)
          block(white,a,r-1.34,0,y-.31,w,.21,.23)
          for(let x=-w*.48;x<w*.5;x+=.5)block(wood,a,r-1.34,x,y-.61,.11,.61,.12)
        }
      }
    }
    for(let i=0;i<4;i++){
      const a=i*PI/2+.63,r=39,h=(snow?17:wet?20:16)-(i%2)*3
      const stone=snow?0xeed4b8:wet?0xf9d3b9:0xe8c08f
      block(stone,a,r,0,h*.5,4.9,h,4.9)
      block(wood,a,r,0,h,5.5,.32,5.5)
      block(wood,a,r,0,h-4.8,5.32,.27,5.32)
      for(let j=0;j<4;j++){
        const d=a+j*PI/2
        for(const x of [-1.98,1.98]){
          const X=r*sin(a)-x*cos(d)+sin(d)*2.46,Z=r*cos(a)+x*sin(d)+cos(d)*2.46
          block(0xffebc3,d,X*sin(d)+Z*cos(d),Z*sin(d)-X*cos(d),h-2.37,.31,4.74,.22)
        }
      }
      block(iron,a,r-2.5,0,h-2.42,3.2,3.2,.26)
      lamp(0xffde9d,a,r-2.68,0,h-2.42,2.94,2.94,.11)
      for(let j=0;j<12;j++){
        const d=j*turn/12
        block(iron,a,r-2.8,1.22*sin(d),h-2.42+1.22*cos(d),.11,.22,.11,0,-d)
      }
      block(iron,a,r-2.83,-.33,h-2.18,.18,.97,.12,0,.95)
      block(iron,a,r-2.83,.38,h-2.03,.14,1.19,.12,0,-.8)
      const tall=(wet?8:4)-(i%2)*1.6
      part('steeple',snow?0xf7fbff:palette.roof,a,r,0,h+tall/2,8.94,tall,8.94)
      pole(gold,a,r,0,h+tall,.15,2)
      part('shrub',gold,a,r,0,h+tall+1,.49,.49,.49)
    }
    for(let i=0;i<43;i++){
      const a=i*turn/43,r=31+rand()*3
      // Thin the canopy in front of the clock towers.
      const treeLine=!snow&&Math.abs(sin(2*(a-.63)))<.43?3.6:7
      const h=7+rand()*treeLine
      pole(0x6a4835,a,r,0,h*.36,.56,h*.72)
      for(let j=0;j<4;j++){
        const size=5.1-j*.8
        if(snow){
          const y=h*(.5+j*.145)
          part('cone',pick(palette.leaf),a,r,0,y,size,4.6,size)
          part('cone',0xdce9fa,a,r,0,y+.61,size*.79,3.8,size*.79)
          part('twig',0xffffff,a,r-size*.4,0,y-.16,size*1.41,4.76,1,-.38)
          for(const s of [-1,1])part('twig',0xe8edfb,a,r-size*.31,s*size*.31,y-.91,size*.65,2.24,1,0,s*.23)
        }else{
          const x=rand()*3-1.5,y=h-j*1.17
          part('tree',pick(palette.leaf),a,r,x,y,size,size*1.2,size)
          for(let k=0;k<8;k++){
            const l=k*turn/8
            const leaf=pick(palette.leaf),xx=x+size*.39*sin(l),yy=y+size*.46*cos(l)
            part('shrub',leaf,a,r-size*.23,xx,yy,size*.42,size*.39,size*.43)
            part('twig',leaf,a,r-size*.51,xx,yy,size*.73,size*.82,1,-.1,l)
          }
        }
      }
    }
  }
  function festoon(){
    for(let i=0;i<16;i++){
      const a=i*turn/16
      pole(iron,a,26,0,3.9,.17,7.8)
      pole(gold,a,26,0,7.56,.3,.2)
      if(i%2===0){
        block(iron,a,26,0,7.94,2.77,1.28,.45)
        for(let row=0;row<2;row++)for(let k=-2;k<=2;k++)
          lamp(0xffedc4,a,25.76,k*.51,7.67+row*.53,.43,.4,.12)
      }else{
        lamp(0xffdb86,a,26,0,7.91,.54,.84,.54)
        part('cone',iron,a,26,0,8.48,1,.48,1)
      }
      const mid=a+PI/16,span=26*sin(PI/16),r=26*cos(PI/16)
      const y=x=>6.37+.73*(x/span)**2
      for(let j=0;j<19;j++){
        const x=span*((j+.5)/9.5-1),len=2*span/19,slope=Math.atan(2*.73*x/(span*span))
        block(iron,mid,r,x,y(x),len/cos(slope)+.02,.04,.04,0,slope)
        if(j%2===0)part('flag',[red,white,blue][(i+j)%3],mid,r,x,y(x)-.35,.72,.74,.05,0,slope)
        else lamp(0xffcb71,mid,r,x,y(x)-.091,.144,.21,.144)
      }
    }
  }
  rim();crowd();town();festoon()
  const foliage=new T.MeshLambertMaterial({map:twigMap(snow,rand),alphaTest:.47,side:T.DoubleSide})
  const make={
    twig:()=>new T.PlaneGeometry(),
    block:()=>new T.BoxGeometry(),lamp:()=>new T.BoxGeometry(),
    pole:()=>new T.CylinderGeometry(.5,.5,1,7),
    shrub:()=>new T.IcosahedronGeometry(.5,0),tree:()=>new T.IcosahedronGeometry(.5,1),
    cone:()=>new T.ConeGeometry(.5,1,9),
    steeple:()=>new T.ConeGeometry(.5,1,4).rotateY(PI/4),
    flag:()=>new T.ConeGeometry(.54,1,4).rotateZ(PI)
  }
  for(const [kind,batch] of batches){
    const material=kind==='lamp'?lit:kind==='twig'?foliage:body
    const mesh=new T.InstancedMesh(make[kind](),material,batch.poses.length/16)
    mesh.instanceMatrix.array.set(batch.poses)
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(batch.colors),3)
    mesh.receiveShadow=kind!=='lamp'
    root.add(mesh)
  }
  return {
    update(dt){if(settings.motion!==false)clock.value+=dt},
    dispose(){
      root.removeFromParent()
      scene.fog=oldFog
      const materials=new Set()
      root.traverse(o=>{
        if(!o.isMesh)return
        o.geometry.dispose()
        if(o.isInstancedMesh)o.dispose()
        materials.add(o.material)
      })
      for(const m of materials){m.map?.dispose();m.dispose()}
    }
  }
}
