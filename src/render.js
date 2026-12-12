import * as T from 'three'
import {createCyclist} from './cyclist.js'
import {createPensioner} from './pensioners.js'

let renderer,hero,graphicsLevel=0
const up = new T.Vector3(0,1,0)
const point = new T.Vector3()
const shadowTex=()=>{
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=64
  const c=canvas.getContext('2d'),g=c.createRadialGradient(32,32,1,32,32,32)
  g.addColorStop(0,'rgba(23,12,16,.91)');g.addColorStop(.54,'rgba(23,12,16,.57)');g.addColorStop(1,'rgba(23,12,16,0)')
  c.fillStyle=g;c.fillRect(0,0,64,64)
  return new T.CanvasTexture(canvas)
}
const blob=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:shadowTex(),transparent:true,opacity:.65,depthWrite:false}))
function ground(actor,w,l){
  const mesh=blob.clone()
  mesh.rotation.x=-Math.PI*.5; mesh.scale.set(w,l,1);mesh.position.y=.045
  actor.root.add(mesh)
}
export function enemy(type,variant) {
  const act=createPensioner(type,variant)
  ground(act,...(type==='car'?[2.6,4.4]:type==='scooter'?[1.65,2.4]:[1.4,1.3]))
  return act
}
export async function initialize(){
  if(!renderer){
    renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'})
    document.querySelector('#world').append(renderer.domElement)
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFShadowMap
  }
  if(!hero){hero=await createCyclist();ground(hero,1.45,3.35)}
}
function sky(scene) {
  const mesh=new T.Mesh(new T.SphereGeometry(160,28,12),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 v;
    void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 v;
    float hash(vec2 p){return fract(sin(dot(p,vec2(34.85,43.32)))*6574.3);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec3 ray=normalize(v);
      float y=max(.001,ray.y);
      vec3 col=mix(vec3(1.,.839,.604),vec3(.05,.46,.78),smoothstep(.0,.42,y));
      vec2 p=ray.xz/(y+.04)*1.6;
      float c=noise(p)*.52+noise(2.4*p)*.29+noise(5.5*p)*.12+noise(11.*p)*.07;
      col=mix(col,vec3(1.,.89,.74),smoothstep(.5,.71,c)*smoothstep(.035,.18,y)*.84);
      float sun=max(0.,dot(ray,normalize(vec3(-.32,.29,-1.))));
      col+=vec3(1.,.62,.29)*(.44*pow(sun,15.)+.55*pow(sun,380.));
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`
  }))
  mesh.renderOrder=-10;scene.add(mesh);return mesh
}
export function createStage(defense=false){
  const scene=new T.Scene(),camera=defense?new T.OrthographicCamera(-18,18,11,-11,.1,130):new T.PerspectiveCamera(56,1,.12,210)
  const sun=new T.DirectionalLight(0xffe0ac,2.25)
  scene.add(new T.HemisphereLight(0xfff6eb,0xbdbece,1.8),sun,sun.target)
  const rim=new T.DirectionalLight(0xffcf91,.66)
  rim.position.set(1,1,-2);scene.add(rim)
  const backdrop=defense?null:sky(scene)
  scene.background=new T.Color(0x9ac4d5)
  if(!defense)scene.fog=new T.Fog(0xffe9ce,25,102)
  sun.castShadow=true
  sun.shadow.mapSize.setScalar(innerWidth<=700?1024:2048)
  const span=defense?23:19
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.8,far:90})
  sun.shadow.normalBias=.025;sun.shadow.bias=-.00023
  function moveLight(distance){
    const z=defense?0:-distance-8
    sun.position.set(-24,34,14+z);sun.target.position.set(0,0,z)
    if(backdrop)backdrop.position.z=-distance
  }
  moveLight(0)
  // Lower the pixel budget first on devices that cannot keep up.
  let frameCount=0,stamp=0
  function resize(){
    const a=innerWidth/innerHeight
    const ratio=Math.min(devicePixelRatio,1.75,Math.sqrt([2350000,1250000,745000,440000][graphicsLevel]/(innerWidth*innerHeight)))
    renderer.setPixelRatio(ratio)
    renderer.setSize(innerWidth,innerHeight)
    if(!defense){
      camera.aspect=a
      camera.fov=a<.9?68:56
    }else{
      const rotated=a<.93
      const w=rotated?Math.max(16.5,34*a/.61):Math.max(33.7,16*a/.62)
      const h=w/a
      Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
      camera.position.set(rotated?22:0,32,rotated?0:22);camera.up.copy(up);camera.lookAt(0,0,0)
    }
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  resize()
  return {scene,hero,camera,moveLight,resize,
    render(){
      const now=performance.now()
      if(!stamp){stamp=now;frameCount=0}
      if(++frameCount>=18||(frameCount>=6&&now-stamp>800)){
        const fps=1000*(frameCount-1)/(now-stamp)
        if(fps<26&&graphicsLevel<3){
          graphicsLevel+=fps<12&&graphicsLevel===0?2:1
          if(graphicsLevel===3)renderer.shadowMap.enabled=false
          resize()
        }
        stamp=now;frameCount=0
      }
      renderer.render(scene,camera)
    },
    project(x,y,z){
      point.set(x,y,z).project(camera)
      return [innerWidth*(.5+.5*point.x),innerHeight*(.5-.5*point.y)]
    },
    dispose(){
      sun.shadow.dispose()
      if(backdrop){backdrop.material.dispose();backdrop.geometry.dispose()}
      scene.clear()
      renderer.renderLists.dispose()
    }}
}
export function fxPool(scene){
  const geometry=new T.TetrahedronGeometry(1)
  const mats=new Map()
  const items=[]
  function burst(vec,color,count=10,size=.13){
    if(!mats.has(color))mats.set(color,new T.MeshBasicMaterial({color}))
    for(let i=0;i<count;i++){
      const m=new T.Mesh(geometry,mats.get(color))
      m.position.copy(vec);m.scale.setScalar(size)
      items.push({m,t:.6,dx:Math.random()*5-2.5,dy:2+Math.random()*3,dz:Math.random()*5-2.5})
      scene.add(m)
    }
  }
  function update(dt){
    for(let i=items.length-1;i>=0;i--){
      const p=items[i];p.t-=dt
      p.m.position.x+=p.dx*dt;p.m.position.z+=p.dz*dt;p.m.position.y+=p.dy*dt
      p.dy-=14*dt;p.m.rotation.x+=dt*8;p.m.scale.multiplyScalar(Math.exp(-dt*2))
      if(p.t<=0){p.m.removeFromParent();items.splice(i,1)}
    }
  }
  return {burst,update,dispose(){geometry.dispose();mats.forEach(m=>m.dispose())}}
}
