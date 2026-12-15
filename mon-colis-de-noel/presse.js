import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const {PI,sin,cos}=Math,tau=PI*2,sides=[-1,1]
const blue=0x0348bb,navy=0x062b69,tangerine=0xff6813,apricot=0xffb028
const iron=0x152634,steel=0x647792,chrome=0xc7d7e5,ice=0x85d7fc,snow=0xf2f9ff
const gold=0xffbb33,butter=0xffe798,bronze=0xad5918,white=0xfffcf4,red=0xe42536,green=0x087248
const stone=0xd7b891,sand=0xffe1b5,cedar=0x6d2d26,slate=0x2d455f,slateLight=0x536d89
const up=new T.Vector3(0,1,0),vec=a=>new T.Vector3(...a)
const tile=256,pad=6,side=tile*4
// Match the printed aspect to avoid the mipmaps blurring small, wide type.
const aspect=[.46,.36,.33,.31]

// The painted cabin, slate, windows and stained glass are resolved at full
// object scale without additional jobs for transparent decals.
function makeSurface(){
  const sheet=document.createElement('canvas')
  sheet.width=sheet.height=side
  const p=sheet.getContext('2d')
  p.fillStyle='white';p.fillRect(0,0,side,side)
  const fill=(c,x=0,y=0,w=256,h=256)=>{p.fillStyle=c;p.fillRect(x,y,w,h)}
  const text=(s,x,y,sz,w,c='#fff')=>{
    p.fillStyle=c;p.textAlign='center';p.font='900 '+sz+'px Arial, sans-serif'
    p.fillText(s,x,y,w)
  }
  const ell=(x,y,r,d,c)=>{
    p.fillStyle=c;p.beginPath();p.ellipse(x,y,r,d,0,0,tau);p.fill()
  }
  const fade=(a,b)=>{
    const g=p.createLinearGradient(0,0,0,256)
    g.addColorStop(0,a);g.addColorStop(1,b);return g
  }
  for(let id=0;id<9;id++){
    p.save()
    p.translate(id%4*tile+pad,Math.floor(id/4)*tile+pad);p.scale((tile-pad*2)/256,(tile-pad*2)*(aspect[id]??1)/256)
    p.beginPath();p.rect(0,0,256,256);p.clip()
    switch(id){
      case 0:
        fill(fade('#0050cf','#061f64'));fill('#ff6716',166,0,90,256)
        text('BFM',82,197,196,151)
        text('TV',211,197,196,78)
        break
      case 1:
        fill('#ff6303');text('DIRECT',128,185,158,231)
        break
      case 2:
        fill('#003046');text('F–INFO',128,185,158,229)
        break
      case 3:
        fill('#0e2647');fill('#ffd474',2,5,252,246);fill('#153553',4,13,248,230)
        text('MAIRIE',128,184,158,224,'#fff0c1')
        break
      case 4:
        fill('#bd7445');ell(128,128,124,124,'#fff7dd')
        for(let i=0;i<60;i++){
          p.save();p.translate(128,128);p.rotate(i*tau/60)
          fill('#112843',i%5?-1:-3,-118,i%5?2:6,i%5?9:17)
          p.restore()
        }
        for(const [a,d] of [[-.94,59],[1.09,89]]){
          p.save();p.translate(128,128);p.rotate(a)
          fill('#112843',-7,-d,14,d+10)
          p.restore()
        }
        ell(128,128,13,13,'#784622')
        break
      case 5:
        fill('#0e2147')
        for(let j=0;j<12;j++){
          p.save();p.translate(128,128);p.rotate(tau*j/12)
          ell(0,-69,15,42,'#ffc554');ell(0,-69,13,39,'#4ad8ff')
          ell(0,-68,9,24,j%2?'#0434cc':'#bb3156')
          ell(0,-61,4,10,'#ffe398')
          p.rotate(PI/12);ell(0,-99,12,12,'#eaa849');ell(0,-99,10,10,'#ff334d')
          p.restore()
        }
        ell(128,128,27,27,'#ffc84c');ell(128,128,21,21,'#8e1732')
        text('✦',128,140,36,36,'#ffe79d')
        break
      case 6:
        fill(fade('#ff933e','#fff284'))
        for(const s of sides){
          p.beginPath();p.fillStyle='#aa2339';p.moveTo(128+118*s,0)
          p.lineTo(128+32*s,0);p.quadraticCurveTo(128+38*s,77,128+91*s,140)
          p.lineTo(128+44*s,256);p.lineTo(128+118*s,256);p.fill()
        }
        for(const u of [0,82,164,246])fill('#5b231f',u,0,10,256)
        for(const y of [0,81,246])fill('#5b231f',0,y,256,10)
        break
      case 7:
        fill('#24343e')
        for(let y=0;y<14;y++)fill('#608098',0,y*18,256,5)
        break
      case 8:
        fill(fade('#172c52','#6ca9d9'))
        p.fillStyle='#b9defa77'
        for(let k=0;k<2;k++){
          p.beginPath()
          const x=94+k*57
          p.moveTo(x,0);p.lineTo(x+28,0);p.lineTo(x-72,256);p.lineTo(x-100,256);p.fill()
        }
        break
    }
    p.restore()
  }
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace
  const material=new T.MeshStandardMaterial({map,vertexColors:true,metalness:.1,roughness:.43})
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float shine; varying float vShine;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n vShine=shine;')
    shader.fragmentShader='varying float vShine;\n'+shader.fragmentShader
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*vShine;')
  }
  return material
}
class Draw {
  vertices=[];normals=[];cols=[];uv=[];shine=[];indices=[]
  put(g,c,at,rot=null,label=15,light=0){
    if(rot?.isQuaternion)g.applyQuaternion(rot)
    else if(rot)g.rotateZ(rot[2]).rotateX(rot[0]).rotateY(rot[1])
    const {position:p,normal:n,uv}=g.attributes,tint=new T.Color(c),offset=this.vertices.length/3
    for(let i=0;i<p.count;i++){
      const ny=n.getY(i),f=.905+.105*ny+.19*Math.min(0,ny)
      this.vertices.push(at[0]+p.getX(i),at[1]+p.getY(i),at[2]+p.getZ(i))
      this.normals.push(n.getX(i),ny,n.getZ(i))
      this.cols.push(tint.r*f,tint.g*f,tint.b*f)
      this.shine.push(light)
      const u=label===15?.5:uv.getX(i),v=label===15?.5:uv.getY(i)
      this.uv.push((label%4*tile+pad+u*(tile-pad*2))/side,1-(Math.floor(label/4)*tile+pad+(1-v)*(tile-pad*2)*(aspect[label]??1))/side)
    }
    const idx=g.index?.array
    for(let i=0;i<(idx?.length??p.count);i++)this.indices.push(offset+(idx?idx[i]:i))
    g.dispose()
  }
  box(c,x,y,z,w,h,d,rot=null,r=0,light=0){
    this.put(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,[x,y,z],rot,15,light)
  }
  oval(c,x,y,z,w,h=w,d=w,rot=null,light=0,n=12){
    this.put(new T.SphereGeometry(1,n,Math.max(5,n*.6|0)).scale(w,h,d),c,[x,y,z],rot,15,light)
  }
  drum(c,x,y,z,r,h,rot=null,n=16,rt=r,light=0){
    this.put(new T.CylinderGeometry(rt,r,h,n),c,[x,y,z],rot,15,light)
  }
  line(c,a,b,r,n=5,s=r){
    const v=vec(b).sub(vec(a)),rot=new T.Quaternion().setFromUnitVectors(up,v.clone().normalize())
    this.put(new T.CylinderGeometry(s,r,v.length(),n),c,vec(a).lerp(vec(b),.5).toArray(),rot)
  }
  print(id,x,y,z,w,h,rot=null,light=.14){
    this.put(new T.PlaneGeometry(w,h),white,[x,y,z],rot,id,light)
  }
  mesh(material,normalize=false){
    const g=new T.BufferGeometry()
    for(const [name,list,count] of [['position',this.vertices,3],['normal',this.normals,3],['color',this.cols,3],['uv',this.uv,2],['shine',this.shine,1]])g.setAttribute(name,new T.Float32BufferAttribute(list,count))
    g.setIndex(this.indices)
    if(normalize){
      g.computeBoundingBox()
      const {min,max}=g.boundingBox,s=g.boundingBox.getSize(new T.Vector3()),f=1/Math.max(s.x,s.y,s.z)
      g.translate(-(min.x+max.x)/2,-min.y,-(min.z+max.z)/2);g.scale(f,f,f)
    }
    const m=new T.Mesh(g,material)
    m.castShadow=true;m.receiveShadow=true
    return m
  }
}
const front=[PI/2,0,0],right=[0,0,-PI/2]

function airframe(b){
  // Scaled in ten-metre units. The camera gimbal sits below the cockpit.
  b.oval(blue,-.01,0,0,.252,.132,.122,null,0,36)
  b.oval(iron,.108,.015,0,.176,.124,.119,null,0,36)
  b.oval(0x23558b,.124,.022,0,.165,.119,.122,null,.19,44)
  b.oval(0x89cde9,.129,.125,0,.059,.025,.059,null,.13,32)
  b.oval(blue,.09,-.056,0,.186,.078,.118,null,0,28)
  b.oval(tangerine,.086,-.078,0,.173,.066,.102,null,.13,28)
  b.box(navy,-.044,.096,0,.257,.107,.177,null,.034)
  b.box(blue,-.044,.127,0,.241,.059,.165,null,.019)
  b.drum(chrome,0,.172,0,.026,.072)
  b.drum(iron,0,.188,0,.035,.01)
  b.drum(iron,0,.159,0,.053,.012)
  for(const s of sides){
    const r=s<0?[0,PI,0]:null
    b.box(blue,-.054,.001,s*.106,.258,.167,.041,null,.015)
    b.box(tangerine,-.054,-.067,s*.127,.244,.013,.008)
    b.box(white,-.054,.066,s*.127,.249,.004,.006)
    b.print(0,-.054,0,s*.128,.251,.117,r,.74)
    for(const dir of sides)for(let k=0;k<4;k++)
      b.oval(chrome,dir*.126-.054,.05-k*.031,s*.126,.0026,.0026,.0026,null,0,6)
    b.print(7,-.065,.119,.084*s,.13,.047,r)
    b.drum(steel,-.162,.109,s*.054,.029,.094,right)
    b.drum(iron,-.212,.109,s*.054,.022,.003,right)
    b.line(iron,[.074,-.05,s*.125],[.099,.105,s*.095],.006)
    b.line(iron,[.098,.099,s*.096],[.115,.143,s*.008],.007)
    b.line(snow,[.064,-.042,s*.118],[.203,-.029,s*.112],.006)
    b.line(snow,[.2,-.029,s*.111],[.271,-.027,s*.047],.006)
    b.line(ice,[.114,.088,s*.103],[.167,.092,s*.096],.003)
    b.line(ice,[.168,.092,s*.095],[.216,.073,s*.092],.003)
    b.line(0x64b7ee,[.177,.084,s*.095],[.197,.076,s*.095],.0018)
    b.line(iron,[.186,-.017,s*.117],[.144,.103,s*.093],.0058)
    b.line(chrome,[.184,-.011,s*.121],[.146,.102,s*.097],.0012)
    b.line(iron,[.09,.12,s*.032],[.248,.021,s*.059],.0035)
    b.box(blue,.041,.117,s*.078,.047,.034,.01,null,.004)
    b.oval(s===1?red:green,.043,.125,s*.084,.011,.008,.008,null,1.43)
    // Double skids and orange end caps.
    for(const x of [-.106,.094]){
      b.line(iron,[x,-.092,s*.056],[x-.027,-.182,s*.124],.008,8)
      b.line(chrome,[x-.02,-.158,s*.104],[x-.027,-.18,s*.124],.009,8)
    }
    b.line(iron,[-.174,-.183,s*.123],[.166,-.183,s*.123],.009,9)
    b.line(iron,[.166,-.183,s*.123],[.201,-.16,s*.123],.009,9)
    b.line(tangerine,[.195,-.164,s*.123],[.204,-.158,s*.123],.009,8)
  }
  b.line(iron,[.281,-.021,0],[.29,.033,0],.005,6)
  b.line(iron,[.29,.033,0],[.275,.076,0],.005,6)
  b.line(iron,[.275,.076,0],[.243,.109,0],.005,6)
  b.line(iron,[.243,.109,0],[.187,.133,0],.005,6)
  b.line(iron,[.187,.133,0],[.117,.148,0],.005,6)
  // Tail boom and fin.
  b.line(blue,[-.184,.022,0],[-.609,.105,0],.064,16,.021)
  b.line(tangerine,[-.514,.086,0],[-.552,.094,0],.034,16,.031)
  b.box(blue,-.598,.132,0,.056,.177,.019,[0,0,.329],.006)
  b.box(tangerine,-.624,.204,0,.058,.031,.023,[0,0,.329],.006)
  b.box(blue,-.476,.09,0,.061,.012,.265,null,.004)
  for(const s of sides){
    b.box(tangerine,-.476,.088,.127*s,.063,.015,.022)
    b.print(2,-.356,.058,s*.054,.147,.043,[0,s>0?0:PI,-s*.19],.8)
    b.print(1,-.068,.123,.092*s,.121,.043,s>0?null:[0,PI,0],.61)
  }
  b.drum(chrome,-.602,.119,.027,.014,.078,front)
  b.drum(iron,.18,-.125,0,.024,.047)
  b.oval(iron,.187,-.151,0,.048,.045,.045,null,0,18)
  b.drum(chrome,.209,-.148,.033,.026,.032,[PI/2,.47,0])
  b.drum(iron,.219,-.148,.049,.021,.011,[PI/2,.47,0])
  b.oval(0x136cb6,.221,-.148,.054,.014,.014,.009,null,.42)
  b.oval(ice,.224,-.142,.06,.006,.003,.006,null,1)
  b.drum(steel,.033,-.158,0,.04,.043)
  b.drum(white,.033,-.18,0,.037,.006,null,18,.037,2.4)
}

function blur(radius){
  const disc=document.createElement('canvas')
  disc.width=disc.height=192
  const p=disc.getContext('2d')
  p.translate(96,96)
  p.strokeStyle='#e7f5ff66';p.lineWidth=2;p.beginPath();p.arc(0,0,93,0,tau);p.stroke()
  p.rotate(.14)
  for(let i=0;i<4;i++){
    for(let j=0;j<16;j++){
      p.fillStyle='rgba(163,196,232,'+(.34-j*.019)+')'
      p.beginPath();p.moveTo(0,0);p.arc(0,0,92,j*.062,(j+1)*.062);p.fill()
    }
    p.rotate(PI/2)
  }
  const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(disc),transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false})
  material.map.colorSpace=T.SRGBColorSpace
  return new T.Mesh(new T.PlaneGeometry(radius*2,radius*2),material)
}

export function createHelico(){
  const root=new T.Group(),material=makeSurface(),hull=new Draw(),main=new Draw(),tail=new Draw()
  airframe(hull)
  root.add(hull.mesh(material))
  for(let i=0;i<4;i++){
    const a=PI*.5*i
    main.box(iron,.173*cos(a),0,-.173*sin(a),.324,.005,.022,[0,a,0])
    main.box(apricot,.321*cos(a),0,-.321*sin(a),.022,.006,.023,[0,a,0])
    main.box(chrome,.046*cos(a),0,-.046*sin(a),.055,.009,.012,[0,a,0])
    tail.box(iron,.035*cos(a),.035*sin(a),0,.067,.012,.005,[0,0,a])
    tail.box(tangerine,.065*cos(a),.065*sin(a),0,.01,.012,.006,[0,0,a])
  }
  main.drum(chrome,0,.004,0,.027,.023)
  main.drum(blue,0,.017,0,.022,.016)
  tail.drum(chrome,0,0,.004,.014,.009,front)
  const rotor=main.mesh(material),rudder=tail.mesh(material)
  rotor.position.y=.205;rudder.position.set(-.602,.119,.069)
  const blurMain=blur(.342),blurTail=blur(.072)
  blurMain.rotation.x=-PI/2;rotor.add(blurMain);rudder.add(blurTail)
  const lamp=new T.Mesh(new T.SphereGeometry(.009,10,6),new T.MeshBasicMaterial({color:red}))
  lamp.position.set(-.625,.224,0)
  const beamGeo=new T.CylinderGeometry(.036,.495,1.55,32,1,true)
  const beam=new T.Mesh(beamGeo,new T.ShaderMaterial({
    depthWrite:false,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,
    uniforms:{shine:{value:1}},
    vertexShader:`
      varying float strength;
      void main(){
        strength=uv.y*uv.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float shine;
      varying float strength;
      void main(){
        gl_FragColor=vec4(vec3(.94,.91,.72),strength*shine*.13);
        #include <colorspace_fragment>
      }`
  }))
  const pivot=new T.Group();pivot.position.set(.033,-.181,0);beam.position.y=-.775;pivot.add(beam)
  root.add(rotor,rudder,lamp,pivot)
  function update(dt,time){
    rotor.rotation.y=(rotor.rotation.y+dt*34)%tau
    rudder.rotation.z=(rudder.rotation.z+dt*42)%tau
    lamp.visible=time%.84<.12
    beam.material.uniforms.shine.value=1+.09*sin(time*14)
    pivot.rotation.z=.17*sin(time*1.72)-.1
    pivot.rotation.x=.114*cos(time*.94)
  }
  return {root,update,dispose(){
    root.removeFromParent()
    root.traverse(m=>{m.geometry?.dispose()})
    for(const m of [material,blurMain.material,blurTail.material,beam.material,lamp.material]){
      m.map?.dispose();m.dispose()
    }
  }}
}

function windowPane(b,x,y,z,w,h,angle=0){
  const n=sin(angle),m=cos(angle),rot=[0,angle,0]
  b.box(cedar,x,y,z,w+.038,h+.032,.031,rot)
  b.print(6,x+.017*n,y,z+.017*m,w,h,rot,.89)
  b.box(snow,x+.012*n,y-h*.51,z+.012*m,w+.061,.023,.052,rot)
}
function wreath(b,x,y,z,r){
  b.put(new T.TorusGeometry(r,r*.32,7,21),green,[x,y,z])
  for(let i=0;i<11;i++){
    const a=tau*i/11
    b.oval(i%2?gold:red,x+r*sin(a),y+r*cos(a),z+.29*r,.165*r,.157*r,.163*r,null,.26,7)
  }
  for(const s of sides)b.oval(red,x+.29*r*s,y-.95*r,z+.43*r,.36*r,.23*r,.142*r,[0,0,.32*s],0,7)
  b.oval(butter,x,y-.95*r,z+.56*r,.185*r)
}

function chalet(b){
  b.box(snow,0,.025,0,1.08,.05,.79,null,.024)
  b.box(0xd67a39,0,.338,0,.863,.59,.63)
  for(const y of [.14,.571])b.box(cedar,0,y,0,.88,.054,.651)
  for(const s of sides){
    const a=.601*s
    b.box(cedar,s*.246,.785,0,.636,.073,.79,[0,0,-a])
    b.box(snow,s*.246,.827,0,.655,.079,.81,[0,0,-a],.03)
    b.box(0x9d5035,s*.417,.347,0,.058,.607,.681)
    b.line(cedar,[0,.938,.313],[s*.428,.657,.313],.04,5)
    windowPane(b,.298*s,.354,.334,.148,.204)
    for(const z of [-.149,.149])windowPane(b,s*.432,.352,z,.15,.233,s*PI/2)
    for(let i=1;i<=7;i++){
      const x=.069*i,y=.936-.69*x,h=.054+.023*sin(i*1.7)
      b.drum(snow,s*x,y-.007,.398,.003,h,null,5,.014)
      b.oval([red,ice,apricot,green][i%4],s*x,y-.059,.397,.018,.021,.018,null,1.28,7)
    }
  }
  const face=new T.Shape()
  face.moveTo(-.45,.611);face.lineTo(.45,.611);face.lineTo(0,.944);face.closePath()
  b.put(new T.ExtrudeGeometry(face,{depth:.625,bevelEnabled:false}),0xb65233,[0,0,-.312])
  b.box(cedar,0,.674,0,.062,.5,.68)
  b.box(0x134538,0,.249,.349,.212,.409,.06,null,.014)
  b.box(green,0,.249,.381,.173,.369,.012)
  b.oval(gold,.065,.254,.402,.015)
  b.oval(gold,.063,.242,.394,.012)
  b.box(cedar,0,.124,.407,.274,.023,.089)
  b.box(snow,0,.083,.433,.34,.055,.137,null,.012)
  b.box(cedar,.263,.869,-.119,.124,.338,.134)
  b.box(0xdf7640,.263,1.015,-.119,.158,.054,.161)
  b.box(snow,.263,1.052,-.119,.177,.054,.173,null,.017)
  wreath(b,0,.687,.365,.095)
  for(const s of sides){
    const x=s*.488,z=.17
    b.drum(cedar,x,.115,z,.037,.13)
    for(let i=0;i<3;i++){
      const y=.171+i*.088,r=.118-i*.024
      b.drum(green,x,y,z,r,.176,null,9,.014)
      b.drum(snow,x,y+.027,z,r*.836,.148,null,9,.007)
    }
  }
}

function mairie(b){
  const roof=0x203652
  b.box(stone,0,.359,0,1.35,.648,.588)
  b.box(sand,0,.089,0,1.414,.122,.625)
  b.box(snow,0,.03,0,1.477,.059,.71,null,.026)
  for(const y of [.143,.39,.631]){
    b.box(sand,0,y,0,1.394,.043,.639)
    b.box(snow,0,y+.021,0,1.399,.021,.649)
  }
  b.box(roof,0,.746,0,1.394,.196,.614)
  b.box(snow,0,.858,0,1.415,.049,.633,null,.023)
  for(const s of sides){
    b.box(roof,0,.743,s*.309,1.4,.202,.03,[-s*.16,0,0])
    for(const x of [.295,.443,.59]){
      for(const y of [.257,.514])windowPane(b,s*x,y,.297,.083,.147)
      b.box(sand,s*x,.733,.334,.101,.121,.083)
      b.box(slateLight,s*x,.802,.336,.119,.03,.098)
      b.box(snow,s*x,.819,.338,.125,.02,.1)
      b.print(6,s*x,.738,.38,.069,.083,null,.74)
    }
    for(const z of [-.128,.128])for(const y of [.257,.514])
      windowPane(b,.676*s,y,z,.114,.149,s*PI/2)
    b.box(sand,s*.667,.361,0,.054,.61,.618)
    b.box(cedar,s*.061,.254,.372,.113,.311,.09)
    b.print(6,s*.061,.291,.419,.089,.129,null,.82)
    b.box(sand,s*.175,.316,.38,.089,.564,.169)
    for(const y of [.206,.388,.545])b.box(snow,s*.175,y,.38,.097,.022,.184)
    b.line(sand,[0,.682,.446],[s*.23,.539,.446],.022)
    b.line(snow,[0,.687,.447],[s*.235,.541,.447],.013)
    const bannerPos=s*.263
    b.line(bronze,[s*.196,.442,.453],[s*.325,.653,.517],.008)
    for(let j=0;j<3;j++)
      b.box([blue,white,red][j],bannerPos+(j-1)*.032,.511,.494,.033,.115,.011,[0,0,.07*s])
  }
  b.box(sand,0,.512,.347,.417,.218,.14)
  b.box(navy,0,.479,.432,.32,.11,.031)
  b.print(3,0,.479,.476,.309,.098,null,.45)
  b.box(roof,0,.829,0,.34,.366,.509)
  b.drum(roof,0,1.106,0,.305,.247,[0,PI/4,0],4,.043)
  b.drum(snow,0,1.17,0,.164,.136,[0,PI/4,0],4,.036)
  b.drum(gold,0,.869,.287,.147,.079,front,32)
  b.put(new T.CircleGeometry(.133,32),white,[0,.869,.33],null,4,.37)
  for(const s of sides)b.box(sand,s*.594,.409,.324,.108,.022,.021)
  b.line(bronze,[0,1.22,0],[0,1.479,0],.01)
  b.oval(gold,0,1.487,0,.023)
  for(let i=0;i<3;i++)
    b.box([blue,white,red][i],.047+i*.093,1.381-.013*i,0,.097,.151,.02,[0,0,-.124])
  for(let i=0;i<3;i++)b.box(sand,0,.018+.032*i,.424,.556-.038*i,.037,.284-.058*i)
}

function cathedral(b){
  const pale=0xffedc4,gray=0xaf9073
  const lancet=(x,y,z,w,h,back)=>{
    b.box(back,x,y,z,w,h,.031)
    for(const s of sides){
      b.line(gray,[x+s*w*.56,y-h*.5,z+.02],[x+s*w*.56,y+h*.47,z+.02],.011,6)
      b.line(pale,[x+s*w*.56,y+h*.46,z+.02],[x,y+h*.5+w*.7,z+.02],.012,6)
      b.line(back,[x+s*w*.19,y+h*.43,z],[x,y+h*.48+w*.48,z],w*.26,5,.001)
    }
  }
  b.box(snow,0,.025,0,1.086,.053,1.288,null,.025)
  b.box(stone,0,.363,0,.945,.646,1.111)
  b.box(gray,0,.564,0,.597,.611,1.128)
  for(const s of sides){
    b.box(slate,0,1.053,.009,.052,.035,1.159)
    b.box(slate,s*.174,.921,0,.441,.051,1.159,[0,0,-.662*s])
    b.box(snow,s*.174,.945,0,.448,.025,1.16,[0,0,-.662*s])
    for(let i=0;i<5;i++){
      const z=-.483+i*.182
      b.box(sand,s*.462,.428,z,.108,.787,.085)
      b.box(pale,s*.461,.836,z,.142,.037,.119)
      b.drum(sand,s*.461,.917,z,.059,.14,null,6,.007)
      b.line(sand,[s*.281,.861,z],[s*.453,.645,z],.028,6)
      windowPane(b,s*.473,.462,z+.086,.052,.209,s*PI/2)
    }
  }
  const gable=new T.Shape()
  gable.moveTo(-.332,.813);gable.lineTo(.332,.813);gable.lineTo(0,1.035);gable.closePath()
  b.put(new T.ExtrudeGeometry(gable,{depth:.038,bevelEnabled:false}),sand,[0,0,.528])
  b.put(new T.CircleGeometry(.051,16),white,[0,.909,.576],null,5,.72)
  b.box(sand,0,.434,.529,.538,.79,.142)
  b.box(pale,0,.343,.575,.575,.034,.098)
  b.box(pale,0,.784,.57,.566,.031,.13)
  b.box(snow,0,.799,.575,.571,.016,.143)
  b.drum(gray,0,.569,.616,.201,.049,front,44)
  b.put(new T.CircleGeometry(.183,42),white,[0,.569,.643],null,5,.72)
  b.put(new T.TorusGeometry(.184,.009,5,39),pale,[0,.569,.645])
  for(const s of sides){
    const x=s*.346
    b.box(stone,x,.57,.413,.303,1.067,.371)
    for(const y of [.353,.69,.759,1.084]){
      b.box(sand,x,y,.413,.353,.045,.434)
      b.box(snow,x,y+.022,.413,.358,.023,.443)
    }
    for(const sign of sides){
      lancet(x+sign*.063,.898,.596,.07,.19,navy)
      lancet(x+sign*.063,.512,.596,.07,.177,0xbc502c)
      windowPane(b,x+s*.153,.907,.423+sign*.084,.047,.162,s*PI/2)
      b.box(pale,x+.139*sign,.579,.615,.038,1.06,.051)
      for(const z of [.222,.597]){
        b.drum(sand,x+.139*sign,1.155,z,.036,.105,null,6,.01)
        b.oval(butter,x+.139*sign,1.204,z,.01)
      }
    }
  }
  for(const x of [-.337,0,.337]){
    lancet(x,.153,.618,.154,.184,cedar)
    b.box(bronze,x,.151,.636,.009,.172,.008)
    for(const s of sides)b.oval(gold,x+.02*s,.155,.643,.009)
  }
  b.drum(slate,0,1.061,-.121,.105,.17,null,8,.079)
  b.drum(slateLight,0,1.312,-.121,.091,.368,null,8,.008)
  b.line(gold,[0,1.484,-.121],[0,1.565,-.121],.008)
  b.line(gold,[-.031,1.534,-.121],[.031,1.534,-.121],.008)
  b.box(sand,0,.057,.612,.913,.022,.159)
}

function eiffel(b){
  const amber=0xe99126,beam=0xffc251
  const stages=[[.021,.239,.05],[.201,.129,.033],[.37,.071,.021],[.554,.045,.012],[.742,.028,.009],[.89,.022,.006]]
  // Four open latticed pillars, with the inward curves widening at the feet.
  for(const sx of sides)for(const sz of sides){
    b.box(stone,.241*sx,.015,.241*sz,.127,.03,.127)
    for(let i=1;i<stages.length;i++){
      const [y0,r0,d0]=stages[i-1],[y1,r1,d1]=stages[i]
      const point=(u,ex,ez)=>{
        const r=r0+(r1-r0)*u,d=d0+(d1-d0)*u
        return [(r+ex*d)*sx,y0+(y1-y0)*u,(r+ez*d)*sz]
      }
      const thickness=i<3?.006:.0038
      for(const dx of sides)for(const dz of sides)b.line(beam,point(0,dx,dz),point(1,dx,dz),thickness,4)
      const n=i<3?3:2
      for(let j=0;j<n;j++){
        const a=j/n,z=(j+1)/n
        for(const d of sides){
          b.line(amber,point(a,d,1),point(z,-d,1),.47*thickness,3)
          b.line(amber,point(a,1,d),point(z,1,-d),.47*thickness,3)
        }
        b.line(bronze,point(a,-1,1),point(a,1,1),thickness*.64,4)
        b.line(bronze,point(a,1,-1),point(a,1,1),thickness*.64,4)
      }
      b.oval(butter,...point(.74,1,1),.006,.006,.006,null,2.1,6)
    }
  }
  for(const s of sides){
    for(let i=0;i<12;i++){
      const p=a=>[.201*sin(a),.02+.141*cos(a),s*(.24-.068*cos(a))]
      const a=i/12*PI-PI/2,start=p(a),end=p(a+PI/12)
      b.line(beam,start,end,.006)
      b.line(beam,start.slice().reverse(),end.slice().reverse(),.006)
    }
  }
  for(const [y,w,h] of [[.205,.364,.023],[.376,.209,.017],[.9,.079,.023]]){
    b.box(bronze,0,y,0,w,h,w)
    b.box(beam,0,y+.004,0,w+.006,h*.37,w+.006,null,0,.41)
    b.box(snow,0,y+.014,0,w,.006,w)
    for(const s of sides){
      for(let j=-3;j<=3;j++){
        const x=j*w*.14
        b.box(butter,x,y,w*.508*s,.009,.01,.006,null,0,2.1)
        b.box(butter,w*.508*s,y,x,.006,.01,.009,null,0,2.1)
      }
    }
  }
  b.drum(gold,0,.936,0,.033,.047,null,10,.019)
  b.drum(beam,0,.976,0,.011,.061,null,7,.003)
  b.oval(white,0,1.008,0,.008,.008,.008,null,2.4)
}

const plans=[chalet,mairie,cathedral,eiffel]
export function createVillage(){
  const mat=makeSurface(),cache=new Map()
  function objet(i){
    if(!plans[i])throw new RangeError('Monument inconnu '+i)
    if(!cache.has(i)){
      const b=new Draw();plans[i](b);cache.set(i,b.mesh(mat,true))
    }
    const root=new T.Group()
    root.add(cache.get(i).clone())
    return root
  }
  return {objet,dispose(){
    for(const item of cache.values())item.geometry.dispose()
    cache.clear();mat.map.dispose();mat.dispose()
  }}
}
