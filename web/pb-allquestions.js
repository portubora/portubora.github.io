/* PortuBora — cross-entrypoint exercise coverage, 6.51.0 compatibility.
 * Preserve source questions, review and graded-session state. No new vocabulary
 * is introduced by the adapter; use completed course content or dialogue-only words.
 */
(function(){
'use strict';
const P=window.PB_EXERCISES;
if(!P||typeof player!=='function') return;
const TYPES=['pbar','pbpt','pbfill','pbwrite','pbsp5','pbpairaudio','pbpairtext','pbmultislot','pbdictation','pbvocabwrite'];
const QUESTION_KINDS=new Set(TYPES);
const own=Object.prototype.hasOwnProperty;
let sessionSerial=0;
function taughtContext(){
  try{
    if(typeof ncFlat!=='function'||typeof ncDone!=='function')return null;
    const F=ncFlat(), D=ncDone(); if(!Array.isArray(F)||!F.length)return null;
    const completed=[];
    for(let i=0;i<F.length;i++){
      const L=F[i];if(!L||L.rev||L.all||!D[i]||!Array.isArray(L.items))continue;
      if(D[i].pass===false)continue;
      completed.push(i);
    }
    if(!completed.length)return null;
    // Use the most recent completed lessons, including their examples, but never a future one.
    const i=completed[completed.length-1];
    const last=completed.slice(-9);
    const items=[],intro=[],seen=new Set();
    last.forEach(j=>{
      const L=F[j];(L.items||[]).forEach(it=>{if(it&&it.p&&!seen.has(it.p)){seen.add(it.p);items.push(it);}});
      if(Array.isArray(L.intro))intro.push(...L.intro);
    });
    return {L:{items,intro,rev:false,all:false},i,F,kind:'learned'};
  }catch(_){return null;}
}
function dialogueContext(opts){
  try{
    const p=typeof curP==='function'?curP():null;
    if(!p)return null;
    const d=opts&&opts.pbDialogueData;
    const fromDialogue=d&&Array.isArray(d.lines)?d.lines.filter(x=>Array.isArray(x)&&x[1]&&x[2]).map(x=>({p:x[1],m:x[2],k:'s'})):[];
    const fromSaved=(p.myWords||[]).filter(x=>x&&x.p&&x.m).map(x=>({p:x.p,m:x.m,k:'w'}));
    const list=fromDialogue.concat(fromSaved);
    const uniq=[],seen=new Set();list.forEach(x=>{if(!seen.has(x.p)){seen.add(x.p);uniq.push(x);}});
    if(!uniq.length)return null;
    return {L:{items:uniq,intro:[],rev:false,all:false},F:[],i:0,kind:'dialogue'};
  }catch(_){return null;}
}
function isDialogueSession(qs,opts){
  // A saved dialogue's questions are non-course content. Never add a course exercise.
  try{
    if(opts&&opts.pbDialogueOnly)return true;
    const h=String(location.hash||'');
    if(/dlg|story|listen|tutor/i.test(h))return true;
    if(qs.some(q=>q&&typeof q.key==='string'&&/^(dlg|dialog)/i.test(q.key)))return true;
  }catch(_){ }
  return false;
}
function makeFromContext(ctx){
  if(!ctx||!ctx.L||!ctx.L.items||!ctx.L.items.length)return [];
  try{
    const all=P.insertTypes([],ctx.L,ctx.i,ctx.F);
    return all.filter(x=>x&&QUESTION_KINDS.has(x.t));
  }catch(_){return [];}
}
function selectTypes(add,qs,opts){
  if(!add.length)return [];
  const present=new Set(qs.map(q=>q&&q.t));
  const p=typeof curP==='function'?curP():{};
  // Rotate first choices across sessions so repeated review does not repeat a single format.
  const n=Number.isInteger(p.pbQuestionRotate)?p.pbQuestionRotate:0;
  const rotated=TYPES.slice(n%TYPES.length).concat(TYPES.slice(0,n%TYPES.length));
  if(p) p.pbQuestionRotate=(n+3)%TYPES.length;
  const order=rotated.map(t=>add.find(x=>x.t===t&&!present.has(t))).filter(Boolean);
  // All question sections gain variety, but short / scored sections stay manageable.
  const max=qs.length<=5?2:qs.length<=12?4:5;
  return order.slice(0,Math.min(max,order.length));
}
function augment(qs,opts){
  if(!Array.isArray(qs)||!qs.length||opts&&opts.pbNoExpand)return qs;
  /* ⚖️ لا نضيف أسئلة لكل جلسة (امتحانات، سماع، معلم، مراجعة): الأسئلة الجديدة تكون في الدرس فقط وبميزانية محددة */
  if(!(opts&&opts.pbAllowExtra)) return qs;
  // ncBuildQs and ncPreQs already interleave the full exercise set. Avoid duplication.
  const existing=qs.filter(q=>q&&QUESTION_KINDS.has(q.t)).length;
  if(existing>=3)return qs;
  const dialog=isDialogueSession(qs,opts);
  const ctx=dialog?dialogueContext(opts):taughtContext();
  if(!ctx)return qs;
  const extras=selectTypes(makeFromContext(ctx),qs,opts||{});
  if(!extras.length)return qs;
  // Reuse the exact array: lesson callbacks append missed items to this same queue.
  // Copying here silently prevented wrong answers from reappearing.
  const out=qs;
  let at=1;
  extras.forEach((q,j)=>{
    const x=Object.assign({},q,{_pbUniversal:1,noSrs:1});
    // Keep dialogue grades fully separate from lesson memory and dialogue sentence pass scores.
    if(dialog){delete x.itp;x._pbDialogueOnly=1;}
    at=Math.min(out.length,at);
    out.splice(at,0,x);
    at+=Math.max(2,Math.floor(qs.length/(extras.length+1)));
  });
  return out;
}
const original=player;
player=function(box,qs,opts){
  opts=opts||{};
  let result=qs;
  try{result=augment(qs,opts);}catch(_){result=qs;}
  return original.call(this,box,result,opts);
};
window.PB_ALLQUESTIONS={version:'6.51.0-universal-1',augment,makeFromContext,taughtContext,dialogueContext};
})();
