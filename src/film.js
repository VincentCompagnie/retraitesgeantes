import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

// Linear high dynamic range pass. A low-resolution copy of the highlights is
// used for optical glow. Composite everything, including contact darkening,
// before converting to the screen colour space.
const vertexShader=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`
const highlights=`
uniform sampler2D frame;
uniform vec2 pixel;
varying vec2 vUv;
void main(){
  vec3 c=vec3(0.);
  for(int i=0;i<4;i++){
    vec2 d=(vec2(i/2,i%2)-.5)*2.;
    vec3 col=texture2D(frame,vUv+pixel*d).rgb;
    float l=max(max(col.r,col.g),col.b);
    c+=col*smoothstep(.72,2.,l);
  }
  gl_FragColor=vec4(c*.25,1.);
}`
const compose=`
varying vec2 vUv;
uniform sampler2D frame, bright, depthBuffer;
uniform float time, turbo, aspect;
uniform vec2 pixel;
uniform vec3 sun;
uniform mat4 invProjection;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 positionAt(vec2 uv){
  vec4 proj=invProjection*vec4(uv*2.-1.,texture2D(depthBuffer,uv).r*2.-1.,1.);
  return proj.xyz/proj.w;
}
float contact(){
  vec3 origin=positionAt(vUv);
  vec3 n=normalize(cross(dFdx(origin),dFdy(origin)));
  if(-origin.z>65.)return 1.;
  float occ=0.;
  float rnd=hash(floor(gl_FragCoord.xy))*.65;
  float rad=min(.086,.38/max(1.,-origin.z));
  #if MAP_VIEW==1
    rad=.027;
  #endif
  for(int i=0;i<9;i++){
    float a=rnd+float(i)*2.39996;
    vec2 direction=vec2(cos(a)/aspect,sin(a))*(float(i)+1.)*.095;
    vec3 delta=positionAt(vUv+rad*direction)-origin;
    float dist=length(delta);
    occ+=max(dot(n,delta)-.006,0.)/(dist+.001)*(1.-smoothstep(.0,.8,dist));
  }
  return 1.-min(.47,occ*.207);
}
vec3 haze(vec2 uv){
  vec2 stepSize=pixel*7.;
  vec3 sum=texture2D(bright,uv).rgb*.18;
  for(int i=0;i<8;i++){
    float theta=6.283185*float(i)*.125;
    vec2 d=vec2(cos(theta),sin(theta));
    sum+=texture2D(bright,uv+d*stepSize).rgb*.066;
    sum+=texture2D(bright,uv+d*stepSize*2.83).rgb*.038;
  }
  return sum;
}
void main(){
  vec2 uv=vUv,dir=uv-.5;
  float radius=dot(dir,dir);
  vec3 light=haze(uv);
  vec3 col=texture2D(frame,uv).rgb;
  float ao=contact();
  #if MAP_VIEW==0
    if(turbo>.02){
      vec3 blur=vec3(0.);
      for(int i=1;i<=5;i++)blur+=texture2D(frame,uv-dir*float(i)*.017*turbo).rgb;
      col=mix(col,blur*.2,turbo*smoothstep(.04,.44,radius)*.66);
    }
    #if BIOME==0
      if(sun.z>0.){
        vec2 delta=(uv-sun.xy)*vec2(aspect,1.);
        float exposed=0.;
        for(int i=0;i<5;i++){
          float a=float(i)*1.256;
          exposed+=step(.998,texture2D(depthBuffer,sun.xy+vec2(cos(a),sin(a))*.013).r)*.2;
        }
        float glint=exp(-abs(delta.y)*280.)*exp(-abs(delta.x)*6.);
        float ghosts=.022*exp(-220.*pow(length(dir+.75*(sun.xy-.5))-.115,2.));
        col+=exposed*(vec3(1.,.51,.19)*(.165*exp(-dot(delta,delta)*6.)+.55*glint)+vec3(.5,1.,.9)*ghosts);
      }
    #endif
  #endif
  col=col*ao+light*.23;
  #if BIOME==0
    col=col*vec3(1.045,1.008,.958)+vec3(.002,.003,.008);
  #elif BIOME==1
    col=col*vec3(.973,1.04,1.085)+vec3(.001,.006,.008);
  #else
    col=col*vec3(1.12,1.045,1.1)+vec3(.004,.002,.013);
  #endif
  // Smooth shoulder retains detail in the bright, sun-facing parts.
  col=max(vec3(.0),col);
  col=col/(.91+col*.15);
  col=mix(col,1.-.32*exp((.68-col)/.32),step(.68,col));
  float lum=dot(col,vec3(.2126,.7152,.0722));
  col=mix(vec3(lum),col,1.074);
  col*=1.-smoothstep(.06,.57,radius)*.174;
  gl_FragColor=vec4(max(col,vec3(.0)),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(hash(gl_FragCoord.xy+fract(time)*100.)-.5)*.009;
}`

export function film(renderer,level,defense,sunDir){
  const half=renderer.extensions.has('EXT_color_buffer_float')&&renderer.extensions.has('OES_texture_float_linear')
  const type=half?T.HalfFloatType:T.UnsignedByteType
  const depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
  const target=new T.WebGLRenderTarget(1,1,{type,depthTexture,samples:Math.min(4,renderer.capabilities.maxSamples)})
  const bloom=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  const d=new T.Vector3(...sunDir).normalize(),projected=new T.Vector3()
  const uniforms={
    frame:{value:target.texture},depthBuffer:{value:depthTexture},bright:{value:bloom.texture},
    invProjection:{value:new T.Matrix4()},sun:{value:projected},time:{value:0},
    turbo:{value:0},pixel:{value:new T.Vector2()},aspect:{value:1}
  }
  const screen=fragmentShader=>new FullScreenQuad(new T.ShaderMaterial({
    defines:{BIOME:level,MAP_VIEW:defense?1:0},uniforms,vertexShader,fragmentShader,depthTest:false,depthWrite:false
  }))
  const extract=screen(highlights),finish=screen(compose)
  return {
    render(scene,camera,time,boost){
      const w=renderer.domElement.width,h=renderer.domElement.height
      if(target.width!==w||target.height!==h){
        target.setSize(w,h)
        bloom.setSize(Math.ceil(w/4),Math.ceil(h/4))
        uniforms.pixel.value.set(1/w,1/h);uniforms.aspect.value=w/h
      }
      renderer.setRenderTarget(target)
      renderer.render(scene,camera)
      uniforms.invProjection.value.copy(camera.projectionMatrixInverse)
      uniforms.turbo.value=boost;uniforms.time.value=time
      projected.copy(d).multiplyScalar(110).add(camera.position).project(camera)
      projected.x=projected.x*.5+.5;projected.y=projected.y*.5+.5
      projected.z=projected.z<=1&&projected.x>0&&projected.x<1&&projected.y>0&&projected.y<1?1:0
      renderer.setRenderTarget(bloom)
      extract.render(renderer)
      renderer.setRenderTarget(null)
      finish.render(renderer)
    },
    dispose(){
      for(const q of [extract,finish]){q.material.dispose();q.dispose()}
      target.dispose();bloom.dispose()
    }
  }
}
