import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const {PI,sin,cos,min,max,pow}=Math,turn=PI*2
const gold=0xf9bd4c,brass=0xb06a27,cream=0xffecd4,red=0xc40927,wine=0x790d23,pine=0x094232,
  teal=0x063436,wood=0x622814,dark=0x2d1211,ivory=0xffedc4
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const ramp=(t,a,b)=>T.MathUtils.clamp((t-a)/(b-a),0,1)
function paint(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
function star(c,x,y,r,n=5){
  c.beginPath()
  for(let i=0;i<2*n;i++){
    const a=PI*i/n,d=i%2?r*.42:r
    c.lineTo(x+sin(a)*d,y-cos(a)*d)
  }
  c.closePath();c.fill()
}
function mountains(rand){
  return paint(1024,1024,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#00123c');sky.addColorStop(.59,'#4083cf');sky.addColorStop(1,'#e1f8ff')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    c.fillStyle='#fefffd'
    for(let i=0;i<214;i++)star(c,rand()*w,rand()*510,rand()*3,4)
    c.shadowBlur=80;c.shadowColor='#ddedff'
    c.beginPath();c.arc(806,219,83,0,turn);c.fill();c.shadowBlur=0
    for(let row=0;row<3;row++){
      for(let j=0;j<7;j++){
        const x=184*j+rand()*70-92,y=492-196*rand()+138*row
        c.fillStyle=['#7bafe9','#476fb7','#183c74'][row]
        c.beginPath();c.moveTo(x-350,y+378);c.lineTo(x,y);c.lineTo(x+365,y+378);c.fill()
        c.fillStyle=['#ecffff','#b3dcff','#7aaafb'][row]
        c.beginPath();c.moveTo(x-126,y+138);c.lineTo(x,y);c.lineTo(x+120,y+125)
        for(let i=1;i<13;i++)c.lineTo(x+120-20*i,y+85+rand()*33)
        c.fill()
      }
    }
    for(let i=0;i<66;i++){
      const x=rand()*w,y=565+rand()*205
      for(let k=0;k<6;k++){
        const v=17*k+y,r=9+k*9
        c.fillStyle='#0b284a';c.beginPath();c.moveTo(x,v);c.lineTo(x-r,v+66);c.lineTo(x+r,v+66);c.fill()
        c.fillStyle='#a5d9ff';c.beginPath();c.moveTo(x,v);c.lineTo(x-r,v+66);c.lineTo(x+6,v+34);c.fill()
      }
    }
    c.fillStyle='#a7cded';c.fillRect(0,840,w,h-840)
    for(let i=0;i<7;i++){
      const x=i*157-20,y=720+rand()*107
      c.fillStyle='#473449';c.fillRect(x-80,y,160,91)
      c.beginPath();c.moveTo(x-80,y);c.lineTo(x,y-69);c.lineTo(x+80,y);c.fill()
      c.strokeStyle='#e2ffff';c.lineJoin='round';c.lineWidth=17
      c.beginPath();c.moveTo(x-89,y+2);c.lineTo(x,y-71);c.lineTo(x+89,y+2);c.stroke()
      c.shadowColor='#ffad41';c.shadowBlur=14
      for(let j=-1;j<=1;j++){c.fillStyle='#ffdc7f';c.fillRect(x-12+j*49,y+12,24,36)}
      c.shadowBlur=0
    }
    const frost=c.createRadialGradient(512,489,315,512,489,645)
    frost.addColorStop(0,'#d7f3ff00');frost.addColorStop(.75,'#d7f3ff60');frost.addColorStop(1,'#d7f3ffee')
    c.fillStyle=frost;c.fillRect(0,0,1024,1024)
    c.fillStyle='#efffff77'
    for(let i=0;i<1500;i++)c.fillRect(rand()*w,rand()*h,rand()*2.2,rand()*2.7)
  })
}
function timber(rand){
  return paint(1024,512,(c,w,h)=>{
    const stain=c.createLinearGradient(0,0,0,512)
    stain.addColorStop(0,'#78311a');stain.addColorStop(.38,'#aa582c');stain.addColorStop(.72,'#b56031');stain.addColorStop(1,'#73361c')
    c.fillStyle=stain;c.fillRect(0,0,w,h)
    for(let i=0;i<1200;i++){
      const x=rand()*w,y=rand()*h
      c.strokeStyle=i%2?'#ffbf7624':'#46120040';c.lineWidth=rand()*1.7
      c.beginPath();c.moveTo(x-300,y);c.bezierCurveTo(x,y+20*rand(),x+110,y-20*rand(),x+500,y+2);c.stroke()
    }
    for(let i=1;i<6;i++){
      c.fillStyle='#48160a';c.fillRect(0,i*h/6,w,2)
      c.fillStyle='#ffdea069';c.fillRect(0,i*h/6+2,w,1.3)
    }
  })
}
function damask(){
  return paint(512,512,c=>{
    c.fillStyle='#09383b';c.fillRect(0,0,512,512)
    c.strokeStyle='#205055';c.fillStyle='#3c6460';c.lineWidth=2
    for(let x=0;x<=512;x+=64)for(let y=(x%128?64:0);y<=512;y+=128){
      c.save();c.translate(x,y)
      for(let k=0;k<4;k++){
        c.rotate(PI/2);c.beginPath();c.moveTo(0,-54);c.quadraticCurveTo(0,-4,54,0);c.stroke()
        c.beginPath();c.ellipse(0,-22,5,11,0,0,turn);c.fill()
      }
      star(c,0,0,10,4);c.restore()
    }
  })
}
function runner(){
  return paint(512,1024,c=>{
    c.fillStyle='#991022';c.fillRect(0,0,512,1024)
    for(let n=0;n<2;n++){
      for(let x=0;x<=1024;x+=118){
        c.fillStyle='#25001760';c.fillRect(x,0,36,1024)
        c.fillStyle='#0f452daa';c.fillRect(x+6,0,21,1024)
        c.fillStyle='#f6aa5488';c.fillRect(x+72,0,4,1024)
      }
      c.transform(0,1,1,0,0,0)
    }
    c.fillStyle='#ffc15f'
    for(const x of [8,17,50,454,489,498])c.fillRect(x,0,4,1024)
    for(let x of [35,476])for(let i=0;i<32;i++)star(c,x,32*i+16,12,4)
    for(let y=0;y<1024;y+=2){
      c.fillStyle='#39000233';c.fillRect(0,y,512,1)
    }
  })
}
function municipalSeal(){
  return paint(1024,248,(c,w,h)=>{
    c.fillStyle='#ffedbe';c.fillRect(0,0,w,h)
    c.strokeStyle='#a86123';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20)
    c.lineWidth=2;c.strokeRect(21,21,w-42,h-42)
    c.fillStyle='#95132c';c.textAlign='center';c.font='900 110px Georgia, Georgia, serif'
    c.fillText('COLIS DE NOËL',512,133,824)
    c.fillStyle='#16443c';c.font='bold 43px Arial, sans-serif';c.fillText('O F F E R T   P A R   L A   M A I R I E',512,203,747)
    c.fillStyle='#b77823';star(c,67,119,30);star(c,957,119,30)
  })
}

// Six pleated silk loops, woven gold selvage and a pair of swallowtail ribbons.
// The pleats are in the silhouette, including on the underside as the lid flies.
function parcelBow(){
  const p=[],indices=[],colors=[],col=new T.Color()
  const widths=[-1,-.988,-.96,-.9,-.85,-.83,-.76,-.616,-.47,-.35,-.18,0,.18,.35,.47,.616,.76,.83,.85,.9,.96,.988,1]
  function strand(k,tail){
    const first=p.length/3,steps=tail?36:72
    const a=tail?(k===0?-.852:.813):turn*k/6+.061
    const sx=sin(a),sz=cos(a)
    for(let i=0;i<=steps;i++){
      const u=i/steps,t=u*turn
      for(const [j,v] of widths.entries()){
        const margin=Math.abs(v)
        const piping=margin>.83&&margin<.986
        let r,y,w
        if(tail){
          r=.038+u*(.29+margin*.041)
          y=.077+.014*sin(11*u+v)+.007*cos(v*5)
          w=.048*v+.027*sin(u*7+k)
        }else{
          r=.027+(.102+.014*(k%2))*(1-cos(t))+.019*sin(t)
          const profile=.074+.056*(1-cos(t))+.057*sin(t)+.008*(k%2)
          const crease=-.008*cos(v*3*PI)*pow(Math.abs(cos(t*.5)),4)+.003*cos(PI*v)
          y=profile+crease+v*(.018*sin(t*1.5+.55*k))+.004*cos(v*PI)
          w=v*(.016+.023*(1-cos(t)))+.017*sin(t+k*.51)
        }
        p.push(sx*r+sz*w,y,sz*r-sx*w)
        col.set(piping?0xffbe40:margin>.95?0x9b0722:k%2?0xd90021:0xf60827)
        col.multiplyScalar(.95+.092*sin(15*v+2*t))
        colors.push(col.r,col.g,col.b)
        if(i&&j){
          const n=first+i*widths.length+j
          indices.push(n-widths.length-1,n-1,n,n-widths.length-1,n,n-widths.length)
        }
      }
    }
  }
  for(let k=0;k<6;k++)strand(k,false)
  for(let k=0;k<2;k++)strand(k,true)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals()
  const cloth=new T.MeshStandardMaterial({roughness:.36,metalness:.27,vertexColors:true,side:T.DoubleSide})
  const bow=new T.Mesh(g,cloth)
  bow.castShadow=bow.receiveShadow=true
  return bow
}
function stampFoil(){
  return paint(512,512,c=>{
    c.fillStyle='#ffcc65';c.fillRect(0,0,512,512)
    for(let i=0;i<512;i++){
      c.fillStyle=i%2?'#ffeaad35':'#763b0a1a';c.fillRect(0,i,512,1)
    }
    for(let j=0;j<=6;j++)for(let k=0;k<=6;k++){
      const x=512*(j+(k%2)/2)/6,y=512*k/6
      c.fillStyle='#fff4c682';star(c,x,y,17,6)
      c.fillStyle='#c7771a99';star(c,x+1,y+1,13,6)
      c.fillStyle='#ffe1a3';star(c,x,y,8,6)
    }
    c.strokeStyle='#a65f0b';c.lineWidth=2;c.strokeRect(4,4,504,504)
    c.lineWidth=4;c.strokeRect(10,10,492,492)
  })
}

export function createReveillon(scene,camera,monique,food){
  let seed=414
  function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
  const group=new T.Group()
  scene.add(group,monique.root)
  const root=(x=0,y=0,z=0,parent=group)=>{
    const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
  }
  const geo={
    box:new T.BoxGeometry(1,1,1),round:new RoundedBoxGeometry(1,1,1,2,.095),
    orb:new T.SphereGeometry(.5,14,9),bud:new T.SphereGeometry(.5,7,5),
    tube:new T.CylinderGeometry(.5,.5,1,20),cone:new T.ConeGeometry(.5,1,10),
    fir:new T.ConeGeometry(.5,1,6).rotateX(PI/2),
    jar:new T.CylinderGeometry(.37,.5,1,28),ring:new T.TorusGeometry(.436,.064,6,24)
  }
  const paintSet={
    standard:new T.MeshStandardMaterial({roughness:.72}),satin:new T.MeshStandardMaterial({roughness:.34,metalness:.18}),
    brass:new T.MeshStandardMaterial({roughness:.25,metalness:.54}),glow:new T.MeshBasicMaterial({toneMapped:false})
  }
  const items=[],matrix=new T.Object3D(),col=new T.Color()
  // Group static furniture and hundreds of little ornaments by shape/material.
  function batch(parent=group){
    const sets={}
    const add=(shape,color,x,y,z,w,h=w,d=w,yaw=0,pitch=0,roll=0,finish='standard')=>{
      const key=shape+' '+finish
      ;(sets[key]??=[]).push({color,x,y,z,w,h,d,yaw,pitch,roll})
    }
    const box=(...a)=>add('box',...a),orb=(...a)=>add('orb',...a),tube=(...a)=>add('tube',...a)
    function finish(shadows=true){
      for(const [key,parts] of Object.entries(sets)){
        const [shape,f]=key.split(' '),m=new T.InstancedMesh(geo[shape],paintSet[f],parts.length)
        m.castShadow=shadows&&f!=='glow'&&shape!=='bud'&&shape!=='fir'
        m.receiveShadow=f!=='glow'
        for(const [i,p] of parts.entries()){
          matrix.position.set(p.x,p.y,p.z);matrix.rotation.set(p.pitch,p.yaw,p.roll,'YXZ')
          matrix.scale.set(p.w,p.h,p.d);matrix.updateMatrix()
          m.setMatrixAt(i,matrix.matrix);col.set(p.color)
          if(f==='glow')col.multiplyScalar(2.4)
          m.setColorAt(i,col)
        }
        parent.add(m);items.push(m)
      }
    }
    return {add,box,orb,tube,finish}
  }
  const plane=new T.PlaneGeometry(1,1),surfaces=new Set(),textures=new Set()
  function card(parent,map,x,y,z,w,h,rx=0,ry=0,unlit=false,alpha=false){
    const props={map,transparent:alpha,depthWrite:!alpha}
    const mat=unlit?new T.MeshBasicMaterial({...props,toneMapped:false}):new T.MeshStandardMaterial({...props,roughness:.68})
    surfaces.add(mat);textures.add(map)
    const panel=new T.Mesh(plane,mat)
    panel.position.set(x,y,z);panel.rotation.set(rx,ry,0,'YXZ');panel.scale.set(w,h,1)
    panel.receiveShadow=!unlit;parent.add(panel)
    return panel
  }
  const radial=paint(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#ffffff');g.addColorStop(.34,'#ffffff9c');g.addColorStop(1,'#ffffff00')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  function pool(x,y,z,w,d,a=.82,parent=group){
    const shade=card(parent,radial,x,y,z,w,d,-PI/2,0,true,true)
    shade.material.color.setHex(0x270405);shade.material.opacity=a;return shade
  }
  const halo=paint(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#fff6d8');g.addColorStop(.115,'#ffe690a7');g.addColorStop(.33,'#ff912b52');g.addColorStop(1,'#ff932000')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  const bulbs=[]
  function lights(points,map,diameter,opacity,parent=group,add=true){
    textures.add(map)
    const m=new T.PointsMaterial({size:diameter,map,transparent:true,opacity,depthWrite:false,
      blending:add?T.AdditiveBlending:T.NormalBlending,toneMapped:false})
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(points,3))
    const cloud=new T.Points(g,m);cloud.frustumCulled=false;parent.add(cloud)
    surfaces.add(m);surfaces.add(g);return cloud
  }
  const b=batch(),{box,orb,tube,add}=b
  function lampbulb(x,y,z,r=.036,c=0xffcd6a){
    add('bud',c,x,y,z,r,r,r,0,0,0,'glow');bulbs.push(x,y,z)
  }

  // Walnut panelling, brass rails and the snow-covered village beyond the window.
  const wallpaper=damask(),oak=timber(rand)
  wallpaper.wrapS=wallpaper.wrapT=T.RepeatWrapping;wallpaper.repeat.set(6,2)
  card(group,oak,0,-.01,0,11,13,-PI/2)
  card(group,wallpaper,-.65,2.1,-3.6,9,4.2)
  card(group,wallpaper,-5.1,2.1,0,10,4.2,0,PI/2)
  card(group,wallpaper,-.7,2.1,4.68,9,4.2,0,PI)
  box(0x49221c,-.5,4.18,0,9,.06,9.5)
  for(let i=-5;i<5;i++)box(wood,i+.3,4.03,.22,.15,.25,8.9)
  for(let i=0;i<27;i++){
    const x=-5+i*.33
    box(i%2?0x603524:0x53271e,x,.53,-3.54,.319,1.06,.08)
    box(0x2b1110,x,.53,-3.49,.253,.89,.032)
    box(wood,x,.53,-3.47,.229,.86,.036)
  }
  for(const [y,h,d,tint] of [[.06,.12,.19,dark],[1.04,.082,.14,wood],[1.106,.054,.19,brass],[1.138,.025,.22,gold],[3.82,.21,.23,wood],[3.69,.035,.28,gold]])box(tint,-.63,y,-3.52,9,h,d)
  const windowX=-.17
  card(group,mountains(rand),windowX,2.28,-3.431,2.72,2.58,0,0,true)
  for(let i=-2;i<=2;i++){
    box(wood,windowX+i*.67,2.28,-3.32,i%2?.052:.096,2.68,.125)
    box(i%2?brass:0xcb7f32,windowX+i*.67,2.28,-3.25,.017,2.7,.029)
  }
  for(const y of [1.01,1.83,2.67,3.54]){
    box(wood,windowX,y,-3.33,2.86,.075,.15)
    box(brass,windowX,y+.021,-3.24,2.84,.018,.052)
  }
  box(dark,windowX,.96,-3.22,3.17,.094,.59)
  box(wood,windowX,1.015,-3.23,3.16,.06,.64)
  for(const s of [-1,1]){
    for(let i=0;i<8;i++){
      const x=windowX+s*(1.17+i*.077)
      tube(i%2?0x8e0a20:0x65091a,x,2.134,-3.099+(i%2)*.063,.17,3.1,.15)
      tube(gold,x,1.23,-3.099+(i%2)*.063,.18,.092,.17)
    }
    for(let k=0;k<3;k++){
      const x=windowX+s*(.64+.193*k)
      const h=.24+.21*rand()
      tube(cream,x,1.05+h*.5,-3.07,.119,h,.119)
      lampbulb(x,1.08+h,-3.07,.063)
    }
  }
  const snow=lights(Array.from({length:220},()=>[windowX+(rand()-.5)*2.62,1+2.55*rand(),-3.41]).flat(),radial,.055,1,group,false)
  const flakes=snow.geometry.attributes.position
  const initial=flakes.array.slice()

  // Fireplace, miniature carved mantel clock and embroidered stockings.
  const hearth=-3.48
  box(0x632820,hearth,2,-3.15,2.4,4,.48)
  for(let i=0;i<16;i++)for(let j=0;j<4;j++){
    const x=hearth-1.11+j*.635+(i%2?.288:0)
    add('round',i%3===0?0x9c4630:j%2?0x8c3628:0xac5534,x,.12+i*.242,-2.91,.612,.219,.145)
  }
  box(0x170b14,hearth,.79,-2.79,1.98,1.48,.46)
  box(0x572a22,hearth,.129,-2.54,2.75,.22,1.37)
  for(const s of [-1,1]){
    const x=hearth+1.079*s
    box(cream,x,.84,-2.55,.29,1.42,.51)
    for(let i=-1;i<=1;i++)box(0xc18952,x+.073*i,.85,-2.283,.028,1.27,.039)
    for(let i=0;i<3;i++)box(i%2?brass:0xbd7941,x,.22+i*.68,-2.48,.36,.078,.61)
    tube(wood,hearth+.14*s,.426,-2.37,.169,1.25,.169,0,0,PI/2+s*.28)
    const k=hearth+s*.72
    add('round',red,k,1.287,-2.066,.24,.52,.11,0,0,.21)
    orb(red,k+.14,1.064,-2.074,.34,.201,.137)
    add('round',cream,k-.06,1.53,-2.054,.29,.145,.16,0,0,.21)
    orb(cream,k+.278,1.078,-2.065,.13,.166,.128)
  }
  box(wood,hearth,1.632,-2.562,2.71,.222,.88)
  box(brass,hearth,1.67,-2.549,2.756,.047,.92)
  box(0xe4b683,hearth,1.784,-2.549,2.85,.092,.962)
  for(let i=-3;i<=3;i++){
    box(0x371516,hearth+i*.206,.42,-2.04,.037,.39,.039)
    orb(brass,hearth+i*.206,.629,-2.04,.067)
  }
  box(0x391811,hearth,.43,-2.046,1.52,.04,.055)
  const fireGroup=root(hearth,.28,-2.315)
  const flameGeo=new T.LatheGeometry([[0,-.52],[.33,-.43],[.49,-.29],[.5,-.168],[.36,.017],[.192,.21],[0,.49]].map(([x,y])=>new T.Vector2(x,y)),9)
  surfaces.add(flameGeo)
  const fireParts=[]
  for(let i=0;i<15;i++){
    const flame=new T.Mesh(flameGeo,paintSet.glow.clone())
    flame.material.color.setHex(i%3?0xff6504:0xffe26e).multiplyScalar(2.4)
    flame.position.set(rand()*1.34-.67,.22,(rand()-.5)*.4)
    flame.scale.set(.12+rand()*.125,.28,.18);surfaces.add(flame.material)
    fireGroup.add(flame);fireParts.push(flame)
  }
  const clock=paint(384,384,c=>{
    c.fillStyle='#ffecb4';c.beginPath();c.arc(192,192,190,0,turn);c.fill()
    c.save();c.translate(192,192);c.fillStyle='#401629';c.font='bold 34px serif';c.textAlign='center'
    for(let i=1;i<=12;i++){
      const a=i/12*turn
      c.fillText(i,sin(a)*144,-cos(a)*144+11)
    }
    for(const a of [-.61,-1.43]){
      c.save();c.rotate(a);c.fillRect(-6,-109,12,134);c.restore()
    }
    c.restore()
  })
  add('round',dark,hearth,2,-2.59,.84,.35,.36)
  add('round',brass,hearth,1.89,-2.59,1,.092,.44)
  tube(wood,hearth,2.19,-2.547,.777,.31,.777,0,PI/2)
  add('ring',gold,hearth,2.19,-2.365,.663,.663,.563,0,0,0,'brass')
  card(group,clock,hearth,2.19,-2.348,.622,.622,0,0,false,true)
  for(let j=0;j<8;j++){
    const a=turn*j/8
    add('round',j%3?0x154233:0x245732,hearth+cos(a)*.545,3.126+sin(a)*.53,-2.696,.441,.246,.31,0,0,a+PI/2)
    orb(red,hearth+cos(a)*.498,3.126+sin(a)*.48,-2.544,.104)
  }
  // Strings of real bulbs and different glass baubles.
  function festoon(x,y,z,w,drop,count){
    for(let i=0;i<=count;i++){
      const xx=x+w*i/count,yy=y-drop*sin(PI*i/count)
      add('bud',i%2?pine:0x106040,xx,yy,z,.18,.13,.164,0,0,sin(i)*.56)
      if(i%2===0)lampbulb(xx,yy,z+.09)
      if(i%6===1)orb(red,xx,yy-.081,z+.06,.106,.125,.11,0,0,0,'satin')
    }
  }
  festoon(hearth-1.33,1.819,-2.08,2.66,.139,39)
  for(let i=0;i<3;i++)festoon(-2.01+i*1.27,3.61,-3,1.27,.201,20)
  const tx=1.29,tz=-2.103
  pool(tx,.004,tz,3.2,2.7)
  tube(wood,tx,.34,tz,.26,.68,.26)
  add('jar',brass,tx,.208,tz,.76,.42,.76)
  for(let tier=0;tier<13;tier++){
    const y=.514+tier*.147,r=1.01-tier*.069
    add('cone',tier%2?0x07503f:0x0b4130,tx,y+.228,tz,2*r,.633,2*r)
    const count=Math.floor(47*r+5)
    for(let i=0;i<count;i++){
      const a=turn*i/count+tier*.842+.074*rand(),l=r*(.86+.25*rand())
      const x=tx+sin(a)*l,z=tz+cos(a)*l
      const shade=[0x00614b,0x087354,0x0a5134,0x104834,0x138162][i%5]
      add('fir',shade,(x+tx)*.5,y+.046+rand()*.105,(z+tz)*.5,.19,.228,l*1.19,a,.46+rand()*.33)
      for(let f=-1;f<=1;f++){
        add('fir',shade,.75*x+.25*tx,y-.036,.75*z+.25*tz,.12,.121,l*.595,a+.295*f,.55-.46*rand())
      }
    }
  }
  for(let i=0;i<243;i++){
    const a=.167*i,y=.51+i*.00815,r=1.153-.398*y,x=tx+r*sin(a),z=tz+r*cos(a)
    orb(gold,x,y,z,.04,.04,.04,0,0,0,'brass')
    if(i%2)lampbulb(x,y,z,.039,i%6===1?0xff4623:0xffc054)
    if(i%5===0){
      const size=.092+rand()*.092
      const tint=[0xa60732,0xfb2033,0xffd456,0x49bad2,0xf7881c][(i/5)%5]
      orb(tint,x,y+.095,z,size,size,size,0,0,0,'brass')
      tube(gold,x,y+.094+size*.5,z,.042,.053,.042)
    }
  }
  // Bevelled star topper, faceted to catch both the warm and cool lights.
  const shape=new T.Shape()
  for(let k=0;k<10;k++){
    const d=k%2?.104:.237
    shape[k?'lineTo':'moveTo'](d*sin(k*PI/5),d*cos(k*PI/5))
  }
  shape.closePath()
  const starGeo=new T.ExtrudeGeometry(shape,{depth:.052,bevelSegments:1,bevelSize:.02,bevelThickness:.038})
  const starMat=new T.MeshStandardMaterial({color:gold,metalness:.31,roughness:.22,emissive:0xff8a0d,emissiveIntensity:1.55})
  const treeStar=new T.Mesh(starGeo,starMat)
  treeStar.position.set(tx,2.707,tz);group.add(treeStar);surfaces.add(starGeo);surfaces.add(starMat)
  for(let j=0;j<12;j++){
    const a=j*2.35,r=.7+.56*rand(),w=.24+rand()*.29,h=.13+.33*rand()
    const x=tx+r*sin(a),z=tz+r*cos(a)
    add('round',[red,pine,cream,0x006e85][j%4],x,h*.5,z,w,h,.77*w,a)
    box(j%4===2?red:gold,x,h*.5,z,w+.01,h+.012,.06,a)
    box(j%4===2?red:gold,x,h*.5,z,.063,h+.016,.78*w,a)
    for(let s of [-1,1])add('ring',gold,x+s*.044,h+.049,z,.136,.083,.194,0,0,.46*s,'satin')
    pool(x,.003,z,w*1.8,w*1.64,.72)
  }
  // Upholstered chair and silk lampshade.
  const chair=-1.85
  for(const s of [-1,1]){
    for(const i of [-1,1])tube(dark,chair+s*.442,.143,-1.22+i*.325,.099,.31,.099)
    add('round',0x183f38,chair+s*.478,.46,-1.22,.241,.518,.89)
    tube(0x10604c,chair+s*.479,.742,-1.17,.231,.893,.231,0,PI/2)
    orb(brass,chair+s*.478,.744,-.721,.053)
  }
  add('round',0x1b5b4b,chair,.451,-1.22,.926,.286,.944)
  add('round',0x113a31,chair,.824,-1.666,1.05,1.33,.364,0,-.076)
  for(let i=0;i<5;i++)add('round',i%2?0x18584a:0x195345,chair+(i-2)*.184,1.02,-1.515,.212,.898,.266,0,-.076)
  add('round',wine,chair,.81,-1.214,.56,.52,.22,.33,-.345,.144)
  pool(chair,.007,-1.22,1.98,1.52)
  const lampX=-1.397
  tube(brass,lampX,1.015,-2.31,.063,2.04,.063)
  tube(wood,lampX,.072,-2.31,.502,.145,.502)
  add('jar',0xffb762,lampX,1.95,-2.31,.712,.51,.712,0,0,0,'glow')
  for(let i=0;i<24;i++)tube(0xd28836,lampX+.318*sin(i*turn/24),1.95,-2.31+.318*cos(i*turn/24),.012,.507,.012,i*turn/24,-.17)
  tube(brass,lampX,1.69,-2.31,.728,.032,.728)
  tube(brass,lampX,2.201,-2.31,.551,.032,.551)
  orb(gold,lampX,2.255,-2.31,.092)
  // Door and an exterior threshold for the closing reverse shot.
  const door=root(3.616,0,-.234),doorB=batch(door)
  for(const s of [-1,1]){
    box(teal,3.728,2,.48+2.735*s,.19,4,4)
    box(wood,3.658,.534,.48+2.735*s,.189,1.06,4)
    box(gold,3.636,1.05,.48+2.735*s,.201,.058,4)
    box(wood,3.69,1.34,.48+.781*s,.363,2.69,.176)
    box(brass,3.69,1.34,.48+.769*s,.389,2.694,.07)
  }
  box(teal,3.722,3.276,.48,.225,1.45,1.61)
  box(wood,3.655,2.674,.48,.36,.235,1.89)
  doorB.box(0x6a2f1e,0,1.271,.713,.118,2.557,1.423)
  for(let k=0;k<2;k++)for(let j=0;j<2;j++){
    doorB.box(brass,0,.66+1.23*k,.407+.61*j,.154,1.05,.546)
    doorB.box(0x552113,0,.66+1.23*k,.407+.61*j,.17,.981,.478)
  }
  doorB.orb(gold,-.136,1.099,1.219,.151)
  for(let j=0;j<36;j++){
    const a=j*turn/36
    doorB.add('bud',j%3?pine:0x0f683c,.117,1.533+.328*cos(a),.705+.328*sin(a),.197,.176,.183)
    if(j%3===0)doorB.orb(j%2?red:gold,.216,1.533+.316*cos(a),.705+.316*sin(a),.071)
  }
  for(const d of [-1,1])doorB.add('ring',red,.207,1.874,.705+d*.12,.308,.162,.756,PI/2,0,d*.28,'satin')
  doorB.orb(gold,.215,1.869,.704,.115)
  doorB.finish()
  card(group,mountains(rand),6.72,1.964,.39,6.36,5.13,0,-PI/2,true)
  box(0xc5ddf9,5.42,-.104,.5,3.5,.203,7)
  // Gilt picture frames on the side walls.
  const sceneMap=mountains(rand)
  for(const side of [-1,1]){
    const x=side<0?-5.04:3.58
    const z=side<0?-.44:-1.85
    box(dark,x,2.169,z,.15,1.73,2.08)
    box(gold,x-side*.069,2.169,z,.065,1.64,1.989)
    box(wood,x-side*.119,2.169,z,.075,1.57,1.92)
    box(cream,x-side*.16,2.169,z,.038,1.41,1.79)
    card(group,sceneMap,x-side*.188,2.169,z,1.63,1.28,0,-side*PI/2)
  }
  b.finish()

  const table=root(),woodwork=batch(table)
  const carpet=runner()
  card(group,carpet,-.03,.001,.32,4.16,3.8,-PI/2)
  pool(0,.01,.95,3.66,2.18)
  const shade=pool(0,.018,0,1.15,.84)
  woodwork.add('round',wood,0,.709,.982,2.7,.109,1.328)
  woodwork.box(brass,0,.695,.982,2.719,.022,1.342)
  card(table,oak,0,.764,.982,2.664,1.298,-PI/2)
  card(table,carpet,0,.768,.982,.636,1.298,-PI/2)
  card(table,carpet,0,.578,1.635,.632,.382)
  for(const s of [-1,1])for(const d of [-1,1]){
    const x=s*1.126,z=.982+d*.481
    woodwork.tube(wood,x,.331,z,.123,.662,.123)
    for(const y of [.123,.514]){
      woodwork.orb(wood,x,y,z,.196,.183,.196)
      woodwork.tube(brass,x,y+.051,z,.17,.047,.17)
    }
  }
  // The champagne has been on ice all along. An insert after Monique’s
  // complaint reveals the three bottles and last winter’s cruise brochure.
  const luxe=root(-.83,.769,.953,table),silver=batch(luxe)
  const blueSteel=0x9cadbe
  silver.add('jar',blueSteel,0,.136,0,.398,.265,.398,0,PI,0,'brass')
  silver.tube(gold,0,.265,0,.405,.016,.405,0,0,0,'brass')
  silver.tube(gold,0,.018,0,.31,.022,.31,0,0,0,'brass')
  silver.tube(0x9be0ff,0,.268,0,.387,.01,.387)
  for(const s of [-1,1])silver.add('ring',gold,s*.184,.17,0,.106,.106,.107,0,.085,0,'brass')
  for(let i=0;i<32;i++){
    const a=turn*i/32
    silver.add('round',i%3?0xc0e1fc:0x9ae6fc,.153*sin(a),.28,.153*cos(a),.055,.046,.054,a,.31,i,'satin')
  }
  const reserve=paint(360,256,(c,w,h)=>{
    c.fillStyle='#ffedcd';c.fillRect(0,0,w,h)
    c.strokeStyle='#ac7631';c.lineWidth=7;c.strokeRect(4,4,w-8,h-8)
    c.fillStyle='#b8022c';star(c,180,51,28)
    c.textAlign='center';c.font='bold 54px serif';c.fillText('RÉSERVE',180,136,325)
    c.fillStyle='#083d36';c.font='bold 42px sans-serif';c.fillText('B R U T',180,207)
  })
  for(const s of [-1,0,1]){
    const x=s*.112,z=s?.035:-.073,angle=-s*.217,y=s?.361:.411,c=s===1?0x2a4926:0x052a21
    silver.tube(c,x,y-.03,z,.128,.255,.128,0,0,angle,'satin')
    silver.orb(c,x+s*.027,y+.077,z,.127,.144,.127,0,0,angle,'satin')
    silver.tube(c,x+s*.043,y+.142,z,.052,.157,.052,0,0,angle,'satin')
    silver.tube(gold,x+s*.056,y+.208,z,.063,.137,.063,0,0,angle,'brass')
    silver.tube(red,x+s*.052,y+.18,z,.067,.039,.067,0,0,angle,'satin')
    silver.tube(gold,x+s*.069,y+.29,z,.077,.049,.077,0,0,angle,'brass')
    silver.tube(cream,x+s*.004,y-.012,z,.131,.078,.131,0,0,angle)
    silver.tube(red,x+s*.013,y+.033,z,.132,.013,.132,0,0,angle)
    const label=card(luxe,reserve,x+s*.004,y-.012,z+.066,.091,.069,0,0,true)
    label.rotation.z=angle
  }
  const vintage=paint(768,272,(c,w,h)=>{
    c.fillStyle='#061d27';c.fillRect(0,0,w,h)
    c.strokeStyle='#e7ae54';c.lineWidth=9;c.strokeRect(6,6,w-12,h-12)
    c.fillStyle='#f4bb54';c.textAlign='center';star(c,384,57,38)
    c.font='bold 92px Georgia, serif';c.fillStyle='#ffe8aa';c.fillText('CHAMPAGNE',384,166,706)
    c.font='bold 42px sans-serif';c.fillText('G R A N D   C R U',384,235)
  })
  card(luxe,vintage,0,.148,.194,.318,.113,.155,0,true)
  const trip=paint(650,768,(c,w,h)=>{
    c.fillStyle='#fff3c9';c.fillRect(0,0,w,h)
    const sky=c.createLinearGradient(0,0,0,600)
    sky.addColorStop(0,'#00397a');sky.addColorStop(1,'#13c6eb')
    c.fillStyle=sky;c.fillRect(24,22,w-48,h-44)
    c.fillStyle='#ffd663';c.beginPath();c.arc(460,367,151,0,turn);c.fill()
    c.fillStyle='#006da0';c.fillRect(24,524,w-48,222)
    c.fillStyle='#051e42';c.beginPath();c.moveTo(64,447);c.lineTo(580,428);c.lineTo(481,566);c.lineTo(112,566);c.fill()
    for(let i=0;i<4;i++){
      c.fillStyle='#ffecc7';c.fillRect(85+i*14,416-34*i,414-i*28,35)
      c.fillStyle='#007ca1'
      for(let j=0;j<13-i;j++)c.fillRect(91+i*14+j*31,421-34*i,21,16)
    }
    for(let i=0;i<3;i++){c.fillStyle='#e23911';c.fillRect(143+i*64,255,42,61)}
    c.textAlign='center';c.font='italic bold 73px serif'
    c.fillStyle='#ffe378';c.fillText('Croisière',325,114)
    c.font='bold 107px sans-serif';c.fillStyle='#fff9e6';c.fillText('CARAÏBES',325,222,548)
    c.fillStyle='#ffd24e';c.font='bold 55px sans-serif';c.fillText('SUITE ROYALE',325,680,554)
  })
  card(luxe,trip,-.29,.17,-.036,.27,.325,-.224,.117,true)
  silver.add('round',brass,-.29,.17,-.053,.293,.348,.028,.117,-.224)
  silver.finish()
  pool(-.83,.773,.953,.644,.604)
  // Limoges coffee cup and a little clementine bowl.
  const porcelain=0xfef1de
  woodwork.tube(brass,.936,.781,1.147,.324,.012,.324)
  woodwork.tube(porcelain,.936,.789,1.147,.317,.011,.317)
  woodwork.tube(porcelain,.936,.865,1.147,.186,.153,.186)
  woodwork.tube(gold,.936,.937,1.147,.19,.014,.19)
  woodwork.tube(0x30160e,.936,.945,1.147,.17,.011,.17)
  woodwork.add('ring',porcelain,1.026,.86,1.147,.126,.132,.179)
  woodwork.tube(0xbf0c30,.936,.897,1.147,.192,.032,.192)
  pool(.936,.773,1.147,.48,.46)
  woodwork.orb(brass,.829,.816,.594,.442,.123,.442)
  for(let i=0;i<5;i++){
    const a=turn*i/5,x=.829+.118*sin(a),z=.594+.118*cos(a)
    woodwork.orb(i%2?0xff7c07:0xf24406,x,.91,z,.166,.149,.166)
    woodwork.orb(0x468019,x+.022,.976,z,.092,.03,.063,0,.22,.52)
  }
  pool(.829,.773,.594,.598,.598)
  for(const s of [-1,1])for(let i=0;i<12;i++){
    const x=s*(.38+.065*i),z=1.521+.02*sin(i)
    for(const j of [-1,1])woodwork.add('fir',i%3?pine:0x086445,x,.802,z+j*.056,.071,.047,.206,s*j*.66,-.188)
    if(i%3===0)for(let k=0;k<3;k++)woodwork.orb(red,x+.022*k,.848,z+.018*cos(3*k),.048)
    if(i%3===1)bulbs.push(x,.865,z)
  }
  for(const h of [.172,.304]){
    const x=1.351-h*.72,z=.513+h
    woodwork.tube(gold,x,.792,z,.141,.04,.141)
    woodwork.tube(cream,x,.812+h*.5,z,.112,h,.112)
    woodwork.orb(0xffcd6a,x,.843+h,z,.032,.071,.034,0,0,.1,'glow')
    bulbs.push(x,.843+h,z)
  }
  woodwork.finish()
  const gift=root(0,.779,.797,table),base=batch(gift),lid=root(0,.294,0,gift),cover=batch(lid)
  const velvet=0x03624e
  gift.name='Colis municipal';lid.name='Couvercle enrubanné'
  const ribbon=parcelBow()
  lid.add(ribbon)
  surfaces.add(ribbon.geometry);surfaces.add(ribbon.material)
  card(lid,stampFoil(),0,.042,.001,1.046,.675,-PI/2)
  // Pressed brass label frame, countersunk rivets and fluted corners.
  base.add('round',0x945020,0,.151,.343,.656,.183,.017,0,0,0,'brass')
  base.add('round',0xffd36a,0,.151,.352,.648,.173,.01,0,0,0,'brass')
  for(const s of [-1,1]){
    for(const d of [-1,1]){
      base.orb(brass,s*.309,.151+.062*d,.359,.013,.013,.009)
      base.box(0x512112,s*.309,.151+.062*d,.364,.008,.0014,.001,0,0,-.725)
      base.tube(brass,s*.503,.144,d*.317,.046,.221,.044,0,0,0,'brass')
      for(const y of [.052,.236])base.tube(gold,s*.503,y,d*.317,.05,.01,.05,0,0,0,'brass')
    }
    for(let i=0;i<31;i++){
      const k=i*.016+.006
      cover.box(i%2?gold:brass,s*k,-.011,.362,.006,.029,.006,0,0,.3)
      if(i<19)for(const edge of [1,-1]){
        base.box(0xffcc60,s*.369+edge*.029,.055+.01*i,.347,.0026,.006,.003)
      }
    }
    for(let i=0;i<61;i++)for(const d of [-1,1]){
      cover.box(gold,s*.369+.027*d,.051,-.342+i*.011,.002,.0018,.006)
      if(i<58)cover.box(gold,-.531+i*.0185,.062,(.052+.005*d)*s,.011,.002,.0018)
    }
    for(let i=-9;i<=9;i++){
      base.box(gold,i*.025,.243,.337*s,.009,.009,.003,0,0,PI/4)
      base.box(gold,i*.025,.058,.337*s,.009,.009,.003,0,0,PI/4)
    }
  }
  base.add('round',gold,0,.025,0,1.049,.052,.681,0,0,0,'brass')
  base.box(wine,0,.046,0,1.01,.021,.644)
  for(const s of [-1,1]){
    base.box(velvet,0,.151,s*.311,1.036,.257,.038)
    base.box(velvet,s*.498,.151,0,.04,.257,.621)
    for(const y of [.047,.263]){
      base.box(gold,0,y,s*.331,1.04,.013,.008)
      base.box(gold,s*.521,y,0,.01,.013,.658)
    }
    for(const k of [-1,1]){
      base.box(brass,s*.486,.144,k*.332,.049,.21,.012)
      base.add('round',red,s*.369,.144,k*.338,.089,.222,.011,0,0,0,'satin')
      for(const x of [.331,.407])base.box(gold,s*x,.144,k*.346,.004,.222,.006)
      for(const y of [.076,.141,.206])base.orb(gold,s*.484,y,k*.341,.021,.021,.01)
    }
    for(let i=0;i<11;i++)base.box(gold,s*.523,.16,i*.051-.255,.009,.031,.031,0,PI/4)
    cover.box(red,s*.369,.043,0,.087,.014,.731)
    cover.box(red,s*.369,0,.363,.09,.081,.009)
    for(const x of [.331,.407])cover.box(gold,s*x,.051,0,.0036,.003,.701)
  }
  for(let i=0;i<154;i++)base.box(i%2?0xe7b164:0xffe6a8,rand()*.935-.47,.054+rand()*.062,rand()*.476-.239,.012,.018,.158,turn*rand(),.73-rand(),.456-rand())
  card(gift,municipalSeal(),0,.151,.359,.592,.142,0,0,true)
  pool(0,.771,.8,1.55,1.09,.94,table)
  cover.add('round',gold,0,0,0,1.099,.075,.722,0,0,0,'satin')
  cover.box(brass,0,-.031,0,1.1,.016,.725)
  cover.box(0xffe592,0,.039,0,1.056,.004,.682)
  cover.box(red,0,.052,0,1.104,.018,.143)
  for(const s of [-1,1])cover.box(red,s*.551,0,0,.011,.1,.143)
  cover.add('round',red,0,.128,0,.116,.113,.121,.16,0,.22,'satin')
  cover.orb(gold,0,.184,0,.057,.044,.057,0,0,0,'brass')
  base.finish();cover.finish()
  const goods=Array.from({length:8},(_,id)=>{
    const g=food(id);gift.add(g);return g
  })
  const foie=food(16)
  gift.add(foie)
  // Sparkles from the lid run on scene time, so that pausing never drifts.
  const lightCloud=lights(bulbs,halo,.489,.9)
  const dust=lights(Array.from({length:227},()=>[(rand()-.5)*8,rand()*3.8,rand()*3.78-3.54]).flat(),radial,.038,.26)
  const shimmer=paint(64,64,c=>{c.fillStyle='#ffdc78';star(c,32,32,31,4)})
  const magic=lights(new Array(132*3).fill(0),shimmer,.052,1,gift)
  const sparks=magic.geometry.attributes.position
  const haloGift=lights([0,.25,0],halo,1.4,.8,gift)
  const fire=lights([hearth,.624,-2.253],halo,2.9,.94)
  const glow=new T.PointLight(0xffa32f,0,1.78,1.5)
  glow.position.set(0,.35,.065);gift.add(glow)
  const hearthLight=new T.PointLight(0xff5605,5,4,1.8)
  hearthLight.position.set(hearth,.93,-1.89)
  const key=new T.DirectionalLight(0xffd5ab,2.28)
  key.position.set(2.06,3.319,3.414)
  key.target.position.set(0,.92,0)
  key.castShadow=true
  key.shadow.mapSize.set(1024,1024)
  Object.assign(key.shadow.camera,{left:-3.7,right:3.7,top:2.55,bottom:-2.55,near:.1,far:12})
  key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.00027;key.shadow.normalBias=.007
  const rim=new T.DirectionalLight(0x8bc4ff,2.12)
  rim.position.set(-1.3,1.35,-3.3)
  const bounce=new T.HemisphereLight(0xfde9ce,0xec9375,.72)
  const lampLight=new T.PointLight(0xff9440,3.7,3.9,1.9)
  lampLight.position.set(lampX,1.81,-2.09)
  group.add(key,key.target,rim,bounce,lampLight,hearthLight)

  const marks=[8.6,9.5,10.35,11.2,12.0,12.8,13.6,14.54]
  const heights=[1,.86,1,.51,1,1,1,.52]
  const size=[.437,.194,.237,.242,.192,.242,.187,.255]
  function animateGift(t){
    const lift=ease(t,2.48,3.37)
    const toss=ease(t,2.74,3.81)
    const thump=ramp(t,25,25.46)
    gift.position.y=.779+.016*sin(PI*thump)
    gift.rotation.z=sin(56*t)*.016*(ease(t,2.13,2.58)-ease(t,2.67,2.84))
    lid.position.set(-1.988*toss,.294+.664*lift+.507*sin(toss*PI)-1.667*toss*toss,-.19*lift+.5*toss)
    lid.rotation.set(-.61*lift+.543*toss,4.3*toss,.18*lift+2.831*toss)
    ribbon.scale.set(1,1+.16*sin(17*lift)*sin(lift*PI),1)
    ribbon.rotation.y=.18*sin(PI*lift)
    lid.visible=toss<1
    const wine=goods[0],rise=ease(t,3.37,4.24),settle=ease(t,5.62,6.59)
    const spark=ease(t,2.48,2.97)-ease(t,16.91,17.33)
    magic.visible=haloGift.visible=spark>0
    glow.intensity=spark*(.37+.077*sin(t*7)+.62*(1-ease(t,3.3,4)))
    haloGift.material.opacity=spark*(.29+1.34*(1-ease(t,3.1,4.13)))
    if(magic.visible){
      magic.material.opacity=spark*(.51+.43*(1-ease(t,3,5)))
      for(let i=0;i<sparks.count;i++){
        const s=(t*.77+.191*i)%1,a=i*17+t
        const r=.39+s*(.41+.34*sin(i*.88))
        sparks.setXYZ(i,r*sin(a),.131+s*(.97+.19*cos(i)),.71*r*cos(a))
      }
      sparks.needsUpdate=true
    }
    wine.visible=rise>0
    wine.position.set(.038*rise-.416*settle,.044+.327*rise-.28*settle+.027*sin(t*4)*rise*(1-settle),-.161*settle)
    wine.scale.setScalar(size[0]*(.4+.7*rise-.1*settle))
    wine.rotation.set(-.08*sin(4*t)*(1-settle),-.397+.753*ease(t,4.13,5.77)+turn*(rise-1)+.26*settle,.09*sin(t*4)*(1-settle))
    const open=ease(t,14.296,15.137),drop=ease(t,16.677,17.646)
    const held=open-drop
    foie.visible=open>0
    foie.scale.setScalar(.178+.164*held)
    foie.position.set(-.054*held-.142*drop,.078+.448*open-.291*drop+.017*sin(6*t)*held+.061*sin(thump*PI),
      -.033+.268*held+.17*drop)
    foie.rotation.set(.041*held+.091*drop,-turn*(1-open)-.369+.744*ease(t,15.016,16.733)-.44*drop,.076*sin(7*t)*held)
    for(let i=1;i<=7;i++){
      const g=goods[i],a=marks[i-1],len=marks[i]-a,k=ramp(t,a-.069,a+len)
      const show=ease(k,0,.34),hide=ease(k,.724,1)
      const focus=show-hide
      g.visible=k>0
      const scale=size[i]*(.56+.44*show)+.155*focus
      g.scale.setScalar(scale)
      const hx=[0,-.19,.004,.266,-.288,-.029,.19,.357][i]
      const hz=i<4?-.154:.13
      const y=.099+focus*(.457-heights[i]*scale*.51+.024*sin(k*PI))+.041*sin(thump*PI)
      g.position.set(hx*(1-focus),y,hz*(1-focus)+.158*focus)
      g.rotation.set(-.064*focus,(-.09+.18*sin(i*7))*(1-focus)+.54*sin(k*turn)*focus+.046*focus, .116*sin(k*turn)*focus)
    }
  }

  const look=new T.Vector3(),position=new T.Vector3()
  function frame(t){
    const ar=camera.aspect
    const vertical=1-ease(ar,.59,1.14)
    // Each cut gets its own safe lens for tall screens, with no crop or bars.
    function shot(x,y,z,at,up,depth,fov,tilt=0,extra=12){
      position.set(x,y,z)
      look.set(at,up,depth)
      camera.fov=fov+extra*vertical
      camera.userData.focusDistance=position.distanceTo(look)
      camera.position.copy(position)
      camera.up.set(0,1,0);camera.lookAt(look)
      camera.rotateZ(tilt)
    }
    const p=ease(t,0,1.65),q=ease(t,1.65,3.35),f=ease(t,3.35,5.91),reaction=ease(t,5.91,7.383)
    if(t<1.65){
      const offset=-(1-vertical)*min(ar*.38,.87)*(1-p)
      shot(-.099-.864*p,1.616+.378*p+.271*vertical,3.226-.916*p+.353*vertical,offset,1.329-.094*p-.327*vertical,.207+.37*p,41.1-5*p,-p*.034,12)
    }else if(t<3.35){
      // Two successive moves: skim over the seal, then follow the folded silk.
      const close=ease(t,1.65,2.034),hinge=ease(t,2.034,2.579),wide=ease(t,2.579,3.35)
      const lens=34.9-4.1*close-2.6*hinge+15.2*wide
      const extra=(28+20*(close-hinge))*vertical
      const plateFov=2*T.MathUtils.radToDeg(Math.atan(.529/ar))
      shot(.454-.39*close-.28*hinge+.087*wide,1.159-.164*close+.546*hinge+.7*wide,
        2.162-.348*close-.145*hinge+.416*wide,0,.967-.036*close+.263*hinge-.035*wide,
        1.125-.336*hinge,lens+extra+max(0,plateFov-lens-extra)*(close-hinge),.033-.059*q,0)
    }else if(t<5.91){
      const r=ease(t,3.35,4.19)
      shot(-.571+1.049*f,1.593-.332*r+.126*f,1.972-.254*f,0,1.075+.309*r,.795,36.8-1.32*f,.089*(1-f),12)
    }else if(t<7.383){
      const az=.521-.768*reaction
      shot(sin(az)*1.346,1.49+.249*reaction,.126+cos(az)*1.346,-.031,1.509,.206,36.8-7*reaction,.019+.039*reaction,20)
    }else if(t<8.6){
      const pan=ease(t,7.383,8.6)
      shot(-.71-.349*pan,1.32-.098*pan,2.11-.081*pan,-.922,1.108,.994,42-.337*pan,.052-.098*pan,24)
    }else if(t<14.5){
      const u=ramp(t,8.6,14.5)
      const idx=max(0,marks.findLastIndex(a=>a<=t)),v=(t-marks[idx])/(marks[idx+1]-marks[idx])
      const angle=.205*sin(v*PI*2)*(idx%2?1:-1)+.09*cos(u*PI)
      const out=ease(t,14.043,14.5)
      shot(.985*sin(angle)-.49*out,1.541+.105*sin(PI*u)+.683*out,.91+.985*cos(angle)+.269*out,
        0,1.339-.264*out,.96-.151*out,33.8+3.5*cos(v*turn)+7.97*out,.072*sin(v*turn),17+5*out)
    }else if(t<17.45){
      const sweep=ease(t,14.5,16.715),pan=ease(t,16.5,17.45)
      const inward=ease(t,14.5,15.15)
      const a=-.528+.83*sweep
      shot(sin(a)*.936-.05-.395*pan,1.776-.182*inward+.104*pan+.448*(1-inward),1.046+cos(a)*.936-.319*pan+.302*(1-inward),
        -.05*(1-pan),1.075+.325*inward+.149*pan,1.024-.735*pan,45.12-17.7*inward+6*pan,.043-.102*sweep,23)
    }else if(t<20){
      const k=ease(t,17.45,20)
      shot(.56-.974*k,1.546+.165*k,1.763-.451*k,.017,1.528,.21,34+3.99*k,.07-.052*k,17)
    }else if(t<22.25){
      const k=ease(t,20,22.25)
      shot(-.111+.149*k,1.596-.054*k,1.007+.141*k,0,1.555-.035*k,.233,23+15*k,.027-.081*k,22)
    }else if(t<25){
      const k=ease(t,22.25,25)
      shot(.844-1.383*k,1.243+.338*k,1.981-.21*k,0,1.424+.043*k,.168,37-2.65*k,.083-.153*k,21)
    }else if(t<26.3){
      const slam=pow(1-ramp(t,25,25.65),2),k=ease(t,25,26.3)
      shot(-1.146+k*.43,1.652+.054*slam*sin(t*99),2.19+.078*slam*sin(t*91),0,1.29,.336,34-4*k,.041+.025*slam*cos(t*32),21)
    }else if(t<28.02){
      const k=ease(t,26.3,28.02)
      shot(1.09+1.926*k,1.765-.618*k,2.524+.496*k,monique.root.position.x,1.187,0,41+.1*k,.09*k,10)
    }else{
      const k=ramp(t,28.02,30)
      shot(5.47+.784*k,1.32-.213*sin(k*PI)+.17*k,.75-.39*k,monique.root.position.x,1.163+.29*k,.48,40.5+3*k,.019*sin(k*11),18)
    }
    camera.near=.04
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
  }
  let idle=0
  function update(t,dt,talk=0){
    if(t===0)idle+=dt
    const time=t||idle
    const reach=ease(t,.85,2.37)-ease(t,2.65,3.66)+ease(t,24.84,25.05)-ease(t,25.27,25.75)
    const anger=(.43*ease(t,4.69,5.94)+.56*ease(t,15.56,17.64))*(1-ease(t,26.46,27))
    const depart=max(0,t-26.3)
    const run=ease(depart,0,.42)
    const x=1.548*(depart-.21*run)*run
    const z=.528*ease(x,1.45,3.46)
    monique.root.position.set(x,0,z)
    monique.root.rotation.y=1.574*run-.314*sin(PI*ease(x,1.45,3.46))+.071*sin(t*2.3)*anger
    monique.update(dt,{time,growth:0,speed:run*1.548,roll:0,reach,talk,anger})
    shade.position.set(x,.018,z)
    door.rotation.y=1.96*ease(x,1.96,3.16)
    treeStar.rotation.y=-.3+.377*sin(.73*time)
    lightCloud.material.opacity=.89+.11*sin(time*3)
    dust.position.set(.13*sin(.43*time),.194*cos(.54*time),.07*cos(.81*time))
    for(const [i,p] of fireParts.entries()){
      const a=i*2.4
      p.scale.y=.25+.42*pow(cos(5*time+a),2)+.18*pow(sin(11*time+a),2)
      p.position.y=p.scale.y*.516;p.rotation.z=.35*sin(4*time+a)
    }
    const flicker=1+.1*sin(6.6*time)+.078*sin(14*time)
    hearthLight.intensity=6*flicker;fire.material.opacity=flicker
    for(let i=0;i<flakes.count;i++){
      flakes.setX(i,initial[i*3]+.078*sin(i+time*.82))
      flakes.setY(i,1+(initial[i*3+1]-1+2.55-((.196+.043*(i%4))*time)%2.55)%2.55)
    }
    flakes.needsUpdate=true
    animateGift(t);frame(t)
  }
  update(0,0)
  return {update,dispose(){
    group.removeFromParent()
    if(monique.root.parent===scene)monique.root.removeFromParent()
    monique.root.rotation.set(0,0,0);monique.root.position.set(0,0,0)
    key.shadow.dispose()
    delete camera.userData.focusDistance
    for(const o of [plane,...items,...Object.values(geo),...Object.values(paintSet),...surfaces,...textures])o.dispose()
  }}
}
