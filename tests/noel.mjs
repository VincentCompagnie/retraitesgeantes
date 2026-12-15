import {chromium} from 'playwright'
import {createServer} from 'vite'
import {existsSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const server=await createServer({root:'mon-colis-de-noel',server:{host:'127.0.0.1',port:3388,hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  const p=await browser.newPage({viewport:{width:1280,height:720},hasTouch:true})
  const errors=[]
  p.setDefaultTimeout(75000)
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.message,err.stack?.slice(0,200))})
  p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,240))})
  // Advance a deterministic clock without rasterising thousands of redundant
  // frames on the software GPU. Use real controls, scenes, sounds and pickups.
  await p.route('**/noel.js*',async route=>{
    const response=await route.fetch()
    const body=(await response.text())
      .replaceAll('requestAnimationFrame(frame)','window.drawFrame=frame')
      .replace("engine.render(scene,camera,bodyTime,stage.boostLevel||0)","void 0")+`
      window.busy=()=>transition
      window.snap=()=>engine.render(scene,camera,bodyTime,stage.boostLevel||0)
      window.advance=t=>{
        for(let i=0;i<Math.round(30*t)&&!transition&&!dialog;i++){
          clockStart=last-time*1000
          frame(last+1000/30)
        }
        return mode
      }
      window.soundState=async()=>{await sound.init();return (await sound.ready()).map(b=>b.duration)}
      window.said=()=>current?.text
      `
    await route.fulfill({response,body})
  })
  const advance=seconds=>p.evaluate(s=>window.advance(s),seconds)
  const wait=mode=>p.waitForFunction(k=>document.body.dataset.mode===k&&!window.busy(),mode)
  const cap=async name=>{
    if(!process.env.CAPTURES)return
    await p.evaluate(()=>window.snap())
    await p.screenshot({path:join(process.env.CAPTURES,name+'.jpg'),quality:95})
    console.log(name)
  }
  await p.goto(server.resolvedUrls.local[0])
  await wait('home')
  await cap('accueil')
  for(const [width,height] of [[320,568],[390,844],[720,360],[1024,768],[1280,720]]){
    await p.setViewportSize({width,height})
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#accueil button, #tools button:not([hidden]), #ba')].filter(el=>{
      const r=el.getBoundingClientRect()
      return r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight||!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    }).map(el=>el.id)),[],width+'×'+height)
    if(width===390)await cap('accueil-mobile')
  }
  assert.equal(await p.getAttribute('#ba','href'),'./bande-annonce.html')
  await p.click('#radio')
  assert.match(await p.textContent('.radioText'),/retraités/)
  await p.click('#next')
  assert.match(await p.textContent('.radioText'),/foie gras/)
  await p.click('#x')
  const [dialogue,score]=await p.evaluate(()=>window.soundState())
  assert(dialogue>170&&Math.abs(score-30)<.2)
  await p.click('#start')
  await wait('intro')
  await advance(2.03);await cap('colis')
  await advance(2.63);await cap('vin')
  await advance(11.25);await cap('foie-gras')
  assert.match(await p.textContent('#voice'),/foie gras/)
  await p.click('#pause')
  await advance(1)
  await p.click('#resume')
  await advance(3.2);await cap('colere')
  await advance(11.1)
  await wait('play')
  await advance(1.05);await cap('bonbons')
  await p.keyboard.down('ArrowLeft')
  await advance(.48)
  await p.keyboard.up('ArrowLeft')
  await p.tap('#vacuum')
  await advance(1.65);await cap('aspiration')
  await p.mouse.click(640,350)
  await advance(3.84);await cap('direct')
  const progress=async()=>Number(await p.textContent('#score'))
  assert(await progress()>0)
  await p.tap('#pause')
  const old=await progress();await advance(12);assert.equal(await progress(),old)
  await p.tap('#resume')
  await p.keyboard.down('Space')
  for(const [target,name] of [[17,'buffet'],[48,'boule'],[70,'ville'],[85,'tours'],[90,'monuments']]){
    for(let n=0;n<150&&await progress()<target;n++)await advance(1)
    assert(await progress()>=target)
    if(target<90)await cap(name)
    console.log(target,await p.textContent('#timer'))
  }
  await p.keyboard.up('Space')
  await advance(1)
  await wait('earth')
  await advance(6.7);await cap('france')
  await advance(5.65);await wait('win')
  await cap('resultat')
  assert(await p.evaluate(()=>Number(localStorage.getItem('colis1.best'))>0))
  await p.click('#retour');await wait('home')
  await p.setViewportSize({width:390,height:844})
  await p.tap('#direct');await wait('play')
  await advance(1.17);await cap('rue-mobile')
  await p.keyboard.press('Space');await advance(.1);assert.equal(await p.textContent('#vacuum span'),'Miam !')
  await p.tap('#pause')
  await p.tap('#backHome');await wait('home')
  await p.tap('#start');await wait('intro')
  await advance(15.85);await cap('foie-mobile')
  await p.tap('#skip');await wait('play')
  assert.deepEqual(errors,[])
  console.log('Christmas DLC: audio, menu, full cinematic, portrait, controls, 90 bites, Earth, record, restart and skip passed')
}finally{await browser.close();await server.close()}
