'use client';
import { useState } from 'react';
import { systemDesignChapter } from '../design-meta';
import { capacityDefaults, capacityFields, estimate, fmt, concurrentBooking, searchPosts, searchProperties, messageTransition, type CapacityInputs, type DesignKey, type MessageState } from '../model';
import './system-designs.css';

function Results({rows}:{rows:[string,string][]}){return <div className="tablewrap" aria-live="polite"><table><tbody>{rows.map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}</tbody></table></div>}
function CapacityLab({design}:{design:DesignKey}){
 const [inputs,setInputs]=useState<CapacityInputs>(()=>capacityDefaults(design));
 const [error,setError]=useState('');
 return <><h3>Capacity estimation lab</h3><p>Change source workload assumptions. Decimal units, constant ingestion.</p>
  <div className="sd-fields">{capacityFields(design).map(([k,label,min,max])=><label key={k}>{label}<input type="number" min={min} max={max} step="any" value={inputs[k]} onChange={e=>{const n=Number(e.target.value);if(!e.target.value||!Number.isFinite(n)||n<min||n>max){setError('Enter a valid number within the allowed range. Previous estimate retained.');return;}setError('');setInputs(old=>({...old,[k]:n}));}}/></label>)}</div>
  {error&&<p role="alert">{error}</p>}<Results rows={estimate(design,inputs)}/><button type="button" onClick={()=>{setInputs(capacityDefaults(design));setError('')}}>Reset source assumptions</button>
  <small>Payload estimates exclude replicas, indexes, metadata, protocol overhead and retries. Cache sizing needs a measured hot working set. Writes and reads are modeled separately.</small></>;
}
function BookingLab(){
 const [mode,setMode]=useState<'atomic'|'unsafe'>('atomic'),[overlap,setOverlap]=useState(true);
 const [result,setResult]=useState<ReturnType<typeof concurrentBooking>|null>(null);
 return <><h3>Concurrent booking lab</h3><p>Two guests attempt to reserve the same property. Compare atomic inventory enforcement with an unsafe read-then-write.</p><div className="sd-fields"><label>Reservation method<select value={mode} onChange={e=>{setMode(e.target.value as typeof mode);setResult(null)}}><option value="atomic">Atomic inventory constraint</option><option value="unsafe">Unsafe read then write</option></select></label><label>Date overlap<select value={overlap?'yes':'no'} onChange={e=>{setOverlap(e.target.value==='yes');setResult(null)}}><option value="yes">Both request same dates</option><option value="no">Different dates</option></select></label></div>
 <div className="actions"><button type="button" onClick={()=>setResult(concurrentBooking(mode,overlap))}>Run concurrent requests</button><button type="button" onClick={()=>setResult(null)}>Reset</button></div>
 {result?<><Results rows={[['Guest A','201 · Hold created'],['Guest B',result.second===409?'409 · Conflicting dates':'201 · Hold created'],['Inventory invariant',result.summary]]}/><p className={result.violation?'sd-bad':'sd-ok'}>{result.summary}</p></>:<p aria-live="polite">Ready · no holds or bookings.</p>}<small>Illustrative interleaving. No payment is executed; enforce non-overlap atomically in the real inventory store.</small></>;
}
function SearchLab(){
 const [query,setQuery]=useState('quantom computing'),[correction,setCorrection]=useState(true);
 const {terms,posts}=searchPosts(query,correction);
 return <><h3>Interactive search lab</h3><p>Miniature term matching with edit-distance correction and chronological ranking.</p><div className="sd-fields"><label>Query<input value={query} maxLength={100} onChange={e=>setQuery(e.target.value)}/></label><label>Correction<select value={correction?'on':'off'} onChange={e=>setCorrection(e.target.value==='on')}><option value="on">Enable typo correction</option><option value="off">Exact terms</option></select></label></div>
 <p>Normalized query: <strong>{terms.join(' ')||'—'}</strong></p><p aria-live="polite">{posts.length} matching posts · newest first</p>
 {posts.length?<Results rows={posts.map(p=>['#'+p.id+' · '+p.text,p.date])}/>:<p>No matching posts.</p>}<small>Small synthetic corpus; the real index uses postings, analyzers and bounded candidate generation.</small></>;
}
function PropertySearchLab(){
 const [city,setCity]=useState('Chennai'),[price,setPrice]=useState('5000');
 const valid=price!==''&&Number.isFinite(Number(price))&&Number(price)>=0;
 const rows=valid?searchProperties(city,Number(price)):[];
 return <><h3>Property search lab</h3><p>Filter indexed listings. Search results do not guarantee availability.</p><div className="sd-fields"><label>City<select value={city} onChange={e=>setCity(e.target.value)}>{['Chennai','Bengaluru','All'].map(x=><option key={x}>{x}</option>)}</select></label><label>Max nightly price (₹)<input type="number" min={0} value={price} onChange={e=>setPrice(e.target.value)}/></label></div>
 {!valid?<p role="alert">Enter a valid non-negative price.</p>:rows.length?<Results rows={rows.map(p=>[p.name+' · '+p.city,'₹'+fmt(p.price)])}/>:<p>No matching listings.</p>}</>;
}
function ChatLab(){
 const [online,setOnline]=useState(true),[draft,setDraft]=useState('Hello from SystemCraft'),[message,setMessage]=useState(''),[state,setState]=useState<MessageState>('NONE');
 const status=state==='PENDING'?'✓ Sent · pending offline':state==='DELIVERED'?'✓✓ Delivered':'✓✓ Read';
 return <><h3>Message delivery lab</h3><p>Simulate durable acceptance, offline storage, reconnect and read acknowledgment.</p><div className="sd-fields"><label>Recipient connection<select value={online?'online':'offline'} onChange={e=>setOnline(e.target.value==='online')}><option value="online">Online</option><option value="offline">Offline</option></select></label><label>Message<input value={draft} maxLength={120} onChange={e=>setDraft(e.target.value)}/></label></div>
 <div className="actions"><button type="button" disabled={state!=='NONE'||!draft.trim()} onClick={()=>{setMessage(draft.trim());setState(s=>messageTransition(s,online?'send-online':'send-offline'))}}>Send message</button><button type="button" onClick={()=>{setOnline(true);setState(s=>messageTransition(s,'reconnect'))}}>Reconnect</button><button type="button" disabled={state!=='DELIVERED'} onClick={()=>setState(s=>messageTransition(s,'read'))}>Mark read</button><button type="button" onClick={()=>{setState('NONE');setMessage('')}}>Reset</button></div>
 {state==='NONE'?<p aria-live="polite">No message sent.</p>:<><strong>{message}</strong><Results rows={[['Message ID','msg_001'],['Durable record','Persisted once'],['Status',status]]}/></>}<small>Local simulation only; real delivery requires a recipient acknowledgment and durable deduplication.</small></>;
}
const schemas:Record<DesignKey,[string,string][]>={
 airbnb:[['Properties','property_id PK\nowner_id\nlocation\nnightly_price'],['Reservations','reservation_id PK\nproperty_id FK\ncheck_in / check_out\nstatus / expires_at'],['Inventory','property_id + date PK\nreservation_id'],['Payments','payment_id PK\nreservation_id\nprovider_reference']],
 'search-systems':[['Posts','post_id PK\nauthor_id\ntext\ncreated_at / visibility'],['Inverted postings','term\nshard\ndocument IDs / positions'],['Index events','event_id PK\npost_id\nversion / operation'],['Cursor','sort values\nunique post_id']],
 whatsapp:[['Messages','conversation_id + sequence PK\nmessage_id\nsender_device_id\nciphertext'],['Receipts','message_id + recipient_id PK\nstatus / updated_at'],['Membership','group_id + user_id PK\nrole / version'],['Device sessions','device_id PK\nhandler_id / lease expiry']]
};
function SchemaLab({design}:{design:DesignKey}){return <><h3>Proposed data model</h3><div className="sd-schema">{schemas[design].map(([name,fields])=><div key={name}><strong>{name}</strong><pre>{fields}</pre></div>)}</div><small>Logical schemas; cross-store relationships are not database-enforced foreign keys.</small></>}
export function apiExample(design:DesignKey,chapter:number,index:number):[string,string]{
 const auth='\nAuthorization: Bearer <token>';
 const json=(data:object)=>JSON.stringify(data,null,2);
 if(design==='airbnb'){
  if(chapter===7)return index===0?['POST /v1/properties'+auth+'\n\n'+json({name:'Marina studio',city:'Chennai',nightlyPrice:4000,currency:'INR',imageIds:['img_123']}),'201 Created · property_id']:['POST /v1/uploads'+auth+'\n\n'+json({type:'image/jpeg',sizeBytes:450000}),'201 Created · upload URL, object ID'];
  if(chapter===8)return [(index===0?'GET /v1/owners/owner_123/bookings':'GET /v1/me/bookings')+'?limit=20'+auth,'200 OK · bookings[], nextCursor'];
  if(chapter===9)return ['GET /v1/properties/search?city=Chennai&check_in=2027-01-10&check_out=2027-01-15&limit=20'+auth,'200 OK · properties[], nextCursor'];
  if(chapter===10)return ['GET /v1/properties/property_123'+auth,'200 OK · property, availabilitySnapshot, media'];
  if(chapter===11)return index===0?['POST /v1/booking-sessions'+auth+'\nIdempotency-Key: booking_123\n\n'+json({propertyId:'property_123',checkIn:'2027-01-10',checkOut:'2027-01-15'}),'201 Created · holdId, expiresAt; 409 Conflict if unavailable']:['POST /v1/payment-webhooks\nProvider-Signature: <signature>\n\n'+json({eventId:'evt_123',holdId:'hold_123',status:'succeeded'}),'200 OK · idempotent processing; verify signature and payment before confirmation'];
 }
 if(design==='search-systems')return ['GET /v1/search?query=quantum%20computing&limit=10'+auth,'200 OK · hits[], nextCursor'];
 if(chapter===8)return [json({type:index===0?'message.delivered':'message.read',messageId:'msg_123',deviceId:'device_b'}),'receipt.updated · status'];
 if(chapter===9)return [json(index===0?{type:'presence.heartbeat',deviceId:'device_a'}:{type:'presence.subscribe',userId:'user_b'}),'presence.updated · authorized status'];
 if(chapter===10)return [json({type:'group.message.send',groupId:'group_1',clientMessageId:'msg_123',ciphertext:'<encrypted payload>'}),'message.ack · messageId'];
 return ['wss://chat.example/v1/connect\n\n'+json({type:'message.send',clientMessageId:'msg_123',conversationId:'conv_1',ciphertext:'<encrypted payload>'}),'message.ack · messageId, sequence'];
}
function ApiLab({design,chapter,index}:{design:DesignKey;chapter:number;index:number}){const [request,response]=apiExample(design,chapter,index);return <><h3>API contract preview</h3><pre>{request}</pre><small>ILLUSTRATIVE RESPONSE</small><pre>{response}</pre><small>Example contracts only; validate authorization, errors, schemas and retry behavior in the implementation.</small></>}
export default function SystemDesignLab({routeId,index}:{routeId:string;index:number}){
 const info=systemDesignChapter(routeId);
 if(!info)return null;
 const {design,chapter}=info,key=design.key as DesignKey;
 const k=chapter.lab;
 if(!k)return null;
 return <section className="vr-panel vr-lab sd-lab" aria-label="System design interactive lab" key={routeId}>
  {k==='capacity'?<CapacityLab design={key}/>:k==='booking'?<><BookingLab/>{chapter.title.startsWith('API')&&<ApiLab design={key} chapter={info.index} index={index}/>}</>:k==='search'?(key==='airbnb'?<PropertySearchLab/>:<SearchLab/>):k==='chat'?<ChatLab/>:k==='schema'?<SchemaLab design={key}/>:k==='api'?<ApiLab design={key} chapter={info.index} index={index}/>:null}
 </section>;
}
