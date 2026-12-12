import {icon,refreshIcons} from './icons.js'

// Freeze simulation and move only the player camera. Capture the WebGL canvas
// immediately after a render to avoid keeping framebuffers alive during play.
export function photoMode(game,back){
  const camera=game.camera,hero=game.hero.root
  const original=camera.clone()
  const origin=hero.position.clone()
  let yaw=.64,pitch=.14,radius=4.7,last=null
  const anchor=origin.clone()
  anchor.y+=1.04
  game.photoView(true)
  document.body.classList.add('photograph')
  const box=document.createElement('section')
  box.id='photo'
  box.innerHTML=`<div class="photoControls"><button id="leaveCamera">${icon('x')} Quitter</button>
    <div><button id="rotateL" aria-label="Tourner à gauche">${icon('rotate-ccw')}</button>
    <button id="closer" aria-label="Se rapprocher">${icon('zoom-in')}</button>
    <button id="farther" aria-label="Reculer">${icon('zoom-out')}</button></div>
    <button id="capture">${icon('camera')} Photo</button></div>
    <span>Glissez pour tourner autour du vélo</span>`
  document.body.append(box);refreshIcons()
  function move(dx=0,dy=0,dz=0){
    yaw+=dx;pitch=Math.max(-.1,Math.min(1.37,pitch+dy));radius=Math.max(1.8,Math.min(8,radius+dz))
    const horiz=Math.cos(pitch)*radius
    camera.position.set(Math.max(-5.65,Math.min(5.65,origin.x+Math.sin(yaw)*horiz)),Math.max(.3,anchor.y+radius*Math.sin(pitch)),origin.z-Math.cos(yaw)*horiz)
    camera.lookAt(anchor)
    camera.fov=innerWidth<innerHeight?49:38
    camera.updateProjectionMatrix()
    game.render(true)
  }
  box.querySelector('#closer').onclick=()=>move(0,0,-.52)
  box.querySelector('#farther').onclick=()=>move(0,0,.52)
  box.querySelector('#rotateL').onclick=()=>move(-.52)
  box.querySelector('#leaveCamera').onclick=back
  box.onpointerdown=e=>{
    if(e.target.closest('button'))return
    box.setPointerCapture(e.pointerId)
    last=[e.clientX,e.clientY]
  }
  box.onpointermove=e=>{
    if(!last||!box.hasPointerCapture(e.pointerId))return
    move((e.clientX-last[0])*.009,(e.clientY-last[1])*.007)
    last=[e.clientX,e.clientY]
  }
  box.onlostpointercapture=()=>last=null
  box.onwheel=e=>{e.preventDefault();move(0,0,Math.sign(e.deltaY)*.45)}
  box.querySelector('#capture').onclick=()=>{
    game.render(true)
    document.querySelector('#world canvas').toBlob(blob=>{
      if(!blob)return
      const a=document.createElement('a')
      a.href=URL.createObjectURL(blob);a.download='Retraites-Geantes-'+Date.now()+'.jpg'
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
    },'image/jpeg',.965)
  }
  function exit(){
    game.photoView(false)
    box.remove();document.body.classList.remove('photograph')
    camera.copy(original);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
    game.render(true)
  }
  move()
  return {move,exit}
}
