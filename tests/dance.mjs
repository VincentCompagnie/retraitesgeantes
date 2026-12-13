import { chromium } from 'playwright'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
const root=process.cwd()
const server=await createServer({root,server:{port:3488,host:'127.0.0.1',hmr:false}})
await server.listen()
const b=await chromium.launch({executablePath:process.env.CHROMIUM ? process.env.CHROMIUM : (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try{
  const p=await b.newPage({viewport:{width:1366,height:768},hasTouch:true})
  const errors=[]
  p.on('pageerror',err=>{errors.push(err.message);console.error(err)})
  p.on('console',m=>{if(m.type()==='error')console.error(m.text())})
  await p.route('**/src/main.js*',r=>r.fulfill({contentType:'text/javascript',body:'import "/src/style.css"; import "/src/game.css";import "/src/interface.css"'}))
  await p.goto(server.resolvedUrls.local[0])
  await p.evaluate(async()=>{
    const [stage,{createDance,danceChart},{refreshIcons}]=await Promise.all([import('/src/render.js'),import('/src/dance.js'),import('/src/icons.js')])
    await stage.initialize()
    const hud=document.querySelector('#hud')
    document.querySelector('#home').hidden=document.querySelector('#veil').hidden=true
    document.querySelector('#pause').hidden=hud.hidden=false
    refreshIcons()
    const sim=window.sim={
      start(level,audio=false){
        this.game?.dispose()
        hud.innerHTML='';hud.className='dance';document.body.className='playing dance'
        this.result=null;this.n=0;this.beat=0;this.level=level
        this.period=60/[108,120,132][level]
        this.chart=danceChart(level)
        this.sound=audio?{ctx:{currentTime:7,state:'running'},track:{start:7},mode:'dance'}:{}
        this.game=createDance({hud,level,settings:{motion:true,quality:'cinema'},sound:this.sound,end:(win,r)=>this.result={win,...r}})
        return this.chart.length
      },
      drive(beats,play=true){
        const dt=this.period/10
        for(let i=0;i<Math.round(10*beats)&&!this.result;i++){
          this.beat=Math.round((this.beat+.1)*10)/10
          if(this.sound.ctx)this.sound.ctx.currentTime=7+this.period*this.beat
          this.game.update(dt)
          if(play&&this.chart[this.n]?.beat===this.beat)this.game.handle(this.chart[this.n++].code)
        }
        return this.result
      },
      draw(){
        this.game.resize()
        this.game.render(true)
      },
      measure(){
        const sels=['#system','.danceScore','.danceInfo','.danceButtons','.danceHint','.danceLane','.songTitle','.danceGoal','.tempo']
        const items=sels.map(sel=>[sel,document.querySelector(sel).getBoundingClientRect()]).filter(([,r])=>r.width>0)
        const warnings=[]
        for(const [ix,[a,r]] of items.entries()){
          if(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight)warnings.push(a+' escaped view')
          for(const [b,s] of items.slice(ix+1)){
            if(a==='.danceInfo'&&['.songTitle','.danceGoal','.tempo'].includes(b))continue
            if(r.left<s.right-1&&r.right>s.left+1&&r.top<s.bottom-1&&r.bottom>s.top+1)warnings.push(a+' overlaps '+b)
          }
        }
        return warnings
      }
    }
  })
  async function shot(name){
    await p.evaluate(()=>sim.draw())
    await p.screenshot({path:process.env.CAPTURES+'/dance-'+name+'.jpg',quality:94})
  }
  if(process.env.CAPTURES){
    for(const [l,w,h] of [[0,1366,768],[1,390,844],[2,844,390]]){
      await p.setViewportSize({width:w,height:h})
      await p.evaluate(l=>{sim.start(l,true);sim.drive(l===0?18.3:l===1?20.2:27.2)},l)
      await shot(String(l))
    }
  }
  if(!process.env.NO_SIM){
    const sizes=[[320,568],[360,640],[390,844],[412,860],[568,320],[667,375],[740,360],[815,539],[844,390],[900,606],[920,720],[955,539],[1000,900],[1024,768],[1140,1080],[1366,768],[1920,1080],[1080,1920]]
    await p.evaluate(()=>{sim.start(2);sim.drive(36.2)})
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height})
      const warnings=await p.evaluate(()=>{sim.game.resize();return sim.measure()})
      if(warnings.length)console.log(width,height,warnings)
    }
    for(const l of [0,1,2]){
      const count=await p.evaluate(l=>sim.start(l,true),l)
      assert.equal(count,[40,48,56][l])
      const win=await p.evaluate(()=>sim.drive(65))
      console.log(l,win)
      assert.equal(win.win,true)
      assert.equal(win.danceHits,count)
      assert.equal(win.danceCombo,count)
      await p.evaluate(l=>sim.start(l),l)
      const lose=await p.evaluate(()=>sim.drive(65,false))
      assert.equal(lose.win,false)
      assert.equal(lose.danceHits,0)
    }
    await p.evaluate(()=>{sim.start(0,true);sim.drive(8,false)})
    await p.tap('.danceButtons [data-key=ArrowLeft]')
    assert.equal(await p.textContent('.danceGoal strong'),'1 / 20 pas')
    assert.deepEqual(errors,[])
    console.log('All tests passed')
  }
}finally{await b.close();await server.close()}
