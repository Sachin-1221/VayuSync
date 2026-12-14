const assert=require('node:assert/strict');
const {lessonStrings,lword,questionBank,newGuided,freshQuestion,nextQuestion,guideStatus,summaryOf}=require('./learning.js');
for(const [key,row] of Object.entries(lessonStrings)){
 assert.equal(row.length,3,key);assert(row.every(v=>typeof v==='string'&&v.length>0),key);
 for(let i=0;i<3;i++){assert(lword(i,key,{value:12,n:1,total:2}));}
 const placeholders=row.map(v=>(v.match(/\{\w+\}/g)||[]).sort().join(','));assert.equal(placeholders[0],placeholders[1],key);assert.equal(placeholders[0],placeholders[2],key);
}
assert.equal(questionBank.length,8);assert.equal(new Set(questionBank.map(q=>q.id)).size,8);
for(const item of questionBank){
 const g=newGuided(2);g.questions=[{...item,answer:'unknown',correctAnswer:false}];
 const q=nextQuestion(g);assert.notEqual(q.id,item.id);assert.equal(q.kind,item.kind);assert.equal(q.supported,true);
}
assert.equal(guideStatus(-200),'early');assert.equal(guideStatus(0),'near');assert.equal(guideStatus(401),'late');assert.equal(guideStatus(null),'miss');assert.equal(guideStatus('completed'),'done');
const g=newGuided(0,{mode:'untimed',role:'family',sound:true,haptic:true});
g.attempts=['completed',null];g.confidence=[2,null];g.questions=[{answer:'cue',correctAnswer:true}];
assert.deepEqual(summaryOf(g),{correct:1,answered:1,usable:1,reported:1,recommended:'recommendAccess'});
g.help=true;assert.equal(summaryOf(g).recommended,'recommendHelp');
const reset=newGuided(g.lang,g);assert.deepEqual(reset.attempts,[]);assert.deepEqual(reset.questions,[]);assert.equal(reset.mode,'untimed');assert.equal(reset.role,'family');assert.equal(reset.haptic,true);assert.equal(reset.sound,true);assert.equal(reset.whatIf,null);assert.equal(reset.familiar,undefined);
console.log('PASS: '+Object.keys(lessonStrings).length+' three-language strings; eight unique cases; misconception-specific fresh variants for each kind; separated summary and reset');
