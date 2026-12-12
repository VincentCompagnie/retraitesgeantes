import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const server=await createServer({server:{port:3191,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.goto(server.resolvedUrls.local[0])
  for(const id of ['guide','bingo','facts']){
    await page.locator('#'+id).click()
    await page.locator('#heading').waitFor()
    if(id==='bingo')assert.equal(await page.locator('.grid>div').count(),25)
    await page.keyboard.press('Escape')
  }
  await page.click('#play')
  await page.locator('#heading').waitFor()
  await page.evaluate(async()=>{
    const [stage,ride,defense]=await Promise.all([import('/src/render.js'),import('/src/ride.js'),import('/src/defense.js')])
    await stage.initialize()
    document.querySelector('#home').hidden=document.querySelector('#veil').hidden=true
    const hud=document.querySelector('#hud')
    document.querySelector('#pause').hidden=hud.hidden=false
    const keys=new Set()
    window.sim={init(mode,level,delivered){
      this.game?.dispose()
      this.result=null;keys.clear()
      hud.innerHTML='';hud.className=mode;document.body.className='playing '+mode
      this.game=(mode!=='defense'?ride.createRide:defense.createDefense)({hud,level,delivered,intro:mode==='intro',sound:{play(){}},keys,say(){},end:(win,report)=>{this.result={win,...report}}})
    },draw(){this.game.resize();this.game.render()},drive(frames,auto,steer){
      if(steer)keys.add(steer)
      for(let f=0;f<frames&&!this.result;f++){
        if(auto&&!(f%4))this.game.handle('Space')
        this.game.update(1/30)
      }
      return this.result
    },click(selector,i=0){document.querySelectorAll(selector)[i].click()},
    defend(strategy){
      for(const [stand,place] of strategy){this.click('.stand',stand);this.click('.pad',place)}
      for(let t=0;t<4000&&!this.result;t++){
        if(t%20===0&&document.querySelector('#launch').innerText.toLowerCase().includes('vague'))this.click('#launch')
        if(t%250===80)this.click('#bell')
        this.game.update(.05)
      }
      return this.result
    }}
  })
  const visual=async name=>{
    if(!process.env.CAPTURES)return
    await page.evaluate(()=>window.sim.draw())
    await page.waitForTimeout(140)
    await page.screenshot({path:process.env.CAPTURES+'/'+name+'.jpg',quality:94})
  }
  if(process.env.CAPTURES){await page.evaluate(()=>{window.sim.init('intro',0);window.sim.drive(40)});await visual('chase')}
  for(const l of [0,1,2]){
    await page.evaluate(l=>window.sim.init('ride',l),l)
    if(l===0){
      await page.evaluate(()=>window.sim.drive(98,true))
      await visual('ride')
    }
    const result=await page.evaluate(()=>window.sim.drive(1800,true,'ArrowRight'))
    console.log(l+1,'ride',result)
    assert.equal(result.win,true)
    assert.equal(result.delivered,[12,15,18][l])
    await page.evaluate(({l,result})=>window.sim.init('defense',l,result.delivered),{l,result})
    if(l===0&&process.env.CAPTURES){
      await visual('defense')
      await page.evaluate(()=>{
        const s=window.sim
        s.click('.stand',1);s.click('.pad',1);s.click('.stand',0);s.click('.pad',2)
        s.click('.stand',2);s.click('.pad',5);s.click('#launch')
        s.drive(240)
      })
      await visual('attack')
      await page.setViewportSize({width:390,height:844});await visual('vertical')
      await page.setViewportSize({width:1280,height:720})
      await page.evaluate(()=>window.sim.init('defense',0,12))
    }
    const defense=await page.evaluate(()=>{
      const s=window.sim
      const plan=[[2,1],[2,2],[2,1],[2,2],[1,0],[1,1],[2,5],[2,2],[1,0]]
      for(let t=0;t<4000&&!s.result;t++){
        const [type,i]=plan[0]||[]
        if(plan.length){
          const cost=document.querySelectorAll('.pad')[i].innerText.includes('★')?4*document.querySelectorAll('.pad')[i].innerText.length:[5,7,9][type]
          if(+document.querySelector('#treasury span').textContent>=cost){plan.shift();s.click('.stand',type);s.click('.pad',i)}
        }
        if(!(t%20)&&document.querySelector('#launch').innerText.toLowerCase().includes('vague'))s.click('#launch')
        if(t%275===80)s.click('#bell')
        s.game.update(.05)
      }
      return s.result
    })
    console.log(l+1,'tower',defense)
    assert.equal(defense.win,true)
    assert.equal(defense.boss,l===2)
  }
  const unassisted=await page.evaluate(()=>{window.sim.init('ride',0);return window.sim.drive(1800,false)})
  assert.equal(unassisted.win,false)
  const wipe=await page.evaluate(()=>{window.sim.init('defense',2,0);return window.sim.defend([[0,7]])})
  assert.equal(wipe.win,false);assert.equal(wipe.budget,0)
  assert.deepEqual(errors,[])
  console.log('Campaign and loss checks passed.')
}finally{
  await browser.close()
  await server.close()
}
