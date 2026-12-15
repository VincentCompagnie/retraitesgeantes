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

const departments=[
  ['MARCHÉ','#119252','1€99'],['ÉPICERIE','#d33917','2€39'],['LE FOUR','#ad5110','0€89'],
  ['FLEURS','#b80c62','5€99'],['CRÈMERIE','#047fa5','2€09'],['CAVE','#762055','4€49']
]
function section(k){
  const [name,hue,price]=departments[k]
  return texture(384,144,c=>{
    c.fillStyle='#13243c'
    c.beginPath();c.roundRect(2,7,380,137,19);c.fill()
    c.fillStyle='#fff2ca'
    c.beginPath();c.roundRect(0,0,384,132,19);c.fill()
    c.fillStyle=hue
    c.beginPath();c.roundRect(7,7,370,118,14);c.fill()
    for(let j=0;j<20;j++)paint(c,j%2?'#ffffff65':'#31183642',12+18*j,9,18,16)
    lettering(c,name,122,103,79,'#291729',196)
    lettering(c,name,120,99,79,'#fffcf2',196)
    c.translate(300,73);c.rotate(-.08)
    c.fillStyle='#ffdc20'
    c.beginPath();c.roundRect(-62,-45,124,90,8);c.fill()
    lettering(c,price,0,29,69,'#270c19',103)
  })
}
// Baked contact shadows, grouted porcelain, long reflections of the light strips.
function floorMap(rand){
  return texture(2048,1536,(c,w,h)=>{
    const step=tile/3,scale=w/48
    c.translate(w/2,h/2)
    c.scale(scale,scale)
    // Glazed terrazzo. The large cell outline stays aligned with the clickable
    // areas, even when the store is turned 90 degrees on a phone.
    paint(c,'#51677a',-24,-18,48,36)
    const shades=['#92a7b5','#9bb1bd','#8ba1af','#96aab9','#9badbb','#91a9b9']
    for(let i=-32;i<33;i++)for(let j=-24;j<25;j++){
      const x=(i-.5)*step,z=(j-.5)*step
      paint(c,'#dcf3fa',x,z,step-.021,step-.021)
      paint(c,shades[Math.floor(rand()*shades.length)],x+.017,z+.017,step-.038,step-.038)
    }
    for(let i=0;i<19500;i++){
      const k=rand()<.52?'#3e5e7031':'#ffffff53'
      paint(c,k,rand()*44-22,rand()*28-14,.016+rand()*.051,.022)
    }
    for(const s of [-1,1]){
      paint(c,'#0b467b',-22,s*7.9,44,s*.68)
      paint(c,'#fef4bd',-22,s*7.95,44,s*.048)
      paint(c,'#e83227',-22,s*8.01,44,s*.11)
      paint(c,'#0b467b',s*14.96,-8,s*.14,16)
    }
    for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++){
      const x=i*tile,z=j*tile
      if((i+j)%2===0)paint(c,'#faf9ef22',x-1.15,z-1.15,tile,tile)
      c.strokeStyle='#2e506252';c.lineWidth=.024;c.strokeRect(x-1.15,z-1.15,tile,tile)
      for(const a of [-1,1])for(const b of [-1,1]){
        paint(c,'#42587099',x+a*1.14,z+b*1.14,-a*.17,-b*.029)
        paint(c,'#42587099',x+a*1.14,z+b*1.14,-a*.029,-b*.17)
      }
    }
    // Broad pools of skylight, diagonal glazes, and a double row of strip
    // lights. Baking this together avoids planar reflection passes on mobile.
    function pool(x,z,r,d,col){
      c.save()
      c.translate(x,z);c.scale(r,d)
      const g=c.createRadialGradient(0,0,0,0,0,1)
      g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
      paint(c,g,-1,-1,2,2)
      c.restore()
    }
    for(const x of [-10.35,-3.45,3.45,10.35]){
      pool(x,0,7.2,12,'#fcfff955')
      for(const s of [-1,1])pool(x,s*4.4,2.1,8,'#ffffeb4a')
    }
    c.save()
    c.transform(1,0,-.52,1,0,0)
    for(let j=-4;j<=4;j++){
      const x=j*6.7
      const g=c.createLinearGradient(x-1.8,0,x+1.8,0)
      g.addColorStop(0,'#fffada00');g.addColorStop(.24,'#fffada3d');g.addColorStop(.85,'#fffae627');g.addColorStop(1,'#fffae600')
      paint(c,g,x-1.8,-8,3.6,16)
    }
    c.restore()
    for(let j=-2;j<=2;j++){
      const z=3.45*j+.26
      for(let i=-2;i<=2;i++){
        const x=i*6.9
        pool(x,z,3.61,.91,'#c7ffff69')
        for(const y of [0,.16]){
          paint(c,'#ffffff3c',x-2.27,z+y-.025,4.54,.134)
          paint(c,'#ffffff81',x-2.26,z+y,4.52,.083)
        }
      }
    }
    for(const s of [-1,1]){
      for(let i=-7;i<=7;i++)pool(2.3*i,s*8.12,2.16,1.63,'#35cbff95')
      for(let i=-1;i<=1;i++)pool(14.86,4.6*s+.64*i,3.28,1.96,s>0?'#29b9ff9e':'#ff922fa8')
    }
    for(let i=0;i<6;i++)pool(centres[i%3],rows[+(i>2)],2.31,4.09,departments[i][1]+'74')
    for(const z of [-4.6,4.6,0]){
      const reverse=!z
      c.save()
      c.translate(-16.52,z)
      paint(c,reverse?'#6c1533':'#092745',-1.98,-1.47,3.96,2.94)
      paint(c,reverse?'#d52432':'#135587',-1.89,-1.36,3.78,2.72)
      for(let i=-23;i<=23;i++)paint(c,'#fff9e829',i*.0705,-1.31,.026,2.62)
      if(reverse)c.scale(-1,1)
      c.strokeStyle='#fff5ca';c.lineWidth=.13
      for(const x of [-1.4,-.78,-.16,.46,1.08]){
        c.beginPath();c.moveTo(x,-.61);c.lineTo(x+.34,0);c.lineTo(x,.61);c.stroke()
      }
      c.restore()
      pool(-16.1,z,3.3,1.5,reverse?'#ff60262a':'#63ffff45')
    }
    function shadow(x,z,width,depth){
      c.save()
      c.shadowColor='#081831d6'
      c.shadowBlur=scale*.36
      paint(c,'#14223dad',x-width*.5,z-depth*.5,width,depth)
      c.shadowBlur=scale*.78
      c.shadowOffsetY=scale*.24;c.shadowOffsetX=scale*.13
      paint(c,'#071726af',x-width*.5,z-depth*.5,width,depth)
      c.restore()
    }
    for(const x of centres)for(const z of rows)shadow(x,z,2.07,4.19)
    for(const z of [-4.6,4.6])shadow(15.85,z,3.05,4.08)
    for(const z of [-9.2,9.2])shadow(0,z,37,2.18)
    for(const z of [-2.08,2.08])shadow(-16.77,z,3.12,1.24)
    shadow(-16.7,0,.32,16)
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

// The mountain skyline sits beyond the entrance. Parallax comes from the
// parking signs, parked cars, pines and trolley racks in front of this plane.
function mountains(rand){
  return texture(2048,640,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#2a80d0');sky.addColorStop(.58,'#87d2fe')
    sky.addColorStop(.81,'#ffecbe');sky.addColorStop(1,'#ffcec0')
    paint(c,sky,0,0,w,h)
    const poly=(hue,...xy)=>{
      c.fillStyle=hue;c.beginPath()
      for(let i=0;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
      c.closePath();c.fill()
    }
    for(let i=0;i<19;i++){
      const x=rand()*w,y=100+rand()*230
      for(let j=0;j<7;j++){
        c.fillStyle='#fffbf359'
        c.beginPath();c.ellipse(x+rand()*137,y+rand()*19,27+rand()*46,8+rand()*25,0,0,2*pi);c.fill()
      }
    }
    for(let j=0;j<3;j++){
      const left=['#a4cedf','#6c9dbc','#497698'][j],right=['#80b5d8','#567fa9','#295074'][j]
      for(let x=-90;x<w+120;x+=106+rand()*99){
        const y=178+95*j+rand()*95,d=535-y
        poly(left,x-242,552,x+32,y,x+285,552)
        poly(right,x+32,y,x+113,y+.35*d,x+126,y+.542*d,x+287,553,x-27,555,x+34,y+.5*d)
        const snow=j<2?'#ffffff':'#abcfdb'
        poly(snow,x-90,y+.45*d,x-43,y+.21*d,x-18,y+.19*d,x+32,y,x+97,y+.24*d,x+47,y+.156*d,x+96,y+.43*d,x+14,y+.161*d,x-24,y+.327*d,x-32,y+.289*d)
        poly(snow,x+32,y+.171*d,x+11,y+.46*d,x-96,y+.75*d,x-32,y+.47*d)
      }
    }
    paint(c,'#294355',0,536,w,140)
    for(let i=0;i<430;i++){
      const x=rand()*w,h=33+rand()*98
      poly(i%2?'#214761':'#215462',x-11,574,x,574-h,x+11,574)
    }
    for(let i=0;i<28;i++){
      const x=i*85,y=499+rand()*41
      paint(c,'#8e5143',x,y,83,100)
      paint(c,i%2?'#fce5b3':'#f3dbb7',x+4,y+12,75,60)
      paint(c,'#664c46',x+1,y+38,81,4)
      paint(c,'#805341',x+19,y-22,10,26)
      paint(c,'#6c4a49',x+15,y-24,18,6)
      for(let j=0;j<5;j++)paint(c,'#755143',x+12+j*15,y+28,3,14)
      for(let n=0;n<3;n++)paint(c,n%2?'#ffc547':'#25516a',x+12+n*22,y+21,13,16)
      poly('#573250',x-10,y,x+46,y-32,x+89,y)
      poly('#ffffff',x-10,y-4,x+46,y-39,x+89,y-6,x+55,y-15,x+46,y-27,x+8,y-5)
    }
    paint(c,'#e6f4fb',0,569,w,71)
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
  // Distinct silhouettes and product colours help visitors recognise each
  // intersection when the view changes. These six signs face the active camera.
  const markers=[]
  function gondola(x,z,k){
    const trim=Number('0x'+departments[k][1].slice(1))
    const market=k===0,food=market||k===2,flowers=k===3,cheese=k===4
    const base=food?0x9b5631:flowers?0x136548:cheese?0x8db7ce:0x293853
    const rail=food?0xf9bd70:cheese?0xdef7ff:flowers?0xdbc38a:0xbacacf
    const shade=market?0x284430:cheese?0x427494:0x352335
    box(ink,x,.118,z,1.94,.236,4.05)
    box(base,x,.385,z,2.025,.42,4.13)
    box(trim,x,.421,z,2.075,.23,4.171)
    box(rail,x,.581,z,2.08,.114,4.18)
    box(shade,x,.65,z,2.01,.12,4.03)
    for(const s of [-1,1]){
      // Rubber bump rail and stainless kick plates. Inset price tickets read
      // along the two long sides, even on a low-angle flyby.
      box(ink,x+s*1.036,.218,z,.07,.131,4.05)
      box(steel,x+s*1.077,.23,z,.024,.044,3.98)
      for(let j=-1.5;j<2;j++){
        box(white,x+s*1.04,.421,z+j,.018,.162,.52)
        box(j===.5?scarlet:gold,x+s*1.056,.413,z+j,.025,.152,.322)
        box(ink,x+s*1.074,.44,z+j,.018,.039,.207)
      }
      box(ink,x,.22,z+s*2.087,2.01,.156,.059)
      box(steel,x,.236,z+s*2.124,2.01,.046,.026)
      for(const d of [-1,1]){
        box(white,x+d*.815,.421,z+s*2.091,.232,.109,.029)
        groceries.tube(ink,x+s*.967,.435,z+d*2.003,.235,.541,.235)
        groceries.tube(rail,x+s*.967,.686,z+d*2.003,.19,.076,.19)
      }
      box(gold,x,.421,z+s*2.099,.97,.189,.031)
      box(ink,x,.458,z+s*2.118,.68,.039,.023)
    }
    const sign=panel(section(k),x,2.036,z-.25,1.98,.743,true)
    markers.push({sign,x,z})
    if(market||flowers){
      // Small striped market awning and scalloped valance, high enough for
      // the rear produce tray. Only the rear third is covered.
      const cloth=flowers?0xe53a7a:0x16a664
      for(const s of [-1,1]){
        box(0x653519,x+s*.911,1.236,z-1.18,.085,1.36,.083)
        box(gold,x+s*.911,1.916,z-1.18,.12,.143,.12)
      }
      for(let n=-4;n<=4;n++){
        const hue=n%2?0xfff0d0:cloth,px=x+n*.232
        box(hue,px,1.889,z-1.049,.232,.088,1.051,0,.156)
        groceries.orb(hue,px,1.769,z-.521,.231,.288,.139)
      }
    }else{
      for(const s of [-1,1])box(steel,x+s*.687,1.383,z-.413,.049,1.523,.05)
    }
    if(food){
      // Fruit crates and a sloped bakery display.
      for(let a=-1;a<=1;a++)box(0xb47642,x+a*.965,.78,z,.083,.32,4.05)
      for(let a=-2;a<=2;a++)box(0xdc9853,x,.785,z+a*1.005,1.99,.3,.071)
      for(let a=0;a<8;a++){
        const px=x+(a%2?1:-1)*.477,pz=z+Math.floor(a/2)-1.5
        if(market){
          // Low crates with piled oranges, apples, lemons and tomatoes.
          const type=[0,3,1,0,3,1,2,0][a]
          for(let i=0;i<11;i++){
            const bx=px+(i<9?i%3-1:i===9?-.5:.5)*.291,bz=pz+(i<9?Math.floor(i/3)-1:i===9?.44:-.36)*.296
            const by=(i<9?.914:1.115)+rand()*.044
            groceries.orb([0xf84115,0xacc820,0xffdb20,0xff8d00][type],bx,by,bz,.335,.327,.316)
            if(i>=9){
              groceries.orb(0x1e832f,bx+.068,by+.148,bz,.176,.059,.084,.6,-.29,.21)
              groceries.box(0x66371c,bx,by+.15,bz,.033,.091,.03)
            }
          }
        }else if(a%3===0){
          for(let n=-1;n<=1;n+=2){
            groceries.orb(0xc27332,px,.91,pz+.21*n,.804,.421,.434,.12*n)
            for(let a=-1;a<=1;a++)groceries.orb(0xffcc79,px+a*.194,1.095,pz+.21*n,.072,.062,.243,.38)
          }
        }else{
          for(let i=-1;i<=1;i++){
            const bx=px+i*.263
            groceries.orb(i?0xe58c2e:0xf2b34e,bx,.926,pz,.271,.345,1.173,-.128,-.19)
            for(const j of [-1,0,1])groceries.orb(0xffdf88,bx-.025*j,1.079+j*.044,pz+.239*j,.181,.036,.059,.36)
          }
        }
      }
    }else if(flowers){
      // Florist. Fan the leaves around actual flower pots so it reads even
      // from the front of the shop rather than like coloured balls on a tray.
      for(let i=0;i<8;i++){
        const px=x+(i%2?1:-1)*.484,pz=z+Math.floor(i/2)-1.481,y=1.135+.09*(i%3)
        const hue=[0xf76f98,0xffd229,0x925cfc,0xd91345,0xf9357d,0xffcc00,0xd677ff,0xec2c49][i]
        groceries.tube(0xb95121,px,.865,pz,.65,.44,.65)
        groceries.tube(0xe8875b,px,1.014,pz,.738,.13,.738)
        groceries.orb(0x11743c,px,1.124,pz,.918,.377,.943)
        for(let n=0;n<6;n++){
          const a=n*pi/3,dx=Math.sin(a),dz=Math.cos(a)
          groceries.orb(n%2?0x77c435:0x4ba23a,px+dx*.331,y-.073,pz+dz*.331,.214,.124,.547,a,-.4)
          if(n%2)continue
          const bx=px+dx*.217,bz=pz+dz*.217
          for(let p=0;p<4;p++)groceries.orb(hue,bx+Math.cos(p*1.571)*.104,y+.088,bz+Math.sin(p*1.571)*.104,.233,.245,.233)
          groceries.orb(gold,bx,y+.169,bz,.174,.11,.174)
        }
      }
    }else{
      // Shop shelves are stepped up down the centre, with deep sides and
      // inset contrasting labels for the closer view.
      for(const s of [-1,1]){
        box(base,x+s*.282,.92,z,.548,.51,3.99)
        box(trim,x+s*.343,1.133,z,.673,.118,4.035)
        box(rail,x+s*.326,1.218,z,.647,.066,4.036)
        for(let j=0;j<10;j++){
          const pz=z+(j-4.5)*.391
          for(const tier of [0,1]){
            const bx=x+s*(tier?.29:.807),by=tier?1.236:.704
            const tint=[0xf83613,0x208754,0xffb912,0x129fc3,0xf85221][(Math.floor(j/2)+(s<0?2:0))%5]
            if(cheese){
              const hue=j<5?0x62bffa:0xffdf40
              if(s<0){
                groceries.tube(0xed7c09,bx,by+.12,pz,.336,.24,.336)
                groceries.tube(0xffcb57,bx,by+.248,pz,.343,.035,.343)
                groceries.tube(hue,bx,by+.263,pz,.222,.024,.222)
              }else{
                groceries.box(white,bx,by+.231,pz,.291,.481,.337)
                groceries.box(hue,bx,by+.196,pz,.31,.294,.345)
                groceries.box(white,bx,by+.485,pz,.23,.114,.328,0,0,.18)
                groceries.tube(blue,bx-.052,by+.561,pz,.127,.062,.127)
              }
            }else if(k===1){
              const h=.52+(j%3)*.035
              groceries.box(tint,bx,by+h/2,pz,.307,h,.351)
              groceries.box(white,bx+s*.155,by+h*.633,pz,.015,h*.373,.24)
              groceries.box(0x27254a,bx+s*.163,by+h*.684,pz,.012,.043,.19)
              groceries.box(j%3===0?scarlet:gold,bx,by+h,pz,.3,.016,.33)
              groceries.box(white,bx,by+h+.014,pz,.217,.024,.123,.12)
            }else{
              const bottle=(j<4||j>7)?0x184733:0x551728
              groceries.tube(bottle,bx,by+.268,pz,.3,.536,.3)
              groceries.tube(0xf9dda5,bx,by+.26,pz,.31,.242,.31)
              groceries.tube(0xb42b22,bx,by+.29,pz,.315,.054,.315)
              groceries.orb(bottle,bx,by+.535,pz,.3,.242,.3)
              groceries.tube(bottle,bx,by+.679,pz,.125,.203,.125)
              groceries.tube(j<5?gold:0xe52146,bx,by+.761,pz,.145,.116,.145)
            }
          }
        }
      }
    }
  }
  centres.forEach((x,i)=>rows.forEach((z,j)=>gondola(x,z,j*3+i)))

  // Continuous stainless-steel chillers ripple around the playing space.
  // Leave their fronts open so the icebox contents are visible from above.
  for(const s of [-1,1]){
    const z=s*9.39,y=s<0?1.57:.61
    box(navy,0,y*.46,z,37,y*.92,2.24)
    box(steel,0,y+.031,z,37,.1,2.14)
    box(white,0,y,z-s*1.011,37,.096,.142)
    box(s<0?scarlet:blue,0,y-.123,z-s*1.068,37,.148,.096)
    box(0x062b56,0,.136,z-s*1.18,37,.212,.08)
    box(0x64fcff,0,.236,z-s*1.21,37,.053,.085)
    for(let i=-8;i<=8;i++){
      const x=i*2.15
      box(0x132d47,x,y-.54,z-s*.921,2.05,.88,.12)
      box(0x355d81,x,y-.536,z-s*.993,1.94,.76,.045)
      if(s<0)for(let j=0;j<6;j++){
        const hue=colors[(i+9+Math.floor(j/3))%6]
        groceries.box(hue,x+(j-2.5)*.303,y-.576,z-s*1.03,.256,.518,.058)
        groceries.box(white,x+(j-2.5)*.303,y-.48,z-s*1.065,.199,.139,.016)
      }
      box(0x183955,x,y+.095,z,2.041,.166,1.927)
      for(const d of [-1,1]){
        box(0xadf4ff,x,y+.281,z+d*.891,2.07,.091,.087)
        box(steel,x+d*.98,y+.21,z,.136,.169,1.847)
      }
      box(white,x,y+.287,z,.083,.061,1.737)
      for(let j=0;j<6;j++){
        const tint=[0x287a98,0xb65437,0xc88425,0x316c61,0xaf4647]
        const hue=tint[(Math.floor((i+9)/2)+Math.floor(j/4))%5]
        const px=x+(j%2?1:-1)*.477,pz=z+(Math.floor(j/2)-1)*.539
        groceries.box(hue,px,y+.239,pz,.773,.146,.489)
        groceries.box(0xc8ddea,px-.101,y+.316,pz,.38,.012,.293)
        groceries.box(hue,px-.101,y+.327,pz,.292,.012,.084)
      }
      box(gold,x,y+.247,z-s*.995,.72,.098,.094)
      const chrome=0x456080
      for(const d of [-1,1])box(chrome,x+d*.168,y+.356,z,.061,.058,.667)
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
  const hours=texture(512,120,c=>{
    paint(c,'#f8c316',0,0,512,120)
    lettering(c,'OUVERTURE  8 H',256,100,99,'#132b46',464)
  })
  // Tiered front fascia with a string of bulbs above the fridge aisle.
  for(const s of [-1,1]){
    box(0x0d2752,0,s<0?1.65:.671,s*8.554,36.3,.32,.721)
    box(0xe41e29,0,s<0?1.84:.859,s*8.55,36.64,.125,.794)
    box(gold,0,s<0?1.934:.94,s*8.35,36.28,.074,.248)
    for(let i=-38;i<=38;i++)groceries.orb(0xfff8b3,i*.463,s<0?1.955:.968,s*8.349,.135,.122,.136)
  }
  for(const index of [-1,0,1]){
    const x=index*10.88,z=-8.66,y=2.396,w=index?4.92:6.64,h=index?1.135:1.393
    const a=-.838
    box(0x041d43,x,y-.112,z-.119,w+.26,.302,h+.287,0,pi/2+a)
    box(index?scarlet:gold,x,y-.039,z-.063,w+.178,.21,h+.147,0,pi/2+a)
    const plate=panel(index?hours:logo,x,y+.099,z+.08,w,h)
    plate.rotation.x=a
  }
  // Arched portals with backlit headers, one in each entry lane. The sign
  // is above the sliding panes when the camera travels through the queue.
  const gateMark=texture(768,109,c=>{
    paint(c,'#103566',0,0,768,109)
    lettering(c,'BIENVENUE À',189,83,73,'#fffada',321)
    c.translate(347,0);c.transform(1,0,-.17,1,20,0)
    lettering(c,'HYPER',159,87,87,'#fff5cd',221)
    paint(c,'#ea2b1d',285,6,78,97);lettering(c,'8',325,93,99,'#ffdb25',61)
    for(let i=0;i<5;i++)paint(c,'#ffaf1a',i*7,11,4,87)
  })
  // Entry turnstiles, sliding glass and conveyor tills.
  const doors=[]
  const glass=new T.MeshStandardMaterial({color:0x87ceeb,roughness:.22,transparent:true,opacity:.17,depthWrite:false})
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
      frame.box(scarlet,0,.901,0,.083,.098,1.36)
      frame.box(white,0,.964,0,.089,.033,1.36)
      frame.finish(false)
      doors.push({group,z,dir})
      box(navy,-16.65,1.04,z+dir*1.52,.38,2.08,.24)
      box(steel,-16.65,.17,z+dir*1.52,.5,.34,.33)
      box(gold,-16.65,.8,z+dir*1.52,.42,.19,.28)
      box(navy,-16.65,.96,z+dir*2.24,.19,1.92,1.28)
      box(0x7bb8d1,-16.65,1.03,z+dir*2.24,.21,1.46,1.04)
      box(scarlet,-16.65,.88,z+dir*2.24,.23,.17,1.27)
    }
    box(navy,-16.65,2.262,z,.51,.657,5.86)
    box(gold,-16.65,2.581,z,.557,.071,5.94)
    box(white,-16.65,2.607,z,.518,.032,5.84)
    box(scarlet,-16.65,1.964,z,.562,.076,5.841)
    const header=panel(gateMark,-16.388,2.271,z,3.92,.557)
    header.rotation.set(0,pi/2,0)
    for(const dir of [-1,1])for(let i=0;i<3;i++){
      const px=z+dir*(2.25+i*.222)
      box(gold,-16.38,2.29,px,.036,.362,.115)
    }
    const beacon=new T.Mesh(cube,led)
    beacon.scale.set(.435,.082,2.41);beacon.position.set(-16.65,2.652,z)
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
  // Parking apron. Separate batch so the whole forecourt can be frustum
  // culled together in the standard top view.
  const scenery=batch()
  const panorama=panel(mountains(rand),-32.8,11.26,0,78,24.38)
  panorama.rotation.set(0,pi/2,0)
  scenery.box(0x465d72,-28,-.102,0,9,.19,57)
  scenery.box(0x9caab5,-31.36,.108,0,2,.224,57)
  scenery.box(0xe4f6ff,-31.36,.262,0,2.1,.181,57)
  for(let i=-9;i<=9;i++){
    const z=i*3.23
    scenery.box(0xfffaf0,-26.91,.013,z,5.6,.02,.128)
    scenery.box(0xffd938,-29.47,.10,z+1,.235,.20,1.56)
  }
  for(const z of [-18.4,-12.1,-3.3,1.8,10.8,15.2]){
    const h=4.2+rand()*2.9
    scenery.tube(0x554331,-31.2,h/2,z,.33,h,.33)
    for(let i=0;i<5;i++){
      const d=(1.03-i*.133)*h*.55
      scenery.orb(0x0b6253,-31.2,h*(.35+.134*i),z,d,1.89,d)
      scenery.orb(0xdff4fd,-31.2,h*(.39+.134*i),z,d*.9,1.74,d*.91)
    }
  }
  for(const [i,tint] of [blue,scarlet,0xe6c595,0x29354a,0xffac20,0xfff9da,0xb40d2b,0x314d73].entries()){
    const x=-26.9,z=(i-3.5)*3.23
    // Chunky little hatchbacks with skiboxes and blue-edged number plates.
    scenery.box(0x1d2c3b,x,.417,z,4.14,.287,1.926)
    scenery.box(tint,x,.776,z,4.08,.676,1.986)
    scenery.box(tint,x-.193,1.202,z,2.49,.861,1.85)
    scenery.box(0x12304d,x-.144,1.323,z,2.54,.56,1.914)
    scenery.box(0x4583a1,x+1.123,1.319,z,.13,.561,1.788,0,0,.373)
    scenery.box(tint,x-.297,1.612,z,2.355,.138,1.881)
    scenery.box(0x263646,x+2.057,.699,z,.079,.394,.91)
    scenery.box(0xffffff,x+2.117,.51,z,.04,.176,.784)
    if(i%3===0)scenery.orb(0x384556,x-.062,1.887,z,2.16,.65,.945)
    for(const s of [-1,1]){
      scenery.box(tint,x-.193,1.306,z+s*.966,.091,.545,.044)
      scenery.box(tint,x+.873,1.244,z+s*1.07,.227,.157,.246)
      scenery.box(0xfff2b9,x+2.064,.904,z+s*.693,.127,.225,.517)
      scenery.box(blue,x+2.131,.51,z+s*.351,.027,.169,.074)
      scenery.box(0xfa2521,x-2.064,.925,z+s*.693,.16,.319,.41)
      for(const d of [-1,1]){
        scenery.tube(ink,x+d*1.283,.397,z+s*.956,.78,.297,.78,0,pi/2)
        scenery.tube(0xb7cdd3,x+d*1.283,.397,z+s*1.116,.481,.059,.481,0,pi/2)
      }
    }
  }
  scenery.finish(false)
  const parking=texture(256,322,c=>{
    paint(c,'#192639',0,0,256,322);paint(c,'#fcfcfc',4,4,248,314)
    paint(c,'#1160b8',14,14,228,228);lettering(c,'P',127,210,198,'#ffffff',184)
    lettering(c,'CHAMONIX',128,300,58,'#0b3153',214)
  })
  for(const z of [-9.66,0,9.66]){
    const sign=panel(parking,-23.66,3.051,z,1.634,2.064)
    sign.rotation.set(0,pi/2,0)
    box(steel,-23.795,1.685,z,.107,3.37,.107)
    box(navy,-23.754,3.051,z,.139,2.055,1.62)
  }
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
  }),-15.29,.039,.232,2.093,.736)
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
    // Double ribbon trim, backlit edge and round price-light housings.
    for(const s of [-1,1]){
      const pz=z+1.938*s
      box(navy,x,.26,pz,2.954,.249,.063)
      box(hue,x,.248,pz+s*.028,2.91,.168,.026)
      for(let j=-4;j<=4;j++)groceries.orb(kind?0x9fffff:0xffe26e,x+j*.31,.249,pz+s*.051,.089,.085,.064)
      box(steel,17.296,1.094,z+1.816*s,.165,2.166,.177)
      box(hue,17.296,2.167,z+1.816*s,.22,.266,.24)
      box(kind?0x9fffff:0xffe26e,17.296,2.314,z+1.816*s,.228,.076,.246)
    }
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
    racks.push({products,sign:panel(poster(kind),x,2.16,z-1.9,3.636,1.598,true),z,
      counts:draws.map(m=>({mesh:m,per:m.count/STOCK}))})
  }
  staticSet.finish()
  groceries.finish(false)
  function resize(portrait){
    for(const {sign,x,z} of markers){
      sign.rotation.set(-1.04,portrait?-pi/2:0,0,'YXZ')
      sign.position.set(x,2.036,portrait?z+.43:z-.25)
      sign.scale.set(portrait?2.45:1.961,portrait?.913:.737,1)
    }
    for(const {products,sign,z} of racks){
      sign.rotation.set(-.98,portrait?-pi/2:0,0,'YXZ')
      sign.position.set(portrait?17.06:15.727,portrait?2.63:2.489,portrait?z:z-1.96)
      products.rotation.y=portrait?-pi/2:-.092
      products.scale.set(portrait?1.265:1,1,portrait ? .91 : 1)
    }
    exit.position.set(portrait?-15.91:-15.287,.039,portrait?0:.194)
    exit.scale.set(portrait?2.387:2.069,.731,1)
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
