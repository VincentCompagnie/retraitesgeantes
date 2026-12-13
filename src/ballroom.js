import * as T from 'three'

const {PI,sin,cos}=Math,turn=PI*2
const venues=[
  // Velvet, lacquer, brass, skylight and the two gels over the dance floor.
  {cloth:'#c41842',wood:0x502333,trim:0xf9aa41,sky:['#2d1957','#ca4974','#ffaf3f'],gel:[0xff2566,0xff9832,0x24cce2]},
  {cloth:'#007379',wood:0x153445,trim:0xe9a954,sky:['#081831','#224f83','#f49178'],gel:[0x1de4d7,0xff684e,0x626fff]},
  {cloth:'#702773',wood:0x371c31,trim:0xe7c8a9,sky:['#110d36','#6648ba','#ff78a2'],gel:[0xb451ff,0x3daaff,0xff2897]}
]
function paint(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'))
  const texture=new T.CanvasTexture(c)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  return texture
}

// Backlit French windows. Two panes share a single miniature landscape, with
// a different skyline, silhouettes and sky for each stop on the tour.
function landscape(level,rand){
  return paint(768,512,c=>{
    const g=c.createLinearGradient(0,0,0,346)
    venues[level].sky.forEach((v,i)=>g.addColorStop(i*.5,v))
    c.fillStyle=g;c.fillRect(0,0,768,512)
    for(let i=0;i<130;i++){
      c.fillStyle='#fffdcd80';c.fillRect(768*rand(),204*rand(),1.4,1.4)
    }
    function circle(x,y,r,col){
      c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,turn);c.fill()
    }
    c.shadowBlur=45;c.shadowColor='#ffe6b4'
    circle(250,level?140:265,level?27:51,'#fff2bf')
    c.shadowBlur=0
    const peak=level===2
    for(let layer=0;layer<3;layer++){
      const points=[]
      let n=0
      for(let x=0;x<=768;x+=4){
        n=n*.75+(rand()-.5)*(peak?12:2.5)
        const ridge=peak?72*Math.abs(sin(x*.013+layer*2.7)):15*sin(x*.02+layer*4)
        const y=(peak?185:287)+46*layer+ridge+14*sin(x*.035+layer*4)+n
        points.push([x,y])
      }
      c.beginPath();c.moveTo(0,512)
      for(const [x,y] of points)c.lineTo(x,y)
      c.lineTo(768,512)
      c.fillStyle=peak?['#a8b1ee','#584488','#242247'][layer]:['#823650','#471843','#240f2b'][layer]
      c.fill()
      if(peak&&layer===0)for(let i=0;i<points.length-1;i++){
        const [x,y]=points[i], [u,v]=points[i+1]
        c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineTo(x+31,y+47)
        c.fillStyle=v<y?'#ffe9fe':'#61589b';c.fill()
      }
    }
    for(let i=0;i<40;i++){
      const x=rand()*768,y=310+rand()*74,w=17+rand()*54
      c.fillStyle=level===1?'#70485c':'#321731';c.fillRect(x,y,w,97)
      c.beginPath();c.moveTo(x-3,y);c.lineTo(x+w*.5,y-w*(level===1?.96:.44));c.lineTo(x+w+3,y)
      c.closePath();c.fillStyle=peak?'#aea4e6':'#25102b';c.fill()
      for(let a=5;a<w-4;a+=10)for(let b=5;b<47;b+=13){
        c.fillStyle=rand()<.52?'#ffbf6a':'#36223e';c.fillRect(x+a,y+b,4,7)
      }
    }
    for(let i=0;i<15;i++){
      const x=rand()*768,y=235+rand()*135
      c.fillStyle='#130f26'
      if(level===0){
        c.beginPath();c.ellipse(x,y+94,7+rand()*9,94,-.016,0,turn);c.fill()
      }else if(peak){
        for(let j=0;j<6;j++){
          c.beginPath();c.moveTo(x,y+j*17);c.lineTo(x-11-3*j,y+38+j*17)
          c.lineTo(x+11+3*j,y+38+j*17);c.fill()
        }
      }else{
        c.fillRect(x,y+55,28,150)
        c.beginPath();c.moveTo(x-4,y+59);c.lineTo(x+14,y);c.lineTo(x+31,y+59);c.fill()
        c.fillStyle='#ffcf79';c.fillRect(x+11,y+65,6,12)
      }
    }
  })
}

function velvet(level){
  return paint(1024,512,c=>{
    c.fillStyle=venues[level].cloth;c.fillRect(0,0,1024,512)
    const pleat=c.createLinearGradient(0,0,64,0)
    for(const [t,col] of [[0,'#0b001dd9'],[.11,'#1d0016a0'],[.31,'#46162100'],[.46,'#ffb3af4d'],[.64,'#3d00174a'],[.81,'#200021cc'],[.9,'#ff9b9080'],[1,'#0b001dd9']])pleat.addColorStop(t,col)
    for(let i=0;i<16;i++){
      c.fillStyle=pleat;c.fillRect(0,0,64,512);c.translate(64,0)
    }
    c.resetTransform()
    const shade=c.createLinearGradient(0,0,0,512)
    shade.addColorStop(0,'#210826d1');shade.addColorStop(.51,'#17002236');shade.addColorStop(1,'#160923cf')
    c.fillStyle=shade;c.fillRect(0,0,1024,512)
    for(let i=0;i<512;i+=2){
      c.fillStyle='#00000012';c.fillRect(0,i,1024,1)
    }
  })
}

// Stationary brass work, lamps, garlands and furniture share instanced meshes.
// No point lights for individual bulbs. Glows use a single billboard batch.
export function ballroom(stage,level){
  const {scene,settings}=stage,room=new T.Group()
  const v=venues[level],{wood,trim,gel}=v
  const glows=[],beams=[],batches=new Map(),assets=new Set()
  let seed=8730+level
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  function keep(resource){assets.add(resource);return resource}
  function mesh(geo,mat,x=0,y=0,z=0){
    const o=new T.Mesh(keep(geo),keep(mat));room.add(o);o.position.set(x,y,z);return o
  }
  // The shared driving stage supplies a daylight rig and an outdoor particle
  // field. Reuse its shadow pass with a tight frustum around the ensemble.
  const [key,rim]=scene.children.filter(o=>o.isDirectionalLight)
  const hemi=scene.children.find(o=>o.isHemisphereLight)
  const outdoor=scene.children.filter(o=>o.material?.uniforms?.uTravel||o.material?.uniforms?.uSun)
  outdoor.forEach(o=>{o.visible=false})
  scene.add(room)
  scene.fog=null;scene.background=new T.Color(0x190f21)
  key.position.set(-5.4,8.5,5);key.target.position.set(0,.1,-1.7)
  key.color.set(0xffdfbd);key.intensity=2.55
  Object.assign(key.shadow.camera,{top:7,bottom:-7,left:-8,right:8,near:.5,far:23})
  key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.012
  rim.position.set(2,2,-4);rim.color.set([0xffb36e,0x86edf2,0xd18dff][level])
  hemi.color.set(0xffecf3);hemi.groundColor.set([0xec9594,0x99b3ea,0xd4a1ed][level]);hemi.intensity=1.25

  const time={value:0},energy={value:0},kick={value:0}
  const colors=gel.map(c=>new T.Color(c))
  const uniforms={beat:time,energy,kick,gel:{value:colors}}
  const basic=keep(new T.MeshBasicMaterial())
  const polished=keep(new T.MeshStandardMaterial({roughness:.36,metalness:.27}))
  const shapes={
    box:keep(new T.BoxGeometry()),
    globe:keep(new T.SphereGeometry(.5,6,4)),
    tube:keep(new T.CylinderGeometry(.5,.5,1,12)),
    shade:keep(new T.CylinderGeometry(.41,.5,1,14))
  }
  const temp=new T.Object3D(),up=new T.Vector3(0,1,0),dir=new T.Vector3()
  function piece(type,x,y,z,w,h,d,c,rot=0,gain=0){
    const id=type+!!gain
    if(!batches.has(id))batches.set(id,{geo:shapes[type],mat:gain?basic:polished,items:[]})
    temp.position.set(x,y,z)
    temp.scale.set(w,h,d)
    if(typeof rot==='number')temp.rotation.set(0,rot,0)
    else temp.quaternion.setFromUnitVectors(up,rot)
    temp.updateMatrix()
    batches.get(id).items.push([temp.matrix.clone(),new T.Color(c).multiplyScalar(gain||1)])
  }
  const box=(...args)=>piece('box',...args)
  // Wire and mouldings occupy just a few pixels. A square cross-section
  // leaves the extra cylinder segments for the speakers and table tops.
  const tube=(x,y,z,w,...args)=>piece(w<.1?'box':'tube',x,y,z,w,...args)
  function rod(a,b,d,c,gain=0){
    dir.subVectors(b,a)
    const len=dir.length()
    tube((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,d,len,d,c,dir.normalize(),gain)
  }
  function bulb(x,y,z,size,c=0xffdb8b,gain=2.6,flare=6){
    piece('globe',x,y,z,size,size,size,c,0,gain)
    glows.push([x,y,z+.03,size*flare,c])
  }
  function panel(mat,x,y,z,w,h,ry=0){
    const p=mesh(new T.PlaneGeometry(w,h),mat,x,y,z)
    p.rotation.y=ry
    return p
  }
  function texture(map){
    return new T.MeshBasicMaterial({map:keep(map)})
  }
  const curtain=texture(velvet(level)),windows=texture(landscape(level,rand))
  // Sumptuous pleated velvet and a sunburst over the orchestra riser.
  panel(curtain,0,3,-9.6,8.4,6)
  box(0,.18,-8.38,8,.35,2.4,wood)
  for(const y of [.12,.29,.37])box(0,y,-7.16,8,.027,.067,trim,0,y===.29?1.5:0)
  for(let i=-16;i<=16;i++)bulb(i*.235,.18,-7.12,.071)
  // The cornice and coffered ceiling also close off the hall in tall views.
  box(0,5.83,-2,18.3,.24,16,wood)
  for(let n=0;n<9;n++){
    box(0,5.65,-9.3+n*1.95,18,.13,.26,wood)
    box((n-4)*2,5.65,-2,.26,.13,16,wood)
    box((n-4)*2,5.58,-2,.038,.03,16,trim)
  }
  for(const y of [5.26,5.51])box(0,y,-8.32,18,.067,.41,trim)
  const hub=new T.Vector3(0,4.14,-9.3)
  for(let i=0;i<60;i++){
    const angle=i*turn/60,r=i%2?1.29:1.57
    const ray=new T.Vector3(sin(angle),cos(angle),0)
    const p=hub.clone().addScaledVector(ray,r)
    rod(hub.clone().addScaledVector(ray,.61),p,i%2?.025:.051,trim,.84)
    if(i%2===0)bulb(p.x,p.y,p.z,.061)
  }
  for(const r of [.88,.95,1.17]){
    const torus=mesh(new T.TorusGeometry(r,.023,4,50),new T.MeshBasicMaterial({color:trim}),...hub.toArray())
    torus.position.z+=.02
  }
  // Fluted columns and tall glazed bays. The glass sits behind the muntins.
  for(const side of [-1,1]){
    const x=side*6.38
    const view=panel(windows,x,2.86,-9.64,4.7,5.72)
    if(side===-1)view.scale.x=-1
    panel(windows,side*8.74,2.88,-1.1,17.4,5.76,-side*PI/2)
    for(let n=-3;n<=3;n++)box(x+n*.55,2.29,-9.51,.039,4.7,.12,wood)
    for(const y of [.82,2.02,3.21,4.4]){
      box(x,y,-9.5,4.5,.072,.15,wood)
      box(x,y+.046,-9.41,4.46,.017,.024,trim)
    }
    for(const a of [4.1,8.59]){
      tube(side*a,2.78,-9.13,.37,5.6,.37,wood)
      for(let j=0;j<14;j++){
        const t=turn*j/14
        tube(side*a+.18*sin(t),2.65,-9.13+.18*cos(t),.042,5.24,.042,trim)
      }
      for(const y of [.1,.24,1.12,3.95,4.07,5.31])tube(side*a,y,-9.13,.54,.088,.54,trim)
      tube(side*a,4.42,-9.13,.6,.54,.6,wood)
      panel(curtain,side*a,2.66,-9.39,1.18,5.32)
    }
    for(let n=0;n<3;n++){
      const r=1.63+.065*n
      const arch=mesh(new T.TorusGeometry(r,.033,4,34,PI),new T.MeshBasicMaterial({color:n===1?wood:trim}),x,2.87,-9.34)
      arch.position.z+=n*.01
      for(const s of [-1,1])box(x+s*r,1.63,-9.32,.074,2.5,.06,n===1?wood:trim)
    }
    for(let i=0;i<=26;i++){
      const a=i*PI/26
      bulb(x+1.86*cos(a),2.87+1.86*sin(a),-9.26,.084)
      if(i%4===1)rod(new T.Vector3(x,2.87,-9.42),new T.Vector3(x+1.63*cos(a),2.87+1.63*sin(a),-9.42),.038,wood)
    }
    box(x,.49,-9.15,4.47,.98,.39,wood)
    box(x,1.04,-9.13,4.47,.068,.51,trim)
    for(let i=0;i<7;i++){
      const z=4-i*2.1
      box(side*8.59,2.5,z,.24,5.8,.29,wood)
      for(const y of [1.08,2.5,4.6])box(side*8.59,y,z,.32,.11,.4,trim)
      box(side*8.59,.48,z,.32,1,2.1,wood)
    }
    // A velvet scallop pelmet. Its beaded hem hangs on a separate plane.
    for(let i=0;i<3;i++){
      const mid=side*(1.71+3.26*i)
      for(let n=0;n<=22;n++){
        const u=n/22,t=2*u-1
        const height=1.85-.92*t*t+.06*sin(n*PI/1.53)
        const X=mid+1.63*t,Z=-8.88-.25*(1-t*t)
        box(X,5.77-height*.5,Z,.21,height,.17,v.cloth)
        bulb(X,5.77-height,Z+.098,.054,0xffcf78,1.6,3)
      }
    }
    // Ballroom side tables, pleated cloths, brass table lamps and tea services.
    for(let k=0;k<4;k++){
      const X=side*(k?6.56:5.16),z=-7.55+k*2.6
      piece('shade',X,.375,z,1.43,.74,1.43,0xc0866c)
      tube(X,.74,z,1.39,.082,1.39,0xf6d8ad)
      tube(X,.711,z,1.42,.022,1.42,trim)
      tube(X,.83,z,.26,.065,.26,trim)
      tube(X,1.06,z,.044,.46,.044,trim)
      piece('shade',X,1.34,z,.43,.32,.43,0xffc15c,0,1.8)
      for(const y of [1.18,1.5])tube(X,y,z,y===1.5?.36:.445,.027,y===1.5?.36:.445,trim)
      glows.push([X,1.37,z+.2,2.1,0xff9931])
      for(let i=0;i<4;i++){
        const a=i*PI/2+.44
        const tx=X+.46*cos(a),tz=z+.46*sin(a)
        tube(tx,.799,tz,.214,.02,.214,0xfff8e6)
        tube(tx,.86,tz,.142,.102,.142,0xfff8e6)
        tube(tx,.909,tz,.146,.011,.146,trim)
        const cx=X+.84*cos(a),cz=z+.84*sin(a)
        tube(cx,.46,cz,.456,.07,.456,wood)
        tube(cx,.51,cz,.414,.048,.414,v.cloth)
        // The rear legs extend into a gilt-edged back rail.
        for(const s of [-1,1])for(const axis of [-1,1]){
          const lx=cx+axis*.131*cos(a)+s*.126*sin(a)
          const lz=cz+axis*.131*sin(a)-s*.126*cos(a)
          const h=axis<0?.45:1.01
          tube(lx,h*.5,lz,.038,h,.038,wood)
        }
        const bx=cx+.132*cos(a),bz=cz+.132*sin(a)
        box(bx,.88,bz,.064,.21,.34,wood,-a)
        box(bx,.987,bz,.065,.025,.345,trim,-a)
      }
    }
  }
  // Marquee lettering is hand drawn in neon on velvet, independent of fonts.
  const marquee=paint(1024,256,c=>{
    c.lineJoin=c.lineCap='round'
    c.fillStyle='#280e29';c.fillRect(0,0,1024,256)
    const neon=(path,color)=>{
      const stroke=new Path2D(path)
      c.shadowBlur=22;c.shadowColor=color;c.strokeStyle=color;c.lineWidth=16;c.stroke(stroke)
      c.shadowBlur=13;c.strokeStyle='#fff3c9';c.lineWidth=5;c.stroke(stroke)
      c.shadowBlur=0
    }
    for(const n of [10,23]){
      c.lineWidth=n===10?8:3;c.strokeStyle=n===10?'#dd974f':'#ffc776'
      c.beginPath();c.roundRect(n,n,1024-2*n,256-2*n,35);c.stroke()
    }
    // "Bal"
    neon('M112 202Q138 186 171 78 M129 130C74 85 239 4 240 86C242 115 190 130 170 130C325 101 193 250 129 186 M308 144C267 97 221 226 277 187L308 144Q263 235 354 160C448 33 379 20 347 154Q322 231 399 162','#ff3376')
    // "Musette"
    c.translate(411,0)
    neon('M10 183C62 172 97 73 111 78L88 191C125 171 145 71 163 75C154 98 99 263 200 140M204 132Q147 259 251 130Q199 254 310 126C310 166 321 218 266 188Q303 197 353 164C420 98 332 131 347 183Q363 232 427 86L398 182Q400 227 476 81L446 181Q453 207 503 159C566 96 483 133 489 182Q501 226 563 147 M392 116L515 108','#ff7654')
    c.translate(-411,0)
    for(const x of [70,967]){
      c.fillStyle='#ffda87'
      c.beginPath();c.moveTo(x,96);c.lineTo(x+7,122);c.lineTo(x+23,128)
      c.lineTo(x+7,134);c.lineTo(x,160);c.lineTo(x-7,134);c.lineTo(x-24,128)
      c.lineTo(x-7,122);c.fill()
    }
  })
  const sign=panel(texture(marquee),0,1.76,-7.12,3.54,.885)
  sign.material.color.setScalar(1.47)
  box(0,1.8,-7.41,3.77,1.35,.49,wood)
  for(const y of [1.32,2.31])box(0,y,-7.12,3.77,.035,.038,trim)
  for(const side of [-1,1]){
    // Vintage loudspeaker stacks and a pair of fluted pipe banks.
    for(let i=0;i<8;i++){
      const x=side*(1.46+i*.19),h=1.94+.28*cos(i*.8)+.11*i
      tube(x,.37+h*.5,-8.51,.157,h,.157,trim)
      for(const y of [.51,h+.31])tube(x,y,-8.51,.18,.04,.18,0xf6d398)
    }
    const x=side*3.12
    box(x,1.32,-7.92,1.28,1.93,.77,0x23182b)
    box(x,1.32,-7.508,1.18,1.78,.062,0x100b1b)
    const front=new T.Vector3(0,0,1)
    for(const [y,size] of [[.98,.97],[1.84,.49]]){
      for(const [z,s,c] of [[-7.455,1,trim],[-7.43,.93,0x231829],[-7.384,.84,0x443146],[-7.34,.73,0x160f20],[-7.326,.31,trim]]){
        tube(x,y,z,s*size,.062,s*size,c,front)
      }
    }
  }

  // Strings of real bulbs are draped across three depths, leaving the centre
  // open so the mirror ball remains visible above the dance troupe.
  for(const side of [-1,1])for(let n=0;n<3;n++){
    let last
    for(let i=0;i<=26;i++){
      const f=i/26,drop=4*f*(1-f)
      const x=side*(.04+f*(n===2?6.24:9))
      const z=[-8.72,-6.43,-2.8][n]+f*[0,1.34,2.88][n]
      const y=[4.5,4.27,3.83][n]-[1.66,1.44,1.22][n]*drop-.41*f
      const p=new T.Vector3(x,y,z)
      if(last)rod(last,p,.014,0x35243a)
      last=p
      const size=i%4?.082:.118
      tube(x,y-.05,z,.032,.105,.032,0x432133)
      bulb(x,y-.14,z,size,i%3?0xffd079:gel[n],i%4?2:3.1)
      if(n===0&&i%6===0){
        tube(x,y-.28,z,.012,.51,.012,trim)
        piece('shade',x,y-.615,z,.32,.28,.32,0xffbe53,0,1.3)
      }
    }
  }

  // Soft-edged light shafts. A single tapered quad per beam faces the lens,
  // with an inexpensive falloff across the cone instead of ray marching.
  for(const side of [-1,1])for(let n=0;n<3;n++){
    const x=side*[4.33,2.76,5.24][n],y=[3.78,3.58,2.32][n],z=[-7.45,-8.57,-6.3][n]
    const tint=gel[(n+(side===1?2:0))%3]
    const top=new T.Vector3(x,y,z)
    const beam=mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
      uniforms:{tint:{value:new T.Color(tint)},energy,kick},
      transparent:true,blending:T.AdditiveBlending,depthWrite:false,
      vertexShader:`
        varying vec2 tex;
        void main(){
          tex=uv;
          vec3 q=position;
          q.x*=1.-.91*uv.y;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
        }`,
      fragmentShader:`
        varying vec2 tex;
        uniform vec3 tint;
        uniform float energy,kick;
        void main(){
          float t=tex.y,d=abs(tex.x-.5)*2.;
          float v=(1.-smoothstep(.0,1.,d))*(.87+.13*cos(37.*d));
          float edge=pow(t,3.)+.09;
          gl_FragColor=vec4(tint,v*edge*(.55+.18*kick+.24*energy));
          #include <colorspace_fragment>
        }`
    }))
    beam.renderOrder=2
    beams.push({beam,top,side,n})
    tube(x,(y+6.23)*.5,z,.031,5.23-y,.031,0x2d1f24)
    tube(x,y+.24,z,.34,.5,.34,0x151323)
    tube(x,y+.03,z,.368,.065,.368,trim)
    tube(x,y+.4,z,.351,.022,.351,trim)
    bulb(x,y,z,.218,tint,3.6,8.2)
  }
  for(const {geo,mat,items} of batches.values()){
    const batch=keep(new T.InstancedMesh(geo,mat,items.length))
    items.forEach(([matrix,col],i)=>{
      batch.setMatrixAt(i,matrix);batch.setColorAt(i,col)
    })
    room.add(batch)
  }
  batches.clear()

  // Mirror tiles have individual beveled rims and reflect an analytic bank
  // of white, amber and gelled lights. Only one sphere and one draw call.
  const brass=new T.MeshStandardMaterial({color:trim})
  mesh(new T.CylinderGeometry(.017,.017,2,8),brass,0,4.96,-6.26)
  mesh(new T.CylinderGeometry(.092,.12,.19,16),brass,0,4.01,-6.26)
  mesh(new T.SphereGeometry(.575,52,32),new T.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 p;
      void main(){
        p=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float beat,energy,kick;
      uniform vec3 gel[3];
      varying vec3 p;
      void main(){
        vec3 n=normalize(p);
        vec2 st=vec2(atan(n.x,n.z)+beat*.31,asin(n.y))*8.6;
        vec2 id=floor(st),q=fract(st)-.5;
        float seed=fract(sin(dot(mod(id,54.),vec2(29.,73.)))*473.3);
        vec2 cell=(id+.5)/8.6-vec2(beat*.31,0.);
        float d=max(abs(q.x),abs(q.y));
        vec3 tile=vec3(sin(cell.x)*cos(cell.y),sin(cell.y),cos(cell.x)*cos(cell.y));
        vec3 r=reflect(normalize(vec3(0.,.21,-1.)),tile);
        float glint=pow(.5+.5*cos(r.y*14.+r.x*5.+seed*2.),9.);
        vec3 c=mix(gel[0],gel[2],.5+.5*r.x)*(.07+seed*seed*.48);
        c+=mix(vec3(1.,.51,.22),vec3(.55,.9,1.),.5+.5*r.x)*glint*1.4;
        c+=vec3(.58,.8,1.)*pow(max(0.,dot(r,vec3(-.72,.47,.51))),21.)*4.;
        c+=vec3(1.,.87,.46)*pow(max(0.,dot(r,vec3(.8,-.4,.45))),27.)*4.;
        c+=vec3(.79,.88,1.)*pow(1.-max(0.,n.z),3.);
        c+=.35*smoothstep(.35,.47,d)*max(0.,q.y-q.x);
        c*=1.-.78*smoothstep(.432,.488,d);
        gl_FragColor=vec4(c*(.9+.3*energy+.13*kick),1.);
        #include <colorspace_fragment>
      }`
  }),0,3.45,-6.26)
  glows.push([-.29,3.63,-5.7,1.56,0xcaeeff],[.27,3.21,-5.68,1.33,0xffda73])

  const star=new T.InstancedBufferGeometry()
  const quad=keep(new T.PlaneGeometry(1,1))
  star.setIndex(quad.index)
  star.setAttribute('position',quad.getAttribute('position'))
  star.setAttribute('uv',quad.getAttribute('uv'))
  const sequence=[],tints=[]
  for(const [x,y,z,diameter,c] of glows){
    sequence.push(x,y,z,diameter);tints.push(...new T.Color(c).toArray(),rand())
  }
  star.instanceCount=glows.length
  star.setAttribute('at',new T.InstancedBufferAttribute(new Float32Array(sequence),4))
  star.setAttribute('shade',new T.InstancedBufferAttribute(new Float32Array(tints),4))
  const halos=mesh(star,new T.ShaderMaterial({
    uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      attribute vec4 at,shade;
      varying vec2 xy;
      varying vec4 rgb;
      uniform float beat,kick;
      void main(){
        vec4 pt=modelViewMatrix*vec4(at.xyz,1.);
        pt.xy+=position.xy*at.w;
        xy=uv-.5;
        rgb=vec4(shade.rgb,.76+.14*sin(beat*2.+shade.w*35.)+.10*kick);
        gl_Position=projectionMatrix*pt;
      }`,
    fragmentShader:`
      varying vec2 xy;
      varying vec4 rgb;
      void main(){
        float r=length(xy)*2.;
        float flare=pow(max(0.,1.-r),3.)*.52;
        flare+=.64*max(0.,1.-r*5.);
        float ray=abs(xy.x*xy.y);
        flare+=.23*exp(-ray*930.)*(1.-smoothstep(.1,.45,r));
        gl_FragColor=vec4(rgb.rgb,flare*rgb.a);
        #include <colorspace_fragment>
      }`
  }))
  halos.frustumCulled=false;halos.renderOrder=3
  // Custom inlays in the physically lit floor. Keeping Three's standard light
  // pass allows the moving feet and bodies to cast real shadows on the tiles.
  const floor=new T.MeshStandardMaterial({roughness:.42,metalness:.16})
  floor.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms)
    shader.vertexShader='varying vec3 hallPosition;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nhallPosition=position;')
    shader.fragmentShader=`
      varying vec3 hallPosition;
      uniform float beat,energy,kick;
      uniform vec3 gel[3];
      float fleck(vec2 p){
        vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=hallPosition.xz;
      vec2 grid=p/.72+.5,cell=floor(grid),uv=fract(grid)-.5;
      float pad=max(abs(uv.x),abs(uv.y));
      float seed=fleck(cell),phase=sin(dot(cell,vec2(.6,.73))+.71*beat);
      float band=cos(length(cell)*1.61-beat*1.571);
      float d=length(p);
      vec3 hue=mix(gel[0],gel[1],smoothstep(-.8,.85,phase));
      hue=mix(hue,gel[2],.54+.46*sin(cell.x*.72-cell.y*.9+beat*.4));
      float shine=(.31+.64*seed)*(.35+.25*band+.26*kick+.32*energy);
      float seam=1.-smoothstep(.48,.498,pad);
      vec3 base=vec3(.024,.012,.029);
      vec3 pane=base+hue*(shine+.095);
      pane+=vec3(.041,.032,.049)*(1.-pad);
      pane+=vec3(.14,.08,.063)*smoothstep(.427,.48,pad);
      pane*=mix(.12,1.,seam);
      float line=abs(d-.851);
      float accent=1.-smoothstep(.022,.032,line);
      accent+=1.-smoothstep(.004,.012,abs(d-.933));
      accent+=(1.-smoothstep(.03,.055,abs(d-1.024)))*step(.78,cos(atan(p.y,p.x)*32.));
      vec3 ivory=vec3(1.,.61,.18);
      pane=mix(pane,ivory,accent);
      // Mirror glints stretch into streaks at grazing incidence.
      vec2 reflected=p-vec2(cameraPosition.x,cameraPosition.z);
      float a=reflected.x/max(.12,-reflected.y);
      float rough=(fleck(floor(p*vec2(12.,165.)))-.5)*.021;
      float glow=pow(max(0.,cos((a+rough)*24.)),12.);
      vec3 sparkle=mix(gel[1],gel[2],.5+.5*phase)*glow*.21;
      sparkle+=vec3(1.,.76,.51)*exp(-abs(a+rough)*24.)*.21;
      float centre=1.-smoothstep(4.4,8.4,max(abs(p.x),abs(p.y+.9)));
      diffuseColor.rgb=(pane+sparkle)*centre+base*.24;
    `).replace('#include <emissivemap_fragment>',`
      float ring=max(0.,1.-abs(fract(.25*beat-.24*d)-.5)*21.);
      totalEmissiveRadiance+=(pane*.26+ivory*accent*.31+sparkle*.52+ring*energy*.43*hue)*centre;
    `).replace('#include <transmission_fragment>',`
      // Roll off the mirror hotspot from the rear light to keep the feet
      // and the beat markings legible in both HDR and direct rendering.
      totalSpecular=totalSpecular/(1.+totalSpecular*4.);
    `)
  }
  mesh(new T.PlaneGeometry(19,22).rotateX(-PI/2),floor).receiveShadow=true

  // Slowly drifting squares of gold paper catch the lights on a good run.
  const glitter=new T.BufferGeometry(),dust=[]
  for(let i=0;i<196;i++)dust.push((rand()-.5)*12,rand()*5.6,-7.2+rand()*7.8)
  glitter.setAttribute('position',new T.Float32BufferAttribute(dust,3))
  const confetti=new T.Points(keep(glitter),keep(new T.ShaderMaterial({
    uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      uniform float beat,energy;
      varying vec4 tint;
      void main(){
        float phase=position.x*11.+position.y*12.;
        vec3 p=position;
        p.x+=.34*sin(phase+beat*.58);
        p.y=mod(p.y-beat*(.24+.12*cos(phase)),5.6);
        vec4 pt=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*pt;
        gl_PointSize=(12.+14.*energy)/max(1.,-pt.z);
        tint=vec4(mix(vec3(1.,.6,.18),vec3(.7,.82,1.),.5+.5*cos(phase*7.)),
          (.39+.52*energy)*(.56+.44*sin(phase+beat*2.7)));
      }`,
    fragmentShader:`
      varying vec4 tint;
      void main(){
        gl_FragColor=tint;
        #include <colorspace_fragment>
      }`
  })))
  room.add(confetti)

  function update(beat=0,power=0){
    const moving=settings?.motion!==false
    time.value=moving?beat:0
    energy.value=moving?power:0
    kick.value=moving?Math.pow(.5+.5*cos(beat*turn),3):0
    rim.intensity=2.16+.42*kick.value+.78*energy.value
    confetti.visible=moving
    for(const {beam,top,side,n} of beams){
      const theta=.67*time.value+2*n
      const x=side*([.7,-1.92,1.9][n]+1.68*sin(theta))
      const y=n===2?3.5:0
      beam.position.set((x+top.x)*.5,(y+top.y)*.5,top.z)
      beam.rotation.z=Math.atan2(x-top.x,top.y-y)
      beam.scale.set(n===2?1.67:2.34,Math.hypot(x-top.x,y-top.y),1)
    }
  }
  update(0,0)
  return {update,dispose(){
    room.removeFromParent()
    for(const resource of assets)resource.dispose()
    assets.clear()
  }}
}
