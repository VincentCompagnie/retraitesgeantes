import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const server=await createServer({server:{port:3194,host:'127.0.0.1',hmr:false}})
await server.listen()
let browser
try{
  browser=await chromium.launch({
    executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),
    args:['--enable-unsafe-swiftshader']
  })
  const desktop={width:1440,height:810}
  const phone={width:390,height:844}
  const page=await browser.newPage({viewport:desktop})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  page.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await page.goto(server.resolvedUrls.local[0])
  await page.evaluate(async()=>{
    const [{initialize},{createBoss}]=await Promise.all([import('/src/render.js'),import('/src/boss.js')])
    await initialize()
    const hud=document.querySelector('#hud')
    document.querySelector('#home').hidden=document.querySelector('#veil').hidden=true
    document.querySelector('#pause').hidden=hud.hidden=false
    const keys=new Set()
    let game,report,ticks
    window.duel={
      start(level){
        game?.dispose()
        report=null;ticks=0;keys.clear()
        hud.innerHTML='';hud.className='boss';document.body.className='playing boss'
        game=createBoss({
          hud,level,keys,pad:{active:false,x:0,y:0},
          settings:{motion:true,quality:'cinema'},say(){},rumble(){},
          sound:{play(){},ride(){},intensity(){}},
          end(win,result){report={...result,win,seconds:ticks/30}}
        })
        game.resize()
      },
      advance(frames,playing){
        // Reproduce main.js input semantics: keydown edge + held keys.
        for(let i=0;i<frames&&!report;i++){
          if(playing){
            if(!ticks){
              keys.add('ArrowRight')
              keys.add('Space')
              game.handle('Space')
            }
            if(ticks%90===48){
              keys.add('ShiftLeft')
              game.handle('ShiftLeft')
            }else keys.delete('ShiftLeft')
          }
          game.update(1/30)
          ticks++
        }
        return report
      },
      resize(){game.resize()},
      draw(){game.render()},
      dispose(){game.dispose()}
    }
  })
  const capture=async name=>{
    if(!process.env.CAPTURES)return
    await page.evaluate(async()=>{await document.fonts.ready;window.duel.draw()})
    await page.screenshot({path:join(process.env.CAPTURES,name+'.jpg'),quality:94})
  }
  async function resize(size){
    await page.setViewportSize(size)
    await page.evaluate(()=>window.duel.resize())
  }
  const advance=(frames,playing)=>page.evaluate(([n,play])=>window.duel.advance(n,play),[frames,playing])
  for(const level of [0,1,2]){
    const name='boss-'+(level+1)
    await page.evaluate(n=>window.duel.start(n),level)
    const idle=await advance(30*120,false)
    assert.equal(idle?.win,false,name+' should beat an idle player')
    await page.evaluate(n=>window.duel.start(n),level)
    assert.equal(await advance(30*6,true),null,name+' should still be active after 6 s')
    await capture(name)
    if(level===2){
      await resize(phone)
      await advance(6,true)
      await capture('boss-portrait')
      await resize(desktop)
    }
    const result=await advance(30*120,true)
    assert.equal(result?.win,true,name+' should be beatable with movement, mail and dodges')
    assert.equal(result.duel,true,name+' must credit the victory')
    console.log(name,'idle defeat at',idle.seconds.toFixed(1)+'s','victory',result)
  }
  await page.evaluate(()=>window.duel.dispose())
  assert.deepEqual(errors,[])
}finally{
  await browser?.close()
  await server.close()
}
