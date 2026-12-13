import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const server=await createServer({server:{port:3334,host:'127.0.0.1',hmr:false}})
await server.listen()
let browser
try{
  browser=await chromium.launch({
    executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),
    args:['--enable-unsafe-swiftshader']
  })
  const desktop={width:1440,height:810}
  const phone={width:390,height:844}
  const page=await browser.newPage({viewport:desktop,hasTouch:true})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  page.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await page.goto(server.resolvedUrls.local[0])
  await page.evaluate(async()=>{
    const [{initialize},{createBuffet},{portrait,personas}]=await Promise.all([
      import('/src/render.js'),import('/src/buffet.js'),import('/src/story.js')
    ])
    await initialize()
    const hud=document.querySelector('#hud')
    document.querySelector('#home').hidden=document.querySelector('#veil').hidden=true
    document.querySelector('#pause').hidden=hud.hidden=false
    let game,report,ticks,ends
    const pad={active:false,x:0,y:0}
    const current=()=>hud.querySelector('.bf-need.current')?.dataset.item
    window.buffet={
      start(motion=true){
        game?.dispose()
        report=null;ticks=0;ends=0;pad.active=false
        hud.innerHTML='';hud.className='buffet';document.body.className='playing buffet'
        game=createBuffet({
          hud,level:1,keys:new Set(),pad,
          settings:{motion,quality:'cinema'},rumble(){},sound:{play(){}},
          say(type){
            const b=hud.querySelector('#dialogue')
            b.innerHTML=portrait(type)+'<div><strong>'+personas[type][0]+'</strong><span>« Moi, à ton âge, je travaillais déjà ! »</span></div>'
            b.hidden=false
          },
          end(win,result){report={result,win};ends++}
        })
        game.resize()
      },
      handle(...codes){for(const code of codes)game.handle(code)},
      pad(){pad.active=true;game.update(0)},
      advance(frames,playing=false){
        for(let i=0;i<frames;i++){
          if(playing&&ticks%19===0&&current()!==undefined)game.handle('Digit'+(+current()+1))
          game.update(1/30)
          ticks++
        }
        return {report,ticks,ends}
      },
      layout(){
        const result=[]
        const selectors=['#system','.bf-score','.bf-order','.bf-feedback',...Array.from({length:6},(_,i)=>'[data-dish="'+i+'"]')]
        const boxes=selectors.map(s=>document.querySelector(s).getBoundingClientRect())
        for(const [i,b] of boxes.entries()){
          if(b.left<-.1||b.right>innerWidth+.1||b.top<0||b.bottom>innerHeight+.1)result.push(selectors[i]+' outside')
          for(let j=i+1;j<boxes.length;j++){
            const c=boxes[j]
            if(Math.min(b.right,c.right)-Math.max(b.left,c.left)>.2&&Math.min(b.bottom,c.bottom)-Math.max(b.top,c.top)>.2)
              result.push(selectors[i]+' overlaps '+selectors[j])
          }
        }
        return result
      },
      resize(){game.resize();game.update(0)},
      draw(){game.render(true)},
      dispose(){game.dispose()}
    }
  })
  const capture=async name=>{
    if(!process.env.CAPTURES)return
    await page.evaluate(async()=>{await document.fonts.ready;window.buffet.draw()})
    await page.screenshot({path:join(process.env.CAPTURES,'buffet-'+name+'.jpg'),quality:94})
  }
  async function resize(size){
    await page.setViewportSize(size)
    await page.evaluate(()=>window.buffet.resize())
  }
  const advance=(frames,playing=false)=>page.evaluate(([n,play])=>window.buffet.advance(n,play),[frames,playing])
  await page.evaluate(()=>window.buffet.start())
  await capture('deck')
  // An incorrect dish must shorten the current order's deadline.
  await page.locator('[data-dish="5"]').click()
  assert.ok(+await page.locator('.bf-wait').getAttribute('aria-valuenow')<100)
  assert.equal(await page.locator('.bf-need.current').getAttribute('data-item'),'0')
  await advance(15)
  await page.locator('[data-dish="0"]').tap()
  await page.evaluate(()=>{window.buffet.pad();window.buffet.handle('ArrowRight','ArrowRight','Space')})
  assert.equal(await page.locator('.bf-goal b').textContent(),'1 / 10')
  await advance(30)
  const idle=await advance(30*50)
  assert.equal(idle.report.win,false)
  assert.equal(idle.ends,1)
  await page.evaluate(()=>window.buffet.start())
  await advance(30*33,true)
  await capture('rush')
  await resize(phone)
  await capture('phone')
  await resize({width:844,height:390})
  await capture('landscape')
  for(const [width,height] of [[320,568],[360,720],[375,667],[390,844],[414,896],[768,1024],[820,820],[568,320],[680,360],[844,390],[1024,768],[1440,810],[1920,1080]]){
    await resize({width,height})
    const flags=await page.evaluate(()=>window.buffet.layout())
    assert.deepEqual(flags,[],width+' × '+height+' '+flags.join(', '))
  }
  await resize(desktop)
  assert.equal((await advance(30*16,true)).report,null)
  const complete=await advance(30,true)
  assert.equal(complete.report.win,true)
  assert.deepEqual(Object.keys(complete.report.result),['buffetBonus'])
  assert.ok(complete.report.result.buffetBonus>0)
  assert.deepEqual((await advance(90,true)).report,complete.report)
  await page.evaluate(()=>window.buffet.start(false))
  const still=await advance(30*51)
  assert.equal(still.report.win,false)
  assert.equal(still.report.result.buffetBonus,0)
  await page.evaluate(()=>window.buffet.dispose())
  assert.deepEqual(errors,[])
  console.log('Buffet · touch, gamepad, shortcuts, timeout, 50 s win, reduced motion',complete.report)
}finally{
  await browser?.close()
  await server.close()
}
