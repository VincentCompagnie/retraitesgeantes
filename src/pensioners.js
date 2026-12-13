import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// Build one indexed, vertex-coloured mesh per moving part. Templates and their
// GPU resources belong to the module, instances only own their transforms.
const material = new T.MeshStandardMaterial({vertexColors:true, roughness:.66})
// Object-space grain and woven fibres fade out below their pixel footprint.
// Keeping these local prevents the texture from swimming as the figure moves.
const knit = material.clone()
knit.onBeforeCompile=shader=>{
  const varying='varying vec3 vSurface; varying float vKnit;\n'
  shader.vertexShader='attribute float cloth;\n'+varying+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvSurface=position;vKnit=cloth;')
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 thread = vSurface * 685.;
    float aliasing = 1. - smoothstep(0.55,3.8,length(fwidth(thread)));
    float yarn = sin(thread.z * .7 + thread.x + sin(thread.y)*.9) * cos(thread.y * .72);
    vec3 grain = fract((vSurface * 1030.) * vec3(.1031,.1030,.0973));
    grain += dot(grain,grain.yzx+33.33);
    float rib=sin(148.*(vSurface.x+.4*vSurface.z)+sin(112.*vSurface.y));
    float ribFade=1.-smoothstep(.85,2.7,length(fwidth(thread*.28)));
    float grainValue = fract((grain.x+grain.y)*grain.z)-.5;
    float fibers = aliasing*(.22*yarn+.12*grainValue)+.073*ribFade*rib;
    diffuseColor.rgb *= 1.+mix(.109*aliasing*grainValue, fibers, vKnit);
  `).replace('#include <opaque_fragment>',`
    float nap=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=sqrt(max(diffuseColor.rgb,vec3(0.)))*nap*mix(.09,.27,vKnit);
    #include <opaque_fragment>
  `)
}
const skinMaterial = material.clone()
skinMaterial.onBeforeCompile=shader=>{
  const varying='varying vec3 vSurface; varying vec3 vFiber;\n'
  shader.vertexShader='attribute vec3 fiber;\n'+varying+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvSurface = position;vFiber=fiber;')
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float fade = 1. - smoothstep(1.,5.,length(fwidth(vSurface)));
    vec3 grain = fract(vSurface*vec3(.1031,.1030,.0973));
    grain += dot(grain,grain.yzx+33.33);
    float freckles=fract((grain.x+grain.y)*grain.z)-.5;
    float hairMask=1.-smoothstep(.125,.375,abs(vFiber.z-1.));
    float eyeMask=1.-smoothstep(.125,.375,abs(vFiber.z-2.));
    float lipMask=1.-smoothstep(.125,.375,abs(vFiber.z-3.));
    float blush=smoothstep(.03,.24,diffuseColor.r-diffuseColor.g)*(1.-hairMask);
    // Flow along each sculpted lock. Screen derivatives remove the finest
    // filaments first, avoiding shimmer when seen from the road camera.
    float p=6.2831853*vFiber.x;
    float q=vFiber.y;
    float wave=p+.05*sin(8.*p+7.*q)+.21*sin(q*5.+p*2.);
    float fw=fwidth(p)+.02*fwidth(q);
    float threads=.13*cos(13.*wave)*exp(-23.*fw*fw)
      +.17*sin(37.*wave+3.*q)*exp(-180.*fw*fw)
      +.115*sin(61.*wave-8.*q)*exp(-480.*fw*fw);
    diffuseColor.rgb *= 1.+fade*(.22*freckles-.23*blush*smoothstep(.36,.5,freckles))
      +hairMask*(threads-.15+.11*sin(q*8.+p*3.));
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor,.41,hairMask*.68+lipMask);
    roughnessFactor=mix(roughnessFactor,.185,eyeMask);
  `).replace('#include <opaque_fragment>',`
    vec3 sight=normalize(vViewPosition);
    float rim=1.-clamp(dot(normal,sight),0.,1.);
    float hairShine=pow(max(0.,dot(normal,normalize(vec3(-.25,.78,.62)))),9.);
    outgoingLight += vec3(1.,.345,.183)*(.09*rim*rim+.018)*blush;
    outgoingLight += hairMask*vec3(1.,.88,.75)*(.115*hairShine+.185*rim*rim);
    outgoingLight += vec3(.055,.107,.194)*eyeMask*pow(rim,.7);
    #include <opaque_fragment>
  `)
}

// Soft vertex occlusion, baked once per character template. Five orthogonal
// and diagonal silhouettes pick up nearby brows, folds, buttons and seams
// without per-frame contact-shadow passes.
function ambientShading(b,face) {
  const N=46, count=b.pos.length/3, distance=face?550:.69
  const depth1=new Float32Array(N*N),depth2=new Float32Array(N*N)
  const weights=new Float32Array(count),shade=new Float32Array(count)
  const p=b.pos,n=b.nrm
  const directions=[[1,0,0],[0,1,0],[0,0,1],[.66,.47,.59],[-.66,.47,.59]]
  const bin=new Int32Array(count),z=new Float32Array(count)
  for(const direction of directions){
    const d=vec(...direction).normalize()
    const u=d.clone().cross(abs(d.y)<.8?upright:vec(1,0,0)).normalize()
    const v=d.clone().cross(u)
    depth1.fill(-Infinity);depth2.fill(Infinity)
    const scale=(N-3)/distance,y0=face?35:.24,z0=face?0:.1
    for(let i=0,k=0;i<count;i++,k+=3){
      const x=p[k],y=p[k+1]-y0,w=p[k+2]-z0
      const a=1+Math.floor(N/2+scale*(x*u.x+y*u.y+w*u.z))
      const q=1+Math.floor(N/2+scale*(x*v.x+y*v.y+w*v.z))
      if(a<1||q<1||a>=N-1||q>=N-1){bin[i]=-1;continue}
      const h=bin[i]=a+N*q
      const depth=z[i]=x*d.x+y*d.y+w*d.z
      if(depth>depth1[h])depth1[h]=depth
      if(depth<depth2[h])depth2[h]=depth
    }
    for(let i=0,k=0;i<count;i++,k+=3){
      const h=bin[i]
      if(h<0)continue
      const c=n[k]*d.x+n[k+1]*d.y+n[k+2]*d.z
      const weight=c*c, map=c<0?depth2:depth1
      const bias=1.1-.79*abs(c)
      let sum=0
      for(let j=0;j<5;j++) {
        const sample=map[h+(j===0?0:j===1?-1:j===2?1:j===3?-N:N)]
        const delta=(c<0?-1:1)*(sample-z[i])*scale-bias
        if(delta>0)sum+=min(1,delta*.62)*max(0,1-delta*.022)
      }
      weights[i]+=weight
      shade[i]+=weight*sum*.2
    }
  }
  for(let i=0,k=0;i<count;i++,k+=3){
    const ao=min(1,shade[i]/max(.1,weights[i]))
    b.rgb[k]*=1-(face ? .47:.58)*ao
    b.rgb[k+1]*=1-.59*ao
    b.rgb[k+2]*=1-.64*ao
  }
}
const templates = new Map()
const sphere = new T.SphereGeometry(1, 13, 9)
const small = new T.SphereGeometry(1, 8, 6)
const box = new T.BoxGeometry()
const side = [-1, 1], pi = Math.PI
const vec = (...p)=>new T.Vector3(...p)
const white = 0xfff8de, silver = 0xc3d1db, iron = 0x455664, ink = 0x18202d
const hair = 0xf2eee3, grey = 0xa2a9ba, boots = 0x553535
const upright = vec(0,1,0)

// Body paint, wheel hubs, glass and lamps share a single analytic reflection
// of the upper sky, bright horizon, façades and street. They remain legible
// in the small orthographic tactical view without requiring a second scene.
const gold=0xf9aa28, paleGold=0xffdb79, oxblood=0x9e1938
const coachwork=new T.MeshStandardMaterial({vertexColors:true,roughness:.34})
const glass=new T.MeshStandardMaterial({
  transparent:true,opacity:.13,depthWrite:false,roughness:.12,
  side:T.DoubleSide,color:0x638d9a,forceSinglePass:true
})
const reflectedStreet=`
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float horizon=ray.y+.024*sin(ray.x*21.)+.007*cos(ray.z*50.);
  float fresnel=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
  vec3 road=mix(vec3(.032,.029,.045),vec3(.29,.215,.188),smoothstep(-.78,-.13,horizon));
  vec3 sky=mix(vec3(1.,.86,.68),vec3(.13,.41,.76),smoothstep(.07,.82,horizon));
  float windowBand=pow(.5+.5*cos(ray.x*22.+ray.z*16.),7.);
  float strip=pow(max(0.,1.-abs(horizon-.08)*14.),2.);
  vec3 glint=mix(road,sky,smoothstep(.03,.13,horizon));
  glint+=vec3(.91,.97,1.)*(strip*.86+.47*windowBand*smoothstep(-.03,.22,horizon)*(1.-smoothstep(.44,.67,horizon)));
  glint+=vec3(3.2,2.4,1.9)*pow(max(0.,dot(ray,normalize(vec3(-.57,.73,.32)))),92.);
`
coachwork.onBeforeCompile=shader=>{
  shader.vertexShader='attribute float finish; varying float vFinish;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>', '#include <begin_vertex>\nvFinish=finish;')
  shader.fragmentShader='varying float vFinish;\n'+shader.fragmentShader.replace(
    '#include <opaque_fragment>',reflectedStreet+`
      if(vFinish>3.5) {
        outgoingLight+=diffuseColor.rgb*2.15;
      } else if(vFinish>2.5) {
        outgoingLight=outgoingLight*.63+vec3(1.,.59,.094)*glint*(.94+.28*fresnel);
      } else if(vFinish>1.5) {
        outgoingLight+=glint*(.078+.39*fresnel);
      } else if(vFinish>.5) {
        outgoingLight=outgoingLight*.39+glint*vec3(.85,.935,1.);
      }
      #include <opaque_fragment>
    `)
}
glass.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',reflectedStreet+`
    outgoingLight=glint*.85+vec3(.05,.13,.18);
    diffuseColor.a=min(.55,.085+.44*fresnel+.13*strip+.084*windowBand);
    #include <opaque_fragment>
  `)
}
const finishes=new Map([
  [silver,1],[0x3577a7,2],[0xb92b31,2],[0x225181,2],[0x821b29,2],[0xe1222c,2],
  [0x077a84,2],[0x198b91,2],[0xbd2545,2],[gold,3],[paleGold,3],
  [0xfffece,4],[0xfa3616,4],[0xfd8c17,4]
])

// A baked radial falloff gives the headlamps a warm glow without adding
// punctual lights or a full-screen bloom pass for every vehicle.
function lampMaterial() {
  const size=64, data=new Uint8Array(size*size*4)
  for(let i=0;i<size*size;i++) {
    const x=(i%size+.5)/size*2-1,y=(Math.floor(i/size)+.5)/size*2-1
    const a=Math.max(0,1-Math.hypot(x,y))
    data.set([255,187,86,Math.round(222*a**3)],i*4)
  }
  const map=new T.DataTexture(data,size,size)
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  return new T.SpriteMaterial({map,blending:T.AdditiveBlending,transparent:true,opacity:.75,depthWrite:false})
}
const lightHalo=lampMaterial()
function headlamp(b,parent,x,y,z,r,metal=silver) {
  b.line(metal,r,[x,y,z-r*.44],[x,y,z],r,22)
  b.line(ink,r*.88,[x,y,z],[x,y,z+r*.05],r*.88,20)
  b.oval(0xffcf6e,x,y,z+r*.067,r*.83,r*.83,r*.29)
  b.oval(0xfffece,x,y+r*.035,z+r*.18,r*.695,r*.699,r*.24)
  b.add(new T.TorusGeometry(r*.746,r*.044,5,20),0xfffece,[x,y,z+r*.238])
  const halo=new T.Sprite(lightHalo)
  halo.position.set(x,y,z+r*.5)
  halo.scale.setScalar(r*7.7)
  parent.add(halo)
}
function windows(parent,open) {
  const g=new Batch()
  const xWidth=open ? .762:.62
  const bottom=open?1.014:1.027,top=open?1.194:1.639
  patch(g,12,4,(u,t)=>{
    const x=(2*u-1)*(xWidth-.055*t)
    return [x,bottom+(top-bottom)*t,(open ? .584-.185*t:.515-.305*t)+.042*(1-(2*u-1)**2),white]
  },false)
  if(!open)for(const s of side) {
    patch(g,10,5,(u,t)=>{
      const x=s*(.656-.079*t)
      const z= -.451+u*(.988-.337*t)
      return [x,.965+t*.671,z,white]
    },false,s>0)
    patch(g,8,5,(u,t)=>[s*(.65-.079*t),.96+t*(.4+.24*u),-1.305+t*.32+u*(.846-.32*t),white],false,s>0)
  }
  const windscreen=g.mesh(parent,'glass')
  windscreen.castShadow=windscreen.receiveShadow=false
  windscreen.material=glass
}

class Batch {
  smooth=[]; lenses=null
  pos=[]; nrm=[]; rgb=[]; idx=[]; far=[]; eyes=[]; finish=[]
  fiber=[]; hairStart=Infinity; brows=[]; iris=[]
  add(g,color,at,scale=[1,1,1],rot=[0,0,0]) {
    const q = rot.isQuaternion ? rot : new T.Quaternion().setFromEuler(new T.Euler(...rot))
    const tr = new T.Matrix4().compose(vec(...at), q, vec(...scale))
    const nt = new T.Matrix3().getNormalMatrix(tr)
    const p = vec(), n = vec(), c = new T.Color(color)
    const a = g.attributes, start = this.pos.length/3
    const finish=finishes.get(color)||0
    for (let i=0;i<a.position.count;i++) {
      p.fromBufferAttribute(a.position,i).applyMatrix4(tr)
      n.fromBufferAttribute(a.normal,i).applyNormalMatrix(nt)
      this.pos.push(p.x,p.y,p.z)
      this.finish.push(finish)
      this.nrm.push(n.x,n.y,n.z)
      // Dark undersides unify the small details even under ambient light.
      const k = .93 + .07*n.y + .22*Math.min(0,n.y)
      this.rgb.push(c.r*k,c.g*k,c.b*k)
    }
    const first=this.idx.length
    if (g.index) for (const i of g.index.array) this.idx.push(start+i)
    else for (let i=0;i<a.position.count;i++) this.idx.push(start+i)
    // At distance keep the principal shapes. Omit the smallest beads and
    // facial accents. Their widths are then fractions of a pixel.
    const size=Math.max(...scale)
    if(!(g===sphere||g===small) || (size>.026 && size<1)||size>14)
      for(let j=first;j<this.idx.length;j++)this.far.push(this.idx[j])
  }
  oval(c,x,y,z,w,h=w,d=w,r) {
    const size=Math.max(w,h,d)
    this.add((size>.105 && size<1)||size>14 ? sphere : small, c,[x,y,z],[w,h,d],r)
  }
  slab(c,x,y,z,w,h,d,r=0,rot) {
    if (r) this.add(new RoundedBoxGeometry(w,h,d,1,r), c,[x,y,z],undefined,rot)
    else this.add(box,c,[x,y,z],[w,h,d],rot)
  }
  line(c,r,start,end,r2=r,sides=7) {
    const a=vec(...start), b=vec(...end), dir=b.clone().sub(a)
    const q = new T.Quaternion().setFromUnitVectors(upright,dir.clone().normalize())
    this.add(new T.CylinderGeometry(r2,r,dir.length(),sides),c,a.lerp(b,.5).toArray(),undefined,q)
  }
  bend(c,r,path,closed=false) {
    const curve = new T.CatmullRomCurve3(path.map(p=>vec(...p)),closed)
    this.add(new T.TubeGeometry(curve,path.length*2,r,5,closed),c,[0,0,0])
  }
  mesh(parent,name,x=0,y=0,z=0) {
    const face=name==='head'
    const cloth=name==='torso'||name.startsWith('arm')
    if(face||name==='torso')ambientShading(this,face)
    const g = new T.BufferGeometry()
    for(const [attr,data] of [['position',this.pos],['normal',this.nrm],['color',this.rgb]])
      g.setAttribute(attr,new T.Float32BufferAttribute(data,3))
    g.setIndex(this.idx)
    if(face) {
      this.expressions(g)
      const coordinates=new Float32Array(this.pos.length)
      for(const [first,end,m,kind] of this.fiber) {
        const rows=(end-first)/3/m-1
        for(let i=first;i<end;i+=3) {
          const v=(i-first)/3
          coordinates[i]=(v%m)/m
          coordinates[i+1]=Math.floor(v/m)/max(1,rows)
          coordinates[i+2]=kind
        }
      }
      g.setAttribute('fiber',new T.BufferAttribute(coordinates,3))
    }
    if(cloth) {
      const fabric=new Uint8Array(this.pos.length/3).fill(1)
      for(const [a,b] of this.smooth)fabric.fill(0,a,b)
      g.setAttribute('cloth',new T.BufferAttribute(fabric,1))
    }
    const hard=this.finish.some(x=>x>0)
    if(name.startsWith('arm')) {
      const bend=new Float32Array(this.pos.length)
      for(let j=0;j<this.pos.length;j+=3) {
        const y=this.pos[j+1]+.252,z=this.pos[j+2]+.015
        const w=min(1,max(0,(z-.043)/.112))
        bend[j+1]=(y*(cos(.41)-1)+z*sin(.41))*w
        bend[j+2]=(-y*sin(.41)+z*(cos(.41)-1))*w
      }
      g.morphTargetsRelative=true
      g.morphAttributes.position=[new T.BufferAttribute(bend,3)]
    }
    if(!face&&!cloth&&hard) g.setAttribute('finish',new T.Uint8BufferAttribute(this.finish,1))
    const mesh = new T.Mesh(g, face ? skinMaterial : cloth ? knit : hard ? coachwork : material)
    mesh.name=name
    mesh.castShadow = mesh.receiveShadow = true
    if(!face&&!cloth) {
      mesh.position.set(x,y,z)
      parent.add(mesh)
      return mesh
    }
    const group=new T.Group()
    group.name=name; group.position.set(x,y,z)
    parent.add(group)
    const lod=new T.LOD()
    group.add(lod)
    mesh.name=name+'Detail'
    lod.addLevel(mesh,0)
    if(this.lenses) {
      const lens=this.lenses.mesh(mesh,'lenses')
      lens.material=glass
      lens.castShadow=lens.receiveShadow=false
    }
    // Distant models reuse the GPU vertex buffers, with a sparser index.
    const far=new T.BufferGeometry()
    for(const key in g.attributes)far.setAttribute(key,g.getAttribute(key))
    far.setIndex(this.far)
    const coarse=new T.Mesh(far,material)
    coarse.visible=false
    coarse.castShadow=coarse.receiveShadow=true
    lod.addLevel(coarse,13,.08)
    return group
  }
  expressions(g) {
    const blink=new Float32Array(this.pos.length)
    const jaw=new Float32Array(this.pos.length)
    const emotion=new Float32Array(this.pos.length)
    const gaze=new Float32Array(this.pos.length)
    for(const [first,end] of this.brows) for(let j=first;j<end;j+=3) {
      const x=this.pos[j]
      emotion[j+1]=(x<0?8:-5)+abs(x)*.032
    }
    for(const [first,end] of this.iris) for(let j=first;j<end;j+=3){
      gaze[j]=3.25
      gaze[j+1]=.9
      gaze[j+2]=this.pos[j]>0?-1.07:1.07
    }
    for(let j=this.hairStart;j<this.pos.length;j+=3){
      const x=this.pos[j],y=this.pos[j+1],z=this.pos[j+2]
      const f=max(0,(abs(x)-212)/72)*max(0,1-(y-170)**2/66000)*min(1,max(0,(100-z)/160))
      emotion[j]=3.8*f;emotion[j+1]=11*f;emotion[j+2]=-7.7*f
    }
    for(const [a,end,eyeY] of this.eyes) {
      for(let j=a;j<end;j+=3) {
        const y=this.pos[j+1]-eyeY
        const slant=(Math.abs(this.pos[j])-77)*.28
        const weight=1-Math.max(0,Math.abs(y-slant)-27)/30
        blink[j+1]=Math.min(1,Math.max(0,weight))*(slant-y-6)*.95
      }
    }
    for(let i=0;i<this.pos.length;i+=3) {
      const x=this.pos[i], y=this.pos[i+1], z=this.pos[i+2]
      if(y< -85 && z>75) {
        const w=Math.min(1,(-y-85)/86)*Math.min(1,(z-75)/86)*Math.exp(-x*x/18000)
        jaw[i+1]=w*36
        jaw[i+2]=-w*4
      }
    }
    g.morphTargetsRelative=true
    g.morphAttributes.position=[blink,jaw,emotion,gaze].map(data=>new T.BufferAttribute(data,3))
  }
}

// The face, hairstyle and costumes are continuous parametric surfaces. Values
// local to a head are in millimetres. Each surface carries its own painted
// lighting, allowing the entire head to render in one pass.
const tau=2*pi
const {sin,cos,abs,pow,exp,max,min,sqrt}=Math
const paint=c=>new T.Color(c)
const darken=(c,k)=>paint(c).multiplyScalar(k)
const blend=(a,b,t)=>paint(a).lerp(paint(b),max(0,min(1,t)))
const bell=(a,b=0)=>exp(-a*a-b*b)

function patch(b,m,n,f,wrap=true,flip=false) {
  const offset=b.pos.length/3, cols=wrap?m:m+1
  const p=new Float32Array((n+1)*cols*3), index=[]
  const col=paint(0)
  for(let j=0;j<=n;j++) for(let i=0;i<cols;i++){
    const [x,y,z,c,k=1]=f(i/m,j/n,i,j)
    const a=j*cols+i,d=j*cols+(i+1)%cols
    p[3*a]=x;p[3*a+1]=y;p[3*a+2]=z
    col.set(c).multiplyScalar(k)
    b.rgb.push(col.r,col.g,col.b)
    b.finish.push(finishes.get(c)||0)
    if(i<m&&j<n) {
      if(!flip) index.push(a,d,a+cols,d,d+cols,a+cols)
      else index.push(a,a+cols,d,d,a+cols,d+cols)
    }
  }
  // Skip intermediate rows in both directions for the distant index.
  const du=m>17 ? 3 : m>7 ? 2 : 1, dv=n>9 ? 3 : 2
  for(let j=0;j<n;j+=dv) for(let i=0;i<m;i+=du) {
    const right=i+du>=m ? (wrap?0:m) : i+du
    const a=offset+j*cols+i,d=offset+j*cols+right
    const step=min(dv,n-j)*cols
    if(!flip) b.far.push(a,d,a+step,d,d+step,a+step)
    else b.far.push(a,a+step,d,d,a+step,d+step)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(p,3))
  geo.setIndex(index)
  geo.computeVertexNormals()
  const normals=geo.attributes.normal.array
  for(const a of index) b.idx.push(a+offset)
  for(let i=0;i<p.length;i++){
    b.pos.push(p[i])
    b.nrm.push(normals[i])
  }
}

function spline(rows,t) {
  const a=t*(rows.length-1)
  const i=min(rows.length-2,Math.floor(a)), f=a-i
  const p=rows[max(0,i-1)], q=rows[i], r=rows[i+1], s=rows[min(rows.length-1,i+2)]
  return q.map((v,j)=>v+.5*f*((r[j]-p[j])+f*((2*p[j]-5*v+4*r[j]-s[j])+f*(3*(v-r[j])+s[j]-p[j]))))
}

// Tapered swept curves with rotation-minimising frames. The fourth and
// optional fifth control values give the local width and thickness.
function sweep(b,c,rows,m=7,n=rows.length*2,strands=false) {
  const start=b.pos.length
  let axis,thick,point,r,depth
  patch(b,m,n,(u,t,i)=>{
    if(!i) {
      const [x,y,z,w,h=w]=spline(rows,t)
      point=vec(x,y,z);r=max(.00001,w);depth=max(.00001,h)
      const dir=vec(...spline(rows,min(1,t+.005))).sub(vec(...spline(rows,max(0,t-.005)))).normalize()
      if(!axis) axis=abs(dir.z)<.94?vec(0,0,1):vec(0,1,0)
      thick=dir.clone().cross(axis).normalize()
      axis=thick.clone().cross(dir).normalize()
    }
    const a=u*tau
    const wave=strands?1+.053*cos(5*a+2*t)+.021*sin(a*3+6*t):1
    const p=point.clone().addScaledVector(axis,cos(a)*depth*wave).addScaledVector(thick,sin(a)*r*wave)
    const shade=strands ? (.69+.2*cos(a*5+2*t)+.08*cos(4*a+5*t)+.11*sin(t*4)+.09*t) : (.91+.09*cos(a))
    return [...p.toArray(),c,shade]
  })
  if(strands)b.fiber.push([start,b.pos.length,m,1])
}

function rings(b,c,rows,m=20,n=(rows.length-1)*2,warp=null) {
  rows=rows.map(([y,w,d,z=0,x=0,k=1])=>[y,w,d,z,x,k])
  let row
  patch(b,m,n,(u,t,i)=>{
    if(!i) row=spline(rows,t)
    const [y,rx,rz,z=0,x=0,k=1]=row,a=tau*u
    const xyz=[x+sin(a)*max(.0001,rx),y,z+cos(a)*max(.0001,rz),c,k]
    return warp ? warp(xyz,a,t) : xyz
  })
}

function face(b,type,v) {
  const boss=type==='car'&&v===99
  const walker=type==='walker',lady=walker||type==='scooter',hunter=type==='hunter',driver=type==='car'
  const rim=boss?paleGold:walker?0x632923:driver?0x282534:0xbc1432
  const tone=boss?0xc47854:hunter?0xd58a61:driver?0xf0af80:walker?0xf6c29d:lady?0xf5b99c:0xedaa80
  const strand=boss?0xffefe0:walker?0xf8efdf:driver?0xb7bac4:0xf6f3eb
  const width=boss?1.07:walker ? .95:hunter?1.025:driver ? .91:.985
  const xEye=77,yEye=22, open=walker?18:driver?24:hunter?50:53
  const yMouth= -129
  const skull=[
    [-237,6,118,101],[-226,67,171,44],[-202,119,189,-5],[-169,148,185,-51],
    [-126,168,186,-102],[-85,177,190,-142],[-40,184,190,-174],[0,183,187,-184],
    [40,182,178,-192],[78,187,190,-192],[125,189,181,-184],[175,174,157,-168],
    [212,133,118,-139],[242,69,55,-86],[249,2,-11,-17]
  ]
  function sculpt(x,y,front,back,ca,coloured) {
    const ax=abs(x),w=max(ca,0)
    const socket=bell((ax-78)/50,(y-19)/37)
    const brow=bell((ax-76)/72,(y-72-.29*(ax-74))/23)
    const cheek=bell((ax-117)/57,(y+45)/53)
    const fold=bell((ax-87+.48*(y+96))/10,(y+103)/51)
    const jaw=bell((ax-109)/51,(y+140)/45)
    const lip=bell(x/72,(y-yMouth)/55)
    const tip=bell(x/30,(y-21)/69)
    const chin=bell(x/64,(y+206)/19)
    const wrinkles=2.2*sin(y*.43-ax*.102)*bell((y-116)/26)+1.4*cos(y*.36+ax*.14)*jaw
    const outerCheek=bell((ax-127)/20,(y+75)/53)
    const frown=bell((ax-13)/6,(y-69)/24)
    const browLines=1.7*sin((y-.13*ax)*.54)*bell((y-112)/27,ax/118)
    const depth= -20*socket+17*brow+29*cheek-12*fold+20*jaw-41*lip+17*tip+16*chin
      -7*frown-4*outerCheek+wrinkles+browLines
    const z=(front+back)*.5+(front-back)*.5*(ca>0?pow(ca,.68):ca)+depth*w
    if(!coloured) return z
    const under=bell((ax-75)/58,(y+9)/27)
    const crowd=bell((ax-152)/31,(y-20)/67)
    const c=blend(tone,0xe56458,.58*cheek+.19*crowd+.13*jaw)
    c.lerp(paint(0x9d4342),min(.9,w*(.43*under+.7*socket+.3*fold+.47*lip+.14*chin)))
    const age=sin(y*.43+abs(x)*.088)+.58*sin(y*.94+.15*x)
    const patchiness=sin(y*.32+x*.33)+sin(y*1.72-x*.92)+sin(x*1.8-y*2.7)
    const k=.79+.23*w+.09*brow-.27*fold-.19*under-.25*bell((y+238)/22)
      -.34*bell((y-145)/36)+.037*patchiness+.089*age*(bell((y-120)/41)+jaw+.7*cheek)
    return [x,y,z,c,k]
  }
  function at(x,y) {
    let i=0
    while(i<skull.length-2 && skull[i+1][0]<y) i++
    const t=(i+max(0,min(1,(y-skull[i][0])/(skull[i+1][0]-skull[i][0]))))/(skull.length-1)
    const [,w,f,r]=spline(skull,t)
    return sculpt(x,y,f,r,sqrt(max(0,1-(x/(w*width))**2)),false)
  }
  patch(b,70,53,(u,t)=>{
    const [y,w,f,r]=spline(skull,t)
    const a=tau*u-.63*sin(tau*u)
    return sculpt(w*width*sin(a),y,f,r,cos(a),true)
  })
  // Skin creases follow the sculpted surface rather than floating in front.
  function crease(pts,c=0xa96051,raise=1) {
    sweep(b,c,pts.map(([x,y,w])=>[x,y,at(x,y)+raise,w]),4,7)
  }
  for(let i=0;i<3;i++) {
    const y=95+i*15
    crease([[-102,y+15,.1],[-44,y,1.3],[6,y-4,1.6],[58,y+2,1.1],[107,y+14,.1]],0xc27c62)
  }
  // Oral cavity, curved lips, individually seated upper incisors and tongue.
  const span=walker?57:driver?73:hunter?84:70
  const lipColor=lady?0xb33842:0xad594c
  const mouthPoint=(a,r)=>{
    const x=cos(a)*span*r
    const y=yMouth+sin(a)*open*r-12*cos(a)**2*r+5*cos(a)*r
    const z=213-31*(x/span)**2-8*sin(a)**2*r
    return [x,y,z]
  }
  patch(b,32,5,(t,u)=>{
    const [x,y,z]=mouthPoint(t*tau,.99*u)
    return [x,yMouth+(y-yMouth)*(.85+.15*u),z-13+6*u,blend(0x210611,0x5d1922,u*.91)]
  },true,true)
  const lipStart=b.pos.length
  patch(b,36,5,(u,t,i,j)=>{
    const [x,y,z]=mouthPoint(u*tau,.86+t*.28)
    const base=at(x,y)
    return [x,y,Math.max(z+sin(t*pi)*8-5*t,base+3)*(1-t**5)+(base-3)*t**5,
      blend(lipColor,tone,t**3),.74+.32*sin(t*pi)-.24*sin(u*tau)]
  },true,true)
  b.fiber.push([lipStart,b.pos.length,36,3])
  if (!walker&&!driver) b.oval(0xd05d6a,-7,yMouth-open*.56,192,span*.63,open*.31,17,[0,0,.047])
  for(let i=-3;i<3;i++){
    const x=(i+.5)*span*.274
    const y=yMouth+open*sqrt(1-(x/span)**2)-12*(x/span)**2+5*x/span
    const z=203-20*(x/span)**2
    b.slab(0xffefd1,x,y-(walker?4:driver?10:10),z,span*.28,walker?12:21-abs(x)/18,11,4,[0,.007*x,.003*x])
    if(!walker) {
      const by=yMouth-open*sqrt(1-(x/span)**2)-12*(x/span)**2+5*x/span
      b.slab(0xf6d9ac,x,by+(driver?14:7),z-1,span*.264,driver?19:8,10,3,[0,.008*x,.002*x])
    }
  }
  for(const s of side) {
    // Lobule, helix and folds of the ear
    const e=width*183*s
    b.oval(0xdd8e6e,e,-22,4,36,64,33,[0,.16*s,-.22*s])
    b.oval(0xae5345,e+8*s,-16,27,17,38,10,[0,.2*s,-.22*s])
    sweep(b,tone,[[e+6*s,-65,16,2],[e+24*s,-10,28,8],[e+22*s,23,23,9],[e,30,20,7],[e-13*s,6,24,2]])
    sweep(b,0xf2a783,[[e,-41,31,1],[e+10*s,-14,38,6],[e+4*s,5,39,2]])
    // Eyes are curved almond-shaped patches tucked between two raised lids.
    const eyeStart=b.pos.length
    const ey=yEye+(s>0?1:-1)*3, w=driver?45:walker?47:52
    function lid(t,h) {
      const x=xEye+w*t, a=sqrt(max(0,1-t*t))
      const y=ey+14*t+(h>0?24:28)*a*h
      const z=206-20*t-19*t*t-16*h*h*a*a
      return [x*s,y,z]
    }
    patch(b,16,10,(u,t)=>{
      const [x,y,z]=lid(2*u-1,2*t-1)
      return [x,y,z,blend(0xfff8ea,0xddb8a4,abs(2*u-1)**3+.45*t**3),.92-.44*t**5]
    },false,s<0)
    for (const q of side) {
      patch(b,16,4,(u,t)=>{
        const [x,y,z]=lid(u*2-1,q)
        const Y=y+t*(q>0?25:-19)
        return [x,Y,(z+2)*(1-t)+t*(at(x,Y)-2)+8*sin(t*pi),blend(0xc2765a,tone,t),.79+.2*sin(t*pi)]
      },false,q*s<0)
      const row=[]
      for(let j=-5;j<=5;j++){
        const [x,y,z]=lid(j*.2,q)
        row.push([x,y,z+1,(q>0?4.6:2.4)*(1-.023*j*j)])
      }
      sweep(b,q>0?0x4c302f:0x9e574a,row,6,20)
    }
    const irisStart=b.pos.length
    const iris=driver||walker?0xc69746:lady?0x478b99:0x7d7252
    patch(b,28,7,(u,t,i,j)=>{
      const r=[.01,8,11,12,16,18,19,20][j],a=u*tau
      const dx=cos(a)*r,dy=sin(a)*r
      const t0=(dx-8)/w
      const h=(dy-14*t0)/28
      const c=[ink,ink,ink,0x355754,iris,iris,0x152634,0x3e302e][j]
      return [(xEye-8+dx)*s,ey-2+dy,209-20*t0-19*t0*t0-16*h*h,c,1-.49*sin(a)+.11*sin(13*a)]
    },true,s>0)
    b.oval(0xffffff,s*(xEye-8)-7,ey+6,212+2*s,5.9,5.9,4)
    b.oval(0xfffffa,s*(xEye-8)+7,ey-9,211-2*s,2.4,2.4,3)
    b.eyes.push([eyeStart,b.pos.length,ey])
    b.iris.push([irisStart,b.pos.length])
    b.fiber.push([irisStart,b.pos.length,28,2])
    // Under-eye bags, laugh lines and a small cluster of age spots.
    crease([[38*s,-12,.2],[67*s,-24,2.2],[104*s,-16,2.1],[139*s,19,.1]])
    crease([[63*s,-36,.2],[99*s,-29,1.7],[127*s,-7,.2]],0xba6855)
    for(let i=-1;i<=1;i++) crease([[129*s,29+i*6,.2],[143*s,31+i*11,1.6],[157*s,34+i*19,.1]])
    crease([[57*s,-51,.1],[80*s,-82,2],[104*s,-131,2.3],[106*s,-154,.1]],0xa85643)
    crease([[75*s,-167,.1],[101*s,-174,1.6],[125*s,-163,.1]],0xb36451)
    crease([[9*s,54,.1],[13*s,74,1.6],[23*s,85,.1]],0x964f46)
    for(let j=0;j<5;j++) {
      const x=s*(118+sin(j*3.1+s)*16), y=-48+sin(j*5.2)*11
      b.oval(0xc26c51,x,y,at(x,y)+1,1.4+j*.34,1.1+j*.29,1.4)
    }
    crease([[26*s,81,.1],[32*s,98,1.3],[65*s,111,.1]],0x985140)
    crease([[49*s,-21,.1],[76*s,-36,1.4],[106*s,-30,.2],[120*s,-18,.1]],0xaa5745)
    crease([[59*s,-173,.1],[88*s,-182,1.5],[121*s,-176,.1]],0xaf6350)
    crease([[105*s,-82,.1],[119*s,-111,1.5],[124*s,-141,.3]],0xb76c54)
    // A thick, asymmetric furrowed eyebrow
    const browStart=b.pos.length
    const brow=walker?0x624a40:lady?0x806152:strand
    const shift=(s+1)*3
    sweep(b,brow,[[17*s,43,208,2],[36*s,55,210,lady?10:17],[86*s,80+shift,196,lady?12:19],[130*s,91+shift,161,10],[153*s,78,130,1]],12,15,true)
    if(!lady) for(let j=0;j<3;j++)
      sweep(b,j===1?grey:hair,[[22*s,50,218,1],[58*s,67+j*6,219-j*3,3],[126*s,94+j*3,166,1]],5,6)
    b.brows.push([browStart,b.pos.length])
    if(lady||driver) {
      const frame=walker ? [[20,-14,248],[49,0,234],[109,1,224],[151,-11,190],[131,-43,212],[79,-55,233],[30,-40,243]] :
        driver ? [[20,41,231],[34,56,231],[133,72,194],[147,54,184],[134,-4,197],[68,-18,227],[38,-14,234]] :
      [[18,45,239],[71,74,236],[168,101,191],[148,27,203],[109,-18,225],[52,-20,240],[28,4,244]]
      const outline=frame.map(([x,y,z])=>[s*x,y,z])
      b.bend(rim,walker?4.7:driver?6.6:8.7,outline,true)
      const curve=new T.CatmullRomCurve3(outline.map(p=>vec(...p)),true)
      const centre=walker?[s*83,-22,230]:driver?[s*81,26,222]:[s*84,37,229]
      if(!b.lenses)b.lenses=new Batch()
      patch(b.lenses,28,5,(u,t)=>{
        const p=curve.getPoint(u).lerp(vec(...centre),1-t)
        return [p.x,p.y,p.z+6*(1-t*t),white]
      })
      b.line(rim,5,[s*146,walker?-6:47,194],[s*195,24,2])
      b.oval(0xe5bd73,s*149,walker?-4:56,201,4.6)
      if(lady) {
        b.oval(0xd79c4f,s*184,-74,32,12)
        b.oval(0xfff4dd,s*184,-95,32,18,21,18)
        b.oval(0xffffff,s*180,-90,47,5)
      }
    }
  }
  // Continuous nose, blended bridge, nostrils with soft wings.
  const nose=hunter?1.17:walker ? .9:1
  rings(b,tone,[[-66,4,7,203],[-57,24,21,212],[-44,43*nose,36*nose,221],
    [-24,41*nose,44*nose,224],[-7,31*nose,33,214],[29,23,23,200],[67,20,18,185],[87,9,7,176]],26,23,
    ([x,y,z],a)=>[x,y,z,blend(tone,0xe06756,.74*bell((y+35)/30)),.88+.12*cos(a)-.39*bell((y+62)/15)])
  for(const s of side) {
    b.oval(0xe4856a,s*35*nose,-43,215,22,17,23)
    b.oval(0x63302d,s*31*nose,-53,236,12,6.6,8,[.36,0,.24*s])
    sweep(b,0xf09d7d,[[24*s*nose,-51,238,1],[35*s*nose,-47,239,3.9],[45*s*nose,-50,232,1.8]],6,8)
  }
  if(walker) b.bend(rim,4,[[-24,-14,252],[0,-3,257],[24,-14,252]])
  else if(lady||driver) b.bend(rim,6,[[-24,37,240],[0,45,242],[24,37,240]])
  if(!lady&&(!driver||boss)) for(const s of side) {
    const h=boss?33:hunter?31:28
    const moustache=[[s*2,-67,219,6],[s*24,-73,227,h],[s*60,-77,212,h*1.04],[s*97,-105,193,h*.81],[s*136,-111,164,h*.6],[s*174,hunter?-75:-85,130,1]]
    sweep(b,strand,moustache,18,19,true)
    for(let j=0;j<5;j++) {
      const dy=h*(j-2)*.36
      sweep(b,j%2?0xdad7d0:0xfffff4,[[s*6,-68,230,1],[s*31,-73+dy,224+h,2.2],[s*69,-79+dy,203+h,2.8],[s*116,-111+dy*.8,193,2],[s*161,-96+dy*.2,156,1]],5,8)
    }
  }
  if(lady)b.hairStart=b.pos.length
  coiffure(b,lady,hunter,walker,v,strand,driver)
}

function coiffure(b,lady,hunter,bun,v,strand,driver) {
  // Fluted locks with finer tapered flyaways. Curves are layered in the
  // direction of motion instead of attaching flat hair cards to the skull.
  const lock=(rows,colour=strand,m=12,n=12)=>{
    sweep(b,colour,rows,max(5,m),max(6,n),true)
    if(m>=10&&rows[1][3]>22&&rows[1][2]>-30) {
      const whisker=rows.map(([x,y,z,r],i)=>[
        x+r*.16*sin(1.3*i),y+r*.24,z+r*.925,min(2.15,r*.082)])
      sweep(b,blend(colour,0xfffcf0,.46),whisker,4,8)
    }
  }
  rings(b,0x939098,[[-78,28,58,-114],[-6,142,107,-92],[109,187,115,-64],[159,166,135,-21],[206,67,62,-8],[215,1,1,0]],28,12)
  if (lady) {
    rings(b,0xd7d5d5,[[131,170,151,-12],[201,207,186,-16],[249,173,165,-13],[289,83,106,-40],[302,1,1,0]],36,14)
    if(bun) {
      rings(b,0xa52b35,[[243,105,107,-90],[270,143,120,-91],[280,95,96,-75]],20,6)
      for(let j=0;j<12;j++) {
        const a=tau*j/12
        const ring=(y,r,w,o)=>[sin(a+o)*r,y,-82+cos(a+o)*r,w]
        lock([ring(255,87,9,0),ring(311,109,40,.35),ring(368,73,41,.75),ring(365,19,23,1.3),ring(326,17,5,1.5)],j%2?0xe0d4c2:0xbdb7b4,9,11)
      }
    }
    for(const s of side) {
      for(let j=0;j<6;j++){
        const a=j/5
        const col=j%3===0?0xccc9cb:j%3===1?0xebe7db:0xd9d3cd
        if(bun) {
          if(j%2===0)lock([[18*s,154+12*j,153-16*j,17],[(92+j*7)*s,209-j*18,153-j*7,48],
            [(172+j*8)*s,195-j*27,97-j*8,58],[214*s,214-j*37,16-j*6,43],[187*s,253-j*49,-89-j*8,40],[86*s,238-j*56,-149,6]],col,14,16)
        } else {
          const start=192-140*a
          const d=277+27*sin(j*8+s)
          lock([[67*s,start+3*j,140-15*j,13],[156*s,start+15,145-j*11,43],[204*s,start-22,89-j*16,51],
            [261*s,start-24+23*sin(j),13-j*16,42],[d*s,start+35,-48-j*17,20],[(d-14)*s,start+64,-81-j*15,1]],col,14,16)
          lock([[145*s,start,138-j*12,2],[210*s,start+1,118-j*16,4],[(d-7)*s,start+12,50-j*11,3],[(d+30)*s,start+33,-64-j*14,.1]],strand,5,10)
        }
      }
      for(let j=0;j<4;j++) {
        lock([[98*s,234,96-57*j,29],[156*s,262-37*j,59-68*j,63],[228*s,223-46*j,-22-49*j,59],[197*s,126-47*j,-155,44],
          [114*s,42-37*j,-219+11*j,3]],j%2?strand:0xb2b3be)
        lock([[57*s,175,149,2],[155*s,205-11*j,164-j*13,5],[213*s,133-17*j,113-30*j,3],[243*s,132-19*j,-4,.3]],strand,5,10)
        const y=233-j*18
        sweep(b,0xfffcf4,[[30*s,163,167,1],[98*s,y,185-j*8,2.6],[154*s,y-7,161-j*9,2.4],[199*s,y-21,113-j*11,.4]],5,9)
      }
    }
    for(let i=0;i<4;i++){
      const s=i<2?1:-1
      lock([[18*s,142,156,8],[s*(17+22*i),204,192-8*i,35],[s*(68+20*i),267,135-13*i,48],
        [s*(129+9*i),266-i*16,65-13*i,38],[s*167,230-i*21,33-12*i,2]],i%2?0xd4d3d5:strand,14,14)
    }
  } else {
    for(const s of side) {
      for(let j=0;j<5;j++){
        const h=140-17*j
        lock([[100*s,h,88,20],[162*s,h-20,66,33],[187*s,h-43,-3,27],
          [(driver?183:208)*s,h-57,-88,23],[(driver?150:221)*s,h-42,-142,2]],j%2?grey:strand)
        lock([[169*s,h-31,97,1],[202*s,h-56,11,4],[214*s,h-67,-49,2],[211*s,h-60,-103,.3]],strand,5,8)
      }
      for(let j=0;j<3;j++)
        lock([[167*s,105,42+j*17,17],[174*s,46,54+j*14,19],[171*s,-1,62+j*14,11],[161*s,-72+9*j,56+j*17,.5]],j%2?grey:strand,10,11)
    }
    if(driver&&v===99)return
    const crown=driver?0x324671:hunter?0x605535:v?0x4e273a:0x212331
    if(hunter) {
      rings(b,crown,[[132,165,162,-14],[122,255,252,4],[129,279,262,6],[138,277,263,7],[139,242,235,6],[145,217,208,-6],[186,206,202,-7],[244,187,176,-15],[270,153,149,-23],[266,85,110,-32],[259,2,2,-33]],42,24,
        ([x,y,z,c],a,t)=>[x,y+12*sin(a-.6)+5*sin(3*a)*t,z,c,.78-.38*bell((t-.05)/.1)+.26*bell((t-.26)/.06)+.16*sin(a*4)])
      for(let j=0;j<2;j++) {
        const row=[]
        for(let i=0;i<=40;i++) {
          const a=tau*i/40
          row.push([213*sin(a),165+12*sin(a-.6)+5*sin(14*a+j*pi),209*cos(a)-4,9])
        }
        sweep(b,j?0x754622:0x946435,row,6,90)
      }
      for(let j=0;j<2;j++) {
        const feather=[[-128,151,162,3],[-167,206,142,12],[-209,249+j*34,127,23],[-281-j*17,255+51*j,93-j*14,13],[-337,234+j*55,84-j*24,.5]]
        sweep(b,j?0xbc7431:0x854020,feather,10,16,true)
        sweep(b,0xf8c780,feather.map(([x,y,z])=>[x,y,z+6,2]),5,16)
      }
      b.oval(0xe4b556,-135,155,163,13)
    } else {
      const shifts=driver?10:23
      const warp=([x,y,z,c,k],a,t)=>{
        const fold=sin(7*a+.8*t)+.5*sin(13*a-2*t)+.4*sin(19*a+t)
        const f=1+.031*fold*t
        return [x*f-shifts*t,y+18*sin(a+.37)+t*5*fold,z*f,c,k*(.89+.14*fold*t)]
      }
      rings(b,crown,[[119,182,175,-6,0,.4],[128,205,202,-2,0,.8],[148,215,203,-2,0,.62],[151,213,220,driver?37:11,0,.42],
        [164,233,238,driver?36:4,0,.76],[197,237,222,driver?32:2],[232,218,191,0],[259,165,135,0],[272,83,67,-12],[264,2,2,-14]],46,24,warp)
      rings(b,0x161b2c,[[118,192,185,-1],[127,204,196,-1],[135,201,191,-1]],36,5,([x,y,z,c],a)=>[x,y+18*sin(a+.37),z,c])
      if(!driver) sweep(b,crown,[[-32,263,-18,11],[-42,283,-11,11],[-69,296,-24,8],[-82,292,-33,1]])
    }
  }
}
function sweater(b,type,color) {
  const hunter=type==='hunter',walker=type==='walker',scooter=type==='scooter',driver=type==='car',sailor=type==='foot'
  const scarf=walker?0xbf4861:0xd32923
  const cardigan=scooter||walker||driver
  const base=hunter?0x575637:sailor?0xf9eac7:color
  const waist=walker ? .224:scooter ? .248:hunter ? .237:.225
  const profile=[
    [-.049,.183,.141,-.001],[-.038,.212,.157,.003],[-.01,.22,.166,.003],[.034,.221,.173,.006],
    [.067,.23,.186,.011],[.14,waist,.19,.014],[.23,waist*.97,.189,.015],[.317,.222,.179,.014],
    [.397,.247,.165,.014],[.44,.252,.148,.014],[.469,.224,.128,.018],[.492,.166,.107,.026],[.521,.096,.082,.041]
  ]
  function cloth(a,t) {
    const [y,rx,rz,z]=spline(profile,t)
    const fold=sin(a*15+t*5)*.004+sin(a*8-t*9)*.004+sin(a*2+t*56)*.003
    const wrinkle=fold*(.5+.7*bell((t-.36)/.3))-.011*bell((t-.29-.02*sin(6*a))/.03)
    const k=.88+wrinkle*13-.31*bell((t-.99)/.13)-.25*bell((t-.12)/.095)-.26*bell((abs(sin(a))-1)/.18)
    return [sin(a)*(rx+wrinkle),y,z+cos(a)*(rz+wrinkle),base,k]
  }
  const neckline=b.pos.length/3
  rings(b,0xdc9165,[[.436,.115,.126,.05],[.505,.094,.106,.066],[.564,.09,.097,.083],[.646,.105,.115,.101]],18,10,
    ([x,y,z,c])=>[x,y,z,c,.58+.13*sin(y*190)])
  b.smooth.push([neckline,b.pos.length/3])
  patch(b,38,31,(u,t)=>{
    const [x,y,z,c,k]=cloth(u*tau,t)
    return [x,y,z,c,k*(.95+.045*cos(44*u*tau))]
  })
  // Each band follows the stretched fabric rather than intersecting the torso.
  if(sailor) for(let j=0;j<7;j++){
    patch(b,38,3,(u,t)=>{
      const [x,y,z,,k]=cloth(u*tau,.225+j*.104+.044*t)
      return [x*1.023,y,z*1.023,0x243450,k*.94]
    })
  }
  if(hunter||cardigan) {
    const trim=blend(base,white,.075)
    // Open front with a contrasting shirt and overlaid embroidered piping.
    patch(b,16,16,(u,t)=>{
      const a=(u-.5)*(t*.8+.38)
      const [x,y,z,,k]=cloth(a,.44+.56*t)
      return [x,y,z+.0095,driver?0xf1dfbd:scooter?0xffdfbd:base,k]
    },false)
    for(const s of side) {
      const row=[]
      for(let j=0;j<11;j++) {
        const t=j/10
        const a=s*(.088+t*t*.69)
        const [x,y,z]=cloth(a,t)
        row.push([x,y,z+.018,.013+t*.006])
      }
      sweep(b,base,row,10,26,true)
      const line=row.map(([x,y,z])=>[x-.007*s,y,z+.014,.002])
      sweep(b,trim,line,5,21)
      if(!hunter) {
        patch(b,7,17,(u,t)=>{
          const a=s*(.087+t*t*.69+u*(.19+.45*t))
          const [x,y,z,,k]=cloth(a,t)
          return [x,y,z+.014*(1-u)+.003,base,k*(1.17-.33*u+.064*sin(u*43))]
        },false,s<0)
      }
    }
    if(walker||scooter) {
      // Raised cable stitches follow the changing width of the cardigan.
      for(const s of side) for(const stitch of side) {
        const cord=[]
        for(let i=0;i<=31;i++) {
          const t=.112+.618*i/31
          const a=s*(.362+t*t*.989+.05*stitch*sin(t*49))
          const [x,y,z]=cloth(a,t)
          cord.push([x,y,z+.016+.004*stitch*cos(t*49),.0058])
        }
        sweep(b,blend(base,white,.079),cord,5,39)
      }
    }
    for(let i=0;i<4;i++) {
      const [,y,z]=cloth(0,.204+i*.081)
      b.oval(0x563225,0,y,z+.009,.016,.016,.005)
      b.oval(0xcf8d42,0,y,z+.012,.013,.013,.006)
      b.oval(0xf2cc81,-.003,y+.003,z+.017,.005,.005,.002)
    }
  }
  if(hunter) {
    for(const s of side){
      patch(b,13,27,(u,t)=>{
        const a=s*(.31+t*t*.31+1.12*u)
        const [x,y,z,,k]=cloth(a,.12+.85*t)
        const puff=Math.pow(abs(sin((t*6+.14*u)*pi)),.6)
        const d=.023+.023*puff-.014*abs(2*u-1)**5
        return [x+sin(a)*d,y,z+cos(a)*d,0xf26919,k*(.48+puff*.63)]
      },false,s<0)
      b.slab(0x704027,s*.155,.186,.199,.106,.103,.026,.008,[0,.52*s,.06*s])
      b.slab(0x965328,s*.161,.224,.212,.111,.038,.023,.009,[0,.52*s,.06*s])
      b.oval(0xe19742,s*.165,.224,.226,.007)
      for(let j=0;j<3;j++) {
        const col=[]
        for(let i=0;i<8;i++){
          const [x,y,z]=cloth((j+.5)*.083*s,.5+i*.059)
          col.push([x,y,z+.013,.002])
        }
        sweep(b,0xca9c5c,col,5,12)
      }
      for(let j=0;j<5;j++) {
        const row=[]
        for(let i=0;i<5;i++) {
          const [x,y,z]=cloth(s*.083*i,.5+j*.077)
          row.push([x,y,z+.014,.002])
        }
        sweep(b,0xca9c5c,row,5,6)
      }
    }
    sweep(b,0x7d4924,[[-.219,.033,-.126,.023],[-.018,.216,-.184,.023],[.143,.45,-.13,.027],[.177,.405,.074,.022]])
    // Decorative theatrical prop, fixed to the backpack.
    b.slab(0x72482d,-.313,.435,-.151,.084,.991,.062,.025,[0,.05,.33])
    b.slab(0x915633,-.184,.061,-.151,.145,.32,.073,.03,[0,0,.33])
    b.slab(0x707c6c,-.443,.81,-.151,.075,.425,.066,.02,[0,0,.33])
    b.slab(0xff8627,-.513,1.013,-.151,.082,.046,.069,.015,[0,0,.33])
  }
  if(driver||hunter||scooter) {
    for(const s of side) {
      const c=driver?0xfde5c6:scooter?0xffdea6:0x747035
      patch(b,8,7,(u,t)=>{
        const x=s*(.002+t*.075+(1-t)*u*.102)
        return [x,.44+.068*u-.074*t,.197+.019*t-.043*u*(1-t),c,.74+.21*sin(u*pi)]
      },false,s>0)
    }
  }
  if(scooter) {
    // Layered pearl necklace, gold setting and a daisy pin
    const chain=[],pearls=b.pos.length/3
    for(let j=-9;j<=9;j++){
      const a=j*pi/18
      const x=.143*sin(a), y=.302+.188*(1-cos(a)), z=.229-.095*(1-cos(a))**1.5
      chain.push([x,y,z,.0042])
      b.oval(0xffefca,x,y,z,.015)
      b.oval(0xfffcf4,x-.004,y+.006,z+.012,.004,.004,.002)
    }
    sweep(b,0xb59654,chain,5,30)
    for(let i=0;i<9;i++){
      const a=i*tau/9
      b.oval(0xe2a63b,.163+.027*sin(a),.377+.027*cos(a),.176,.008,.021,.011,[0,0,-a])
    }
    b.oval(0xfff0a2,.163,.377,.188,.014)
    b.smooth.push([pearls,b.pos.length/3])
  }
  if(walker||sailor) {
    for(let i=0;i<3;i++) {
      const band=[]
      for(let j=0;j<=16;j++){
        const a=tau*(j-8)/16
        const x=(.131-.006*i)*sin(a),z=.06+(.138+.009*i)*cos(a)
        const y=.51-.026*i+.014*sin(2*a+i*.8)-.023*cos(a)
        band.push([x,y,z,.035])
        if(walker&&j%2===i%2&&cos(a)>.1){
          b.oval(0xffcd86,x,y,z+.036,.007)
          for(let petal=0;petal<4;petal++){
            const angle=petal*pi*.5+.42
            b.oval(0xf8c9bc,x+.011*cos(angle),y+.011*sin(angle),z+.035,.005,.005,.003)
          }
        }
      }
      sweep(b,darken(scarf,.7+.14*i),band,8,31)
    }
    const s=walker?1:-1
    sweep(b,scarf,[[s*.122,.448,.193,.017],[s*.071,.451,.219,.04],[s*.047,.411,.221,.046],[s*.034,.391,.228,.013]],12,12,true)
    for(const q of side){
      sweep(b,scarf,[[s*.06,.424,.218,.023,.023],[s*.07+q*.044,.363,.224,.041,.016],
        [s*.073+q*.077,.301,.214,.047,.015],[s*.094+q*.105,.278+.018*q,.197,.036,.009],
        [s*.094+q*.093,.242+.013*q,.195,.006,.003]],12,16,true)
      if(walker) for(let i=0;i<4;i++) {
        b.oval(0xffc787,s*.078+q*(.037+i*.014),.386-.031*i,.239,.006)
      }
    }
  }
}

function shoe(b,hunter,x=0,y=0,z=0) {
  const c=hunter?0x3e492c:boots
  rings(b,c,[[-.401,.066,.111,.038],[-.383,.081,.139,.043],[-.354,.079,.139,.04],[-.33,.074,.1,.011],[-.292,.063,.071,-.009]],16,8,
    ([X,Y,Z,c])=>[x+X,y+Y,z+Z,c,.85+.14*bell((Y+.35)/.016)])
  b.slab(ink,x,y-.401,z+.037,.165,.041,.269,.019)
  for(let i=0;i<3;i++) b.slab(hunter?0x808647:0xbf926a,x,y-.309-.011*i,z+.068+.021*i,.079,.007,.012,.003)
}

function arms(b,shoulder,elbow,hand,color,s,sailor=false) {
  const fore=t=>vec(...elbow).lerp(vec(...hand),t).toArray()
  const upper=t=>vec(...shoulder).lerp(vec(...elbow),t).toArray()
  const sleeve=[
    [...upper(-.27),.02],[...upper(-.15),.067],[...upper(.1),.093],[...upper(.37),.082],
    [...upper(.5),.079],[...upper(.68),.086],[...upper(.76),.073],[...upper(.86),.083],
    [...upper(.92),.078],[...elbow,.079],[...fore(.15),.077],[...fore(.3),.084],
    [...fore(.35),.077],[...fore(.5),.074],[...fore(.61),.077],[...fore(.67),.065],
    [...fore(.72),.072],[...fore(.82),.054],[...fore(.86),.045]]
  const start=b.rgb.length
  sweep(b,color,sleeve,13,30)
  if(sailor) {
    for(let i=0;i<=30;i++) {
      if((i+1)%5<2)continue
      for(let j=0;j<13;j++) {
        const offset=start+(13*i+j)*3
        b.rgb[offset]=.91;b.rgb[offset+1]=.765;b.rgb[offset+2]=.57
      }
    }
  }
  sweep(b,darken(color,.88),[[...fore(.721),.065],[...fore(.75),.067],[...fore(.842),.064],[...fore(.857),.054]],18,8,true)
  const wrist=b.pos.length/3
  b.line(0xe3aa7a,.046,fore(.77),hand,.04,12)
  const [x,y,z]=hand
  b.oval(0xe8a579,x,y,z-.006,.058,.055,.059)
  for(let i=0;i<4;i++){
    const dx=s*(i-1.5)*.026
    const d=.053-.007*abs(i-1.16)
    sweep(b,0xf2a878,[[x+dx,y+.022,z-.025,.01],[x+dx,y+.045,z+.013,.018],
      [x+dx,y+.027,z+d,.017],[x+dx,y-.016,z+d,.016],[x+dx,y-.031,z+.032,.013],
      [x+dx,y-.028,z+.021,.005]],8,8)
    b.oval(0xf8b48e,x+dx,y-.016,z+d+.014,.008,.01,.004)
    b.oval(0xe28c65,x+dx,y+.029,z+d+.012,.012,.003,.003)
    if(i===2&&s===1)b.add(new T.TorusGeometry(.017,.004,5,12),gold,[x+dx,y+.008,z+d],[1,1,1],[pi/2,0,0])
  }
  sweep(b,0xec9e6d,[[x-.041*s,y-.013,z-.03,.01],[x-.054*s,y+.013,z+.006,.026],
    [x-.038*s,y+.045,z+.033,.022],[x-.009*s,y+.046,z+.047,.02],[x+.009*s,y+.039,z+.054,.005]],10,10)
  b.oval(0xffcaa4,x-.015*s,y+.053,z+.061,.012,.01,.004)
  b.smooth.push([wrist,b.pos.length/3])
}
function wheel(b,x,y,z,r,w,s,big=false,royal=false) {
  const rim=royal?paleGold:silver
  const p=(u,v,k)=>[x+w*k*s,y+r*u,z+r*v]
  const disc=(c,a,d)=>b.line(c,r*a,[x,y,z],p(0,0,d),r*a,big?24:12)
  if(big){
    // Rounded radial tyre profile. Shared vertices keep the shoulder smooth.
    const profile=[[-.50,.65],[-.50,.835],[-.451,.939],[-.326,.989],[-.178,1],[.178,1],
      [.326,.989],[.451,.939],[.5,.835],[.506,.743],[.5,.623]]
    patch(b,30,10,(a,t,i,j)=>{
      const [k,h]=profile[j]
      return [...p(h*sin(a*tau),h*cos(a*tau),k),j===1||j===9?0x2d3033:ink,.95+.05*cos(a*12*tau)]
    },true,s>0)
    disc(ink,.677,-.416)
    disc(white,.769,.512)
    disc(rim,.655,.53)
    disc(ink,.575,.546)
    for(let i=0;i<10;i++){
      const a=i*tau/10
      const point=k=>p(k*cos(a),k*sin(a),.557)
      b.line(rim,.014,point(.263),point(.58),.022,5)
    }
    disc(rim,.365,.593)
    b.oval(rim,x+.576*s*w,y,z,w*.208,r*.325,r*.325)
    const ring=(radius,d,k,color)=>b.add(new T.TorusGeometry(radius*r,d,5,24),color,p(0,0,k),[1,1,1],[0,pi/2,0])
    ring(.607,.009,.545,rim)
    ring(.826,.007,.506,0x35383f)
    b.oval(ink,x+.768*s*w,y,z,w*.058,r*.135,r*.135)
  } else {
    b.line(ink,r,[x-w/2,y,z],[x+w/2,y,z],r,16)
    disc(silver,.69,.51)
    disc(iron,.54,.55)
    disc(silver,.38,.59)
    b.oval(white,x+.55*s*w,y,z,w*.11,r*.17,r*.17)
  }
}
function rollator(root,v) {
  const b = new Batch(), w = new Batch()
  const frame = v ? 0xbd2545 : 0x198b91
  for(const s of side) {
    const x=.322*s
    b.bend(frame,.026,[[x,.109,.588],[x,.63,.388],[x,.858,.32],[x,.87,.179]])
    b.line(frame,.027,[x,.096,-.07],[x,.682,.378])
    b.line(ink,.031,[x,.87,.167],[x,.87,.354])
    b.line(silver,.016,[x,.705,.381],[x,.855,.33])
    b.oval(iron,x,.498,.298,.047)
    wheel(w,x,0,0,.109,.055,s)
    w.oval(white,x+.031*s,.051,0,.011)
  }
  const front=w.mesh(root,'frontWheel',0,.109,.593)
  const rear=front.clone()
  rear.name='backWheels'; rear.position.z=-.077
  root.add(rear)
  b.line(frame,.026,[-.326,.49,.468],[.326,.49,.468])
  b.slab(ink,0,.551,.419,.584,.068,.291,.03)
  b.slab(0xae3747,0,.39,.514,.552,.25,.237,.035)
  for(let i=-2;i<3;i++) b.slab(0xffd5a2,i*.103,.39,.634,.018,.215,.005)
  for(let i=-1;i<=1;i++) b.slab(0xffd5a2,0,.39+i*.073,.636,.494,.014,.005)
  b.mesh(root,'walker')
}

function scooter(root,v) {
  const b=new Batch(), w=new Batch()
  const red=v?0x077a84:0xe1222c
  b.slab(ink,0,.198,0,.654,.122,1.263,.059)
  b.slab(silver,0,.245,-.741,.606,.112,.032,.015)
  for(const s of side) b.slab(0xad1f24,s*.183,.244,-.766,.196,.077,.037,.018)
  b.slab(red,0,.262,-.455,.804,.233,.557,.1)
  b.slab(ink,0,.466,-.305,.57,.204,.502,.087)
  b.slab(0x46363b,0,.581,-.297,.59,.117,.508,.058)
  b.slab(ink,0,.831,-.543,.603,.566,.168,.075,[-.185,0,0])
  for (const s of side) {
    wheel(w,.322*s,0,0,.196,.134,s)
    b.oval(red,.3*s,.307,-.47,.128,.132,.276)
    b.line(iron,.028,[.328*s,.469,-.43],[.328*s,.845,-.43])
    b.slab(ink,.328*s,.832,-.284,.111,.075,.349,.036)
  }
  w.mesh(root,'backWheels',0,.196,-.463)
  const f=new Batch()
  wheel(f,0,0,0,.183,.158,-1)
  wheel(f,0,0,0,.183,.158,1)
  f.mesh(root,'frontWheel',0,.183,.562)
  b.oval(red,0,.29,.581,.22,.14,.224)
  b.oval(red,0,.564,.539,.256,.344,.126,[-.166,0,0])
  b.oval(white,0,.427,.645,.043,.134,.013,[-.16,0,0])
  b.oval(red,0,.778,.479,.173,.242,.177)
  b.line(silver,.071,[0,.708,.495],[0,1.032,.405])
  b.bend(silver,.029,[[-.357,1.042,.309],[0,.975,.423],[.357,1.042,.309]])
  b.oval(red,0,.994,.453,.237,.143,.174)
  headlamp(b,root,0,.997,.62,.118)
  b.bend(silver,.012,[[-.183,.305,.667],[0,.32,.812],[.183,.305,.667]])
  for(const s of side) {
    b.bend(silver,.012,[[s*.239,.947,.414],[s*.263,.671,.554],[s*.172,.338,.612]])
    b.slab(0xfa3616,s*.181,.244,-.781,.125,.054,.03,.014)
  }
  for(const s of side) {
    b.line(ink,.038,[.257*s,1.024,.335],[.402*s,1.046,.299])
    b.oval(0xfd8c17,s*.184,1,.538,.046,.048,.06)
    b.bend(silver,.011,[[.259*s,1.014,.36],[.305*s,1.133,.406],[.404*s,1.161,.395]])
    b.oval(ink,s*.414,1.165,.402,.078,.054,.025)
  }
  // Woven front basket with a pair of baguettes
  b.slab(0x905531,0,.636,.738,.478,.227,.19,.052)
  for (let i=0;i<4;i++) b.slab(0xc18a4a,0,.554+.058*i,.743,.502,.024,.193,.012)
  for (let i=-3;i<=3;i++) b.slab(0xd49d61,i*.063,.637,.841,.016,.201,.01)
  b.oval(0xec993b,-.195,.79,.728,.045,.24,.055,[0,0,.328])
  b.oval(0xffbe56,-.119,.783,.756,.048,.158,.048,[0,0,.153])
  b.oval(0x76a04c,.148,.765,.734,.098,.083,.086)
  b.mesh(root,'scooter')
}

// Sculpt the car in horizontal cross sections laid out from rear to nose.
// Rows encode depth, bottom, crown and half-width of each curved panel.
function panel(b,c,x,rows) {
  const shape=[[1,.24],[.98,.67],[.88,.9],[.62,.978],[.27,1],[-.27,1],[-.62,.978],[-.88,.9],[-.98,.67],[-1,.24],[-.91,0],[.91,0]]
  const p=[],t=[],m=shape.length
  rows.forEach(([z,low,hi,w],i)=>{
    for(let j=0;j<m;j++) {
      const [a,h]=shape[j], u=i*m+j, v=i*m+(j+1)%m
      p.push(x+a*w,low+h*(hi-low),z)
      if(i) t.push(u-m,v-m,u,v-m,v,u)
    }
  })
  const n=(rows.length-1)*m
  for(let j=1;j<m-1;j++) t.push(0,j+1,j,n,n+j,n+j+1)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(t); g.computeVertexNormals()
  b.add(g,c,[0,0,0])
}

function car(root,v) {
  const b=new Batch(), w=new Batch()
  const blue=v?0xb92b31:0x3577a7, accent=v?0x821b29:0x225181
  b.slab(ink,0,.369,0,1.386,.187,2.904,.065)
  b.slab(blue,0,.652,-.326,1.437,.624,1.868,.111)
  panel(b,blue,0,[[-1.632,.414,.831,.556],[-1.46,.372,.988,.659],[-1.125,.332,1.022,.711],[-.63,.357,1.018,.711]])
  panel(b,blue,0,[[.406,.412,1.045,.654],[.55,.411,1.045,.611],[.947,.428,1.019,.48],[1.382,.429,.946,.393],[1.56,.438,.85,.348],[1.615,.459,.76,.304]])
  panel(b,blue,0,[[-1.509,.864,.938,.57],[-1.319,1.025,1.276,.612],[-1.015,1.36,1.569,.629],[-.746,1.528,1.683,.621],[-.411,1.602,1.736,.619],[.198,1.646,1.727,.591],[.233,1.63,1.681,.584]])
  b.slab(ink,0,1.717,-.159,1.026,.061,.68,.029)
  b.slab(silver,0,1.258,-1.318,.991,.579,.072,.036,[.705,0,0])
  b.slab(0x253645,0,1.258,-1.337,.965,.554,.061,.03,[.705,0,0])
  b.slab(0x42576a,0,1.401,-1.243,.925,.158,.066,.032,[.705,0,0])
  b.slab(silver,0,.787,-1.644,.137,.04,.031,.014)
  b.line(ink,.079,[-.511,1.726,-.518],[.511,1.726,-.518])
  for(const s of side) {
    b.slab(0x5e3b2b,s*.310,.863,-.528,.538,.676,.177,.082,[-.145,0,0])
    b.slab(0x98603d,s*.31,.58,-.275,.539,.118,.47,.053)
    b.line(blue,.047,[.619*s,.914,.562],[.56*s,1.665,.201])
    b.line(blue,.041,[.679*s,.901,-.448],[.584*s,1.659,-.501])
    b.line(blue,.09,[.592*s,.827,-1.384],[.553*s,1.511,-.922])
    b.bend(silver,.017,[[s*.65,1.001,.509],[s*.614,1.637,.202],[s*.606,1.618,-.617],[s*.611,1.381,-1.104],[s*.662,.94,-1.367]])
    b.line(silver,.023,[s*.681,.968,.483],[s*.856,1.169,.398])
    b.oval(accent,s*.838,1.143,.404,.088,.078,.051)
    b.line(silver,.012,[s*.708,.881,-1.186],[s*.709,.881,.568])
    b.slab(silver,s*.723,.815,-.315,.026,.037,.145,.012)
    b.slab(accent,s*.727,.649,-.452,.01,.418,.016)
    b.slab(ink,s*.733,.343,0,.083,.05,1.548,.02)
    b.oval(0xfa3616,s*.443,.691,-1.631,.076,.122,.035)
    wheel(w,s*.698,0,0,.312,.176,s,true)
    panel(b,blue,.612*s,[[.511,.354,.502,.123],[.724,.429,.675,.19],[.983,.556,.762,.223],[1.226,.558,.757,.232],[1.522,.457,.68,.21],[1.631,.455,.56,.163]])
    panel(b,blue,.622*s,[[-1.56,.411,.528,.141],[-1.349,.387,.678,.183],[-1.04,.427,.721,.205],[-.811,.384,.647,.191],[-.557,.354,.43,.128]])
    b.bend(accent,.024,[[s*.812,.363,.647],[s*.836,.625,.894],[s*.845,.671,1.12],[s*.836,.554,1.453],[s*.77,.386,1.587]])
    b.oval(blue,s*.512,.82,1.276,.162,.166,.196)
    headlamp(b,root,s*.512,.819,1.471,.156)
    b.oval(0xfd8c17,s*.652,.584,1.616,.062,.047,.03)
    b.line(ink,.009,[s*.311,1.037,.578],[s*.311-.158,1.086,.558])
    b.line(iron,.011,[s*.311-.31,1.077,.56],[s*.311+.046,1.094,.555])
    b.oval(ink,s*.488,.399,1.683,.048,.118,.068)
  }
  b.line(silver,.017,[0,1.04,.908],[0,.946,1.381])
  b.bend(silver,.017,[[0,.946,1.381],[0,.87,1.561],[0,.789,1.604]])
  b.slab(silver,0,.637,1.605,.59,.409,.083,.039,[-.195,0,0])
  b.slab(ink,0,.637,1.637,.542,.366,.054,.024,[-.195,0,0])
  for(let i=0;i<8;i++) b.slab(iron,0,.49+.042*i,1.696-.0085*i,.507,.015,.013)
  for(const s of side) {
    b.line(silver,.019,[s*.164,.66,1.69],[0,.752,1.67])
    b.line(silver,.019,[s*.164,.591,1.704],[0,.683,1.685])
  }
  b.slab(silver,0,.398,1.641,1.564,.085,.12,.038)
  b.slab(silver,0,.386,-1.628,1.461,.079,.119,.034)
  b.slab(ink,0,.375,1.706,.505,.145,.024,.009)
  // Article 49.3 on the registration plate
  for(const [x,segments] of [[-.137,'bcfg'],[-.031,'abcdfg'],[.129,'abcdg']]){
    for(const id of segments){
      const idx='abcdefg'.indexOf(id)
      const dx=[0,1,1,0,-1,-1,0][idx],dy=[2,1,-1,-2,-1,1,0][idx]
      b.slab(white,x+.032*dx,.375+dy*.024,1.719,dx ? .012:.073,dx ? .052:.012,.008)
    }
  }
  b.slab(white,.057,.337,1.72,.016,.018,.008)
  b.add(new T.TorusGeometry(.181,.023,7,28),ink,[.311,.982,.173],[1,1,1],[-.528,0,0])
  b.bend(silver,.012,[[-.624,1.023,.515],[0,1.045,.563],[.624,1.023,.515]])
  b.bend(silver,.012,[[-.559,1.616,.203],[0,1.637,.254],[.559,1.616,.203]])
  for(const s of side) {
    b.bend(silver,.012,[[s*.608,.955,.531],[s*.467,.96,.866],[s*.357,.88,1.352]])
    b.bend(accent,.009,[[.731*s,.907,.37],[.731*s,.424,.37],[.731*s,.393,-.414],[.731*s,.862,-.444]])
    b.bend(silver,.012,[[.722*s,.616,.522],[.729*s,.601,-.362],[.697*s,.645,-1.063]])
    b.slab(silver,s*.737,.807,-.821,.026,.034,.146,.012)
    b.line(ink,.037,[s*.619,.935,.553],[s*.56,1.611,.223])
    b.oval(silver,s*.838,1.143,.371,.078,.069,.023)
    for(let j=0;j<7;j++){
      const z=1.124+j*.046,x=(.445-.005*j)*s
      b.line(accent,.011,[x,.793,z],[x*.96,.898-j*.008,z-.028])
    }
  }
  b.slab(ink,0,.968,.361,1.269,.107,.194,.05)
  b.mesh(root,'car')
  windows(root,false)
  const wheels=w.mesh(root,'backWheels',0,.312,-1.064)
  const front=wheels.clone()
  front.name='frontWheel'; front.position.z=1.114
  root.add(front)
}

// The last parade float is a one-off gilded roadster with velvet seats,
// an open cockpit and enamel euro badges visible from either camera.
function medallion(b,x,y,z,r,tilt) {
  const position=(u,v,d)=>[x+r*u,y+r*(v*cos(tilt)-d*sin(tilt)),z+r*(v*sin(tilt)+d*cos(tilt))]
  b.line(gold,r,position(0,0,-.09),position(0,0,0),r,32)
  b.line(0x441825,r*.91,position(0,0,0),position(0,0,.036),r*.91,32)
  b.add(new T.TorusGeometry(r*.9,r*.048,6,36),paleGold,position(0,0,.052),[1,1,1],[tilt,0,0])
  const arc=[]
  for(let j=0;j<=16;j++){
    const a=.27*pi+j*pi*1.46/16
    arc.push(position(.115+.5*cos(a),.606*sin(a),.092))
  }
  b.bend(paleGold,.093*r,arc)
  for(const s of side)b.line(paleGold,.073*r,position(-.64,.134*s,.102),position(.29,.134*s,.102))
}

function royalCar(root) {
  const b=new Batch(),w=new Batch()
  const wine=0x64182a,maroon=0x430e18
  b.slab(ink,0,.336,0,1.617,.202,3.8,.089)
  panel(b,gold,0,[[-2.08,.41,.718,.746],[-2.053,.377,.896,.817],[-1.956,.352,.971,.875],
    [-1.766,.316,1.028,.899],[-1.29,.312,1.054,.924],[-.93,.315,1.035,.911],[-.75,.315,1.017,.878]])
  b.slab(wine,0,.66,-.156,1.616,.452,1.864,.158)
  // High backed, fluted leather seats with contrast piping.
  for(const s of side) {
    b.slab(maroon,s*.381,.899,-.698,.746,.848,.308,.14,[-.14,0,0])
    b.slab(oxblood,s*.381,.773,-.129,.708,.228,.859,.094)
    for(let i=-3;i<=3;i++)
      b.slab(i%2?oxblood:0xa5243b,s*.381+.085*i,1.029,-.568,.098,.553,.12,.048,[-.14,0,0])
    b.slab(oxblood,s*.381,1.321,-.786,.47,.242,.174,.086,[-.21,0,0])
    b.bend(paleGold,.011,[[s*.064,.771,-.466],[s*.071,1.24,-.56],[s*.167,1.297,-.58],
      [s*.598,1.295,-.58],[s*.689,1.24,-.56],[s*.706,.769,-.466]])
    b.slab(gold,s*.812,.645,-.092,.218,.786,1.954,.101)
    b.slab(oxblood,s*.792,1.003,-.098,.124,.089,1.87,.044)
    b.slab(ink,s*.921,.786,-.096,.016,.047,1.901)
    b.slab(paleGold,s*.93,.786,-.096,.012,.02,1.898)
    b.slab(paleGold,s*.933,.916,-.38,.037,.036,.198,.016)
    b.line(gold,.046,[s*.757,1.006,.584],[s*.702,1.207,.384],.032,12)
    b.line(gold,.02,[s*.751,1.028,.573],[s*.987,1.132,.456])
    b.oval(gold,s*.987,1.143,.454,.119,.076,.057)
    b.oval(silver,s*.987,1.143,.415,.088,.061,.031)
    // Sweeping wheel spats and rocker boards
    for(const dir of side) {
      const row=[[-.819,.33,.449,.157],[-.621,.349,.637,.225],[-.478,.487,.796,.245],
        [-.244,.651,.923,.251],[0,.692,.963,.25],[.265,.618,.938,.247],
        [.499,.464,.872,.242],[.682,.344,.785,.219],[.762,.337,.603,.198]]
      const z=dir*1.318
      panel(b,gold,.792*s,row.map(([p,low,hi,r])=>[z+p,low,hi,r]))
      const lip=[]
      for(let j=0;j<=14;j++)lip.push([s*(1.015+.025*sin(j*pi/14)),.385+.388*sin(j*pi/14),z+.448*cos(j*pi/14)])
      b.bend(paleGold,.023,lip)
    }
    b.slab(ink,.94*s,.327,0,.206,.067,1.95,.032)
    b.slab(paleGold,1.032*s,.318,0,.045,.054,1.88,.022)
    for(let i=0;i<6;i++)b.slab(wine,.645*s,.79,.78+.097*i,.076,.272,.034,.014,[.25,0,0])
    wheel(w,.869*s,0,0,.374,.219,s,true,true)
    b.slab(wine,.721*s,.676,2.028,.457,.222,.131,.048)
    for(let j=0;j<2;j++) {
      const x=s*(.563+.265*j)
      headlamp(b,root,x,.731,2.081,.128,paleGold)
      b.oval(0xfa3616,x,.671,-2.047,.108,.073,.047)
    }
    b.oval(0xfd8c17,.934*s,.536,2.01,.058,.039,.037)
  }
  b.bend(paleGold,.017,[[-.719,1.207,.389],[0,1.207,.445],[.719,1.207,.389]])
  panel(b,gold,0,[[.423,.308,1.018,.769],[.581,.313,1.097,.743],[.981,.316,1.115,.683],
    [1.507,.334,1.119,.6],[1.927,.34,1.09,.516],[2.033,.352,1.031,.454]])
  for(const s of side){
    b.bend(paleGold,.022,[[s*.53,1.082,.571],[s*.439,1.104,1.138],[s*.372,1.094,1.77],[s*.307,1.061,2.009]])
    b.bend(wine,.011,[[s*.492,1.087,.571],[s*.406,1.113,1.138],[s*.342,1.104,1.77],[s*.271,1.072,2.009]])
  }
  b.slab(gold,0,.698,2.05,.926,.789,.164,.081)
  b.slab(ink,0,.702,2.126,.817,.691,.082,.039)
  for(let j=-10;j<=10;j++)
    b.slab(paleGold,j*.037,.705,2.171,.015,.643,.029,.006)
  b.slab(paleGold,0,.37,2.109,1.994,.103,.112,.046)
  b.slab(paleGold,0,.422,-2.072,1.968,.092,.146,.039)
  for(const s of side)b.slab(gold,s*.451,.375,2.14,.087,.227,.157,.041)
  medallion(b,0,1.132,1.315,.331,-pi/2)
  medallion(b,0,.71,2.2,.192,0)
  b.add(new T.TorusGeometry(.181,.024,8,32),paleGold,[.344,1.046,.164],[1,1,1],[-.528,0,0])
  b.slab(ink,0,.963,.471,1.526,.13,.251,.064)
  b.slab(gold,0,.954,.45,1.514,.039,.319,.018)
  // A passenger seat full of pension money, visible over the low screen.
  rings(b,0xe3aa54,[[.856,.13,.124],[.923,.249,.209],[1.079,.282,.23],
    [1.224,.229,.208],[1.336,.157,.129],[1.404,.086,.084],[1.454,.132,.097],
    [1.498,.159,.124],[1.5,.04,.03]],32,20,([x,y,z,c],a,t)=>{
      const fold=sin(a*9+3*t)*(.013+.091*t**3)
      return [x*(1+fold)-.37,y+.038*sin(7*a)*t**6,z*(1+fold)-.158,c,.98+fold*2-.45*bell((t-.591)/.11)]
    })
  for(const y of [1.371,1.391,1.409])b.add(new T.TorusGeometry(.117,.012,6,24),0x6a3824,[-.37,y,-.158],[1,1,1],[pi/2,0,0])
  medallion(b,-.37,1.128,.07,.131,.035)
  for(const s of side) {
    b.bend(paleGold,.018,[[.31*s,1.022,-1.858],[.427*s,1.056,-1.429],[.506*s,1.049,-1.032]])
    b.slab(wine,.378*s,1.049,-1.391,.027,.014,.709,.006,[0,-.196*s,0])
  }
  b.mesh(root,'royalCar')
  windows(root,true)
  const wheels=w.mesh(root,'backWheels',0,.374,-1.318)
  const front=wheels.clone()
  front.name='frontWheel';front.position.z=1.318
  root.add(front)
}

function royalCrown(head) {
  const b=new Batch()
  rings(b,0xae1533,[[114,165,161,-6],[182,198,181,-4],[254,187,181,-1],[309,116,112,0],[315,35,38,0],[313,1,1,0]],
    42,15,([x,y,z,c],a,t)=>[x,y+sin(a*8)*11*t,z,c,.73+.2*sin(a*8)])
  rings(b,gold,[[109,169,167,0],[117,209,196,0],[139,217,201,0],[183,212,202,0],
    [225,224,208,0],[240,231,211,0],[240,213,191,0],[184,204,186,0]],64,13,([x,y,z,c],a,t)=>{
      const f=bell((t-.72)/.25)*pow(.5+.5*cos(8*a),2.7)
      return [x*(1+.11*f),y+105*f,z*(1+.11*f),c]
    })
  for(let j=0;j<8;j++){
    const a=tau*j/8
    b.oval(paleGold,sin(a)*252,342,cos(a)*229,23)
    b.oval(paleGold,sin(a)*214,171,cos(a)*201,34,32,31)
    b.oval(j%2?0x075678:0xd3234c,sin(a)*224,171,cos(a)*214,23,23,23)
    b.oval(0xfff9cd,sin(a)*241-6,181,cos(a)*232+4,6)
    b.bend(gold,10,[[sin(a)*178,223,cos(a)*172],[sin(a)*124,295,cos(a)*119],[0,326,0]])
  }
  b.oval(paleGold,0,337,0,29)
  const mesh=b.mesh(head,'jewels')
  mesh.rotation.z=-.064
}

function build(type,v,dance=false) {
  const boss=type==='car'&&v===99
  const root=new T.Group()
  const driving=!dance&&type==='car', seated=!dance&&(type==='scooter'||driving)
  const walker=!dance&&type==='walker', hunter=type==='hunter'
  const lady=walker||type==='scooter'
  const coat=boss?0x632274:hunter ? 0x4c6035 : type==='walker' ? (v ? 0x356856 : 0x60682e)
    : lady ? (v ? 0xda4772 : 0x9956b5) : (v ? 0x29716b : 0x364872)
  const pants=hunter ? 0x636139 : v ? 0x33394d : 0x684944
  if (boss) royalCar(root)
  else if (driving) car(root,v)
  if (walker) rollator(root,v)
  if (!dance&&type==='scooter') scooter(root,v)
  const hips=new T.Group()
  hips.name='hips'
  root.add(hips)
  hips.position.set(boss ? .344:driving ? .303:0,boss ? .676:driving ? .598:seated ? .65:.795,
    boss?-.212:driving?-.251:seated?-.271:walker?-.193:0)
  const torso=new Batch()
  sweater(torso,type,coat)
  if(boss) {
    for(const s of side) {
      sweep(torso,0xfff4dd,[[s*.14,.491,.039,.037],[s*.153,.436,.152,.037],[s*.061,.302,.238,.035],[s*.011,.234,.227,.022]],10,13,true)
      for(let j=0;j<4;j++) torso.oval(gold,s*.135,.065+.046*j,.196,.016,.016,.01)
    }
    torso.oval(gold,0,.235,.248,.041,.046,.017)
    torso.oval(oxblood,0,.235,.263,.03,.034,.013)
  }
  torso.oval(pants,0,.01,0,.213,.113,.148)
  for(const s of side) {
    if (seated) {
      torso.line(pants,.113,[s*.123,0,-.018],[s*.159,-.026,.408],.099)
      torso.oval(pants,s*.159,-.026,.408,.1)
      if(!driving) {
        torso.line(pants,.094,[s*.159,-.026,.408],[s*.162,-.313,.417],.072)
        shoe(torso,false,s*.162,.027,.41)
      }
    } else {
      const leg=new Batch(),shin=new Batch()
      rings(leg,pants,[[-.436,.016,.027,.02],[-.395,.075,.075,.014],[-.356,.084,.085,.011],
        [-.329,.078,.081,.007],[-.278,.086,.093,.003],[-.196,.094,.1,0],
        [-.092,.1,.111,0],[0,.105,.119,0],[.052,.083,.086,0]],13,15)
      rings(shin,pants,[[-.316,.064,.068],[-.299,.074,.071],[-.275,.076,.073],
        [-.25,.067,.067],[-.223,.074,.079],[-.142,.081,.085],[-.083,.076,.084],
        [-.044,.08,.08],[.012,.077,.075],[.048,.042,.041]],12,15)
      sweep(shin,darken(pants,.73),[[s*.069,-.287,.008,.002],[s*.078,-.142,.005,.003],
        [s*.078,-.03,.005,.002]],5,8)
      if (hunter) {
        shin.line(0x434729,.095,[0,-.142,0],[0,-.337,0],.085,14)
        shin.line(0x303621,.098,[0,-.143,0],[0,-.168,0],.097,14)
      }
      const foot=new Batch()
      shoe(foot,hunter,0,.344,0)
      const thigh=leg.mesh(hips,'thigh'+s,s*.111)
      const calf=shin.mesh(thigh,'shin'+s,0,-.364)
      foot.mesh(calf,'shoe'+s,0,-.344)
    }
    if (seated || walker) {
      const hand = driving?[s*.173,.468,.378]:walker?[s*.322,.115,.468]:[s*.321,.382,.596]
      const elbow = driving?[s*.25,.279,.194]:walker?[s*.322,.166,.206]:[s*.312,.274,.278]
      arms(torso,[s*.218,.408,.036],elbow,hand,coat,s)
    } else {
      const arm=new Batch()
      const hand=dance?[s*.094,-.366,.235]:[s*.094,-.209,.265]
      arms(arm,[0,0,0],[s*.106,-.252,-.015],hand,coat,s,type==='foot')
      arm.mesh(hips,'arm'+s,s*.229,.419,.03)
    }
  }
  const body=torso.mesh(hips,'torso')
  if(!walker&&!seated) for(const s of side) body.add(hips.getObjectByName('arm'+s))
  // Only the runner wears a different beret in his alternate costume.
  // Reuse the same facial geometry for the other colour variants, while
  // keeping independent blink and jaw weights on every cloned mesh.
  const existing=(boss||dance||type==='foot') ? null : templates.get(type+(1-v))
  if(existing) body.add(existing.getObjectByName('head').clone())
  else {
    const head=new Batch()
    face(head,type,v)
    if(dance){
      // Round the eyes and lift the smile. The lenses follow the frames.
      for(const {pos} of head.lenses?[head,head.lenses]:[head])
        for(let i=0;i<pos.length;i+=3){
          const x=abs(pos[i]), y=pos[i+1], z=pos[i+2]
          if(z<120)continue
          const eyes=(77-x)*.248*bell(((y-38)/79)**2,((x-80)/102)**2)
          const smile=(48*bell((x-81)/44)+max(0,-y-124)*.5)*bell((y+138)/61,x/181)
          pos[i+1]+=(eyes+smile)*min(1,(z-120)/40)
        }
      for(const [a,end] of head.iris)for(let i=a;i<end;i+=3)
        head.pos[i]+=Math.sign(head.pos[i])*(head.pos[i+1]-22)*.235
      for(const [a,end] of head.brows)for(let i=a;i<end;i+=3)
        head.pos[i+1]+=28-abs(head.pos[i])*.19
    }
    const skull=head.mesh(body,'head',0,.704,.117)
    skull.scale.setScalar(boss ? .00108:.00087)
    if(boss) royalCrown(skull)
  }
  return root
}

// The planted foot moves backward by exactly the distance travelled during
// stance. The free ankle traces a heel kick and a toe-up approach to contact.
// A two-link inverse kinematic solve bends each knee towards the direction of
// travel, avoiding the sliding caused by simply rocking a straight leg.
function gait(parts,walker,phase,effort,stride) {
  const support=walker ? .605 : .301
  const lean=(walker ? .021 : .041)*sin(phase)*effort
  const bob=.5-.5*cos(2*phase-support*tau)
  const y=walker ? .74+.016*bob*effort : .77+effort*(-.085+.093*bob*bob)
  parts.hips.rotation.z=lean
  parts.hips.position.y=y
  parts.torso.rotation.x=walker ? .066+.014*effort : .074+.126*effort
  parts.torso.rotation.y=walker ? .019*effort*sin(phase):.174*effort*sin(phase+.52)
  const l=.364,r=.344
  for(const s of side) {
    const u=((phase/tau+(s===1?0:.5))%1+1)%1
    const onGround=u<support
    const q=onGround ? u/support : (u-support)/(1-support)
    const heel=onGround ? 0 : sin(q*pi)
    const dz=stride*support
    const z=onGround ? dz*(.5-q) : dz*(-.5+q-.299*sin(q*tau))
    const roll=effort*(walker ? .28 : 1)
    const pitch=roll*(onGround ? -.167+.372*q : .205-.372*q+.716*sin(q*tau)*heel)
    const sole=.077*cos(pitch)+.037*sin(pitch)+.131*abs(sin(pitch))
    const raised=heel*heel*effort*(walker ? .098 : .248+.072*sin(q*tau))
    const h=y+s*.111*sin(lean)-sole-raised
    const d=min(.7079,max(.076,Math.hypot(z,h)))
    const thigh=-Math.atan2(z,h)-Math.acos((l*l+d*d-r*r)/(2*l*d))
    const knee=Math.acos((d*d-l*l-r*r)/(2*l*r))
    parts['thigh'+s].rotation.x=thigh
    parts['shin'+s].rotation.x=knee
    parts['shoe'+s].rotation.x=pitch-thigh-knee
    if(!walker) {
      const arm=parts['arm'+s]
      const swing=cos(u*tau+.39)
      arm.rotation.x=.824*effort*swing-.187
      arm.rotation.z=s*(.038+.126*effort*(.6-.4*swing))
      arm.rotation.y=-s*(.212+.184*sin(u*tau))
      parts['arm'+s+'Detail'].morphTargetInfluences[0]=.23+.72*effort*(.5-.5*swing)
    }
  }
}

// Preserve each costume and face but use the articulated standing rig.
export function createDanceGuest(type) {
  const key='dance:'+type
  if(!templates.has(key))templates.set(key,build(type,0,true))
  return templates.get(key).clone()
}

export function createPensioner(type,variant=0) {
  const boss=type==='car'&&variant===99
  const v=boss?99:type==='hunter' ? 0 : variant&1, key=type+v
  if (!templates.has(key)) templates.set(key,build(type,v))
  const root=templates.get(key).clone()
  const parts={}
  root.traverse(o=>{ if(o.name) parts[o.name]=o })
  const walker=type==='walker', driving=type==='car', seated=driving||type==='scooter'
  // Shared geometry, independent silhouettes, gaze and running cadence.
  const character=boss ? 0 : sin(1.3*variant)
  parts.head.scale.x*=1+.082*character
  parts.head.scale.y*=1-.045*character
  if(!seated&&!walker) {
    parts.torso.scale.x*=1+.079*character
    parts.torso.scale.y*=1-.044*character
  }
  const rest=parts.hips.position.y
  let phase=(variant%37)*1.73, time=(variant%37)*1.39
  function update(dt,speed=0) {
    time+=dt*(1+.1*character)
    const velocity=Math.abs(speed)
    const rate=(1+character*.049)*(walker ? 5.2+min(5.1,velocity*3.55) : 6.4+min(9.4,velocity*1.94))
    const effort=min(1,velocity/(walker ? .82:1.59))
    const stride=min(walker ? .725:1.861,velocity*tau/(rate*max(effort,.55)))
    phase+=dt*rate*effort
    if (seated || walker) {
      parts.frontWheel.rotation.x+=dt*velocity/(boss ? .374:walker ? .109 : driving ? .312 : .183)
      parts.backWheels.rotation.x+=dt*velocity/(boss ? .374:walker ? .109 : driving ? .312 : .196)
    }
    if(seated) {
      const bounce=(.008*sin(phase*1.74)+.004*cos(phase*2.83))*effort
      parts.hips.position.y=rest+bounce
      parts.hips.rotation.z=.019*sin(phase*.37)*effort
      parts.torso.rotation.x=.018*cos(phase*.64)*effort
      const body=parts.royalCar||parts.car||parts.scooter
      body.position.y=bounce*.8
      body.rotation.z=.008*sin(phase*.37)*effort
      if(parts.glass) {
        parts.glass.position.y=body.position.y
        parts.glass.rotation.z=body.rotation.z
      }
    } else gait(parts,walker,phase,effort,stride)
    const blink=parts.headDetail.morphTargetInfluences
    const cadence=.72*time+.16*sin(2*time)
    const yell=pow(max(0,sin(cadence*4.2)),3)
    const glance=sin(time*2.2)+.18*sin(time*6.2)
    blink[0]=pow(max(0,cos(time*2.15+1.6+.47*sin(time*1.161))),178)
    blink[1]=(driving||walker ? .13 : .72)*(.5+.34*sin(time*16)+.16*sin(time*23))*(1-.83*yell)
    blink[2]=.34*sin(time*4.8)+.31*sin(time*8.6)+.32*yell
    blink[3]=-.7*glance+.19*sin(time*7.7)
    parts.head.rotation.x=-parts.torso.rotation.x+.041*sin(time*6)-.12*yell
    parts.head.rotation.y=-.83*parts.torso.rotation.y+.122*glance
    parts.head.rotation.z=.058*sin(time*3.3)+.048*sin(phase)*effort
    parts.head.position.y=.704+.005*sin(4*time)+.009*yell
  }
  update(0,0)
  return {root,update}
}
