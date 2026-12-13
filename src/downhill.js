import * as T from 'three'
import {createStage,enemy,fxPool} from './render.js'
import {corniche} from './corniche.js'
import {downhillProps} from './downhill-props.js'
import {icon,refreshIcons} from './icons.js'
import './downhill.css'

const {sin,cos,atan,PI,max,min,abs,round}=Math
const {damp,clamp}=T.MathUtils
const lane=2.46
const distances=[420,510,600]
const types={X:'crate',B:'barrier',S:'star',R:'ramp'}
const routes=[
  ['XSX','SXX','RSX','BBB','XXS','XSR','XSX','BBS','SXX','RXX','BBB','XXS','XSX','SXX','XRX','SSS'],
  ['XSX','XXS','XSR','SXX','BBB','XSX','XBS','XRX','SXX','XSB','BBB','XXS','SXX','BBB','XRX','XXS','XBX','SXX','RXX','BBB','SSS'],
  ['XSX','SXX','XRX','XXS','BBB','SXX','XBX','XXR','XSX','SXX','BBB','XXS','XRX','XSX','XXS','SXX','BBB','XBS','XRX','BBB','SXX','XSX','XXS','BBB','XRX','SXX','SSS']
]
export function downhillCourse(level){
 const length=distances[level]
 const rows=routes[level].map((pattern,i)=>({pattern,z:33+i*(length-48)/(routes[level].length-1)}))
 return {length,rows,x:z=>3*sin(z/31)+.75*sin(z/14),y:z=>-.18*z+.90*sin(z/21),slope:z=>-.18+.9/21*cos(z/21)}
}
const symbol={B:'arrow-up',X:'x',S:'star',R:'zap'}
const runners=[
 ['foot',-1.23,0],['scooter',1.22,.42],['walker',-2.85,.9],['hunter',2.93,1.3],
 ['foot',0,2.4],['walker',1.67,3.8],['scooter',-1.61,3.9],['foot',3.29,4.4],
 ['car',-2.43,7.36],['car',1.06,7.65],['scooter',3.36,7.15],
 ['foot',.15,10.6],['walker',-3,11],['foot',1.81,10.9],['car',-.9,14.18]
]

export function createDownhill(api){
 const {level,hud,sound,settings={}}=api
 const stage=createStage(false,level,settings)
 const {scene,camera,hero}=stage
 const sky=scene.children.filter(m=>m.isMesh)
 const light=scene.children.find(m=>m.shadow)
 const path=downhillCourse(level)
 const decor=corniche(scene,path,level),props=downhillProps()
 const fx=fxPool(scene)
 const group=new T.Group()
 scene.add(group)
 const lead=hero.root
 lead.visible=true;hero.reset();lead.rotation.set(0,PI,0)
 group.add(lead)
 const crowd=runners.map(([type,x,trail],index)=>{
   const actor=enemy(type,index<4?0:index)
   actor.root.rotation.y=0
   group.add(actor.root)
   return {type,x,trail,actor}
 })
 const rows=path.rows
 for(const row of rows){
   row.items=Array.from(row.pattern,(code,j)=>{
     const mesh=props.make(types[code])
     mesh.position.set(path.x(row.z)+(j-1)*lane,path.y(row.z)+.025+(code==='S'?.91:0),row.z)
     mesh.rotation.x=-atan(path.slope(row.z))
     mesh.visible=false
     group.add(mesh)
     return mesh
   })
 }
 const actionKeys=[['ArrowLeft','arrow-left','Gauche'],['ArrowRight','arrow-right','Droite'],['Space','arrow-up','Sauter']]
 hud.innerHTML=`
 <div class="vignette"></div><div id="flash"></div><div class="rush" hidden></div>
 <div class="escapeLead slab">${icon('users')}<div><small>AVANCE</small><b></b><div class="meter"><div></div></div></div></div>
 <div class="escapeRoad slab">${icon('flag')}<b></b><div class="meter"><div></div></div>${icon('star')}<em>0</em></div>
 <div class="escapeNext"><small></small><div class="escapeCells"></div><div class="escapeTime"></div></div>
 <div class="escapeToast" hidden></div><div id="dialogue" hidden></div>
 <div class="keys"><kbd>←</kbd><kbd>→</kbd> Changer de file <kbd>Espace</kbd> Sauter</div>
 <div class="touch">${actionKeys.map(([code,s,title])=>'<button data-key="'+code+'" aria-label="'+title+'">'+icon(s)+'</button>').join('')}</div>`
 const $=s=>hud.querySelector(s)
 const panel=$('.escapeNext'),cells=$('.escapeCells'),caption=$('.escapeNext small'),timeBar=$('.escapeTime')
 const alert=$('.escapeToast'),gauge=$('.escapeLead'),leadBar=$('.escapeLead .meter div'),leadText=$('.escapeLead b')
 const progress=$('.escapeRoad .meter div'),left=$('.escapeRoad b'),total=$('.escapeRoad em')
 const flash=$('#flash'),boostFx=$('.rush')
 let d=0,t=0,x=0,current=0,dest=0,displayLane=0,lastPattern='',starsCaught=0,jumps=0,crashes=0
 let hop=0,vy=0,flyTime=0,boost=0,knock=0,hit=0,toast=0,finished=false
 let gap=6.9,seenGap=gap,steering=0,pace=6,word=.55,shout=0,padAxis=0,steer=0
 let pendingJump=0,away=0
 function say(text,warn=false){
   alert.hidden=false;alert.classList.toggle('warn',warn)
   alert.textContent=text;toast=.83
 }
 function handle(code){
   if(finished)return
   if(code==='ArrowLeft'||code==='KeyQ'||code==='KeyA')dest=max(-1,dest-1)
   if(code==='ArrowRight'||code==='KeyD')dest=min(1,dest+1)
   if(code==='Space'||code==='ArrowUp'||code==='KeyW'||code==='KeyZ')pendingJump=.16
 }
 for(const btn of hud.querySelectorAll('button')){
   btn.onpointerdown=e=>{
    e.preventDefault();btn.setPointerCapture(e.pointerId)
    btn.classList.add('held');handle(btn.dataset.key)
   }
   btn.onlostpointercapture=()=>btn.classList.remove('held')
 }
 function launch(auto){
   vy=auto?9:7.6
   hop=max(hop,auto?.37:0)
   if(auto){boost=1.07;gap=min(8,gap+1.6);say('Tremplin !');api.rumble?.(90,.32)}
   else jumps++
   sound.play(auto?'boost':'throw',x/4)
   pendingJump=0
 }
 function checkRow(row){
   const laneIndex=clamp(round(x/lane)+1,0,2)
   const which=row.pattern[laneIndex]
   const delta=abs(x-(laneIndex-1)*lane)
   if(which==='R'&&hop<.83&&delta<1.17){launch(true)}
   if(which==='S'&&delta<1.04&&hop<1.65){
     starsCaught++;gap=min(8,gap+.42)
     const star=row.items[laneIndex];star.visible=false
     fx.burst(star.position,0xffc72b,12,.081)
     sound.play('pickup',x/4);total.textContent=starsCaught
   }
   for(let j=0;j<3;j++){
     const code=row.pattern[j]
     if(!'XB'.includes(code))continue
     const dx=abs(x-(j-1)*lane)
     if(dx>(code==='B'?1.26:1.13))continue
     if(hop>(code==='B'?.76:1.03)){
       if(code==='B'&&dx<=1.19){gap=min(8,gap+.53);sound.play('near');say('Bien sauté !')}
       continue
     }
     if(knock>0)continue
     crashes++;gap=max(0,gap-2.25);hit=.62;knock=.58;boost=0
     say(gap<=2.4?'Ils vous rattrapent !':'Attention !',true)
     api.rumble?.(185,.88);sound.play('hit',x/4)
     fx.burst(row.items[j].position,code==='X'?0xff8a0f:0xf84119,17,.14)
     row.items[j].visible=false
   }
   // The row has already passed behind the rider and breaks up before the mob.
   row.passed=true
 }
 function ui(){
   const row=rows[current],pattern=row?.pattern
   panel.hidden=!row
   if(row){
     if(lastPattern!==pattern){
       cells.innerHTML=Array.from(pattern,char=>'<span class="cell'+char+'">'+icon(symbol[char])+'</span>').join('')
       refreshIcons();lastPattern=pattern
     }
     if(displayLane!==dest||!cells.querySelector('.chosen')){
       displayLane=dest
       for(let j=0;j<3;j++)cells.children[j].classList.toggle('chosen',j===dest+1)
     }
     const command=pattern==='BBB'?'Sautez !':pattern[dest+1]==='R'?'Tremplin':pattern[dest+1]==='X'?'Changez de file':pattern[dest+1]==='B'?'Sautez !':'Gardez la file'
     caption.textContent=command
     timeBar.style.transform='scaleX('+clamp((row.z-d)/21,0,1)+')'
     panel.classList.toggle('danger',pattern[dest+1]==='X'||pattern[dest+1]==='B')
   }
   leadText.textContent=seenGap.toFixed(1).replace('.',',')+' m';leadBar.style.width=(gap/8*100)+'%'
   gauge.classList.toggle('danger',gap<=2.4)
   left.textContent=max(0,Math.ceil(path.length-d))+' m'
   progress.style.width=clamp(d/path.length*100,0,100)+'%'
   flash.style.opacity=hit*(settings.motion===false?.4:1)
   boostFx.hidden=boost<=0||settings.motion===false
   alert.hidden=toast<=0
 }
 function update(dt){
   if(finished)return
   t+=dt
   if(api.pad?.active){
     const axis=abs(api.pad.x)>.52?Math.sign(api.pad.x):0
     if(axis&&axis!==padAxis)handle(axis<0?'ArrowLeft':'ArrowRight')
     padAxis=axis
   }else padAxis=0
   const aim=dest*lane
   const lastX=x
   x=damp(x,aim,9.5,dt)
   steer=dt?clamp((x-lastX)/dt*.087,-1,1):0
   steering=damp(steering,steer,13,dt)
   if(hop<=0&&pendingJump>0)launch(false)
   pendingJump=max(0,pendingJump-dt)
   if(hop>0||vy>0){
     hop+=dt*(vy-9.4*dt);vy-=18.8*dt
     if(hop<=0){hop=0;vy=0;sound.play('place',x/4)}
   }
   flyTime=damp(flyTime,min(1,hop),15,dt)
   const desired=10.45+.53*level+2.55*(d/path.length)+(boost>0?4.7:0)
   pace=damp(pace,knock>0?5.3:desired,4.6,dt)
   hit=max(0,hit-dt*1.72);knock=max(0,knock-dt);boost-=dt;toast-=dt
   d+=dt*pace
   if(rows[current]&&d>=rows[current].z-.53)checkRow(rows[current++])
   gap=max(0,gap-dt*(.078+.014*level))
   if(gap<=0)away+=dt
   seenGap=damp(seenGap,gap,gap<=0?9:4.7,dt)
   word-=dt
   if(word<=0){
     api.say(['scooter','foot','walker','hunter','car'][(shout++ + level)%5])
     word=4.8+.62*cos(t)
   }
   const y=path.y(d),tilt=-atan(path.slope(d))
   const dx=path.x(d+.5)-path.x(d-.5)
   lead.position.set(path.x(d)+x,y+.037+hop,d)
   lead.rotation.set(tilt-.032*vy*flyTime,PI+atan(dx)+steering*.235,0,'XYZ')
   hero.update(dt,pace,-steering,0,boost>0,false,knock)
   sound.ride?.(dt,pace,steer,boost>0)
   for(let i=0;i<crowd.length;i++){
     const r=crowd[i],actor=r.actor
     const z=d-max(.83,seenGap)-r.trail+.13*sin(i+t*2.7)
     const align=i<2?x*.27:x*.08
     actor.root.position.set(path.x(z)+r.x+align+.14*cos(t*2.31+i),path.y(z)+.036,z)
     actor.root.rotation.set(-atan(path.slope(z)),atan(path.x(z+.5)-path.x(z-.5))+.04*sin(t*3+i),0)
     actor.update(dt,r.type==='walker'?2:r.type==='foot'||r.type==='hunter'?4.7:pace)
   }
   for(let i=max(0,current-3);i<min(current+3,rows.length);i++){
     const row=rows[i]
     row.items.forEach((m,j)=>{
       m.visible=!row.passed&&row.z-d<12
       if(row.pattern[j]==='S'&&m.visible)m.rotation.y=.62*sin(5*t+j)
     })
   }
   fx.update(dt);decor.update(d,dt)
   stage.weather(dt,-d,pace,boost>0)
   stage.moveLight(-d)
   if(light){light.position.y=y+[26,25,10][level];light.target.position.y=y}
   for(const a of sky)a.position.y=y
   view()
   ui()
   if(away>.38||d>=path.length&&gap>0){
     finished=true
     api.end(gap>0,{chaseBonus:round(50*gap)+75*starsCaught+80*max(0,4-crashes),starsCaught,crashes,jumps,metres:round(min(path.length,d))})
   }
 }
 function view(){
   const portrait=camera.aspect<.94,motion=settings.motion!==false
   const wobble=motion?hit*.083*sin(47*t):0
   const z=portrait?8.2:5.75
   const push=boost>0&&motion?.28:0
   const focus=path.x(d),ground=path.y(d)
   camera.position.set(path.x(d+z)+x*(portrait?.72:.5)+wobble,ground+(portrait?3.68:2.86)+hop*.32,d+z+push)
   camera.fov=portrait?66:54
   camera.lookAt(focus+x*(portrait?.64:.52),ground+(portrait?.87:1.16)+hop*.41,d-.53)
   if(motion)camera.rotateZ(-.031*steering+.13*wobble)
   camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }
 refreshIcons()
 update(0)
 return {...stage,update,handle,resize(){stage.resize();view()},dispose(){
   lead.rotation.set(0,0,0);fx.dispose();props.dispose();decor.dispose();stage.dispose()
 }}
}
