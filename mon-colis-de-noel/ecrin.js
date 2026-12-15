import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

// Lighting is composed in linear space. ACES is applied just once, on output,
// so the stage lights can spill across the frame before they are clipped.
const vertexShader=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`

// The half-size pass packs ambient occlusion into the unused alpha channel
// of the highlight image. Both effects share the same two filter passes.
const gather=`
varying vec2 vUv;
uniform sampler2D frame,depthBuffer;
uniform mat4 invProjection;
uniform vec2 pixel;
vec3 positionAt(vec2 uv) {
  vec4 p=invProjection*vec4(uv*2.-1.,texture2D(depthBuffer,uv).r*2.-1.,1.);
  return p.xyz/p.w;
}
float contact(){
  vec3 p=positionAt(vUv);
  vec3 n=cross(dFdx(p),dFdy(p));
  n*=inversesqrt(max(1.e-16,dot(n,n)));
  if(p.z < -85.)return 0.;
  // The footprint follows the scale of the scene, from a close-up of
  // Monique's glasses to a camera hovering over a whole town.
  float radius=clamp(-p.z*.06,.035,1.3);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 stepSize=pixel*clamp(.65*radius/max(.02,-p.z)/pixel.y,4.,42.);
  float occ=0.;
  for(int i=0;i<8;i++){
    float a=2.39996*float(i)+1.4*jitter;
    vec2 d=(float(i)+1.)*.125*vec2(cos(a),sin(a));
    vec3 v=positionAt(vUv+d*stepSize)-p;
    float len=length(v);
    float falloff=1.-smoothstep(.08*radius,1.6*radius,len);
    occ+=falloff*max(dot(v,n)-radius*.019,0.)/(len+.0001);
  }
  return min(.38,occ*.121);
}
void main(){
  vec3 light=vec3(0.);
  for(int i=0;i<4;i++){
    vec2 offset=vec2(i/2,i%2)-.5;
    vec3 rgb=texture2D(frame,vUv+offset*pixel).rgb;
    float peak=max(rgb.r,max(rgb.g,rgb.b));
    light+=min(rgb,vec3(6.))*smoothstep(.92,2.4,peak);
  }
  gl_FragColor=vec4(light*.25,contact());
}`
const filterLight=`
varying vec2 vUv;
uniform sampler2D source;
uniform vec2 axis;
void main(){
  vec4 centre=texture2D(source,vUv);
  vec4 narrow=texture2D(source,vUv+axis*1.384615)+texture2D(source,vUv-axis*1.384615);
  vec3 wide=texture2D(source,vUv+axis*3.230769).rgb+texture2D(source,vUv-axis*3.230769).rgb;
  gl_FragColor=vec4(centre.rgb*.227027+narrow.rgb*.316216+wide*.07027,
                    centre.a*.72+narrow.a*.14);
}`
const composite=`
#include <common>
#include <dithering_pars_fragment>
varying vec2 vUv;
uniform sampler2D frame,glow;
uniform float time,boost;

float hash(float n){return fract(sin(n*43.157)*12671.254);}
void main(){
  vec2 dir=vUv-.5;
  float r=dot(dir,dir);
  vec4 light=texture2D(glow,vUv);
  vec3 rgb=texture2D(frame,vUv).rgb;
  if(boost>.01 && r>.084){
    // Brief light trails leave the centre sharp for steering.
    float falloff=smoothstep(.084,.42,r)*boost;
    vec3 tail=vec3(0.);
    for(int i=1;i<=4;i++)tail+=texture2D(frame,vUv-dir*float(i)*.019*boost).rgb;
    rgb=mix(rgb,tail*.25,.45*falloff);
    float a=atan(dir.y,dir.x)*82.;
    float seed=hash(floor(a));
    float path=fract(sqrt(r)*1.6-time*(1.9+seed)+seed*4.);
    float streak=(1.-smoothstep(.012,.22,abs(fract(a)-.5)))*smoothstep(.59,.98,seed);
    rgb+=vec3(.69,.85,1.)*falloff*streak*.32*pow(sin(path*3.14159),6.);
  }
  rgb=rgb*(1.-light.a)+light.rgb*.132;
  gl_FragColor=vec4(max(rgb,vec3(0.)),1.);
  #include <tonemapping_fragment>
  float lum=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
  gl_FragColor.rgb=max(vec3(0.),mix(vec3(lum),gl_FragColor.rgb,1.052));
  gl_FragColor.rgb*=1.-.18*smoothstep(.072,.55,r);
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`

function finish(renderer){
  const depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
  const type=T.HalfFloatType
  // Some devices allow 4x MSAA for the canvas but fewer samples for RGBA16F.
  const gl=renderer.getContext()
  const supported=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)
  const samples=Array.from(supported||[]).find(n=>n<=4)??0
  const sceneRT=new T.WebGLRenderTarget(1,1,{depthTexture,type,samples})
  const shine=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  const blur=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  const p=new T.Vector2()
  const u={
    frame:{value:sceneRT.texture},depthBuffer:{value:depthTexture},
    glow:{value:shine.texture},source:{value:null},
    axis:{value:new T.Vector2()},pixel:{value:p},invProjection:{value:new T.Matrix4()},
    time:{value:0},boost:{value:0}
  }
  const screen=(fragmentShader,output=false)=>new FullScreenQuad(new T.ShaderMaterial({
    uniforms:u,vertexShader,fragmentShader,depthTest:false,depthWrite:false,
    toneMapped:output,dithering:output,blending:T.NoBlending
  }))
  const extract=screen(gather),filter=screen(filterLight),final=screen(composite,true)
  return {
    render(scene,camera,time,boost){
      const {width:w,height:h}=renderer.domElement
      if(sceneRT.width!==w||sceneRT.height!==h){
        sceneRT.setSize(w,h)
        shine.setSize(Math.ceil(w/2),Math.ceil(h/2))
        blur.setSize(shine.width,shine.height)
        p.set(1/w,1/h)
      }
      u.time.value=time
      u.boost.value=boost
      u.invProjection.value.copy(camera.projectionMatrixInverse)
      renderer.setRenderTarget(sceneRT)
      renderer.render(scene,camera)
      renderer.setRenderTarget(shine)
      extract.render(renderer)
      const radius=T.MathUtils.clamp(h/310,2.4,5.2)
      u.axis.value.set(radius*p.x,0)
      u.source.value=shine.texture
      renderer.setRenderTarget(blur)
      filter.render(renderer)
      u.axis.value.set(0,radius*p.y)
      u.source.value=blur.texture
      renderer.setRenderTarget(shine)
      filter.render(renderer)
      renderer.setRenderTarget(null)
      final.render(renderer)
    },
    dispose(){
      for(const q of [extract,filter,final]){q.material.dispose();q.dispose()}
      sceneRT.dispose();shine.dispose();blur.dispose()
    }
  }
}

export function createEcrin(canvas){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.18
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.shadowMap.type=T.PCFShadowMap
  const gl=renderer.getContext()
  const gpuInfo=gl.getExtension('WEBGL_debug_renderer_info')
  const gpu=gl.getParameter(gpuInfo?.UNMASKED_RENDERER_WEBGL??gl.RENDERER)
  const software=/swiftshader|llvmpipe|softpipe|software rasterizer/i.test(gpu)
  const hdr=renderer.extensions.has('EXT_color_buffer_float')
  const small=Math.min(innerWidth,innerHeight)<660||matchMedia('(pointer:coarse)').matches
  const initial=software?3:small?2:hdr?0:1
  const pixels=[small?1590000:2304000,1580000,1060000,690000,466000]
  let mode='auto',tier=initial,post=null,last=0,frames=0,elapsed=0,warm=0
  function resize(){
    const width=Math.max(1,innerWidth),height=Math.max(1,innerHeight)
    const cap=pixels[tier]
    const ratio=Math.min(2,window.devicePixelRatio||1,Math.sqrt(cap/(width*height)))
    renderer.setDrawingBufferSize(width,height,ratio)
    renderer.shadowMap.enabled=tier<4&&(!software||mode==='cinema')
    if(tier===0&&hdr)post??=finish(renderer)
    else if(post){post.dispose();post=null}
    last=elapsed=frames=warm=0
  }
  function quality(value){
    mode=value==='eco'||value==='cinema'?value:'auto'
    tier=mode==='cinema'?0:mode==='eco'?(software?3:2):initial
    resize()
  }
  function budget(){
    const now=performance.now(),delta=now-last
    last=now
    // Ignore tab suspension, shader warm-up and slow first-frame asset loads.
    if(document.hidden||delta>750||delta<1||++warm<10)return
    frames++;elapsed+=delta
    if(elapsed<1200||frames<10)return
    const fps=1000*frames/elapsed
    frames=elapsed=0
    if(fps<29&&tier<4){
      tier++
      resize()
    }
  }
  resize()
  return {renderer,resize,quality,
    render(scene,camera,time=0,boost=0){
      if(mode==='auto')budget()
      if(post)post.render(scene,camera,time,T.MathUtils.clamp(boost,0,1))
      else renderer.render(scene,camera)
    },
    dispose(){
      post?.dispose()
      renderer.dispose()
    }
  }
}
