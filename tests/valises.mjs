import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const server=await createServer({server:{port:3217,host:'127.0.0.1',hmr:false}})
await server.listen()
let browser
const errors=[]

async function load(viewport,mobile=false){
  const p=await browser.newPage({viewport,isMobile:mobile,hasTouch:mobile})
  p.on('pageerror',err=>errors.push(err.message))
  p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await p.route('**/src/main.js*',route=>route.fulfill({
    contentType:'text/javascript',
    body:"import '/src/style.css'; import '/src/game.css'; import '/src/interface.css'"
  }))
  await p.goto(server.resolvedUrls.local[0])
  await p.evaluate(async()=>{
    const [{createValises},{personas,portrait},{lines}]=await Promise.all([
      import('/src/valises.js'),import('/src/story.js'),import('/src/bingo.js')
    ])
    const $=selector=>document.querySelector(selector)
    const hud=$('#hud')
    $('#home').hidden=$('#veil').hidden=true
    $('#pause').hidden=hud.hidden=false
    document.body.className='playing valises'
    let game,report,ticks,voice,quotes
    window.addEventListener('keydown',e=>{if(!e.repeat)game.handle(e.code)})
    const ticket=()=>$('.vScreen').getAttribute('aria-label')
    const inspect=()=>/liasse|lingot/i.test(ticket())
    function step(n){
      for(let i=0;i<n&&!report;i++){
        ticks++
        if(voice>0&&--voice===0)$('#dialogue').hidden=true
        game.update(1/60)
      }
      game.render()
    }
    function start(motion=true){
      game?.dispose()
      report=null;ticks=quotes=voice=0
      game=createValises({
        hud,level:2,keys:new Set(),settings:{motion},pad:{active:false},
        sound:{play(){}},rumble(){},
        say(type){
          const dialogue=$('#dialogue'),text=lines[[20,18,1,7][quotes++%4]]
          dialogue.innerHTML=portrait(type)+'<div><strong>'+personas[type][0]+'</strong><span>« '+text+' »</span></div>'
          dialogue.hidden=false;voice=Math.ceil(60*(Math.max(2.1,text.length/16)+.2))
        },
        end(win,result){report={result,win,seconds:ticks/60,quotes}}
      })
      game.resize()
    }
    const status=()=>({ticket:ticket(),money:inspect(),index:+$('.vIndex').textContent,score:+$('.vCount').textContent,cash:+$('.vCash').textContent,report})
    window.customs={start,step,status,resize(){game.resize()},dispose(){game.dispose()}}
    start()
    await document.fonts.ready
  })
  return p
}
async function capture(p,name){
  if(!process.env.CAPTURES)return
  await p.screenshot({path:join(process.env.CAPTURES,'valises-'+name+'.jpg'),quality:95})
}
const start=(p,motion=true)=>p.evaluate(flag=>window.customs.start(flag),motion)
const advance=(p,frames=0)=>p.evaluate(n=>{window.customs.step(n);return window.customs.status()},frames)
async function play(p,errors,mobile=false){
  let money=0,state
  for(let i=0;i<16;i++){
    state=await advance(p,66)
    assert.equal(state.index,i+1)
    if(state.money)money++
    if(!mobile&&!errors){
      if(state.money&&money===1)await capture(p,'fortune')
      if(i===2)await capture(p,'dialogue')
      if(i===11)await capture(p,'final')
    }
    const answer=i<errors?!state.money:state.money
    if(mobile)await p.tap(answer?'.vSeize':'.vPass')
    else await p.keyboard.press(answer?'ArrowRight':'ArrowLeft')
    if(!mobile&&!errors&&state.money&&money===2)await capture(p,'saisie')
    // A second key press while the verdict is shown must not score again.
    await p.keyboard.press(answer?'ArrowLeft':'ArrowRight')
    state=await advance(p,95)
    assert.equal(state.score,Math.max(0,i+1-errors))
  }
  assert.equal(money,8)
  assert.equal(state.report?.win,errors<=4)
  assert.deepEqual(Object.keys(state.report.result),['valisesBonus'])
  assert.ok(state.report.result.valisesBonus>0&&state.report.quotes>0)
  assert.ok(state.report.seconds>40&&state.report.seconds<46)
  if(!errors)assert.equal(state.cash,15)
  return state
}

try{
  browser=await chromium.launch({
    executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
  })
  const desktop=await load({width:1440,height:810})
  const idle=await advance(desktop,60*90)
  assert.equal(idle.report?.win,false)
  assert.equal(idle.report.result.valisesBonus,0)
  console.log('Timeout',idle.report)
  for(const misses of [0,4,5]){
    await start(desktop)
    const result=await play(desktop,misses)
    console.log('Keyboard',result.score,'/ 16',result.report)
  }
  await desktop.evaluate(()=>window.customs.dispose())
  await desktop.close()

  const phone=await load({width:390,height:844},true)
  await advance(phone,38)
  await capture(phone,'portrait')
  const result=await play(phone,0,true)
  console.log('Touch',result.report)
  for(const [width,height] of [[844,390],[360,640],[768,1024],[1024,768],[320,568],[667,375],[568,320],[412,720],[720,720],[600,500],[1280,800],[1280,720]]){
    await phone.setViewportSize({width,height})
    await start(phone,false)
    await advance(phone,40)
    await advance(phone,210)
    await capture(phone,width+'x'+height)
    const overlaps=await phone.evaluate(()=>{
      const clashes=[]
      const hud=['.vHeader','.vScreen','.vScores','#system','#dialogue','.vCall','.vPass','.vSeize']
      for(const [i,name] of hud.entries()){
        const a=document.querySelector(name).getBoundingClientRect()
        for(const other of hud.slice(i+1)){
          const b=document.querySelector(other).getBoundingClientRect()
          if(Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top))clashes.push([name,other])
        }
      }
      return clashes
    })
    assert.deepEqual(overlaps,[],width+'×'+height+' HUD overlap')
    assert.ok(await phone.evaluate(()=>{
      const bounds=Array.from(document.querySelectorAll('#hud button')).map(b=>b.getBoundingClientRect())
      return bounds.every(r=>r.x>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&r.height>42)
    }))
  }
  await phone.evaluate(()=>window.customs.dispose())
  assert.deepEqual(errors,[])
}finally{
  await browser?.close()
  await server.close()
}
