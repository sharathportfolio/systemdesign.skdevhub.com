import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {estimate,tokenBucket,base62,windowCount,chooseRendition,tumblingAverages,fanout,notificationDecision} from '../src/features/system-designs-six/model.ts';
const root='src/features/system-designs-six';
const designs=JSON.parse(fs.readFileSync(root+'/designs.json','utf8'));
test('six designs and all chapter files',()=>{
 assert.equal(designs.length,6);
 for(const d of designs)for(const c of d.chapters){
  const t=JSON.parse(fs.readFileSync(root+'/'+d.key+'/topics/'+c.slug+'.json','utf8'));
  assert.equal(t.routeId,c.id);assert.equal(t.scenes.length,2);
  assert.ok(fs.existsSync('content/'+c.file));
 }
});
test('capacity and bucket',()=>{
 assert.equal(estimate(86400,1000,1,2).average,1);
 assert.throws(()=>estimate(-1,1,1,1));
 assert.deepEqual(tokenBucket(0,2,1,5),{allowed:true,tokens:1});
 assert.equal(tokenBucket(0,0,1,5).allowed,false);
});
test('base62 and windows',()=>{
 assert.equal(base62(62n),'10');assert.equal(base62(0n),'0');
 assert.equal(windowCount([0,1,59,60],60,60),3);
 assert.deepEqual(tumblingAverages([{time:1,value:10},{time:2,value:30}],60),[{start:0,average:20,count:2}]);
});
test('video feed and notification decisions',()=>{
 assert.equal(chooseRendition(3500),2500);
 assert.equal(chooseRendition(0),null);
 assert.equal(fanout(100,3,'write').inboxWrites,300);
 assert.equal(notificationDecision(true,false,1),'Preference blocked');
});
