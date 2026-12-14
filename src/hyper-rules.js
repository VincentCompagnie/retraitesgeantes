// Orthogonal walking lanes. Numbering is independent of the screen orientation.
export const COLS=13, ROWS=7, PITCH=2.3, STOCK=6
export const cell=(x,y)=>x+y*COLS, col=id=>id%COLS, row=id=>Math.floor(id/COLS)
export const entries=[cell(0,1),cell(0,5)], shelves=[cell(12,1),cell(12,5)], checkout=cell(0,3)
const fixed=new Set([3,6,9].flatMap(x=>[1,2,4,5].map(y=>cell(x,y))))
const grid=Array.from({length:COLS*ROWS},(_,i)=>i)
export const sites=grid.filter(i=>!fixed.has(i)&&col(i)>0&&col(i)<COLS-1)
const adjacent=grid.map(i=>[i+1,i-1,i+COLS,i-COLS].filter(j=>
  j>=0 && j<grid.length && Math.abs(col(i)-col(j))<=1 && !fixed.has(j)))
export const offers=[
  {id:'sample',name:'Dégustation',desc:'Ralentit',icon:'sandwich',price:4,range:2.08,delay:.82,power:.99,color:0xffae27},
  {id:'coupon',name:'Bons de réduction',desc:'En groupe',icon:'ticket-percent',price:6,range:2.26,delay:1.04,power:1.56,color:0xff4578},
  {id:'till',name:'Caisse express',desc:'Vise les chariots',icon:'barcode',price:8,range:2.72,delay:.59,power:1.58,color:0x13d5c9}
]
export const waves=[
  {title:'Les lève-tôt',formation:'pP dD pP pD sS',delay:.61},
  {title:'Le car du club',formation:'SdP pDs sDpP SsdP',delay:.49},
  {title:'Tout doit disparaître',formation:'DSsP psDS pPdDsS SpDsPS',delay:.44}
].map(w=>({...w,count:w.formation.replaceAll(' ','').length}))
const profiles={p:['foot',2.08,6.1],d:['walker',1.64,8.05],s:['scooter',2.65,7.15]}
export const intercomDelay=13

export function queueFor(wave,door){
  return waves[wave].formation.replaceAll(' ','').split('')
    .filter(sign=>Number(sign===sign.toUpperCase())===door)
    .map(sign=>profiles[sign.toLowerCase()][0])
}

// Flood each destination backwards. A new counter is legal only if all three
// destinations and every shopper already in an aisle are still connected.
function distances(goal,blocked){
  const dist=new Int16Array(grid.length).fill(-1),queue=[goal]
  dist[goal]=0
  for(let n=0;n<queue.length;n++){
    const i=queue[n]
    for(const j of adjacent[i])if(dist[j]===-1&&!blocked.has(j)){
      dist[j]=dist[i]+1
      queue.push(j)
    }
  }
  return dist
}
function routes(blocked){
  return [...shelves,checkout].map(goal=>distances(goal,blocked))
}
function step(i,dest,paths){
  const dist=paths[dest],goal=dest===2?checkout:shelves[dest]
  // Stay in the product's aisle if there are two equally short paths.
  let best=i,cost=Infinity
  for(const j of adjacent[i]){
    if(dist[j]<0||dist[j]>=dist[i])continue
    const score=Math.abs(row(j)-row(goal))+(col(j)===col(i)?.15:0)
    if(score<cost){best=j;cost=score}
  }
  return best
}
export function trace(i,dest,paths){
  const path=[i]
  while(paths[dest][i]>0){i=step(i,dest,paths);path.push(i)}
  return path
}
export const upgradeCost=t=>Math.ceil(t.type.price*.75)
export class HyperRush{
  constructor(emit=()=>{}){
    this.emit=emit
    this.stands=new Map()
    this.paths=routes(this.stands)
    this.shoppers=[]
    this.stock=[STOCK,STOCK]
    this.lost=[0,0]
    this.credits=18
    this.wave=0
    this.mic=0
    this.freeze=0
    this.recovered=0
    this.calm=0
    this.spawned=0
    this.time=0
    this.active=false
    this.finished=false
    this.outcome=null
  }
  preview(id){
    if(!sites.includes(id)||this.stands.has(id))return null
    if(this.shoppers.some(m=>m.from===id||m.to===id))return null
    const blocked=new Set(this.stands.keys())
    blocked.add(id)
    const paths=routes(blocked)
    const exit=paths[2]
    if([...entries,...shelves].some(i=>exit[i]<0)||this.shoppers.some(m=>exit[m.to]<0))return null
    return paths
  }
  buy(id,kind){
    if(this.finished)return
    const stand=this.stands.get(id)
    if(stand){
      if(stand.level===2)return 'Ce stand est déjà au maximum.'
      const fee=upgradeCost(stand)
      if(this.credits<fee)return 'Amélioration · '+fee+' crédits nécessaires'
      this.credits-=fee
      stand.paid+=fee
      stand.level++
      this.emit('upgrade',stand)
      return
    }
    const type=offers[kind]
    const missing=type.price-this.credits
    if(missing>0)return 'Il vous manque '+missing+(missing===1?' crédit.':' crédits.')
    if(this.shoppers.some(m=>m.from===id||m.to===id))return 'Un client passe devant le stand !'
    const next=this.preview(id)
    if(!next)return 'Laissez un passage vers les rayons et la caisse.'
    this.paths=next
    const item={id,type,level:1,paid:type.price,cool:0}
    this.stands.set(id,item)
    this.credits-=type.price
    this.emit('place',item)
  }
  sell(id){
    if(this.active||this.finished)return 'Revente entre les vagues uniquement.'
    const item=this.stands.get(id)
    if(!item)return 'Touchez un stand à revendre.'
    this.credits+=item.paid
    this.stands.delete(id)
    this.paths=routes(this.stands)
    this.emit('sale',item)
  }
  launch(){
    if(this.active||this.finished)return
    this.active=true
    this.spawned=0
    this.cursor=0
    this.next=.18
    this.mic=0
    this.freeze=0
    this.emit('launch',this.wave)
  }
  announce(){
    if(!this.active||this.finished||this.mic>0)return
    this.mic=intercomDelay
    this.freeze=2.8
    this.emit('announce')
  }
  spawn(sign){
    const target=Number(sign===sign.toUpperCase())
    const [kind,speed,base]=profiles[sign.toLowerCase()]
    const max=base*[1,1.31,1.9][this.wave]
    const slot=this.spawned++
    const start=entries[target]
    const m={kind,slot,hp:max,max,speed:speed*(1+this.wave*.057),slow:0,carry:false,target,
      x:-1.3,y:row(start),from:start,to:start,wait:0,drift:(slot%3-1)*.39}
    this.shoppers.push(m)
    this.emit('arrive',m)
  }
  // Returns true only once the shopper has passed through the checkout.
  walk(m,dt){
    if(this.freeze>0)return false
    m.slow=Math.max(0,m.slow-dt)
    m.wait=Math.max(0,m.wait-dt)
    if(m.wait>0)return false
    const dx=col(m.to)-m.x,dy=row(m.to)-m.y,d=Math.hypot(dx,dy)
    const ds=m.speed*dt*(m.carry?.81:1)*(m.slow>0?.46:1)
    if(d>ds){
      m.x+=dx*ds/d;m.y+=dy*ds/d
      return false
    }
    m.from=m.to
    m.x=col(m.to);m.y=row(m.to)
    if(m.carry&&m.to===checkout){
      this.lost[m.target]++
      this.emit('escape',m)
      return true
    }
    if(!m.carry&&m.to===shelves[m.target]){
      if(this.stock[m.target]){
        this.stock[m.target]--
        m.carry=true;m.wait=.48
        this.emit('take',m)
      }else if(this.stock[1-m.target])m.target=1-m.target
      else {m.wait=.33;return false}
    }
    m.to=step(m.from,m.carry?2:m.target,this.paths)
    return false
  }
  divert(t,dt){
    t.cool-=dt
    if(t.cool>0)return
    const type=t.type, range=type.range+(t.level-1)*.46
    const candidates=this.shoppers.filter(m=>m.hp>0 && m.x>=-.25 &&
      (col(t.id)-m.x)**2+(row(t.id)-m.y)**2<=range*range)
    if(!candidates.length)return
    const priority=m=>m.carry?this.paths[2][m.to]:24+this.paths[m.target][m.to]
    candidates.sort((a,b)=>priority(a)-priority(b))
    const sample=type.id==='sample',coupon=type.id==='coupon'
    if(sample)candidates.sort((a,b)=>a.slow-b.slow)
    const targets=candidates.slice(0,coupon?3:1)
    t.cool=type.delay*(t.level===2?.8:1)
    for(const m of targets){
      if(sample)m.slow=t.level===2?2.45:1.95
      const bonus=type.id==='till'&&m.carry?1.6:coupon&&m.slow>0?1.5:1
      m.hp-=type.power*bonus*(t.level===2?1.5:1)
    }
    this.emit('fire',t,targets)
  }
  tick(dt){
    if(!this.active||this.finished)return
    this.time+=dt
    this.freeze=Math.max(0,this.freeze-dt)
    this.mic=Math.max(0,this.mic-dt)
    const wave=waves[this.wave]
    if(this.freeze<=0&&this.cursor<wave.formation.length&&(this.next-=dt)<=0){
      const letter=wave.formation[this.cursor++]
      if(letter!==' ')this.spawn(letter)
      this.next=letter===' '?.56:wave.delay
    }
    for(const t of this.stands.values())this.divert(t,dt)
    for(let i=this.shoppers.length-1;i>=0;i--){
      const m=this.shoppers[i]
      if(m.hp<=0){
        this.credits++
        this.calm++
        if(m.carry){this.stock[m.target]++;this.recovered++}
        this.emit('calm',m)
      }else if(!this.walk(m,dt))continue
      this.shoppers.splice(i,1)
      if(this.lost.includes(STOCK))return this.end(false)
    }
    if(!this.shoppers.length&&this.spawned===wave.count){
      if(this.wave===waves.length-1)return this.end(true)
      this.active=false
      this.freeze=0
      this.wave++
      this.credits+=4
      this.spawned=0
      this.emit('break',this.wave)
    }
  }
  end(win){
    this.finished=true
    this.active=false
    const escaped=this.lost[0]+this.lost[1],savedStock=2*STOCK-escaped
    const hyperBonus=35*this.calm+(win?40*savedStock:0)
    this.outcome={win,result:{savedStock,escaped,recovered:this.recovered,hyperBonus}}
    this.emit('end',this.outcome)
  }
}
