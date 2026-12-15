import {chromium} from 'playwright'
import {createServer} from 'vite'
import {existsSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {HyperRush,cell,trace,entries,shelves,checkout,STOCK,waves} from '../src/hyper-rules.js'

const plan=[
  [[2,2,0],[5,4,1],[7,2,2]],
  [[7,2,2],[5,4,1],[2,2,0]],
  [[1,2,2],[1,4,2]]
]
const h=new HyperRush()
const before=trace(entries[0],0,h.paths)
const corner=cell(3,0)
assert(before.includes(corner))
h.buy(corner,0)
assert(!trace(entries[0],0,h.paths).includes(corner))
assert.equal(trace(shelves[1],2,h.paths).at(-1),checkout)
h.buy(cell(3,6),0)
assert.match(h.buy(cell(3,3),0),/passage/)
assert.equal(h.stands.size,2)
assert.equal(h.credits,10)
h.sell(corner);h.sell(cell(3,6))
assert.deepEqual(trace(entries[0],0,h.paths),before)
assert.equal(h.credits,18)
h.launch()
for(let i=0;i<75;i++)h.tick(1/60)
assert.match(h.sell(corner),/entre les vagues/)
const m=h.shoppers[0]
assert.match(h.buy(m.to,0),/client/)
const position=[m.x,m.y]
h.announce()
for(let i=0;i<60;i++)h.tick(1/60)
assert.deepEqual([m.x,m.y],position)
const left=h.mic
h.announce()
assert.equal(h.mic,left)
function play(build){
  const level=new HyperRush()
  for(let n=0;n<waves.length&&!level.finished;n++){
    for(const [x,y,t] of build[n]||[])assert.equal(level.buy(cell(x,y),t),undefined)
    level.launch()
    for(let i=0;i<60*90&&level.active;i++){
      level.tick(1/60)
      for(let k=0;k<2;k++){
        const held=level.shoppers.filter(m=>m.carry&&m.target===k).length
        assert.equal(level.stock[k]+held+level.lost[k],STOCK)
      }
      for(const m of level.shoppers)assert(!level.stands.has(m.to))
    }
    assert(!level.active,'Wave never ends')
  }
  assert(level.finished)
  return level.outcome
}
assert.equal(play([]).win,false)
const win=play(plan)
assert.equal(win.win,true)
assert.equal(win.result.savedStock,12)
assert(win.result.recovered>0)
console.log('Hypermarket routes, occupied cells, mic cooldown, inventory and waves passed')

const server=await createServer({server:{port:3218,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true})
  const errors=[]
  p.on('pageerror',err=>errors.push(err.message))
  p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await p.addInitScript(()=>localStorage.setItem('rg1.options',JSON.stringify({quality:'performance'})))
  await p.route('**/src/main.js*',async route=>{
    const response=await route.fetch()
    const body=(await response.text()).replaceAll('requestAnimationFrame(frame)','window.drawFrame=frame')+`
      window.advance=t=>{
        for(let i=0;i<Math.round(30*t)&&!paused;i++){
          voiceTime-=1/30
          if(voiceTime<=0&&document.querySelector('#dialogue'))document.querySelector('#dialogue').hidden=true
          game.update(1/30)
        }
      }
      window.redraw=()=>game.render(true)
    `
    await route.fulfill({response,body})
  })
  const advance=t=>p.evaluate(t=>window.advance(t),t)
  const capture=async name=>{
    if(!process.env.CAPTURES)return
    await p.evaluate(()=>window.redraw())
    await p.screenshot({path:join(process.env.CAPTURES,'hyper-'+name+'.jpg'),quality:95})
  }
  await p.goto(server.resolvedUrls.local[0]+'#hyper')
  await p.click('.cta')
  await p.waitForSelector('.hyperGo')
  await p.evaluate(()=>document.fonts.ready)
  await capture('ouverture')
  assert.equal(await p.locator('.hyperModel').count(),5)
  await p.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('.hyperModel'),el=>el.decode())))
  await p.keyboard.press('c')
  assert(await p.locator('.hyperLive').isVisible())
  await capture('file')
  await p.tap('.hyperLive')
  assert(await p.locator('.hyperLive').isHidden())
  const slot=(x,y)=>p.locator('[data-site="'+(x+y*13)+'"]')
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('Space')
  assert.equal(await p.locator('.hyperSpot.placed').count(),1)
  await p.keyboard.press('Delete')
  assert.equal(await p.locator('.hyperCoin b').innerText(),'18')
  for(const [width,height] of [[320,568],[390,844],[600,950],[621,392],[751,400],[740,360],[842,390],[1024,768],[1440,810]]){
    await p.setViewportSize({width,height})
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    const intersections=await p.evaluate(()=>{
      const keys=['.hyperLedger','.hyperWave','#system','.hyperTools','.hyperFeedback']
      const boxes=keys.map(s=>document.querySelector(s).getBoundingClientRect())
      const bad=[]
      for(let i=0;i<keys.length;i++){
        const a=boxes[i]
        if(a.left<-.5||a.right>innerWidth+.5||a.bottom>innerHeight+.5)bad.push(keys[i]+' clipped')
        for(let j=0;j<i;j++){
          const b=boxes[j]
          if(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push(keys[i]+' over '+keys[j])
        }
      }
      for(const el of document.querySelectorAll('.hyperSpot')){
        const r=el.getBoundingClientRect()
        if(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)!==el)bad.push('inaccessible '+el.dataset.site)
      }
      return bad
    })
    assert.deepEqual(intersections,[],width+'x'+height+' '+intersections.join(', '))
    if(width===390){
      await slot(2,2).tap()
      await p.tap('.hyperSell')
      await slot(2,2).tap()
      assert.equal(await p.locator('.hyperCoin b').innerText(),'18')
    }
  }
  for(const [n,actions] of plan.entries()){
    for(const [x,y,k] of actions){
      await p.click('[data-kind="'+k+'"]')
      await slot(x,y).click()
    }
    await p.click('.hyperGo')
    if(n===0){
      await advance(.433)
      assert(await p.locator('.hyperLive').isVisible())
      await capture('entree')
      await advance(4.567)
      assert(await p.locator('.hyperLive').isHidden())
    }else await advance(5)
    assert(await p.locator('.hyperMeter').count()>0)
    if(n===0){
      await p.click('#pause')
      const frozen=await p.locator('.hyperActors').innerHTML()
      await advance(10)
      assert.equal(await p.locator('.hyperActors').innerHTML(),frozen)
      await p.click('.cta')
    }
    await advance(6.6)
    if(n===2){
      await p.mouse.move(15,100)
      await capture('ruee')
      assert(await p.locator('.hyperMeter.carrying').count()>0)
      await p.tap('.hyperCam')
      assert(await p.locator('.hyperLive').isVisible())
      await advance(.1)
      await capture('chariot')
      await p.keyboard.press('c')
      assert(await p.locator('.hyperLive').isHidden())
      assert.doesNotMatch(await p.locator('.hyperInfo').innerText(),/Touchez la scène/)
      await p.click('.hyperMic')
      assert(await p.locator('.hyperMic').isVisible())
      await advance(.1)
      assert(await p.locator('.hyperMic').isDisabled())
      await capture('annonce')
      await p.keyboard.press('f')
      assert.equal(await p.locator('.hyperSpeed small').textContent(),'×2')
    }
    await advance(40)
  }
  assert.equal(await p.locator('#heading').innerText(),'DÉFI RÉUSSI !')
  assert.equal(await p.locator('.result b').first().textContent(),'12/12Préservés')
  await p.click('.cta')
  await p.click('.hyperGo')
  await advance(45)
  await p.click('.hyperGo')
  await advance(45)
  assert.match(await p.locator('#heading').textContent(),/Rayon dévalisé/)
  assert.equal(await p.evaluate(()=>localStorage.getItem('rg1.progress')),null)
  assert.deepEqual(errors,[])
  console.log('Hypermarket: full win, defeat, restart, pause, controls, touch and responsive layouts passed')
}finally{
  await browser.close()
  await server.close()
}
