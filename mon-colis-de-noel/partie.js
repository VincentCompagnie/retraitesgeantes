import * as T from 'three'
import {createEnfants} from './enfants.js'
import {createBourg} from './bourg.js'
import {createNeige} from './neige.js'
import {createHelico,createVillage} from './presse.js'
import {createFestins} from './festins.js'

const {sin,cos,min,max,abs,PI}=Math
const TAU=2*PI,smooth=T.MathUtils.smoothstep,damp=T.MathUtils.damp
const lanes=[-3.54,0,3.54]
const chapters=['Les bonbons','Le buffet','La roulade','La ville','La France']
const stages=[0,12,32,55,78]
const menus=[[8,9,10],[12,11,15,13,16,14,2,7,3],[15,11,13,12,16,14],[0,1,2],[1,2,3]]
const deck=[
  [5,21,40,16,44,12,7,23,41,13,8,17,50,14,6,18,38,35,9,15],
  [34,11,43,29,42,28,27,24,49,22,47,37,36,26,38,30,9,15],
  [44,39,45,17,40,25,48,30,51,31,34,32,46,33,27,18,52,15]
]
export const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')
function discMap(){
  const c=document.createElement('canvas');c.width=c.height=64
  const p=c.getContext('2d'),g=p.createRadialGradient(32,32,0,32,32,32)
  g.addColorStop(0,'#fff');g.addColorStop(.47,'#ffffffaa');g.addColorStop(1,'#ffffff00')
  p.fillStyle=g;p.fillRect(0,0,64,64)
  return new T.CanvasTexture(c)
}
function lights(scene){
  scene.fog=new T.FogExp2(0x496495,.014);scene.background=new T.Color(0x19254e)
  const sun=new T.DirectionalLight(0xffd095,2.1)
  sun.castShadow=true;sun.shadow.mapSize.set(1536,1536)
  Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,far:87})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.021;sun.shadow.bias=-.0002
  const rim=new T.DirectionalLight(0x8db6ff,1.08);rim.position.set(-7,8,-9)
  scene.add(new T.HemisphereLight(0x9ec5ff,0xa18fb8,1.65),sun,sun.target,rim)
  return sun
}
function sparkle(scene){
  const sys=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),192)
  scene.add(sys);sys.count=0;sys.frustumCulled=false
  const obj=new T.Object3D(),c=new T.Color(),sparks=[]
  function burst(pos){
    for(let i=0;i<11;i++){
      const a=i*2.399
      sparks.push({x:pos.x,y:pos.y,z:pos.z,t:0,dx:Math.cos(a)*(1.42+i%5),dy:1.55+i%4,dz:Math.sin(a)*3})
    }
  }
  function draw(x,y,z,sz,phase,tint){
    if(sys.count>=192)return
    obj.position.set(x,y,z);obj.rotation.set(phase,0,phase*.6)
    obj.scale.set(sz,sz*2,sz);obj.updateMatrix()
    sys.setMatrixAt(sys.count,obj.matrix);sys.setColorAt(sys.count++,c.setHex(tint))
  }
  function update(dt,player,vac,time,scale){
    sys.count=0
    for(let i=sparks.length-1;i>=0;i--){
      const m=sparks[i],t=m.t+=dt
      if(t>.55){sparks.splice(i,1);continue}
      draw(m.x+t*m.dx,m.y+t*(m.dy-5*t),m.z+t*m.dz,.09*(1.12-2*t),i+t*7,i%2?0xffdb46:0xffffcf)
    }
    if(vac>0)for(let i=0;i<65;i++){
      const t=(i*.397+time*1.6)%1,a=i*TAU/5+time*7+4*t,r=.46+(1-t)*3
      draw(player.x+r*cos(a),scale*(1+.37*sin(a)),player.z-1-(1-t)*9,.044+r*.019,a,i%4?0xffd849:0xffffff)
    }
    if(sys.count){sys.instanceColor.needsUpdate=sys.instanceMatrix.needsUpdate=true}
  }
  return {burst,update,dispose(){sys.geometry.dispose();sys.material.dispose();sys.dispose()}}
}
export function createPartie(scene,camera,mono,api,round){
  const {sound,$,say}=api
  camera.near=.1;camera.far=195;camera.up.set(0,1,0)
  const sun=lights(scene),town=createBourg(scene),snow=createNeige(scene),children=createEnfants()
  const heli=createHelico(),village=createVillage(),pantry=createFestins(false),magic=sparkle(scene)
  scene.add(mono.root,heli.root)
  mono.root.rotation.set(0,PI,0);heli.root.visible=false
  // Treats collected early on resurface, stuck in the rolling knit.
  const souvenirs=new T.Group(),outward=new T.Vector3(0,1,0)
  mono.body.add(souvenirs)
  function pin(item){
    const i=souvenirs.children.length
    if(i>=10||i>=1+points/4)return
    const a=2.4*i,u=(i%2?-1:1)*(.33+.102*(i%5)),r=Math.sqrt(1-u*u)
    const dir=new T.Vector3(u,r*Math.sin(a),r*Math.cos(a))
    const treat=pantry.food(item)
    treat.quaternion.setFromUnitVectors(outward,dir)
    treat.rotateY(.97*i)
    treat.userData.normal=dir
    treat.userData.size=item===9||item===10?.32:.27
    souvenirs.add(treat)
  }
  const tex=discMap(),geo=new T.PlaneGeometry(1,1).rotateX(-PI*.5)
  const base=new T.MeshBasicMaterial({color:0x101324,transparent:true,map:tex,opacity:.76,depthWrite:false})
  const shine=new T.MeshBasicMaterial({color:0xffd03c,map:tex,transparent:true,opacity:.62,blending:T.AdditiveBlending,depthWrite:false})
  const ping=new T.RingGeometry(.86,1,36).rotateX(-PI*.5)
  const circle=new T.MeshBasicMaterial({color:0xffdb59,transparent:true,opacity:.88,depthWrite:false})
  const shadow=new T.Mesh(geo,base);scene.add(shadow)
  const entries=[],arcs=[],buttons=$('#vacuum')
  let distance=0,x=0,vx=0,roll=0,growth=0,scale=1,elapsed=0,points=0,bonus=0,streak=0,peak=0,level=0,chapterTime=0
  let next=9,id=0,active=0,cool=0,pull=0,ate=0,tv=-99,message=0,stockLevel=0,done=false,nextLine=2.9,cursor=0
  const list=deck[round%deck.length],targets=[1,1,0,0,1,2,2,1,0,1,2,1,1,0,2,1,2,0]
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const levels=['','À table !','Ça roule !','Adieu, le village !','Au tour de la France !']
  const helper=$('#helper'),title=$('#level'),timeUI=$('#timer'),combo=$('#serie'),score=$('#score'),meter=$('.gauge i'),feed=$('#particles')
  feed.replaceChildren()
  title.hidden=true;helper.hidden=false
  helper.textContent=matchMedia('(pointer:coarse)').matches?'Glisse pour viser les bonbons. Touche Aspirer !':'← → ou Q D pour viser les bonbons · Espace pour aspirer'
  function ui(){
    score.textContent=points;combo.textContent=streak>=3?' · Série ×'+streak:''
    meter.style.transform='scaleX('+points/90+')';$('#stage').textContent=chapters[level]
  }
  function boost(){
    if(cool>0||done)return
    active=2.65;cool=8.5
    sound.play('vacuum')
    helper.hidden=true
  }
  function spawn(z,code,side,tier,row){
    const child=tier===0,big=tier>=3,item=menus[tier][code%menus[tier].length]
    const node=big?village.objet(item):pantry.food(item)
    const kid=child?children.kid(code%6):null
    const g=new T.Group(),size=item===3&&big?7.3:[.47,1.34,1.98,3.13,3.78][tier]
    const isFoie=!big&&item===16
    node.scale.setScalar(size)
    const s=new T.Mesh(geo,base),lit=new T.Mesh(geo,shine),ring=new T.Mesh(ping,circle)
    const footprint=min(3.88,size)
    s.scale.setScalar(child?1.4:footprint*1.6);s.position.y=.024
    lit.position.y=.042;lit.scale.setScalar(child?1.86:footprint*1.79)
    ring.position.y=.051;ring.scale.setScalar(child?.7:footprint*.65)
    g.add(s,lit,ring)
    g.position.set(lanes[side],0,-z)
    if(child){
      g.add(kid.root)
      kid.hand.add(node)
      kid.root.rotation.y=-.12*g.position.x
      kid.update(0,{time:elapsed})
    }else{
      g.add(node)
      node.position.y=big?0:.37
    }
    scene.add(g)
    entries.push({g,node,z,row,item,side,tier,kid,big,ring,lit,isFoie,code,size,passed:false,escape:0})
  }
  function stock(){
    // Preserve the objects already in reach. Replace distant rows together
    // so the change of scale is visible as each chapter starts.
    if(stockLevel!==level){
      stockLevel=level
      while(entries.length&&entries.at(-1).z>distance+22){
        const e=entries.pop()
        next=e.z
        e.g.removeFromParent()
      }
    }
    while(next<distance+66){
      const l=targets[id%targets.length],row={taken:false}
      spawn(next,id,l,level,row)
      if(id%4===2||id%7===1)spawn(next,100+id,(l+(id%2?1:2))%3,level,row)
      id++;next+=[4.6,5.2,6.1,7.5,9.7][level]
    }
  }
  function fly(e){
    e.passed=true;e.looted=true;e.row.taken=true
    if(!e.big)pin(e.item)
    const pos=e.node.getWorldPosition(new T.Vector3())
    const size=e.node.scale.x
    scene.attach(e.node)
    e.lit.visible=e.ring.visible=false
    arcs.push({obj:e.node,start:pos,size,t:0})
    streak++;peak=max(peak,streak)
    const value=e.isFoie?3:1
    points=min(90,points+value)
    if(e.isFoie)bonus++
    cool=max(0,cool-(e.isFoie?1.6:.095))
    sound.play(e.isFoie?'bonus':'grab',(streak-1)%8)
    if(feed.childElementCount>7)feed.firstChild.remove()
    const badge=document.createElement('span')
    badge.textContent=e.isFoie?'Foie gras +3':'+1'
    const at=pos.clone().project(camera)
    badge.style.left=T.MathUtils.clamp((1+at.x)*50,8,91)+'%'
    badge.style.top=T.MathUtils.clamp((1-at.y)*50,28,76)+'%'
    feed.append(badge);setTimeout(()=>badge.remove(),820)
    if(points>=stages[level+1]){
      level++;chapterTime=elapsed;message=1.65;title.hidden=false
      title.querySelector('small').textContent='Monique grandit'
      title.querySelector('b').textContent=levels[level]
      sound.play('stage')
    }
    if(points===90)done=true
    ui()
  }
  function objects(dt){
    for(let i=entries.length-1;i>=0;i--){
      const e=entries[i],gap=e.z-distance
      e.g.visible=gap<58
      if(gap< -max(9,scale*4)){
        e.g.removeFromParent();entries.splice(i,1);continue
      }
      const dx=e.g.position.x-x
      const reach=e.kid?1.48:min(2.5,1.13+.33*scale)
      if(!done&&!e.passed){
        const ahead=(e.kid?2.16:.71)+scale*.72
        if(gap<=ahead+(active>0?7:0)&&gap>-.83&&(abs(dx)<reach||active>0&&abs(dx)<6.4)){
          fly(e)
        }else if(gap<-.83){e.passed=true;if(streak&&!e.row.taken){streak=0;ui()}}
      }
      if(e.kid){
        const away=dx>0?1:-1
        if(gap<2.8||e.looted){
          if(!e.escape)e.dest=away
          e.escape+=dt
          const t=e.escape,d=e.dest
          e.kid.root.rotation.y=d*1.38*smooth(t,0,.24)
          e.g.position.x=T.MathUtils.clamp(e.g.position.x+d*dt*(e.looted?4.7:5.7),-5.45,5.45)
          e.kid.update(dt,{time:elapsed+e.code,surprise:max(0,1-t*1.6),run:smooth(t,0,.32)})
        }else e.kid.update(dt,{time:elapsed+e.code*.67})
      }else if(!e.looted){
        e.node.rotation.y=e.big?-.26:sin(e.code+elapsed*2)*.57
        if(!e.big)e.node.position.y=.39+.115*cos(elapsed*3+e.code)
      }
      e.ring.material.opacity=.72+.23*cos(elapsed*4)
      if(e.looted&&!e.kid)e.g.visible=false
    }
    for(let i=arcs.length-1;i>=0;i--){
      const a=arcs[i],t=min(1,a.t+=dt/.41),k=t*t*(3-2*t)
      const target=new T.Vector3(x,scale*(1.43+.44*growth),-distance-.34*scale)
      a.obj.position.lerpVectors(a.start,target,k)
      a.obj.position.y+=sin(t*PI)*min(3,scale*.97+.51)
      a.obj.rotation.y=t*4.6;a.obj.rotation.x=t*2.4
      a.obj.scale.setScalar(a.size*(1-k*.98))
      if(t===1){a.obj.removeFromParent();arcs.splice(i,1);magic.burst(target);ate=.33}
    }
  }
  function update(dt,controls,talk){
    elapsed+=dt
    if(controls.boost)boost()
    active=max(0,active-dt);cool=max(0,cool-dt)
    pull=damp(pull,active>0?1:0,7,dt)
    if(controls.x||controls.target!==null)helper.hidden=true
    if(elapsed>5.3)helper.hidden=true
    const desired=controls.target!==null?T.MathUtils.clamp((controls.target-x)*8,-11,11):controls.x*9.15
    vx=damp(vx,desired,19,dt);x=T.MathUtils.clamp(x+vx*dt,-4.32,4.32)
    const progress=points/90
    growth=damp(growth,min(1,progress*1.36),4,dt)
    scale=damp(scale,1+progress*.93+progress**3*2.54,4,dt)
    const speed=(5.4+progress*6.6+pull*1.84)*smooth(elapsed,0,.72)
    distance+=speed*dt
    if(!done)stock()
    const walk=smooth(growth,.42,.71)
    roll+=dt*speed/max(.86,scale)*walk
    const m=mono.root
    m.scale.setScalar(scale)
    m.position.set(x,0,-distance)
    m.rotation.set(0,PI-Math.atan2(vx,speed+.5)*.49,-vx*.019,'YXZ')
    ate=max(0,ate-dt)
    mono.update(dt,{time:elapsed,growth,speed:speed/scale,roll,talk,anger:.54+.34*pull,eat:ate*3})
    for(const [i,treat] of souvenirs.children.entries()){
      const start=.38+.044*i
      treat.visible=growth>start
      if(treat.visible){
        treat.position.copy(treat.userData.normal).multiplyScalar(.245+.741*growth)
        treat.scale.setScalar(treat.userData.size*smooth(growth,start,start+.11))
      }
    }
    shadow.position.set(x,.04,-distance);shadow.scale.setScalar((1.37+1.52*growth)*scale)
    sun.position.set(13,23,7-distance);sun.target.position.set(0,0,-distance-5)
    const mobile=max(0,min(1,1.72-camera.aspect)),height=3.1+3.82*(scale-1)+.4*(scale-1)**2+.9*mobile
    const rise=reduced?0:smooth(elapsed-chapterTime,0,.46)*(1-smooth(elapsed-chapterTime,.46,1.51))
    camera.position.set(x*(.61+mobile*.2)+rise*.52,height+rise*.48,-distance+5.25+3.88*(scale-1)+mobile*3.35)
    camera.lookAt(x*.42,1.16+.63*(scale-1),-distance-3.41-scale*.37-1.91*(scale-1))
    if(!reduced)camera.rotateZ(vx*.0031)
    camera.fov=53+mobile*13+(reduced?0:pull*5);camera.updateProjectionMatrix();camera.updateMatrixWorld()
    town.update(distance,elapsed,dt,camera.position.y)
    snow.update(camera,elapsed,pull)
    objects(dt)
    magic.update(dt,m.position,pull>.26?1:0,elapsed,scale)
    if(elapsed>=nextLine&&!done){
      const quote=list[cursor++%list.length],line=say(quote)
      nextLine=elapsed+line.duration+.78
      if(line.type==='tv'){tv=elapsed;heli.root.visible=true}
    }
    const a=elapsed-tv
    if(a<6.45){
      const z=8+2.8*scale
      heli.root.position.set(-10+20*smooth(a,0,6.45),height+1.12-(scale-1)*3.25+sin(a*3)*.26,-distance-z)
      heli.root.rotation.set(.03,-.21+.38*sin(a*.85),.04*cos(3*a))
      heli.root.scale.setScalar(4.94+.54*scale)
      heli.update(dt,elapsed)
    }else heli.root.visible=false
    sound.motion(min(1,speed/7),walk,a<6.45?sin(PI*a/6.45):0,pull)
    timeUI.textContent=clock(elapsed)
    buttons.classList.toggle('wait',cool>0&&active<=0)
    buttons.classList.toggle('on',active>0)
    buttons.style.setProperty('--ready',1-cool/8.5)
    const label=active>0?'Miam !':cool>0?Math.ceil(cool)+' s':'Aspirer'
    if(buttons.lastElementChild.textContent!==label)buttons.lastElementChild.textContent=label
    if(message>0&&(message-=dt)<=0)title.hidden=true
    if(done&&!arcs.length)return {time:elapsed,bonus,peak}
  }
  ui()
  return {update,boost,get boostLevel(){return pull},dispose(){
    souvenirs.removeFromParent();mono.root.removeFromParent();mono.root.rotation.set(0,0,0);mono.root.position.set(0,0,0);mono.root.scale.setScalar(1)
    for(const obj of [heli,pantry,children,village,snow,town,magic,tex,geo,base,shine,ping,circle])obj.dispose()
    sun.shadow.dispose();feed.replaceChildren()
  }}
}
