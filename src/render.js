import * as T from 'three'
import {createCyclist} from './cyclist.js'
import {getEnvironment,skies,atmosphere} from './atmosphere.js'
import {film} from './film.js'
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
export function createStage(defense=false,level=0,settings={}){
  const palette=skies[level]
  const scene=new T.Scene(),camera=defense?new T.OrthographicCamera(-18,18,11,-11,.1,130):new T.PerspectiveCamera(56,1,.12,210)
  const sun=new T.DirectionalLight(palette.sun,palette.key)
  const ambient=new T.HemisphereLight(palette.high,palette.low,palette.env)
  scene.add(ambient,sun,sun.target)
  const rim=new T.DirectionalLight(palette.rim,level===0?.75:.54)
  rim.position.set(1,1,-2);scene.add(rim)
  const air=atmosphere(scene,level,defense,settings)
  scene.background=new T.Color(palette.fog[0])
  if(!defense)scene.fog=new T.Fog(...palette.fog)
  const [dx,dy,dz]=palette.dir
  const span=defense?23:19
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.8,far:90})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias=.023;sun.shadow.bias=-.00022
  function moveLight(distance){
    const z=defense?0:-distance-8
    sun.position.set(dx,dy,dz+z);sun.target.position.set(0,0,z)
    air.move(distance)
  }
  moveLight(0)
  let time=0,turbo=0,frameCount=0,stamp=0,post,detail,previousQuality
  function quality(){
    previousQuality=settings.quality
    detail=settings.quality==='cinema'?0:settings.quality==='performance'?2:graphicsLevel
    renderer.shadowMap.enabled=detail!==3
    sun.castShadow=detail!==3
    const resolution=detail>1||innerWidth<720?1024:2048
    if(sun.shadow.mapSize.x!==resolution){
      sun.shadow.map?.dispose()
      sun.shadow.map=null
      sun.shadow.mapSize.setScalar(resolution)
    }
    scene.environment=detail===3?null:getEnvironment(level)
    scene.environmentIntensity=.35
    if(detail===0)post??=film(renderer,level,defense,palette.disc)
    else if(post){post.dispose();post=null}
    const pixels=[2850000,1660000,990000,500000][detail]
    const ratio=Math.min(devicePixelRatio,2,Math.sqrt(pixels/(innerWidth*innerHeight)))
    if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio)
    renderer.setSize(innerWidth,innerHeight)
    frameCount=stamp=0
  }
  function resize(){
    const a=innerWidth/innerHeight
    quality()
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
    settings,
    weather(dt,d,speed,boost){
      time+=dt
      turbo=T.MathUtils.damp(turbo,boost&&settings.motion!==false?1:0,6,dt)
      air.update(dt,d,detail>=2)
    },
    suspendMeter(){stamp=frameCount=0},
    render(frozen=false,view=camera){
      if(settings.quality!==previousQuality)quality()
      const now=performance.now()
      if(frozen)stamp=frameCount=0
      else if(!stamp){stamp=now;frameCount=0}
      if(!frozen&&(++frameCount>=36||(frameCount>=7&&now-stamp>900))){
        const fps=1000*(frameCount-1)/(now-stamp)
        if(fps<30&&graphicsLevel<3&&(!settings.quality||settings.quality==='auto')){
          graphicsLevel+=fps<15&&graphicsLevel===0?2:1
          quality()
        }
        stamp=now;frameCount=0
      }
      if(post)post.render(scene,view,time,turbo)
      else renderer.render(scene,view)
    },
    project(x,y,z){
      point.set(x,y,z).project(camera)
      return [innerWidth*(.5+.5*point.x),innerHeight*(.5-.5*point.y)]
    },
    dispose(){
      sun.shadow.dispose()
      air.dispose();post?.dispose()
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
