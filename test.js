const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
assert.equal(html.match(/name="game-version" content="([^"]+)"/)[1],html.match(/class="version">V([^<]+)/)[1]);
const engine=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];new Function(html.match(/<script id="interface">([\s\S]*?)<\/script>/)[1]);
vm.runInNewContext(engine+`
let pace=fresh(0);assert.equal(tapPower(pace),1);gain(pace,15);assert.ok(buy(pace,1));assert.equal(passive(pace),.85);pace.stage=1;pace.lineMade=true;assert.ok(Math.abs(tapPower(pace,12)/tapPower(pace,0)-1.20)<1e-9);
let s=fresh(0);assert.equal(passive(s),0);assert.equal(evolve(s),false);
function completeUpgrades(s){let steps=0;while(!upgradesComplete(s)&&steps++<5000){gain(s,tapPower(s,0,100000));for(let j=0;j<4;j++)if(canBuy(s,j))buy(s,j);tick(s,1,100000)}assert.ok(steps<5000);assert.equal(upgradeCount(s),21);for(let j=0;j<4;j++)assert.equal(canBuy(s,j),false);while(s.total<STAGES[s.stage].target)tick(s,1,100000);return steps}
gain(s,150);assert.equal(unlocked(s),0);assert.equal(s.discoveries,0);assert.equal(buy(s,0),true);assert.equal(unlocked(s),1);assert.equal(s.discoveries,1);assert.equal(evolve(s),false);
completeUpgrades(s);assert.equal(canEvolve(s),false);correctQuality(s,1);assert.equal(qualityPercent(s),100);assert.ok(evolve(s));
assert.equal(s.stage,1);assert.equal(stretchLine(s,[.1,0]),false);assert.equal(stretchLine(s,[.93,0]),true);assert.ok(passive(s)>0);assert.equal(s.lineBend,0);assert.equal(buyLineForm(s),false);
completeUpgrades(s);assert.equal(canEvolve(s),false);assert.match(evolutionBlock(s),/line studies/);
for(let study of LINE_STUDIES){let before=s.resource;assert.ok(startLineStudy(s));assert.equal(finishLineStudy(s),null);s.lineStudyPos=studyFraction(s,s.line.map(x=>x*study.target));assert.equal(finishLineStudy(s).name,study.name);assert.ok(s.resource>=before+study.reward)}
assert.equal(s.lineStudyBest,3);assert.equal(canEvolve(s),false);correctQuality(s,1);assert.ok(evolve(s));assert.equal(s.lineStudyBest,3);console.log('0D and 1D finite upgrades, line studies, and perfect geometry gates passed.');
assert.equal(s.stage,2);assert.ok(passive(s)>0);assert.equal(s.shapeRank,0);assert.equal(s.lineForm,0);
gain(s,500);assert.equal(buyShape(s),false);assert.equal(buyLineForm(s),false);
function reachMilestone(s){let goal=milestoneRequirement(s);while(upgradeCount(s)<goal){gain(s,1e5);let i=[0,1,2,3].find(i=>canBuy(s,i));assert.notEqual(i,undefined);assert.ok(buy(s,i))}}
for(let form=1;form<=3;form++){assert.equal(canBuyLineForm(s),false);reachMilestone(s);let funds=s.resource;assert.equal(buyLineForm(s),true);assert.equal(s.resource,funds);assert.equal(s.lineForm,form);assert.equal(s.lineExplored,false);assert.equal(buyShape(s),false);assert.equal(buyLineForm(s),false);assert.ok(manipulateLine(s,[.35,.5],1));assert.ok(s.lineExplored)}
assert.equal(buyLineForm(s),false);console.log('2D line → curve → wavelength → angle gates passed.');
let expected=[2,3,4,4,5,6,7,8,9,10,10];
for(let rank=1;rank<=LAST_SHAPE;rank++){
 assert.equal(canUnlockShape(s),false);reachMilestone(s);let funds=s.resource;
 assert.equal(buyShape(s),true);assert.equal(s.resource,funds);assert.equal(buyShape(s),false);
 let q=shapePlan(s);assert.equal(q.dest.length,expected[rank]);assert.ok(landsOnTarget(q,keyboardPoint(q)));assert.equal(finishShape(s,q.from),false);
 let p=rank===1?[.23,-.65]:keyboardPoint(q);
 assert.equal(finishShape(s,p),true);assert.equal(s.shapeRank,rank);assert.equal(s.points.length,expected[rank]);assert.ok(!s.shapePending);
 if(rank===1){assert.ok(polygonArea(s.points)>.15);assert.equal(s.points[2][0],.23);gain(s,200);assert.equal(buyGeometryMode(s,'curve'),true);assert.ok(s.curved);assert.equal(buyGeometryMode(s,'angle'),true);assert.ok(s.angles&&!s.curved);assert.ok(dragReward(s,1)>0);assert.equal(dragReward(s,.01),0)}
 if(rank<LAST_SHAPE)assert.equal(canEvolve(s),false);
 console.log('2D exploration:',SHAPES[rank].name);
}
completeUpgrades(s);s.points=regular(CIRCLE_N);s.points[0]=[.2,-.3];assert.equal(canEvolve(s),false);assert.equal(evolutionBlock(s),'Perfect the circle');gain(s,1000);assert.ok(buyRefinement(s,4));for(let k=0;k<250&&quality(s)<.995;k++)tick(s,1,100000);assert.equal(qualityPercent(s),100);assert.ok(evolve(s));assert.ok(s.axes.every(x=>x===1));
for(let i=3;i<STAGES.length;i++){
 assert.equal(s.stage,i);let taps=0;assert.ok(dragReward(s,1.4)>0);let discoveries=s.discoveries;gain(s,tapPower(s));assert.equal(s.discoveries,discoveries);
 taps=completeUpgrades(s);
 assert.ok(taps<10000);assert.ok(s.resource>=0);correctQuality(s,1);assert.ok(evolve(s));console.log(i+'D '+STAGES[i].n+': drag, click and upgrades passed');
}
assert.equal(s.stage,0);assert.equal(s.ascensions,1);assert.equal(s.highest,5);assert.equal(resonance(s),1.55);
let v=fresh(1000);v.started=true;gain(v,20);assert.equal(buy(v,1),true);v.savedAt=1000;let o=offlineGain(v,1000+3600*1000);assert.equal(o.amount,3600*PASSIVE_PACE);assert.equal(v.resource,5+3600*PASSIVE_PACE);assert.equal(offlineGain(v,1000+3600*1000).amount,0);v.savedAt=0;assert.equal(offlineGain(v,100*3600*1000).elapsed,OFFLINE_CAP);
let w=fresh(0);w.stage=4;w.warpUntil=12000;assert.ok(Math.abs(tapPower(w,0,1000)/tapPower(w,0,13000)-3)<1e-9);
let old=fresh(0);old.schema=2;old.stage=2;old.shapeRank=2;old.points=[[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]];old.total=4000;old.resource=2000;let migrated=validate(old);assert.equal(migrated.stage,2);assert.equal(migrated.shapeRank,3);assert.equal(migrated.resource,2000);assert.equal(migrated.schema,6);assert.equal(SHAPES[migrated.shapeRank].name,'Square');assert.ok(!canEvolve(migrated));old.shapePending=true;assert.equal(validate(old).resource,2095);old.schema=1;assert.equal(validate(old).stage,2);assert.equal(validate(JSON.parse(JSON.stringify(s))).stage,s.stage);assert.throws(()=>validate({schema:1,stage:99}));
let a=fresh(0);a.stage=2;a.started=true;a.shapeRank=1;a.points=regular(3);assert.equal(qualityPercent(a),100);let perfect=passive(a);a.points[1]=[.18,.08];assert.ok(quality(a)<.8);assert.ok(passive(a)<perfect);let before=quality(a);correctQuality(a,1);assert.ok(quality(a)>.995);assert.ok(quality(a)>before);assert.equal(claimMastery(a),true);assert.equal(claimMastery(a),false);
a.shapeRank=2;a.points=geometryPoints(2);assert.equal(qualityPercent(a),100);a.shapeRank=3;assert.ok(quality(a)<.9);a.points=geometryPoints(3);assert.equal(qualityPercent(a),100);
a.shapeRank=LAST_SHAPE;a.points=regular(CIRCLE_N);assert.equal(qualityPercent(a),100);a.points[3]=[.05,.14];assert.ok(quality(a)<.9);a.points=regular(CIRCLE_N);a.points[0]=a.points[4];assert.ok(quality(a)<.9);
let sphere=fresh(0);sphere.started=true;sphere.stage=3;let initialQ=quality(sphere);sphere.axes=[.95,.95,.95];assert.equal(qualityPercent(sphere),100);assert.ok(quality(sphere)>initialQ);sphere.stage=4;sphere.phases=[0,TAU/3,2*TAU/3];assert.equal(qualityPercent(sphere),100);sphere.phases=[0,.5,4.3];assert.ok(quality(sphere)<.8);correctQuality(sphere,1);assert.equal(qualityPercent(sphere),100);sphere.stage=5;sphere.worlds=regular(3);assert.equal(qualityPercent(sphere),100);
let refinement=fresh(0);refinement.stage=2;refinement.started=true;refinement.shapeRank=1;refinement.points=[[0,-.5],[.5,.55],[-.8,.1]];gain(refinement,10000);let rq=quality(refinement);assert.ok(buyRefinement(refinement,4));tick(refinement,120,100000);assert.ok(quality(refinement)>rq);assert.ok(buyRefinement(refinement,3));assert.equal(refinement.stability,1);tick(refinement,1000,100000);assert.equal(refinement.stability,1);assert.equal(buyRefinement(refinement,3),false);let restored=validate(refinement);assert.ok(restored.refinements[4]&&restored.refinements[3]);
let oldCircle=fresh(0);oldCircle.schema=3;oldCircle.stage=2;oldCircle.shapeRank=10;oldCircle.points=[[.82,0]];let newer=validate(oldCircle);assert.equal(newer.points.length,CIRCLE_N);assert.equal(qualityPercent(newer),100);
// Gesture deltas must be independent of starting pointer location, including beyond the shape's bounds.
let viewTest={cx:195,cy:300,r:110,angle:0};
let farStart=pointerWorld(345,700,viewTest),farEnd=pointerWorld(365,670,viewTest);
let nearStart=pointerWorld(195,300,viewTest),nearEnd=pointerWorld(215,270,viewTest);
let a1=relativeDrag([.2,.1],farStart,farEnd),a2=relativeDrag([.2,.1],nearStart,nearEnd);
assert.ok(dist(a1,a2)<1e-9);assert.ok(dist(relativeDrag([.2,.1],farStart,farStart),[.2,.1])<1e-9);
assert.ok(dist(relativeDrag([.2,.1],farStart,farEnd,.5),mix([.2,.1],a1,.5))<1e-9);
let cs=[{type:'vertex',index:0,p:[-.5,0]},{type:'vertex',index:1,p:[.5,0]}];assert.equal(pickControl(cs,[4,4],cs[1],.2).index,1);assert.equal(pickControl(cs,[-.5,0],cs[1],.2).index,0);assert.equal(pickControl(cs,[4,4],null,.2),null);assert.equal(pickControl(cs,[4,4],null,.2,true).index,0);
let d=fresh(0);d.stage=2;d.started=true;d.shapeRank=2;d.points=[[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]];
assert.equal(polygonKind(d.points),'convex');let first=claimObservations(d);assert.ok(first.includes('convex')&&first.includes('right')&&first.includes('parallel')&&first.includes('equal'));assert.ok(d.resource>0);let prior=d.resource;assert.equal(claimObservations(d).length,0);assert.equal(d.resource,prior);
d.points=[[-.7,-.7],[.7,-.5],[-.1,0],[-.7,.7]];assert.equal(polygonKind(d.points),'concave');assert.ok(claimObservations(d).includes('concave'));
d.points=[[-.7,-.7],[.7,.7],[-.7,.7],[.7,-.7]];assert.equal(polygonKind(d.points),'crossed');assert.ok(claimObservations(d).includes('crossed'));
d.points=[[0,0],[.5,0],[1,0],[0,.5]];assert.equal(polygonKind(d.points),'degenerate');assert.equal(claimObservations(d).length,0);
d.shapeRank=LAST_SHAPE;d.points=regular(CIRCLE_N);assert.ok(claimObservations(d).includes('radial'));let preserved=validate(d);assert.equal(preserved.observations.length,7);assert.equal(claimObservations(preserved).length,0);d.schema=4;delete d.observations;assert.equal(validate(d).observations.length,0);
let b=fresh(0),benefit=upgradeBenefit(b,0);assert.ok(benefit.tap>0);let bNext={...b,levels:[1,0,0,0],coreOffset:[.22,-.16]};assert.ok(Math.abs(benefit.tap-(tapPower(bNext)-tapPower(b)))<1e-9);assert.equal(benefit.passive,0);assert.equal(b.levels[0],0);assert.ok(upgradeBenefit(b,1).passive>0);
let legacy=fresh(0);legacy.schema=5;legacy.stage=0;legacy.total=100000;legacy.resource=100;legacy.levels=[12,5,3,3];let migratedLegacy=validate(legacy);assert.equal(migratedLegacy.levels[0],10);assert.ok(migratedLegacy.resource>100);assert.equal(migratedLegacy.total,legacy.total);
let savedCircle=fresh(0);savedCircle.schema=5;savedCircle.stage=2;savedCircle.shapeRank=LAST_SHAPE;savedCircle.points=regular(CIRCLE_N);let circleMigration=validate(savedCircle);assert.equal(circleMigration.lineForm,3);assert.ok(circleMigration.lineExplored);assert.equal(circleMigration.shapeRank,LAST_SHAPE);
let progress=fresh(0);assert.equal(dimensionProgress(progress),0);gain(progress,2200);assert.ok(dimensionProgress(progress)<.5);completeUpgrades(progress);assert.ok(dimensionProgress(progress)<1);correctQuality(progress,1);assert.equal(dimensionProgress(progress),1);assert.equal(evolve(progress),true);
let catalog=fresh();assert.equal(discoveredCatalog(catalog).filter(x=>x.found).length,0);catalog.started=true;assert.ok(discoveredCatalog(catalog).find(x=>x.name==='Point').found);catalog.stage=2;catalog.highest=2;catalog.lineForm=2;catalog.lineExplored=false;assert.ok(discoveredCatalog(catalog).find(x=>x.name==='Curve').found);assert.ok(!discoveredCatalog(catalog).find(x=>x.name==='Wavelength').found);catalog.lineExplored=true;assert.ok(discoveredCatalog(catalog).find(x=>x.name==='Wavelength').found);catalog.shapeRank=1;assert.equal(discoveredCatalog(catalog).find(x=>x.name==='Triangle').sides,3);assert.ok(discoveredCatalog(catalog).find(x=>x.name==='Triangle').found);catalog.highest=4;assert.ok(discoveredCatalog(catalog).find(x=>x.name==='Cube').found);assert.ok(!discoveredCatalog(catalog).find(x=>x.name==='Reality network').found);
for(let m=0;m<=10;m++){let a=solidSurface(1,1,1,m/10),b=solidSurface(1,0,0,m/10);assert.ok(a.every(Number.isFinite));if(m===0)assert.ok(Math.abs(Math.hypot(...a)-1)<1e-9);if(m===10)assert.ok(a[0]===b[0]&&a[0]===.73)}
console.log('Progress, discovery catalog, continuous sphere-to-cube geometry passed.');
let stringState=fresh(0);stringState.stage=2;stringState.points=[[-.7,.3],[.8,-.3]];
let straight=stringSamples(stringState);stringState.lineForm=1;stringState.lineBend=.5;let curve=stringSamples(stringState);
assert.equal(straight.length,65);assert.ok(dist(straight[0],curve[0])<1e-10&&dist(straight[64],curve[64])<1e-10);
assert.ok(dist(straight[32],curve[32])>.2);assert.match(geometryReading(stringState,{moved:true,pos:[0,0]}),/Path .* · chord /);assert.equal(geometryReading(stringState,{moved:false}), '');assert.ok(dist(curve[32],planarControl(stringState))<1e-10);
for(let i=0;i<65;i++){assert.ok(dist(interpolateString(straight,curve,0)[i],straight[i])<1e-10);assert.ok(dist(interpolateString(straight,curve,1)[i],curve[i])<1e-10);assert.ok(dist(interpolateString(straight,curve,.5)[i],mix(straight[i],curve[i],.5))<1e-10)}
for(let form=2;form<=3;form++){stringState.lineForm=form;let samples=stringSamples(stringState);assert.ok(samples.flat().every(Number.isFinite));assert.ok(dist(samples[0],stringState.points[0])<1e-10&&dist(samples[64],stringState.points[1])<1e-10)}
assert.ok(!availableFacts(stringState).includes('Angle'));stringState.lineExplored=true;assert.ok(availableFacts(stringState).includes('Angle'));
stringState.factsSeen=['Point','Curve','not-a-fact','Curve'];stringState.settings.fieldNotes=false;let fs=validate(stringState);assert.equal(fs.factsSeen.join(','),'Point,Curve');assert.equal(fs.settings.fieldNotes,false);delete stringState.factsSeen;delete stringState.settings.fieldNotes;fs=validate(stringState);assert.equal(fs.factsSeen.length,0);assert.equal(fs.settings.fieldNotes,true);console.log('String morph endpoints, sample interpolation, discovery facts and old-save compatibility passed.');
let gates=fresh();gates.stage=1;gates.lineMade=true;gates.line=[1,0];gain(gates,1e6);assert.equal(canStartStudy(gates),false);for(let i=0;i<3;i++){gates.levels=[STUDY_UPGRADES[i]>10?10:STUDY_UPGRADES[i],Math.max(0,STUDY_UPGRADES[i]-10),0,0];assert.ok(startLineStudy(gates));gates.lineStudyPos=LINE_STUDIES[i].target;assert.ok(finishLineStudy(gates));assert.equal(canStartStudy(gates),false)}
let heritage=fresh();heritage.started=true;heritage.levels=[1,0,0,0];heritage.coreOffset=[.3,0];gain(heritage,1e6);assert.ok(buyRefinement(heritage,4));let slow=correctionSpeed(heritage);assert.ok(buyRefinement(heritage,4));assert.ok(correctionSpeed(heritage)>slow);heritage.alignmentOn=false;let q0=quality(heritage);tick(heritage,1);assert.equal(quality(heritage),q0);heritage.alignmentOn=true;tick(heritage,1);assert.ok(quality(heritage)>q0);for(let i=2;i<ALIGNMENT_CAP;i++)assert.ok(buyRefinement(heritage,4));assert.equal(buyRefinement(heritage,4),false);completeUpgrades(heritage);correctQuality(heritage,1);assert.ok(evolve(heritage));assert.equal(heritage.alignmentLevel,ALIGNMENT_CAP);assert.ok(heritage.alignmentOn);assert.equal(validate(heritage).alignmentLevel,ALIGNMENT_CAP);let oldAlign=fresh();delete oldAlign.alignmentLevel;delete oldAlign.alignmentOn;oldAlign.refinements[4]=true;let migratedAlign=validate(oldAlign);assert.equal(migratedAlign.alignmentLevel,1);assert.ok(migratedAlign.alignmentOn);
let stud=fresh();stud.stage=1;stud.lineMade=true;stud.line=[1,0];stud.lineStudies=1;stud.lineStudyBest=2;assert.equal(efficiency(stud),1.5);stud.line=[.78,0];assert.ok(efficiency(stud)<1.5);assert.ok(validate(stud).lineStudyBest===2);assert.equal(validate(stud).settings.volume,.35);assert.ok(validate(stud).settings.ambient);
let nature=fresh();nature.stage=2;nature.highest=2;nature.shapeRank=5;nature.lineForm=3;nature.lineExplored=true;nature.started=true;assert.ok(studioCatalog(nature).some(x=>x.name==='Fibonacci spiral'));assert.ok(studioCatalog(nature).some(x=>x.name==='Koch snowflake'));assert.ok(studioCatalog(nature).some(x=>x.name==='Hexagonal tessellation'));
let fib=fibonacciTiles(8);assert.equal(fib.tiles.map(x=>x.size).join(','),'1,1,2,3,5,8,13,21');for(let i=1;i<fib.tiles.length;i++){let a=fib.tiles[i-1],b=fib.tiles[i],end=[a.c[0]+Math.cos(a.angle+Math.PI/2)*a.size,a.c[1]+Math.sin(a.angle+Math.PI/2)*a.size],start=[b.c[0]+Math.cos(b.angle)*b.size,b.c[1]+Math.sin(b.angle)*b.size];assert.ok(dist(end,start)<1e-9)}
for(let i=0;i<=4;i++)assert.equal(kochSnowflake(i).length,3*4**i);assert.equal(hexTiles(3).length,37);console.log('Studio natural patterns, perfect production, and study migration passed.');
console.log('All progression, finite upgrade caps, perfect circle gate, discovery, remote dragging, production previews and migration tests passed.')
`,{assert,console});

// Run the actual interface handlers in a small DOM/Canvas test harness. This is
// an interaction smoke test, not a substitute for a real mobile browser layout test.
{
 const nodes=new Map();
 const mockCtx=new Proxy({createRadialGradient:()=>({addColorStop(){}})},{
   get(obj,key){return key in obj?obj[key]:()=>{}},set(obj,key,value){obj[key]=value;return true}
 });
 function element(id){
   if(nodes.has(id))return nodes.get(id);
   const flags=new Set(),events={},attrs={};
   const e={id,hidden:false,open:false,style:{},dataset:{},textContent:'',innerHTML:'',children:[],childElementCount:0,clientWidth:390,clientHeight:844,checked:false,
     classList:{add:(...a)=>a.forEach(x=>flags.add(x)),remove:(...a)=>a.forEach(x=>flags.delete(x)),contains:x=>flags.has(x),toggle:(x,force=!flags.has(x))=>{force?flags.add(x):flags.delete(x);return force}},
     addEventListener:(k,f)=>{events[k]=f},events,setAttribute:(k,v)=>{attrs[k]=v},getAttribute:k=>attrs[k],getContext:()=>mockCtx,
     getBoundingClientRect:()=>id==='hud'?{top:16,bottom:145}:id==='dock'?{top:645,bottom:834}:{top:0,bottom:0},
     querySelectorAll:()=>id==='upgradeStack'?Array.from({length:4},(_,i)=>{let b=element('up'+i);b.dataset.up=String(i);return b}):[],
     querySelector:()=>element(id+'-child'),setPointerCapture(){},showModal(){this.open=true},close(){this.open=false}
   };nodes.set(id,e);return e;
 }
 const mockDocument={getElementById:element,querySelectorAll:()=>[],addEventListener(){},hidden:false,fullscreenElement:null};
 const sandbox={assert,console,document:mockDocument,window:{devicePixelRatio:2,addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},matchMedia:q=>({matches:q.includes('max-width')}),performance:{now:()=>1000},requestAnimationFrame(){},setInterval(){},setTimeout(){return 1},clearTimeout(){}};
 const ui=html.match(/<script id="interface">([\s\S]*?)<\/script>/)[1];
 vm.runInNewContext(engine+ui+`
 mode='play';state=fresh();state.started=true;rebuild();updateUI();view={w:390,h:844,cx:195,cy:300,r:100,baseR:100,angle:0};
 const dismissAll=()=>{updateFact(1e6);let n=0;while($('fieldNote').open&&n++<50)$('factClose').onclick();assert.ok(n<50)};const field=$('field'),ev=(x,y,id=1)=>({clientX:x,clientY:y,pointerId:id,preventDefault(){}}),swipe=(x,y,X,Y)=>{field.events.pointerdown(ev(x,y));field.events.pointermove(ev(X,Y));field.events.pointerup(ev(X,Y))};
 // Singularity can be dragged from any canvas point before and after compression, even after reloading.
 // First tap, before compression: menu and both position controls must appear.
 state=fresh();rebuild();updateUI();assert.ok($('movementTools').hidden);field.events.pointerdown(ev(195,300));field.events.pointerup(ev(195,300));assert.ok(state.started);assert.ok(!$('movementTools').hidden);assert.ok(!$('selectionRow').hidden);assert.ok(!$('controlClear').hidden);assert.ok($('controlPicker').classList.contains('active'));assert.ok(!$('fieldNote').open);updateFact(1e6);assert.ok($('fieldNote').open);let paused=state.coreOffset.slice();swipe(30,650,120,654);assert.ok(dist(paused,state.coreOffset)<1e-9);dismissAll();
 // Swipes from far away move the core by the full relative distance, independent of the initial grab location.
 swipe(30,650,120,654);assert.ok(Math.abs(challengeHandles(state)[0][0]-.90)<1e-9);assert.ok(Math.abs(challengeHandles(state)[0][1]-.04)<1e-9);
 // A pointerup-only gesture (no pointermove) must also move the core.
 let base=challengeHandles(state)[0];field.events.pointerdown(ev(350,600));field.events.pointerup(ev(300,570));assert.ok(dist(challengeHandles(state)[0],[base[0]-.5,base[1]-.3])<1e-9);
 // Losing the touch during a swipe must not revert the singularity.
 field.events.pointerdown(ev(30,650));field.events.pointermove(ev(70,650));let moved=state.coreOffset.slice();field.events.pointercancel(ev(70,650));assert.ok(dist(state.coreOffset,moved)<1e-9);assert.equal(pointerId,null);
 $('controlClear').onclick();assert.equal(selectedControl.type,'challenge');$('controlPicker').onclick();assert.equal(selectedControl.type,'challenge');
 gain(state,100);$('up0').onclick();assert.equal(state.levels[0],1);dismissAll();let core=state.coreOffset.slice();selectedControl=null;swipe(330,680,320,675);assert.ok(state.coreOffset[0]<core[0]);assert.equal(selectedControl.type,'challenge');
 state=validate(JSON.parse(JSON.stringify(state)));rebuild();updateUI();assert.equal(selectedControl.type,'challenge');assert.ok(!$('movementTools').hidden&&!$('selectionRow').hidden);
 console.log('Singularity regression passed: first tap, remote swipes, release-only mobile event, interrupted touch, and saved-game restoration.');
 state.stage=1;state.lineMade=false;state.line=[0,0];rebuild();updateUI();view={w:390,h:844,cx:195,cy:300,r:100,baseR:100,angle:0};
 swipe(30,650,105,650);assert.equal(state.lineMade,true);assert.ok(Math.abs(state.line[0]-.75)<1e-9);assert.equal(selectedControl.type,'line');assert.equal(state.lineBend,0);dismissAll();assert.ok($('studyTool').disabled);state.levels=[2,0,0,0];updateUI();assert.ok(!$('studyTool').disabled);
 assert.ok(!$('studyTool').hidden);$('studyTool').onclick();assert.ok(state.lineStudyActive);assert.equal(selectedControl.type,'study');swipe(200,500,224,500);assert.equal(state.lineStudies,1);assert.equal(state.lineStudyActive,false);assert.ok($('whiteDiscovery').classList.contains('bloom'));updateFact(1e6);assert.equal(factNotice.key,'Midpoint');dismissAll();assert.ok($('studyTool').disabled);
 state.stage=2;state.shapeRank=0;state.lineForm=0;state.points=geometryPoints(0);state.levels=[1,0,0,0];gain(state,500);rebuild();updateUI();view={w:390,h:844,cx:195,cy:300,r:100,baseR:100,angle:0};
 // Milestones have their own visible affordance, not a normal production upgrade.
 assert.ok(!$('milestoneRow').hidden);assert.ok($('geometryTool').classList.contains('affordable'));assert.match($('geometryTool').innerHTML,/milestone-symbol/);
 $('geometryTool').onclick();assert.equal(state.lineForm,1);assert.equal(selectedControl.type,'bend');assert.equal(milestone.phase,'unlock');assert.equal(milestone.strength,1);assert.ok(!$('geometryTool').classList.contains('affordable'));assert.ok(!busy&&!$('bang').classList.contains('white'));assert.ok(milestoneEnvelope(1300)>0);assert.ok(stringMorph);let target=stringSamples(state);assert.ok(dist(visibleString(state,1000)[32],target[32])>.01);assert.ok(dist(visibleString(state,2601)[32],target[32])<1e-9);
 let bend=state.lineBend;swipe(320,680,320,700);assert.ok(state.lineBend>bend);assert.ok(state.lineExplored);assert.match(milestone.title,/discovered/);assert.ok(!$('fieldNote').open);updateFact(1e6);assert.equal(factNotice.key,'Curve');assert.ok(!$('fieldNote').hidden);assert.match($('factText').textContent,/curve/);updateFact(1000000);assert.ok($('fieldNote').open);$('factClose').onclick();assert.ok($('fieldNote').hidden);assert.ok(state.factsSeen.includes('Curve'));offerFact('Curve');assert.equal(factNotice,null);assert.ok(!$('geometryTool').classList.contains('affordable'));state.levels=[2,0,0,0];updateUI();$('factToggle').onclick();assert.equal(state.settings.fieldNotes,false);$('factToggle').onclick();assert.equal(state.settings.fieldNotes,true);assert.ok($('geometryTool').classList.contains('affordable'));draw(1300);
 // Wavelength uses the same micro-evolution; affordable icon and tools stay visible.
 $('geometryTool').onclick();assert.equal(state.lineForm,2);assert.match(milestone.title,/Wavelength/);state.levels=[3,0,0,0];updateUI();assert.ok(!$('refineTool').hidden&&!$('dockActions').hidden);let prevMilestone=milestone;state.settings.reducedMotion=true;assert.equal(milestoneEnvelope(1300),0);draw(1400);state.settings.reducedMotion=false;
 
 state.stage=2;state.shapeRank=1;state.points=regular(3);state.resource=500;state.levels=[5,0,0,0];rebuild();updateUI();view={w:390,h:844,cx:195,cy:300,r:100,baseR:100,angle:0};
 // A tap on vertex 0 selects it; a swipe well outside the geometry moves it relatively.
 let p=state.points[0].slice();field.events.pointerdown(ev(195+p[0]*100,300+p[1]*100));field.events.pointerup(ev(195+p[0]*100,300+p[1]*100));assert.equal(selectedControl.index,0);
 swipe(30,680,50,690);assert.ok(dist(state.points[0],[p[0]+.2,p[1]+.1])<1e-9);
 $('controlClear').onclick();assert.equal(selectedControl,null);let data=JSON.stringify(state.points);swipe(20,660,45,680);assert.equal(JSON.stringify(state.points),data);
 // Purchased construction can be dragged from an empty part of the screen immediately.
 $('geometryTool').onclick();assert.ok(state.shapePending);assert.equal(selectedControl.type,'construct');assert.ok($('geometryTool').classList.contains('pending'));assert.equal(milestone.phase,'prepare');assert.ok(milestone.strength<1);let pendingMilestone=milestone;assert.equal(geometryOK(plan().from),false);assert.equal(milestone,pendingMilestone);
 swipe(300,650,345,625);assert.equal(state.shapePending,false);assert.equal(state.shapeRank,2);assert.equal(milestone.phase,'complete');assert.match(milestone.title,/Rectangle discovered/);assert.equal(milestone.strength,1);assert.ok(!$('geometryTool').classList.contains('pending'));assert.ok(!busy&&!$('bang').classList.contains('white'));draw(1350);dismissAll();console.log('Milestone regression passed: affordance, locked state, purchase priming, completed form burst and reduced motion.');
 // Priority discovery popups enter, grow out, and reset before the next notice.
 let popup={msg:'New geometry discovered',priority:true};showNotice(popup);assert.ok($('notice').classList.contains('show'));endNotice(popup);assert.ok($('notice').classList.contains('leaving'));assert.ok(!$('notice').classList.contains('show'));
 let popup2={msg:'Next discovery',priority:true};showNotice(popup2);assert.ok(!$('notice').classList.contains('leaving'));assert.ok($('notice').classList.contains('show'));endNotice(popup);assert.ok($('notice').classList.contains('show'));
 state.settings.reducedMotion=true;assert.equal(discoveryFadeDuration(),300);state.settings.reducedMotion=false;assert.equal(discoveryFadeDuration(),1200);
 offerFact('Square');offerFact('Pentagon');assert.ok($('fieldNote').open);assert.equal(factNotice.key,'Square');assert.equal(state.pendingFacts.join(','),'Square,Pentagon');updateFact(9999999);assert.equal(factNotice.key,'Square');let restoredFacts=validate(JSON.parse(JSON.stringify(state)));assert.equal(restoredFacts.pendingFacts.join(','),'Square,Pentagon');$('factClose').onclick();assert.equal(factNotice.key,'Pentagon');$('factClose').onclick();assert.ok($('fieldNote').hidden);assert.equal(state.pendingFacts.length,0);console.log('Discovery text and required field notes: queue, persistence, explicit dismissal, no expiry passed.');
 assert.ok(!$('upgradeToggle').hidden);assert.equal($('upgradeStack').hidden,true);$('upgradeToggle').onclick();assert.equal($('upgradeStack').hidden,false);state.levels=[10,5,3,2];updateUI();assert.ok($('up0').hidden&&$('up1').hidden&&$('up2').hidden&&!$('up3').hidden);assert.ok($('upgradeStack').classList.contains('single'));$('refineTool').onclick();assert.ok($('refineDialog').open);gain(state,100000);updateUI();$('alignmentUpgrade').onclick();assert.equal(state.alignmentLevel,1);$('alignmentUpgrade').onclick();assert.equal(state.alignmentLevel,2);$('alignmentToggle').onclick();assert.equal(state.alignmentOn,false);$('alignmentToggle').onclick();assert.ok(state.alignmentOn);$('refineDialog').close();
 state.stage=3;rebuild();updateUI();view={w:390,h:844,cx:195,cy:300,r:100,baseR:100,angle:0};$('controlPicker').onclick();assert.equal(selectedControl.index,0);let axis=state.axes[0];swipe(25,640,25,655);assert.ok(state.axes[0]<axis);$('controlClear').onclick();let rotation=state.spatial[0];swipe(25,640,60,640);assert.notEqual(state.spatial[0],rotation);
 draw(1450);assert.ok(view.r>0&&Number.isFinite(view.cy));
 for(let stage=3;stage<=5;stage++){state.stage=stage;state.highest=stage;state.levels=[10,5,3,3];gain(state,1000000);correctQuality(state,1);rebuild();updateUI();draw(1500+stage);assert.equal($('progress').getAttribute('aria-valuenow'),'100');$('discoveryButton').onclick();assert.ok($('discoveries').open);assert.match($('discoveryGrid').innerHTML,/discovery-tile found/);assert.match($('factArchive').innerHTML,/Field|Sphere|Bend a string/);$('discoveries').close();assert.ok(!$('movementTools').hidden)}
 let hyper=hyperPoints(.6,100,[10,5,3,3]);assert.equal(hyper.pts.length,16);assert.equal(hyper.edges.length,32);assert.ok(hyper.pts.flat().every(Number.isFinite));arrivalAt=performance.now();arrivalReleaseAt=-1;draw(1300);arrivalReleaseAt=1300;draw(1800);arrivalAt=arrivalReleaseAt=-1;
 console.log('Interface smoke test passed: remote extension, bend, selection, vertex, construction, compact dock, axis and free rotation.');
 `,sandbox);
}
