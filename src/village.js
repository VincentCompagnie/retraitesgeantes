import * as THREE from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'

const PI = Math.PI
const cream = 0xffedc7, stone = 0xd7b691, iron = 0x243e42, glass = 0x294653
const flag = [0x19529e, 0xfff9e6, 0xde3634]
const districts = [
  { walls:[0xf8ce92,0xffe6bb,0xe89a76,0xf5c880,0xe4c3a6], roof:[0xc96139,0xd66f40,0xbc5130], wood:[0x1d7b79,0x457995,0x728a47,0x963c28], lawn:0x9cad52, leaf:[0x8ca649,0xb1c053,0x8fa545,0xcac959], pitch:.43 },
  { walls:[0xffead2,0xf2ddba,0xf7ebd8,0xdaaa87], roof:[0x48536a,0x394659,0x557180], wood:[0x405e6a,0xb24434,0x3e766b,0x4c683c], lawn:0x7faf4c, leaf:[0x5a932e,0x97be50,0x5d9b40,0x507b38], pitch:.75 },
  { walls:[0xffdba8,0xf4cf9f,0xebbd99,0xffe6bc], roof:[0x774644,0x8c5141,0x584752], wood:[0x6d3e2b,0x305f46,0x85352c,0x613524], lawn:0x9faa54, leaf:[0x617b83,0x99a9b5,0x7d939a,0x526576], pitch:.54 }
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
let asphaltCanvas
function asphaltMap(){
  if(!asphaltCanvas)asphaltCanvas=streetTexture().image
  const map=new THREE.CanvasTexture(asphaltCanvas)
  map.wrapS=map.wrapT=THREE.RepeatWrapping
  map.anisotropy=4;map.colorSpace=THREE.SRGBColorSpace
  return map
}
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

function signsTexture(level) {
  return paint(1024,2048,(ctx)=>{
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
      const lit=level===2&&i<2 || level>0&&i===3
      if(lit){
        const light=ctx.createRadialGradient(122,100,10,128,172,226)
        light.addColorStop(0,'#fff3b1');light.addColorStop(.52,'#ffb35a');light.addColorStop(1,'#ab4321')
        ctx.fillStyle=light;ctx.fillRect(0,0,256,320)
        ctx.fillStyle='#56301f';ctx.fillRect(75,0,3,68)
        ctx.beginPath();ctx.moveTo(57,66);ctx.lineTo(91,66);ctx.lineTo(115,86);ctx.lineTo(37,86);ctx.fill()
        ctx.fillStyle='#fff5bd';ctx.beginPath();ctx.arc(76,88,10,0,2*PI);ctx.fill()
        if(i===3){
          for(let row=0;row<2;row++){
            ctx.fillStyle='#512d21';ctx.fillRect(0,289-row*71,256,14)
            for(let col=0;col<10;col++){
              ctx.fillStyle=col%3?'#713825':'#894231'
              const h=12+rand()*36
              ctx.fillRect(col*26+6,289-row*71-h,18,h)
              ctx.fillRect(col*26+11,278-row*71-h,8,12)
            }
          }
        } else {
          ctx.fillStyle='#5e3328';ctx.fillRect(42,284,52,36)
          for(let k=0;k<8;k++){
            ctx.beginPath();ctx.ellipse(70+24*Math.sin(k),265+12*Math.cos(k),7,30,k*.61,0,PI*2);ctx.fill()
          }
        }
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
      ctx.fillStyle=lit?'#4c352a':i===3?'#3c4c51':'#ffecd3'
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
    // Window displays, enamel shop badges and municipal blue number plates.
    const wool=['#a23124','#154b58','#f5bf33','#058259','#22354a','#c0401c']
    for(let i=0;i<6;i++) {
      const px=i%3*340,py=1024+Math.floor(i/3)*280
      ctx.save();ctx.translate(px,py)
      ctx.beginPath();ctx.rect(0,0,340,280);ctx.clip()
      const light=ctx.createRadialGradient(170,69,21,170,152,253)
      const glow=level!==0
      light.addColorStop(0,glow?'#ffde82':'#354d53')
      light.addColorStop(.51,glow?'#f39248':'#1c3038')
      light.addColorStop(1,glow?'#673421':'#18232b')
      ctx.fillStyle=light;ctx.fillRect(0,0,340,280)
      for(let j=0;j<3;j++){
        const x=56+j*108
        ctx.fillStyle='#32201c';ctx.fillRect(x-2,0,4,43+j*7)
        ctx.beginPath();ctx.arc(x,44+j*7,22,PI,2*PI);ctx.fill()
        ctx.fillStyle=glow?'#fff5ba':'#eec882'
        ctx.beginPath();ctx.ellipse(x,45+j*7,16,5,0,0,2*PI);ctx.fill()
      }
      for(let row=0;row<2;row++){
        const base=239-row*71
        ctx.fillStyle=glow?'#552923':'#192226';ctx.fillRect(0,base,340,16)
        for(let col=0;col<10;col++){
          const x=12+col*33
          ctx.fillStyle=['#7e3821','#763819','#714637','#543d27','#433429','#683b2d'][i]
          ctx.strokeStyle='#e1974b'
          if(i===0){
            ctx.save();ctx.translate(x,base-22);ctx.rotate(.31)
            ctx.beginPath();ctx.ellipse(0,0,9,29,0,0,2*PI);ctx.fill()
            ctx.lineWidth=2
            for(let k=0;k<4;k++){
              ctx.beginPath();ctx.moveTo(-4,k*10-17);ctx.lineTo(5,k*10-13);ctx.stroke()
            }
            ctx.restore()
          }else if(i===2||i===3){
            const h=14+rand()*36
            ctx.fillStyle=i===3?['#32856e','#e6dec1','#a9656a'][col%3]:'#b98852'
            ctx.fillRect(x,base-h,26,h)
            ctx.fillStyle=glow?'#ffdd8f':'#e6d3aa'
            ctx.fillRect(x+10,base-h,4,h)
            ctx.fillRect(x+3,base-h+5,19,6)
          }else if(i===5){
            ctx.fillStyle=['#af3722','#d89219','#698220'][col%3]
            for(let l=0;l<3;l++){ctx.beginPath();ctx.arc(x+(l%2)*18,base-12-l*9,13,0,PI*2);ctx.fill()}
            ctx.fillStyle='#845332';ctx.fillRect(x-7,base-7,34,8)
          }else{
            const h=12+rand()*36
            ctx.fillRect(x+4,base-h,18,h)
            ctx.fillRect(x+9,base-h-13,8,15)
            ctx.fillStyle=['#caaf6b','#e2c197','#bd632b'][col%3]
            ctx.fillRect(x+5,base-h/2,16,h*.36)
          }
        }
      }
      ctx.fillStyle=glow?'#331e1e':'#c3af93'
      ctx.fillRect(166,0,8,280);ctx.fillRect(0,78,340,7)
      ctx.strokeStyle='#342726';ctx.lineWidth=14;ctx.strokeRect(0,0,340,280)
      ctx.fillStyle=glow?'#ffd79617':'#d7f0ff28'
      ctx.beginPath();ctx.moveTo(98,0);ctx.lineTo(193,0);ctx.lineTo(52,280);ctx.lineTo(-54,280);ctx.fill()
      ctx.restore()
      ctx.save();ctx.translate(85+i*170,1672)
      const circle=(r,c)=>{ctx.beginPath();ctx.arc(0,0,r,0,2*PI);ctx.fillStyle=c;ctx.fill()}
      circle(83,'#22353b');circle(78,'#f8ce81');circle(73,wool[i])
      ctx.fillStyle=i===2?'#17427b':'#ffedcd'
      ctx.strokeStyle=ctx.fillStyle
      if(i===0){
        ctx.rotate(.67)
        for(let j=-1;j<2;j++){
          ctx.beginPath();ctx.ellipse(j*25,0,10,42,0,0,PI*2);ctx.fill()
        }
      } else if(i===1){
        ctx.lineWidth=8
        ctx.beginPath();ctx.arc(30,-3,15,0,2*PI);ctx.stroke()
        ctx.beginPath();ctx.arc(-7,-8,31,0,PI);ctx.fill();ctx.fillRect(-49,26,93,7)
        ctx.fillRect(-22,-43,5,21);ctx.fillRect(-3,-48,5,26)
      } else if(i===2){
        ctx.lineWidth=6;ctx.strokeRect(-42,-29,84,58)
        ctx.beginPath();ctx.moveTo(-41,-27);ctx.lineTo(0,4);ctx.lineTo(41,-27);ctx.stroke()
      } else if(i===3){
        ctx.fillRect(-14,-46,28,92);ctx.fillRect(-46,-14,92,28)
      } else {
        for(const x of [-19,19]){ctx.beginPath();ctx.arc(x,10,23,0,2*PI);ctx.fill()}
        ctx.beginPath();ctx.ellipse(6,-26,24,11,-.64,0,2*PI);ctx.fill()
      }
      ctx.restore()
    }
    ctx.textAlign='center';ctx.textBaseline='middle'
    for(let i=0;i<8;i++){
      const x=128*i
      ctx.fillStyle='#1d3760';ctx.fillRect(x,1764,128,100)
      ctx.strokeStyle='#f6edd6';ctx.lineWidth=3;ctx.strokeRect(x+6,1770,116,88)
      ctx.fillStyle='#ffeed1';ctx.font='bold 61px Georgia, serif'
      ctx.fillText(String([12,36,5,81,73,4,19,67][i]),x+64,1814)
    }
    for(let i=0;i<3;i++){
      const x=341*i
      ctx.fillStyle='#163959';ctx.fillRect(x,1872,341,176)
      ctx.strokeStyle='#f2e7d3';ctx.lineWidth=5;ctx.strokeRect(x+9,1881,323,158)
      ctx.font='bold 33px Arial, sans-serif';ctx.fillStyle='#fff4d6'
      ctx.fillText('RUE',x+170,1916)
      ctx.font='bold 41px Arial, sans-serif'
      ctx.fillText(['DES CIGALES','DU PORT','DES GLACIERS'][i],x+170,1982,292)
    }

  })
}

// One periodic, linear-data texture supplies aggregate, rain pools and wall erosion.
// Reusing these channels avoids a stack of noise functions on every rendered pixel.
let weatherField
function surfaceField(){
  if(!weatherField){
    const n=512, ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
    ctx.canvas.width=ctx.canvas.height=n
    const random=noise(749)
    const source=document.createElement('canvas').getContext('2d')
    for(let i=0;i<7;i++){
      const size=8<<i
      source.canvas.width=source.canvas.height=size+2
      const pixels=source.createImageData(size+2,size+2)
      const samples=Array.from({length:size*size},()=>random()*255)
      for(let y=0;y<size+2;y++)for(let x=0;x<size+2;x++){
        const k=(y*(size+2)+x)*4
        pixels.data[k]=samples[(y%size)*size+x%size]
        pixels.data[k+1]=samples[(x%size)*size+y%size]
        pixels.data[k+2]=samples[((y+4)%size)*size+(x+2)%size]
        pixels.data[k+3]=255
      }
      source.putImageData(pixels,0,0)
      ctx.globalAlpha=[1,.5,.34,.23,.15,.13,.14][i]
      const b=n/size
      ctx.drawImage(source.canvas,-b,-b,n+2*b,n+2*b)
    }
    weatherField=ctx.canvas
  }
  const tex=new THREE.CanvasTexture(weatherField)
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping
  return tex
}

function roadSurface(level,geometry,mat,field,time) {
  let reflection
  const road=level===1
    ? new Reflector(geometry,{textureWidth:448,textureHeight:256,multisample:0,clipBias:.001})
    : new THREE.Mesh(geometry,mat)
  road.rotation.x=-PI/2
  const enabled={value:0}
  if(level===1){
    const target=road.getRenderTarget()
    target.texture.type=THREE.UnsignedByteType
    reflection=road.material.uniforms
    road.material.dispose()
    road.material=mat
    const capture=road.onBeforeRender
    road.onBeforeRender=function(renderer,scene,camera) {
      // Preserve the lightweight fallback used when adaptive shadows are disabled.
      enabled.value=renderer.shadowMap.enabled?1:0
      if(enabled.value)capture.call(this,renderer,scene,camera)
    }
  }
  mat.customProgramCacheKey=()=> 'asphalt-'+level
  mat.onBeforeCompile=shader=>{
    shader.uniforms.field={value:field}
    shader.uniforms.clock=time
    shader.uniforms.liveReflection=enabled
    if(reflection){
      shader.uniforms.roadMirror=reflection.tDiffuse
      shader.uniforms.uvProjection=reflection.textureMatrix
    }
    const patch=reflection?'#define RAINY\n':level===2?'#define SNOWY\n':''
    shader.vertexShader=patch+`
    varying vec3 streetPoint;
    #ifdef RAINY
      uniform mat4 uvProjection;
      varying vec4 projected;
    #endif
    `+shader.vertexShader.replace('#include <project_vertex>',`
      streetPoint=(modelMatrix*vec4(transformed,1.)).xyz;
      #ifdef RAINY
        projected=uvProjection*vec4(transformed,1.);
      #endif
      #include <project_vertex>`)
    shader.fragmentShader=patch+`
      uniform sampler2D field;
      varying vec3 streetPoint;
      uniform float clock;
      #ifdef RAINY
        uniform sampler2D roadMirror;
        uniform float liveReflection;
        varying vec4 projected;
      #endif
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 p=streetPoint.xz;
      vec3 eye=normalize(cameraPosition-streetPoint);
      vec3 grit=texture2D(field,p*.475).rgb-.5;
      vec3 broad=texture2D(field,p*.071).rgb-.5;
      float rock=texture2D(field,p*2.).r-.5;
      float edge=abs(p.x);
      float shoulder=smoothstep(3.43,4.42,edge+grit.r*.22);
      float ruts=1.-smoothstep(.075,.42,abs(abs(edge-2.06)-.788)+broad.b*.28);
      float worn=1.+broad.b*.25+rock*.27+grit.g*.24-ruts*.145;
      outgoingLight*=worn;
      float facing=pow(1.-clamp(eye.y,0.,1.),4.);
      #ifdef RAINY
        float water=smoothstep(.061,.142,broad.g+.43*grit.b+.12*rock+.086*shoulder-.034*ruts);
        float waviness=1.-.86*water;
        vec2 st=p*2.35;
        vec2 cell=floor(st);
        float seed=fract(sin(dot(cell,vec2(19.25,74.8)))*4096.5);
        float age=fract(clock*1.12+seed*3.1);
        vec2 dp=fract(st)-vec2(.24+.5*seed,.37+.23*fract(seed*41.7));
        float dist=length(dp);
        float drop=(1.-smoothstep(.0,.017,abs(dist-.31*age)))*(1.-age)*step(.36,seed);
        vec2 distortion=vec2(.075,.23)*waviness*(.29*grit.xy+rock*.44)+broad.rb*.012+dp*drop*.025;
        vec3 refl=vec3(.31,.43,.57)*(1.-.69*smoothstep(.16,.76,abs(eye.x)+eye.y*.5));
        if(liveReflection>.5){
          vec2 coords=clamp(projected.xy/projected.w+distortion,vec2(.003),vec2(.997));
          vec2 blur=vec2(.001,.008)*waviness;
          refl=.52*texture2D(roadMirror,coords).rgb+.24*(texture2D(roadMirror,coords+blur).rgb+texture2D(roadMirror,coords-blur).rgb);
        }
        float gloss=clamp(.09+water*.56+facing*.55+.21*broad.r,.046,.83);
        gloss*=1.-smoothstep(.26,.64,diffuseColor.r)*.6;
        float spec=pow(max(0.,dot(reflect(-eye,normalize(vec3(grit.x*.16,1.,grit.y*.18))),normalize(vec3(-.25,.25,-1.)))),48.);
        outgoingLight=mix(outgoingLight*vec3(.41,.5,.61),refl*vec3(.8,.88,1.),gloss);
        outgoingLight+=vec3(.23,.32,.38)*(drop*.4+spec*(.19+water*.31));
      #elif defined(SNOWY)
        float snow=smoothstep(.27,.72,shoulder*1.34+.1+grit.r*.61+broad.b*.73+rock*.47-.36*ruts);
        vec3 snowLight=vec3(.79,.88,1.)*(.46+.33*grit.g+.19*rock+.22*broad.b);
        outgoingLight=mix(outgoingLight*vec3(.83,.88,1.)+vec3(.05,.074,.129)*(1.-eye.y),snowLight,snow);
        outgoingLight+=vec3(.58,.68,1.)*pow(max(0.,rock+.66),9.)*.044*step(.5,snow);
        float lampDist=abs(mod(p.y+6.+10.5,21.)-10.5);
        outgoingLight+=vec3(.35,.15,.026)*exp(-.71*(4.9-edge)-.21*lampDist*lampDist);
      #else
        vec3 sun=normalize(vec3(-.24,.36,-1.));
        float sheen=pow(max(dot(reflect(-eye,normalize(vec3(grit.r*.25,1.,rock*.31))),sun),0.),14.);
        outgoingLight+=vec3(1.,.672,.28)*(.071*sheen+.09*facing);
      #endif
      #include <opaque_fragment>`)
  }
  return road
}

// World-space coordinates keep plaster, wood grain and stone at a stable scale
// across hundreds of differently proportioned instanced building sections.
function agedMaterial(level,field) {
  const mat=new THREE.MeshLambertMaterial({vertexColors:true})
  mat.customProgramCacheKey=()=> 'weathering-'+level
  mat.onBeforeCompile=shader=>{
    shader.uniforms.field={value:field}
    shader.vertexShader=`
      varying vec3 facadePoint;
      varying vec3 scaleOfPart;
      varying vec2 uvMeters;
      varying float normalY;
    `+shader.vertexShader.replace('#include <project_vertex>',`
      mat4 worldPart=modelMatrix*instanceMatrix;
      facadePoint=(worldPart*vec4(transformed,1.)).xyz;
      scaleOfPart=vec3(length(worldPart[0].xyz),length(worldPart[1].xyz),length(worldPart[2].xyz));
      vec3 n=normalize(mat3(worldPart)*objectNormal);
      normalY=n.y;
      uvMeters=abs(n.y)>.71?facadePoint.xz:vec2(abs(n.z)>.71?facadePoint.x:facadePoint.z,facadePoint.y);
      #include <project_vertex>`)
    shader.fragmentShader='#define SEASON '+level+'\n'+`
      uniform sampler2D field;
      varying vec3 facadePoint;
      varying vec3 scaleOfPart;
      varying vec2 uvMeters;
      varying float normalY;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 mottled=texture2D(field,uvMeters*.31).rgb-.5;
      vec3 fine=texture2D(field,uvMeters*2.11).rgb-.5;
      float height=facadePoint.y;
      float up=smoothstep(.52,.98,normalY);
      float wood=step(.73,scaleOfPart.y)*step(min(scaleOfPart.x,scaleOfPart.z),.314);
      float large=step(3.,scaleOfPart.y)*step(2.,min(scaleOfPart.x,scaleOfPart.z));
      float streaks=texture2D(field,uvMeters*vec2(4.3,.19)).g-.5;
      float wear=1.+.39*mottled.r+.37*fine.g+.32*streaks*wood;
      // Painted wood shutter slats catch the light between narrow recessed seams.
      if(abs(scaleOfPart.y-1.77)<.025 && wood>.5){
        float f=fract((height+.021)*9.4);
        wear*=.89+.15*f-.27*(1.-smoothstep(.0,.137,f));
      }
      float base=1.-smoothstep(.1,2.38,height+.34*mottled.g);
      float dirt=smoothstep(.086,.224,mottled.b+.36*fine.b+streaks*.26+.13*base);
      outgoingLight*=wear*(1.-dirt*vec3(.17,.198,.26));
      outgoingLight*=1.-.38*base*(1.-up)-.27*large*smoothstep(.87,1.,height/scaleOfPart.y);
      if(height<.145&&up>.42){
        float verge=smoothstep(5.3,6.42,abs(facadePoint.x));
        outgoingLight*=1.+.62*fine.b-.24*verge+streaks*.1;
      }
      #if SEASON == 1
        outgoingLight*=1.-.13*base-.09*dirt;
        outgoingLight+=vec3(.04,.053,.074)*up*(.9+mottled.g*1.9);
      #endif
      #if SEASON == 2
        float snow=up*step(.17,max(scaleOfPart.x,scaleOfPart.z))*smoothstep(-.26,.072,.16+fine.r*.57+mottled.r);
        vec3 frost=vec3(.72,.86,1.)*(.53+.31*dot(outgoingLight,vec3(.23,.66,.11))+.19*fine.g);
        outgoingLight=mix(outgoingLight,frost,snow*.94);
        if(height<.17)outgoingLight*=1.-.25*smoothstep(4.4,6.35,abs(facadePoint.x));
        if(height<.53 && abs(facadePoint.x)<5.61 && scaleOfPart.z>1.21 && scaleOfPart.y>.16){
          outgoingLight=vec3(.417,.503,.657)*(.78+.36*up+.15*mottled.r+.12*fine.g);
        }
      #endif
      #include <opaque_fragment>`)
  }
  return mat
}

// Botanical atlas, drawn from branching silhouettes. Multiple upright and tilted
// slices per crown give the leaves volume from both directions of travel.
const plants=new Map()
function botanicAtlas(level){
  const key=level===2?'winter':'summer'
  if(plants.has(key))return new THREE.CanvasTexture(plants.get(key))
  const atlas=paint(1024,1024,ctx=>{
    const random=noise(3451), between=(a,b)=>a+(b-a)*random()
    const leaf=(x,y,r,a,c)=>{
      ctx.beginPath();ctx.fillStyle=c
      ctx.ellipse(x,y,r,.49*r,a,0,PI*2);ctx.fill()
    }
    const twig=(x1,y1,x2,y2,r,c)=>{
      ctx.strokeStyle=c;ctx.lineWidth=r;ctx.beginPath()
      ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()
    }
    // Broadleaf clusters have a dark core, sunlit tips and gaps admitting sky.
    ctx.save()
    ctx.beginPath();ctx.rect(2,2,508,508);ctx.clip()
    const cluster=(x,y,r,b,n)=>{
      const v=Math.floor(95*b)
      ctx.fillStyle='rgb('+v+','+v+','+v+')'
      ctx.beginPath();ctx.arc(x,y,r*.54,0,2*PI);ctx.fill()
      for(let j=0;j<n;j++){
        const a=random()*2*PI, k=Math.sqrt(random()),dx=r*k*Math.cos(a),dy=r*k*Math.sin(a)
        let l=Math.min(255,Math.round((135-32*dy/r+random()*84)*b))
        leaf(x+dx,y+dy,between(4.5,12),between(-1.3,1.3),'rgb('+l+','+l+','+Math.floor(l*.91)+')')
      }
    }
    cluster(256,256,181,.74,1300)
    for(let i=0;i<32;i++){
      const a=i*2.39,k=between(56,178),x=256+Math.cos(a)*k,y=248+Math.sin(a)*k
      cluster(x,y,between(36,82),1.33-y/730,156)
    }
    ctx.restore()
    // Fir branches, swept down under their own weight.
    ctx.save();ctx.translate(512,0)
    ctx.beginPath();ctx.rect(2,2,508,508);ctx.clip()
    twig(256,458,256,18,8,'#3e3524')
    for(let j=17;j>=0;j--){
      const top=5+j*22, reach=(24+j*11.3)*between(.83,1.1)
      for(const s of [-1,1]){
        const end=top+between(41,81)
        twig(256,top,256+s*reach,end,4,'#243b2b')
        for(let i=0;i<36;i++){
          const k=(i+random())/36, x=256+s*reach*k, y=top+(end-top)*k**.64
          const length=between(13,49)
          const light=Math.floor(between(70,132)+k*60)
          const hue='rgb('+Math.floor(light*.55)+','+light+','+Math.floor(light*.73)+')'
          twig(x,y-2,x+s*length*.44,y+length,between(3,6),hue)
          for(let m=0;m<4;m++)leaf(x+between(-6,6),y+random()*length,between(6,15),s*between(.34,1.58),hue)
          if(level===2) {
            leaf(x,y-4,between(7,16),s*.32,chooseSnow(random))
            if(random()<.63)leaf(x+s*4,y+1,between(5,11),s*.74,'#c7d7e7')
          }
        }
      }
    }
    if(level===2){
      ctx.globalCompositeOperation='source-atop'
      for(let j=0;j<68;j++){
        const x=between(45,459),y=between(115,436),r=between(15,69)
        for(let i=0;i<16;i++){
          const dx=between(-r,r)
          leaf(x+dx,y+dx*.27+between(-6,13),between(5,16),between(-.5,.9),chooseSnow(random))
        }
      }
    }
    ctx.restore()
    // Climbing ivy and trailing geraniums.
    for(let bloom=0;bloom<2;bloom++){
      ctx.save();ctx.translate(bloom*512,512)
      ctx.beginPath();ctx.rect(2,2,508,508);ctx.clip()
      for(let i=0;i<21;i++){
        const u=(i+.5)/21, len=between(156,456)*(1-.36*Math.abs(2*u-1))
        let x=u*512, y=between(55,112)
        for(let j=0;j<20;j++){
          const dx=between(-11,11)
          twig(x,y,x+dx,y+len/20,3,'#40501c')
          x+=dx;y+=len/20
          for(const s of [-1,1]){
            const l=between(13,28)
            leaf(x+s*l*.49,y,l,.58*s,['#37521b','#5b8124','#7d9d3a','#497829','#294e25'][Math.floor(random()*5)])
          }
        }
      }
      if(bloom){
        for(let i=0;i<64;i++){
          const x=between(22,490),y=between(48,212),r=between(6,15)
          const c=['#f23232','#ffd8bd','#ff789a','#ca192b'][i%4]
          for(let a=0;a<6;a++)leaf(x+Math.cos(a)*r,y+Math.sin(a)*r,r*1.41,a,c)
          leaf(x,y,r*.6,0,'#ffb544')
        }
      }
      ctx.restore()
    }
  })
  plants.set(key,atlas.image)
  return atlas
}
function chooseSnow(random){
  return ['#dbe6f5','#ffffff','#eef6ff','#bdcede'][Math.floor(random()*4)]
}
function foliageGeometry(tile,count){
  const positions=[],uv=[],normals=[],colors=[]
  const l=.5*(tile%2)+.006, h=1-Math.floor(tile/2)*.5-.006
  for(let i=0;i<count;i++){
    const a=PI*i/count, dx=Math.cos(a),dz=Math.sin(a)
    for(const [x,y] of [[-.5,-.5],[.5,-.5],[-.5,.5],[-.5,.5],[.5,-.5],[.5,.5]]){
      const offset=count===1?0:(i%2?.13:-.13)*y
      positions.push(x*dx+dz*offset,y,x*dz-dx*offset)
      uv.push(x<0?l:l+.488,y<0?h-.488:h)
      normals.push(-dz,.46,dx)
      const tone=y<0?.69:1.28
      colors.push(tone,tone,tone)
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.userData.botanical=true
  return geo
}

// Distant slopes share the scene's haze at ground level. The alpine skyline uses
// a tessellated ridgeline, broken gullies and slope-dependent snow and alpenglow.
function peaks(level,fog){
  const alpine=level===2, rain=level===1
  const rand=noise(1179)
  const geo=new THREE.BufferGeometry(),vertices=[],colors=[],indices=[]
  const rgb=hex=>new THREE.Color(hex)
  const haze=fog?.color.clone()||rgb([0xffdeb5,0xa4bbc8,0xb2b4d2][level])
  const mix=(a,b,t)=>a.clone().lerp(b,THREE.MathUtils.clamp(t,0,1))
  const wave=(x,z)=>Math.sin(x+z*.13)*.4+Math.sin(2.03*x-z*.33)*.22+Math.sin(4.09*x+z*.21)*.15+Math.sin(8.81*x+z*.08)*.083
  function vertex(x,y,z,c){
    colors.push(c.r,c.g,c.b)
    vertices.push(x,y,z)
    return vertices.length/3-1
  }
  function triangle(a,b,c){indices.push(a,b,c)}
  for(let layer=0;layer<3;layer++){
    const amount=alpine&&layer===0?228:142
    const rows=alpine&&layer===0?18:4
    const size=alpine?[21.8,11.8,6][layer]:rain?[9.6,6.69,4.59][layer]:[10.9,7.88,5.25][layer]
    const tones=alpine?[0x767798,0x646e94,0x525d81]:rain?[0x839bab,0x7d93a3,0x6a8292]:[0xbcaca8,0x928e8a,0x867e64]
    const tint=rgb(tones[layer])
    const ridge=(x,t)=>{
      const offset=layer*4.58
      const u=x+offset+3.4*t
      const base=alpine&&layer===0
        ? .64+.178*Math.cos(u*.182+.11)+.13*Math.cos(u*.096)+.124*wave(u*.49,t*4.4)+.042*wave(u*1.72,t*4.9)-.039*Math.abs(wave(u*3.9,t*3))
        : .86+.28*wave(u*.19+offset,t)+.12*wave(u*.43,t)
      return size*base*(1.-t)+1.4*wave(u*.42+offset,t*4)*Math.sin(PI*t)-t
    }
    const z0=-115+layer*14
    for(let i=0;i<=amount;i++){
      const x=(i/amount-.5)*140
      for(let j=0;j<=rows;j++){
        const k=j/rows, u=x+.19*(rand()-.5)+k*4.23*Math.sin(x*.48)
        const y=ridge(u,k)+(rand()-.5)*.37
        const z=z0+k*12+Math.sin(x*.29)*1.6
        const slope=(ridge(u+.34,k)-ridge(u-.34,k))/.68
        const light=THREE.MathUtils.clamp(.53-.281*slope,0,1)
        let c=tint.clone().multiplyScalar(.78+.36*light+.11*rand())
        if(alpine&&layer===0){
          const snow=THREE.MathUtils.smoothstep(y+rand()*2-Math.abs(slope)*.61,8.5,17.35)
          const rock=mix(rgb(0x51567e),rgb(0x8684a5),light)
          const white=mix(rgb(0x8e94bf),rgb(0xe4b0ba),light**2)
          c=mix(rock,white,snow)
        }
        c=mix(c,haze,1-THREE.MathUtils.smoothstep(y,.1,size*(alpine?.8:1.04))*(rain?.57:.87))
        const a=vertex(u,y,z,c)
        if(i&&j){triangle(a,a-1,a-rows-2);triangle(a,a-rows-2,a-rows-1)}
      }
    }
    if(layer!==2)continue
    for(let i=0;i<390;i++){
      const x=(i/390-.5)*80
      const y=ridge(x,0)-.26, w=.1+rand()*.31
      const c=mix(tint,haze,.56+rand()*.22)
      const z=z0+Math.sin(x*.29)*1.6+.25
      triangle(vertex(x-w,y-.49,z,c),vertex(x+w,y-.49,z,c),vertex(x,y+rand()*(alpine?1.18:.68),z,c))
    }
  }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  geo.setIndex(indices)
  return geo
}

function signLight(level,signMat) {
  if(!level)return
  signMat.customProgramCacheKey=()=> 'warm-windows-'+level
  signMat.onBeforeCompile=shader=>{
    shader.fragmentShader='#define WINTER '+(level===2?'1':'0')+'\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(vMapUv.y>.59375 && vMapUv.y<.75){
        float lit=step(.73,vMapUv.x);
        #if WINTER == 1
          lit=max(lit,1.-step(.5,vMapUv.x));
        #endif
        vec3 glow=diffuseColor.rgb*vec3(1.48,1.08,.61);
        outgoingLight=mix(outgoingLight,outgoingLight*.3+glow,lit);
      }else if(vMapUv.y>.2265 && vMapUv.y<.5){
        outgoingLight=diffuseColor.rgb*vec3(1.11,.96,.81)+outgoingLight*.19;
      }
      #include <opaque_fragment>`)
  }
}

function luminousHalos(){
  return new THREE.ShaderMaterial({
    transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
    vertexShader:`
      varying vec2 uv0;
      varying vec3 tint;
      void main(){
        vec4 eye=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        uv0=uv;
        tint=instanceColor*(1.-smoothstep(27.,67.,-eye.z));
        eye.xy+=position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        eye.z+=.315;
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      varying vec2 uv0;
      varying vec3 tint;
      void main(){
        vec2 p=uv0-.5;
        float r=dot(p,p);
        float falloff=.29*exp(-r*22.)+.55*exp(-r*164.)+.42*exp(-r*450.);
        gl_FragColor=vec4(tint,falloff);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
}

function evergreenGeometry() {
  const pos=[],uv=[],norm=[],colors=[]
  const random=noise(2236)
  // Sloping whorls of boughs, offset around the trunk. Each tier carries small
  // frosted needles along its silhouette instead of a solid conical edge.
  for(let tier=0;tier<12;tier++){
    const count=7+Math.floor(tier/2)
    const phase=tier*2.381
    for(let i=0;i<count;i++){
      const a=i*PI*2/count+phase
      const length=(tier+1)*.040*(.79+.22*random())
      const tip=.5-tier*.068
      const drop=.13+.072*random()
      const ang=(.55+random()*.23)*2*PI/count
      const j=random()*.053
      function blade(x,y){
        const theta=a+ang*x
        const reach=y?length:.021
        pos.push(reach*Math.cos(theta),tip-drop*y+Math.abs(x)*.025*y,reach*Math.sin(theta))
        uv.push(.75+x*(y?.139:.055),.825+j-.265*y)
        norm.push(.47*Math.cos(theta),.87,.47*Math.sin(theta))
        const b=(y?1.32:.76)+random()*.21
        colors.push(b,b,b)
      }
      for(const s of [-1,1]){
        const l=Math.min(0,s),r=Math.max(0,s)
        blade(l,0);blade(r,1);blade(l,1)
        blade(l,0);blade(r,0);blade(r,1)
      }
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.userData.botanical=true
  return geo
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
  const asphalt=asphaltMap(), tile=roofTexture(level), signs=signsTexture(level)
  const field=surfaceField(),time={value:0}
  const lambert=agedMaterial(level,field)
  const botanical=botanicAtlas(level)
  botanical.colorSpace=THREE.SRGBColorSpace
  const foliageMat=new THREE.MeshLambertMaterial({vertexColors:true,map:botanical,side:THREE.DoubleSide,alphaTest:.32})
  foliageMat.onBeforeCompile=shader=>{
    shader.uniforms.leafClock=time
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      // Blended crown lighting hides the seams between angled leaf clusters.
      if(vMapUv.y>.5)normal=normalize(mat3(viewMatrix)*vec3(.17,.95,.07)+normal*.17);
    `)
    shader.vertexShader='uniform float leafClock;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 center=instanceMatrix[3].xyz;
      float breeze=sin(leafClock*1.61+center.z*.73)+.6*sin(leafClock*3.13+center.x);
      transformed.x+=.014*breeze*(.5+position.y);
    `)
  }
  const roofMat=new THREE.MeshLambertMaterial({vertexColors:true,map:level===2?null:tile})
  const signMat=new THREE.MeshLambertMaterial({map:signs,side:THREE.DoubleSide,alphaTest:.5})
  signLight(level,signMat)
  const glow=luminousHalos()
  const lit=new THREE.MeshBasicMaterial()
  const roadMat=new THREE.MeshLambertMaterial({map:asphalt})
  const aoMat=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide})
  const wedge = new THREE.Shape()
  wedge.moveTo(-.5,0);wedge.lineTo(.5,0);wedge.lineTo(0,1);wedge.closePath()
  const shapes = {
    halo:new THREE.PlaneGeometry(),lit:new THREE.BoxGeometry(),
    crown:foliageGeometry(0,3),fir:evergreenGeometry(),firDistant:foliageGeometry(1,2),ivy:foliageGeometry(2,1),bloom:foliageGeometry(3,1),
    block: primitive(new THREE.BoxGeometry()),
    bank: primitive(new THREE.SphereGeometry(.5,8,3,0,PI*2,0,PI*.5)),
    roof: primitive(new THREE.BoxGeometry()),
    gable: primitive(new THREE.ExtrudeGeometry(wedge,{bevelEnabled:false,depth:1}).translate(0,0,-.5)),
    log: primitive(new THREE.CylinderGeometry(.42,.5,1,7)),
    point: primitive(new THREE.ConeGeometry(.5,1,7),.59,1.14),
    leaf: primitive(new THREE.OctahedronGeometry(.5),.44,1.18),
    globe: primitive(new THREE.IcosahedronGeometry(.5,1),.5,1.12)
  }
  const chunks=new Map()
  const color=new THREE.Color(), matrix=new THREE.Matrix4()
  const quat=new THREE.Quaternion(), angles=new THREE.Euler()
  const from=new THREE.Vector3(), to=new THREE.Vector3(), up=new THREE.Vector3(0,1,0)

  function section(z) {
    const n=Math.floor(-z/27)
    if(!chunks.has(n)) chunks.set(n,{n,items:{},verts:[],uv:[],ao:[],alpha:[],group:new THREE.Group()})
    return chunks.get(n)
  }
  function place(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    const {items}=section(z)
    const base=items[shape]??={positions:[],colors:[],details:{positions:[],colors:[]}}
    const small=shape==='bank'||Math.max(w,h,d)<.47 || (Math.min(w,h,d)<.105 && Math.max(w,h,d)<2.5) || (Math.abs(x)>14&&shape==='leaf')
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
    u=.5+u*.5;v=.5+v*.5
    if(id>=14&&id<20){
      const k=id-14
      l=(k%3)*340/1024;r=l+340/1024
      v=.5-Math.floor(k/3)*280/2048;u=v-280/2048
    }else if(id>=20&&id<26){
      l=(id-20)*170/1024;r=l+170/1024
      v=1-1587/2048;u=1-1757/2048
    }else if(id>=26&&id<34){
      l=(id-26)/8;r=l+.125
      v=1-1764/2048;u=1-1864/2048
    }else if(id>=34){
      l=(id-34)/3;r=l+1/3;v=1-1872/2048;u=0
    }
    l+=.002;r-=.002;u+=.001;v-=.001
    const ul=[x-a,y+h/2,z-b],ur=[x+a,y+h/2,z+b],ll=[x-a,y-h/2,z-b],lr=[x+a,y-h/2,z+b]
    verts.push(...ll,...lr,...ul,...ul,...lr,...ur)
    uv.push(l,u,r,u,l,v,l,v,r,u,r,v)
  }

  // The photo camera can face back towards the start. Extend beyond the fog.
  const back=116,roadLength=endDist+back+130
  asphalt.repeat.set(1,roadLength/12)
  const road=roadSurface(level,new THREE.PlaneGeometry(9,roadLength),roadMat,field,time)
  road.receiveShadow=true
  road.position.z=back-roadLength/2
  root.add(road)
  for(let z=back;z>back-roadLength;z-=12) {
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
    if(level===2||species===2){
      const tall=y*2.38
      place('log',trunk,x,y*.43,z,.36*size,y*.86,.36*size)
      place(Math.abs(x)<15?'fir':'firDistant',0xffffff,x,tall*.54,z,4.87*size,tall,4.87*size,0,z)
      return
    }
    if(species===1) {
      place('log',trunk,x,y*.42,z,.37*size,y*.83,.37*size)
      place('crown',0x4c732d,x,y,z,1.91*size,y*1.92,1.91*size,0,z)
      place('crown',0x5b8233,x,y*1.63,z,1.41*size,y*1.34,1.41*size,0,z+.46)
      return
    }
    place('log',trunk,x,y*.45,z,.45*size,y*.9,.45*size)
    const c=choose(style.leaf)
    if(Math.abs(x)>15) {
      place('crown',c,x,y*1.17,z,6.1*size,5.88*size,6.1*size,0,z)
      return
    }
    const lean=Math.sin(x)*.37*size
    place('crown',c,x+lean,y*1.34,z,4.82*size,4.91*size,4.82*size,0,z)
    for(let i=0;i<7;i++){
      const dx=Math.cos(i*2.39)*size,dz=Math.sin(i*2.39)*size
      const h=y*range(.87,1.43)
      const tx=x+dx*1.55+lean,tz=z+dz*1.55
      if(i<3){
        beam(trunk,x,y*.45,z,x+dx*.79,h*.81,z+dz*.67,.214*size)
        beam(trunk,x+dx*.79,h*.81,z+dz*.67,tx,h,tz,.146*size)
        beam(trunk,x+dx*.79,h*.81,z+dz*.67,tx+dz*.5,h+.3,tz-dx*.81,.095*size)
      }
      const r=range(2.07,3.24)*size
      place('crown',i%3?c:choose(style.leaf),tx,h,tz,r,r*range(.76,1.13),r,0,i)
    }
  }
  function lantern(side,z) {
    const x=side*4.95
    contact(x,.132,z,.55,.69)
    for(const [h,w,y] of [[.14,.42,.19],[.62,.26,.56],[.23,.32,.95],[3.32,.12,2.65],[.14,.24,4.31],[.09,.64,4.48]])
      place('log',iron,x,y,z,w,h,w)
    if(level){
      place('lit',0xffe7a5,x,4.82,z,.4,.61,.4)
      place('halo',level===1?0xffbe64:0xff9838,x,4.82,z,level===1?2.45:3.37,level===1?2.6:3.4,1)
    }else box(0xffe3a0,x,4.82,z,.39,.61,.39)
    for(const y of [.89,1.07,4.27,4.39])place('log',0xb68447,x,y,z,.237,.049,.237)
    for(const a of [-1,1])for(const b of [-1,1])box(iron,x+a*.208,4.82,z+b*.208,.045,.61,.045)
    box(iron,x,5.13,z,.59,.08,.59)
    place('point',iron,x,5.32,z,.91,.35,.91)
    globe(iron,x,5.54,z,.14,.17,.14)
  }

  function flowers(x,y,z,side=1,length=1.2) {
    if(level===2){
      box(0xe4efff,x,y,z,.4,.19,length)
      return
    }
    box(0x486828,x,y,z,.32,.15,length)
    for(let i=0;i<Math.ceil(length/1.26);i++){
      const w=length/Math.ceil(length/1.26)
      place('bloom',0xffffff,x-side*.21,y-.012,z-length*.5+(i+.5)*w,w,.92,1,0,-side*PI/2)
    }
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
    if(level===2)globe(0xf6faff,x,1.477,z,.74,.15,.9)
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

  function wroughtSign(side,x,z,shop) {
    const xx=side*(x-1.11), zz=z+.68
    box(iron,side*(x-.96),4.72,zz,1.98,.082,.084)
    beam(iron,side*(x-.33),4.21,zz,side*(x-1.02),4.72,zz,.07)
    for(const s of [-1,1])box(0xb28145,xx+s*.233,4.52,zz,.042,.41,.068)
    globe(0xcea462,side*(x-1.98),4.72,zz,.151,.151,.151)
    sign(20+shop,xx,3.98,zz,.99,.99)
    sign(20+shop,xx,3.98,zz-.025,-.99,.99)
  }

  function furnishings(side,x,z,w,shop){
    const xx=side*(x-.26)
    const drain=z+w*.5-.19
    box(0x5d6863,xx,3.085,drain,.116,5.91,.121)
    for(let j=0;j<3;j++)box(0x3c4748,xx,.76+j*2.35,drain,.138,.093,.149)
    if(shop<0){
      sign(26+Math.abs(Math.floor(z*2.36))%8,xx,1.88,z+1.29,.35,.266,side)
      const px=side*(x-.4), pz=z+1.13
      place('log',0xb26942,px,.31,pz,.53,.52,.53,PI)
      place('log',0x9f4f32,px,.61,pz,.64,.19,.64)
      place('crown',level===2?0x4e6a51:0x669537,px,1.022,pz,.97,1.06,.97)
      return
    }
    wroughtSign(side,x,z+w/2-1.49,shop)
    sign(34+level,xx,3.29,z+w*.5-1.24,1.34,.69,side)
    for(const s of [-1,1]){
      const zz=z+s*w*.275
      box(0xc69b69,xx-side*.16,.61,zz,.25,.13,w*.341)
      box(0x795034,xx-side*.123,.292,zz,.16,.34,w*.297)
      for(const k of [-1,1])box(cream,xx-side*.108,1.49,zz+k*w*.158,.136,1.89,.089)
    }
    if(shop===1){
      for(const s of [-1,1]) {
        const zz=z+s*w*.268, px=side*5.87
        contact(px,.131,zz,.72,.74)
        place('log',0xffe6c6,px,.904,zz,.893,.113,.893)
        place('log',iron,px,.5,zz,.088,.78,.088)
        place('log',iron,px,.184,zz,.488,.124,.488)
        for(const k of [-1,1]){
          const pz=zz+.691*k
          box(0x91482d,px,.539,pz,.428,.12,.43)
          box(0xb36537,px,.905,pz+.183*k,.422,.279,.093)
          for(const j of [-1,1])box(iron,px+.168*j,.55,pz,.052,.864,.054,.21*k)
        }
      }
    } else {
      const px=side*5.95, zz=z+w*.25
      contact(px,.131,zz,.61,.58)
      for(const s of [-1,1]) box(0x895032,px,.744,zz+.163*s,.689,1.241,.108,-.26*s)
      box(0x254244,px,.766,zz+.221,.581,.981,.06,-.26)
      for(let i=0;i<5;i++)box(0xece9cc,px,.95-.109*i,zz+.205+.031*i,.23+.142*(i%2),.027,.023,-.26)
    }
  }

  function house(side,z,length,target,shop=-1) {
    const x=shop>=0?6.84:range(8.7,11.8)
    const w=Math.min(length-.46,shop>=0?11:range(7.5,9.5))
    const depth=range(5.4,7.3), mid=side*(x+depth*.5)
    const floors=shop>=0&&random()>.55?3:2, eave=floors*3.12+.27
    const wall=choose(style.walls), wood=choose(style.wood), roof=level===2?0xe9f1fb:choose(style.roof)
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
    if(level===2){
      for(let j=0;j<11;j++){
        const len=.102+scenic()*.32
        place('point',0xd1e4f5,side*(x-.49),eave-.21-len*.5,z+w*(scenic()-.5),.09,len,.09,PI)
      }
    }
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
    if(level===2)for(let j=0;j<w*1.65;j++) {
      const px=side*(x-1.335),pz=z+j*.57-w*.5+.32
      place('lit',j%3===0?0xff6442:0xffedb5,px,3.368,pz,.074,.115,.074)
      if(j%3===0)place('halo',0xffa050,px,3.368,pz,.87,.87,1)
    }
    const bx=side*(x-.11)
    if(shop>=0) {
      box(wood,bx,1.49,z,.35,2.94,w-.46)
      for(const s of [-1,1]){
        sign(14+shop,side*(x-.32),1.52,z+s*w*.275,w*.307,1.87,side)
      }
      sign(shop,side*(x-.33),3.06,z,4.65,.58,side)
      if(shop===4)flagpole(side,side*x,3.7,z)
      else for(let j=0;j<16;j++){
        const color=j%2 ? cream : [0xc1442c,0x177373,0xe7a11a,0x318d5a,null,0xd83429][shop]
        box(color,side*(x-.881),2.56,z+(j-7.5)*(w-.55)/16,1.5,.12,(w-.55)/16,0,0,.27*side)
        box(color,side*(x-1.6),2.27,z+(j-7.5)*(w-.55)/16,.077,.238,(w-.55)/16)
      }
    }
    if(level!==2 && shop<0 && Math.cos(z*4.85)>.12){
      const edge=z+w*.5
      for(let j=0;j<3;j++){
        place('ivy',0xf3ffd9,side*(x-.35),eave-1.11-j*.83,edge-.59-j*.17,1.67+j*.3,3.42,1,.04,-side*PI/2)
        place('ivy',0xf5ffd9,side*(x+.48),eave-1.41-j*.79,edge+.3,1.5+j*.23,2.95,1)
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
        if(random()>.47)box(0x547930,side*7.33,.68,pos,.83,1.34,len-.21)
      }
    }
    furnishings(side,x,z,w,shop)
    if (target)mailbox(side,z)
    tree(side*range(7.4,9.4),z+length/2-.14,range(.85,1.5),random()<.58?0:(level===0?1:level===2?2:0))
  }

  const scenic=noise(6144)
  // Soft snow piles follow the gutters. Warmer areas collect leaves and petals
  // in short drifts by the drains instead.
  for(const s of [-1,1]){
    for(let d=-13;d<endDist+28;){
      if(level===2){
        const x=s*(4.78+scenic()*.22)
        const z=-d
        const height=.18+scenic()*.43
        place('bank',0xe4efff,x,.1,z,.57+scenic()*.46,height,1.21+scenic()*2.32,0,.09*s)
        place('bank',0xd2deef,x+s*.23,.118,z-.59,.68,height*.93,1.27)
        d+=2.87+scenic()*3.31
      }else{
        const l=level===0?[0x96602c,0x987238,0xda9b46,0x97783f]:[0xad6632,0x6a7645,0x916337,0x6c4a26]
        for(let i=0;i<13;i++){
          const a=scenic()
          const x=s*(4.42-a*a*.79)
          const z=-d-3.72*scenic()
          const color=l[Math.floor(scenic()*4)]
          box(color,x,.009,z,.043+scenic()*.059,.011,.094+scenic()*.062,0,scenic()*PI)
        }
        d+=5.76+scenic()*8.2
      }
    }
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
    // Distinct silhouettes on the skyline in each town.
    if(level===0) {
      box(roof,x,13.7,z,5.83,.26,5.83)
      for(let j=0;j<8;j++){
        const a=PI*j/4,px=x+1.48*Math.cos(a),pz=z+1.48*Math.sin(a)
        place('log',iron,px,15.95,pz,.106,4.47,.106)
        beam(iron,px,18.16,pz,x,19.26,z,.104)
      }
      for(const h of [14.14,17.87])place('log',iron,x,h,z,3.22,.19,3.22)
      place('log',0xc18a35,x,16.33,z,1.32,1.93,1.32)
      place('log',0xe8a438,x,15.47,z,1.78,.32,1.78)
      globe(iron,x,15.24,z,.48,.58,.48)
      beam(iron,x,19.15,z,x,20.78,z,.118)
      box(0xc3963e,x,20.32,z,1.62,.24,.14)
      globe(0xffc96a,x,20.91,z,.38,.38,.38)
    }else if(level===1){
      place('point',roof,x,18.19,z,7.77,9.78,7.77)
      for(const a of [-1,1])for(const b of [-1,1]){
        const px=x+a*2.56,pz=z+b*2.56
        box(stone,px,13.72,pz,.88,2.4,.88)
        place('point',roof,px,16.08,pz,1.55,2.57,1.55)
        globe(0xcba769,px,17.46,pz,.23,.27,.23)
      }
      beam(iron,x,23,z,x,24.76,z,.144)
      beam(iron,x-.53,24.13,z,x+.53,24.13,z,.128)
    }else{
      const copper=0x456880
      place('point',copper,x,14.61,z,7.65,2.97,7.65)
      place('log',0x633f2e,x,16.24,z,2.33,2.95,2.33)
      globe(copper,x,18.18,z,4.17,3.46,4.17)
      place('point',copper,x,20.53,z,2.24,3.42,2.24)
      globe(0xffca63,x,22.17,z,.49,.52,.49)
      beam(iron,x,22.22,z,x,23.57,z,.108)
    }
  }

  // French Alpine téléphérique. The cabin rides a sloped cable independent
  // of traffic, so it remains visible from the street but clear of play.
  const cabins=[]
  function cableCar(d,phase) {
    const z=-d, angle=.134
    for(const s of [-1,1]){
      beam(iron,-32,12.55,z+s*.26,32,12.55+64*angle,z+s*.26,.062,'block')
      box(iron,s*23,(12.55+(32+23*s)*angle)*.5,z,.34,12.55+(32+s*23)*angle,.34)
    }
    const parts=[]
    const cabin=(color,x,y,z,w,h,depth)=>{
      const m=new THREE.Matrix4().makeScale(w,h,depth).setPosition(x,y,z)
      parts.push([m,new THREE.Color(color)])
    }
    cabin(iron,0,-.71,0,.123,1.51,.18)
    cabin(iron,0,-.064,0,1.03,.22,.71)
    cabin(0xa32a24,0,-2.16,0,3.55,1.92,1.89)
    cabin(0x9ab3c5,0,-1.15,0,3.72,.17,2.1)
    cabin(0x253245,0,-3.18,0,3.14,.28,1.75)
    for(const s of [-1,1]){
      cabin(0xff3727,0,-2.81,s*.964,3.61,.62,.045)
      cabin(0xffdf9a,0,-2.63,s*.989,3.57,.097,.022)
      for(let j=0;j<4;j++)cabin(0x263855,(j-1.5)*.84,-1.84,s*.954,.772,1.08,.04)
      cabin(0x385361,s*1.79,-1.84,0,.055,1.06,1.65)
    }
    const car=new THREE.InstancedMesh(shapes.block,lit,parts.length)
    parts.forEach(([m,c],i)=>{car.setMatrixAt(i,m);car.setColorAt(i,c)})
    root.add(car)
    cabins.push({car,d,phase,angle})
  }
  if(level===2){cableCar(87,0);cableCar(209,1)}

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

  // A tree-lined approach behind the starting line, normally culled.
  for(const s of [-1,1]){
    for(let i=0;i<4;i++)house(s,18.5+11*i,11,false)
    for(let z=22;z<100;z+=19)lantern(s,z)
    for(let z=57;z<111;z+=5)tree(s*range(8,12),z,range(1.05,1.56),level===2?2:0)
  }
  function garland(d) {
    const z=-d
    for(const s of [-1,1])place('log',iron,s*4.85,3.54,z,.09,7,.09)
    const y=x=>5.9+1.12*(x/4.85)**2
    for(let i=0;i<19;i++){
      const x=-4.85+9.7*i/19, end=x+9.7/19
      beam(iron,x,y(x),z,end,y(end),z,.028)
      if(level===2){
        place('lit',0xffde81,x,y(x)-.096,z,.079,.13,.079)
        if(i%2===0)place('halo',0xffbe62,x,y(x)-.096,z,.77,.77,1)
      }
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
      const material=kind==='halo'?glow:kind==='lit'?lit:shapes[kind].userData.botanical?foliageMat:kind==='roof'?roofMat:lambert
      const m=new THREE.InstancedMesh(shapes[kind],material,positions.length/16)
      m.instanceMatrix.array.set(positions)
      m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(batch.colors.concat(batch.details.colors)),3)
      m.userData.coarse=batch.positions.length/16
      m.computeBoundingSphere()
      m.castShadow=material!==glow&&material!==lit;m.receiveShadow=m.castShadow&&material!==foliageMat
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
  const hillsGeo=peaks(level,scene.fog)
  const hillsMat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,vertexColors:true,fog:false})
  skyline.add(new THREE.Mesh(hillsGeo,hillsMat))

  function update(distance,dt=0,orbit=false) {
    time.value+=dt
    for(const {car,d,phase,angle} of cabins){
      const x=14*Math.sin(time.value*.108-.19+phase)
      car.position.set(x,12.55+(32+x)*angle,-d)
      car.visible=d>distance+5&&d<distance+104
    }
    skyline.position.z=-distance
    for(const {n,group} of chunks.values()){
      group.visible=n*27<distance+(level===1?82:98)&&(n+1)*27>distance-(orbit?106:7)
      if(!group.visible)continue
      const near=n*27<distance+28&&(n+1)*27>distance-29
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
      if(road.isReflector)road.getRenderTarget().dispose()
      root.traverse(obj=>{
        if(obj.isInstancedMesh)obj.dispose()
        else if(obj.isMesh)obj.geometry.dispose()
      })
      for(const res of [...Object.values(shapes),lit,glow,botanical,foliageMat,lambert,roofMat,signMat,roadMat,aoMat,hillsMat,field,asphalt,tile,signs])res.dispose()
    }
  }
}
