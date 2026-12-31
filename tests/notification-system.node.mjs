import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {estimate,defaults,remaining,quotaAllowed,eligible} from '../src/features/notification-system/model.ts';
import {normalizeNotificationTopic} from '../src/features/notification-system/normalize-notification-topic.ts';
import {graph,conceptGraph} from '../src/features/visual-reference/diagrams/concept-graph.ts';
const dir='src/features/notification-system/topics';
const topics=fs.readdirSync(dir).filter(f=>f.endsWith('.json')).map(f=>normalizeNotificationTopic(JSON.parse(fs.readFileSync(`${dir}/${f}`,'utf8'))));
test('notification chapters and scenes match approved preview',()=>{
  assert.equal(topics.length,22);assert.equal(topics.reduce((n,t)=>n+t.scenes.length,0),63);
  assert.equal(new Set(topics.map(t=>t.routeId)).size,22);
  for(const t of topics)for(const s of t.scenes){assert.ok(s[2]&&s[3]&&s[6]);assert.ok(Array.isArray(s[5]));}
});
test('notification catalog and chapter notes are registered',()=>{
  const c=JSON.parse(fs.readFileSync('src/generated/catalog.json','utf8'));
  assert.equal(c.filter(e=>e.path==='/system-designs/notification-system/').length,1);
  for(const t of topics){const e=c.find(e=>e.id===t.routeId);assert.ok(e?.file,t.routeId);assert.ok(fs.existsSync('content/'+e.file));assert.ok(c.some(p=>p.id===e.parent));}
});
test('all notification visual graphs have valid coordinates and links',()=>{
  for(const t of topics)for(const [i,s] of t.scenes.entries()){
    const g=graph(t,s,i);assert.ok(g.coords.length);assert.ok(g.coords.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.y)));
    for(const [a,b] of g.links)assert.ok(g.coords[a]&&g.coords[b]);
    assert.doesNotMatch(conceptGraph(t,s,i,-1,true,1),/NaN|Infinity|undefined/);
  }
});
test('channel lanes never cross-route to other providers',()=>{
  for(const [id,index,lanes] of [['ntf-17',2,4],['ntf-20',5,3]]){
    const t=topics.find(t=>t.routeId===id);const g=graph(t,t.scenes[index],index);
    const providerLinks=g.links.map(([a,b])=>[g.coords[a].label,g.coords[b].label]);
    assert.ok(providerLinks.some(([a,b])=>a==='SMS worker'&&b==='Twilio'));
    assert.ok(providerLinks.some(([a,b])=>a==='iOS worker'&&b==='APNs'));
    assert.ok(!providerLinks.some(([a,b])=>a==='SMS worker'&&b==='APNs'));
    assert.equal(g.coords.filter(n=>/ queue$/.test(n.label)).length,lanes);
  }
});
test('notification baseline capacity and 100M scenario',()=>{
  const b=estimate(defaults);assert.equal(b.daily,50e6);assert.equal(b.gb,122.5);assert.equal(b.retainedTB,447.125);assert.equal(b.cacheGB,1.225);assert.equal(b.eligible,42.5e6);
  const u=estimate({...defaults,per:100000});assert.equal(u.daily,100e6);assert.equal(u.gb,245);
  assert.throws(()=>estimate({...defaults,filter:101}));assert.throws(()=>estimate({...defaults,peak:0}));
});
test('seven-notification scenario and preference decisions',()=>{
  assert.deepEqual(Array.from({length:7},(_,i)=>remaining(i)),[7,6,5,3,3,3,3]);
  assert.equal(quotaAllowed(3,2),true);assert.equal(quotaAllowed(3,3),false);assert.throws(()=>quotaAllowed(3,-1));
  assert.equal(eligible('Email','Marketing',false,true),false);assert.equal(eligible('Email','Transactional',false,true),true);assert.equal(eligible('Email','Transactional',true,false),false);
});
