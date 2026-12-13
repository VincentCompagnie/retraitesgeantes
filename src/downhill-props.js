import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const {cos,sin,PI}=Math
const TAU=2*PI,sides=[-1,1]
const navy=0x112237,steel=0x557183,tin=0xbfd2d8,white=0xfff9df
const lemon=0xffdd13,gold=0xffa118,ruby=0xed2333,amber=0xf75e09,cyan=0x08f1d2
const cube=new T.BoxGeometry()
const oval=new T.SphereGeometry(1,8,6)
const disk=new T.CylinderGeometry(1,1,1,18).rotateX(PI/2)
const hoop=new T.TorusGeometry(1,.071,6,30)
const spark=new T.OctahedronGeometry()
const fruit=new T.SphereGeometry(1,7,5)
const tack=new T.CircleGeometry(1,6)
const tr=(x,y,z,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z)

// The hill streams many copies of these props. Bake all opaque faces into
// one indexed mesh per kind, including the luminous lenses and reflectors.
function batch(){
  const p=[],n=[],c=[],lit=[],index=[]
  const v=new T.Vector3(),col=new T.Color(),normal=new T.Matrix3()
  let basis=new T.Matrix4()
  function local(matrix,build){
    const was=basis
    basis=was.clone().multiply(matrix)
    build()
    basis=was
  }
  function point(tint,gain,value){
    col.set(tint).multiplyScalar(value)
    c.push(col.r,col.g,col.b)
    lit.push(gain)
  }
  function stamp(shape,tint,x,y,z,w,h,d,rx=0,ry=0,rz=0,gain=0){
    const m=tr(x,y,z,rx,ry,rz).scale(v.set(w,h,d)).premultiply(basis)
    normal.getNormalMatrix(m)
    const {position,normal:ns}=shape.attributes
    const base=p.length/3,ids=shape.index?.array
    for(let i=0;i<position.count;i++){
      v.fromBufferAttribute(position,i).applyMatrix4(m)
      p.push(v.x,v.y,v.z)
      v.fromBufferAttribute(ns,i).applyNormalMatrix(normal)
      n.push(v.x,v.y,v.z)
      point(tint,gain,.95+.095*v.y)
    }
    for(let i=0;i<(ids?.length||position.count);i++)index.push(base+(ids?ids[i]:i))
  }
  function face(tint,points,gain=0){
    const start=p.length/3
    const a=new T.Vector3(...points[0]),b=new T.Vector3(...points[1])
    v.set(...points[2]).sub(a)
    const dir=b.sub(a).cross(v).normalize().transformDirection(basis)
    for(const xyz of points){
      v.set(...xyz).applyMatrix4(basis)
      p.push(v.x,v.y,v.z)
      n.push(dir.x,dir.y,dir.z)
      point(tint,gain,1)
    }
    for(let i=2;i<points.length;i++)index.push(start,start+i-1,start+i)
  }
  function box(tint,x,y,z,w,h,d,rz=0,gain=0){
    stamp(cube,tint,x,y,z,w,h,d,0,0,rz,gain)
  }
  function round(tint,x,y,z,w,h,d,r){
    stamp(new RoundedBoxGeometry(w,h,d,1,r),tint,x,y,z,1,1,1)
  }
  function circle(tint,x,y,z,r,d,gain=0){
    stamp(disk,tint,x,y,z,r,r,d,0,0,0,gain)
  }
  function pane(tint,z,points,gain=0){
    face(tint,points.map(([x,y])=>[x,y,z]),gain)
  }
  function mesh(mat){
    const g=new T.BufferGeometry()
    for(const [name,data,size] of [['position',p,3],['normal',n,3],['color',c,3],['glow',lit,1]]){
      g.setAttribute(name,new T.Float32BufferAttribute(data,size))
    }
    g.setIndex(index)
    g.computeBoundingSphere()
    return new T.Mesh(g,mat)
  }
  return {local,box,stamp,pane,face,circle,round,mesh}
}
function worksite({local,box,stamp,pane,circle,round}){
  for(const s of sides){
    const x=s*.93
    round(navy,x,.064,0,.319,.128,.47,.029)
    box(steel,x,.108,0,.236,.065,.388)
    box(0xe64913,x,.462,0,.132,.702,.14)
    box(0xff6a18,x,.456,0,.108,.71,.154)
    for(let i=0;i<2;i++)box(white,x,.202+i*.111,0,.112,.053,.16)
    box(navy,x,.787,0,.168,.044,.124)
  }
  box(0x9a1725,0,.228,-.017,1.846,.071,.074)
  round(0x9c2025,0,.538,0,2.3,.34,.163,.032)
  for(const sign of sides)local(tr(0,0,.033*sign,0,sign===1?0:PI),()=>{
    box(white,0,.541,.052,2.255,.304,.011)
    for(let i=-2;i<=2;i++){
      const x=i*.44
      pane(ruby,.059,[[x-.219,.389],[x+.009,.389],[x+.219,.693],[x-.009,.693]],.12)
    }
    for(const s of sides){
      const x=s*.93
      for(const y of [.435,.641]){
        circle(navy,x,y,.061,.022,.006)
        circle(tin,x,y,.066,.015,.007)
      }
      // High contrast black collars keep the beacon visible in full sun.
      circle(navy,x,.813,.078,.127,.056)
      circle(gold,x,.813,.112,.111,.032,.24)
      circle(amber,x,.813,.132,.092,.02,.72)
      stamp(oval,0xff950c,x,.813,.136,.077,.077,.024,0,0,0,1.62)
      stamp(oval,0xffdf74,x-.013,.832,.151,.046,.039,.013,0,0,0,2.7)
    }
    for(const [r,tint,z] of [[.352,navy,.068],[.332,white,.07],[.31,0xc80d1f,.072],[.245,lemon,.074]]){
      pane(tint,z,[[-r,.498-r*.518],[r,.498-r*.518],[0,.498+r*1.202]],.13)
    }
    pane(navy,.077,[[-.024,.514],[.024,.514],[.041,.682],[-.041,.682]])
    circle(navy,0,.454,.079,.034,.01)
  })
}

// A full top layer of oranges over dark wooden slats. Turn the top crate and
// spill a few fruit into the next one so this reads as an accidental pile.
function stall({stamp,local,pane,circle,box}){
  let seed=1278
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function orange(x,y,z,r,leaf){
    const tint=[0xff8a0b,0xff6b06,0xff9f0e,0xffab0d][Math.floor(random()*4)]
    stamp(fruit,tint,x,y,z,r,r*.973,r,0,random()*2,0,.085)
    if(leaf){
      stamp(spark,0x31773a,x,y+r*.958,z,.033,.016,.027)
      const s=random()<.5?1:-1
      stamp(spark,s>0?0x449337:0x6ab128,x+s*.036,y+r+.017,z,.069,.019,.035,.69,.1,s*.48)
    }
  }
  function boxOfFruit(width,depth,label,full){
    const w=width/2,d=depth/2
    box(0x955121,0,.041,0,width-.05,.058,depth-.05)
    box(0x743c1c,0,.17,0,width-.073,.222,depth-.073)
    for(const s of sides){
      for(const j of sides)box(0xab5f26,s*(w-.045),.174,j*(d-.045),.056,.348,.056)
      for(let j=0;j<3;j++){
        const tint=[0xbd6c29,0xd78b40,0xffbd66][j]
        box(tint,0,.061+j*.116,s*(d-.016),width,.099,.032)
        box(tint,s*(w-.017),.061+j*.116,0,.034,.099,depth-.064)
      }
      // Under-cut handles, nailheads, painted red and black stripes.
      box(0x673621,s*w,.28,0,.007,.048,.207)
      local(tr(0,0,d*s,0,s===1?0:PI),()=>{
        for(const j of sides){
          for(let k=0;k<3;k++)stamp(tack,0x5c3723,j*(w-.047),.057+.117*k,.002,.009,.009,.001)
          box(0xd23129,j*(w-.105),.177,.003,.039,.332,.008)
          box(0x302a2b,j*(w-.142),.177,.003,.024,.332,.008)
        }
        box(0x934415,0,.176,.006,.492,.229,.009)
        box(0xffefb8,0,.181,.012,.473,.207,.007)
        if(label){
          // A stencil cut directly into the geometry stays sharp without fonts.
          const glyphs=['11101001111010011110','111010010010111','11111001100110011111']
          let x=-.156
          for(const glyph of glyphs){
            const cols=glyph.length/5
            for(let j=0;j<5;j++)for(let i=0;i<cols;i++){
              if(glyph[j*cols+i]!=='1')continue
              const left=x+i*.024
              const y=.244-.028*j
              pane(0x19354b,.018,[[left,y-.028],[left+.0241,y-.028],[left+.0241,y],[left,y]])
            }
            x+=(cols+1)*.024
          }
        }else for(const j of [-1,0,1]){
          const x=j*.138
          stamp(tack,0xf78716,x,.162,.019,.063,.063,.002)
          stamp(spark,0x297445,x+.029,.224,.022,.048,.018,.006,0,0,.36)
        }
      })
    }
    if(full===null)return
    const nx=Math.floor((width-.062)/.133),nz=Math.max(2,Math.floor((depth-.055)/.136))
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
      const x=(i+.5-nx*.5)*.136,z=(j+.5-nz*.5)*.133
      orange(x,.337+.017*random(),z,.064+random()*.009,random()<.28)
    }
    if(full)for(let i=0;i<nx-1;i++){
      const x=(i+1-nx*.5)*.136
      orange(x,.446,.016+sin(i*4.2)*.041,.071,true)
    }
  }
  // Two uneven columns of crates with a slipped top layer.
  local(tr(-.45,0,0,0,.037,0),()=>boxOfFruit(.886,.79,false,null))
  local(tr(.45,0,-.055,0,-.041,0),()=>boxOfFruit(.885,.78,true,null))
  local(tr(-.414,.35,.042,.026,-.074,.042),()=>boxOfFruit(.864,.73,true,false))
  local(tr(.451,.357,-.037,.041,.067,.039),()=>boxOfFruit(.798,.704,false,true))
  local(tr(-.353,.685,-.131,-.027,-.19,-.063),()=>boxOfFruit(.822,.519,true,false))
  for(const [x,y,z] of [[-.19,.06,.432],[.096,.06,.415],[.208,.06,.429],[.498,.06,.403],[.155,.162,.421]]){
    orange(x,y,z,.061,random()>.4)
  }
}

function jump({local,box,face,pane,circle}){
  const half=1.225
  const a=Math.atan2(.46,2*half),length=Math.hypot(.46,2*half)
  // From -Z to +Z. End-on the hill camera sees the front lip, so the same
  // double-chevron motif appears on the vertical plate as on the tread.
  face(navy,[[-1,0,half],[1,0,half],[1,.54,half],[-1,.54,half]])
  face(steel,[[1,0,-half],[-1,0,-half],[-1,.08,-half],[1,.08,-half]])
  for(const s of sides){
    const edge=[[s,0,half],[s,0,-half],[s,.08,-half],[s,.54,half]]
    face(0x115067,s===1?edge:edge.reverse())
    local(tr(s,0,0,0,s*PI/2),()=>{
      for(let j=0;j<7;j++){
        const x=(3-j)*.332*s,h=.127+.061*j
        pane(0x132732,.004,[[x-.149,.025],[x+.149,.025],[x+.149,h-.029],[x-.149,h-.029]])
        circle(tin,x,.054,.009,.014,.016)
      }
    })
  }
  for(const x of [-.598,0,.598]){
    for(const s of sides){
      box(0x0c6a73,x+s*.108,.247,1.227,.337,.139,.009,-s*.627,.4)
      box(x===0?lemon:cyan,x+s*.109,.256,1.232,.338,.106,.007,-s*.627,.756)
    }
  }
  box(cyan,0,.031,1.226,2,.042,.008,0,.82)
  for(const s of sides){
    box(0x0f5e73,s*.928,.272,1.227,.105,.477,.018)
    box(lemon,s*.928,.272,1.237,.057,.414,.008,0,.63)
  }
  local(tr(0,.307,0,-a),()=>{
    box(0x0a4458,0,.002,0,2.1,.048,length)
    box(0x128693,0,.026,0,1.632,.007,length-.02,0,.16)
    for(let i=0;i<27;i++)box(0x116c81,0,.031,i*.09-1.17,1.621,.004,.023)
    for(const s of sides){
      box(cyan,s*.954,.032,0,.153,.022,length,0,.75)
      box(0xd0ffff,s*1.019,.044,0,.015,.006,length,0,1.27)
      box(lemon,s*.833,.029,0,.047,.012,length-.022,0,.76)
      for(let j=0;j<9;j++){
        const z=-1.108+.277*j
        box(navy,s*.955,.044,z,.141,.007,.084)
        box(lemon,s*.955,.049,z,.109,.006,.055,0,.62)
      }
    }
    function chevron(z,level,w,gap,tint,glow){
      for(const s of sides){
        const p=[[0,level,z],[s*w,level,z-.313],[s*w,level,z-.313-gap],[0,level,z-gap]]
        face(tint,s===1?p:p.reverse(),glow)
      }
    }
    for(const z of [-.53,.225,.98]){
      chevron(z+.043,.035,.757,.441,navy,0)
      chevron(z,.039,.693,.306,z===.225?lemon:cyan,.94)
      chevron(z,.042,.694,.047,white,1.1)
    }
  })
}

function collectible({local,stamp,face,circle}){
  const edge=(i,r,z)=>[r*sin(i*PI/5),r*cos(i*PI/5),z]
  circle(0xa14107,0,0,0,.328,.088,.09)
  for(const sign of sides)local(tr(0,0,.044*sign,0,sign===1?0:PI),()=>{
    circle(0x906008,0,0,.001,.311,.006,.25)
    circle(0x753207,0,0,.004,.296,.006,.16)
    stamp(hoop,gold,0,0,0,.322,.322,.322,0,0,0,.395)
    stamp(hoop,0xffeb73,0,0,.023,.320,.32,.108,0,0,0,.824)
    stamp(hoop,0xffbb29,0,0,.011,.278,.278,.069,0,0,0,.562)
    for(let i=0;i<10;i++){
      const odd=i%2,r=odd?.128:.278,next=odd?.278:.128
      const A=edge(i,r,.018),B=edge(i+1,next,.018)
      const C=edge(i+1,next*.9,.041),D=edge(i,r*.9,.041)
      face(i%5<2?white:gold,[A,D,C,B],.55)
      face(odd?0xffba04:0xffe433,[D,[0,0,.096],C],odd?.51:.94)
      const a=i/5*PI
      stamp(spark,0xffe697,.254*sin(a+.314),.254*cos(a+.314),.011,.011,.012,.008,0,0,0,1.72)
    }
    for(const [x,y,r] of [[-.206,.22,.059],[.254,-.162,.041],[.213,.201,.026]]){
      for(let i=0;i<2;i++)stamp(spark,white,x,y,.068,r*.23,r,r*.18,0,0,i*PI/2+.24,3.8)
    }
  })
}

export function downhillProps(){
  const shell=new T.MeshStandardMaterial({vertexColors:true,roughness:.513,metalness:.096})
  shell.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float glow; varying float intensity;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nintensity=glow;')
    shader.fragmentShader='varying float intensity;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*intensity;')
  }
  const makers={star:collectible,ramp:jump,crate:stall,barrier:worksite}
  const bounds={ramp:[2.1,.58,2.45],crate:[1.82,1.15,1]}
  const cache=new Map()
  function make(kind){
    if(!cache.has(kind)){
      const b=batch()
      makers[kind](b)
      const model=b.mesh(shell)
      // Include jutting nails, rails and scattered fruit in the collision envelope.
      if(bounds[kind]){
        const g=model.geometry
        g.computeBoundingBox()
        const size=g.boundingBox.getSize(new T.Vector3())
        const mid=g.boundingBox.getCenter(new T.Vector3())
        const [w,h,d]=bounds[kind]
        g.translate(-mid.x,-g.boundingBox.min.y,-mid.z)
        g.scale(w/size.x,h/size.y,d/size.z)
      }
      model.name=kind
      model.castShadow=model.receiveShadow=kind!=='star'
      cache.set(kind,model)
    }
    return cache.get(kind).clone()
  }
  return {make,dispose(){
    for(const model of cache.values())model.geometry.dispose()
    shell.dispose()
    cache.clear()
  }}
}
