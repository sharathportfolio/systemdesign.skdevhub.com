import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {designGraph} from '../src/features/system-designs/system-design-graph.ts';
import {graph,conceptGraph} from '../src/features/visual-reference/diagrams/concept-graph.ts';
import {capacityDefaults,estimate,concurrentBooking,distance,searchPosts,searchProperties,messageTransition} from '../src/features/system-designs/model.ts';

const base='src/features/system-designs';
const manifest=JSON.parse(fs.readFileSync(base+'/designs.json','utf8'));
const catalog=JSON.parse(fs.readFileSync('src/generated/catalog.json','utf8'));
const entries=manifest.flatMap(d=>fs.readdirSync(path.join(base,d.key,'topics')).map(f=>JSON.parse(fs.readFileSync(path.join(base,d.key,'topics',f),'utf8'))));
test('3 designs, 62 chapters, 124 scenes',()=>{
 assert.deepEqual(manifest.map(d=>d.chapters.length),[21,18,23]);
 assert.equal(entries.length,62);assert.equal(entries.flatMap(t=>t.scenes).length,124);
 assert.equal(new Set(entries.map(t=>t.routeId)).size,62);
 for(const d of manifest){assert.ok(catalog.some(e=>e.id===d.rootId));for(const g of d.groups){assert.ok(catalog.some(e=>e.id===g.id&&e.parent===d.rootId));for(const ch of g.chapters){const entry=catalog.find(e=>e.id===ch.id);assert.ok(entry&&entry.parent===g.id&&fs.existsSync('content/'+entry.file));}}}
 assert.equal(catalog.filter(e=>e.path==='/system-designs/whatsapp/').length,1);
});
test('all 124 diagrams are finite, acyclic and use existing renderer',()=>{
 for(const t of entries)for(const [i,s] of t.scenes.entries()){
  const scene=[s.step,s.phase,s.title,s.explanation,s.keyIdea,s.takeaways,s.flow,null,null];
  const g=graph(t,scene,i);assert.ok(g.coords.length>0);
  for(const n of g.coords)assert.ok(Number.isFinite(n.x)&&Number.isFinite(n.y));
  for(const [a,b] of g.links)assert.ok(g.coords[a].g<g.coords[b].g);
  assert.doesNotMatch(conceptGraph(t,scene,i,-1,true,1),/NaN|Infinity|undefined/);
  assert.deepEqual(g,designGraph(s.flow));
 }
});
test('independent paths do not acquire accidental cross-edges',()=>{
 const g=designGraph('Sender > Handler A > DB; Sender > Handler B > Cache');
 const edges=g.links.map(([a,b])=>g.coords[a].label+'>'+g.coords[b].label);
 assert.deepEqual(edges,['Sender>Handler A','Handler A>DB','Sender>Handler B','Handler B>Cache']);
});
test('capacity source defaults and validation',()=>{
 assert.ok(estimate('airbnb',capacityDefaults('airbnb')).some(([k,v])=>k==='Stored payload/day'&&v==='14.61 GB'));
 assert.ok(estimate('search-systems',capacityDefaults('search-systems')).some(([k,v])=>k==='Searches/day'&&v==='500,000,000'));
 assert.ok(estimate('whatsapp',capacityDefaults('whatsapp')).some(([k,v])=>k==='Logical payload/day'&&v==='25.99 TB'));
 for(const key of ['airbnb','search-systems','whatsapp']){assert.throws(()=>estimate(key,{...capacityDefaults(key),dau:-1}));assert.throws(()=>estimate(key,{...capacityDefaults(key),peak:0}));}
 assert.throws(()=>estimate('whatsapp',{...capacityDefaults('whatsapp'),media:101}));
});
test('booking race and nonoverlapping reservations',()=>{
 assert.equal(concurrentBooking('atomic',true).second,409);
 assert.equal(concurrentBooking('unsafe',true).violation,true);
 assert.equal(concurrentBooking('atomic',false).second,201);
});
test('fuzzy search, deterministic ranking, and property filters',()=>{
 assert.equal(distance('quantom','quantum'),1);
 assert.equal(searchPosts('quantom computing',false).posts.length,0);
 assert.deepEqual(searchPosts('quantom computing',true).posts.map(p=>p.id),[1005,1003,1002]);
 assert.equal(searchPosts('',true).posts.length,0);
 assert.equal(searchProperties('Chennai',4000).length,1);
 assert.throws(()=>searchProperties('All',-1));
});
test('offline durable acceptance, reconnect and monotonic acknowledgment',()=>{
 let s=messageTransition('NONE','send-offline');assert.equal(s,'PENDING');
 assert.equal(messageTransition(s,'read'),'PENDING');
 s=messageTransition(s,'reconnect');assert.equal(s,'DELIVERED');
 s=messageTransition(s,'read');assert.equal(s,'READ');
 assert.equal(messageTransition(s,'send-online'),'READ');
 assert.equal(messageTransition(s,'reset'),'NONE');
});
