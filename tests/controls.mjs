import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
const server=await createServer({server:{port:3192,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try {
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  const errors=[]
  page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
  page.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  // Stop the RAF loop between inputs. Draw just the observed frames on the
  // software GPU. Scene updates and browser controls run normally.
  await page.route('**/src/main.js*',async route=>{
    const response=await route.fetch()
    const body=(await response.text())
      .replaceAll('requestAnimationFrame(frame)','window.drawFrame=frame')
      .replace('game.update(dt);game.render()', 'game.update(dt);if(window.visual) game.render()')
    await route.fulfill({response,body})
  })
  await page.goto(server.resolvedUrls.local[0])
  const advance=async (frames,play=false)=>page.evaluate(({frames,play})=>{
    window.now=Math.max(window.now||0,performance.now()+300)
    for(let i=0;i<frames;i++){
      if(play&&i%3===0){
        window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}))
        window.dispatchEvent(new KeyboardEvent('keyup',{code:'Space'}))
      }
      window.visual=false
      window.drawFrame(window.now+=100)
    }
  },{frames,play})
  const capture=async (name)=>{
    if(!process.env.CAPTURES)return
    await page.evaluate(()=>{window.visual=true;window.drawFrame(window.now+=20)})
    await page.waitForTimeout(140)
    await page.screenshot({path:process.env.CAPTURES+'/'+name+'.jpg',quality:94})
  }
  await page.tap('#guide')
  await page.tap('.dismiss')
  await page.tap('#play')
  await page.tap('.cta')
  await page.locator('.intro').waitFor()
  await advance(12);await capture('vertical-chase')
  await page.tap('.intro')
  await advance(15)
  await page.tap('[data-key="Space"]');await advance(5)
  assert.equal(await page.textContent('#delivered'),'1 / 12')
  await capture('mobile-game')
  await page.tap('#pause')
  await page.tap('.actions .link:nth-child(3)')
  assert.equal(await page.locator('.marked').count(),1)
  await page.tap('.dismiss');await page.tap('.cta')
  await page.setViewportSize({width:1280,height:720})
  await page.keyboard.down('ArrowRight')
  await advance(370,true)
  await page.keyboard.up('ArrowRight')
  assert.match(await page.textContent('#heading'),/assiégée/)
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('rg1.progress')))
  assert.equal((await saved()).phase,'defense')
  await page.click('.actions .link')
  await page.reload()
  await page.click('#continue')
  await page.locator('#treasury').waitFor()
  await page.click('.stand:nth-child(2)');await page.click('.pad:nth-child(2)')
  await page.click('.stand:nth-child(1)');await page.click('.pad:nth-child(3)')
  await page.click('.stand:nth-child(3)');await page.click('.pad:nth-child(6)')
  await page.click('#launch')
  await advance(78);await capture('td-game')
  await page.click('#bell');assert.equal(await page.isDisabled('#bell'),true)
  await advance(2);assert.equal(await page.isDisabled('#bell'),true)
  await page.click('#launch')
  await advance(230)
  assert.match(await page.textContent('#launch'),/suivante/)
  await page.locator('.pad').nth(1).click()
  await page.click('#launch');await advance(430)
  assert.match(await page.textContent('#heading'),/sauvée/)
  const state=await saved()
  assert.equal(state.level,1)
  assert.equal(state.reports.length,1)
  assert.equal(state.phase,'ride')
  await page.click('.cta');assert.match(await page.textContent('#heading'),/Pont-l/)
  await page.click('.dismiss');assert.equal(await page.isVisible('#home'),true)
  assert.deepEqual(errors,[])
  console.log('Touch and keyboard delivery, pause, bingo, defense, upgrade and level transition passed.')
}finally{
  await browser.close()
  await server.close()
}
