/* PortuBora V7: production-first exercise distribution for every player entrypoint. */
(function(){
 'use strict';
 if(typeof player!=='function'||!window.PB_EXERCISES)return;
 const original=player,P=window.PB_EXERCISES;
 const own=q=>q&&(!q._rq)&&(!q._pbDialogueOnly);
 const productive=q=>!!(q&&((q.speak||q.speak5||q.order||q.write||q.pbSlots)||q.t==='pbdictation'||q.matchFmt==='ar-audio'));
 const simple=q=>!!(q&&Array.isArray(q.a)&&!q.aud&&!q.write&&!q.order&&!q.speak&&!q.match);
 function signature(q){return String((q&&q._pbSentence)||((q&&q.say)||'')||((q&&q.ans)||'')||((q&&q.q)||'')).toLowerCase().replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();}
 function learnedContext(qs,opts){
   try{
     const F=ncFlat(),D=ncDone(),n=window.__ncActiveLessonIndex;
     const review=!(opts&&opts.nc)||qs.some(q=>q&&(q.rev||q._pbPre||q._pbUniversal));
     const active=!review&&Number.isInteger(n)&&F[n]&&!F[n].rev&&!F[n].all;
     if(active){return {L:F[n],F,i:n};}
     if(window.PB_ALLQUESTIONS){return PB_ALLQUESTIONS.taughtContext();}
   }catch(_){}return null;
 }
 function preferProduction(qs,opts){
   const ctx=learnedContext(qs,opts);if(!ctx)return qs;
   const source=new Map(ctx.F.slice(0,ctx.i+1).filter(l=>l&&!l.rev&&!l.all).flatMap(l=>l.items||[]).filter(it=>it&&it.p&&it.m).map(it=>[it.p,it]));
   const hardLimit=Math.ceil(qs.length*.6);let basic=0,conv=0;
   return qs.map((q,j)=>{
     if(!simple(q))return q;
     if(basic<hardLimit||conv>=3){basic++;return q;}
     const it=source.get(q.itp);if(!it){return q;}
     const word=String(it.p).trim().replace(/[.!?]+$/,'').trim(),ar=String(it.m).trim();
     if(!/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ '-]{1,64}$/.test(word)||!/[\u0600-\u06ff]/.test(ar)||/[/\n\r]/.test(ar))return q;
     conv++; const listen=(j%3!==0),many=word.split(/\s+/).length>=2;
     if(listen){
       if(many)return {...q,t:'pbdictation',q:'🎧 استمع ثم اكتب',ans:word,say:word,tr:word+' · '+ar,write:1,a:undefined,c:undefined,_pbTransformed:1};
       return {...q,t:'pbvocabwrite',q:'🎧 استمع واكتب الكلمة',ans:word,say:word,tr:word+' · '+ar,write:1,a:undefined,c:undefined,_pbTransformed:1};
     }
     return {...q,t:'pbvocabwrite',q:`✍️ اكتب بالبرتغالية: <span dir="rtl">${esc(ar)}</span>`,ans:word,say:null,write:1,a:undefined,c:undefined,autoSpeak:false,_pbTransformed:1};
   });
 }
 function newQuestions(qs,opts){
   const ctx=learnedContext(qs,opts);if(!ctx||!ctx.L||ctx.L.rev||ctx.L.all)return [];
   const n=Math.min(22,Math.max(8,Math.ceil(qs.length*0.85)));
   try{return P.richQuestions(ctx.L,ctx.i,ctx.F,n)||[];}catch(_){return [];}
 }
 function compose(qs,opts){
   if(!Array.isArray(qs)||!qs.length||opts&&opts.pbNoExpand)return qs;
   // No foreign course questions enter dialogue-specific sessions.
   if(opts&&opts.pbDialogueOnly)return qs;
   /* ⚖️ فقط أسئلة الدرس الحالي — لا امتحانات ولا تمرين اليوم ولا السماع ولا المراجعة — وبدون إضافة بنك أسئلة ثانٍ */
   { const n=window.__ncActiveLessonIndex; let F=null; try{ F=ncFlat(); }catch(_){}
     const lesson=opts&&opts.nc&&Number.isInteger(n)&&F&&F[n]&&!F[n].rev&&!F[n].all&&!qs.some(q=>q&&(q.rev||q._pbPre||q._pbUniversal||q._rq));
     if(!lesson) return qs; }
   let items=preferProduction(qs,opts);
   const extra=[];
   if(!extra.length)return items;
   const set=new Set();const unique=[];
   for(const x of extra){const sig=x.t+'|'+signature(x);if(set.has(sig))continue;set.add(sig);unique.push(x);}
   // Preserve at least one assessment for each taught item, especially weaker vocabulary.
   const compulsory=new Set();const seen=new Set();
   items.forEach((q,j)=>{if(!q||!q.itp||seen.has(q.itp))return;seen.add(q.itp);compulsory.add(j);});
   const core=items.filter((q,j)=>compulsory.has(j)||!simple(q));
   const choices=items.filter((q,j)=>!compulsory.has(j)&&simple(q));
   const maxChoice=Math.max(1,Math.ceil((core.length+unique.length)*0.18));
   const existingChoice=core.filter(simple).length;
   // No fabricated material: if no valid rich bank, preserve the existing questions.
   const kept=core.concat(choices.slice(0,Math.max(0,maxChoice-existingChoice)));
   const combined=kept.concat(unique);
   const history=new Set();const result=[];
   // Space repeated sentence prompts. Never discard questions on different taught items.
   const pool=combined.slice();let last='';
   while(pool.length){
     let at=pool.findIndex(q=>{
       const s=signature(q);return s!==last&&(!history.has(s)||pool.length<=3);
     });if(at<0)at=0;
     const q=pool.splice(at,1)[0];result.push(q);last=signature(q);
     if(q&&q._pbSentence)history.add(last);
   }
   // mutate original array (course repeats missed questions within this array).
   qs.splice(0,qs.length,...result);
   return qs;
 }
 player=function(box,qs,opts){
   try{qs=compose(qs,opts||{});}catch(_){ }
   return original.call(this,box,qs,opts);
 };
 window.PB_PEDAGOGY={version:'7',compose,productive,simple,newQuestions,preferProduction};
 // Reuse existing AI teacher on a conservative schedule; background fill only if configured.
 // The user already opted into using the in-app teacher, no new provider or usage limits.
 const maybeFill=()=>{try{
   if(typeof aiSentFill!=='function'||typeof ncFlat!=='function'||typeof ncDone!=='function')return;
   const F=ncFlat(),D=ncDone(),i=F.findIndex((l,j)=>!D[j]);
   const n=i<0?F.length:i; if(n>=2)aiSentFill(n,F);
 }catch(_){}};
 window.addEventListener('DOMContentLoaded',()=>setTimeout(maybeFill,4500),{once:true});
})();
