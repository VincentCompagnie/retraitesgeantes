const $=sel=>document.querySelector(sel)
const centre=node=>{
  const r=node.getBoundingClientRect()
  return [r.left+r.width/2,r.top+r.height/2]
}
function elements(scope){
  return [...document.querySelectorAll(scope)].filter(n=>!n.disabled&&n.getClientRects().length)
}
function navigate(buttons,dx,dy){
  const node=document.activeElement
  if(!buttons.includes(node)){buttons[0]?.focus();return}
  if(dx&&node.type==='range'){
    if(dx<0)node.stepDown()
    else node.stepUp()
    node.dispatchEvent(new Event('input',{bubbles:true}))
    return
  }
  const [x,y]=centre(node)
  let near,score=Infinity
  for(const b of buttons){
    if(b===node)continue
    const [u,v]=centre(b)
    const forward=(u-x)*dx+(v-y)*dy
    const across=Math.abs((u-x)*dy-(v-y)*dx)
    if(forward<3)continue
    const distance=forward+across*2+across*across/forward
    if(distance<score){near=b;score=distance}
  }
  if(!near)near=buttons[(buttons.indexOf(node)+(dx||dy)+buttons.length)%buttons.length]
  near?.focus({preventScroll:true})
  near?.scrollIntoView({block:'nearest',inline:'nearest'})
}
const axis=v=>Math.abs(v)>.18?Math.sign(v)*(Math.abs(v)-.18)/.82:0
const hyperButtons=['Space','Delete','Enter','KeyM','BracketLeft','BracketRight','KeyC','KeyF']
export function controller(settings,keys){
  let analogEdge=0,device,previous=[],repeat=0,direction='',lastButton=null
  const pad={active:false,x:0,y:0}
  const disable=()=>{
    if(!pad.active)return
    pad.active=false;pad.x=pad.y=0
    document.documentElement.classList.remove('using-pad')
    if(lastButton){keys.delete('Space');lastButton=null}
  }
  for(const name of ['keydown','pointerdown','gamepaddisconnected'])window.addEventListener(name,disable)
  function rumble(duration,strength=.5){
    if(!settings.vibrate||!pad.active)return
    const motor=device?.vibrationActuator
    if(motor?.playEffect)motor.playEffect('dual-rumble',{duration,weakMagnitude:strength,strongMagnitude:strength*.65}).catch(()=>{})
  }
  function move(now,b,x,y,step){
    let dx=b[14]?-1:b[15]?1:Math.abs(x)>.48?Math.sign(x):0
    let dy=b[12]?-1:b[13]?1:Math.abs(y)>.48?Math.sign(y):0
    if(dx&&dy) Math.abs(x)>Math.abs(y)?dy=0:dx=0
    const dir=dx+','+dy
    if((dx||dy)&&(direction!==dir||now>repeat)){
      step(dx,dy)
      repeat=now+(direction===dir?165:335)
    }
    direction=dir
  }
  function update(now,mode,action,back,photo){
    if(!navigator.getGamepads||document.hidden)return
    let gp
    try{gp=[...navigator.getGamepads()].find(g=>g&&g.connected&&g.buttons.length>9)}catch{return}
    if(!gp){if(device)disable();device=null;previous=[];return}
    device=gp
    const b=gp.buttons.map(v=>v.pressed||v.value>.45)
    const old=previous
    previous=b
    const edge=i=>b[i]&&!old[i]
    const x=axis(gp.axes[0]||0),y=axis(gp.axes[1]||0)
    if(!pad.active&&!b.some(Boolean)&&!x&&!y)return
    pad.active=true
    document.documentElement.classList.add('using-pad')
    pad.x=x||Number(b[15]||false)-Number(b[14]||false)
    pad.y=b[7]||b[12]?-1:b[6]||b[1]||b[13]?1:y
    if(photo){
      if(edge(1)||edge(9))back()
      else if(edge(0))$('#capture')?.click()
      else if(x||y||b[6]||b[7])photo.move(x*.047,y*.035,((b[6]?1:0)-(b[7]?1:0))*.07)
      return
    }
    if(edge(9)){back();return}
    if(mode==='hyper'){
      move(now,b,x,y,(dx,dy)=>action(dx<0?'ArrowLeft':dx>0?'ArrowRight':dy<0?'ArrowUp':'ArrowDown'))
      for(let i=0;i<hyperButtons.length;i++){
        if(hyperButtons[i]&&edge(i))action(hyperButtons[i])
      }
      return
    }
    if(['loto','buffet','valises'].includes(mode)){
      const direction=Math.abs(x)>.55?Math.sign(x):Math.abs(y)>.55?2*Math.sign(y):0
      if(edge(0))action('Space')
      else for(const [index,d,code] of [[12,-2,'ArrowUp'],[13,2,'ArrowDown'],[14,-1,'ArrowLeft'],[15,1,'ArrowRight']]){
        if(edge(index)||direction===d&&analogEdge!==d){action(code);break}
      }
      analogEdge=direction
      return
    }
    if(mode==='dance'||mode==='terminal'){
      const direction=Math.abs(x)>.55?Math.sign(x):y<-.55?2:0
      if(edge(0)||edge(12)||direction===2&&analogEdge!==2)action('Space')
      else if(edge(14)||direction===-1&&analogEdge!==-1)action('ArrowLeft')
      else if(edge(15)||direction===1&&analogEdge!==1)action('ArrowRight')
      analogEdge=direction
      return
    }
    analogEdge=0
    if(mode==='ride'||mode==='boss'||mode==='downhill'){
      const boss=mode==='boss'
      if(boss&&(edge(7)||edge(1)||edge(5)))action('ShiftLeft')
      if(b[0]||boss&&b[2]){keys.add('Space');lastButton=true}
      else if(lastButton){lastButton=null;keys.delete('Space')}
      if(edge(0)||boss&&edge(2))action('Space')
      return
    }
    if(edge(1)){back();return}
    if(mode==='defense'){
      if(edge(3))$('#bell')?.click()
      if(edge(2))$('#launch')?.click()
      if(edge(4)||edge(5)){
        const list=elements('.stand')
        const i=Math.max(0,list.indexOf($('.stand.selected')))
        list[(i+(edge(5)?1:-1)+list.length)%list.length]?.click()
      }
    }
    const modal=!$('#veil').hidden
    const buttons=elements(modal?'#panel button, #panel a, #panel input':mode==='defense'?'#hud button':'#home button, #home a, #system button')
    const first=modal?$('#panel .cta')||$('#panel input'):mode==='defense'?$('.stand.selected'):$('#play')
    if(!buttons.includes(document.activeElement))(first||buttons[0])?.focus({preventScroll:true})
    if(edge(0)&&buttons.includes(document.activeElement)){document.activeElement.click();return}
    move(now,b,x,y,(dx,dy)=>navigate(buttons,dx,dy))
  }
  return {pad,update,rumble}
}
