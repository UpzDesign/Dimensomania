const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const test=`
let s=fresh(0);assert.equal(tapPower(s),1);assert.equal(passive(s),0);assert.equal(evolve(s),false);
for(let i=0;i<STAGES.length;i++){
 assert.equal(s.stage,i);assert.equal(s.resource,0);assert.equal(s.total,0);assert.equal(passive(s),0);
 let taps=0,seconds=0;
 while(s.total<STAGES[i].target&&taps<10000){
   gain(s,tapPower(s,8,100000));taps++;for(let j=0;j<4;j++)if(canBuy(s,j))buy(s,j);
   tick(s,1,100000);seconds++;
 }
 assert.ok(taps<10000);assert.equal(unlocked(s),STAGES[i].dis.length);assert.ok(s.resource>=0);
 console.log(i+'D '+STAGES[i].n+': '+taps+' taps at 1/s to evolution');
 assert.equal(evolve(s),true);
}
assert.equal(s.stage,0);assert.equal(s.ascensions,1);assert.equal(s.highest,5);assert.equal(resonance(s),1.55);assert.ok(s.discoveries>20);
let v=fresh(1000);gain(v,20);assert.equal(buy(v,1),true);v.savedAt=1000;let o=offlineGain(v,1000+3600*1000);assert.equal(o.amount,3600);assert.equal(v.resource,3605);assert.equal(offlineGain(v,1000+3600*1000).amount,0);v.savedAt=0;assert.equal(offlineGain(v,100*3600*1000).elapsed,OFFLINE_CAP);
let w=fresh(0);w.stage=4;w.warpUntil=12000;assert.equal(tapPower(w,0,1000)/tapPower(w,0,13000),3);assert.equal(validate(JSON.parse(JSON.stringify(s))).stage,s.stage);assert.throws(()=>validate({schema:1,stage:99}));console.log('All progression, purchase, ascension, offline, time dilation and save tests passed.');`;
vm.runInNewContext(engine+'\n'+test,{assert,console});
