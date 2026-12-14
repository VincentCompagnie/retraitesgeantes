import * as T from 'three'

// Effects use world coordinates. The same pool covers one tower or the whole
// plaza; no render targets, timers or allocations per particle during playback.
export function createDefenseFX(scene, settings = {}) {
  const effects = []
  const batches = []
  const unit = new T.Object3D()
  const color = new T.Color(), up = new T.Vector3(0, 1, 0)
  const point = new T.Vector3(), last = new T.Vector3(), tangent = new T.Vector3()
  function batch(geometry,limit,opacity=1,glow=false) {
    const mat = new T.MeshBasicMaterial({
      depthWrite:opacity===1, transparent:opacity!==1, opacity,
      blending:glow?T.AdditiveBlending:T.NormalBlending, toneMapped:false
    })
    const mesh = new T.InstancedMesh(geometry,mat,limit)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled=false
    mesh.count=0
    scene.add(mesh); batches.push(mesh)
    return (at,tint,x,y=x,z=x,axis=null,spin=0)=>{
      if(mesh.count>=limit||x<=0)return
      unit.position.copy(at)
      unit.scale.set(x,y,z)
      if(axis)unit.quaternion.setFromUnitVectors(up,axis)
      else unit.rotation.set(spin,spin*.54,spin*.27)
      unit.updateMatrix()
      mesh.setColorAt(mesh.count,color.set(tint))
      mesh.setMatrixAt(mesh.count++,unit.matrix)
    }
  }
  const beads=batch(new T.IcosahedronGeometry(1,1),60)
  const sparks=batch(new T.BoxGeometry(.8,1.7,.45),350)
  const beams=batch(new T.CylinderGeometry(1,1,1,6),320,.85)
  const halos=batch(new T.CylinderGeometry(1,1,1,5),320,.35,true)
  const rings=batch(new T.TorusGeometry(1,.055,4,36).rotateX(-Math.PI*.5),96,.81)
  const lights=batch(new T.IcosahedronGeometry(1,0),96,.42,true)
  const range=new T.Group()
  range.visible=false
  scene.add(range)
  for(const [inner,outer,alpha] of [[0,1,.18],[.985,1,.92],[.948,.953,.6]]){
    const geometry=new T.RingGeometry(inner,outer,88).rotateX(-Math.PI*.5)
    const ring=new T.Mesh(geometry,new T.MeshBasicMaterial({
      transparent:true,depthWrite:false,opacity:alpha,toneMapped:false,
    }))
    range.add(ring)
  }
  function preview(x,z,radius,tint) {
    range.position.set(x,.10,z)
    range.scale.setScalar(radius)
    range.visible=!!radius
    for(const o of range.children)o.material.color.set(tint)
  }
  function animate(seconds,draw){effects.push({seconds,draw,time:0})}
  function burst(pos,tint,amount=10) {
    if(settings.motion===false)return
    const base=pos.clone()
    const phase=Math.random()*6
    animate(.66,(u)=>{
      const s=.11*(1-u*u)
      for(let i=0;i<amount;i++){
        const a=i*2.399+phase, r=u*(1+.33*(i%4))
        point.set(base.x+r*Math.sin(a),base.y+u*(4.4+i%3-5.3*u),base.z+r*Math.cos(a))
        sparks(point,i%4?tint:0xfff6bd,s,s,s,null,a+11*u)
      }
    })
  }
  function ripple(pos,tint,radius=1.5,delay=0){
    if(settings.motion===false)return
    const base=pos.clone()
    base.y=.16
    animate(.5+delay,(u,time)=>{
      if(time<delay)return
      const k=(time-delay)*2
      const r=radius*(.12+.88*Math.sin(Math.min(k,1)*1.57))
      const weight=.024*radius*(1-k)
      // Ring thickness is proportional to the radius. Use an arc of
      // luminous flecks for the much larger bell shock wave.
      if(radius<6)rings(base,tint,r,r,r)
      else for(let j=0;j<68;j++){
        const a=j*Math.PI/34
        point.set(base.x+Math.cos(a)*r,.22,base.z+Math.sin(a)*r)
        lights(point,tint,weight*.58)
      }
    })
  }
  function shot(t,m,bonus){
    if(settings.motion===false)return
    const from=t.root.position.clone()
    from.y=t.height??(t.id==='radio'?3.1:2.85)*t.root.scale.y
    const end=m.actor.root.position.clone()
    end.y=1.15
    const tint=bonus?0xffdb43:t.color
    const speaker=t.id==='radio', lotto=t.id==='bingo'
    const arc=speaker?0:lotto?1.95:1.55
    const along=(v,u)=>{
      v.lerpVectors(from,end,u)
      v.y+=arc*u*(1-u)*4
    }
    const duration=speaker?.29:.34
    animate(duration,(u)=>{
      const progress=speaker?1:Math.min(u*1.35,1)
      const tail=speaker?0:Math.max(0,1.5*u-.5)
      const pieces=speaker?1:7
      along(last,tail)
      for(let i=1;i<=pieces;i++){
        along(point,tail+(progress-tail)*i/pieces)
        const length=tangent.subVectors(point,last).length()
        tangent.normalize()
        last.lerp(point,.5)
        const w=speaker?.065*(1-u):.052*i/pieces
        beams(last,tint,w,length+.02,w,tangent)
        halos(last,tint,w*3.1,length+.02,w*3.1,tangent)
        last.copy(point)
      }
      if(speaker){
        for(let i=0;i<3;i++){
          const p=Math.min(1,Math.max(0,u*1.5-.24*i))
          if(p>0&&p<1){
            along(point,p)
            rings(point,tint,.18+p*.45,.45,.18+p*.45,tangent)
          }
        }
      }else if(u<.79){
        beads(point,lotto?0xffffff:0xffcc66,.17)
        lights(point,tint,.33)
      }
      lights(end,tint,.38*(1-u))
      lights(from,tint,.26*(1-u))
    })
    if(t.id==='coffee'||bonus)ripple(end,tint,.93)
  }
  function update(dt){
    for(const b of batches)b.count=0
    for(let i=effects.length-1;i>=0;i--){
      const e=effects[i]
      e.time+=dt
      if(e.time>=e.seconds)effects.splice(i,1)
      else e.draw(e.time/e.seconds,e.time)
    }
    for(const b of batches)if(b.count){
      b.instanceMatrix.needsUpdate=true
      b.instanceColor.needsUpdate=true
    }
  }
  return {update,shot,burst,ripple,preview,hide:()=>{range.visible=false},dispose(){
    for(const b of [...batches,...range.children]){
      b.geometry.dispose();b.material.dispose();b.dispose?.()
    }
    effects.length=0
  }}
}
