import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import {lines} from '../src/bingo.js'

const server=await createServer({server:{port:3195,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:1366,height:800}})
  const errors=[]
  p.on('pageerror',err=>errors.push(err.message))
  p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  await p.addInitScript(()=>localStorage.setItem('rg1.bingo',JSON.stringify(Array.from({length:25},(_,i)=>i))))
  await p.route('**/src/main.js*',async route=>{
    const response=await route.fetch()
    const body=(await response.text()).replaceAll('requestAnimationFrame(frame)','window.drawFrame=frame')+'\nwindow.audioTest=sound'
    await route.fulfill({response,body})
  })
  await p.goto(server.resolvedUrls.local[0])
  await p.click('#bingo')
  assert.equal(await p.locator('.marked').count(),0)
  assert.equal(await p.locator('.grid>div').count(),25)
  await p.click('.dismiss')
  const rows=await p.evaluate(async()=>{
    const audio=window.audioTest
    const {nextLine}=await import('/src/story.js')
    await audio.voiceReady
    const seen=[],timeline=[]
    if(Object.keys(audio.cues).length!==25)throw new Error('Grille de répliques incomplète')
    for(let n=0;n<25;n++){
      const {text}=nextLine()
      seen.push(text)
      if(audio.cues[text]?.length!==5)throw new Error('Distribution incomplète pour '+text)
      for(let v=0;v<5;v++){
        const [start,len]=audio.cues[text][v]
        if(!Number.isFinite(start+len)||start<0||len<.5||start+len>audio.voices.duration+.02)throw new Error('Repère audio incorrect')
        timeline.push([start,len])
        const samples=audio.voices.getChannelData(0).subarray(start*audio.voices.sampleRate,(start+len)*audio.voices.sampleRate)
        if(!samples.some(s=>Math.abs(s)>.1))throw new Error('Prise silencieuse')
        audio.stopVoice()
        const duration=audio.speak(text,v)
        if(audio.voice?.buffer!==audio.voices||Math.abs(duration*audio.voice.playbackRate.value-len)>.001)throw new Error(text)
      }
    }
    audio.stopVoice()
    timeline.sort((a,b)=>a[0]-b[0])
    let previousEnd=0
    for(const [start,len] of timeline){
      if(Math.abs(start-previousEnd)>.001)throw new Error('Décalage entre deux prises')
      previousEnd=start+len
    }
    if(Math.abs(audio.voices.duration-previousEnd)>.08)throw new Error('Durée de la banque incorrecte')
    return seen
  })
  assert.deepEqual(rows.sort(),[...lines].sort())
  await p.reload()
  await p.click('#bingo')
  assert.equal(await p.locator('.marked').count(),25)
  await p.locator('.grid button').nth(18).click()
  await p.waitForFunction(()=>window.audioTest.replayPlayer)
  assert.match(await p.textContent('.cardReadout blockquote'),/Comment vivre/)
  const names=['Bernard','Chantal','Monique','Gérard','Marcel']
  const choices=p.locator('.cardVoices button')
  assert.equal(await choices.count(),names.length)
  for(const [i,name] of names.entries()){
    await choices.nth(i).click()
    await p.waitForFunction(()=>window.audioTest.replayPlayer)
    assert.equal(await p.textContent('.cardReadout strong'),name+' au micro')
  }
  if(process.env.CAPTURES)await p.screenshot({path:process.env.CAPTURES+'/bingo.jpg',quality:94})
  await p.click('.dismiss')
  assert.equal(await p.evaluate(()=>!!window.audioTest.replayPlayer),false)
  const pauseReplay=await p.evaluate(async()=>{
    const audio=window.audioTest
    audio.pause(true)
    const duration=await audio.replay('Voleurs !',1)
    const frozen=audio.paused&&audio.ctx.state==='suspended'
    audio.endReplay();audio.pause(false)
    return frozen&&duration>.6
  })
  assert.equal(pauseReplay,true)
  await p.click('#play')
  await p.click('.actions .link')
  await p.click('[data-jump="2"]')
  await p.getByText('Affronter le boss directement',{exact:true}).click()
  assert.match(await p.textContent('#heading'),/Monique des Glaces/)
  assert.equal(await p.evaluate(()=>localStorage.getItem('rg1.progress')),null)
  assert.deepEqual(errors,[])
  console.log('25 new bingo entries, 125 decoded voice cues, menu and paused playback, direct duel passed.')
}finally{
  await browser.close()
  await server.close()
}
