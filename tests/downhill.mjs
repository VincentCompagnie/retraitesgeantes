import { chromium } from 'playwright'
import { createServer } from 'vite'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const server=await createServer({server:{port:3196,host:'127.0.0.1',hmr:false}})
await server.listen()
let browser
const errors=[]

async function load(viewport,mobile=false){
  const p=await browser.newPage({viewport,isMobile:mobile,hasTouch:mobile})
  p.on('pageerror',err=>errors.push(err.message))
  p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
  // Keep the real HUD, renderer and controls. The campaign's main loop is
  // replaced so only the requested moments are drawn on software WebGL.
  await p.route('**/src/main.js*',route=>route.fulfill({
    contentType:'text/javascript',
    body:"import '/src/style.css'; import '/src/game.css'; import '/src/interface.css'"
  }))
  await p.goto(server.resolvedUrls.local[0])
  await p.evaluate(async()=>{
    const [{initialize},{createDownhill,downhillCourse},{personas,portrait},{lines}]=await Promise.all([
      import('/src/render.js'),import('/src/downhill.js'),import('/src/story.js'),import('/src/bingo.js')
    ])
    await initialize()
    const $=selector=>document.querySelector(selector)
    const hud=$('#hud')
    $('#home').hidden=$('#veil').hidden=true
    $('#pause').hidden=hud.hidden=false
    document.body.className='playing downhill'
    const keys=new Set()
    let game,course,ticks,report,nextJump,voice,quotes,steers
    window.addEventListener('keydown',e=>{keys.add(e.code);if(!e.repeat)game.handle(e.code)})
    window.addEventListener('keyup',e=>keys.delete(e.code))
    function press(code){
      for(const type of ['keydown','keyup'])window.dispatchEvent(new KeyboardEvent(type,{code}))
    }
    const selected=()=>Array.from($('.escapeCells').children).indexOf($('.escapeCells .chosen'))
    function drive(){
      if($('.escapeNext').hidden)return
      const cells=Array.from($('.escapeCells').children)
      const lane=selected()
      if(cells.length!==3||lane<0)throw new Error('Missing lane preview')
      // Use only the three visible hints and the countdown bar. Choose a star
      // or springboard if available, otherwise jump over the next barrier.
      const star=cells.findIndex(c=>c.classList.contains('cellS'))
      const target=star>=0?star:cells.findIndex(c=>c.classList.contains('cellR'))
      if(target>=0){
        if(target!==lane){press(target<lane?'ArrowLeft':'ArrowRight');steers++}
      }else if(ticks>nextJump&&parseFloat($('.escapeTime').style.transform.split('(')[1])<.217){
        press('Space')
        nextJump=ticks+23
      }
    }
    window.race={
      start(level){
        game?.dispose()
        course=downhillCourse(level)
        report=null;ticks=voice=quotes=steers=nextJump=0;keys.clear()
        hud.innerHTML='';hud.className='downhill'
        game=createDownhill({
          hud,level,keys,pad:{active:false,x:0},settings:{motion:true,quality:'cinema'},
          sound:{play(){},ride(){}},rumble(){},
          say(type){
            const dialogue=$('#dialogue'),text=lines[[1,9,21,0,20][quotes++%5]]
            dialogue.innerHTML=portrait(type)+'<div><strong>'+personas[type][0]+'</strong><span>« '+text+' »</span></div>'
            dialogue.hidden=false;voice=30*(Math.max(2.1,text.length/16)+.2)
          },
          end(win,result){report={...result,win,seconds:ticks/30,quotes,steers}}
        })
        game.resize()
        return {length:course.length,rows:course.rows.length}
      },
      advance(frames,playing,stopRow){
        const stop=stopRow===undefined?Infinity:course.rows[stopRow].z-1.6
        for(let i=0;i<frames&&!report&&game.hero.root.position.z<stop;i++){
          if(playing)drive()
          if(voice>0&&--voice<=0)$('#dialogue').hidden=true
          game.update(1/30);ticks++
        }
        return report
      },
      status(){
        const pos=game.hero.root.position
        return {lane:selected(),height:pos.y-course.y(pos.z),buttons:$('.touch').getBoundingClientRect().width}
      },
      resize(){game.resize()},
      draw(){game.render()},
      dispose(){game.dispose()}
    }
  })
  return p
}

async function capture(p,name){
  if(!process.env.CAPTURES)return
  await p.evaluate(async()=>{await document.fonts.ready;window.race.draw()})
  await p.waitForTimeout(230)
  await p.screenshot({path:join(process.env.CAPTURES,name+'.jpg'),quality:94})
}
const start=(p,n)=>p.evaluate(n=>window.race.start(n),n)
const advance=(p,frames,play,stopRow)=>p.evaluate(args=>window.race.advance(...args),[frames,play,stopRow])

try{
  browser=await chromium.launch({
    executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),
    args:['--enable-unsafe-swiftshader']
  })
  const desktop=await load({width:1440,height:810})
  for(const level of [0,1,2]){
    const label='downhill-'+(level+1)
    const {length}=await start(desktop,level)
    assert.equal(length,[420,510,600][level])
    const idle=await advance(desktop,30*90,false)
    assert.equal(idle?.win,false,label+' should catch an idle rider')
    assert.ok(idle.crashes>0&&idle.metres<length)
    await start(desktop,level)
    assert.equal(await advance(desktop,30*40,true,[1,4,8][level]),null)
    await capture(desktop,label)
    const result=await advance(desktop,30*90,true)
    console.log(label,'idle defeat at',idle.seconds.toFixed(1)+'s','active run',result)
    assert.equal(result?.win,true,label+' should be beatable using lane hints')
    assert.equal(result.metres,length)
    assert.equal(result.crashes,0,label+' should permit an uninterrupted escape')
    assert.ok(result.starsCaught>0&&result.chaseBonus>0&&result.quotes>0)
    assert.ok(result.steers>0&&result.jumps>0)
  }
  await desktop.evaluate(()=>window.race.dispose())
  await desktop.close()

  const phone=await load({width:390,height:844},true)
  await start(phone,2)
  const status=()=>phone.evaluate(()=>window.race.status())
  assert.ok((await status()).buttons>0)
  await phone.tap('[data-key="ArrowLeft"]')
  await advance(phone,5,false)
  assert.equal((await status()).lane,0)
  await phone.tap('[data-key="ArrowRight"]')
  await phone.tap('[data-key="Space"]')
  await advance(phone,10,false)
  assert.equal((await status()).lane,1)
  assert.ok((await status()).height>1)
  assert.equal(await advance(phone,30*30,true,3),null)
  await capture(phone,'downhill-portrait')
  await phone.setViewportSize({width:844,height:390})
  await phone.evaluate(()=>window.race.resize())
  assert.ok((await status()).buttons>0)
  assert.equal(await advance(phone,30*10,true,4),null)
  await capture(phone,'downhill-landscape')
  await phone.evaluate(()=>window.race.dispose())
  assert.deepEqual(errors,[])
  console.log('Downhill touch controls and orientation changes passed.')
}finally{
  await browser?.close()
  await server.close()
}
