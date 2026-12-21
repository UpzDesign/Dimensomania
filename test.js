const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
new Function(html.match(/<script id="interface">([\s\S]*?)<\/script>/)[1]);
vm.runInNewContext(engine+`
let s=fresh(0);assert.equal(tapPower(s),1);assert.equal(passive(s),0);assert.equal(evolve(s),false);
for(let i=0;i<STAGES.length;i++){
 assert.equal(s.stage,i);assert.equal(s.resource,0);assert.equal(s.total,0);
 if(i===1){assert.equal(stretchLine(s,[.1,0]),false);assert.equal(stretchLine(s,[.93,0]),true);assert.ok(passive(s)>0)}
 if(i===2){assert.ok(passive(s)>0);assert.equal(s.shapeRank,0);assert.equal(canEvolve(s),false);
  let expected=[2,4,4,5,6,7,8,9,10,1];
  for(let rank=1;rank<=9;rank++){
   while(s.resource<SHAPES[rank].cost)tick(s,1,100000);
   assert.equal(buyShape(s),true);assert.equal(buyShape(s),false);
   let q=geometryPlan(rank,s.points);assert.equal(q.dest.length,expected[rank]);assert.equal(finishShape(s,[-1.35,-1.35]),false);assert.equal(finishShape(s,q.to),true);assert.equal(s.shapeRank,rank);assert.equal(s.points.length,expected[rank]);assert.ok(!s.shapePending);
   if(rank===1){gain(s,200);assert.equal(buyGeometryMode(s,'curve'),true);assert.ok(s.curved);assert.equal(buyGeometryMode(s,'angle'),true);assert.ok(s.angles&&!s.curved);assert.equal(buyGeometryMode(s,'curve'),true);assert.ok(s.curved&&!s.angles)}
   if(rank<9)assert.equal(canEvolve(s),false);
   console.log('2D construction:',SHAPES[rank].name);
  }
 }
 let taps=0;while(s.total<STAGES[i].target&&taps<10000){
  if(i!==2)gain(s,tapPower(s,8,100000));taps++;for(let j=0;j<4;j++)if(canBuy(s,j))buy(s,j);
  tick(s,1,100000);
 }
 assert.ok(taps<10000);assert.ok(s.resource>=0);assert.ok(canEvolve(s));console.log(i+'D '+STAGES[i].n+': progression passed');assert.equal(evolve(s),true);
}
assert.equal(s.stage,0);assert.equal(s.ascensions,1);assert.equal(s.highest,5);assert.equal(resonance(s),1.55);assert.ok(s.discoveries>20);
let v=fresh(1000);v.started=true;gain(v,20);assert.equal(buy(v,1),true);v.savedAt=1000;let o=offlineGain(v,1000+3600*1000);assert.equal(o.amount,3600);assert.equal(v.resource,3605);assert.equal(offlineGain(v,1000+3600*1000).amount,0);v.savedAt=0;assert.equal(offlineGain(v,100*3600*1000).elapsed,OFFLINE_CAP);
let w=fresh(0);w.stage=4;w.warpUntil=12000;assert.equal(tapPower(w,0,1000)/tapPower(w,0,13000),3);
let old=fresh(0);old.schema=1;old.stage=2;old.total=4000;old.resource=2000;let migrated=validate(old);assert.equal(migrated.stage,2);assert.equal(migrated.resource,2000);assert.equal(migrated.schema,2);assert.ok(!canEvolve(migrated));
assert.equal(validate(JSON.parse(JSON.stringify(s))).stage,s.stage);assert.throws(()=>validate({schema:1,stage:99}));
console.log('All stage, shape, upgrade, save, offline, and ascension tests passed.')
`,{assert,console});
