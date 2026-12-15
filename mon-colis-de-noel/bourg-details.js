import * as T from 'three'

const pi=Math.PI
export function random(seed){
  return ()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
}
function canvas(w,h,read=false){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c.getContext('2d',{willReadFrequently:read})
}
function map(ctx){
  const m=new T.CanvasTexture(ctx.canvas)
  m.colorSpace=T.SRGBColorSpace
  m.anisotropy=4
  return m
}
function ellipse(c,fill,x,y,rx,ry,r=0){
  c.fillStyle=fill
  c.beginPath()
  c.ellipse(x,y,rx,ry,r,0,2*pi)
  c.fill()
}
function rect(c,fill,x,y,w,h,r=0){
  c.fillStyle=fill
  if(!r)c.fillRect(x,y,w,h)
  else {c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function glow(c,x,y,rx,ry,color){
  c.save()
  c.translate(x,y)
  c.scale(rx,ry)
  const g=c.createRadialGradient(0,0,.03,0,0,1)
  g.addColorStop(0,color)
  g.addColorStop(1,color.slice(0,7)+'00')
  rect(c,g,-1,-1,2,2)
  c.restore()
}
const shops=[
  ['PÂTISSERIE',"CHEZ MADELEINE",'#93263c'],
  ['LE FOURNIL','ARTISAN BOULANGER','#126265'],
  ['CONFISERIE','LA MAISON DU BONBON','#b1313d'],
  ['AUX JOUETS','LE PETIT ATELIER','#105963'],
  ['CHOCOLATIER','MAÎTRE ARTISAN','#512d28'],
  ['LE CHALET','CRÊPES • THÉ CHAUD','#95252d'],
  ['L’ÉPICERIE','LES DÉLICES D’ALSACE','#1d6251'],
  ['LE FLOCON','SALON DE THÉ','#234578'],
  ['RILLETTES','MAISON DU TERROIR','#722338'],
  ['LE SAPIN','HÔTEL  ★ ★ ★','#21575a'],
  ['AU BRETZEL','CRÉÉ EN 1899','#174e69'],
  ['LA CAVE','VINS PÉTILLANTS','#80314e'],
  ['NOËL','MARCHÉ DE','#a32231'],
  ['BONNES FÊTES','TOUTE LA VILLE VOUS DIT','#255652'],
  ['JOYEUX NOËL','VILLE DE COLMAR','#a81b31'],
  ['LE GRAND BAL','À LA SALLE DES FÊTES','#363d6c']
]
function label(c,n){
  const [big,little,col]=shops[n]
  rect(c,col,0,0,512,192)
  const g=c.createLinearGradient(0,0,0,190)
  g.addColorStop(0,'#0000006e');g.addColorStop(.28,'#ffecb919');g.addColorStop(.8,'#18030915');g.addColorStop(1,'#250b1278')
  rect(c,g,0,0,512,192)
  c.strokeStyle='#ffdc7f';c.lineWidth=5
  c.beginPath();c.roundRect(11,11,490,170,15);c.stroke()
  c.lineWidth=1.6;c.strokeRect(17,17,478,158)
  c.textAlign='center'
  c.fillStyle='#ffdf86';c.font='bold 22px sans-serif'
  c.fillText(little,256,57,396)
  c.font='900 74px Georgia, serif'
  c.shadowBlur=5;c.shadowColor='#210d0c';c.shadowOffsetY=5;c.fillStyle='#ffefb0'
  c.fillText(big,256,135,438)
  c.shadowBlur=0;c.shadowOffsetY=0
  for(const x of [37,475]){
    for(const y of [42,150]){
      c.save();c.translate(x,y);c.rotate(pi/4)
      rect(c,'#ffdb68',-5,-5,10,10)
      c.restore()
    }
  }
}
// Small illuminated scenes behind each pane, separated from the timber posts
// and glazed ledges on the actual 3D facade.
function windowScene(c,k,rand){
  const g=c.createLinearGradient(0,0,0,512)
  const dark=k===7
  g.addColorStop(0,dark?'#1f3554':'#713630')
  g.addColorStop(.31,dark?'#4c577c':'#ffb74f')
  g.addColorStop(.68,dark?'#374f72':'#ffe69a')
  g.addColorStop(1,dark?'#080f2b':'#9a4728')
  rect(c,g,0,0,512,512)
  for(let i=0;i<40;i++)ellipse(c,dark?'#a7c7f312':'#f9b25083',rand()*512,rand()*512,5+rand()*9,5+rand()*9)
  if(k<4){
    for(const x of [51,257,465]){
      rect(c,'#6a382f',x,0,5,92)
      rect(c,'#602737',x-24,85,51,24,7)
      glow(c,x,121,134,153,'#fff37ac0')
      ellipse(c,'#fff5b4',x,108,19,19)
    }
    for(const y of [300,479]){
      rect(c,'#3f1e28',0,y,512,15)
      rect(c,'#b06029',0,y,512,5)
      rect(c,'#ffe395',0,y,512,2)
      if(k===0){
        for(let i=0;i<4;i++){
          const x=65+127*i,h=40+rand()*48
          rect(c,'#faf1c9',x-56,y-7,112,7,3)
          rect(c,i%2?'#8f4323':'#d78331',x-46,y-7-h,92,h,9)
          rect(c,'#fff1c8',x-47,y-6-.49*h,94,5)
          rect(c,'#fff1c8',x-48,y-9-h,96,18,8)
          for(let j=-1;j<2;j++){
            ellipse(c,'#b61925',x+j*24,y-12-h,10,12)
            ellipse(c,'#ffe987',x+j*24+3,y-17-h,3,3)
          }
        }
      }else if(k===1){
        for(let i=0;i<10;i++){
          const x=30+51*i,tilt=-.48+rand()*.45
          c.save();c.translate(x,y-48);c.rotate(tilt)
          ellipse(c,'#9b4218',0,0,26,90)
          ellipse(c,'#ed9332',-3,-4,23,85)
          for(let j=-2;j<3;j++)ellipse(c,'#ffe6a3',0,j*26-10,15,4,-.54)
          c.restore()
        }
        rect(c,'#873613',0,y-47,512,48)
        for(let i=0;i<22;i++) rect(c,'#c67534',i*25,y-46,14,46)
      }else if(k===2){
        for(let i=0;i<6;i++){
          const x=48+83*i,h=78+rand()*57
          rect(c,'#fff3d4a3',x-33,y-h,66,h,18)
          for(let j=0;j<20;j++)ellipse(c,['#de2941','#2c7258','#ffd148','#f99ba5'][j%4],x+rand()*39-20,y-12-rand()*(h-30),9,8)
          rect(c,'#9c2233',x-28,y-h-5,56,12,4)
          rect(c,'#fff0c59d',x+16,y-h+5,7,h-25,5)
        }
      }else{
        for(let i=0;i<9;i++){
          const x=36+54*i,h=67+rand()*74
          rect(c,['#e33d28','#166450','#284876'][i%3],x-24,y-h,48,h)
          rect(c,'#ffe783',x-5,y-h,9,h)
          rect(c,'#ffd768',x-24,y-h+14,48,7)
          for(const d of [-1,1])ellipse(c,'#ffd664',x+9*d,y-h-5,10,5,-d*.6)
        }
      }
    }
    c.fillStyle='#21503d'
    for(let i=0;i<32;i++){
      const x=17*i,y=25+33*Math.sin(x/512*pi)
      ellipse(c,'#234528',x,y,29,25)
      ellipse(c,i%2?'#fff5a9':'#e52a44',x,y+22,9,10)
    }
  }else{
    for(const d of [-1,1]){
      c.save()
      if(d===1){c.translate(512,0);c.scale(-1,1)}
      for(let i=0;i<6;i++){
        c.beginPath();c.moveTo(0,0);c.lineTo(162-i*18,0);c.quadraticCurveTo(155-i*15,210,47-i*8,314)
        c.lineTo(126-i*17,512);c.lineTo(0,512)
        c.fillStyle=dark?'#142541':i%2?'#a93e2e':'#c6602a';c.fill()
      }
      rect(c,'#bd8844',0,314,63,12)
      c.restore()
    }
    if(!dark&&k===4){
      rect(c,'#703725',255,0,5,150)
      ellipse(c,'#b75d38',257,166,60,35)
      glow(c,257,200,176,154,'#fff29bcc')
      ellipse(c,'#fff9c6',257,191,35,18)
    }
    if(!dark&&k===5){
      for(let i=0;i<4;i++){
        const w=i*26+46,y=202+i*63
        c.beginPath();c.moveTo(250,y-55);c.lineTo(250+w,y+74);c.lineTo(250-w,y+74)
        c.fillStyle='#33422a';c.fill()
        for(let j=0;j<4;j++)ellipse(c,j%2?'#fff3af':'#e93735',250+(j-2)*w*.39,y+rand()*46,8,7)
      }
    }
    if(!dark&&k===6){
      for(const x of [168,229,328]){
        const h=56+rand()*91
        rect(c,'#f3bf7e',x-12,512-h,24,h)
        glow(c,x,512-h-14,57,76,'#ff9416ee')
        ellipse(c,'#fffada',x,512-h-14,7,14)
      }
    }
  }
  for(const x of [0,512]){
    const gradient=c.createLinearGradient(x,0,x?439:73,0)
    gradient.addColorStop(0,'#140633a9');gradient.addColorStop(1,'#26083100')
    rect(c,gradient,x?439:0,0,73,512)
  }
  c.save(); c.rotate(.42)
  for(const x of [216,232,290,389])rect(c,'#fff8c520',x,-205,x===232?31:9,770)
  c.restore()
}
export function storefrontMap(){
  const c=canvas(2048,2048),rand=random(901)
  for(let i=0;i<16;i++){
    c.save();c.translate(i%4*512,Math.floor(i/4)*192);label(c,i);c.restore()
  }
  for(let i=0;i<8;i++){
    c.save();c.translate(i%4*512,768+512*Math.floor(i/4))
    c.beginPath();c.rect(0,0,512,512);c.clip()
    windowScene(c,i,rand);c.restore()
  }
  return map(c)
}

// A repeat is exactly the length of one block. The shop and lamp pools are
// baked onto the ice, then broken up by the same joints as the stone normals.
export function paving(){
  const w=1024,h=2048,rand=random(1190)
  const c=canvas(w,h,true),l=canvas(w,h,true)
  rect(c,'#172a46',0,0,w,h)
  const stones=['#6282a6','#567197','#627ba0','#4d718c','#395f85','#496681','#5b779b']
  const rows=96
  for(let j=0;j<rows;j++){
    const y=h*j/rows,a=rand()*22
    for(let i=-1;i<34;i++){
      const x=i*32+a
      rect(c,stones[Math.floor(rand()*stones.length)],x,y,31,h/rows-1,2+rand()*3)
      rect(c,'#c8dcf24f',x+3,y+1,19+7*rand(),1.7)
      rect(c,'#07163057',x+1,y+h/rows-2,26,.8)
    }
  }
  for(let i=0;i<530;i++){
    const x=rand()*w,y=rand()*h
    glow(c,x,y,48+rand()*124,54+rand()*91,rand()<.52?'#12284f29':'#c2e9ff41')
  }
  rect(l,'#101e3d',0,0,w,h)
  for(const left of [0,1]){
    for(const a of [c,l]){a.save();if(left){a.translate(w,0);a.scale(-1,1)}}
    for(const x of [35,178,315,441]){
      const grad=c.createLinearGradient(x-30,0,x+30,0)
      grad.addColorStop(0,'#25334900');grad.addColorStop(.5,'#142d464d');grad.addColorStop(1,'#25334900')
      rect(c,grad,x-30,0,60,h)
    }
    for(let i=0;i<3;i++){
      const y=(i+.5)*h/3
      glow(l,42,y,192,317,'#ff7935d9')
      glow(l,147,y+60,212,214,left?'#ee382c85':'#ffbe6660')
      for(let j=0;j<36;j++)rect(l,'#ffb95637',rand()*100,y-160+rand()*322,5+rand()*36,.6+rand()*5)
    }
    for(const y of [512,1536]){
      glow(l,95,y,100,459,'#ffae22cc')
      glow(l,79,y,30,260,'#ffe3aaee')
      glow(l,135,y+144,247,311,'#ffa12048')
      for(let i=0;i<110;i++){
        const x=89+rand()*24+Math.sin(i*.06)*17
        rect(l,'#ffedcd94',x-35*rand(),y-310+rand()*661,4+rand()*45,1+rand()*5)
      }
    }
    for(let y=0;y<h;y+=17) {
      const ext=44+Math.sin(y*.009)*17+17*Math.cos(y*.022)+rand()*54
      ellipse(c,'#b3d2e950',26,y,ext,54)
      ellipse(c,'#edffff97',0,y,ext*.58,29)
    }
    for(let i=0;i<1500;i++)ellipse(c,'#e4faff83',Math.pow(rand(),3)*208,rand()*h,.5+3*rand(),.5+3*rand())
    for(const a of [c,l])a.restore()
  }
  const albedo=c.getImageData(0,0,w,h)
  const lit=l.getImageData(0,0,w,h)
  const original=lit.data.slice()
  for(let y=0;y<h;y++){
    const offset=Math.floor((rand()+Math.sin(y*.43)) * 10)-5
    for(let x=0;x<w;x++){
      const k=(y*w+x)*4
      const shade=(rand()-.5)*16
      const gain=Math.min(1,albedo.data[k+2]/174)*(.74+rand()*.26)
      const idx=(Math.max(0,Math.min(w-1,x+offset))+y*w)*4
      for(let j=0;j<3;j++){
        albedo.data[k+j]+=shade
        lit.data[k+j]=original[idx+j]*gain
      }
    }
  }
  // Blend the low-frequency wet patches across the cobble repeat while
  // keeping the narrow joints crisp on both sides.
  for(let y=0;y<164;y++){
    const v=y/164,weight=.5*(1-v*v*(3-2*v))
    for(let x=0;x<w;x++){
      const a=4*(y*w+x),b=4*((h-1-y)*w+x)
      for(let j=0;j<3;j++){
        const d=(albedo.data[a+j]-albedo.data[b+j])*weight
        const l=(lit.data[a+j]-lit.data[b+j])*weight
        albedo.data[a+j]-=d;albedo.data[b+j]+=d
        lit.data[a+j]-=l;lit.data[b+j]+=l
      }
    }
  }
  c.putImageData(albedo,0,0);l.putImageData(lit,0,0)
  const base=map(c),lights=map(l)
  base.wrapT=lights.wrapT=T.RepeatWrapping
  return {base,lights}
}

// Six enamel street posters face the approaching player. Illustrations and
// lettering share one atlas, including the little registration marks.
export function posters(){
  const c=canvas(2048,1200)
  const copy=[
    ['BANQUE DES RENTIERS','3ᵉ LIVRET OFFERT','#064968','#febe24'],
    ['CROISIÈRES','−80 % SENIORS','#0b668c','#ffa332'],
    ['VILLAS','SPÉCIAL 3ᵉ RÉSIDENCE','#8a313d','#ffd571'],
    ['ÉCOLE FERMÉE','FUTUR SPA SENIOR','#155b54','#ffd144'],
    ['PRIME FOIE GRAS','MERCI LES ACTIFS !','#992640','#ffda4b'],
    ['PARKING','RÉSERVÉ AUX RETRAITÉS','#1b458e','#ffc92f']
  ]
  function poly(color,points){
    c.fillStyle=color;c.beginPath();for(const [x,y] of points)c.lineTo(x,y)
    c.closePath();c.fill()
  }
  for(const [i,[heading,line,tint,hot]] of copy.entries()){
    c.save()
    c.translate(i%3*680,Math.floor(i/3)*600)
    c.beginPath();c.rect(0,0,680,600);c.clip()
    rect(c,tint,0,0,680,600)
    for(let k=0;k<19;k++){
      const a=pi*k/9.5
      poly('#ffffff14',[[340,297],[340+500*Math.sin(a),297+500*Math.cos(a)],[340+500*Math.sin(a+.143),297+500*Math.cos(a+.143)]])
    }
    const ivory='#fff3c8',ink='#101737',red='#d21b32'
    ellipse(c,hot,340,309,172,172)
    ellipse(c,'#ffe792',340,272,153,132)
    if(i===0){
      for(const x of [214,472,279]){
        const count=x===279?3:x===214?5:7
        for(let j=0;j<count;j++){
          ellipse(c,'#ad5513',x,414-j*26,76,23)
          ellipse(c,'#ffb518',x,402-j*26,76,23)
          ellipse(c,'#ffee83',x,395-j*26,72,17)
        }
      }
      ellipse(c,'#a24e16',330,302,129,129)
      ellipse(c,'#fffbab',330,290,127,127)
      ellipse(c,'#efa218',330,290,112,112)
      c.textAlign='center';c.font='900 203px sans-serif';c.fillStyle='#9a3716';c.fillText('€',330,359)
      c.fillStyle=ivory;c.fillText('€',330,352)
    }else if(i===1){
      for(const x of [302,389])rect(c,red,x,192,52,101,6)
      for(let j=0;j<3;j++){
        rect(c,ivory,221-j*41,235+j*44,246+j*82,45,5)
        for(let k=0;k<7+2*j;k++)rect(c,ink,240-41*j+k*32,248+j*44,18,18,2)
      }
      poly(ink,[[86,354],[581,354],[512,456],[191,456]])
      rect(c,red,140,390,400,14)
      for(let j=0;j<3;j++)for(let k=0;k<8;k++)ellipse(c,['#cffaff','#308eaf','#12597b'][j],52+91*k,438+j*17,60,27)
    }else if(i===2){
      for(let j=0;j<3;j++){
        c.save();c.translate([104,569,340][j],j===2?221:301)
        if(j<2)c.scale(.55,.55)
        rect(c,ivory,-157,76,314,174)
        rect(c,'#c24133',94,-31,39,113)
        poly('#8a2e2e',[[-212,80],[0,-67],[212,80]])
        poly(red,[[-212,70],[0,-83],[212,70]])
        for(const x of [-132,70]){
          rect(c,tint,x-10,104,75,97)
          rect(c,'#68bdc8',x,110,56,85)
          rect(c,ivory,x+25,110,6,85)
        }
        rect(c,ink,-35,118,70,130)
        c.restore()
      }
    }else if(i===3){
      for(let j=0;j<3;j++){
        const x=244+j*95
        c.strokeStyle=ivory;c.lineWidth=17;c.lineCap='round'
        c.beginPath();c.moveTo(x,300);c.bezierCurveTo(x-64,245,x+49,245,x,179);c.stroke()
      }
      ellipse(c,ivory,340,332,242,58)
      ellipse(c,'#4999ae',340,327,208,37)
      rect(c,'#c1f3eb',116,336,448,107,48)
      for(let k=0;k<11;k++)ellipse(c,ivory,132+k*41,320+Math.sin(k*7)*16,29,25)
      ellipse(c,'#e29725',344,414,49,11)
      ellipse(c,'#f3c93f',344,394,55,18)
    }else if(i===4){
      ellipse(c,ivory,340,407,250,45)
      rect(c,'#b64437',215,284,239,119)
      ellipse(c,'#983c30',332,398,117,25)
      for(let k=0;k<4;k++){
        ellipse(c,'#de7c54',211+k*52,314,66,100,.07*k)
        ellipse(c,'#ffbc86',205+k*52,314,52,88,.07*k)
      }
      ellipse(c,red,487,351,61,55)
      for(const d of [-1,1])ellipse(c,'#1b613d',487+d*33,305,48,18,-d*.6)
    }else{
      rect(c,ivory,188,166,304,300,27)
      rect(c,'#0b4996',203,181,274,270,24)
      c.textAlign='center';c.font='900 288px sans-serif';c.fillStyle=ivory;c.fillText('P',339,417)
    }
    rect(c,tint,0,0,680,142)
    rect(c,hot,0,142,680,10)
    rect(c,ink,0,446,680,14)
    rect(c,hot,0,459,680,141)
    c.textAlign='center';c.font='900 89px sans-serif'
    c.fillStyle=ink;c.fillText(heading,340,114,621)
    c.fillStyle='#fff5cd';c.fillText(heading,340,107,621)
    c.font='900 89px sans-serif';c.fillStyle=ink;c.fillText(line,340,558,613)
    c.strokeStyle=ivory;c.lineWidth=7;c.strokeRect(10,10,660,580)
    c.restore()
  }
  return map(c)
}

// Pavement under the lamp pools. A row of footprints and the gutter are
// part of this texture so sidewalks only need two polygons on each side.
export function sidewalk(){
  const c=canvas(256,1024),l=canvas(256,1024),r=random(937)
  rect(c,'#d7e8f7',0,0,256,1024)
  rect(l,'#0c1932',0,0,256,1024)
  for(let n=0;n<75;n++){
    glow(c,r()*256,r()*1024,23+r()*53,26+r()*87,r()<.5?'#ffffff65':'#53719a33')
  }
  for(const z of [256,768]){
    glow(c,43,z,165,148,'#ffdea2d6')
    glow(l,43,z,141,118,'#ffa33eba')
    glow(l,43,z,74,97,'#ffe293b5')
    glow(c,18,z,28,21,'#2d3452ef')
  }
  for(let i=0;i<3;i++){
    const z=(i+.5)*1024/3
    for(const j of [-83,83]){
      glow(c,166,z+j,110,93,'#ffc7949a')
      glow(l,166,z+j,124,83,'#ff893db2')
    }
    glow(c,194,z,52,201,'#233254a5')
    glow(c,79,z,83,49,'#365c877a')
  }
  for(let k=0;k<38;k++){
    const x=126+(k%2?7:-7)+4*Math.sin(k),z=k*27
    ellipse(c,'#39518339',x,z,3.8,6,k%2?.23:-.23)
    ellipse(c,'#39518340',x,z+7,2.7,2.1)
  }
  const shade=c.createLinearGradient(0,0,256,0)
  shade.addColorStop(0,'#2b508858')
  shade.addColorStop(.056,'#263f7000')
  shade.addColorStop(.65,'#19305200')
  shade.addColorStop(1,'#0d194680')
  rect(c,shade,0,0,256,1024)
  return [map(c),map(l)]
}
