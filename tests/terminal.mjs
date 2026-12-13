import {chromium} from 'playwright'
import {createServer} from 'vite'
import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const server=await createServer({server:{port:3416,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)})
try{
 const page=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true})
 const errors=[]
 page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.route('**/src/main.js*',route=>route.fulfill({contentType:'text/javascript',body:`
 import '/src/style.css'
 import '/src/game.css'
 import '/src/interface.css'
 import {createTerminal} from '/src/terminal.js'
 import {portrait} from '/src/story.js'
 const hud=document.querySelector('#hud')
 document.querySelector('#home').hidden=document.querySelector('#settings').hidden=true
 document.querySelector('#pause').hidden=hud.hidden=false
 document.body.className='playing terminal'
 window.start=level=>{
   window.game?.dispose()
   window.result=null
   window.calls=0
   hud.className='terminal'
   window.game=createTerminal({hud,level,settings:{motion:true},keys:new Set(),sound:{play(){}},say(type){
     const el=document.querySelector('#dialogue')
     el.innerHTML=portrait(type)+'<div><strong>Monique</strong><span>« Pourquoi êtes-vous obsédés par nos retraites ? Vous êtes fâché avec vos parents ? »</span></div>'
     el.hidden=false
   },end(win,report){window.result={win,...report};window.calls++}})
   game.render()
 }
 window.addEventListener('keydown',e=>{e.preventDefault();game.handle(e.code)})
 window.advance=n=>{for(let k=0;k<n;k++)game.update(.05)}
 window.ticket=()=>({...document.querySelector('.railTicket').dataset})
 `}))
 await page.goto(server.resolvedUrls.local[0])
 await page.waitForFunction(()=>window.start)
 await page.evaluate(async()=>document.fonts.ready)
 const snap=async (name,w=1366,h=768)=>{
   if(!process.env.CAPTURES)return
   await page.setViewportSize({width:w,height:h})
   await page.evaluate(()=>{game.resize();game.render()})
   await page.waitForTimeout(140)
   await page.screenshot({path:process.env.CAPTURES+'/rail-'+name+'.jpg',quality:94})
 }
 for(const level of [0,1,2]){
   await page.evaluate(level=>{start(level);advance(31)},level)
   await snap('city'+level)
   await page.evaluate(()=>{advance(88)})
   await snap('phone'+level,390,844)
   if(level===2){
     await snap('small',320,568)
     await snap('landscape',700,355)
     await snap('tablet',768,1024)
     await snap('desktop')
   }
   await page.evaluate(level=>start(level),level)
   assert.equal(await page.locator('.railToggle').count(),level+1)
   await page.tap('[data-switch="1"]')
   assert.notEqual((await page.evaluate(()=>ticket())).route,'A')
   await page.keyboard.press('Space')
   assert.equal((await page.evaluate(()=>ticket())).route,'A')
   await page.evaluate(()=>advance(90))
   await page.keyboard.press('Digit1')
   assert.equal((await page.evaluate(()=>ticket())).route,'A')
   await page.evaluate(level=>start(level),level)
   const result=await page.evaluate(level=>{
    for(let i=0;i<1100&&!window.result;i++){
      const {target,route}=ticket()
      if(target!==route){
        const index='ABCD'.indexOf(target)
        const branch=level<2?Math.min(1,index):index>>1
        const lever=level===1?1:branch+1
        const bits=[branch]
        if(level>0)bits[lever]=level===1?index-1:index%2
        for(let j=0;j<bits.length;j++){
          if(bits[j]===undefined||bits[j]<0)continue
          const b=document.querySelector('[data-switch="'+(j+1)+'"]')
          if(b.getAttribute('aria-pressed')!==String(!!bits[j]))game.handle('Digit'+(j+1))
        }
      }
      game.update(.05)
    }
    game.suspendMeter();game.render()
    advance(100)
    return {...window.result,calls:window.calls}
   },level)
   assert.deepEqual(result,{win:true,trains:8+level,missed:0,railBonus:1350+level*200,calls:1})
   const idle=await page.evaluate(level=>{start(level);advance(1250);game.render();return window.result},level)
   assert.equal(idle.win,false)
   assert.equal(idle.missed,3)
   console.log('TER',level+1,result,idle)
 }
 assert.deepEqual(errors,[])
}finally{
 await browser.close()
 await server.close()
}
