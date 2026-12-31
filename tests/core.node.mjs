import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calcs,calculate,defaults} from '../src/features/calculators/calculator-registry.ts';
const expected = ["11.57", "200 MB", "10 GB", "23.15 KB/s", "0.86 sec", "3,000", "130 MB", "800K", "500 GB", "₹41,000", "3,521,614,606,208", "1 GB", "2.49M", "9,000", "10:1", "200", "1,000", "100", "120 ms", "2,000", "3.6 TB", "₹40,000", "3.52T", "3,472.22"];
assert.equal(calcs.length,24);
for(let i=0;i<calcs.length;i++){test(`${i+1} ${calcs[i][0]} default`,()=>{const x=calculate(i);assert.equal(x[0][0][1],expected[i]);assert.ok(x[1].length>1);assert.ok(x[2]);assert.ok(x[3]);});test(`${i+1} ${calcs[i][0]} rejects invalid input`,()=>{const field=calcs[i][2].find(f=>!f.options);assert.throws(()=>calculate(i,{[field.k]:-1}));assert.throws(()=>calculate(i,{[field.k]:'NaN'}));});}
test('explicit large-workload assumptions reproduce original technical estimates',()=>{const t=calculate(0,{readDaily:50e9,writeDaily:50e6,readBatch:20});assert.equal(t[0][0][1],'28,935.19');assert.equal(t[0][1][1],'578.7');assert.equal(calculate(1,{records:50e6,recordSize:4.32,recordUnit:'MB',retentionDays:3650})[0][3][1],'788.4 PB');assert.equal(calculate(3,{incoming:50e6,incomingSize:4.32,incomingUnit:'MB',outgoing:50e9,outgoingSize:4.32,outgoingUnit:'MB'})[0][1][1],'2.5 TB/s');assert.equal(calculate(4)[0][2][1],'5.26 min');});
test('cache hit extremes',()=>{assert.equal(calculate(13,{hit:0})[0][1][1],'10,000');assert.equal(calculate(13,{hit:100})[0][1][1],'0');assert.throws(()=>calculate(13,{hit:101}));});
test('database and server bounds',()=>{assert.throws(()=>calculate(5,{per:0}));assert.throws(()=>calculate(10,{len:2.5}));});
test('zero traffic concurrency',()=>assert.equal(calculate(19,{rps:0})[0][0][1],'0'));
test('unknown calculator',()=>assert.throws(()=>calculate(24)));
test('invalid unit',()=>assert.throws(()=>calculate(11,{unit:'bad'})));

test('direct counts: URL redirect workload',()=>{const r=calculate(0,{readDaily:10e6,writeDaily:100000,peak:3});assert.equal(r[0][2][1],'116.9');assert.equal(r[0][3][1],'350.69');});
test('per-client counts: shopping workload',()=>{const r=calculate(0,{mode:'Per active client',activeClients:100000,readsPerClient:20,writesPerClient:2,readBatch:1,writeBatch:1,peak:3});assert.equal(r[0][2][1],'25.46');assert.equal(r[0][3][1],'76.39');});
test('inactive mode fields are not validated',()=>assert.doesNotThrow(()=>calculate(0,{mode:'Daily operations',activeClients:-1})));
test('binary storage units and replicas',()=>{const r=calculate(1,{records:1024,recordSize:1,recordUnit:'KiB',retentionDays:1,copies:2,over:0});assert.equal(r[0][0][1],'1.05 MB');assert.equal(r[0][3][1],'2.1 MB');});
test('event distribution: notifications',()=>{const r=calculate(7,{events:1000,pushPct:100,eagerRecipients:5,deferredRecipients:0,entrySize:64});assert.equal(r[0][0][1],'5K');assert.equal(r[0][3][1],'0');});
test('zero workloads',()=>{assert.equal(calculate(0,{readDaily:0,writeDaily:0})[0][2][1],'0');assert.equal(calculate(1,{records:0})[0][0][1],'0 B');assert.equal(calculate(3,{incoming:0,outgoing:0})[0][1][1],'0 B/s');});
test('generic payload and mode validation',()=>{assert.throws(()=>calculate(1,{recordUnit:'bad'}));assert.throws(()=>calculate(0,{mode:'bad'}));assert.throws(()=>calculate(0,{mode:'Per active client',readsPerClient:-1}));});
test('no domain-specific calculator field labels',()=>{for(const c of calcs)for(const f of c[2])assert.doesNotMatch(f.l,/instagram|post views|posts\/day|feed API|followers|creators|likes|comments/i);});
