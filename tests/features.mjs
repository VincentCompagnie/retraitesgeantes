import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync, statSync } from 'node:fs'
import assert from 'node:assert/strict'
const server=await createServer({server:{port:3193,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1152,height:648}})
  page.setDefaultTimeout(45000)
  const errors=[]
  page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
  page.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await page.addInitScript(()=>{
    window.rumbles=[]
    const gp=window.gp={connected:true,axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0})),
      vibrationActuator:{async playEffect(_,opt){window.rumbles.push(opt.duration)}}}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[gp]})
  })
  // Run the real gamepad polling code with reproducible timestamps.
  await page.route('**/src/main.js*',async route=>{
    const response=await route.fetch()
    const body=(await response.text())
      .replaceAll('requestAnimationFrame(frame)','window.drawFrame=frame')
      .replace('game.update(dt);game.render()', 'game.update(dt)')
    await route.fulfill({response,body})
  })
  const press=async (button,count=1,axis=0)=>page.evaluate(({button,count,axis})=>{
    window.ts=Math.max(window.ts||0,performance.now()+300)
    const gp=window.gp
    gp.axes[0]=axis
    gp.buttons[button].pressed=true
    for(let i=0;i<count;i++)window.drawFrame(window.ts+=100)
    gp.axes[0]=0
    gp.buttons[button].pressed=false
    window.drawFrame(window.ts+=100)
  },{button,count,axis})
  await page.goto(server.resolvedUrls.local[0])
  await page.click('#settings')
  await page.click('[data-quality="performance"]')
  await page.locator('[data-mix="music"]').press('ArrowLeft')
  await page.click('.cta')
  await page.click('#play')
  await page.click('.actions .link')
  await page.click('[data-jump="2"]')
  assert.equal(await page.textContent('#heading'),'Chamonix')
  await page.click('.dismiss');await page.click('.dismiss')
  await page.reload()
  await page.locator('#play').waitFor()
  const preferences=await page.evaluate(()=>JSON.parse(localStorage.getItem('rg1.options')))
  assert.equal(preferences.music,.95)
  assert.equal(preferences.quality,'performance')
  await press(0)
  assert.match(await page.textContent('#heading'),/Saint-Rémy/)
  await press(0)
  await page.locator('.intro').waitFor()
  await press(0)
  await press(7,4,.45)
  await press(0,30)
  assert.equal(await page.textContent('#delivered'),'1 / 12')
  assert.ok(await page.evaluate(()=>window.rumbles.includes(70)))
  await press(9)
  assert.equal(await page.textContent('#heading'),'Pause')
  await page.getByText('Mode photo',{exact:true}).click()
  await page.keyboard.press('ArrowLeft')
  await page.click('#closer')
  const [download]=await Promise.all([page.waitForEvent('download'),page.click('#capture')])
  assert.match(download.suggestedFilename(),/^Retraites-Geantes-\d+\.jpg$/)
  assert.ok(statSync(await download.path()).size>10000)
  if(process.env.CAPTURES)await download.saveAs(process.env.CAPTURES+'/mode-photo.jpg')
  await press(1)
  assert.equal(await page.textContent('#heading'),'Pause')
  await page.getByText('Menu principal',{exact:true}).click()
  const progress=await page.evaluate(()=>localStorage.getItem('rg1.progress'))
  assert.equal(JSON.parse(progress).phase,'ride')
  await page.click('#play');await page.click('.actions .link')
  await page.click('[data-jump="1"]');await page.click('.cta')
  await page.locator('.intro').waitFor()
  await press(9)
  await page.getByText('Menu principal',{exact:true}).click()
  assert.equal(await page.evaluate(()=>localStorage.getItem('rg1.progress')),progress)
  await page.reload()
  await page.click('#continue')
  assert.match(await page.textContent('#heading'),/Saint-Rémy/)
  assert.deepEqual(errors,[])
  console.log('Settings, free play, simulated gamepad, JPEG capture and campaign save passed.')
}finally{
  await browser.close()
  await server.close()
}
