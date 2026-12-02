/* PortuBora: lesson-entry review questions share the expanded exercise bank.
   No future vocabulary; existing spaced-repetition questions are retained. */
(function(){
'use strict';
const P=window.PB_EXERCISES;
if(!P || typeof ncPreQs!=='function')return;
function getPreviouslyStudied(i,F){
  if(i<1)return null;
  const M=ncM(),D=ncDone(), eligible=[];
  F.slice(0,i).forEach((l,j)=>{
    if(!l||l.rev||l.all)return;
    const items=(l.items||[]).filter(it=>it&&(M[it.p]||D[j]));
    if(!D[j]&&!items.length)return;
    eligible.push({j,l,items});
  });
  if(!eligible.length)return null;
  const recent=eligible.slice(-8),sourceItems=recent.flatMap(z=>z.items);
  const uniq=[],seen=new Set();
  sourceItems.forEach(it=>{if(!seen.has(it.p)){seen.add(it.p);uniq.push(it);}});
  return {i, L:{items:uniq,intro:recent.flatMap(z=>z.l.intro||[]),rev:false,all:false}, known:F.slice(0,i).flatMap((l,j)=>(l.items||[]).filter(it=>M[it.p]||D[j])),F};
}
function makeExtra(i,F,n){
  const ctx=getPreviouslyStudied(i,F); if(!ctx)return [];
  const {L,known}=ctx, recent=(curP().pbSentRecent||[]);
  const pairs=shuffle(P.sentencePool(L,i,F)).sort((a,b)=>{ const ra=recent.indexOf(bare(a.p)), rb=recent.indexOf(bare(b.p)); return (ra<0?-1000:-ra)-(rb<0?-1000:-rb); }).filter(x=>!/\banos\b/i.test(x.p));
  let k=0; const add=[], mk=[
    ()=>{ const x=pairs[k++]; return x?Object.assign(P.twoWay(x,known,Math.random()<.5?'ar':'pt'),{_pbSentence:x.p}):null; },
    ()=>{ const x=pairs[k++]; if(!x) return null; const c=P.blanks(x,known); return c.length?Object.assign(c[c.length-1],{_pbSentence:x.p}):null; },
    ()=>{ const x=pairs.slice(k).find(y=>y.p.trim().split(/\s+/).length<=8); if(!x) return null; k++; return Object.assign(P.dictation(x),{_pbSentence:x.p}); },
    ()=>P.matchExercise(L,i,F,false),
    ()=>P.writeVocabulary(L,i,F)
  ];
  for(const f of shuffle(mk)){ if(add.length>=(n||3)) break; try{ const q=f(); if(q) add.push(q); }catch(e){} }
  return add.filter(Boolean).map((q,j)=>Object.assign(q,{rev:1,_pbPre:1,_pbPreNo:j}));
}
function mix(base,i,F,maximum){
  if(i<1)return base;
  if(!maximum) return base; const addon=makeExtra(i,F,maximum);if(!addon.length)return base;
  const selected=addon.slice(0,maximum),out=base.slice();
  // Put the first new question right at the beginning, then interleave steadily.
  const step=Math.max(2,Math.floor(out.length/(selected.length+1)));
  selected.forEach((q,j)=>out.splice(Math.min(out.length,j*step),0,q));
  return out;
}
const basePre=ncPreQs;
ncPreQs=function(i,F,max){return mix(basePre(i,F,max),i,F,3);};
// Also cover other lesson-entry assessments, which are separate question paths.
if(typeof ncDailyQs==='function'){
  const original=ncDailyQs;
  ncDailyQs=function(i,F){return mix(original(i,F),i,F,2);};
}
if(typeof ncWeakQs==='function'){
  const original=ncWeakQs;
  ncWeakQs=function(i,F,mark){return original(i,F,mark);};
}
if(typeof ncPopQs==='function'){
  const original=ncPopQs;
  ncPopQs=function(i,F){return original(i,F);};
}
window.PB_PRELESSON={version:'6.51.0-exercises-3',getPreviouslyStudied,makeExtra,mix};
})();
