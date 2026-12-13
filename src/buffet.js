import * as T from 'three'
import {createStage} from './render.js'
import {createDanceGuest} from './pensioners.js'
import {personas} from './story.js'
import {icon,refreshIcons} from './icons.js'
import './buffet.css'

const duration=50,goal=10
const guests=['foot','scooter','car','walker','hunter']
const names=['Crevettes','Salade','Frites','Camembert','Fraisier','Café']
const {sin,cos,PI}=Math,tau=2*PI
const repeat=(n,paint)=>Array.from({length:n},(_,i)=>paint(i)).join('')

// Every dish uses the same artwork on the counter, in the order and in
// flight. The drawn silhouettes can be distinguished without colour.
function menuArt(){
  const ink='#662e1e'
  const path=(d,fill,stroke=ink,width=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
  const oval=(x,y,w,h,fill,stroke='none',s=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+s+'"/>'
  const group=(transform,s)=>'<g transform="'+transform+'">'+s+'</g>'
  const paint=(name,c1,c2,c3)=>'<linearGradient id="bf-'+name+'" x2=".22" y2="1"><stop stop-color="'+c1+'"/><stop offset=".48" stop-color="'+c2+'"/><stop offset="1" stop-color="'+c3+'"/></linearGradient>'
  const leaf=path('M0 0Q-25 -9 -21 -26Q-11 -28 -9 -22Q-3 -33 7 -27Q23 -32 23 -21Q28 -10 0 0Z','url(#bf-leaf)','#35672a',2)+
    path('M0 -1L-2 -18 M-1 -8L-11 -16 M-1 -6L11 -16','none','#ecfa83',1.8)
  const berry=path('M0 0C-30 -18 -15 -45 -2 -38 C15 -47 28 -21 0 0Z','url(#bf-red)','#991831',2)+
    path('M0 -32L-14 -36L-7 -40L-9 -46L0 -41L6 -46L6 -40L15 -36Z','#6aca24','#3d8022',1.7)+
    repeat(8,i=>oval((i%3-1)*7+(i>5?3:0),-27+Math.floor(i/3)*8,1.15,2,'#ffdea2'))
  const shrimp=path('M36 17C46 -20 9 -34 -19 -20C-44 -8 -33 19 -15 24Q-6 28 -1 21Q-28 14 -14 5Q2 -3 13 14Q14 24 24 27Z','url(#bf-pink)','#a03720',3)+
    path('M22 18Q44 13 48 32L37 29Q36 42 17 42Q28 29 22 18Z','#e93824','#923223',2)+
    path('M-16 -21Q-2 -18 -8 3 M2 -25Q17 -19 6 6 M21 -19Q31 -10 14 12 M32 -8Q39 5 20 16','none','#fff1bb',4)+
    path('M-26 -9Q-14 -20 -6 -16','none','#fff6cd',3)
  const lemon=path('M-30 0Q-30 -32 1 -32Q32 -32 32 0Z','#ffe648','#ac682a',2.4)+
    path('M-24 -3C-24 -33 26 -33 26 -3Z M0 -3L0 -24 M1 -3L18 -17 M0 -3L-17 -17','none','#fffbd3',3)
  const crustaceans=group('translate(115 52) rotate(26)',lemon)+group('translate(52 64) rotate(-35)',leaf)+
    group('translate(63 58) rotate(-14)',shrimp)+group('translate(115 71) rotate(50)',shrimp)+group('translate(70 87) rotate(14)',shrimp)
  const salad=oval(91,70,69,32,'#21493c','#183556')+
    repeat(9,i=>group('translate('+(90+40*cos(.76*i))+' '+(57+13*sin(.76*i))+') rotate('+(i*84-43)+') scale(1.05)',leaf))+
    repeat(4,i=>group('translate('+(46+29*i)+' '+[54,36,55,46][i]+')',
      oval(0,0,13,12,'url(#bf-red)','#8c2515')+oval(-5,-5,4,2.4,'#ffdb90')))+
    repeat(5,i=>group('translate('+(39+i*24)+' '+[63,60,45,68,64][i]+') rotate('+(i*45)+')',
      oval(0,0,13,8,'#beed67','#218238',4)+oval(0,0,6,3,'#fdffa3')))+
    path('M23 70Q86 96 159 70Q151 118 105 121L73 121Q33 115 23 70Z','url(#bf-bowl)','#163a52',3)+
    path('M26 74Q91 99 155 74 M39 92Q93 111 143 92','none','#fff5ca',4)+
    path('M49 100Q60 111 81 113','none','#85efff',4)
  const fries=repeat(13,i=>{
    const h=57+(i*13)%26
    return group('translate('+(57+i*5.7)+' '+(94-5*sin(i))+') rotate('+(i*4.92-29+3*sin(i))+')',
      path('M-7 0V-'+h+'L3 -'+(h+3)+'L8 -'+(h-1)+'V0Z','url(#bf-gold)','#af5117',2)+
      path('M-3 -9L-3 -'+(h-4),'none','#fff28a',3))
  })+path('M33 59Q83 98 148 59L134 117Q92 136 49 117Z','url(#bf-red)','#951e1c',3)+
    path('M38 66L54 113L64 116L52 76 M136 71L126 113L118 117L127 76','#ff9255','none')+
    path('M36 65Q88 105 143 65 M48 110Q91 128 134 110','none','#fff4ba',3)+
    path('M90 84L96 95L109 96L99 104L102 117L90 110L78 117L80 104L71 96L84 95Z','#ffed65','#ae4023',1)
  const cheese=group('translate(48 73) rotate(-35)',leaf)+group('translate(134 72) rotate(72)',leaf)+
    path('M24 49Q88 15 145 47V80C143 110 21 112 24 80Z','url(#bf-rind)','#805127',3)+
    oval(85,48,61,29,'url(#bf-cream)','#9b5729',2.5)+
    repeat(17,i=>oval(85+(14+i*2.35)*cos(i*2.4),48+(6+i*1.1)*sin(i*2.4),3.7,1.8,'#dfbf79'))+
    path('M111 49L161 81V107L66 123V92Z','url(#bf-gold)','#925125',3)+
    path('M111 49L161 81Q144 102 66 92Z','url(#bf-cream)','#915129',2)+
    path('M66 92Q137 105 161 81V107Q139 126 66 123Z','url(#bf-rind)','#98572c',2)+
    path('M114 72L103 65L92 70L82 81L58 78L68 93L65 118L113 95Z','url(#bf-gold)','#864120',2.4)+
    path('M65 92L114 72L84 54L39 79Z','#fff2c7','#935222',2)+
    repeat(5,i=>oval(34+10*i,94+13*sin(i*1.8),10,10,'url(#bf-grape)','#492040',1.8))
  const cake=path('M30 50L145 44V101Q133 116 111 124L30 98Z','url(#bf-cream)','#833c30',3)+
    repeat(2,i=>group('translate(0 '+(i*28)+')',path('M31 57L108 80Q129 77 144 62V74Q125 88 109 92L31 69Z','url(#bf-pink)','#b54842',1.6)))+
    path('M30 49L110 23Q139 30 147 47Q145 72 109 79L30 56Z','url(#bf-red)','#832223',2.4)+
    path('M30 48L103 22C130 20 157 39 144 55Q134 70 106 71Z','url(#bf-cream)','#9c5030',2)+
    group('translate(94 59) rotate(-18) scale(1.1)',berry)+group('translate(120 58) rotate(19) scale(.8)',berry)+
    path('M111 78V120','none','#fff3b7',4)
  const coffee=oval(87,105,72,23,'url(#bf-bowl)','#273b56',2.3)+oval(87,100,69,20,'#fff8df','#387693',2.5)+
    path('M125 54C174 30 167 94 122 90L123 79C153 79 158 48 127 64Z','#ffedd3','#865335',2.4)+
    path('M32 47C35 109 54 112 80 114Q131 116 132 47Z','url(#bf-cream)','#743925',2.8)+
    path('M37 73Q83 103 127 73 M42 83Q79 110 123 83','none','#236b93',3.3)+
    oval(82,48,50,21,'#fdedd5','#754333',2.5)+oval(82,50,44,16,'#bd662f','#905133',2)+
    oval(82,50,39,12,'#632818')+
    path('M83 58C49 48 68 37 83 46C99 35 117 47 83 58Z','#ffdb93','#f3ac68',2)+
    path('M70 31C81 21 60 17 72 8 M94 31C106 20 87 19 96 9','none','#cf9d78',4.4)+
    path('M72 30C83 20 62 16 74 7 M96 30C108 19 89 18 98 8','none','#fff',3.6)
  return '<svg class="bf-art" aria-hidden="true" width="0" height="0"><defs>'+
    paint('red','#ff795f','#f42a30','#a21832')+paint('leaf','#c3f342','#65c537','#14884b')+
    paint('pink','#ffdab2','#ff8045','#dd341b')+paint('bowl','#40d4dd','#2485ac','#154477')+
    paint('rind','#ffe8a6','#f8ca77','#ba6132')+paint('gold','#fff28c','#ffbe23','#e56624')+
    paint('cream','#fffef1','#fff5da','#d5986a')+paint('grape','#db82c3','#873579','#362057')+
    [crustaceans,salad,fries,cheese,cake,coffee].map((s,i)=>'<symbol id="bf-dish-'+i+'" viewBox="0 0 180 140"><g stroke-linecap="round" stroke-linejoin="round">'+s+'</g></symbol>').join('')+
    '</defs></svg>'
}
const dish=i=>'<svg aria-hidden="true" class="bf-food" viewBox="0 0 180 140"><use href="#bf-dish-'+i+'"/></svg>'

// The ship stays steady so both hands and orders are easy to read.
function cruiseDeck(api){
  const stage=createStage(false,api.level,api.settings)
  const {scene,camera}=stage
  const owned=new Set(),props=[],t={value:0}
  const [sun,rim]=scene.children.filter(o=>o.isDirectionalLight)
  const sky=scene.children.find(o=>o.isHemisphereLight)
  for(const o of scene.children)if(o.material?.uniforms?.uTravel||o.material?.uniforms?.uSun)o.visible=false
  sun.position.set(-5,7.8,5.6);sun.target.position.set(0,.8,-1)
  sun.intensity=2.54;sun.color.set(0xffebce)
  sky.intensity=1.45;sky.color.set(0xfff9f0);sky.groundColor.set(0xe4c3a9)
  rim.color.set(0xffd48e);rim.intensity=1.11
  Object.assign(sun.shadow.camera,{top:5,bottom:-5,left:-6,right:6,near:.1,far:23})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.009
  scene.fog=new T.Fog(0x9ee3ed,15,62)
  const hull=0xfff7dc,red=0xe73626,navy=0x143551,brass=0xf2ba49
  function own(resource){owned.add(resource);return resource}
  function mesh(geo,mat,x=0,y=0,z=0){
    const o=new T.Mesh(own(geo),own(mat));scene.add(o);o.position.set(x,y,z);return o
  }
  const geo={
    box:own(new T.BoxGeometry()),
    tube:own(new T.CylinderGeometry(.5,.5,1,16)),
    beacon:own(new T.CylinderGeometry(.37,.5,1,14)),
    sphere:own(new T.SphereGeometry(.5,10,7)),
    rope:own(new T.TorusGeometry(.45,.051,6,36)),
    ring:own(new T.TorusGeometry(.35,.099,9,36))
  }
  function prop(type,x,y,z,w,h,d,c,rx=0,rz=0){
    const o=new T.Object3D()
    o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,0,rz);o.updateMatrix()
    props.push({type,c,m:o.matrix})
  }
  const box=(...args)=>prop('box',...args)
  const tube=(...args)=>prop('tube',...args)
  const globe=(...args)=>prop('sphere',...args)
  const ocean=new T.ShaderMaterial({
    uniforms:{t},vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 p;
      uniform float t;
      float hash(vec2 p){
        vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      void main(){
        vec2 st=p.xz*vec2(1.7,3.8);
        st.y+=sin(.6*p.x+sin(t*.75))*.35;
        st.x+=t*.84+sin(st.y*3.+t)*.36;
        float id=hash(floor(st)),y=fract(st.y);
        float glint=pow(.5+.5*cos(t*2.+id*31.),8.)*(1.-smoothstep(.0,.32,abs(y-.5)));
        float glare=pow(1.-abs(p.x*.011),8.);
        float foam=(.076+.48*glare)*glint;
        vec3 c=mix(vec3(.006,.37,.53),vec3(.002,.135,.32),smoothstep(.0,36.,-p.z));
        c+=foam*vec3(.77,.94,1.)+id*.039;
        c=mix(c,vec3(.4,.8,.93),.88*smoothstep(29.,142.,-p.z));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  })
  mesh(new T.PlaneGeometry(154,125).rotateX(-PI/2),ocean,0,-.8,-59)
  // Distinct soft cloud banks on the blue horizon.
  const sails=[]
  let seed=1234
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const c=document.createElement('canvas')
  c.width=1024;c.height=512
  const ctx=c.getContext('2d')
  const air=ctx.createLinearGradient(0,0,0,127)
  air.addColorStop(0,'#1a8acb');air.addColorStop(.64,'#65ccec');air.addColorStop(1,'#e4faff')
  ctx.fillStyle=air;ctx.fillRect(0,0,c.width,c.height)
  for(const [x,y,size] of [[85,99,50],[255,77,32],[432,93,26],[600,79,16],[796,91,36],[1018,96,59]]){
    const billow=ctx.createLinearGradient(x,y-size,x,y+5)
    billow.addColorStop(0,'#fffced');billow.addColorStop(.53,'#fffef7');billow.addColorStop(1,'#d4ebff')
    ctx.fillStyle=billow
    for(let i=0;i<=15;i++){
      const u=i/15,r=size*(.28+rand()*.31)*sin(u*PI)
      ctx.beginPath();ctx.ellipse(x+(u-.5)*size*4,y-r*.63,r+.32*size,r+.09*size,0,0,tau);ctx.fill()
    }
  }
  for(const [x,y,r] of [[404,66,8],[422,60,6],[643,72,8]]){
    ctx.strokeStyle='#1f4454';ctx.lineWidth=1.7;ctx.lineCap='round'
    ctx.beginPath();ctx.moveTo(x-r,y-r*.35);ctx.quadraticCurveTo(x-r*.32,y-r*.41,x,y)
    ctx.quadraticCurveTo(x+r*.26,y-r*.62,x+r,y-r*.61);ctx.stroke()
  }
  scene.background=own(new T.CanvasTexture(c))
  scene.background.colorSpace=T.SRGBColorSpace
  for(const side of [-1,1])for(let i=0;i<28;i++){
    const x=side*(8.1+.75*i),y=.32+i*.076+.54*sin(i*.36)+rand()*.41,z=-21.8+1.25*cos(i*.84)
    box(x,y*.5-.8,z,1.44,y+2,1.32,0xffefd5,0,.14*rand())
    globe(x,y+.21,z,2.1,.55,2.07,i%2?0x86b145:0x5a9a60)
    if(i>10){
      tube(x,y+.58,z,.13,.95,.13,0x423e31)
      globe(x,y+1,z,.7,.84+rand()*.7,.6,0x347962)
    }
  }
  const lx=-3.43,lz=-19
  for(let i=0;i<20;i++)globe(lx+rand()*1.6-.8,-.71+rand()*.23,lz+rand()-.5,.49,.5,.58,0x829297)
  prop('beacon',lx,.619,lz,.59,2.23,.59,0xfffee9)
  for(const y of [.29,1.12])tube(lx,y,lz,y>1?.53:.57,.333,y>1?.53:.57,red)
  tube(lx,1.77,lz,.77,.1,.77,navy)
  tube(lx,1.98,lz,.42,.33,.42,0xffbe47)
  tube(lx,2.128,lz,.55,.11,.55,red)
  globe(lx,2.19,lz,.54,.27,.54,red)
  tube(lx,2.37,lz,.044,.32,.044,navy)
  for(let i=0;i<7;i++){
    tube(lx+.22*cos(i*tau/7),1.98,lz+.22*sin(i*tau/7),.036,.32,.036,navy)
  }
  for(const [x,z,r] of [[2.93,-14.6,.89],[-6.3,-13.3,.83],[9.78,-15,.69]]){
    globe(x,-.71,z,2.2*r,.45*r,.81*r,hull)
    box(x,-.053,z,.033,2.5*r,.033,navy)
    const sail=new T.BufferGeometry()
    sail.setAttribute('position',new T.Float32BufferAttribute([-.82*r,0,0,-.03,0,0,-.03,2*r,0,.05,1.66*r,0,.05,0,0,.75*r,0,0],3))
    const o=mesh(sail,new T.MeshBasicMaterial({color:hull,side:T.DoubleSide}),x,-.4,z)
    sails.push(o)
  }
  box(0,-.045,-1.7,22,.087,11,0xd18d56)
  for(let k=-35;k<=35;k++)box(.223*k,.001,-1.7,.009,.006,11,0x8b4329)
  // Safety rails, brass finials, life rings and the deck's striped awning.
  for(let i=-16;i<=16;i++){
    const x=i*.52
    tube(x,.565,-2.61,.045,1.13,.045,hull)
    if(i%4===0){
      tube(x,.57,-2.61,.087,1.14,.087,brass)
      globe(x,1.19,-2.61,.129,.129,.129,brass)
    }
  }
  for(const y of [.23,.51,.81,1.12]){
    tube(0,y,-2.61,y>1?.091:.035,19,y>1?.091:.035,y>1?0xa65229:hull,0,PI/2)
  }
  for(const x of [-2.27,2.27,-4.55,4.55]){
    prop('rope',x,.912,-2.388,.937,.937,.937,hull)
    prop('ring',x,.912,-2.388,.91,.91,.91,red)
    for(let i=0;i<4;i++){
      const a=i*PI/2+.68
      tube(x+.315*cos(a),.912+.315*sin(a),-2.388,.198,.136,.198,hull,0,a)
    }
  }
  for(const side of [-1,1]){
    for(const z of [-2,-.18]){
      const x=side*(z===-2?2.94:1.76)
      tube(x,1.14,z,.068,2.28,.068,brass)
      for(const y of [1,1.08,1.9,1.98])tube(x,y,z,.086,.041,.086,navy)
    }
  }
  for(let i=-20;i<=20;i++){
    const colour=i%2?hull:red
    const x=.223*i
    box(x,2.11,-.29,.223,.029,1.76,colour,-.11)
    box(x,2.05,-1.164,.223,.154,.031,colour)
    globe(x,1.99,-1.164,.223,.091,.034,colour)
  }
  // Bake each type of deck fitting into one instance buffer.
  const finish=own(new T.MeshStandardMaterial({roughness:.48,metalness:.12}))
  for(const [type,g] of Object.entries(geo)){
    const parts=props.filter(p=>p.type===type)
    const batch=own(new T.InstancedMesh(g,finish,parts.length))
    parts.forEach(({m,c},i)=>{batch.setMatrixAt(i,m);batch.setColorAt(i,new T.Color(c))})
    scene.add(batch)
    batch.receiveShadow=true
  }
  // All five share the campaign rigs, with independent blink, jaw and gaze.
  const line=guests.map(type=>{
    const root=createDanceGuest(type)
    scene.add(root)
    const part=s=>root.getObjectByName(s)
    return {root,head:part('head'),torso:part('torso'),hips:part('hips'),
      face:part('headDetail').morphTargetInfluences,arms:[part('arm-1'),part('arm1')]}
  })
  let portrait
  function resize(){
    stage.resize()
    portrait=camera.aspect<.93
    // Crop the panoramic cloud layer horizontally in portrait.
    const span=Math.min(1,camera.aspect*.5)
    scene.background.repeat.x=span
    scene.background.offset.x=.5*(1-span)
    camera.position.set(0,1.73,2.77)
    camera.lookAt(0,portrait?1.081:1.102,0)
    camera.fov=portrait?43:39
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
  }
  function animate(seconds,customer,slide,patience,reaction){
    const moving=api.settings?.motion!==false
    const clock=moving?seconds:0
    t.value=clock
    for(const o of sails)o.rotation.z=sin(clock*1.73+o.position.z)*.034
    const shift=moving?slide*slide*(3-2*slide):0
    for(const [i,d] of line.entries()){
      const slot=(i-customer%guests.length+2+guests.length)%guests.length-2
      d.root.visible=!portrait||Math.abs(slot)<2
      if(!d.root.visible)continue
      const x=slot-shift
      const phase=clock+i*3.48
      const lead=slot===0
      const emotion=lead?Math.max(0,1-patience*1.6):0
      const mood=lead&&moving?reaction:0
      d.root.position.set(x*(portrait?.64:1.17),0,-Math.abs(x)*(portrait?1.16:1.03))
      d.root.rotation.y=-.12*x+(lead?0:.26*sin(phase*.8))
      d.hips.position.y=.795+.009*sin(phase*3.7)+.043*mood
      d.torso.rotation.set(.052*emotion,.069*sin(phase*2),.029*sin(phase*2.7))
      d.head.rotation.set(.093+.096*sin(phase*3.3)*emotion+.143*mood,.078*cos(phase*2.1),-.063*sin(phase*1.4)+.19*mood)
      d.face[0]=Math.max(0,cos(phase*2.43+2))**119
      d.face[1]=.055+.42*emotion*(.52+.48*cos(phase*11))+.55*Math.abs(mood)
      d.face[2]=.34*sin(phase*2.34)
      d.face[3]=-.08+.4*cos(phase*1.91)
      for(const [j,arm] of d.arms.entries()){
        const side=j?1:-1
        const reach=lead?.37+.73*emotion+.22*sin(phase*5):.11+.17*cos(phase*3+side)
        arm.rotation.set(-reach-(j?.8:.2)*mood,side*.08,side*(.06+.39*emotion+.43*Math.abs(mood)))
      }
    }
  }
  resize();animate(0,0,0,1,0)
  return {resize,animate,render:stage.render,suspendMeter:stage.suspendMeter,dispose(){
    for(const resource of owned)resource.dispose()
    stage.dispose()
  }}
}

export function createBuffet(api){
  const deck=cruiseDeck(api)
  const {hud,pad,sound}=api
  hud.innerHTML=menuArt()+`
    <div class="bf-stage">
      <div class="bf-score">
        <div class="bf-clock">${icon('timer')}<b>0:50</b></div>
        <div class="bf-goal"><b>0 / ${goal}</b> <span>clients</span></div>
        <div class="bf-points"><b>0</b> pts</div>
      </div>
      <div class="bf-counter"></div>
      <div class="bf-order" role="group" aria-label="Commande en cours">
        <div class="bf-name"><strong></strong><div class="bf-wait" role="meter" aria-label="Patience" aria-valuemin="0" aria-valuemax="100"><span></span></div></div>
        <div class="bf-items"></div>
        <div class="bf-receipt" hidden></div>
      </div>
      <div class="bf-feedback" role="status"></div>
      <div class="bf-menu" aria-label="Buffet">${names.map((name,i)=>`
        <button class="bf-serve" type="button" aria-label="${i+1} · ${name}" data-dish="${i}">
          <span class="bf-plate">${dish(i)}</span>
          <span class="bf-caption"><span>${i+1}</span>${name}</span>
        </button>`).join('')}
      </div>
      <div id="dialogue" hidden></div>
    </div>`
  refreshIcons()
  const $=s=>hud.querySelector(s)
  const field=$('.bf-stage'),ticket=$('.bf-order'),items=$('.bf-items'),slip=$('.bf-receipt')
  const customerName=$('.bf-name strong'),patience=$('.bf-wait'),bar=$('.bf-wait span')
  const counter=$('.bf-goal b'),points=$('.bf-points b'),timer=$('.bf-clock b')
  const feedback=$('.bf-feedback'),buttons=Array.from(hud.querySelectorAll('.bf-serve'))
  const flights=[]
  let seconds=0,customer=0,served=0,bonus=0,chain=0,focus=0,hold=0,notices=0
  let order=[],next=0,deadline=0,remaining=0,clean=true,transition=0,reaction=0
  let done=false,wasPad=false,oldTime=-1,previous=-1
  const gap=.53
  function moveFocus(i,show=true){
    buttons[focus].classList.remove('bf-aim')
    focus=i
    if(show){
      buttons[i].classList.add('bf-aim')
      buttons[i].focus({preventScroll:true})
    }
  }
  function guide(){
    const controller=pad?.active
    return controller?'Choisissez avec les flèches · ✕ / A pour servir':
      seconds<13?'Servez les plats de gauche à droite':
      seconds<30?'Suivez la commande avant la fin de la jauge':'Coup de feu · Pourboires doublés !'
  }
  function tell(text,tone='',delay=1){
    hold=delay
    feedback.dataset.tone=tone
    feedback.textContent=text
  }
  function request(){
    const progress=Math.max(seconds/duration,Math.min(1,customer/15))
    const count=progress<.22?2:progress<.62?3:4
    order=[]
    if(!customer)order=[0,2]
    else{
      const bag=[0,1,2,3,4,5]
      for(let i=0;i<count;i++){
        let at=Math.floor(Math.random()*bag.length)
        if(!i&&bag[at]===previous)at=(at+1)%bag.length
        order.push(bag.splice(at,1)[0])
      }
    }
    previous=order.at(-1)
    deadline=remaining=8.5-3.9*progress
    next=0;clean=true;reaction=0;slip.hidden=true
    customerName.textContent=personas[guests[customer%guests.length]][0]
    items.innerHTML=order.map((id,i)=>`
      <div class="bf-need${i===0?' current':''}" data-item="${id}" aria-label="${names[id]}">
        ${dish(id)}<b>${id+1}</b><span>✓</span>
      </div>`).join('')
    ticket.classList.remove('closing','spoilt','urgent')
    patience.setAttribute('aria-valuenow','100')
    bar.style.transform='scaleX(1)'
  }
  function patienceBar(){
    const value=Math.max(0,remaining/deadline)
    bar.style.transform='scaleX('+value+')'
    patience.setAttribute('aria-valuenow',String(Math.round(value*100)))
    ticket.classList.toggle('urgent',value<.29)
  }
  function resolve(success){
    transition=gap;reaction=success?1:-1
    const type=guests[customer%guests.length]
    slip.hidden=false
    ticket.classList.add('closing')
    ticket.classList.toggle('spoilt',!success)
    if(success){
      served++
      chain=clean?chain+1:0
      const tip=Math.ceil(remaining/deadline*25)*(seconds>=30?2:1)
      const reward=order.length*19+tip+Math.min(5,chain)*5
      bonus+=reward
      counter.textContent=served>=goal?'✓ '+served:served+' / '+goal
      points.textContent=bonus.toLocaleString('fr-FR')
      $('.bf-goal').classList.toggle('bf-ok',served>=goal)
      slip.textContent='Servi ! +'+reward+' pts'
      tell(served===goal?'Objectif atteint ! Continuez pour le score':chain>=2?'Série de '+chain+' · +'+tip+' pts de pourboire':'Bon appétit !','good',1.25)
      sound.play(served===goal?'upgrade':clean?'perfect':'deliver')
      api.rumble?.(70,.23)
      if(served%6===0)api.say?.(type)
    }else{
      chain=0
      slip.textContent='Trop tard !'
      tell('Client perdu · Au suivant !','bad',1.36)
      api.say?.(type)
      sound.play('cut')
      api.rumble?.(170,.42)
    }
  }
  function toss(i,dst){
    if(api.settings?.motion===false)return
    const from=buttons[i].querySelector('svg').getBoundingClientRect()
    const to=dst.getBoundingClientRect()
    const el=document.createElement('div')
    el.className='bf-flight';el.innerHTML=dish(i)
    const x=from.left+from.width/2,y=from.top+from.height/2
    el.style.cssText='left:'+x+'px;top:'+y+'px;width:'+from.width+'px'
    field.append(el)
    flights.push({el,t:0,dx:to.left+to.width/2-x,dy:to.top+to.height/2-y})
  }
  function serve(i){
    if(done||transition)return
    if(order[next]!==i){
      remaining=Math.max(0,remaining-1.25)
      patienceBar()
      clean=false;chain=0;reaction=-.55
      notices=.29
      ticket.classList.add('bf-wrong')
      tell('Ce n’est pas le bon plat !','bad',.98)
      sound.play('hit',i/6-.5);api.rumble?.(85,.24)
      if(!remaining)resolve(false)
      return
    }
    const item=items.children[next]
    toss(i,item)
    item.classList.remove('current')
    item.classList.add('plated')
    next++
    if(next===order.length){resolve(true);return}
    reaction=.39
    items.children[next].classList.add('current')
    if(feedback.dataset.tone==='bad')tell(guide())
    sound.play('click',i/6-.5);api.rumble?.(32,.1)
  }
  function handle(code){
    if(done)return
    if(code==='Space'){serve(focus);return}
    if(/^(Digit|Numpad)[1-6]$/.test(code)){
      const i=+code.at(-1)-1
      moveFocus(i,false);serve(i)
      return
    }
    const offset={ArrowLeft:-1,ArrowRight:1,ArrowDown:3,ArrowUp:-3}[code]
    if(offset)moveFocus((focus+6+offset)%6)
  }
  buttons.forEach((b,i)=>{
    b.onfocus=()=>{if(i!==focus)moveFocus(i,false)}
    b.onclick=()=>{moveFocus(i,false);serve(i)}
  })
  function update(dt){
    if(done)return
    seconds=Math.min(duration,seconds+dt)
    const ticks=Math.ceil(duration-seconds-1e-8)
    if(ticks!==oldTime){
      oldTime=ticks
      timer.textContent='0:'+String(ticks).padStart(2,'0')
      timer.parentElement.classList.toggle('bf-last',ticks<=10)
      if(ticks<=5&&ticks>0)sound.play('countdown')
    }
    if(!!pad?.active!==wasPad){
      wasPad=!!pad?.active;moveFocus(focus,wasPad)
      tell(guide())
    }
    hold-=dt
    if(hold<=0)tell(guide())
    if(notices>0&&(notices-=dt)<=0)ticket.classList.remove('bf-wrong')
    reaction*=Math.exp(-dt*5.2)
    if(transition>0){
      transition=Math.max(0,transition-dt)
      if(!transition){customer++;request()}
    }else{
      remaining=Math.max(0,remaining-dt)
      patienceBar()
      if(!remaining)resolve(false)
    }
    for(let i=flights.length-1;i>=0;i--){
      const f=flights[i],k=(f.t+=dt)/.26
      if(k>=1){f.el.remove();flights.splice(i,1);continue}
      const dy=f.dy*k-sin(k*PI)*innerHeight*.09
      f.el.style.transform='translate(-50%,-50%) translate('+f.dx*k+'px,'+dy+'px) scale('+(1-.46*k)+') rotate('+12*sin(k*PI)+'deg)'
      f.el.style.opacity=String(Math.min(1,3-3*k))
    }
    const slide=transition>0?Math.max(0,1-transition/.43):0
    deck.animate(seconds,customer,slide,remaining/deadline,reaction)
    if(ticks===0){
      done=true
      api.end(served>=goal,{buffetBonus:bonus})
    }
  }
  request();tell(guide())
  return {update,handle,resize:deck.resize,render:deck.render,suspendMeter:deck.suspendMeter,dispose(){
    done=true
    for(const f of flights)f.el.remove()
    flights.length=0
    deck.dispose()
  }}
}
