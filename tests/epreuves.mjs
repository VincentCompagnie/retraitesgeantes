import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'

const server=await createServer({server:{port:3218,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:1440,height:810},hasTouch:true})
  const errors=[]
  p.setDefaultTimeout(45000)
  p.on('pageerror',err=>errors.push(err.message))
  p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await p.addInitScript(()=>{
    const gp=window.gp={connected:true,axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[gp]})
    localStorage.setItem('rg1.options',JSON.stringify({quality:'performance',motion:false}))
  })
  // Initialize real levels without GPU rasterization. Drive the menu with deterministic pad buttons.
  await p.route('**/src/main.js*',async route=>{
    const response=await route.fetch()
    const body=(await response.text()).replaceAll('requestAnimationFrame(frame)','window.drawFrame=frame').replaceAll('game.render()','void 0')+
      '\nwindow.statusOfRun=()=>[mode,level,single,soloPhase,delivered];window.finishRound=(win,r)=>end(win,r)'
    await route.fulfill({response,body})
  })
  const press=b=>p.evaluate(b=>{
    window.gp.buttons[b].pressed=true;window.drawFrame(performance.now())
    window.gp.buttons[b].pressed=false;window.drawFrame(performance.now()+20)
  },b)
  const capture=async name=>{
    if(process.env.CAPTURES)await p.screenshot({path:process.env.CAPTURES+'/'+name+'.jpg',quality:94})
  }
  await p.goto(server.resolvedUrls.local[0])
  await p.evaluate(()=>document.fonts.ready)
  await capture('accueil')
  await press(13)
  assert.equal(await p.evaluate(()=>document.activeElement.id),'challenges')
  await press(0)
  await p.locator('.challengeCard').last().waitFor()
  await p.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())))
  assert.equal(await p.locator('.challengeCard').count(),12)
  await press(15)
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.challenge),'defense')
  await capture('epreuves')
  await press(1)
  await p.click('#challenges')
  await p.keyboard.press('ArrowDown')
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.challenge),'dance')
  await p.keyboard.press('Escape')
  const progress=JSON.stringify({level:0,reports:[],phase:'ride'})
  await p.evaluate(v=>localStorage.setItem('rg1.progress',v),progress)
  await p.reload()
  await p.evaluate(()=>document.fonts.ready)
  for(const [width,height] of [[320,568],[390,844],[600,950],[740,360],[842,390],[1024,768],[1440,810]]){
    await p.setViewportSize({width,height})
    const hidden=await p.evaluate(()=>[...document.querySelectorAll('#home nav>*')].filter(el=>{
      const r=el.getBoundingClientRect()
      return r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth||!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    }).map(el=>el.id))
    assert.deepEqual(hidden,[],width+'×'+height)
    if(width===390)await capture('accueil-portrait')
    await p.tap('#challenges')
    if(width===390)await capture('epreuves-portrait')
    assert(await p.locator('.challengeGrid').evaluate(g=>g.scrollWidth<=g.clientWidth+1))
    await p.tap('.dismiss')
  }
  const state=()=>p.evaluate(()=>localStorage.getItem('rg1.progress'))
  await p.click('#challenges')
  for(const [i,key] of ['ride','defense','boss0','downhill','dance','terminal','loto','buffet','boss1','valises','hyper','boss2'].entries()){
    const mode=key.startsWith('boss')?'boss':key
    if(key==='hyper')await p.setViewportSize({width:390,height:844})
    await p.tap('[data-challenge="'+key+'"]')
    await p.locator('#hud.'+mode).waitFor({state:'visible'})
    const status=await p.evaluate(()=>window.statusOfRun())
    assert.deepEqual(status,[mode,i<6?0:i<9?1:2,true,true,mode==='defense'?12:0])
    if(key==='hyper'){
      await p.click('#pause')
    }else{
      await p.evaluate(()=>window.finishRound(true,{delivered:12,perfect:6,bonus:30,budget:90,cuts:[],calm:10,dodges:5,hits:15,duelBonus:200,starsCaught:2,metres:420,danceCombo:5,danceHits:4,danceTotal:10,trains:7,missed:1}))
      assert.doesNotMatch(await p.textContent('#panel'),/undefined|NaN|interrompu/)
    }
    await p.locator('#panel').getByRole('button',{name:'Choisir une épreuve'}).click()
    assert.equal(await state(),progress)
    assert.equal(await p.evaluate(()=>document.activeElement.dataset.challenge),key)
  }
  await p.tap('.dismiss')
  await p.tap('#continue')
  assert.match(await p.textContent('#heading'),/Saint-Rémy/)
  assert.deepEqual(errors,[])
  console.log('All 12 direct starts, standalone results, resume, gamepad, keyboard and touch passed')
}finally{
  await browser.close()
  await server.close()
}
