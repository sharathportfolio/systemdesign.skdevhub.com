'use client';
import {useState} from 'react';
import {chapterFor} from '../meta';
import {defaults,estimate,tokenBucket,base62,chooseRendition,tumblingAverages,fanout,notificationDecision,type Key} from '../model';
import './designs.css';
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2});
function Capacity({design}:{design:Key}){
 const d=defaults[design], [values,setValues]=useState<Record<keyof typeof d,string>>({daily:String(d.daily),size:String(d.size),days:String(d.days),peak:String(d.peak)});
 const valid=Object.values(values).every(v=>v!==''&&Number.isFinite(+v)&&+v>=0)&&+values.peak>=1;
 const r=valid?estimate(+values.daily,+values.size,+values.days,+values.peak):null;
 return <><h3>Capacity estimation</h3><div className="sd6-fields">
 {([['daily','Events per day'],['size','Bytes per event'],['days','Retention days'],['peak','Peak multiplier']] as const).map(([k,l])=><label key={k}>{l}<input type="number" min={k==='peak'?1:0} value={values[k]} onChange={e=>setValues(v=>({...v,[k]:e.target.value}))}/></label>)}
 </div>{r?<table><tbody>{[['Average events/s',r.average],['Peak events/s',r.peak],['Payload GB/day',r.gb],['Retained TB',r.retainedTB]].map(([k,v])=><tr key={k}><th>{k}</th><td>{fmt(Number(v))}</td></tr>)}</tbody></table>:<p role="alert">Enter valid nonnegative values and a peak multiplier of at least 1.</p>}
 <small>Decimal units, constant load, excludes replicas, indexes and protocol overhead. For reads and writes, model each event type separately.</small>
 <button onClick={()=>setValues({daily:String(d.daily),size:String(d.size),days:String(d.days),peak:String(d.peak)})}>Reset</button></>;
}
function Bucket(){
 const [tokens,setTokens]=useState(5),[result,setResult]=useState('Ready');
 return <><h3>Token bucket</h3><p>Capacity 5 tokens, refill 1 token per second.</p><p aria-live="polite">{fmt(tokens)} tokens · {result}</p>
 <button onClick={()=>{const r=tokenBucket(tokens,0,1,5);setTokens(r.tokens);setResult(r.allowed?'Allowed':'429 rate limited')}}>Send request</button>
 <button onClick={()=>{setTokens(t=>Math.min(5,t+1));setResult('Advanced 1 second')}}>Advance 1 second</button>
 <button onClick={()=>{setTokens(5);setResult('Ready')}}>Reset</button></>;
}
function Encoder(){
 const [id,setId]=useState('12345');let code='Enter a nonnegative integer';
 try{if(/^\d{1,30}$/.test(id))code=base62(BigInt(id))}catch{}
 return <><h3>Base62 encoder</h3><label>Integer ID <input value={id} maxLength={30} onChange={e=>setId(e.target.value)}/></label><p aria-live="polite">Short code: {code}</p></>;
}
function Video(){
 const [speed,setSpeed]=useState(3000);
 const rate=chooseRendition(speed);
 return <><h3>Adaptive bitrate lab</h3><label>Available bandwidth (kbps) <input type="range" min={0} max={10000} step={100} value={speed} onChange={e=>setSpeed(+e.target.value)}/></label>
 <p aria-live="polite">{fmt(speed)} kbps · {rate?rate+' kbps rendition':'Insufficient bandwidth for the sample variants'}</p><small>Illustrative selection uses 80% of estimated bandwidth. Real players also consider buffer health.</small></>;
}
function Logs(){
 const [window,setWindow]=useState(60);
 const bins=tumblingAverages([{time:5,value:40},{time:20,value:80},{time:65,value:120},{time:85,value:60}],window);
 return <><h3>Log window aggregation</h3><label>Window size <select value={window} onChange={e=>setWindow(+e.target.value)}><option value={30}>30 seconds</option><option value={60}>60 seconds</option><option value={120}>120 seconds</option></select></label>
 <table><thead><tr><th>Window start</th><th>Events</th><th>Mean latency</th></tr></thead><tbody>{bins.map(b=><tr key={b.start}><td>{b.start}s</td><td>{b.count}</td><td>{b.average} ms</td></tr>)}</tbody></table><small>Sample event-time tumbling windows.</small></>;
}
function Feed(){
 const [followers,setFollowers]=useState(10000),[posts,setPosts]=useState(3),[mode,setMode]=useState<'write'|'read'>('write');
 const r=fanout(followers,posts,mode);
 return <><h3>Feed fan-out lab</h3><div className="sd6-fields"><label>Followers<input type="number" min={0} value={followers} onChange={e=>setFollowers(Math.max(0,+e.target.value))}/></label>
 <label>Posts<input type="number" min={0} value={posts} onChange={e=>setPosts(Math.max(0,+e.target.value))}/></label>
 <label>Strategy<select value={mode} onChange={e=>setMode(e.target.value as typeof mode)}><option value="write">Fan-out on write</option><option value="read">Fan-out on read</option></select></label></div>
 <p aria-live="polite">{fmt(r.inboxWrites)} inbox writes · {fmt(r.mergeCandidates)} candidates per reader in this simplified model.</p></>;
}
function Notification(){
 const [valid,setValid]=useState(true),[consent,setConsent]=useState(true),[quota,setQuota]=useState(1);
 return <><h3>Notification policy lab</h3><label><input type="checkbox" checked={valid} onChange={e=>setValid(e.target.checked)}/> Valid destination</label>
 <label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Consent granted</label>
 <label>Remaining quota <input type="number" min={0} value={quota} onChange={e=>setQuota(Math.max(0,+e.target.value))}/></label>
 <p aria-live="polite">{notificationDecision(valid,consent,quota)}</p></>;
}
export default function DesignLab({routeId}:{routeId:string}){
 const info=chapterFor(routeId);if(!info)return null;
 const {design,index,chapter}=info;
 const bucket=design.key==='rate-limiter'&&index===10, encoder=design.key==='url-shortener'&&index===15;
 const video=design.key==='youtube'&&/HLS|stream/i.test(chapter.title);
 const logs=design.key==='distributed-logging'&&/window|Flink/i.test(chapter.title);
 const feed=design.key==='instagram'&&/fan-out|read newsfeed/i.test(chapter.title);
 const notification=design.key==='notification'&&/preferences|rate limiting|complete notification/i.test(chapter.title);
 const capacity=/throughput|storage|memory|bandwidth|dau/i.test(chapter.title);
 if(!bucket&&!encoder&&!video&&!logs&&!feed&&!notification&&!capacity)return null;
 return <section className="vr-panel vr-lab sd6-lab" key={routeId}>
 {bucket?<Bucket/>:encoder?<Encoder/>:video?<Video/>:logs?<Logs/>:feed?<Feed/>:notification?<Notification/>:<Capacity design={design.key as Key}/>}
 </section>;
}
