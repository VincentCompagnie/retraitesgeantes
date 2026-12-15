import voices from './paroles.json'
import {createBruits} from './bruits.js'

const speakers={
  m:'Monique',b:'BFM TV · Édition spéciale',a:'BFM TV · Le débat',r:'BFM TV · Sur place',t:'BFM TV · Le sondage',
  g:'Gouvernement · Communiqué',s:'Gouvernement · Porte-parole',p:'Gouvernement · Décret',e:'BFM TV · L’expert'
}
const tv={11:'Pétillant, le scandale de Noël',12:'Les retraités sont-ils maltraités ?',13:'Bonbons, la colère des enfants',14:'Monique au-delà des trois tonnes',15:'La France menacée de disparition',21:'150 g de foie gras, une humiliation ?',22:'La mairie présente ses excuses',25:'Deux maisons, est-ce suffisant ?',26:'Sondage exclusif',28:'Dessert caché, le scandale',31:'Yachts, le cri du cœur des seniors',32:'Croisières, les jeunes à la rame',33:'Le cadeau des petits-enfants',35:'Les jeunes sont-ils ingrats ?',39:'Les révélations de Monique'}
export const radio=voices.map(([who,text,start,duration,lip],i)=>({
  text,start,duration,lip,name:i===32?'Publicité · Croisières':speakers[who],
  type:who==='m'?'mono':('gsp'.includes(who)?'gov':'tv'),title:tv[i]
}))
export function soundtrack(muted){
  let ctx,bus,music,musicGain,scene='',fx,playing=null,request=0,stopped=false,token=0
  const files={},loaded={}
  for(const key of ['paroles','intro','rue','terre']){
    files[key]=fetch('./'+key+'.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
  }
  function init(){
    if(!ctx&&window.AudioContext){
      ctx=new AudioContext()
      bus=ctx.createGain();bus.gain.value=muted?0:.89
      const peak=ctx.createDynamicsCompressor()
      peak.threshold.value=-6;peak.knee.value=6;peak.ratio.value=7;peak.attack.value=.003;peak.release.value=.13
      bus.connect(peak).connect(ctx.destination)
      musicGain=ctx.createGain()
      musicGain.gain.value=.5;musicGain.connect(bus)
      fx=createBruits(ctx,bus)
      for(const key in files)loaded[key]=files[key].then(b=>b&&ctx.decodeAudioData(b)).catch(()=>null)
    }
    if(!stopped)ctx?.resume().catch(()=>{})
  }
  function source(buffer,out){
    const src=ctx.createBufferSource()
    src.buffer=buffer;src.connect(out)
    src.onended=()=>src.disconnect()
    return src
  }
  function hush(){
    request++
    if(playing){playing.stop();playing=null}
    if(ctx)musicGain.gain.setTargetAtTime(.47,ctx.currentTime,.11)
  }
  function say(i,offset=0){
    hush()
    if(!ctx)return
    const id=request,at=ctx.currentTime,line=radio[i]
    loaded.paroles.then(buf=>{
      if(!buf||request!==id)return
      const delay=offset+Math.max(0,ctx.currentTime-at-.12)
      if(delay>=line.duration)return
      musicGain.gain.setTargetAtTime(.19,ctx.currentTime,.04)
      const src=playing=source(buf,bus)
      src.onended=()=>{
        src.disconnect()
        if(src===playing){playing=null;musicGain.gain.setTargetAtTime(.47,ctx.currentTime,.2)}
      }
      src.start(0,line.start+delay,line.duration-delay)
    })
  }
  function track(name){
    hush();token++;fx?.stop()
    if(music){music.stop();music=null}
    scene=name
    if(!ctx||!name)return
    const stamp=token,t=ctx.currentTime
    loaded[name].then(buf=>{
      if(!buf||stamp!==token)return
      music=source(buf,musicGain)
      music.loop=scene==='rue'
      music.start(0,Math.min(ctx.currentTime-t,buf.duration-.01))
    })
  }
  return {init,say,hush,track,
    pause(value){stopped=value;if(ctx)(value?ctx.suspend():ctx.resume()).catch(()=>{})},
    mute(value){muted=value;if(bus)bus.gain.setTargetAtTime(value?0:.89,ctx.currentTime,.01)},
    play(id,p){fx?.play(id,p)},motion(...args){fx?.motion(...args)},
    ready:()=>Promise.all([loaded.paroles,loaded.intro])
  }
}
