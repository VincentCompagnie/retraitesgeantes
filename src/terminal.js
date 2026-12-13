import './terminal.css'
import {stages} from './story.js'
import {icon,refreshIcons} from './icons.js'

export const railGoals=[6,7,8]
const letters='ABCD',palette=['#20e4de','#ffc632','#ff87a4','#bc9dff']
const regions=[
  {grass:'#a2ac5d',shade:'#687249',roof:'#c45835',eave:'#913732',wall:'#f7d197',deck:'#ceb897',tree:'#567532',top:'#819949',glow:'#ffed9f'},
  {grass:'#659276',shade:'#41655b',roof:'#495666',eave:'#313942',wall:'#f4e3bf',deck:'#9dafb3',tree:'#356b55',top:'#76a665',glow:'#feaf60'},
  {grass:'#b3c9de',shade:'#758aa6',roof:'#f5fbff',eave:'#778ea7',wall:'#a66848',deck:'#aeb9ce',tree:'#26546b',top:'#d3e4f6',glow:'#ffc76e'}
]
const {sin,cos,min,max,PI,abs}=Math
const TAU=2*PI
const clip=x=>max(0,min(1,x))
const smooth=x=>x*x*(3-2*x)
const pad=n=>String(n).padStart(2,'0')
const pick=(arr,rng)=>arr[Math.floor(rng()*arr.length)]
function seed(i){
  return ()=>((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296)
}
function rect(c,x,y,w,h,fill,r=0){
  c.fillStyle=fill
  if(!r)c.fillRect(x,y,w,h)
  else {c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function oval(c,x,y,w,h,fill){
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fill()
}
function stroke(c,a,b,width,color){
  c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
function poly(c,points,fill){
  c.beginPath()
  for(const p of points)c.lineTo(...p)
  c.closePath();c.fillStyle=fill;c.fill()
}
function halo(c,x,y,r,tint){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,tint+'ac');g.addColorStop(.4,tint+'43');g.addColorStop(1,tint+'00')
  oval(c,x,y,r,r,g)
}

// A route is a continuous strip. The cab commits each turnout separately.
// A trailing coach samples the same strip further back, including around bends.
function plan(level){
  const stops=[[.269,.731],[.19,.5,.81],[.14,.38,.62,.86]][level]
  const forks=[{x:.405,y:.5}]
  if(level===1)forks.push({x:.616,y:.655})
  if(level===2)forks.push({x:.616,y:.26},{x:.616,y:.74})
  const paths=stops.map((end,i)=>{
    const node=level===0||level===1&&i===0?0:level===1||i<2?1:2
    const first=node?forks[node].y:end
    return {i,node,end,first,y(x){
      if(x<=forks[0].x)return .5
      if(node&&x>=forks[node].x)return first+(end-first)*smooth(clip((x-forks[node].x)/.173))
      return .5+(first-.5)*smooth(clip((x-forks[0].x)/(node?.18:.339)))
    }}
  })
  return {stops,forks,paths}
}

function tree(c,x,y,size,level,rng){
  const t=regions[level]
  c.save();c.translate(x,y);c.scale(size,size)
  oval(c,.23,.04,.57,.29,'#14231c42')
  rect(c,-.065,-.46,.13,.56,'#5f412e')
  if(level===2){
    for(let i=0;i<3;i++){
      const r=.49-i*.096,h=i*-.39
      poly(c,[[-r,h],[0,h-.84],[r,h],[0,h+.075]],t.tree)
      poly(c,[[-.96*r,h-.095],[0,h-.84],[.93*r,h-.114],[.43*r,h-.18],[0,h-.045],[-.54*r,h-.16]],t.top)
      poly(c,[[-.85*r,h-.137],[0,h-.84],[-.055,h-.22]],'#ffffffb2')
    }
  }else if(level===0&&rng()<.36){
    oval(c,0,-.806,.261,.829,'#304d32')
    oval(c,-.071,-.948,.18,.633,'#4e6d3b')
    oval(c,-.107,-1.03,.099,.445,'#748746')
  }else{
    oval(c,0,-.456,.52,.503,level?'#204e44':'#3e5a2a')
    for(let i=0;i<9;i++){
      const a=i/9*TAU
      oval(c,.319*sin(a),-.533+.276*cos(a),.228,.219,i<2?t.tree:i<7?t.top:t.tree)
    }
    oval(c,-.051,-.686,.32,.294,t.top)
    for(let i=0;i<12;i++){
      const a=TAU*rng(),r=rng()*.401
      oval(c,r*cos(a),-.612+r*sin(a),.034,.046,level&&i%3===0?'#ec8051':'#ecffad6e')
    }
  }
  c.restore()
}
function villa(c,x,y,size,level,rng){
  const t=regions[level]
  c.save();c.translate(x,y);c.scale(size,size)
  rect(c,-.68,-.44,1.71,.89,'#1c271c42',.11)
  rect(c,-.79,-.205,1.58,.448,t.eave)
  const warm=level===0?pick(['#f3d9b2','#da9268','#ffe6ab','#efb278'],rng):t.wall
  rect(c,-.778,-.227,1.555,.402,warm)
  rect(c,-.808,.169,1.611,.053,'#795338')
  if(level===1)for(let i=-3;i<=3;i++)stroke(c,[i*.225,-.223],[i*.225+.119,.169],.039,t.eave)
  for(const i of [-2,-1,0,1,2]){
    const a=i*.302
    rect(c,a-.1,-.169,.197,i?.214:.345,'#4f3832')
    rect(c,a-.074,-.159,.148,i?.168:.205,level!==0&&rng()>.23?t.glow:'#6c94a0')
    rect(c,a-.015,-.165,.028,.206,'#e1ddc2')
    if(i)rect(c,a-.126,.039,.249,.029,'#fff5cf')
  }
  rect(c,-.91,-.794,1.819,.631,t.eave)
  rect(c,-.91,-.76,1.819,.54,t.roof)
  if(level===0&&rng()<.61){
    for(let i=0;i<10;i++)rect(c,-.603+i*.118,-.176,.118,.123,i%2?'#e3421c':'#fff5cb')
  }
  poly(c,[[-.91,-.76],[.91,-.76],[.681,-.919],[-.675,-.919]],t.eave)
  for(let i=0;i<17;i++)stroke(c,[i*.105-.83,-.751],[i*.105-.855,-.22],.011,'#ffffff2c')
  for(let i=0;i<5;i++)rect(c,-.903,-.286-i*.097,1.8,.009,'#00000023')
  rect(c,-.894,-.246,1.787,.042,'#ffffff65')
  rect(c,.412,-.977,.197,.438,'#9b5442')
  rect(c,.386,-.976,.247,.097,level===2?'white':'#713834')
  if(level===2){
    for(let i=0;i<5;i++)rect(c,-.807+i*.343,-.253,.23,.081,'#fff',.041)
  }
  c.restore()
}
function river(c,view,rng){
  const {xy,q}=view
  const axis=u=>.532+.026*sin(9*u)+.011*cos(15*u)
  c.lineCap=c.lineJoin='round'
  for(const [color,r] of [['#314e4896',2.52],['#aba585',2.25],['#315d66',2.09],['#377c89',1.85],['#438c93',1.38]]){
    c.beginPath()
    for(let i=-20;i<=120;i++){
      const u=i*.01
      c.lineTo(...xy(axis(u),u))
    }
    c.strokeStyle=color;c.lineWidth=r*q;c.stroke()
  }
  for(let i=0;i<115;i++){
    const u=rng()*1.5-.25,s=rng()<.5?1:-1
    const a=axis(u)+s*.86*q/view.along*rng()
    stroke(c,xy(a,u),xy(a-.002,u+.012),1.2,'#ceffff68')
    const [x,y]=xy(axis(u)+s*q*1.14/view.along,u)
    oval(c,x,y,q*.102,q*.054,i%2?'#bcad93':'#4a6355')
  }
}
function visit(c,view,level){
  const {xy,q,at}=view
  const t=regions[level]
  // Commuters' cars queued at the closed crossing.
  for(const s of [-1,1]){
    at(.227,.5,()=>{
      for(let j=0;j<3;j++){
        c.save();c.translate(-s*.294*q,s*q*(2.643+j*1.299))
        c.scale(q,q)
        const paint=['#d34b37','#ecb42c','#317398','#e3dfd8'][j+(s===1?1:0)]
        rect(c,-.172,-.438,.495,.991,'#181e225b',.142)
        rect(c,-.237,-.539,.473,1.027,'#29282c',.114)
        rect(c,-.241,-.546,.46,.974,paint,.105)
        rect(c,-.205,-.374,.385,.625,'#233c4d',.079)
        rect(c,-.191,-.178,.369,.31,paint,.03)
        rect(c,-.174,-.348,.247,.043,'#96c2d0',.016)
        for(const x of [-.143,.143]){
          rect(c,x-.048,-s*.493,.088,.05,'#fff6ac')
          if(level)halo(c,x,-s*.493,.32,'#ffe58f')
        }
        c.restore()
      }
    })
  }
  // An antique clock pavilion at the rail head.
  const [x,y]=xy(.845,level===1?.325:.5)
  const d=min(q*.92,view.cross*.052)
  c.save();c.translate(x,y);c.scale(d,d)
  const roof=level===0?'#ab422b':level===1?'#34515f':'#e6f4ff'
  rect(c,-1.34,-.324,3.221,1.406,'#1526374d',.16)
  rect(c,-1.455,-.393,2.973,1.192,t.eave,.065)
  rect(c,-1.43,-.393,2.91,1.085,t.wall,.025)
  for(const s of [-1,1]){
    for(let j=0;j<3;j++){
      const x=s*(.646+j*.284)
      rect(c,x-.108,-.127,.221,.564,'#203c48',.066)
      rect(c,x-.078,-.084,.156,.465,t.glow,.042)
      rect(c,x-.014,-.084,.031,.453,'#503a39')
    }
    rect(c,.116*s-.078,.14,.164,.552,'#294451')
    rect(c,.116*s-.067,.17,.13,.311,'#90b6c0')
  }
  poly(c,[[-1.64,-.129],[1.64,-.129],[1.28,-.799],[-1.21,-.799]],roof)
  for(let j=0;j<13;j++){
    const x=(j-6)*.19
    stroke(c,[x,-.754],[x*1.31,-.183],.019,'#1117254f')
  }
  rect(c,-1.62,-.166,3.24,.081,'#fff5d8')
  rect(c,-.372,-1.007,.744,1.089,'#955943')
  rect(c,-.31,-1.005,.617,1.089,'#fde1b6')
  poly(c,[[-.499,-.937],[.499,-.937],[0,-1.434]],roof)
  oval(c,0,-.517,.288,.288,'#2c4151')
  oval(c,0,-.517,.241,.241,'#fff7dd')
  for(let j=0;j<12;j++)oval(c,.199*cos(j*PI/6),-.517+.199*sin(j*PI/6),.015,.015,'#5e3a32')
  stroke(c,[0,-.517],[-.1,-.619],.041,'#162b41')
  stroke(c,[0,-.517],[.042,-.701],.027,'#162b41')
  c.restore()
}

function station(c,view,scheme,level){
  const {w,h,q,along,cross,portrait,xy,at}=view
  const t=regions[level],rng=seed(704+level)
  rect(c,0,0,w,h,t.grass)
  const sun=c.createLinearGradient(0,0,w,h)
  sun.addColorStop(0,['#ffeaac69','#cbe9ff54','#edf2ff45'][level])
  sun.addColorStop(1,['#324b3f61','#00334c5b','#4a548956'][level])
  rect(c,0,0,w,h,sun)
  for(let i=0;i<4200;i++){
    const x=rng()*w,y=rng()*h
    rect(c,x,y,1+rng()*q*.28,1+rng()*.1*q,i%2?'#ffffff14':'#1f222616')
  }
  if(level===1)river(c,view,rng)
  // Old station square, cobbled lane and a pedestrian crossing.
  at(.227,.5,()=>{
    rect(c,-.887*q,-h-w,1.774*q,2*(h+w),t.deck)
    rect(c,-.639*q,-w-h,1.278*q,2*(h+w),'#606969')
    for(let i=-40;i<40;i++)rect(c,-1,i*q*.638,2,.262*q,'#ebead89a')
    for(const s of [-1,1]){
      const d=(.5*(s>0?1:-1)*.412)*cross
      for(let j=0;j<5;j++)rect(c,q*(j*.219-.549),d,q*.138,q*.281,'#f9f4d0')
      rect(c,-q*.611,d+s*q*.51,q*1.22,2,'#efeacf')
    }
  })
  // Region-specific rail approaches: lavender, orchards or rows of spruces.
  for(const s of [-1,1]){
    for(let i=0;i<14;i++){
      const p=xy(.032+rng()*.125,.5+s*(.162+rng()*.36))
      tree(c,...p,q*(.63+.675*rng()),level,rng)
    }
    if(!level){
      for(let i=0;i<7;i++){
        const a=.5+s*(.205+i*.031)
        for(let j=0;j<18;j++){
          const [x,y]=xy(.276+j*.0076,a+.004*rng())
          oval(c,x,y,q*.22,q*.125,'#41503287')
          oval(c,x,y-2,q*.179,q*.09,j%3?'#8f68a0':'#b591cf')
        }
      }
    }else{
      for(let i=0;i<15;i++){
        const p=xy(.294+rng()*(level===2?.214:.153),.5+s*(.244+rng()*.273))
        tree(c,...p,q*(.532+rng()*.795),level,rng)
      }
    }
    for(const k of [.029,.132,.334,.437,.637]){
      const p=xy(k,.5+s*(.443+.031*rng()))
      villa(c,...p,q*(.978+.563*rng()),level,rng)
    }
    for(let i=0;i<8;i++){
      const p=xy(.506+rng()*.24,.5+s*(.397+rng()*.167))
      tree(c,...p,q*(.67+.55*rng()),level,rng)
    }
  }
  for(const i of [-1,1]){
    // Level crossing barriers on both verges.
    at(.219,.5+i*q*1.68/cross,()=>{
      rect(c,-q*.751,-.1*q,.177*q,.207*q,'#382f2a')
      for(let j=0;j<10;j++)rect(c,(j*.128-.675)*q,-.051*q,.129*q,.102*q,j%2?'#ffebc5':'#e94332')
    })
  }
  visit(c,view,level)
  // Raked sleepers, ballast, highlighted steel and contact shadows.
  function trace(x,y,toX,toY){
    const ang=Math.atan2(toY-y,toX-x)
    c.save();c.translate(x,y);c.rotate(ang)
    rect(c,-q*.058,-q*.432,q*.116,q*.864,'#3f3631')
    rect(c,-q*.044,-q*.399,q*.068,q*.798,'#916656')
    rect(c,-q*.043,-q*.388,q*.013,q*.776,'#cea46d')
    c.restore()
  }
  function rails(xOffset,fill,width){
    c.strokeStyle=fill;c.lineWidth=width
    for(const path of scheme.paths){
      c.beginPath()
      for(let i=portrait?-65:0;i<=(portrait?234:180);i++){
        const a=i/180
        const [x,y]=xy(a,path.y(a)+xOffset*q/cross)
        c.lineTo(x,y)
      }
      c.stroke()
    }
  }
  rails(0,'#1f222344',q*1.411)
  rails(0,'#595854',q*1.243)
  rails(0,'#7c7568',q*1.11)
  for(const path of scheme.paths){
    for(let i=0;i<850;i++){
      const a=rng(),[x,y]=xy(a,path.y(a)+(rng()-.5)*q*1.157/cross)
      rect(c,x,y,1+rng()*2,1.91,i%2?'#1e2b3846':'#decea23c')
    }
    const step=q*.274/along
    for(let a=portrait?-.34:0;a<(portrait?1.31:1);a+=step){
      const p=xy(a,path.y(a)),next=xy(a+.002,path.y(a+.002))
      trace(...p,...next)
    }
  }
  for(const side of [-.284,.284]){
    rails(side,'#302f30',q*.112)
    rails(side,'#b3baba',q*.073)
    rails(side+.026,'#e5e3d8',q*.018)
  }
  // Platform roofs and their cast shadows. A dotted strip marks each edge.
  for(const [i,lane] of scheme.stops.entries()){
    const s=lane<.5?-1:1
    at(.784,lane,()=>{
      c.scale(1,s)
      const len=.223*along
      rect(c,0,q*.603,len,q*.843,'#14242f59',q*.102)
      rect(c,0,q*.579,len,q*.806,t.deck)
      rect(c,0,q*.575,len,.071*q,'#fffde5')
      for(let j=0;j<len;j+=q*.209)rect(c,j,q*.688,q*.138,q*.059,'#efd143')
      rect(c,q*.48,q*.981,len,q*.489,'#16364659')
      rect(c,q*.84,q*.913,len,q*.486,'#173645')
      rect(c,q*.87,q*.914,len,q*.396,level===2?'#ecf7ff':'#587f83')
      for(let j=q*.947;j<len;j+=q*.332)rect(c,j,q*.923,.022*q,q*.384,'#0818333d')
      rect(c,q*.87,q*.902,len,.056*q,palette[i])
    })
    for(let j=0;j<4;j++){
      const [x,y]=xy(.81+j*.062,lane+s*1.13*q/cross)
      oval(c,x+2,y+2,q*.078,q*.093,'#34414f')
      oval(c,x,y,q*.065,q*.069,'#f8e6ab')
    }
  }
  for(const s of [-1,1]){
    for(let j=0;j<28;j++){
      const u=.013+j*.018
      if(abs(u-.227)<q*1.1/along)continue
      const outer=scheme.paths[s>0?scheme.paths.length-1:0]
      localFence(u,outer.y(u)+s*1.17*q/cross,outer.y(u+.018)+s*1.17*q/cross)
    }
  }
  function localFence(a,b,next){
    const [x,y]=xy(a,b),[u,v]=xy(a+.018,next)
    const h=q*.143
    stroke(c,[x,y],[u,v],.063*q,'#503a31')
    stroke(c,[x,y-h],[u,v-h],.039*q,'#ddc9a6')
    rect(c,x-.039*q,y-h*1.49,.078*q,h*1.86,'#655244')
    rect(c,x-.039*q,y-h*1.49,.078*q,h*.35,'#f3e8cd')
  }
  const shade=c.createRadialGradient(w/2,h/2,.27*min(w,h),w/2,h/2,.632*Math.hypot(w,h))
  shade.addColorStop(0,'#03142200')
  shade.addColorStop(1,'#03142269')
  rect(c,0,0,w,h,shade)
}

function train(c,view,path,x,tint){
  const {q,along,xy}=view
  const gap=max(q*1.73,along*.057)
  const length=gap*.95
  for(let i=2;i>=0;i--){
    const a=x-(i+.5)*gap/along,b=a-.43*gap/along,d=a+.43*gap/along
    if(d<-.04||b>1.03)continue
    const [x0,y0]=xy(b,path.y(b)),[x1,y1]=xy(d,path.y(d))
    c.save()
    c.translate((x0+x1)/2,(y0+y1)/2)
    c.rotate(Math.atan2(y1-y0,x1-x0))
    c.scale(max(1,Math.hypot(y1-y0,x1-x0)/(.865*gap)),1)
    if(i===2)c.scale(-1,1)
    const l=length/2,h=q*.484
    if(i===0){
      const ray=c.createLinearGradient(l,0,l+q*1.255,0)
      ray.addColorStop(0,'#fff8c790');ray.addColorStop(1,'#ffee9500')
      poly(c,[[l*.73,-h*.367],[l+q*1.255,-q*.802],[l+q*1.255,q*.802],[l*.73,h*.367]],ray)
    }
    rect(c,-l-1,-h+q*.087,length+4,h*2.08,'#00121d73',q*.211)
    rect(c,-l*1.107,-h*.5,l*.36,h,'#233040')
    const r=i===1?.061*q:[.097*q,.41*q,.41*q,.098*q]
    rect(c,-l,-h,length,2*h,'#192e42',r)
    rect(c,-l+1,-h+1,length-2,h*1.84,'#edeee8',r)
    rect(c,-l+.027*q,h*.48,length-.193*q,h*.287,'#194e94',.052*q)
    for(let j=0;j<4;j++)rect(c,-l+.084*q+j*length*.173,h*.46,length*.133,h*.23,'#0e2939',q*.016)
    rect(c,-l+.036*q,-h*.854,length-.162*q,h*.226,tint,.056*q)
    rect(c,-l+.086*q,-h*.578,length*.54,h*.896,'#b3c2c8',.047*q)
    for(let j=0;j<4;j++)rect(c,-l+.169*q+j*.083*length,-h*.376,length*.047,h*.453,'#82929a')
    if(i!==1){
      rect(c,l*.341,-h*.674,.567*l,h*1.248,'#173449',.15*q)
      rect(c,l*.423,-h*.471,.383*l,h*.296,'#75a8c0',.075*q)
      for(const s of [-1,1])oval(c,.865*l,h*s*.41,.044*q,.063*q,i===0?'#fffbd9':'#ff6251')
      rect(c,.841*l,-h*.207,.143*l,h*.401,tint,.084*q)
    }else{
      rect(c,.112*l,-h*.616,.69*l,1.116*h,tint,.056*q)
    }
    c.restore()
  }
}

function passengers(c,v,path,i,t,moving,board){
  const {q,xy}=v,lane=path.end,s=lane<.5?-1:1
  const colors=['#1b436b','#e45329','#dcb25c','#227e73','#a74266','#257abc','#573948']
  for(let k=0;k<8;k++){
    const arrival=clip(2.4*board-.177*k)
    if(arrival>.82)continue
    const j=(i+k)%colors.length,r=q*.097
    const [x,y]=xy(.801+k*.017,lane+s*q*(.893-.531*arrival)/v.cross)
    const bob=moving?sin(t*3+k*4)*r*.16:0
    oval(c,x+r*.411,y+r*.73,r*1.155,r*.49,'#1923305e')
    oval(c,x,y+bob,r,r*.973,colors[j])
    rect(c,x-r*1.1,y+r*.45,.543*r,.808*r,'#543a31',.131*r)
    oval(c,x-r*.145,y-r*.687+bob,r*.66,r*.675,k%2?'#fad19d':'#ac6944')
    oval(c,x-r*.215,y-r*.812+bob,r*.61,r*.53,['#4a2e20','#251920','#ac7127','#553e33'][k%4])
  }
}

export function createTerminal(api){
  const {hud,level,settings={},sound}=api
  const scheme=plan(level),goal=railGoals[level],total=goal+2,period=[5.62,5.08,4.62][level]
  const handles=scheme.forks.map(()=>0)
  const locked=handles.map(()=>false)
  // Vary the timetable while still keeping the first train simple and ensuring
  // unattended play never clears a station.
  const shift=Math.floor(Math.random()*scheme.stops.length)
  const timetable=[[0,1,1,0,1,0,0,1],[0,2,1,0,1,2,1,2,0],[0,3,1,2,0,2,1,3,0,3]][level]
    .map((k,i)=>i<2?k:(k+shift)%scheme.stops.length)
  hud.classList.add('terminal')
  hud.innerHTML=`
    <canvas class="railScene" aria-hidden="true"></canvas>
    <div class="railGoals slab">
      <span class="railCount">${icon('users')} <b>0 / ${goal}</b></span>
      <span class="railLife">${icon('heart').repeat(3)}</span>
    </div>
    <div class="railTicket slab" aria-live="polite">
      <div class="railCab"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="5" y="2.7" width="22" height="22" rx="6"/><path d="M5 15h22M16 3v12M11 24l-5 6M21 24l5 6M9 27h14"/><circle cx="10.5" cy="19.5" r="1" fill="currentColor"/><circle cx="21.5" cy="19.5" r="1" fill="currentColor"/></svg></div>
      <div class="railTo"><span></span><strong>Quai <b></b></strong></div>
      <div class="railNext"><small>Suivant</small><b></b></div>
      <div class="railClock"><i></i></div>
    </div>
    <div class="railTown">${icon('map-pin')}${stages[level].name}</div>
    <div class="railLever">${scheme.forks.map((_,i)=>`<button class="railToggle" type="button" data-switch="${i+1}"><b>${i+1}</b>${icon('arrow-up')}</button>`).join('')}</div>
    <div class="railHint" role="status"></div>
    <div id="dialogue" hidden></div>`
  refreshIcons()
  const $=s=>hud.querySelector(s)
  const scene=$('.railScene'),bg=document.createElement('canvas'),c=scene.getContext('2d',{alpha:false})
  const buttons=[...hud.querySelectorAll('.railToggle')]
  const ticket=$('.railTicket'),clock=$('.railClock i'),hint=$('.railHint'),title=$('.railTo b')
  const hearts=[...hud.querySelectorAll('.railLife svg')]
  const trainNo=$('.railTo span'),next=$('.railNext b')
  let selected=0,index=0,trains=0,missed=0,railBonus=0,streak=0
  let t=0,tick=-1.38,x=.071,scored=false,done=false,board=0,view,correct=false,reward=0
  let showPad=!!api.pad?.active,lastHint='',alerted=false,voice=4.9
  const route=()=>level===0?handles[0]:level===1?(handles[0]?1+handles[1]:0):2*handles[0]+handles[handles[0]+1]
  function advise(){
    const aimed=route(),dest=timetable[index]
    let text
    if(scored){
      text=correct?'Quai '+letters[aimed]+' · +'+reward+' pts':'Mauvais quai · '+(3-missed)+' essais restants'
      if(missed===2&&!correct)text='Mauvais quai · Dernière chance !'
      if(missed===3)text='Troisième erreur · Ligne interrompue'
    }else if(aimed===dest){
      text='Direction '+letters[dest]+' · '+(index===0?'Laissez passer le TER':'Bonne voie')
    }else{
      const k=scheme.paths[dest].node
      const first=scheme.paths[aimed].first!==scheme.paths[dest].first
      const required=first?0:k
      if(locked[required])text='Aiguillage dépassé !'
      else if(index<2)text=showPad?'Aiguillage '+(required+1)+' · ✕ / A pour basculer':'Touchez le '+(required+1)+' pour viser le quai '+letters[dest]
      else text=showPad?'Flèches · Choisir     ✕ / A · Basculer':view?.portrait?'Touchez les numéros pour dévier le TER':'Cliquez sur les aiguillages ou tapez '+buttons.map((_,i)=>i+1).join(' / ')
    }
    if(lastHint!==text){
      hint.textContent=lastHint=text
      hint.className='railHint '+(scored?(correct?'arrived':'wrong'):aimed===dest?'match':'')
    }
  }
  function refresh(){
    const aimed=route()
    ticket.dataset.route=letters[aimed]
    for(const [i,b] of buttons.entries()){
      const down=handles[i]===1
      b.setAttribute('aria-pressed',String(down))
      b.setAttribute('aria-label','Aiguillage '+(i+1)+' vers '+(view?.portrait?(down?'la droite':'la gauche'):(down?'le bas':'le haut')))
      b.classList.toggle('chosen',selected===i)
      b.classList.toggle('switched',down)
      b.classList.toggle('passed',locked[i])
      b.setAttribute('aria-disabled',String(locked[i]))
    }
    advise()
  }
  function dispatch(){
    const dest=timetable[index]
    for(let i=0;i<locked.length;i++)locked[i]=false
    scored=false;board=0;alerted=false;selected=0
    ticket.dataset.target=letters[dest]
    ticket.style.setProperty('--destination',palette[dest])
    title.textContent=letters[dest]
    trainNo.textContent='TER '+pad(index+1)+' / '+pad(total)
    next.textContent=letters[timetable[index+1]]||'—'
    next.style.color=palette[timetable[index+1]]||'#ddd'
    clock.style.transform='scaleX(1)'
    if(index>0)sound.play('bell',-.51)
    refresh()
  }
  function toggle(i){
    if(done||i<0||i>=buttons.length||locked[i])return
    selected=i;handles[i]=1-handles[i]
    sound.play('place',i*.36-.28)
    api.rumble?.(34,.22)
    refresh()
  }
  for(const [i,b] of buttons.entries()){
    b.onclick=()=>toggle(i)
    // Keyboard commands are consumed by the phase manager even when a
    // previously tapped lever has DOM focus. Avoid a second native click.
    b.onkeydown=b.onkeyup=e=>{if(e.code==='Space'||e.code==='Enter')e.preventDefault()}
  }
  function handle(code){
    if(done)return
    if(code==='Space'||code==='Enter')toggle(selected)
    if(/^(Digit|Numpad)[1-3]$/.test(code))toggle(+code.at(-1)-1)
    if(code.startsWith('Arrow')){
      const step=code==='ArrowRight'||code==='ArrowDown'?1:-1
      const n=buttons.length
      for(let j=0;j<n;j++){
        selected=(selected+step+n)%n
        if(!locked[selected])break
      }
      refresh()
    }
  }
  function resize(){
    const w=innerWidth,h=innerHeight,portrait=w/h<.91
    const ratio=min(2,devicePixelRatio||1,Math.sqrt((settings.quality==='performance'?1050000:2850000)/(w*h)))
    for(const canvas of [scene,bg]){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
      canvas.getContext('2d').setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
    }
    const top=portrait?min(132,h*.186):max(51,min(h*.135,148))
    const bottom=portrait?min(h*.105,89):max(45,min(h*.112,112))
    const along=portrait?h-top-bottom:w,cross=portrait?w:h-top-bottom
    const q=max(14,min(.042*along,.067*cross,72))
    const xy=(a,b)=>portrait?[b*cross,top+a*along]:[a*along,top+b*cross]
    const at=(a,b,fn)=>{
      const ctx=bg.getContext('2d'),[x,y]=xy(a,b)
      ctx.save();ctx.translate(x,y)
      if(portrait)ctx.transform(0,1,1,0,0,0)
      fn()
      ctx.restore()
    }
    view={w,h,portrait,q,xy,at,along,cross,top,bottom}
    const off=bg.getContext('2d')
    station(off,view,scheme,level)
    const v=off.createLinearGradient(0,0,0,h)
    v.addColorStop(0,'#0513249b');v.addColorStop(top/h,'#05132400')
    v.addColorStop(1-bottom/h,'#05132400');v.addColorStop(1,'#071424ab')
    rect(off,0,0,w,h,v)
    for(const [i,b] of buttons.entries()){
      const f=scheme.forks[i],[x,y]=xy(f.x,f.y)
      b.style.left=x+'px';b.style.top=y+'px'
    }
    hud.style.setProperty('--signal',min(91,max(46,q*1.67))+'px')
    refresh()
  }
  function arrive(){
    scored=true
    correct=route()===timetable[index]
    if(correct){
      trains++
      reward=100+min(4,streak++)*25
      railBonus+=reward
      $('.railCount b').textContent=trains+' / '+goal
      sound.play(streak>1?'perfect':'deliver',.61)
      api.rumble?.(67,.28)
    }else{
      streak=0
      hearts[2-missed].classList.add('out')
      missed++
      sound.play('cut',.61)
      api.rumble?.(164,.65)
    }
    locked.fill(true)
    refresh()
  }
  function update(dt){
    if(done)return
    t+=dt;tick+=dt;voice-=dt
    if(voice<=0){
      api.say?.(['walker','foot','scooter','car','hunter'][(index+level)%5])
      voice=10.4
    }
    if(showPad!==!!api.pad?.active){showPad=!showPad;advise()}
    if(tick>=period){
      if(missed>=3||++index===total){
        done=true;api.end(trains>=goal,{trains,missed,railBonus})
        return
      }
      tick-=period;dispatch()
    }
    const u=clip(tick/period)
    x=u<.5?.071+.668*u:u<.84?.405+(u-.5)*1.346:.86264+.36*smooth(clip((u-.92)/.08))
    const path=scheme.paths[route()]
    if(!locked[0]&&x>=scheme.forks[0].x){
      locked[0]=true
      for(let i=1;i<locked.length;i++)if(i!==path.node)locked[i]=true
      if(path.node)selected=path.node
      refresh()
    }
    if(path.node&&!locked[path.node]&&x>=scheme.forks[path.node].x){
      locked[path.node]=true
      refresh()
    }
    const deadline=locked[0]&&scheme.paths[timetable[index]].first!==path.first ? .5 : path.node ? .657 : .5
    clock.style.transform='scaleX('+clip(1-u/deadline)+')'
    if(!alerted&&u>.336&&route()!==timetable[index]){
      sound.play('countdown');alerted=true
    }
    if(u>=.84&&!scored)arrive()
    board=clip((u-.84)/.127)
  }
  function render(){
    const {w,h,q,xy,along}=view
    const moving=settings.motion!==false
    const aimed=route(),path=scheme.paths[aimed],dest=timetable[index]
    const tint=palette[dest],routeTint=scored&&!correct?'#ff533d':aimed===dest?tint:'#ffefaa'
    c.drawImage(bg,0,0,w,h)
    c.save()
    c.lineCap=c.lineJoin='round'
    c.beginPath()
    for(let i=0;i<130;i++){
      const a=i/142
      c.lineTo(...xy(a,path.y(a)))
    }
    for(const [color,width] of [[routeTint+'36',.82],['#182729',.31],[routeTint,.18]]){
      c.strokeStyle=color;c.lineWidth=max(3,width*q);c.stroke()
    }
    c.setLineDash([q*.39,q*.959])
    c.lineDashOffset=moving?-t*q*1.79:0
    c.lineWidth=.077*q;c.strokeStyle='#fcffec';c.stroke()
    c.restore()
    for(const fork of scheme.forks){
      const [x0,y0]=xy(fork.x,fork.y)
      halo(c,x0,y0,q*1.62,'#fee66f')
    }
    for(const p of scheme.paths)passengers(c,view,p,p.i,t,moving,scored&&correct&&aimed===p.i?board:0)
    // Crossing lamps flash independently of the first train's destination.
    for(const s of [-1,1]){
      const [px,py]=xy(.227+s*q*.724/along,.5+s*q*1.69/view.cross)
      const glow=!moving||sin(t*12)*s>0
      oval(c,px,py,q*.157,q*.157,'#273543')
      oval(c,px,py,q*.107,q*.107,glow?'#ff3e1f':'#96261a')
      if(glow)halo(c,px,py,q*.492,'#ff401e')
    }
    train(c,view,path,x,tint)
    // The destination is printed on the cab itself, independent of colour.
    if(x<.928){
      const size=max(18,.811*q),ahead=x-max(.948*q/along,.031)
      const [a,b]=xy(ahead,path.y(ahead))
      rect(c,a-size*.507,b-size*.527,size*1.014,size*1.054,'#052133',size*.153)
      rect(c,a-size*.433,b-size*.459,size*.866,size*.918,tint,size*.093)
      c.textBaseline='middle'
      c.textAlign='center'
      c.font='400 '+.71*size+'px Anton, Impact, sans-serif'
      c.fillStyle='#061826'
      c.fillText(letters[dest],a,b+size*.026)
    }
    for(const [i,lane] of scheme.stops.entries()){
      const [a,b]=xy(.939,lane)
      const size=min(96,max(29,1.43*q)),r=size*.17
      const color=palette[i],lit=dest===i
      if(lit){
        halo(c,a,b,size*1.327,color)
        if(moving){
          c.beginPath();c.arc(a,b,size*(.825+.076*sin(t*5)),0,TAU)
          c.lineWidth=2;c.strokeStyle=color+'a1';c.stroke()
        }
      }
      const wrong=scored&&aimed===i&&!correct
      c.save();c.translate(a,b)
      rect(c,-size*.54,-size*.41,size*1.08,size,'#07192795',r)
      rect(c,-size*.55,-size*.55,size*1.1,size*1.1,wrong?'#ff6e59':color,r)
      rect(c,-size*.488,-size*.488,size*.976,size*.976,lit?color:'#071e2b',r*.68)
      c.font='400 '+.695*size+'px Anton, Impact, sans-serif'
      c.textAlign='center';c.textBaseline='middle'
      c.fillStyle=lit?'#061b2b':wrong?'#ff6e59':color
      c.fillText(letters[i],0,size*.033)
      if(lit&&correct&&scored){
        for(let j=0;j<15;j++){
          const phase=j*TAU/15,rad=size*(.55+board*.96)
          rect(c,rad*cos(phase),rad*sin(phase)+size*board*board*.35,size*.081,size*.129,j%2?'#fff':color)
        }
      }
      c.restore()
    }
    if(level>0&&moving){
      c.strokeStyle=level===1?'#deedff47':'#ffffffae'
      c.lineWidth=level===1?1.12:2.6
      c.beginPath()
      for(let j=0;j<140;j++){
        const a=((j*.5473+t*(level===1?.108:.028))%1)*w
        const b=((j*.4687+t*(level===1?1.11:.106))%1)*h
        c.moveTo(a,b);c.lineTo(a+(level===1?2.54:.41),b+(level===1?10:2.56))
      }
      c.stroke()
    }
  }
  dispatch();resize()
  function dispose(){
    done=true
    scene.width=bg.width=1
    hud.classList.remove('terminal')
    hud.style.removeProperty('--signal')
    for(const b of buttons)b.onclick=b.onkeydown=b.onkeyup=null
  }
  return {update,render,resize,handle,dispose,suspendMeter(){}}
}
