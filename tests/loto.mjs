import {chromium} from 'playwright'
import {createServer} from 'vite'
import {existsSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const server=await createServer({server:{port:3231,host:'127.0.0.1',hmr:false}})
await server.listen()
let browser
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
 const page=await browser.newPage({viewport:{width:1440,height:810},hasTouch:true,reducedMotion:process.env.CAPTURES?'no-preference':'reduce'})
 page.setDefaultTimeout(4500)
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 page.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
 await page.goto(server.resolvedUrls.local[0])
 await page.evaluate(async()=>{
   const {createLoto}=await import('/src/loto.js')
   document.querySelector('#home').hidden=document.querySelector('#veil').hidden=true
   const hud=document.querySelector('#hud')
   document.querySelector('#pause').hidden=hud.hidden=false
   hud.className='loto'
   document.body.className='playing loto'
   let game
   window.startLoto=()=>{
     game?.dispose()
     window.result=null
     game=createLoto({hud,level:1,keys:new Set(),settings:{motion:true},say(){},rumble(){},sound:{play(){}},end(win,stats){window.result={...stats,win}}})
     game.resize()
     window.lotoTest=game
   }
   window.startLoto()
 })
 const capture=async name=>{
   if(!process.env.CAPTURES)return
   await page.evaluate(()=>document.fonts.ready)
   await page.waitForTimeout(770)
   await page.screenshot({path:join(process.env.CAPTURES,'loto-'+name+'.jpg'),quality:92})
 }
 const resize=async(width,height)=>{
   await page.setViewportSize({width,height})
   await page.evaluate(()=>window.lotoTest.resize())
 }
 const tapSpot=name=>page.tap('[data-spot="'+name+'"]')
 const play=action=>page.tap('[data-play="'+action+'"]')
 const hint=()=>page.tap('[data-lt=hint]')
 const step=n=>page.evaluate(n=>window.lotoTest.update(n),n)
 const read=()=>page.evaluate(()=>window.result)
 const solve=async size=>{
   await capture(size)
   const fits=await page.evaluate(()=>{
     const edge=document.querySelector('.ltBottom').getBoundingClientRect().top
     return [...document.querySelectorAll('[data-spot]>span')].every(el=>{
       const {left,right,bottom}=el.getBoundingClientRect()
       return left>=0&&right<=innerWidth&&bottom<=edge
     })
   })
   assert.ok(fits,'Les étiquettes doivent laisser les commandes accessibles sur '+size)
   await tapSpot('exit')
   assert.match(await page.textContent('.ltAdvice'),/verrouillée/)
   await tapSpot('safe')
   assert.equal(await page.locator('.ltLocked').count(),1)
   await page.tap('[data-lt=back]')
   await step(7)
   await page.evaluate(()=>window.lotoTest.handle('Space'))
   assert.equal(await page.locator('[data-spot]:visible').count(),0)
   await play('spin')
   assert.equal(await page.evaluate(()=>{
     window.lotoTest.handle('ArrowRight')
     window.lotoTest.handle('ArrowRight')
     return document.activeElement.dataset.play
   }),'ball1')
   await capture(size+'-balls')
   const balls=(await page.locator('.ltDraw b').allTextContents()).map(Number)
   const pair=balls.filter(n=>balls.includes(50-n))
   assert.equal(pair.length,2)
   for(const n of pair)await play('ball'+balls.indexOf(n))
   await tapSpot('card')
   await step(12)
   await capture(size+'-ticket')
   const ticket=(await page.locator('.ltTicket button').allTextContents()).map(Number)
   const drawn=(await page.locator('.ltDrawn b').allTextContents()).map(Number)
   const line=[0,5,10].map(i=>ticket.slice(i,i+5)).find(row=>row.every(n=>drawn.includes(n)))
   assert.equal(line?.length,5)
   await play('cell'+ticket.find(n=>!drawn.includes(n)))
   assert.match(await page.textContent('.ltAdvice'),/tirage/)
   for(const n of line)await play('cell'+n)
   await tapSpot('wire')
   await step(18)
   await hint()
   assert.match(await page.textContent('.ltAdvice'),/zigzag/)
   await capture(size+'-wire')
   for(let i=0;i<6;i++){
     await hint()
     const target=await page.getAttribute('.ltGuide','data-play')
     const times=Number((await page.textContent('.ltAdvice')).match(/(\d+) fois/)[1])
     for(let j=0;j<times;j++)await play(target)
   }
   await step(14)
   const digits=await page.locator('.ltNotes b').allTextContents()
   assert.equal(new Set(digits).size,3)
   await tapSpot('safe')
   await capture(size+'-code')
   await page.evaluate(()=>{window.lotoTest.handle('Digit5');window.lotoTest.handle('Backspace')})
   for(const n of digits)await play('digit'+n)
   await play('take')
   await tapSpot('exit')
   await step(2)
   const result=await read()
   assert.equal(result?.win,true)
   assert.ok(result.lotoBonus>0&&result.lotoBonus<=1600)
   console.log(size,result)
 }
 await step(121)
 assert.deepEqual(await read(),{lotoBonus:0,win:false})
 for(const [w,h,name] of [[1440,810,'desktop'],[390,844,'phone'],[667,375,'wide'],[320,568,'small']]){
   await resize(w,h)
   await page.evaluate(()=>window.startLoto())
   await solve(name)
 }
 await page.evaluate(()=>window.lotoTest.dispose())
 assert.deepEqual(errors,[])
}finally{
 await browser?.close()
 await server.close()
}
