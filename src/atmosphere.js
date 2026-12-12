import * as T from 'three'

export const skies = [
  {sun:0xffe1af,key:2.8,dir:[-21,26,15],high:0xfff8f1,low:0xb9b3b0,env:1.65,rim:0xffc076,fog:[0xffdeb5,25,102], top:0x1d92c3,cloud:0xfff2d4,disc:[-.083,.206,-1]},
  {sun:0xd8e6ff,key:1.28,dir:[-16,25,-27],high:0xe9f1ff,low:0x9ca1b9,env:1.91,rim:0x94d8ff,fog:[0xa4bbc8,14,82],top:0x445576,cloud:0x9eb5c2,disc:[.32,.19,-1]},
  {sun:0xffd09f,key:1.86,dir:[-27,10,-22],high:0xc3d6ff,low:0x8f97c6,env:1.36,rim:0xf9b284,fog:[0xb2b4d2,23,100],top:0x283675,cloud:0xe39897,disc:[.18,.322,-1]}
]

// A small linear environment map for paint, chrome and glass. The lower
// hemisphere is mostly shadow interrupted by reflected shop windows.
const environments=[]
export function getEnvironment(level){
  if(environments[level])return environments[level]
  const p=skies[level],w=256,h=128,data=new Uint16Array(w*h*4)
  const c=new T.Color(),up=new T.Color(p.top),horizon=new T.Color(p.fog[0]),dark=new T.Color(0x261b18),light=new T.Color(p.sun)
  const dir=new T.Vector3(...p.dir).normalize(),ray=new T.Vector3()
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=(x/w-.5)*Math.PI*2,v=(y/h-.5)*Math.PI
    ray.set(Math.cos(v)*Math.cos(u),Math.sin(v),Math.cos(v)*Math.sin(u))
    const b=Math.max(0,dir.dot(ray)),s=Math.abs(Math.sin(u))**2
    const building=ray.y<.28*(.8+.2*Math.sin(u*19))*(1-s)
    if(!building)c.copy(horizon).lerp(up,Math.max(0,ray.y)).multiplyScalar(1.42)
    else if(ray.y<-.12)c.copy(dark).lerp(horizon,.12)
    else if(Math.cos(u*50)>.12&&ray.y>0&&ray.y<.12)c.setRGB(1.65,1.3,1)
    else c.copy(dark).multiplyScalar(1.45)
    const gain=(b**420*20+b**15*1.1)*(level===1?.18:1)
    c.r+=light.r*gain;c.g+=light.g*gain;c.b+=light.b*gain
    const i=4*(x+y*w)
    data[i]=T.DataUtils.toHalfFloat(c.r);data[i+1]=T.DataUtils.toHalfFloat(c.g)
    data[i+2]=T.DataUtils.toHalfFloat(c.b);data[i+3]=T.DataUtils.toHalfFloat(1)
  }
  const tex=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType)
  tex.mapping=T.EquirectangularReflectionMapping
  tex.minFilter=tex.magFilter=T.LinearFilter
  tex.needsUpdate=true
  environments[level]=tex
  return tex
}

function skyDome(level){
  const sun=new T.Vector3(...skies[level].disc).normalize()
  const mat=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,defines:{BIOME:level},
    uniforms:{uSun:{value:sun},uTop:{value:new T.Color(skies[level].top)},uHaze:{value:new T.Color(skies[level].fog[0])},uCloud:{value:new T.Color(skies[level].cloud)},uTime:{value:0}},
    vertexShader:`varying vec3 v;
    void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 v;
    uniform vec3 uSun,uTop,uHaze,uCloud;
    uniform float uTime;
    float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float clouds(vec2 p){
      mat2 m=mat2(1.74,1.18,-1.18,1.74);
      float n=.5*noise(p);
      p=m*p;n+=.256*noise(p);
      p=m*p;n+=.14*noise(p);
      p=m*p;n+=.068*noise(p);
      p=m*p;n+=.036*noise(p);
      return n;
    }
    void main(){
      vec3 ray=normalize(v);
      float y=max(.001,ray.y);
      vec3 col=mix(uHaze,uTop,1.-exp(-y*8.6));
      vec2 p=ray.xz/(y+.04)*1.6+vec2(.014*uTime,.001*uTime);
      float c=clouds(p*1.25);
      float sun=max(0.,dot(ray,uSun));
      float radial=1.-sun;
      #if BIOME==1
        col=mix(col,uCloud*(1.28-c*1.4),smoothstep(.20,.64,c));
        col+=vec3(.21,.26,.31)*pow(sun,15.);
      #elif BIOME==2
        col=mix(col,vec3(1.,.452,.312),.6*exp(-16.*y));
        col=mix(col,mix(uCloud,vec3(.23,.18,.4),smoothstep(.43,.58,c)),smoothstep(.42,.61,c)*.75);
        vec2 st=ray.xz/max(y,.1)*67.;
        col+=vec3(2.)*step(.986,hash(floor(st)))*(1.-smoothstep(.03,.16,length(fract(st)-.5)))*smoothstep(.16,.43,y);
        col+=vec3(.65,.8,1.)*(.23*pow(sun,74.)+1.52*(1.-smoothstep(.00017,.0002,radial)));
      #else
        vec3 lining=mix(vec3(1.,.84,.62),vec3(.76,.67,.68),smoothstep(.44,.8,c));
        col=mix(col,lining,smoothstep(.525,.665,c)*smoothstep(.025,.16,y));
        col+=vec3(1.,.67,.33)*(.21*pow(sun,14.)+.57*pow(sun,140.)+1.6*pow(sun,1300.)+4.*(1.-smoothstep(.000158,.000185,radial)));
      #endif
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`
  })
  const mesh=new T.Mesh(new T.SphereGeometry(160,28,12),mat)
  mesh.renderOrder=-10
  return mesh
}

// All precipitation and drifting pollen are instanced. All calculations run on
// the vertex shader so that cost stays predictable during dense waves.
function weatherField(level,defense){
  const count=defense?[340,1200,820][level]:[640,2650,1600][level]
  const g=new T.InstancedBufferGeometry()
  const quad=new T.PlaneGeometry(1,1)
  g.setIndex(quad.index)
  g.setAttribute('position',quad.getAttribute('position'))
  g.setAttribute('uv',quad.getAttribute('uv'))
  g.instanceCount=count
  let seed=127
  const attrib=new Float32Array(count*4)
  for(let i=0;i<attrib.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;attrib[i]=seed/4294967296}
  g.setAttribute('seed',new T.InstancedBufferAttribute(attrib,4))
  const mat=new T.ShaderMaterial({
    defines:{BIOME:level,MAP_VIEW:defense?1:0},
    uniforms:{uTime:{value:0},uTravel:{value:0}},
    transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`attribute vec4 seed;
    uniform float uTime,uTravel;
    varying float alpha;
    varying vec2 vUv;
    void main(){
      float t=uTime;
      vec3 size=vec3(19.,11.,37.);
      #if MAP_VIEW==1
        size=vec3(54.,14.,40.);
      #endif
      vec3 p=(seed.xyz-.5)*size;
      float fall; vec2 scale;
      #if BIOME==1
        fall=14.+seed.w*6.;
        scale=vec2(.017,.32+seed.w*.52);
        p.x+=sin(seed.z*26.+t*.81)*.28;
      #elif BIOME==2
        fall=.73+seed.w*1.23;
        scale=vec2(.028+seed.w*.06);
        p.x+=sin(seed.z*26.+t*.91)*.85;
        p.z+=cos(t*1.1+seed.x*45.)*.65;
      #else
        fall=.13+seed.w*.19;
        scale=vec2(.025+.031*seed.w,.046+.033*seed.w);
        p.x+=sin(seed.z*47.+t*.68)*.83;
        p.z+=cos(t+seed.x*45.);
      #endif
      p.y=mod(p.y-t*fall,size.y);
      #if MAP_VIEW==0
        p.z=mod(p.z+uTravel+4.,size.z)-uTravel-size.z+7.;
      #endif
      vec4 view=modelViewMatrix*vec4(p,1.);
      vec2 offset=position.xy*scale;
      #if MAP_VIEW==1
        offset*=1.62;
        alpha=.65;
      #else
        alpha=smoothstep(.75,4.2,-view.z)*(1.-smoothstep(15.,32.,-view.z));
      #endif
      #if BIOME==1
        offset.x-=offset.y*.14;
        alpha*=.33;
      #elif BIOME==0
        float a=t+seed.z*90.;
        offset=mat2(cos(a),-sin(a),sin(a),cos(a))*offset;
        alpha*=.54*smoothstep(-.8,.7,cos(seed.w*90.+t));
      #else
        alpha*=.85;
      #endif
      view.xy+=offset;
      gl_Position=projectionMatrix*view;
      vUv=uv;
    }`,
    fragmentShader:`varying float alpha;varying vec2 vUv;
    void main(){
      float a=alpha*(1.-smoothstep(.09,.5,length(vUv-.5)));
      #if BIOME==0
        gl_FragColor=vec4(1.65,1.15,.42,a);
      #else
        gl_FragColor=vec4(.8,.92,1.22,a);
      #endif
      #include <colorspace_fragment>
    }`
  })
  mat.forceSinglePass=true
  const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=4
  return mesh
}
export function atmosphere(scene,level,defense,settings){
  const dome=defense?null:skyDome(level)
  const drops=weatherField(level,defense)
  scene.add(drops)
  if(dome)scene.add(dome)
  let t=0
  return {
    move(d){if(dome)dome.position.z=-d;drops.material.uniforms.uTravel.value=d},
    update(dt,d,low){
      t+=dt
      this.move(d)
      drops.visible=settings.motion!==false
      drops.geometry.instanceCount=Math.floor(drops.geometry.attributes.seed.count*(low?.39:1))
      drops.material.uniforms.uTime.value=t
      if(dome)dome.material.uniforms.uTime.value=t
    },
    dispose(){for(const mesh of [dome,drops])if(mesh){mesh.material.dispose();mesh.geometry.dispose()}}
  }
}
