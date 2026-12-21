const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];new Function(html.match(/<script id="interface">([\s\S]*?)<\/script>/)[1]);
vm.runInNewContext(engine+`
let s=fresh(0);assert.equal(passive(s),0);assert.equal(evolve(s),false);
gain(s,150);assert.equal(unlocked(s),0);assert.equal(s.discoveries,0);assert.equal(buy(s,0),true);assert.equal(unlocked(s),1);assert.equal(s.discoveries,1);assert.equal(evolve(s),true);
assert.equal(s.stage,1);assert.equal(stretchLine(s,[.1,0]),false);assert.equal(stretchLine(s,[.93,0]),true);assert.ok(passive(s)>0);
gain(s,300);assert.equal(canEvolve(s),false);assert.equal(buyLineForm(s),true);assert.equal(s.lineForm,1);assert.equal(canEvolve(s),false);assert.equal(manipulateLine(s,[.35,.5],1),true);assert.equal(buyLineForm(s),true);assert.equal(s.lineForm,2);assert.equal(buyLineForm(s),false);assert.equal(evolve(s),true);console.log('Line, wavelength and curve gates passed.');
assert.equal(s.stage,2);assert.ok(passive(s)>0);assert.equal(s.shapeRank,0);
let expected=[2,3,4,4,5,6,7,8,9,10,1];
for(let rank=1;rank<=LAST_SHAPE;rank++){
 while(s.resource<SHAPES[rank].cost)tick(s,1,100000);
 assert.equal(buyShape(s),true);assert.equal(buyShape(s),false);
 let q=geometryPlan(rank,s.points);assert.equal(q.dest.length,expected[rank]);assert.equal(finishShape(s,q.from),false);
 let p=rank===LAST_SHAPE?[.95,0]:rank===1?[.23,-.65]:[clamp(q.from[0]+.4,-1.35,1.35),clamp(q.from[1]-.35,-1.35,1.35)];
 assert.equal(finishShape(s,p),true);assert.equal(s.shapeRank,rank);assert.equal(s.points.length,expected[rank]);assert.ok(!s.shapePending);
 if(rank===1){assert.ok(polygonArea(s.points)>.15);assert.equal(s.points[2][0],.23);gain(s,200);assert.equal(buyGeometryMode(s,'curve'),true);assert.ok(s.curved);assert.equal(buyGeometryMode(s,'angle'),true);assert.ok(s.angles&&!s.curved);assert.ok(dragReward(s,1)>0);assert.equal(dragReward(s,.01),0)}
 if(rank<LAST_SHAPE)assert.equal(canEvolve(s),false);
 console.log('2D exploration:',SHAPES[rank].name);
}
while(s.total<STAGES[2].target)tick(s,1,100000);assert.ok(evolve(s));
for(let i=3;i<STAGES.length;i++){
 assert.equal(s.stage,i);let taps=0;assert.ok(dragReward(s,1.4)>0);let discoveries=s.discoveries;gain(s,tapPower(s));assert.equal(s.discoveries,discoveries);
 while(s.total<STAGES[i].target&&taps<10000){gain(s,tapPower(s,0,100000));taps++;for(let j=0;j<4;j++)if(canBuy(s,j))buy(s,j);tick(s,1,100000)}
 assert.ok(taps<10000);assert.ok(s.resource>=0);assert.ok(evolve(s));console.log(i+'D '+STAGES[i].n+': drag, click and upgrades passed');
}
assert.equal(s.stage,0);assert.equal(s.ascensions,1);assert.equal(s.highest,5);assert.equal(resonance(s),1.55);
let v=fresh(1000);v.started=true;gain(v,20);assert.equal(buy(v,1),true);v.savedAt=1000;let o=offlineGain(v,1000+3600*1000);assert.equal(o.amount,3600);assert.equal(v.resource,3605);assert.equal(offlineGain(v,1000+3600*1000).amount,0);v.savedAt=0;assert.equal(offlineGain(v,100*3600*1000).elapsed,OFFLINE_CAP);
let w=fresh(0);w.stage=4;w.warpUntil=12000;assert.equal(tapPower(w,0,1000)/tapPower(w,0,13000),3);
let old=fresh(0);old.schema=2;old.stage=2;old.shapeRank=2;old.points=[[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]];old.total=4000;old.resource=2000;let migrated=validate(old);assert.equal(migrated.stage,2);assert.equal(migrated.shapeRank,3);assert.equal(migrated.resource,2000);assert.equal(migrated.schema,3);assert.equal(SHAPES[migrated.shapeRank].name,'Square');assert.ok(!canEvolve(migrated));old.shapePending=true;assert.equal(validate(old).resource,2095);old.schema=1;assert.equal(validate(old).stage,2);assert.equal(validate(JSON.parse(JSON.stringify(s))).stage,s.stage);assert.throws(()=>validate({schema:1,stage:99}));
console.log('All stage, exploration, upgrades, migration, offline and ascension tests passed.')
`,{assert,console});
