import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const {sin,cos,PI}=Math,tau=PI*2
const gold=0xffb336,brass=0xb36a18,sun=0xffe994,cream=0xffedc4,white=0xfffcf4
const red=0xe91834,wine=0x8c0924,leaf=0x207446,ink=0x30222b,cocoa=0x602717
const pos=a=>new T.Vector3(...a),zero=[0,0,0],upright=[-PI/2,0,0]
const sides=[-1,1]
const atlasSize=1536,tile=atlasSize/4,margin=7

// The two shelves of preserves and the sweet wrappers share their printing plate.
// The last patch stays white, including at the coarse mip levels used on the street.
function atlas(){
  const sheet=document.createElement('canvas')
  sheet.width=sheet.height=atlasSize
  const p=sheet.getContext('2d')
  p.fillStyle='white';p.fillRect(0,0,atlasSize,atlasSize)
  const tan='#ffc962',paper='#fff3ce',green='#06453d',ruby='#a5092b',brown='#48201b'
  const labels=[
    [paper,green,'CUVÉE DES AÎNÉS','VIN','PÉTILLANT','BRUT   •   75 CL'],
    ['#fcdfb3','#762228','MAISON DUMONT','RILLETTES','DU MANS','PUR PORC    •    180 G'],
    ['#18273a','#ffce6b','LES DÉLICES','PÂTES','À LA TRUFFE','TRADITION    •    250 G'],
    [ruby,paper,'MAISON DU NORD','BISCUITS','DE NOËL','PUR BEURRE   •   250 G'],
    [paper,ruby,'LE VERGER','CONFITURE','DE FRAISES','FRUITS DE FRANCE'],
    ['#153c58',paper,'LES FÊTES','CHOCOLAT','NOIR','72 % DE CACAO'],
    ['#fff0c1',brown,'LE RUCHER','MIEL','DES ALPES','RÉCOLTÉ EN FRANCE'],
    [green,'#fdde85','L’ATELIER','PAIN','D’ÉPICES','ORANGE & CANNELLE'],
    [ruby,tan,'FÊTES','BRUT','✦',''],
    ['#541535','#ffe797','MAISON DU PÉRIGORD','FOIE GRAS','150 g','DE CANARD  •  FRANCE']
  ]
  function fill(color,x,y,w,h){p.fillStyle=color;p.fillRect(x,y,w,h)}
  function oval(x,y,r,h,angle,color){
    p.fillStyle=color;p.beginPath();p.ellipse(x,y,r,h,angle,0,tau);p.fill()
  }
  for(const [id,entry] of labels.entries()){
    p.save()
    p.translate(id%4*tile+margin,Math.floor(id/4)*tile+margin)
    p.scale((tile-margin*2)/400,(tile-margin*2)/400)
    const [bg,fg,brand,title,sub,footer]=entry
    const accent=[ruby,ruby,'#d7ad5f',tan,green,tan,ruby,tan,tan,tan][id]
    fill(bg,-4,-4,408,408)
    const gloss=p.createLinearGradient(0,0,80,400)
    gloss.addColorStop(0,'#ffffff2e');gloss.addColorStop(.4,'#ffffff03');gloss.addColorStop(1,'#48211326')
    fill(gloss,0,0,400,400)
    for(const n of [10,19]){
      p.strokeStyle=n===10?accent:fg;p.lineWidth=n===10?7:2
      p.beginPath();p.roundRect(n,n,400-2*n,400-2*n,14);p.stroke()
    }
    const text=(s,y,size,color=fg,w=344,face='Georgia,serif')=>{
      p.fillStyle=color;p.textAlign='center';p.font='bold '+size+'px '+face
      p.fillText(s,200,y,w)
    }
    for(const s of sides){
      p.save();p.translate(200,88);p.scale(s,1)
      for(let i=0;i<5;i++){
        const x=27+i*14,y=15-i*i*1.35
        oval(x,y,10,3,-.6-i*.1,accent)
        oval(x+3,y+7,9,2.7,.3-i*.15,accent)
      }
      p.restore()
      fill(accent,200+s*81-52,306,104,2)
      for(const j of sides)for(let k=0;k<4;k++){
        const x=200+s*(167-k*4),y=202+j*(167-k*4)
        oval(x,y,8-k,3,.75*s*j,accent)
      }
    }
    text(brand,60,27,fg,306,'Arial,sans-serif')
    text('✦',120,46,accent)
    text(title,210,id===9?108:93,fg,343)
    text(sub,281,id===9?85:61,id===9?'#fff5cd':accent,340,'Arial,sans-serif')
    text('◆',314,19,accent)
    text(footer,359,23,fg,307,'Arial,sans-serif')
    p.restore()
  }
  // Cotton gingham on the jam lid, peppermint stripes, crinkled wine foil.
  for(let id=10;id<=13;id++){
    p.save();p.translate(id%4*tile,Math.floor(id/4)*tile)
    p.beginPath();p.rect(0,0,tile,tile);p.clip()
    let seed=154
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    if(id===10){
      fill('#fffae7',0,0,tile,tile)
      for(let i=0;i<10;i++){
        fill('#d5102daf',i*40,0,20,tile)
        fill('#d5102daf',0,i*40,tile,20)
      }
    }else if(id===11){
      fill('#fffdf3',0,0,tile,tile)
      const w=(tile-margin*2)/6
      for(let i=-6;i<8;i++){
        const x=margin+w*i
        p.fillStyle='#ed1033';p.beginPath()
        for(const [u,v] of [[0,0],[.44,0],[5.44,1],[5,1]])p.lineTo(x+u*w,margin+v*(tile-2*margin))
        p.fill()
      }
    }else if(id===12){
      fill('#ffc456',0,0,tile,tile)
      for(let i=0;i<1200;i++){
        p.save();p.translate(rand()*tile,rand()*tile);p.rotate(rand()*1.7)
        fill(rand()>.5?'#fff5b34d':'#64260340',-2,0,1.35,6+rand()*35);p.restore()
      }
    }else{
      fill('#55291c',0,0,tile,tile)
      for(let i=0;i<85;i++){
        p.strokeStyle=rand()>.42?'#2409036a':'#d18b565e'
        p.lineWidth=1+rand()*10;p.beginPath()
        const y=rand()*tile
        p.moveTo(0,y);p.bezierCurveTo(100,y-15,200,y+18,tile,y);p.stroke()
      }
    }
    p.restore()
  }
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace
  return map
}

// Build indexed meshes with the colour, glaze and metal content of each surface
// baked into vertices. A complete item, even a plate of food, takes one draw.
class Pastry {
  constructor(hd){this.hd=hd}
  vertices=[]; normals=[]; colors=[]; tex=[]; finish=[]; indices=[]
  add(g,color,at=zero,rotation=null,label=15,gloss=.51,metal=0){
    if(rotation?.isQuaternion)g.applyQuaternion(rotation)
    else if(rotation)g.rotateZ(rotation[2]).rotateX(rotation[0]).rotateY(rotation[1])
    const {position:p,normal:n,uv}=g.attributes,offset=this.vertices.length/3
    const c=new T.Color(color)
    if(color===gold||color===brass||color===sun){gloss=.27;metal=.43}
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ny=n.getY(i)
      this.vertices.push(x+at[0],y+at[1],z+at[2])
      this.normals.push(n.getX(i),ny,n.getZ(i))
      const ao=.93+.08*ny+.24*Math.min(0,ny)
      this.colors.push(c.r*ao,c.g*ao,c.b*ao)
      this.finish.push(gloss,metal)
      const u=label===15?.5:uv.getX(i),v=label===15?.5:uv.getY(i)
      this.tex.push(((label%4)*tile+margin+u*(tile-margin*2))/atlasSize,
        1-(Math.floor(label/4)*tile+margin+(1-v)*(tile-margin*2))/atlasSize)
    }
    const ix=g.index?.array
    for(let i=0;i<(ix?.length??p.count);i++)this.indices.push(offset+(ix?ix[i]:i))
    g.dispose()
  }
  egg(color,x,y,z,w,h=w,d=w,rot=null,n=10,gloss=.48){
    if(this.hd)n=Math.ceil(n*1.55)
    this.add(new T.SphereGeometry(1,n,Math.max(5,n*.6|0)).scale(w,h,d),color,[x,y,z],rot,15,gloss)
  }
  box(c,x,y,z,w,h,d,r=0,rot=null){
    this.add(r?new RoundedBoxGeometry(w,h,d,this.hd?3:2,r):new T.BoxGeometry(w,h,d),c,[x,y,z],rot)
  }
  cylinder(c,r,y,h,n=36,x=0,z=0,gloss=.48){
    this.add(new T.CylinderGeometry(r,r,h,this.hd?2*n:n),c,[x,y,z],null,15,gloss)
  }
  profile(c,rows,n=40,rot=null,at=zero,gloss=.37,label=15){
    this.add(new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),this.hd?2*n:n),c,at,rot,label,gloss)
  }
  loop(c,r,y,d,at=[0,y,0],rot=upright,n=36){
    this.add(new T.TorusGeometry(r,d,this.hd?9:6,this.hd?Math.ceil(n*1.6):n),c,at,rot)
  }
  band(id,r,y,h,arc,n=36){
    this.add(new T.LatheGeometry([new T.Vector2(r,-h/2),new T.Vector2(r,h/2)],this.hd?2*n:n,-arc/2,arc),0xffffff,[0,y,0],null,id)
  }
  label(id,x,y,z,w,h,rot=null){this.add(new T.PlaneGeometry(w,h),0xffffff,[x,y,z],rot,id)}
  tube(c,points,d,steps=12,sides=7,label=15){
    this.add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(pos)),this.hd?steps*2:steps,d,this.hd?sides+2:sides),c,zero,null,label,.32)
  }
  bake(){
    const geo=new T.BufferGeometry()
    for(const [name,arr,size] of [['position',this.vertices,3],['normal',this.normals,3],['color',this.colors,3],['uv',this.tex,2],['glaze',this.finish,2]])
      geo.setAttribute(name,new T.Float32BufferAttribute(arr,size))
    geo.setIndex(this.indices)
    geo.computeBoundingBox()
    const {min,max}=geo.boundingBox
    const size=geo.boundingBox.getSize(new T.Vector3())
    geo.translate(-(min.x+max.x)/2,-min.y,-(min.z+max.z)/2)
    const f=1/Math.max(size.x,size.y,size.z)
    geo.scale(f,f,f)
    return geo
  }
}

function bubbles(b){
  b.profile(0x14472f,[[0,0],[0,.117],[.005,.13],[.015,.141],[.032,.145],[.502,.145],[.54,.142],[.574,.134],[.605,.12],[.644,.097],[.675,.075],[.709,.059],[.75,.051],[.85,.044],[.92,.043],[.98,.039],[.98,0]],56,null,zero,.16)
  b.profile(0x08281b,[[.012,.138],[.017,.144],[.043,.146],[.049,.145]],56)
  b.band(0,.146,.299,.25,2.34)
  for(const y of [.158,.44])b.cylinder(gold,.1462,y,.006,48)
  for(const s of sides){
    const path=[[s*.119,.487,.085],[s*.119,.53,.084],[s*.108,.577,.076],[s*.091,.61,.077],[s*.063,.668,.05]]
    b.tube(s===1?0x3f9963:0x9bd59f,path,s===1?.003:.0045)
    b.egg(0x76bd7d,s*.122,.095,.08,.003,.037,.003)
  }
  b.profile(0xffffff,[[.678,.073],[.684,.074],[.722,.058],[.785,.051],[.873,.046],[.925,.048],[.93,.057],[.946,.06],[.957,.056],[.98,.054],[.995,.047],[1,.035],[1,0]],48,null,zero,.27,12)
  b.loop(brass,.073,.683,.003)
  b.loop(gold,.058,.948,.003)
  b.profile(wine,[[.719,.06],[.804,.053]],40)
  b.band(8,.061,.759,.078,2.25)
  b.loop(gold,.06,.718,.003)
  b.loop(sun,.054,.805,.002)
  if(b.hd){
    // Gilded ferrules and twisted wire cage around the cork.
    b.loop(brass,.052,.933,.0019)
    b.loop(sun,.054,.961,.0018)
    b.loop(brass,.049,.991,.0017)
    for(let i=0;i<5;i++){
      const a=i*tau/5+.39
      const path=[[.929,.057],[.947,.061],[.967,.056],[.989,.052],[.998,.043],[1,.029]]
      b.tube(brass,path.map(([y,r])=>[sin(a)*r,y,cos(a)*r]),.0017,7,5)
    }
    b.loop(gold,.1455,.436,.002)
    b.loop(gold,.1455,.163,.002)
    for(let i=0;i<28;i++){
      const a=tau*i/28
      b.box(0x235634,sin(a)*.144,.032,cos(a)*.144,.003,.018,.006,0,[0,a,0])
    }
  }
}

function jar(b,id){
  const meat=id===1,jam=id===4
  const r=meat?.495:jam?.375:.402,h=meat?.856:1
  const content=meat?0xb97250:jam?0xa80927:0xf29109
  const shade=meat?0x7d3623:jam?0x570b26:0xb75002
  b.profile(content,[[0,0],[0,r*.86],[.036,r*.956],[.09,r],[h-.247,r],[h-.195,r*.95],[h-.151,r*.83],[h-.082,r*.83],[h-.082,0]],jam?44:36,null,zero,.21)
  b.loop(shade,r*.93,.04,.019)
  b.loop(0xf6d8a6,r*.974,.068,.011)
  b.band(id,r+.004,(h-.126)*.5,h-.437,2.46)
  for(const s of sides){
    const x=r*sin(1.40*s),z=r*cos(1.40*s)
    b.egg(0xffddb5,x,.32,z,.009,.176,.01)
    b.egg(0xffedca,x,.54,z,.011,.024,.01)
  }
  for(let j=0;j<68;j++){
    const a=2.4*j,y=.12+(h-.42)*((j*13%67)/67)
    if(Math.cos(a)>.28)continue
    b.egg(j%3?shade:meat?0xeabba0:jam?0xff3d53:0xffe14e,sin(a)*(r-.017),y,cos(a)*(r-.017),.029,.014,.025,[0,0,a],6)
  }
  const lid=jam?red:meat?wine:gold,lr=meat?.492:r*.954
  b.cylinder(ink,lr*.983,h-.115,.026)
  b.cylinder(lid,lr,h-.067,.107)
  b.loop(gold,lr-.004,h-.111,.009)
  b.loop(lid,lr-.01,h-.014,.014)
  b.cylinder(lid,lr-.01,h-.011,.021)
  if(jam){
    b.band(10,lr+.002,h-.063,.09,tau)
    b.add(new T.CircleGeometry(lr-.005,b.hd?72:36),0xffffff,[0,h+.001,0],upright,10)
  }else{
    const ridges=b.hd?76:44
    for(let j=0;j<ridges;j++){
      const a=j*tau/ridges
      b.box(lid,lr*sin(a),h-.059,lr*cos(a),.018,.063,.01,0,[0,a,0])
    }
  }
  if(b.hd){
    b.loop(0xfce6b8,r*.947,.041,.006)
    b.loop(0xefb86e,r*.996,.106,.005)
    b.loop(shade,r*.995,h-.244,.008)
    b.loop(0xffddb5,r*.95,h-.197,.006)
    b.loop(sun,lr-.013,h-.091,.007)
  }
  b.loop(gold,lr*.864,h,.006)
  b.cylinder(meat?wine:cream,lr*.615,h+.001,.005)
  b.loop(meat?gold:brass,lr*.616,h+.005,.008)
  b.label(id,0,h+.007,0,lr*.886,lr*.886,upright)
}

function truffles(b){
  // Folds of the gusseted bag are pinched into two heat-sealed strips.
  const teal=0x14324d
  const rows=[[0,.337,.135],[.047,.344,.17],[.115,.349,.178],[.644,.347,.167],[.768,.32,.151],[.869,.327,.072],[.93,.336,.016],[.956,.347,.008],[.999,.347,.008]]
  for(const s of sides){
    const verts=[],ix=[],uv=[]
    const n=b.hd?48:24
    for(const [j,[y,w,d]] of rows.entries())for(let i=0;i<=n;i++){
      const u=i/n,x=2*u-1
      const crinkle=.011*Math.sin(x*22+j*.85)+.005*Math.sin(x*36+j*.53)
      verts.push(x*w,y+(j===8?.011*(i%2):0),s*d*(1-.98*Math.pow(x,8))+crinkle)
      uv.push(u,y)
      if(j&&i){
        const p=j*(n+1)+i,q=p-n-1
        if(s===1)ix.push(q-1,q,p-1,q,p,p-1)
        else ix.push(q-1,p-1,q,q,p-1,p)
      }
    }
    const foil=new T.BufferGeometry()
    foil.setAttribute('position',new T.Float32BufferAttribute(verts,3))
    foil.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    foil.setIndex(ix);foil.computeVertexNormals()
    b.add(foil,teal,zero,null,15,.3)
  }
  if(b.hd){
    for(let i=0;i<36;i++){
      b.box(0x22394b,(i-17.5)*.0185,.971,.016,.005,.024,.004)
    }
    for(const s of sides)b.box(0xc89144,s*.27,.326,.208,.008,.428,.016,.004)
  }
  b.box(gold,0,.936,.021,.686,.018,.019)
  b.box(brass,0,.902,.045,.667,.012,.014)
  b.box(gold,0,.057,.18,.611,.017,.024)
  b.box(0xb46713,0,.327,.166,.527,.458,.082,.04)
  for(let ix=0;ix<4;ix++)for(let iy=0;iy<3;iy++){
    const x=(ix-1.5)*.117,y=.187+iy*.136
    const a=ix+iy*4,theta=sin(a)*.41+.34
    const rot=[-.28,.13*cos(a),theta]
    const c=a%2?0xf9ac23:0xffcb45
    b.profile(c,[[-.072,.022],[-.072,.04],[.073,.04],[.073,.022],[-.072,.022]],10,rot,[x,y,.216])
    b.egg(0x9a4411,x-.055*sin(theta),y+.055*cos(theta),.202,.021,.017,.021)
    for(const s of sides){
      const offset=s*.016
      const cx=x+offset*cos(theta),cy=y+offset*sin(theta)
      b.box(s===1?0xffdb5b:0xec8d0d,cx,cy+.009,.251,.008,.123,.006,0,rot)
    }
  }
  b.box(teal,0,.688,.207,.639,.345,.056,.021)
  b.label(2,0,.686,.236,.625,.334)
  for(const s of sides)b.tube(0xffe6a3,[[.274*s,.104,.192],[.272*s,.383,.216],[.281*s,.5,.195]],.005,6)
  b.label(2,0,.433,-.2,.53,.355,[0,PI,0])
}

function holly(b,x,y,z,size=1,angle=0){
  for(const s of sides){
    const a=angle+s*.94
    for(let i=0;i<3;i++){
      const d=(.06+i*.056)*size
      b.egg(i===1?leaf:0x368342,x+sin(a)*d,y+.019*size,z+cos(a)*d,(.068-i*.011)*size,.024*size,.074*size,[0,a,.13])
    }
    b.tube(0x94bd51,[[x,y+.042*size,z],[x+.164*sin(a)*size,y+.044*size,z+.164*cos(a)*size]],.004*size,2,4)
  }
  for(const [dx,dz] of [[.038,-.012],[-.038,-.018],[0,.044]])b.egg(red,x+dx*size,y+.055*size,z+dz*size,.042*size,.044*size,.042*size,null,9,.21)
}
function biscuits(b){
  const teal=0x0b6252
  b.cylinder(wine,.484,.22,.416,56)
  b.loop(brass,.482,.017,.017)
  for(let i=0;i<34;i++){
    const a=i*tau/34
    for(const y of [.088,.304])b.egg(i%2?gold:cream,.485*sin(a),y,.485*cos(a),.012,.013,.012,null,6)
  }
  for(const a of [-.5,.5]){
    b.loop(gold,.484,.196+a*.281,.008)
    b.loop(sun,.484,.196+a*.248,.004)
  }
  b.band(3,.489,.198,.267,1.58)
  for(const s of sides){
    const a=s*1.235
    for(let i=0;i<3;i++){
      const y=.165+.045*i
      b.add(new T.ConeGeometry(.085-i*.012,.081,6),teal,[.486*sin(a),y,.486*cos(a)])
    }
    b.egg(gold,.491*sin(a),.302,.491*cos(a),.02)
  }
  b.cylinder(0x167568,.488,.445,.087,56)
  b.loop(gold,.487,.405,.011)
  b.loop(sun,.487,.479,.013)
  b.cylinder(red,.424,.489,.009,48)
  b.loop(brass,.423,.498,.009)
  b.loop(gold,.399,.497,.004)
  b.label(3,0,.496,0,.61,.452,upright)
  for(let i=0;i<22;i++){
    const a=i*tau/22
    b.egg(i%2?gold:cream,.455*sin(a),.491,.455*cos(a),.026,.009,.014,[0,a,0],8)
  }
  holly(b,0,.501,-.284,.57,PI)
}
function chocolate(b){
  b.box(0x421613,0,.494,0,.54,.974,.09,.019)
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    const x=(i-1)*.178,y=.729+j*.17
    b.box(cocoa,x,y,.048,.166,.161,.064,.019)
    b.box(0x743121,x,y,.079,.12,.117,.012,.005)
    b.box(0x4f1c15,x,y,.085,.109,.106,.007,.003)
    b.egg(0x7d3420,x,y,.091,.022,.042,.006,[0,0,.57],9)
    b.box(0x4e1b14,x,y,.098,.005,.066,.002,0,[0,0,.57])
  }
  b.box(gold,0,.523,0,.56,.336,.166,.015)
  for(let i=0;i<9;i++){
    const a=sin(i*11)
    b.box(i%2?gold:brass,(i-4)*.06,.676+.026*a,.093,.081,.089,.009,0,[0,0,a*.33])
  }
  if(b.hd)for(let i=-6;i<=6;i++){
    const t=i*.04
    b.box(i%2?sun:brass,t,.675+.021*sin(i*1.54),.101,.004,.079,.005,0,[0,0,.41*cos(i)])
  }
  b.box(0x143750,0,.315,0,.573,.63,.184,.018)
  b.label(5,0,.313,.094,.544,.562)
  b.box(gold,0,.611,.093,.56,.012,.01)
  b.box(brass,0,.019,.093,.55,.013,.012)
}
function gingerbread(b){
  let seed=706
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const crust=0x8c3415
  b.box(crust,0,.216,0,.968,.431,.543,.089)
  b.egg(0x9e451d,0,.377,0,.472,.144,.25,null,21)
  for(const s of sides){
    b.box(0xbc5f22,s*.46,.219,0,.057,.379,.465,.026)
    for(let i=0;i<45;i++){
      const y=.049+.33*rand(),z=(rand()-.5)*.417
      b.egg(i%3?0x85350e:0xf5ab51,s*.49,y,z,.005,.003+rand()*.009,.004+.009*rand(),null,6)
    }
  }
  for(let i=0;i<36;i++){
    const x=.81*(rand()-.5),z=.355*(rand()-.5)
    b.egg(i%3===0?0xc86312:cream,x,.378+.146*Math.sqrt(Math.max(.16,1-x*x/.224-z*z/.063)),z,.031,.013,.016,[0,i,0],7)
  }
  if(b.hd){
    for(const s of sides){
      b.box(brass,s*.181,.249,0,.006,.497,.566,.003)
      b.box(sun,s*.166,.25,.281,.005,.461,.006)
      for(let j=0;j<14;j++){
        const a=.179+j*.012
        b.egg(0xc05416,s*a,.41+.046*sin(j*.7),.134+.027*cos(j*1.14),.018,.014,.014,null,7)
      }
    }
  }
  b.box(0x165740,0,.25,0,.38,.523,.563,.052)
  b.box(gold,0,.267,0,.08,.54,.568,.012)
  b.label(7,0,.248,.291,.505,.313)
  b.label(7,0,.542,0,.369,.323,upright)
  b.label(7,0,.244,-.289,.492,.306,[0,PI,0])
}
function foieGras(b){
  b.profile(gold,[[.02,0],[.02,.475],[.048,.484],[.066,.468],[.642,.468],[.657,.482],[.679,.478],[.679,0]],60,null,zero,.23)
  b.band(9,.471,.343,.509,2.38)
  for(const a of [-1.25,1.25]){
    const x=.47*sin(a),z=.47*cos(a)
    for(let i=0;i<6;i++)b.egg(sun,x,.142+i*.081,z,.007,.013,.008)
    b.box(sun,.47*sin(a*1.1),.341,.47*cos(a*1.1),.013,.493,.009,0,[0,a*1.1,0])
  }
  for(const s of sides){
    const y=.35+s*.327
    b.loop(brass,.481,y,.019,[0,y,0],upright,60)
    b.loop(gold,.481,y+.003,.017,[0,y+.003,0],upright,60)
    b.loop(sun,.469,.35+s*.281,.005,[0,.35+s*.281,0],upright,60)
  }
  if(b.hd){
    b.loop(sun,.471,.075,.005)
    b.loop(brass,.471,.61,.006)
    b.loop(brass,.471,.596,.003)
    b.loop(sun,.471,.641,.003)
    for(let i=0;i<33;i++){
      const a=1.42+i*(tau-2.84)/32
      b.box(i%2?brass:sun,sin(a)*.468,.344,cos(a)*.468,.006,.381,.004,0,[0,a,0])
    }
  }
  b.cylinder(0x631637,.409,.682,.009,60)
  b.loop(brass,.43,.69,.006)
  b.loop(sun,.397,.689,.006)
  b.label(9,0,.689,0,.622,.434,upright)
  for(const s of sides){
    b.egg(gold,0,.691,.302*s,.033,.007,.033)
    for(let i=1;i<=5;i++)for(const d of sides){
      const a=i*.142
      b.egg(sun,d*.312*sin(a),.691,s*.312*cos(a),.018,.006,.008,[0,.3*s*d,0])
    }
  }
}

const forms=[
  bubbles,b=>jar(b,1),truffles,biscuits,b=>jar(b,4),chocolate,b=>jar(b,6),gingerbread,
  sweet,lollipop,sugarCane,log,turkey,cheese,croissant,cake,
  foieGras
]

// The packing shots fill the screen. The same models can be collected by the
// dozen in the street with their small raised seams, wire and beads omitted.
export function createFestins(hd=true){
  const map=atlas(),cache=new Map()
  const mat=new T.MeshStandardMaterial({map,vertexColors:true,roughness:1,metalness:1})
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec2 glaze; varying vec2 vGlaze;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vGlaze=glaze;')
    shader.fragmentShader='varying vec2 vGlaze;\n'+shader.fragmentShader
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor*=vGlaze.x;')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor*=vGlaze.y;')
  }
  function food(id){
    if(!forms[id])throw new RangeError('Gourmandise inconnue '+id)
    if(!cache.has(id)){
      const b=new Pastry(hd&&(id<8||id===16))
      forms[id](b)
      cache.set(id,b.bake())
    }
    const root=new T.Group(),mesh=new T.Mesh(cache.get(id),mat)
    mesh.castShadow=mesh.receiveShadow=true
    root.add(mesh)
    return root
  }
  return {food,dispose(){
    for(const g of cache.values())g.dispose()
    cache.clear();mat.dispose();map.dispose()
  }}
}

// A pleated wrapper drawn as a twisted surface of revolution. The front and
// back of the folds are both closed so that the ends can be seen as it rolls.
function sweet(b){
  const body=new T.SphereGeometry(1,36,22)
  const uv=body.attributes.uv
  for(let i=0;i<uv.count;i++){
    const u=uv.getX(i),v=uv.getY(i)
    uv.setXY(i,u,.5+.28*(v-.5))
  }
  b.add(body.scale(.205,.277,.205).rotateZ(-PI/2),white,zero,null,11,.17)
  for(const s of sides){
    const verts=[],ix=[],uv=[]
    for(let i=0;i<=6;i++)for(let j=0;j<=32;j++){
      const u=i/6,a=tau*j/32,d=u*.24+.252
      const r=.036+u*(.128+.038*cos(a*8))
      const q=a+1.6*u
      verts.push(s*(d+.015*sin(8*a)*u*u),r*sin(q),r*cos(q));uv.push(u,j/32)
      if(i&&j){
        const k=i*33+j
        ix.push(k,k-1,k-34,k-34,k-33,k,k,k-33,k-34,k-34,k-1,k)
      }
    }
    const foil=new T.BufferGeometry()
    foil.setAttribute('position',new T.Float32BufferAttribute(verts,3))
    foil.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    foil.setIndex(ix);foil.computeVertexNormals()
    // Give both sides the same glossy colour and retain a cylindrical normal.
    const n=foil.attributes.normal
    for(let i=0;i<n.count;i++){
      const a=i%33*tau/32+1.6*Math.floor(i/33)/6
      n.setXYZ(i,-s*.6,.8*sin(a),.8*cos(a))
    }
    b.add(foil,red,zero,null,15,.19,.09)
    b.loop(gold,0.07,0,.017,[.289*s,0,0],[0,PI/2,0],18)
    for(let i=0;i<4;i++){
      const points=[]
      for(let j=0;j<=5;j++){
        const d=j/5,a=i*PI/2+1.6*d
        points.push([s*(d*.238+.252),(.036+d*.169)*sin(a),(.036+d*.169)*cos(a)])
      }
      b.tube(sun,points,.004,6,4)
    }
  }
}

function bow(b,x,y,z,size=1){
  const r=size
  for(const s of sides){
    b.egg(wine,x+s*.068*r,y-.005*r,z,.076*r,.043*r,.024*r,[0,0,s*.3])
    b.egg(red,x+s*.068*r,y+.011*r,z+.014*r,.068*r,.04*r,.022*r,[0,0,s*.3])
    b.egg(wine,x+s*.082*r,y+.017*r,z+.03*r,.037*r,.016*r,.01*r,[0,0,s*.3])
    b.box(red,x+.046*s*r,y-.069*r,z,.037*r,.147*r,.012*r,0,[0,0,.55*s])
    b.box(gold,x+.074*s*r,y-.118*r,z+.007*r,.04*r,.009*r,.006*r,0,[0,0,.55*s])
  }
  b.egg(gold,x,y,z+.03*r,.041*r,.038*r,.039*r)
}

function lollipop(b){
  b.cylinder(0xdeb383,.019,.296,.592,12)
  b.cylinder(cream,.02,.236,.436,12)
  b.egg(cream,0,.018,0,.02,.018,.02)
  const z=.021
  b.add(new T.CylinderGeometry(.278,.278,.079,48).rotateX(PI/2),red,[0,.705,0])
  for(const [color,phase] of [[cream,0],[red,2*PI/3],[0x11ac7b,4*PI/3]]){
    const path=[]
    for(let j=0;j<68;j++){
      const u=j/67,a=phase+tau*1.6*u,r=.013+.256*u
      path.push([cos(a)*r,.705+sin(a)*r,z])
    }
    b.tube(color,path,.031,64,9)
    b.egg(color,...path[67],.031)
    const back=path.map(([x,y,d])=>[x,y,-d])
    b.tube(color,back,.03,40,6)
  }
  b.loop(red,.276,.705,.022,[0,.705,0],[0,0,0],48)
  b.egg(cream,0,.705,.018,.046,.046,.044)
  bow(b,0,.412,.016,.95)
}

function sugarCane(b){
  const points=[]
  for(let i=0;i<=4;i++)points.push([-.166,.056+i*.177,0])
  for(let i=1;i<=16;i++){
    const a=PI*i/16
    points.push([-.166*cos(a),.764+.166*sin(a),0])
  }
  points.push([.166,.717,0])
  const geo=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(pos)),88,.055,16)
  const uv=geo.attributes.uv
  for(let i=0;i<uv.count;i++){
    const u=uv.getX(i),v=uv.getY(i)
    uv.setXY(i,.15+v/3,1-u)
  }
  b.add(geo,white,zero,null,11,.2)
  for(const q of [points[0],points.at(-1)]){
    b.cylinder(red,.0555,q[1],.021,16,q[0])
    b.egg(red,q[0],q[1]-.009,0,.054,.047,.054,null,16,.21)
  }
  bow(b,-.166,.517,.049,1.15)
}

function log(b){
  b.box(cream,0,.023,0,1,.046,.603,.022)
  b.box(brass,0,.031,0,.992,.016,.616,.007)
  const axis=[0,0,-PI/2]
  const bark=new T.CylinderGeometry(.235,.235,.844,32,1,true).rotateZ(-PI/2)
  const uv=bark.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getY(i),uv.getX(i))
  b.add(bark,white,[0,.276,0],null,13)
  for(let i=0;i<28;i++){
    const path=[]
    for(let j=0;j<6;j++){
      const a=i*tau/28+.024*sin(i+j*3)
      path.push([-.423+.169*j,.276+.23*cos(a),.23*sin(a)])
    }
    b.tube(i%3?0x572117:0x863622,path,.014,7,5)
  }
  for(const s of sides){
    b.add(new T.CylinderGeometry(.232,.232,.023,32),cocoa,[s*.425,.276,0],axis)
    b.add(new T.CylinderGeometry(.208,.208,.021,32),0xaf6235,[s*.431,.276,0],axis)
    const path=[]
    for(let i=0;i<72;i++){
      const u=i/71,r=.017+.171*u
      path.push([.443*s,.276+r*sin(u*2.35*tau),r*cos(u*2.35*tau)])
    }
    b.tube(cream,path,.018,64,6)
  }
  for(const [x,z,r] of [[-.31,.062,.054],[-.209,.027,.077],[.32,.027,.053]]){
    b.egg(cream,x,.526,z,r*.56,r*1.17,r*.56)
    b.egg(red,x,.548+r*.66,z,r,.57*r,r)
    for(let i=0;i<4;i++)b.egg(white,x+.59*r*sin(i*1.57),.548+r*1.12,z+.59*r*cos(i*1.57),.009)
  }
  for(let i=0;i<34;i++)b.egg(white,.38*sin(i*1.6),.493+.016*cos(i),.09*cos(i*.81),.014,.016,.017,null,6)
  holly(b,.059,.499,0,.88,.36)
}

function turkey(b){
  b.profile(cream,[[0,0],[0,.313],[.015,.376],[.052,.48],[.064,.5],[.078,.5],[.08,.487],[.062,.423],[.041,.36],[.04,0]],40)
  b.loop(gold,.479,.08,.008)
  b.egg(0xb6450f,0,.207,-.038,.269,.192,.33,null,20,.29)
  b.egg(0xc85814,0,.276,-.037,.236,.13,.286,null,16,.31)
  for(const s of sides){
    b.egg(0x93370d,s*.211,.164,-.141,.089,.092,.183,[.31,0,s*.12],12)
    b.egg(0xf48a24,s*.244,.14,-.066,.062,.063,.133,[.37,0,0],12)
    const axis=new T.Vector3(s*.23,.47,.86).normalize()
    const joint=[s*.223,.208,.173]
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis)
    b.profile(0xd25a10,[[-.169,.01],[-.111,.108],[-.043,.121],[.022,.117],[.102,.074],[.167,.051],[.18,.042],[.18,0]],16,q,joint,.29)
    const v=f=>pos(joint).addScaledVector(axis,f)
    b.add(new T.CylinderGeometry(.028,.037,.091,10),cream,v(.201).toArray(),q)
    for(const dir of sides){
      const p=v(.24)
      b.egg(cream,p.x+dir*.024,p.y,p.z,.033,.036,.034)
    }
  }
  for(let i=0;i<12;i++){
    const a=tau*i/12,x=.386*sin(a),z=.392*cos(a)
    for(let j=0;j<3;j++)b.egg(j===1?0x64a12c:0x357c29,x+.041*sin(a+j),.067+j*.008,z+.029*cos(a+j),.043,.031,.083,[.36,a+j,.1],7)
    b.egg(i%3===0?red:0xff9e27,x,.112,z,.038,.038,.039,null,9)
  }
  for(let j=0;j<22;j++){
    const a=j*2.42,r=.1+.057*cos(j*1.24)
    b.egg(0x7e370e,r*sin(a),.409-.032*r/.17,-.034+r*cos(a),.011,.005,.006,[0,a,.13],6)
  }
  holly(b,0,.106,.379,.57)
}

function cheese(b){
  const cut=.55,span=tau-2*cut
  for(const [r,h,y,color] of [[.498,.398,.199,0xfa8d12],[.5,.034,.031,0xc05806],[.5,.031,.358,0xffc333],[.489,.021,.398,0xffc245]]){
    b.add(new T.CylinderGeometry(r,r,h,42,1,false,cut,span),color,[0,y,0])
  }
  for(const s of sides){
    const a=s*cut,rad=.489,y=.205
    b.box(0xffcc51,rad*.5*sin(a),y,rad*.5*cos(a),.01,.404,rad,0,[0,a,0])
    for(const [r,hole,size] of [[.08,.275,.04],[.145,.116,.061],[.271,.279,.074],[.379,.12,.038],[.418,.289,.034]]){
      const x=r*sin(a)-s*.005*cos(a),z=r*cos(a)+s*.005*sin(a)
      b.egg(0xd67a02,x,hole,z,.003,size,size,[0,a,0],10)
      b.egg(0xff9d13,x-s*.002,hole-.009,z,.004,size*.76,size*.79,[0,a,0],8)
    }
  }
  for(let i=0;i<17;i++){
    const a=cut+.21+(span-.42)*i/16,r=.389+.03*sin(i*3),d=.026+.016*cos(i)
    b.egg(0xdc790b,sin(a)*r,.409,cos(a)*r,d,.003,d)
  }
  holly(b,0,.41,-.119,1.1,PI)
}

function croissant(b){
  // Golden laminated dough. A succession of slightly overlapping curved
  // sheets narrows into two points and catches the light on each rolled edge.
  const path=(u,v,r=1)=>{
    const a=u*1.81,d=(.022+.152*Math.pow(1-Math.abs(u),.69))*r
    return [(.344+cos(v)*d)*sin(a),.053+.114*(1-u*u)-sin(v)*d,-(.344+cos(v)*d)*cos(a)]
  }
  for(const s of sides)b.egg(0xe76b0e,s*.334,.053,.081,.021)
  for(let i=-4;i<=4;i++){
    const geo=new T.PlaneGeometry(1,1,7,16),p=geo.attributes.position
    for(let j=0;j<p.count;j++){
      const u=p.getX(j),v=p.getY(j)
      const t=Math.max(-1,Math.min(1,(i+u*1.35+.19*sin(v*tau))/4.37)),scale=.94+.15*cos(PI*u)
      p.setXYZ(j,...path(t,v*tau,scale))
    }
    geo.computeVertexNormals()
    b.add(geo,i%2?0xe76b0e:0xf88817)
    for(const u of [-.34,.34]){
      const points=[]
      for(let j=0;j<=14;j++){
        const a=tau*j/14
        points.push(path(Math.max(-1,Math.min(1,(i+u*1.35+.19*sin(a))/4.37)),a,1.022))
      }
      b.tube(i%3?0xffbe4f:0xfea833,points,.006,14,4)
    }
  }
}
function cake(b){
  b.cylinder(cream,.5,.026,.052,42)
  b.loop(gold,.489,.048,.009)
  for(const [r,y,h] of [[.454,.05,.334],[.3,.384,.319]]){
    b.profile(0xfac477,[[y,0],[y,r*.97],[y+.021,r],[y+h-.014,r],[y+h,r*.95],[y+h,0]],40)
    b.cylinder(cream,r+.003,y+h*.51,.091)
    b.cylinder(red,r+.005,y+h*.493,.037)
    b.cylinder(0xfff4de,r+.009,y+h-.037,.068)
    for(let i=0;i<18;i++){
      const a=i*tau/18,drip=.078+.031*cos(i*2.72)
      b.egg(0xfff4de,sin(a)*(r-.017),y+h-.032,cos(a)*(r-.017),.039,drip,.039,null,7)
      const px=sin(a)*(r-.058),pz=cos(a)*(r-.058)
      if(i%2){
        b.egg(red,px,y+h+.038,pz,.047,.046,.047,null,10,.24)
        if(r<.4)b.tube(leaf,[[px,y+h+.063,pz],[px+.01,y+h+.095,pz],[px+.027,y+h+.122,pz-.012]],.005,4,4)
      }else{
        b.egg(white,px,y+h+.042,pz,.056,.055,.056,null,8)
        b.egg(white,px+.011,y+h+.076,pz,.033,.044,.033,null,7)
      }
    }
  }
  holly(b,0,.712,0,.66,PI)
}
