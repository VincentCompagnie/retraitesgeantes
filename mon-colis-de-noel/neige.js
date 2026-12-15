import * as T from 'three'

// The dome is at infinity. Its coordinates stay in world space so the moon
// stays behind the mountains when the camera turns or climbs above the town.
const domeVertex=`
  varying vec3 vDir;
  void main(){
    vDir=position;
    vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=p.xyww;
  }`
const domeFragment=`
  varying vec3 vDir;
  uniform float t;
  float hash(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
      mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
  }
  float stars(vec2 p){
    vec2 id=floor(p),q=fract(p)-.5;
    float seed=hash(id);
    q+=(vec2(hash(id+26.),hash(id-14.))-.5)*.57;
    float size=.018+seed*seed*.052;
    float core=1.-smoothstep(size*.22,size,length(q));
    float spikes=exp(-abs(q.x*q.y)*550.)*exp(-20.*length(q));
    float twinkle=.74+.26*sin(t*1.78+seed*94.);
    return step(.67,seed)*(core+step(.948,seed)*spikes*.82)*twinkle;
  }
  void main(){
    vec3 d=normalize(vDir);
    vec2 st=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)));
    float altitude=max(0.,d.y);
    vec3 color=mix(vec3(.113,.195,.382),vec3(.012,.036,.142),smoothstep(.005,.193,altitude));
    color=mix(color,vec3(.002,.005,.028),smoothstep(.12,.67,altitude));
    float haze=noise(st*vec2(6.,31.)+t*.010)*.67+noise(st*vec2(13.,52.)-t*.007)*.33;
    color+=vec3(.095,.086,.16)*smoothstep(.35,.91,haze)*exp(-9.*abs(altitude-.12));
    color+=vec3(.14,.08,.096)*exp(-pow(abs(altitude-.08)*14.,2.));
    float sparkle=stars(st*57.)+stars(st*112.+19.)*.46;
    color+=vec3(.90,1.,1.25)*sparkle*smoothstep(.04,.17,altitude);
    // Warm full moon with a soft corona and a very light mottled surface.
    vec2 uv=(st-vec2(.082,.186))/.028;
    float r=length(uv);
    color+=vec3(.77,.66,.46)*(.37*exp(-.108*r*r)+.41*exp(-1.6*max(0.,r-1.)));
    float dust=.6*noise(uv*4.8)+.4*noise(uv*11.);
    vec3 disc=vec3(2.42,2.13,1.39)*(.87+smoothstep(.02,.85,dust)*.29);
    color=mix(color,disc,1.-smoothstep(.955,1.01,r));
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
const vertex=`
  uniform float t,drift,boost,viewHeight;
  attribute float seed;
  varying float alpha,blur;
  void main(){
    float extent=seed<.24?13.:39.;
    // Recycle each flake in a box around the lens, in world coordinates.
    // The positions follow the terrain and never stick to a moving camera.
    vec3 p=position*extent;
    p.x+=.68*sin(t*.71+seed*61.)+.33*t;
    p.y-=drift*(.74+1.12*fract(17.91*seed));
    p.z+=.51*sin(t+seed*107.)+.3*t;
    vec3 rel=mod(p-cameraPosition+extent,extent*2.)-extent;
    vec3 a=abs(rel)/extent;
    float edge=max(max(a.x,a.y),a.z);
    vec3 mv=mat3(viewMatrix)*rel;
    float depth=max(.01,-mv.z);
    gl_Position=projectionMatrix*vec4(mv,1.);
    blur=1.-smoothstep(1.3,4.,depth);
    float rad=.026+.070*fract(seed*129.12);
    float diam=viewHeight*projectionMatrix[1][1]*.5*rad/depth;
    gl_PointSize=clamp(diam*(1.+.21*boost)+blur*12.,1.5,26.);
    alpha=(1.-smoothstep(.74,.999,edge))*smoothstep(.43,1.8,depth)
      *smoothstep(.03,1.35,cameraPosition.y+rel.y)
      *(.48+.48*fract(seed*15.3))*(1.-blur*.77);
  }`
const fragment=`
  varying float alpha,blur;
  void main(){
    vec2 st=(gl_PointCoord-.5)*2.;
    float d=length(st);
    float soft=1.-smoothstep(.16+.48*blur,.99,d);
    gl_FragColor=vec4(1.1,1.29,1.52,alpha*soft);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
export function createNeige(scene){
  const uniforms={t:{value:0},drift:{value:0},boost:{value:0},viewHeight:{value:720}}
  const sky=new T.Mesh(new T.SphereGeometry(1,32,18),new T.ShaderMaterial({
    uniforms,vertexShader:domeVertex,fragmentShader:domeFragment,
    side:T.BackSide,depthWrite:false,depthTest:false
  }))
  sky.frustumCulled=false;sky.renderOrder=-9999
  const n=3968,coords=new Float32Array(3*n),seeds=new Float32Array(n)
  let state=532
  const next=()=> (state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296
  for(let i=0;i<n;i++){
    seeds[i]=next()
    for(let k=0;k<3;k++)coords[i*3+k]=2*next()-1
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(coords,3))
  geo.setAttribute('seed',new T.BufferAttribute(seeds,1))
  const flakes=new T.Points(geo,new T.ShaderMaterial({
    uniforms,vertexShader:vertex,fragmentShader:fragment,
    transparent:true,depthWrite:false
  }))
  flakes.frustumCulled=false
  flakes.renderOrder=5
  flakes.onBeforeRender=renderer=>{
    uniforms.viewHeight.value=renderer.getRenderTarget()?.height||renderer.domElement.height
  }
  scene.add(sky,flakes)
  let previous=0
  function update(camera,time,boost=0){
    const t=Math.max(0,time),v=T.MathUtils.clamp(boost,0,1)
    uniforms.drift.value=t<previous?t:uniforms.drift.value+(t-previous)*(1+.61*v)
    previous=t
    uniforms.t.value=t
    uniforms.boost.value=v
    sky.position.copy(camera.position)
    flakes.position.copy(camera.position)
  }
  return {update,dispose(){
    for(const node of [flakes,sky]){
      node.removeFromParent()
      node.geometry.dispose();node.material.dispose()
    }
  }}
}
