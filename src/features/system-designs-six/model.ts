export type Key='distributed-logging'|'rate-limiter'|'url-shortener'|'instagram'|'notification'|'youtube';
export const defaults:Record<Key,{daily:number;size:number;days:number;peak:number}>={
 'distributed-logging':{daily:300000*86400,size:166.67,days:30,peak:3},
 'rate-limiter':{daily:100000000,size:100,days:1,peak:5},
 'url-shortener':{daily:150000000,size:500,days:3650,peak:5},
 instagram:{daily:50000000,size:4320000,days:3650,peak:5},
 notification:{daily:50000000,size:2450,days:3650,peak:5},
 youtube:{daily:400000,size:600000000,days:3650,peak:5}
};
export function estimate(daily:number,size:number,days:number,peak:number){
 if([daily,size,days,peak].some(n=>!Number.isFinite(n)||n<0)||peak<1)throw Error('Invalid workload');
 return {average:daily/86400,peak:daily/86400*peak,gb:daily*size/1e9,retainedTB:daily*size*days/1e12};
}
export function tokenBucket(tokens:number,elapsed:number,rate:number,capacity:number){
 if([tokens,elapsed,rate,capacity].some(n=>!Number.isFinite(n)||n<0)||capacity<1||tokens>capacity)throw Error('Invalid bucket');
 const available=Math.min(capacity,tokens+elapsed*rate);
 return {allowed:available>=1,tokens:available>=1?available-1:available};
}
export function base62(n:bigint){
 if(n<0n)throw Error('Negative ID');
 const alphabet='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';let out='';
 do{out=alphabet[Number(n%62n)]+out;n/=62n;}while(n);
 return out;
}
export function windowCount(times:number[],now:number,window:number){
 if(window<=0)throw Error('Invalid window');
 return times.filter(t=>t>now-window&&t<=now).length;
}
export function chooseRendition(kbps:number){
 if(!Number.isFinite(kbps)||kbps<0)throw Error('Invalid bandwidth');
 const rates=[400,1000,2500,5000];return [...rates].reverse().find(r=>r<=kbps*.8)??null;
}
export function tumblingAverages(events:{time:number;value:number}[],window:number){
 if(!Number.isFinite(window)||window<=0)throw Error('Invalid window');
 const bins=new Map<number,{sum:number;count:number}>();
 for(const e of events){if(!Number.isFinite(e.time)||!Number.isFinite(e.value))throw Error('Invalid event');
 const start=Math.floor(e.time/window)*window,b=bins.get(start)??{sum:0,count:0};b.sum+=e.value;b.count++;bins.set(start,b);}
 return [...bins].sort((a,b)=>a[0]-b[0]).map(([start,b])=>({start,average:b.sum/b.count,count:b.count}));
}
export function fanout(followers:number,posts:number,mode:'write'|'read'){
 if(!Number.isFinite(followers)||!Number.isFinite(posts)||followers<0||posts<0)throw Error('Invalid workload');
 return {inboxWrites:mode==='write'?followers*posts:0,mergeCandidates:mode==='read'?posts:0};
}
export function notificationDecision(valid:boolean,consent:boolean,quota:number){
 if(!Number.isFinite(quota)||quota<0)throw Error('Invalid quota');
 return !valid?'Invalid destination':!consent?'Preference blocked':quota===0?'Rate limited':'Queue for delivery';
}
