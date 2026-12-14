import * as T from 'three'
import {PITCH as tile,STOCK} from './hyper-rules.js'

// The shop grid is in metres. Only the six produce islands block the aisles.
const pi=Math.PI
const navy=0x143457,steel=0x648395,white=0xfaf8ef,ink=0x172b3b,scarlet=0xe3312d,gold=0xfcb522,blue=0x1e77bd
const centres=[-3*tile,0,3*tile], rows=[-1.5*tile,1.5*tile]
const paint=(c,color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
function lettering(c,text,x,y,size,color,w){
  c.textAlign='center'
  c.font=size+'px Anton, Impact, sans-serif'
  c.fillStyle=color;c.fillText(text,x,y,w)
}
function texture(w,h,draw){
  const el=document.createElement('canvas')
  el.width=w;el.height=h
  draw(el.getContext('2d'),w,h)
  const map=new T.CanvasTexture(el)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}

// Baked contact shadows, grouted porcelain, long reflections of the light strips.
function floorMap(rand){
  return texture(2048,1536,(c,w,h)=>{
    const step=tile/3,scale=w/48
    c.translate(w/2,h/2)
    c.scale(scale,scale)
    paint(c,'#939d9c',-24,-18,48,36)
    const shades=['#c5ced0','#c7d1d1','#c4cbd0','#c6cdcb','#caced0','#cdd2d0']
    for(let i=-32;i<33;i++)for(let j=-24;j<25;j++){
      const x=(i-.5)*step,z=(j-.5)*step
      paint(c,'#eaeeed',x,z,step-.017,step-.017)
      paint(c,shades[Math.floor(rand()*shades.length)],x+.017,z+.017,step-.035,step-.035)
    }
    for(let i=0;i<16500;i++){
      const k=rand()<.52?'#3e5e7017':'#ffffff41'
      paint(c,k,rand()*44-22,rand()*28-14,.016+rand()*.051,.022)
    }
    for(const s of [-1,1]){
      paint(c,'#0b467b',-22,s*8.01,44,s*.43)
      paint(c,'#db3a2f',-22,s*8.14,44,s*.10)
      paint(c,'#0b467b',s*14.96,-8,s*.14,16)
    }
    for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++){
      const x=i*tile,z=j*tile
      if((i+j)%2===0)paint(c,'#fffada22',x-1.15,z-1.15,tile,tile)
      c.strokeStyle='#3d5a6740';c.lineWidth=.02;c.strokeRect(x-1.15,z-1.15,tile,tile)
      for(const a of [-1,1])for(const b of [-1,1]){
        paint(c,'#53677684',x+a*1.14,z+b*1.14,-a*.17,-b*.029)
        paint(c,'#53677684',x+a*1.14,z+b*1.14,-a*.029,-b*.17)
      }
    }
    for(const z of [-4.6,4.6,0]){
      const reverse=!z
      c.save()
      c.translate(-16.52,z)
      paint(c,reverse?'#ba2d30':'#104d73',-1.76,-1.47,3.52,2.94)
      for(let i=-23;i<=23;i++)paint(c,'#fff9e829',i*.0705,-1.31,.026,2.62)
      if(reverse)c.scale(-1,1)
      c.strokeStyle='#fff5ca';c.lineWidth=.115
      for(const x of [-.9,-.35,.2,.75]){
        c.beginPath();c.moveTo(x,-.64);c.lineTo(x+.34,0);c.lineTo(x,.64);c.stroke()
      }
      c.restore()
    }
    for(let j=-2;j<=2;j++){
      const z=4*j
      const g=c.createLinearGradient(0,z-2,0,z+2)
      g.addColorStop(0,'#d7e6ff00');g.addColorStop(.5,'#fffff24d');g.addColorStop(1,'#d7e6ff00')
      paint(c,g,-18,z-2,36,4)
      for(let i=-2;i<=2;i++){
        paint(c,'#ffffff3c',i*6.9-1.9,z,3.8,.064)
        paint(c,'#ffffff45',i*6.9-1.9,z+.14,3.8,.05)
      }
    }
    function shadow(x,z,width,depth){
      c.save()
      c.shadowColor='#18283c89'
      c.shadowBlur=scale*.36
      paint(c,'#233c5240',x-width*.5,z-depth*.5,width,depth)
      c.shadowBlur=scale*.95
      paint(c,'#07172654',x-width*.5,z-depth*.5,width,depth)
      c.restore()
    }
    for(const x of centres)for(const z of rows)shadow(x,z,1.98,4.04)
    for(const z of [-4.6,4.6])shadow(15.85,z,2.91,3.81)
    for(const z of [-9.2,9.2])shadow(0,z,37,1.71)
    for(const z of [-2.08,2.08])shadow(-16.77,z,2.8,1.16)
    // Loading bay and pedestrian approach, visible on wide screens.
    paint(c,'#576770',-24,-18,4.56,36)
    paint(c,'#90aab3',-19.71,-18,.32,36)
    for(let i=-3;i<=3;i++){
      const z=4.6*i
      paint(c,'#e1e3cc',-24,z-.016,4.1,.115)
      if(i===-1||i===1){
        for(let j=0;j<5;j++)paint(c,'#dbddcf',-23.62+j*.862,z-1.42,.53,2.84)
      }
    }
    for(const z of [-8.66,-6.86,-2.16,-1.23,1.23,2.16,6.86,8.66]){
      paint(c,'#ffb32a',-19.77,z,.36,.48)
    }
    for(const side of [-1,1]){
      const z=side*15.22
      paint(c,'#8397a4',-19.5,z,43,side*3.1)
      for(let i=0;i<36;i++)paint(c,'#587482',-19.5+i*1.2,z,.088,side*3.1)
    }
    paint(c,'#8095a3',22.01,-16,2,32)
    for(let i=-14;i<15;i++)paint(c,'#546f80',22.03,i,.137,.75)
    const vignette=c.createRadialGradient(0,0,10,0,0,24)
    vignette.addColorStop(0,'#0a385000');vignette.addColorStop(.65,'#03162d20');vignette.addColorStop(1,'#03162d91')
    paint(c,vignette,-24,-18,48,36)
  })
}

function poster(type){
  const fridge=type===0
  return texture(512,224,(c,w,h)=>{
    c.fillStyle='#192e43'
    c.beginPath();c.roundRect(0,7,w,h-7,18);c.fill()
    c.fillStyle='#fffceb'
    c.beginPath();c.roundRect(0,0,w,h-13,18);c.fill()
    c.save()
    c.beginPath();c.roundRect(8,8,w-16,h-29,13);c.clip()
    paint(c,fridge?'#da1919':'#00468b',0,0,w,h)
    if(fridge){
      for(let i=0;i<32;i++){
        c.save();c.translate(350,118);c.rotate(i*pi/16);c.fillStyle='#ff4520'
        c.beginPath();c.lineTo(500,0);c.lineTo(500,49);c.lineTo(0,0);c.fill();c.restore()
      }
      c.translate(264,110);c.rotate(-.05)
      lettering(c,'− 50 %',3,69,161,'#751410',443)
      lettering(c,'− 50 %',0,60,161,'#ffec32',443)
    }else{
      const g=c.createLinearGradient(0,0,0,198)
      g.addColorStop(0,'#0084c6');g.addColorStop(1,'#00367f')
      paint(c,g,0,0,w,h)
      c.beginPath();c.lineTo(0,6);c.lineTo(120,50);c.lineTo(210,14);c.lineTo(234,35)
      c.lineTo(326,-5);c.lineTo(456,50);c.lineTo(512,18);c.lineTo(512,0);c.closePath()
      c.fillStyle='#b8f5fb';c.fill()
      c.translate(257,128);c.transform(1,-.04,-.11,1,0,0)
      lettering(c,'CRISTALINE',0,42,128,'#00275c',461)
      lettering(c,'CRISTALINE',0,35,128,'#fffeef',461)
      paint(c,'#ff473b',-211,47,422,13)
    }
    c.restore()
  })
}

function brand(){
  return texture(768,158,(c,w,h)=>{
    paint(c,'#113867',0,0,w,h)
    c.transform(1,0,-.17,1,24,0)
    for(const a of [-1,1])for(let i=0;i<3;i++)paint(c,['#fd4022','#ff791b','#fcc42e'][i],375+a*(246+i*17),28+i*34,a*178,22)
    lettering(c,'HYPER',337,125,124,'#fff8dd',312)
    paint(c,'#e8241c',494,10,111,137)
    lettering(c,'8',550,134,147,'#ffd12b',117)
  })
}

export function createHyperStore(scene){
  let seed=81221
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const root=new T.Group()
  scene.add(root)
  const materials=[],geometries=[],textures=[],instances=[]
  const matte=new T.MeshStandardMaterial({roughness:.65})
  materials.push(matte)
  const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,9),fruit=new T.SphereGeometry(.5,7,5)
  const plane=new T.PlaneGeometry()
  geometries.push(cube,round,fruit,plane)
  const dummy=new T.Object3D(),color=new T.Color()
  // Batch by primitive instead of creating nodes for thousands of grocery items.
  function batch(parent=root){
    const buckets=new Map()
    function shape(geo,col,x,y,z,w,h,d,ry=0,rx=0,rz=0){
      if(!buckets.has(geo))buckets.set(geo,[])
      buckets.get(geo).push([col,x,y,z,w,h,d,ry,rx,rz])
    }
    function finish(shadows=true){
      const draws=[]
      for(const [geo,list] of buckets){
        const m=new T.InstancedMesh(geo,matte,list.length)
        m.castShadow=shadows;m.receiveShadow=true
        for(const [i,[col,x,y,z,w,h,d,ry,rx,rz]] of list.entries()){
          dummy.position.set(x,y,z);dummy.scale.set(w,h,d)
          dummy.rotation.set(rx,ry,rz,'YXZ');dummy.updateMatrix()
          m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,color.setHex(col))
        }
        parent.add(m);instances.push(m);draws.push(m)
      }
      return draws
    }
    return {box:(...args)=>shape(cube,...args),tube:(...args)=>shape(round,...args),orb:(...args)=>shape(fruit,...args),finish}
  }
  function panel(map,x,y,z,w,h,alpha=false,ground=false){
    const material=ground?new T.MeshStandardMaterial({map,roughness:.44,metalness:.06}):
      new T.MeshBasicMaterial({map,alphaTest:alpha ? .4 : 0,toneMapped:false})
    materials.push(material)
    if(!textures.includes(map))textures.push(map)
    const mesh=new T.Mesh(plane,material)
    mesh.position.set(x,y,z);mesh.scale.set(w,h,1)
    mesh.rotation.x=ground?-pi/2:-.9
    mesh.receiveShadow=ground
    root.add(mesh)
    return mesh
  }
  panel(floorMap(rand),0,0,0,48,36,false,true)
  const extension=texture(256,256,c=>{
    paint(c,'#3b4e60',0,0,256,256)
    for(let i=0;i<8;i++){
      paint(c,'#334862',i*32,0,2,256)
      paint(c,'#2c4155',0,i*32,256,2)
      const x=14+(i%4)*61,y=i<4?12:138
      paint(c,'#263946',x,y,54,94)
      paint(c,'#425664',x+2,y,50,91)
      for(let j=0;j<12;j++)paint(c,'#354658',x+5,y+5+j*7,44,4)
    }
  })
  extension.wrapS=extension.wrapT=T.RepeatWrapping
  extension.repeat.set(28,28)
  const background=panel(extension,0,-.12,0,200,200)
  background.rotation.x=-pi/2
  const staticSet=batch(),{box}=staticSet
  const groceries=batch()
  const colors=[0xe63c2b,0xffcb37,0x459948,0xf6e1ab,0x189ac5,0xa42e49]
  // Six freestanding departments, with wooden crates and price rails.
  function gondola(x,z,k){
    const trim=[0x3e9b46,0x245798,0xf69a21,0xc73126,0x921e4f,0x24a4ae][k]
    box(ink,x,.115,z,1.87,.23,3.97)
    box(0xc0caca,x,.35,z,1.99,.40,4.09)
    box(trim,x,.39,z,2.03,.22,4.12)
    box(0x653c27,x,.61,z,1.96,.29,4.04)
    for(let a=-1;a<=1;a++)box(0xc18a4d,x+a*.965,.78,z,.083,.32,4.05)
    for(let a=-2;a<=2;a++)box(0xe4b879,x,.785,z+a*1.005,1.99,.3,.071)
    for(const side of [-1,1]){
      for(let j=-1.5;j<2;j++)box(gold,x+side*1.018,.38,z+j,.018,.137,.46)
      box(white,x,.54,z+side*2.045,1.94,.09,.045)
      box(trim,x,.375,z+side*2.069,1.92,.19,.015)
      box(gold,x,.375,z+side*2.082,.78,.145,.015)
    }
    for(let a=0;a<8;a++){
      const px=x+(a%2?1:-1)*.477,pz=z+Math.floor(a/2)-1.5
      const tint=colors[(a+k)%6]
      if(k===0||k===3){
        const produce=k===0?[0x8dbd2f,0x62922b,0xf1700c,0xed3925]:[0xe9a225,0xb53137,0x70285d,0xc8441e]
        for(let i=0;i<9;i++){
          const bx=px+(i%3-1)*.282, bz=pz+(Math.floor(i/3)-1)*.278
          groceries.orb(produce[(a+Math.floor(a/2))%4],bx,.882+rand()*.035,bz,.299,.285,.307)
          if(i===4)groceries.orb(produce[(a+Math.floor(a/2))%4],bx+.13,1.041,bz-.104,.294,.259,.305)
        }
      }else if(k===1||k===4){
        for(let i=0;i<6;i++){
          const bx=px+(i%3-1)*.28,bz=pz+(i<3?-.216:.216)
          groceries.box(tint,bx,.933,bz,.25,.358,.38)
          groceries.box(white,bx,1.117,bz-.049,.20,.01,.111)
          groceries.box(k===1?navy:scarlet,bx,1.119,bz+.067,.185,.012,.095)
        }
      }else if(k===2){
        for(let i=-1;i<=1;i++){
          const bx=px+i*.265
          groceries.orb(a%3===0?0xc57930:0xe7983e,bx,.891,pz,.255,.262,.92,-.075)
          for(const j of [-1,0,1])groceries.orb(0xfde49e,bx-.012*j,1.008,pz+.183*j,.181,.036,.059,.36)
        }
      }else{
        for(let i=0;i<9;i++){
          const bx=px+(i%3-1)*.283,bz=pz+(Math.floor(i/3)-1)*.281
          groceries.tube(a%2===0?0x258070:0x992d2b,bx,.897,bz,.25,.32,.25)
          groceries.tube(white,bx,1.063,bz,.215,.021,.215)
          groceries.tube(tint,bx,1.109,bz,.13,.074,.13)
        }
      }
    }
  }
  centres.forEach((x,i)=>rows.forEach((z,j)=>gondola(x,z,j*3+i)))

  // Back line of cold cabinets and displays. The shelf facing the camera
  // stays low to keep the nearest row playable even in landscape.
  for(const s of [-1,1]){
    const z=s*9.39,y=s<0?1.55:.5
    box(navy,0,y*.38,z,37,y*.76,2.24)
    box(steel,0,y+.031,z,37,.1,2.14)
    box(white,0,y,z-s*1.011,37,.096,.142)
    box(s<0?scarlet:blue,0,y-.123,z-s*1.068,37,.148,.096)
    for(let i=-8;i<=8;i++){
      const x=i*2.15
      box(0x41586d,x,y-.54,z-s*.921,2.05,.88,.12)
      box(0x7294a6,x,y-.536,z-s*.993,1.94,.76,.045)
      for(let j=0;j<6;j++){
        const hue=colors[(i+9+Math.floor(j/3))%6]
        groceries.box(hue,x+(j-2.5)*.303,y-.576,z-s*1.03,.256,.518,.058)
        groceries.box(white,x+(j-2.5)*.303,y-.48,z-s*1.065,.199,.139,.016)
      }
      box(0x264960,x,y+.095,z,2.035,.166,1.67)
      for(let j=0;j<7;j++){
        groceries.box(i%2?0x9caab1:0x91b3c5,x+(j-3)*.264,y+.19,z,.213,.041,1.25)
      }
      if(s>0)box(gold,x,.424,8.245,.72,.098,.075)
    }
    for(let i=-5;i<=5;i++){
      const x=i*3.47
      box(0x37536b,x,.07,12.12*s,3.38,.14,2.2)
      box(0x577484,x,.49,12.12*s,3.24,.82,2.04)
      for(let j=0;j<6;j++)groceries.box(colors[(i+9)%6],x+(j-2.5)*.49,.98,12.1*s,.466,.18,1.84)
      for(let j=0;j<3;j++){
        groceries.box(0xd3c397,x,1.081,12.1*s+(j-1)*.61,2.94,.04,.038)
        groceries.box(white,x,1.103,12.1*s+(j-1)*.62,.92,.037,.27)
        groceries.box(blue,x,1.126,12.1*s+(j-1)*.62,.72,.022,.08)
      }
    }
  }
  const logo=brand()
  const brandPanel=panel(logo,0,2.36,-8.69,6.7,1.38)
  const hours=texture(512,120,c=>{
    paint(c,'#f8c316',0,0,512,120)
    lettering(c,'OUVERTURE  8 H',256,100,99,'#132b46',464)
  })
  const hourPanels=[-1,1].map(s=>panel(hours,s*10.88,2.36,-8.71,4.92,1.15))
  // Entry turnstiles, sliding glass and conveyor tills.
  const doors=[]
  const glass=new T.MeshStandardMaterial({color:0x87ceeb,roughness:.22,transparent:true,opacity:.44,depthWrite:false})
  materials.push(glass)
  const led=new T.MeshBasicMaterial({color:scarlet})
  materials.push(led)
  for(const side of [-1,1]){
    const z=4.6*side
    for(const dir of [-1,1]){
      const group=new T.Group()
      group.position.set(-16.65,0,z+dir*.703)
      root.add(group)
      const pane=new T.Mesh(cube,glass)
      pane.scale.set(.052,1.78,1.36);pane.position.y=.99;group.add(pane)
      const frame=batch(group)
      for(const j of [-1,1])frame.box(navy,0,.965,j*.67,.11,1.87,.072)
      frame.box(navy,0,.089,0,.124,.167,1.39)
      frame.box(scarlet,0,1.051,0,.083,.15,1.36)
      frame.box(white,0,1.154,0,.089,.056,1.36)
      frame.finish(false)
      doors.push({group,z,dir})
      box(navy,-16.65,1.04,z+dir*1.52,.38,2.08,.24)
      box(steel,-16.65,.17,z+dir*1.52,.5,.34,.33)
      box(gold,-16.65,.8,z+dir*1.52,.42,.19,.28)
      box(navy,-16.65,.96,z+dir*2.24,.19,1.92,1.28)
      box(0x7bb8d1,-16.65,1.03,z+dir*2.24,.21,1.46,1.04)
      box(scarlet,-16.65,.88,z+dir*2.24,.23,.17,1.27)
    }
    box(navy,-16.65,2.03,z,.51,.31,5.86)
    box(white,-16.65,2.19,z,.5,.052,5.84)
    const beacon=new T.Mesh(cube,led)
    beacon.scale.set(.435,.082,2.41);beacon.position.set(-16.65,2.231,z)
    root.add(beacon)
    // Checkout belt and card reader flank a clear central exit lane.
    const tx=-16.01,tz=side*1.891
    box(scarlet,tx,.49,tz,3.44,.93,1.063)
    box(steel,tx,.981,tz,3.495,.129,1.106)
    box(ink,tx+.406,1.055,tz,2.55,.064,.943)
    for(let j=0;j<7;j++)box(0x374852,tx-.64+j*.311,1.09,tz,.018,.02,.912)
    box(white,tx-.85,1.14,tz,.479,.178,.8)
    box(0xa6c2ce,tx-.85,1.25,tz,.312,.046,.53)
    box(scarlet,tx-.85,1.29,tz,.061,.042,.514)
    box(ink,tx-1.24,1.447,tz,.122,.791,.141)
    box(navy,tx-1.21,1.83,tz,.348,.43,.796)
    box(0x6ef1c3,tx-1.21,2.061,tz,.263,.054,.691)
    for(let j=0;j<4;j++)box(0x16353f,tx-1.21,2.092,tz-.22+j*.14,.16,.03,.063)
  }
  box(navy,-19.05,.113,0,1.2,.23,18)
  for(let i=-8;i<=8;i++)box(steel,-19.05,.254,i,1.13,.061,.89)
  // The trolley bays flank the doors. Nested wire baskets taper towards
  // the car park. Rounded end caps and red handles read from above.
  for(const s of [-1,1]){
    for(let n=0;n<6;n++){
      const x=-19.12+Math.floor(n/3)*1.12,z=s*(1.72+(n%3)*.51)
      groceries.box(0x9cadb6,x,.631,z,.774,.044,.79)
      groceries.box(scarlet,x,1.04,z+s*.404,.801,.075,.112)
      for(const j of [-1,1]){
        groceries.box(steel,x+j*.385,.85,z,.052,.349,.829)
        groceries.tube(ink,x+j*.305,.236,z,.14,.399,.14)
      }
      for(let j=-2;j<=2;j++)groceries.box(white,x+j*.14,.707,z,.028,.044,.727)
      groceries.box(steel,x,.893,z-s*.397,.81,.285,.044)
    }
    // Side stock pallets extended beyond the main camera frame.
    for(let i=0;i<4;i++){
      const z=2.05*s*(i+.54)
      box(navy,19.57,.168,z,2.73,.326,1.91)
      box(steel,19.57,.346,z,2.77,.035,1.96)
      for(let j=0;j<6;j++){
        const px=19.57+(j%3-1)*.877,pz=z+(j<3?-.477:.477)
        const height=j%3===0?.85:1.04
        groceries.box(0xc38f58,px,.343+height/2,pz,.829,height,.911)
        groceries.box(0xeeb66a,px,.347+height,pz,.23,.012,.909)
        groceries.box(white,px+.135,.359+height,pz+.189,.329,.017,.24)
        groceries.box(ink,px+.135,.372+height,pz+.194,.226,.012,.071)
      }
    }
    for(const dir of [-1,1]){
      const x=dir*18.09,z=s*7.52
      box(navy,x,.093,z,.56,.185,.56)
      for(let i=0;i<3;i++){
        const height=[1.89,2.56,2.03][i]
        const col=[scarlet,gold,blue][i]
        const bx=x+(i-1)*.364,bz=z+(i%2?-.21:.179)
        groceries.tube(steel,bx,height/2,bz,.021,height,.021)
        groceries.orb(col,bx,height,bz,.628,.794,.628)
        groceries.orb(white,bx-.14,height+.257,bz+.163,.114,.066,.108)
      }
    }
  }
  for(const z of [-8.5,-6.8,-1.92,1.92,6.8,8.5]){
    groceries.tube(ink,-19.58,.12,z,.344,.239,.344)
    groceries.tube(gold,-19.58,.649,z,.223,1.116,.223)
    for(const y of [.725,1.031])groceries.tube(ink,-19.58,y,z,.232,.124,.232)
    groceries.orb(gold,-19.58,1.2,z,.224,.151,.224)
  }
  const exit=panel(texture(512,158,c=>{
    paint(c,'#173659',0,0,512,158)
    lettering(c,'CAISSES',261,130,130,'#ffec70',418)
  }),-15.91,.039,0,2.39,.77)
  exit.rotation.x=-pi/2

  // Two ranks of three, with the front rank served first. Each product
  // contributes the same number of instances so changing stock is O(1).
  const racks=[]
  for(const kind of [0,1]){
    const z=kind?4.6:-4.6,x=15.82
    const hue=kind?blue:scarlet
    box(ink,x,.086,z,2.87,.177,3.83)
    box(hue,x,.237,z,2.91,.178,3.87)
    box(white,x,.339,z,2.874,.041,3.84)
    box(kind?0x84b9d1:0xffd26c,x,.381,z,2.81,.049,3.76)
    box(navy,17.33,.84,z,.134,1.68,3.92)
    box(hue,17.27,1.718,z,.248,.16,3.935)
    const products=new T.Group()
    products.position.set(x,.41,z);root.add(products)
    const rack=batch(products)
    for(let i=0;i<STOCK;i++){
      const px=i%3*.915-.915,pz=i<3?-.751:.843
      if(kind===0){
        rack.box(steel,px,.078,pz,.721,.148,.821)
        rack.box(0xb7cdd6,px,.89,pz,.799,1.58,.85)
        rack.box(white,px,.994,pz+.408,.775,1.354,.123)
        rack.box(ink,px,.628,pz+.471,.773,.046,.022)
        rack.box(white,px,.388,pz+.431,.764,.428,.081)
        rack.box(0xe2e7e6,px,1.694,pz,.782,.043,.818)
        rack.box(steel,px,1.727,pz-.26,.584,.022,.076)
        rack.box(steel,px,1.727,pz-.14,.584,.022,.049)
        rack.box(ink,px-.28,1.1,pz+.5,.08,.56,.11)
        rack.box(ink,px-.28,.398,pz+.5,.08,.25,.11)
        rack.box(scarlet,px+.133,1.383,pz+.48,.405,.306,.022,0,0,.15)
        rack.box(gold,px+.133,1.39,pz+.5,.335,.12,.022,0,0,.15)
        rack.box(0x8cadbd,px-.396,1.13,pz,.02,.493,.05)
      }else{
        rack.box(0x4997bf,px,.291,pz,.8,.551,1.17)
        rack.box(0x9fd9f8,px,.485,pz,.824,.633,1.195)
        rack.box(blue,px,.361,pz,.849,.29,1.202)
        rack.box(white,px,.418,pz,.858,.104,1.21)
        rack.box(scarlet,px,.31,pz,.857,.037,1.21)
        for(let j=0;j<6;j++){
          const bx=px+(j%2-.5)*.402,bz=pz+(Math.floor(j/2)-1)*.388
          rack.tube(0x62b9e8,bx,.827,bz,.371,.181,.371)
          rack.orb(0xb3eafa,bx,.951,bz,.369,.275,.369)
          rack.tube(0x1662ae,bx,1.114,bz,.179,.116,.179)
        }
      }
    }
    const draws=rack.finish()
    racks.push({products,sign:panel(poster(kind),x,2.16,z-1.9,3.31,1.449,true),z,
      counts:draws.map(m=>({mesh:m,per:m.count/STOCK}))})
  }
  staticSet.finish()
  groceries.finish(false)
  function resize(portrait){
    for(const {products,sign,z} of racks){
      sign.rotation.set(-.98,portrait?-pi/2:0,0,'YXZ')
      sign.position.set(portrait?17.06:15.727,portrait?2.48:2.32,portrait?z:z-1.94)
      products.rotation.y=portrait?-pi/2:-.092
      products.scale.set(portrait?1.265:1,1,portrait ? .91 : 1)
    }
    brandPanel.visible=!portrait
    for(const p of hourPanels)p.visible=!portrait
    exit.rotation.set(-pi/2,portrait?-pi/2:0,0,'YXZ')
  }
  resize(false)
  return {resize,
    update(dt,opening,counts){
      for(const {group,z,dir} of doors)group.position.z=z+dir*(.703+opening*1.35)
      led.color.setHex(opening>.5?0x3cff8d:0xff3820)
      for(const [i,rack] of racks.entries()){
        const n=Math.max(0,Math.min(STOCK,Math.round(counts[i])))
        for(const {mesh,per} of rack.counts)mesh.count=n*per
      }
    },
    dispose(){
      root.removeFromParent()
      for(const list of [instances,materials,geometries,textures])for(const asset of list)asset.dispose()
    }}
}
