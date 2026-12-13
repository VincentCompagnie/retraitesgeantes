import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'

// Contract test for the campaign. Exercise the real menus, storage, Web Audio,
// scene initialization and input handlers without rasterizing each game. Each individual game's victory is tested separately.
const server=await createServer({server:{port:3197,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:960,height:540}})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  p.on('console',e=>{if(e.type()==='error')console.error(e.text().slice(0,200))})
  p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await p.route('**/src/main.js*',async route=>{
    const response=await route.fetch()
    const body=(await response.text()).replaceAll('requestAnimationFrame(frame)','window.drawFrame=frame').replaceAll('game.render()','void 0')+
      '\nwindow.finishPhase=(payload)=>end(true,payload); window.audioState=()=>[sound.track?.name,sound.scene?.mode,sound.track?.player.buffer.duration]'
    await route.fulfill({response,body})
  })
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('rg1.progress')))
  await p.goto(server.resolvedUrls.local[0])
  await p.click('#play')
  const wins=[
    ['ride',{delivered:12,perfect:6,bonus:45,streak:3}],
    ['defense',{budget:90,calm:11,cuts:[],boss:false}],
    ['boss',{duel:true,hits:17,dodges:4,duelBonus:935}],
    ['downhill',{chaseBonus:438,starsCaught:12,crashes:1}],
    ['dance',{danceBonus:812,danceHits:33,danceTotal:40,danceCombo:12}],
    ['terminal',{trains:8,railBonus:1337,missed:0}],
    ['loto',{lotoBonus:721}],['buffet',{buffetBonus:668}],
    ['boss',{duel:true,hits:19,dodges:2,duelBonus:777}],
    ['valises',{valisesBonus:952}],
    ['boss',{duel:true,hits:18,dodges:3,duelBonus:757}]
  ]
  for(const [i,[phase,result]] of wins.entries()){
    if(i===6||i===9){
      await p.click('.cta')
      assert.equal((await saved()).level,i===6?1:2)
    }
    if(i>=2){
      assert.equal((await saved()).phase,phase)
      await p.reload()
      await p.click('#continue')
    }
    await p.click('.cta')
    await p.locator('#hud.'+phase).waitFor({state:'visible'})
    await p.waitForFunction(mode=>window.audioState()[1]===mode&&window.audioState()[2]>0,phase,{timeout:35000})
    const t=await p.evaluate(()=>{window.drawFrame(performance.now()+20);return window.audioState()[2]})
    if(phase==='dance')assert.ok(Math.abs(t-64*60/108)<.04)
    const snapshot=await saved()
    assert.equal(snapshot.phase,phase)
    await p.click('#pause')
    await p.click('.cta')
    assert.deepEqual(await saved(),snapshot)
    await p.evaluate(win=>window.finishPhase(win),result)
    assert.doesNotMatch(await p.textContent('#panel'),/undefined|NaN|interrompu/)
    console.log(i+1,phase,'→',await p.textContent('#heading'))
  }
  assert.equal(await saved(),null)
  assert.match(await p.textContent('#heading'),/Tournée générale/)
  const score=await p.evaluate(()=>JSON.parse(localStorage.getItem('rg1.best')))
  assert.equal(score,1200+45+900+275+935+438+812+1337+721+668+777+952+757)
  assert.deepEqual(errors,[])
  console.log('All 11 challenges, save / reload, scoring and soundtracks passed.',score)
}finally{
  await browser.close()
  await server.close()
}
