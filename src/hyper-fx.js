import * as T from 'three'

// One shared sheet of ground markings. The open arcs and trailing strips
// follow the actual trolley, even when it takes a detour around a new stand.
export function hyperFX(scene,settings) {
  const tile=document.createElement('canvas')
  tile.width=tile.height=256
  const ctx=tile.getContext('2d')
  ctx.translate(128,128)
  const glow=ctx.createRadialGradient(0,0,26,0,0,126)
  glow.addColorStop(0,'#fff0');glow.addColorStop(.58,'#fffa');glow.addColorStop(1,'#fff0')
  ctx.fillStyle=glow;ctx.fillRect(-128,-128,256,256)
  ctx.strokeStyle='#fff'
  for(let i=0;i<4;i++){
    ctx.lineWidth=11
    ctx.beginPath();ctx.arc(0,0,94,.12,1.42);ctx.stroke()
    ctx.lineWidth=3
    ctx.beginPath();ctx.arc(0,0,108,.3,1.46);ctx.stroke()
    ctx.rotate(Math.PI*.5)
  }
  const map=new T.CanvasTexture(tile)
  const items=[],matrix=new T.Object3D(),color=new T.Color()
  function layer(geo,options,limit){
    const material=new T.MeshBasicMaterial({toneMapped:false,transparent:true,depthWrite:false,...options})
    const inst=new T.InstancedMesh(geo,material,limit)
    inst.count=0;inst.frustumCulled=false;inst.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(inst);items.push(inst)
    return (tint,x,y,z,width,height,angle=0)=>{
      matrix.position.set(x,y,z);matrix.rotation.set(0,angle,0)
      matrix.scale.set(width,1,height);matrix.updateMatrix()
      inst.setColorAt(inst.count,color.setHex(tint))
      inst.setMatrixAt(inst.count++,matrix.matrix)
    }
  }
  const seal=layer(new T.PlaneGeometry(1,1).rotateX(-Math.PI*.5),{map},24)
  const tread=layer(new T.PlaneGeometry(1,1).rotateX(-Math.PI*.5),{opacity:.63},48)
  const flash=layer(new T.OctahedronGeometry(.5).scale(1,.31,1),{},72)
  const matte=[0xff5414,0x0872ff]
  function update(people,elapsed,freeze){
    const now=settings.motion===false?0:elapsed
    for(const inst of items)inst.count=0
    for(const [m,e] of people){
      const stopped=m.slow>0||freeze
      const root=e.loot?e.loot.root:e.actor.root
      const {x,z}=root.position
      const phase=now*4+m.slot
      if(stopped||m.carry){
        const tint=stopped?0x00bcd9:matte[m.target],size=2.28+.12*Math.sin(phase)
        seal(tint,x,.088,z,size,size,phase*.46)
        if(m.carry&&!freeze&&settings.motion!==false){
          const d=Math.sin(e.angle),c=Math.cos(e.angle)
          for(const s of [-.38,.38])tread(tint,x-d*.75+s*c,.074,z-c*.75-s*d,.054,1.44,e.angle)
        }
      }
      if(settings.motion===false)continue
      if(stopped){
        const p=e.actor.root.position
        for(let i=0;i<3;i++){
          const a=phase+i*2*Math.PI/3
          flash(i===0?0xffffec:0x26ddff,p.x+.54*Math.cos(a),2.56+.1*Math.sin(a),p.z+.54*Math.sin(a),.16,.16,a)
        }
      }else if(m.carry){
        flash(0xffef6a,x+.46*Math.cos(phase),m.target?1.27:1.75,z+.38*Math.sin(phase),.14,.14)
      }
    }
    for(const inst of items)if(inst.count){
      inst.instanceMatrix.needsUpdate=true
      inst.instanceColor.needsUpdate=true
    }
  }
  function dispose(){
    map.dispose()
    for(const inst of items){
      inst.removeFromParent()
      inst.geometry.dispose();inst.material.dispose();inst.dispose()
    }
  }
  return {update,dispose}
}
