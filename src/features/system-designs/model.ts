export type DesignKey='airbnb'|'search-systems'|'whatsapp';
export type CapacityInputs={dau:number;peak:number;years:number;searches:number;views:number;activity:number;results:number;media:number;fanout:number};
export function capacityDefaults(key:DesignKey):CapacityInputs{
  return {dau:key==='airbnb'?1e7:key==='search-systems'?1e8:1e9,peak:5,years:10,searches:.3,views:.6,activity:key==='whatsapp'?10:5,results:10,media:1,fanout:1};
}
export type Field=[key:keyof CapacityInputs,label:string,min:number,max:number];
export function capacityFields(key:DesignKey):Field[]{
 const common:Field[]=[['dau','Daily active users',0,1e12],['peak','Peak multiplier',1,1000],['years','Retention years',0,100]];
 const extra:Field[]=key==='airbnb'?[['searches','Searches per guest/day',0,1e6],['views','Views per guest/day',0,1e6]]:key==='search-systems'?[['activity','Searches per user/day',0,1e6],['results','Results per search',0,10000]]:[['activity','Messages per user/day',0,1e6],['media','Media messages (%)',0,100],['fanout','Mean recipient deliveries',1,1e6]];
 return [...common,...extra];
}
export const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2});
export function estimate(key:DesignKey,m:CapacityInputs):[string,string][]{
 for(const [k,,min,max] of capacityFields(key))if(!Number.isFinite(m[k])||m[k]<min||m[k]>max)throw Error('Invalid '+k);
 const n=m.dau,p=m.peak,y=m.years;
 if(key==='airbnb'){
  const own=n*.02,gu=n-own,w=own/7+gu/30,r=gu*(m.searches+m.views),gb=(own/7*500000+gu/30*1000)/1e9,eg=gu*(m.searches*10+m.views)*500000/86400/1e6;
  return [['Owner / guest DAU',fmt(own)+' / '+fmt(gu)],['Average / peak writes',fmt(w/86400)+' / '+fmt(w/86400*p)+' RPS'],['Average / peak selected reads',fmt(r/86400)+' / '+fmt(r/86400*p)+' RPS'],['Stored payload/day',fmt(gb)+' GB'],['Retention payload',fmt(gb*365*y/1000)+' TB'],['Average ingress / egress payload',fmt(gb*1000/86400)+' / '+fmt(eg)+' MB/s']];
 }
 if(key==='search-systems'){
  const q=n*m.activity,gb=n*200/1e9,eg=q*m.results*200/86400/1e6;
  return [['Searches/day',fmt(q)],['Average / peak query rate',fmt(q/86400)+' / '+fmt(q/86400*p)+' QPS'],['Indexed source payload/day',fmt(gb)+' GB'],['Retention payload',fmt(gb*365*y/1000)+' TB'],['Average ingress / egress payload',fmt(gb*1000/86400)+' / '+fmt(eg)+' MB/s']];
 }
 const messages=n*m.activity,f=m.media/100,gb=messages*((1-f)*100+f*250000)/1e9,eg=gb*1000*m.fanout/86400;
 return [['Messages/day',fmt(messages)],['Average / peak messages/s',fmt(messages/86400)+' / '+fmt(messages/86400*p)],['Illustrative 3 writes/message',fmt(messages*3/86400)+' ops/s'],['Logical payload/day',fmt(gb/1000)+' TB'],['Retention payload',fmt(gb*365*y/1e6)+' PB'],['Average ingress / delivery payload',fmt(gb*1000/86400)+' / '+fmt(eg)+' MB/s']];
}
export function concurrentBooking(mode:'atomic'|'unsafe',overlap:boolean){
 const conflict=mode==='atomic'&&overlap,violation=mode==='unsafe'&&overlap;
 return {first:201,second:conflict?409:201,violation,summary:violation?'VIOLATED — overlapping holds':conflict?'Preserved — one winner':'Preserved — disjoint dates'};
}
const samplePosts=[
 {id:1001,text:'quantum physics',date:'2026-12-18'},
 {id:1002,text:'quantum computing tutorial',date:'2026-12-20'},
 {id:1003,text:'quantum computing research',date:'2026-12-21'},
 {id:1004,text:'database indexing tutorial',date:'2026-12-22'},
 {id:1005,text:'cloud quantum computing',date:'2026-12-22'}
];
export function distance(a:string,b:string){
 let row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next;}return row[b.length];
}
export function searchPosts(query:string,correction:boolean){
 const tokens=query.trim().toLowerCase().slice(0,100).split(/\s+/).filter(Boolean);
 const dict=[...new Set(samplePosts.flatMap(x=>x.text.split(' ')))];
 const terms=tokens.map(t=>{
  if(!correction||dict.includes(t))return t;
  const near=dict.map(w=>({w,d:distance(t,w)})).sort((a,b)=>a.d-b.d);
  return near[0].d<=1?near[0].w:t;
 });
 const posts=samplePosts.filter(x=>terms.length&&terms.every(t=>x.text.split(' ').includes(t))).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
 return {terms,posts};
}
export const properties=[{name:'Marina studio',city:'Chennai',price:3200},{name:'City apartment',city:'Chennai',price:4800},{name:'Garden flat',city:'Bengaluru',price:4200}];
export function searchProperties(city:string,max:number){if(!Number.isFinite(max)||max<0)throw Error('Invalid price');return properties.filter(p=>(city==='All'||city===p.city)&&p.price<=max);}
export type MessageState='NONE'|'PENDING'|'DELIVERED'|'READ';
export type MessageAction='send-online'|'send-offline'|'reconnect'|'read'|'reset';
export function messageTransition(state:MessageState,action:MessageAction):MessageState{
 if(action==='reset')return 'NONE';
 if(state==='NONE'&&action==='send-online')return 'DELIVERED';
 if(state==='NONE'&&action==='send-offline')return 'PENDING';
 if(state==='PENDING'&&action==='reconnect')return 'DELIVERED';
 if(state==='DELIVERED'&&action==='read')return 'READ';
 return state;
}
