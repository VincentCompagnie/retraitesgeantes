import * as T from 'three'
import {continents} from './atlas.js'

const {sin,cos,PI,pow,abs,max}=Math
const TAU=2*PI,D=PI/180,R=4,unit=R*D
const mix=T.MathUtils.lerp,step=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
function project(lon,lat){
  const a=(lon-2.1)*D,b=lat*D,c=46.5*D
  return new T.Vector2(sin(a)*cos(b)/D,(sin(b)*cos(c)-cos(a)*cos(b)*sin(c))/D)
}
function texture(w,h,paint){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  paint(canvas.getContext('2d'),w,h)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}

// City lights cluster along the coast and the European transport corridors.
const cities=[
  [2.35,48.85],[4.83,45.76],[-.58,44.84],[-1.55,47.22],[5.37,43.3],[1.44,43.61],
  [7.75,48.58],[3.07,50.63],[7.26,43.71],[4.9,44.93],[0.1,49.5],[-4.5,48.38],[3.08,45.78],
  [4.35,50.85],[4.89,52.37],[13.4,52.52],[7.1,50.74],[9.99,53.55],[8.7,50.1],[12.56,55.68],
  [-.12,51.5],[-1.89,52.48],[-2.24,53.48],[-6.26,53.35],[-4.26,55.86],[-3.7,40.42],[2.17,41.39],
  [-9.14,38.72],[-5.98,37.39],[-.37,39.47],[12.5,41.9],[14.27,40.85],[9.19,45.46],[7.68,45.07],
  [12.32,45.44],[8.54,47.37],[11.58,48.14],[16.37,48.21],[19,47.49],[21,52],[14.4,50],[30.5,50.4],
  [37.6,55.75],[30.3,59.9],[18,59.33],[24.93,60.17],[10.75,59.91],[26.1,44.4],[23.74,37.98],
  [28.97,41],[32.85,39.93],[31.25,30.05],[10.17,36.8],[3.05,36.75],[-7.6,33.6],
  [-74,40.7],[-71,42.4],[-77,38.9],[-79.33,43.65],[-87.6,41.88],[-84.4,33.75],[-80.2,25.75]
]
function globeMap(polys,random){
  return texture(3072,1536,(c,w,h)=>{
    const u=w/360
    const path=(p)=>{
      c.beginPath()
      for(const [x,y] of p)c.lineTo((180+x)*u,(90-y)*u)
      c.closePath()
    }
    const lat=c.createLinearGradient(0,0,0,h)
    for(const [k,v] of [[0,'#83e2f6'],[.11,'#12658b'],[.37,'#053577'],[.57,'#0b5b95'],[1,'#06447e']])lat.addColorStop(k,v)
    c.fillStyle=lat;c.fillRect(0,0,w,h)
    const land=c.createLinearGradient(0,0,0,h)
    for(const [k,v] of [[0,'#ddeeff'],[.13,'#6da1ae'],[.22,'#137069'],[.29,'#479874'],[.34,'#c38657'],[.41,'#f8bc6f'],[.5,'#207366'],[.61,'#64452a'],[1,'#477773']])land.addColorStop(k,v)
    c.strokeStyle='#68deed';c.lineWidth=2
    for(const p of polys){path(p);c.stroke()}
    c.fillStyle=land
    for(const p of polys){path(p);c.fill()}
    c.strokeStyle='#21385c99';c.lineWidth=.85
    for(const p of polys){path(p);c.stroke()}
    for(let i=0;i<10000;i++){
      c.fillStyle=i%2?'#ffffff0d':'#00144013'
      c.beginPath();c.ellipse(random()*w,random()*h,random()*8+1,random()*5,random(),0,TAU);c.fill()
    }
    for(const [a,b] of cities){
      const x=(a+180)*u,y=(90-b)*u
      const glow=c.createRadialGradient(x,y,0,x,y,15)
      glow.addColorStop(0,'#ffb93dca');glow.addColorStop(.4,'#ffb25750');glow.addColorStop(1,'#ffa40000')
      c.fillStyle=glow;c.fillRect(x-15,y-15,30,30)
      for(let k=0;k<110;k++){
        const angle=random()*TAU,r=pow(random(),2)*20
        c.fillStyle=k%2?'#ffcd72':'#fffbd9'
        c.fillRect(x+r*cos(angle),y+r*.78*sin(angle),.5+random(),.52+random())
      }
    }
    c.fillStyle='#061127'
    c.lineJoin='round'
    for(const p of polys.slice(0,2)){
      path(p)
      c.shadowColor='#ff8400';c.shadowBlur=6
      c.strokeStyle='#ffab36';c.lineWidth=3.25;c.stroke()
      c.shadowBlur=0;c.strokeStyle='#ffe2a2';c.lineWidth=1.6;c.stroke();c.fill()
    }
  })
}
function makePlanet(world,polys,random){
  const globe=new T.Group();world.add(globe)
  const shell=new T.SphereGeometry(R,164,116,-PI/2)
  const material=new T.ShaderMaterial({
    uniforms:{uMap:{value:globeMap(polys,random)},uTime:{value:0}},
    vertexShader:`
      varying vec3 vNormalEye,vEye;
      varying vec2 coord;
      void main(){
        coord=uv;
        vNormalEye=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vEye=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec3 vNormalEye,vEye;
      varying vec2 coord;
      uniform sampler2D uMap;
      uniform float uTime;
      float rnd(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1027,.0978));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),u=fract(p);
        u=u*u*(3.-2.*u);
        return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),u.x),mix(rnd(i+vec2(0.,1.)),rnd(i+1.),u.x),u.y);
      }
      float vapour(vec2 p){
        float c=0.,a=.55;
        for(int i=0;i<5;i++){
          c+=noise(p)*a;
          p=mat2(1.71,1.08,-1.08,1.71)*p;
          a*=.5;
        }
        return c;
      }
      void main(){
        vec3 n=normalize(vNormalEye),v=normalize(vEye);
        vec3 k=normalize(vec3(-.92,.52,.34));
        float sun=smoothstep(-.4,.85,dot(k,n));
        vec3 base=texture2D(uMap,coord).rgb;
        vec2 q=coord*vec2(54.,60.);
        q.x-=uTime*.034;
        float mist=vapour(q*.48);
        float cloud=smoothstep(.57,.85,vapour(q+mist*3.1))*smoothstep(.16,.27,length(base));
        vec3 col=base*mix(vec3(.09,.17,.34),vec3(.84,.99,1.24),sun);
        col+=vec3(1.,.51,.12)*smoothstep(.49,1.,base.r)*2.1*(1.-sun*.63);
        col=mix(col,vec3(.22,.37,.57)+sun*.57,cloud*.83);
        col=mix(col,vec3(.54,.79,.96)*(.73+.47*sun),smoothstep(.926,.985,coord.y));
        float rim=1.-clamp(dot(n,v),0.,1.);
        col+=vec3(.05,.46,1.)*pow(rim,2.4)*1.78;
        col+=vec3(.18,.48,.9)*pow(rim,8.)*2.;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const planet=new T.Mesh(shell,material)
  planet.rotation.set(46.5*D,-2.1*D,0)
  globe.add(planet)
  const sky=new T.Mesh(new T.SphereGeometry(R*1.065,116,82),new T.ShaderMaterial({
    side:T.BackSide,blending:T.AdditiveBlending,transparent:true,depthWrite:false,
    vertexShader:`
      varying float ff;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        ff=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying float ff;
      void main(){
        gl_FragColor=vec4(.08,.51,1.2,.53*smoothstep(.01,.39,ff));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  globe.add(sky)
  return (time,lift)=>{
    material.uniforms.uTime.value=time
    globe.rotation.y=.33*lift
    globe.rotation.z=.085*lift
  }
}

// Metallic, sugar-coated biscuit. Three layers, with an icing edge following
// the same geographic outline as the hole in the globe.
function biscuit(poly,small){
  const group=new T.Group()
  const points=poly.map(p=>project(...p))
  const shape=new T.Shape(points)
  shape.closePath()
  const geom=new T.ExtrudeGeometry(shape,{depth:.483,bevelThickness:.023,bevelSize:.014,bevelSegments:2})
  geom.translate(0,0,.023)
  const base=new T.Mesh(geom,new T.MeshStandardMaterial({color:0xb04b18,roughness:.62}))
  group.add(base)
  const top=new T.ShapeGeometry(shape)
  const uv=top.attributes.uv,p=top.attributes.position
  for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/11+.5,p.getY(i)/11+.5)
  const icing=texture(small?128:768,small?128:768,(c,w,h)=>{
    const stripe=['#0953bf','#fff0cd','#e31832']
    for(let n=0;n<3;n++){
      c.fillStyle=stripe[n]
      c.fillRect((n-1)*w*.276+w*.362,0,w*.277,h)
    }
    c.fillStyle=stripe[0];c.fillRect(0,0,w*.37,h)
    c.fillStyle=stripe[2];c.fillRect(w*.64,0,w,h)
    c.fillStyle='#ffffff2a'
    for(let y=0;y<h;y+=17)for(let x=0;x<w;x+=17){
      c.beginPath();c.arc(x+5*sin(y),y,1.8,0,TAU);c.fill()
    }
    for(const f of [.37,.64]){
      c.fillStyle='#ffba34';c.fillRect(w*f-1.6,0,3.2,h)
    }
    // Iced strands trace the Seine, Loire, Garonne and Rhône.
    if(!small){
      c.save()
      c.lineJoin='round'
      c.lineCap='round'
      for(const path of [
        [[0,49.5],[1,49.32],[1.56,48.94],[2.35,48.85],[2.92,48.49],[3.22,48.56],[4.12,48.31],[4.42,47.87]],
        [[-2.27,47.28],[-1.54,47.22],[-.65,47.43],[.06,47.22],[.68,47.38],[1.91,47.9],[2.76,47.72],[3.16,46.94],[4.02,46],[4.27,45.10]],
        [[-1.11,45.6],[-.57,44.84],[-.12,44.57],[.65,44.2],[1.44,43.61],[.81,43.06]],
        [[5.99,46.25],[5.69,45.76],[4.86,45.75],[4.89,44.91],[4.72,44.45],[4.9,43.98],[4.63,43.5]]
      ]){
        c.beginPath()
        for(const point of path){
          const p=project(...point)
          c.lineTo((.5+p.x/11)*w,(.5-p.y/11)*h)
        }
        c.strokeStyle='#72463151';c.lineWidth=7;c.stroke()
        c.strokeStyle='#85ddff';c.lineWidth=4;c.stroke()
        c.strokeStyle='#edfaff';c.lineWidth=1.5;c.stroke()
      }
      c.restore()
    }
    const glaze=c.createLinearGradient(0,0,w,h)
    glaze.addColorStop(0,'#fffada88');glaze.addColorStop(.75,'#020a1a0a');glaze.addColorStop(1,'#15002140')
    c.fillStyle=glaze;c.fillRect(0,0,w,h)
  })
  const sheet=new T.Mesh(top,new T.MeshStandardMaterial({map:icing,roughness:.42}))
  sheet.name='icing'
  sheet.position.z=.532
  group.add(sheet)
  function rim(z,r,col,light){
    const outline=points.map(p=>V(p.x,p.y,z))
    const path=new T.CatmullRomCurve3(outline,true)
    const piping=new T.Mesh(new T.TubeGeometry(path,points.length*3,r,9,true),new T.MeshStandardMaterial({
      color:col,emissive:col,emissiveIntensity:light,metalness:.27,roughness:.37
    }))
    group.add(piping)
  }
  rim(.05,.062,0xffbb38,.45)
  rim(.288,.038,0xfff0a3,.24)
  rim(.525,small?.047:.079,0xffbd26,.78)
  return group
}

// Inset biscuits representing the five overseas departments. Coastlines
// from Natural Earth 1:50m, normalised per territory for the close-up.
function overseas(parent){
  const coasts=[
    [[[25,5],[6,4],[-6,5],[-9,17],[-3,26],[-7,38],[-4,45],[2,50],[12,44],[14,35],[21,27],[50,10]],[[-17,-30],[-30,-38],[-37,-35],[-44,-22],[-50,17],[-46,23],[-43,26],[-25,21],[-18,15],[-11,12],[-15,5],[-13,-24]],[[41,-49],[32,-50],[28,-49],[27,-39],[33,-32],[38,-31],[44,-38],[45,-44]]] /* Guadeloupe */,
    [[[44,-35],[42,-48],[36,-50],[28,-39],[-9,-41],[-15,-31],[-15,-27],[3,-11],[-18,-7],[-26,0],[-44,34],[-42,44],[-35,49],[-23,50],[-1,39],[16,23],[21,23],[23,19],[20,8],[30,-1],[34,-8]]] /* Martinique */,
    [[[-40,-44],[-38,-44],[-31,-34],[-28,-26],[-25,-16],[-23,-10],[-26,-7],[-31,-1],[-34,6],[-35,11],[-35,17],[-37,24],[-36,29],[-28,38],[-21,50],[-4,43],[19,29],[22,22],[31,19],[31,12],[33,13],[36,19],[40,8],[40,3],[36,-1],[33,-5],[31,-8],[25,-19],[21,-23],[20,-29],[16,-38],[12,-43],[6,-48],[1,-48],[-3,-47],[-6,-44],[-12,-46],[-17,-44],[-19,-45],[-26,-49],[-30,-49],[-38,-47]]] /* Guyane */,
    [[[43,-37],[20,-42],[4,-40],[-29,-26],[-37,-17],[-50,10],[-47,19],[-37,35],[-14,42],[10,39],[21,35],[34,16],[50,-4],[47,-27]]] /* La Réunion */,
    [[[14,-48],[-5,-50],[-14,-42],[-19,-23],[-13,-5],[-12,10],[-27,35],[-12,50],[1,33],[8,32],[27,20],[22,-2],[23,-9],[14,-30]]] /* Mayotte */
  ]
  const pastry=new T.MeshStandardMaterial({color:0xd68127,emissive:0xffa32f,emissiveIntensity:.31})
  const bases=[]
  const tops=[0x287ce0,0xfff8d7,0xea2336,0xfff2d1,0x279eff].map(color=>new T.MeshStandardMaterial({color,roughness:.4}))
  for(const [k,territory] of coasts.entries()){
    const contours=territory.map(points=>{
      const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x*.01,y*.01)))
      shape.closePath()
      return shape
    })
    const biscuit=new T.Mesh(new T.ExtrudeGeometry(contours,{depth:.193,bevelSize:.036,bevelThickness:.04,bevelSegments:2}),pastry)
    const glaze=new T.Mesh(new T.ShapeGeometry(contours),tops[k])
    glaze.position.z=.234
    biscuit.add(glaze)
    parent.add(biscuit);bases.push(biscuit)
  }
  return time=>{
    const raise=step(time,3.55,4.62)
    for(const [k,part] of bases.entries()){
      part.visible=raise>0
      const theta=.4*k+time*2.7
      part.rotation.set(-.31+.18*sin(theta),.31*cos(theta),.17*sin(theta))
      part.position.set(-4.52+.049*k*k+.099*cos(theta),.155-.934*k+.08*sin(theta),.13+.44*raise)
      part.scale.setScalar(.66*raise)
    }
  }
}

function miniatures(parent,random){
  const box=new T.BoxGeometry(),cone=new T.ConeGeometry(1,1,9),ball=new T.SphereGeometry(1,12,8)
  const peak=new T.ConeGeometry(1,1,11,3).rotateX(PI/2)
  const verts=peak.attributes.position
  // Broken ridgelines rather than identical conical mountains.
  for(let i=0;i<verts.count;i++){
    const x=verts.getX(i),y=verts.getY(i),z=verts.getZ(i)
    const r=1+.22*sin(x*11+y*15+z*2)
    verts.setXYZ(i,x*r+.14*z,y*r-.17*z,z)
  }
  peak.computeVertexNormals()
  const roof=new T.CylinderGeometry(.41,1,1,4,1).rotateY(PI/4).rotateX(PI/2)
  cone.rotateX(PI/2)
  const matrix=new T.Object3D(),color=new T.Color(),up=V(0,0,1),v=V()
  // Paint miniature contact shadows once in plate coordinates.
  const frosting=parent.getObjectByName('icing').material.map.image
  const ctx=frosting.getContext('2d')
  ctx.translate(frosting.width/2,frosting.height/2)
  ctx.scale(frosting.width/11,-frosting.height/11)
  const shadow=(x,y,r,a=.53)=>{
    const g=ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,'rgba(39,7,23,'+a+')')
    g.addColorStop(1,'rgba(39,7,23,0)')
    ctx.fillStyle=g
    ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  const sets=new Map()
  function draw(g,col,pt,w,h,d,angle=0,bright=false){
    if(!bright&&pt.z-d/2<=.55)shadow(pt.x+.036,pt.y-.025,w*1.52)
    const key=g.uuid+bright
    if(!sets.has(key))sets.set(key,{g,bright,items:[]})
    matrix.position.copy(pt);matrix.scale.set(w,h,d)
    if(typeof angle==='number')matrix.rotation.set(0,0,angle)
    else matrix.quaternion.setFromUnitVectors(up,angle)
    matrix.updateMatrix()
    sets.get(key).items.push([matrix.matrix.clone(),col])
  }
  const beam=(a,b,w,col)=>{
    v.subVectors(b,a)
    const length=v.length()
    draw(box,col,a.clone().lerp(b,.5),w,w,length+.006,v.normalize())
  }
  const pt=(xy,z)=>V(xy.x,xy.y,z)
  const paris=project(2.35,48.85)
  const pole=(x,y,z)=>V(paris.x+x,paris.y+y,.545+z)
  // Four tapered iron trusses, alternating diagonal braces and viewing decks.
  const lectern=[[0,.56],[.46,.36],[.81,.22],[1.04,.135],[1.88,.059],[2.23,.047]]
  const brass=0xe68c28,iron=0x5b251b,lamp=0xffd469
  shadow(paris.x,paris.y,.94,.33)
  for(const x of [-1,1])for(const y of [-1,1]){
    draw(box,iron,pole(x*.56,y*.56,.037),.15,.15,.074)
    shadow(paris.x+x*.56,paris.y+y*.56,.21)
  }
  for(const x of [-1,1])for(const y of [-1,1]){
    for(let k=1;k<lectern.length;k++){
      const [a,r]=lectern[k-1],[b,s]=lectern[k]
      const q=pole(x*r,y*r,a),e=pole(x*s,y*s,b)
      beam(q,e,.057,k%2?iron:brass)
      beam(pole(x*r*.91,y*r*.91,a),pole(x*s*.91,y*s*.91,b),.024,lamp)
      if(k<4){
        for(let l=0;l<4;l++){
          const a0=l*.25,b0=a0+.25
          const a1=q.clone().lerp(e,a0),b1=q.clone().lerp(e,b0)
          if(l%2===0)a1.x-=x*.091
          else b1.x-=x*.091
          beam(a1,b1,.016,brass)
        }
      }
      if(k>1){
        const left=pole(-x*r,y*r,a),right=pole(-x*s,y*s,b)
        beam(q,right,.021,brass)
        beam(left,e,.022,iron)
        beam(q,left,.027,iron)
        beam(q,pole(x*r,-y*r,a),.028,iron)
        beam(q,pole(x*s,-y*s,b),.018,brass)
      }
      for(let j=0;j<3;j++)draw(ball,0xffda73,q.clone().lerp(e,j/3),.019,.019,.019,0,true)
    }
  }
  // X-braces on both faces of the upper ironwork.
  for(const side of [-1,1]){
    for(let i=0;i<7;i++){
      const u=i/7,v=(i+1)/7
      const h1=1.04+u*.84,h2=1.04+v*.84
      const a=mix(.135,.059,u),b=mix(.135,.059,v)
      for(const flip of [-1,1]){
        beam(pole(a*flip,a*side,h1),pole(-b*flip,b*side,h2),.012,iron)
        beam(pole(a*side,a*flip,h1),pole(b*side,-b*flip,h2),.012,brass)
      }
    }
  }
  for(const [h,r] of [[.46,.43],[.81,.272],[2.02,.133]]){
    draw(box,iron,pole(0,0,h),2*r,2*r,.081)
    draw(box,lamp,pole(0,0,h+.042),2*r+.012,2*r+.012,.021,0,true)
    // Double handrails, with stanchions on the corners of each viewing deck.
    for(const side of [-1,1]){
      const n=h>2?3:7
      for(const z of [.085,.124]){
        draw(box,iron,pole(0,side*r,h+z),2*r,.012,.014)
        draw(box,iron,pole(side*r,0,h+z),.012,2*r,.014)
      }
      for(let j=0;j<n;j++){
        const s=(j*2/n-1)*r
        draw(box,brass,pole(s,side*r,h+.094),.015,.016,.085)
        draw(box,brass,pole(side*r,s,h+.094),.015,.016,.085)
      }
    }
  }
  for(const axis of [0,1,2,3]){
    let prev
    for(let i=0;i<=35;i++){
      const a=i/35*PI
      const k=(axis<2?-1:1)*(.546-.191*sin(a))
      const p=axis%2?pole(k,.535*cos(a),.04+.391*sin(a)):pole(.535*cos(a),k,.04+.391*sin(a))
      if(prev)beam(prev,p,.059,iron)
      if(i%2&&i>5&&i<30){
        const q=axis%2?pole(k,.535*cos(a),.44):pole(.535*cos(a),k,.44)
        beam(p,q,.017,brass)
      }
      prev=p
    }
  }
  beam(pole(0,0,2),pole(0,0,2.48),.032,brass)
  draw(ball,0xffe98d,pole(0,0,2.48),.077,.077,.077,0,true)
  // A tricolour silk flag, curved in two directions and pinned to the mast.
  const cloth=new T.PlaneGeometry(.479,.22,24,7)
  const corners=cloth.attributes.position,tints=[],pattern=corners.array.slice()
  corners.setUsage(T.DynamicDrawUsage)
  for(let i=0;i<corners.count;i++){
    const f=(corners.getX(i)+.2395)/.479
    color.setHex(f<.334?0x1548ef:f<.667?0xffffe7:0xff1622)
    tints.push(color.r,color.g,color.b)
  }
  cloth.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  function flutter(t){
    if(t>8.72)return
    for(let i=0;i<corners.count;i++){
      const x=pattern[3*i]+.2395,y=pattern[3*i+1],f=x/.479
      const curl=.074*f*sin(20*x+4*y-t*5.2)
      const wave=.046*f*cos(13.6*x-t*4.3)
      corners.setXYZ(i,paris.x+.01+x-.27*curl*curl,paris.y+curl,.545+2.356+y+wave)
    }
    corners.needsUpdate=true
    cloth.computeVertexNormals()
  }
  flutter(0)
  parent.add(new T.Mesh(cloth,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.7})))

  // Snow caps on the Alps and Pyrenees.
  for(let i=0;i<48;i++){
    const t=i%24/23,east=i<24
    const xy=east?project(6+.4*sin(11*t)+random()*.48,44+t*2.15):project(-1.3+4.1*t,43.21-.64*t+.22*random())
    const h=(east?.59:.31)+random()*.37,r=.28+random()*.12
    draw(peak,i%2?0x789fd3:0x516587,pt(xy,.53+h/2),r,r,h,i)
    draw(peak,0xfffaff,pt(xy,.562+h*.797),r*.51,r*.51,h*.51,i)
  }
  for(const [lon,lat] of cities.slice(1,13)){
    const c=project(lon,lat)
    for(let k=0;k<7;k++){
      const p=V(c.x+(k%3-1)*.177,c.y+(Math.floor(k/3)-1)*.17,0)
      const h=.10+random()*.27
      draw(box,k%3?0xffdb9c:0xadc4d2,pt(p,.53+h/2),.143,.127,h)
      draw(roof,k%2?0x802337:0x183161,pt(p,.568+h),.124,.117,.11)
      draw(roof,0xfff9cc,pt(p,.61+h),.079,.077,.046)
      draw(box,0x8c4c48,V(p.x+.04,p.y+.03,.641+h),.027,.023,.072)
      draw(box,0x823f27,V(p.x,p.y-.065,.573),.037,.009,.081)
      for(const sign of [-1,1]){
        draw(box,0xffd376,V(p.x+sign*.041,p.y-.065,.548+h*.55),.029,.009,.039,0,true)
        draw(box,0xffe6a1,V(p.x+.073,p.y+sign*.029,.548+h*.69),.009,.03,.044,0,true)
      }
    }
  }
  for(let k=0;k<160;k++){
    const a=TAU*random(),r=.87+random()*2.85
    const x=r*cos(a),y=r*sin(a)
    if(abs(x)<.68&&y>1.3)continue
    const h=.12+random()*.22
    draw(cone,k%2?0x178476:0x08534a,V(x,y,.518+h*.36),h*.36,h*.36,h*.71,k)
    draw(cone,0xfffafa,V(x,y,.523+h*.535),h*.287,h*.287,h*.6,k)
    draw(cone,0x08534a,V(x,y,.534+h*.666),h*.232,h*.232,h*.54,k)
    draw(cone,0xfffafa,V(x,y,.547+h*.84),h*.181,h*.181,h*.46,k)
  }
  for(const {g,items,bright} of sets.values()){
    const material=bright?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.58})
    const inst=new T.InstancedMesh(g,material,items.length)
    for(let j=0;j<items.length;j++){
      inst.setMatrixAt(j,items[j][0]);inst.setColorAt(j,color.setHex(items[j][1]).multiplyScalar(bright?2.36:1))
    }
    parent.add(inst)
  }
  return {paris,flutter}
}

function cosmos(scene,random){
  const specks=new T.BufferGeometry(),pos=[],light=[],col=new T.Color()
  for(let i=0;i<5800;i++){
    const a=TAU*random(),v=2*random()-1,r=Math.sqrt(1-v*v)
    pos.push(38*r*cos(a),38*v,38*r*sin(a))
    col.setHex([0xffdbac,0xacebff,0xd1bdff,0xffffff][i%4]).multiplyScalar(.2+random()**3*3.1)
    light.push(col.r,col.g,col.b)
  }
  specks.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  specks.setAttribute('color',new T.Float32BufferAttribute(light,3))
  const stars=new T.Points(specks,new T.PointsMaterial({vertexColors:true,size:.042,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  scene.add(stars)
  const space=new T.Mesh(new T.SphereGeometry(45,42,30),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 v;
      void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      varying vec3 v;
      void main(){
        vec3 p=normalize(v);
        float amt=pow(max(0.,dot(p,normalize(vec3(-.69,.2,-1.)))),12.);
        float milky=pow(1.-abs(dot(p,normalize(vec3(.4,.8,-.1)))),7.);
        float haze=sin(p.x*11.+cos(p.y*8.))*.3+.6+.1*cos(33.*p.x+50.*p.y);
        vec3 col=vec3(.002,.003,.022)+vec3(.033,.014,.19)*milky*haze+vec3(.007,.102,.205)*amt;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  scene.add(space)
  const halo=texture(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#fff');g.addColorStop(.24,'#ffb34eaa');g.addColorStop(1,'#ff783300')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  const flare=new T.Sprite(new T.SpriteMaterial({map:halo,depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
  scene.add(flare)
  return {stars,flare}
}

function glitter(scene,random){
  const scraps=new T.InstancedMesh(new T.OctahedronGeometry(.5),new T.MeshBasicMaterial(),328)
  const bits=[],matrix=new T.Object3D(),color=new T.Color()
  scraps.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scraps.frustumCulled=false
  for(let i=0;i<scraps.count;i++){
    const angle=TAU*random(),az=TAU*random()
    bits.push({angle,phase:random(),r:random(),v:V(cos(angle)*cos(az),sin(angle)*cos(az),sin(az))})
    scraps.setColorAt(i,color.setHex([0xffba24,0xfffcab,0xfff3db,0x357fff,0xff0c27][i%5]).multiplyScalar(2.2))
  }
  scene.add(scraps)
  return (time,from,to,lift,inhale)=>{
    let n=0
    const emit=(p,size,i)=>{
      if(size<.0004)return
      matrix.position.copy(p)
      matrix.scale.set(size,.55*size,2.52*size)
      matrix.rotation.set(time*7+i,time*3.3+2*i,time*4-i)
      matrix.updateMatrix()
      scraps.setMatrixAt(n++,matrix.matrix)
    }
    const p=V()
    if(time<8.63){
      for(const [i,b] of bits.entries()){
        const a=b.angle+time*2.7,z=(b.phase+.48*time)%1
        if(i<166&&time>2.65){
          const height=.15+.85*lift,radius=height*(1.9+b.r)*(.74+.32*z)
          p.set(from.x+radius*cos(a),from.y+radius*sin(a),from.z+height*(2*z-.7))
          emit(p,.052*height*sin(PI*z)*(1-inhale),i)
        }else if(i>=166&&time>5.6){
          const r=(.17+b.r)*sin(PI*z)
          p.lerpVectors(from,to,z)
          p.y+=r*cos(a)*.64
          p.z+=r*sin(a)+sin(PI*z)*.94
          emit(p,.067*(1-inhale)*sin(PI*z)*step(time,5.6,6.45),i)
        }
      }
    }else{
      for(const [i,b] of bits.entries()){
        const s=(time-8.63-b.r*.18)*.58
        if(s<0||s>1)continue
        p.copy(to).addScaledVector(b.v,(1-(1-s)**3)*(1.3+b.phase*3.4))
        p.y-=2*s*s
        emit(p,.04*(1-s)*(.58+b.r),i)
      }
    }
    scraps.count=n
    scraps.instanceMatrix.needsUpdate=true
  }
}

export function createFrance(scene,camera,monique){
  const world=new T.Group()
  scene.add(world)
  let seed=213871
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
  const polys=continents()
  const planet=makePlanet(world,polys,random)
  const cake=biscuit(polys[0],false),island=biscuit(polys[1],true)
  cake.add(island);world.add(cake)
  const {paris,flutter}=miniatures(cake,random)
  const satellites=overseas(cake)
  const {stars,flare}=cosmos(world,random)
  const scatter=glitter(world,random)
  const hemi=new T.HemisphereLight(0xfff1d3,0x8e9ae9,1.18)
  const key=new T.DirectionalLight(0xffcf98,1.94)
  const blue=new T.DirectionalLight(0x7ad8ff,3.05)
  const shine=new T.DirectionalLight(0xffe6d0,.84)
  key.position.set(-5,7,6);blue.position.set(6,5,-4);shine.position.set(.5,-1.1,2.55)
  world.add(hemi,key,blue,shine)
  const root=monique.root
  world.add(root)
  const mouth=V(),framing=V(),start=V(),aim=V(),eye=V(),track=V(),side=V()
  const bg=scene.background,fog=scene.fog
  const previousCamera={fov:camera.fov,near:camera.near,far:camera.far}
  const previousRoot={position:root.position.clone(),quaternion:root.quaternion.clone(),scale:root.scale.clone(),visible:root.visible}
  scene.background=new T.Color(0x030921);scene.fog=null
  function update(t,dt,talk=0){
    const tall=1-step(camera.aspect,.6,1.43)
    const squeeze=max(1,.79/camera.aspect)
    const reveal=step(t,0,2.68),lift=step(t,2.5,4.8),arrival=step(t,3.24,5.22)
    const breath=step(t,5.1,6.6),inhale=step(t,6.28,8.69),bite=step(t,8.33,8.67)
    const chew=sin(step(t,8.61,9.43)*PI)
    const closeup=step(t,6.14,8.66),end=step(t,9.05,11.86)
    const settle=sin(t*1.5)*.069
    const attack=(1-end)*closeup
    const eat=step(t,5.21,6.82)*(1-step(t,8.62,8.83))
    const giant=2.57+.32*arrival+.13*chew+.53*step(t,8.67,9.74)
    root.visible=t>3.12
    root.rotation.set(.12+.075*eat+.04*chew+.14*end,-.84+.54*attack+.58*end,-.03-.081*eat+.1*end+.045*sin(t*2.47)*end)
    root.scale.set(giant*(1+.072*chew),giant*(1-.09*chew),giant)
    root.position.set(
      5.57-3.52*tall+7.3*(1-arrival)-.81*attack+(.64+.17*tall)*end,
      -3.76+1.22*tall+settle-.89*end,
      .94+.39*tall+.88*attack+.21*eat
    )
    monique.update(dt,{time:t,growth:1,speed:0,roll:.38*(1-arrival)+.057*sin(t*1.1),talk,anger:1-end,eat})
    root.updateMatrixWorld(true)
    mouth.set(0,1.84,1.045).applyMatrix4(root.matrixWorld)

    // World positions align exactly at the start. The island and mainland
    // retain their separation until the last turn toward the mouth.
    start.set(.53+.45*tall+.19*breath,.48-1.82*tall+settle,4.72+.08*breath)
    cake.position.set(0,0,R+.02).lerp(start,lift).lerp(mouth,inhale)
    cake.position.y+=sin(PI*inhale)*.34
    cake.position.z+=sin(PI*inhale)*.88+.05*bite
    const extent=mix(unit,.41,lift)*(1+.03*breath)*(1-.953*inhale)*(1-step(t,8.58,8.72))
    cake.scale.setScalar(max(.00001,extent))
    cake.rotation.set(-.21*lift-.055*sin(1.7*t)*lift,-.24*lift+.10*lift*sin(2*t)+.64*sin(inhale*PI*2),.075*lift*sin(2.23*t)+1.23*sin(inhale*PI*1.7)-.56*inhale)
    cake.visible=t<8.72
    island.rotation.z=.024*sin(t*6)*lift
    flutter(t)
    satellites(t)
    planet(t,lift)
    stars.rotation.z=t*.006
    scatter(t,cake.position,mouth,lift,inhale)
    const flash=sin(PI*step(t,8.56,9.03))
    flare.position.copy(mouth);flare.position.z+=.24
    flare.scale.setScalar(1+flash*6.9)
    flare.material.opacity=flash*.67
    flare.visible=flash>.01

    // A continuous orbital crane starts below the Eiffel tower, rises over the
    // biscuit and hands the framing off to the planet-wide tracking shot.
    const a=-.23+.46*reveal
    aim.set(paris.x*unit*(1-reveal),paris.y*unit*(1-reveal),R+.02+unit*(1.4-reveal))
    const dist=mix(.322+.053*tall,1.25+.84*tall,reveal)*squeeze
    const tilt=mix(1.21,.205,reveal)
    eye.set(sin(a)*sin(tilt),-cos(a)*sin(tilt),cos(tilt)).multiplyScalar(dist).add(aim)
    framing.set(2.69-1.54*tall,.42+.007*tall,4.15)
    track.set(framing.x-.34,framing.y+.31,4.15+(7.74+3.38*tall)*squeeze)
    aim.lerp(framing,lift)
    eye.lerp(track,lift)
    if(t>6.14){
      side.copy(mouth)
      side.x-=.18+.68*(1-closeup)+.74*sin(PI*closeup)
      side.y+=.56
      aim.lerp(side,closeup)
      track.copy(side).add(V(-.87,.05,4.14*squeeze+.51*tall))
      eye.lerp(track,closeup)
      framing.set(2.68-tall*1.06,.77-tall*1.73,1.22)
      track.set(framing.x+.55,framing.y+.42,1.22+(12.47+3.1*tall)*squeeze)
      aim.lerp(framing,end)
      eye.lerp(track,end)
    }
    camera.position.copy(eye)
    camera.up.set(0,1,0)
    camera.lookAt(aim)
    camera.rotateZ(-.04*(1-reveal)+.04*sin(t*3)*lift*(1-end)+.04*chew)
    camera.fov=45+3*lift-3.1*attack+2.2*chew
    camera.near=.009+.036*lift
    camera.far=120
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld(true)
  }
  update(0,0)
  return {update,dispose(){
    root.removeFromParent()
    root.position.copy(previousRoot.position)
    root.quaternion.copy(previousRoot.quaternion)
    root.scale.copy(previousRoot.scale)
    root.visible=previousRoot.visible
    Object.assign(camera,previousCamera)
    camera.updateProjectionMatrix()
    scene.background=bg;scene.fog=fog
    world.removeFromParent()
    const resources=new Set()
    world.traverse(o=>{
      if(o.isInstancedMesh||o.isLight)resources.add(o)
      if(o.geometry&&!o.isSprite)resources.add(o.geometry)
      if(o.material){
        resources.add(o.material)
        if(o.material.map)resources.add(o.material.map)
        if(o.material.uniforms?.uMap)resources.add(o.material.uniforms.uMap.value)
      }
    })
    for(const obj of resources)obj.dispose?.()
  }}
}
