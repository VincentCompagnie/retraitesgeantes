import {lines} from './bingo.js'
export const stages = [
  {name:'Saint-Rémy-de-Provence',region:'Provence',count:12,speed:6.8,spacing:16, waves:2},
  {name:'Pont-l’Évêque',region:'Normandie',count:15,speed:7.6,spacing:15, waves:3},
  {name:'Chamonix',region:'Haute-Savoie',count:18,speed:8.5,spacing:14, waves:3}
]
export const cuts=[
  ['Protection des victimes','Bernard et Chantal passent chacun de 4 000 à 4 100 € par mois. Le foyer pour femmes victimes de violences ferme son accueil de nuit.'],
  ['Éducation','Gérard décroche ses 50 € de plus. À l’école, les élèves de CE2 gagnent aussi quelque chose. Huit camarades par classe.'],
  ['Justice','La pension de Nicole a suivi l’inflation. Son audience au tribunal, elle, est reportée à 2034.'],
  ['Santé','Francis a sauvé ses 50 €. Les urgences de son village sont désormais à 50 kilomètres.'],
  ['Transports','La pension de Monique augmente en janvier. Le dernier bus du soir passe en décembre.'],
  ['Petite enfance','Le maire promet une place en crèche à chaque enfant. Dès qu’il aura six ans.'],
  ['Logement','La pension de Marcel prend 2,5 %. Le logement social de sa petite-fille perd son toit.'],
  ['Culture','Yvette touche 600 € de plus par an. La bibliothèque municipale ouvre désormais pour les Journées du patrimoine.'],
  ['Services publics','Les pensions suivent le coût de la vie. Pour renouveler sa carte d’identité, il faut désormais suivre le Tour de France.'],
  ['Environnement','Les 50 € sont arrivés à l’heure. Les travaux contre les inondations attendront la prochaine crue.'],
  ['Insertion','Henri a conservé sa hausse. Sa petite-fille a perdu sa bourse. Elle emménage chez lui jeudi.'],
  ['Hôpital','Le taux d’indexation est rétabli. Pour le taux d’encadrement à l’hôpital, merci de rappeler demain.']
]
export const personas={
  scooter:['Chantal',0,1], foot:['Bernard',1,0], walker:['Monique',2,1],
  hunter:['Gérard',3,0],car:['Marcel',4,0],bike:['Le coursier',5,0]
}
export const portrait = (type)=>'<span class="portrait face'+personas[type][1]+'"></span>'
export const read=(k,fallback)=>{
  try{return JSON.parse(localStorage.getItem('rg1.'+k))??fallback}catch{return fallback}
}
export const save=(k,v)=>{try{localStorage.setItem('rg1.'+k,JSON.stringify(v))}catch{}}
export const found=new Set(read('boomer',[]))
let queue=[]
export function nextLine(){
  if(!queue.length){
    const fresh=[],old=[]
    lines.forEach((v,i)=>(found.has(i)?old:fresh).push(i))
    const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
    queue=shuffle(fresh).concat(shuffle(old))
  }
  const i=queue.shift(),fresh=!found.has(i)
  found.add(i)
  if(fresh)save('boomer',[...found])
  return {text:lines[i],fresh,index:i}
}
