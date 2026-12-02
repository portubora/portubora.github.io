/* PortuBora 6.51.0 — cumulative, two-way sentence practice and 5-word speaking.
   Works with the existing lesson, player, memory and teacher flows. */
(function(){
'use strict';
const PB_VER='6.51.0-exercises-8';
const PT_FORMS=[
 ['moro','mora','moramos','moram'],['sou','é','somos','são'],
 ['tenho','tem','temos','têm'],['estou','está','estamos','estão'],
 ['vou','vai','vamos','vão'],['quero','quer','queremos','querem'],
 ['falo','fala','falamos','falam'],['trabalho','trabalha','trabalhamos','trabalham'],
 ['gosto','gosta','gostamos','gostam'],['preciso','precisa','precisamos','precisam'],
 ['como','come','comemos','comem'],['compro','compra','compramos','compram'],
 ['no','na','nos','nas'],['do','da','dos','das'],['um','uma','uns','umas'],
 ['eu','ele','ela','nós','eles','elas','você'],['meu','minha','meus','minhas'],
 ['brasileiro','brasileira','brasileiros','brasileiras'],
 ['egípcio','egípcia','egípcios','egípcias']
];
const AR_FORMS=[
 ['أنا','أنت','هو','هي','نحن','هم','هن'],['أعيش','تعيش','يعيش','نعيش','يعيشون'],
 ['أسكن','تسكن','يسكن','نسكن','يسكنون'],['عندي','عندك','عنده','عندها','عندنا'],
 ['أعمل','تعمل','يعمل','نعمل','يعملون'],['هذا','هذه','هؤلاء'],
 ['في','من','إلى','على'],['هو','هي','أنا'],['برازيلي','برازيلية','برازيليون'],
 ['مصري','مصرية','مصريون'],['واحد','واحدة','اثنان','اثنتان']
];
const ptClean=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/\*/g,'').trim();
const arClean=s=>ptClean(s).replace(/[.?!؟،؛…«»"“”]/g,'').replace(/\s+/g,' ').trim();
const ptParts=s=>ptClean(s).replace(/[.?!¿¡،؛…«»"“”]/g,'').split(/\s+/).filter(Boolean);
const arParts=s=>arClean(s).split(/\s+/).filter(Boolean);
const uniq=(a,fn=x=>x)=>a.filter((x,i)=>a.findIndex(y=>fn(y)===fn(x))===i);
const goodAr=s=>/[\u0600-\u06ff]/.test(s)&&!/[\/()\[\]{}\n\r]|\s[-—]\s/.test(s)&&arParts(s).length>=2&&arParts(s).length<=11;
const goodPt=s=>{const p=ptParts(s);return p.length>=3&&p.length<=11&&!/[\/()[\]{}…]/.test(s)&&!s.includes('___')&&/^[A-Za-zÀ-ÿ]/.test(s)&&/[A-Za-zÀ-ÿ]/.test(p[1]||'');};
function extractPair(p,m,itp){ p=ptClean(p); m=ptClean(m); if(!goodPt(p)||!goodAr(m))return null;
  if(/\s*\((?:خبر|سؤال|مذكر|مؤنث|لل|في|معنى)/.test(m))return null;
  const x={p,m,itp:itp||p}; return x; }
/* 🔢 تنويع الأعمار: «Eu tenho vinte anos» لا تبقى 20 دائمًا — نختار عددًا تعلّمه الطالب (2–20 وما بعدها) */
const NUMS={dois:2,'três':3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,catorze:14,quatorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90};
const AGE_AR={eu:'عمري',voce:'عمرك',ele:'عمره',ela:'عمرها'};
function varyAge(x,i,F){ try{
  const m=x.p.match(/^(Eu|Você|Ele|Ela)\s+(tenho|tem)\s+([a-zà-ÿ]+)\s+anos\.?$/i); if(!m||!NUMS[m[3].toLowerCase()]) return x;
  const taught=new Set(F.slice(0,i+1).filter(l=>l&&!l.rev&&!l.all).flatMap(l=>(l.items||[]).map(it=>bare(it.p))));
  const opts=Object.keys(NUMS).filter(k=>taught.has(bare(k))&&k!=='quatorze'); if(opts.length<2) return x;
  const k=opts[Math.floor(Math.random()*opts.length)], n=NUMS[k], subj=bare(m[1]);
  const yrs=n===2?'سنتان':n<=10?n+' سنوات':n+' سنة';
  return {p:`${m[1]} ${m[2]} ${k} anos.`, m:`${AGE_AR[subj]} ${yrs}`, itp:x.itp, age:1};
 }catch(e){ return x; } }
/* 🌍 تنويع «أين تسكن / من أين أنت»: مرة أنا ومرة هو ومرة هي، وبلاد كثيرة (بعد درس no/na فقط) */
const PLACES=[['Brasil','o','البرازيل'],['Egito','o','مصر'],['Arábia Saudita','a','السعودية'],['Portugal','','البرتغال'],['França','a','فرنسا'],['Espanha','a','إسبانيا'],['Itália','a','إيطاليا'],['Alemanha','a','ألمانيا'],['Japão','o','اليابان'],['China','a','الصين'],['Marrocos','o','المغرب'],['Líbano','o','لبنان'],['Jordânia','a','الأردن'],['Catar','o','قطر'],['Estados Unidos','os','الولايات المتحدة'],['Emirados Árabes','os','الإمارات'],['São Paulo','','ساو باولو']];
const SUBJ={eu:['Eu','moro','sou','أنا أسكن','أنا'],voce:['Você','mora','é','أنت تسكن','أنت'],ele:['Ele','mora','é','هو يسكن','هو'],ela:['Ela','mora','é','هي تسكن','هي']};
function varyPlace(x,i,F){ try{
  const m1=x.p.match(/^(Eu|Você|Ele|Ela)\s+(moro|mora)\s+(no|na|nos|em)\s+([^.?!]+)\.?$/), m2=x.p.match(/^(Eu|Você|Ele|Ela)\s+(sou|é)\s+(do|da|dos|de)\s+([^.?!]+)\.?$/);
  if(!m1&&!m2) return x;
  const j51=F.findIndex(l=>l&&l.t==='في الـ: no و na'), wide=j51>=0&&i>=j51&&!!(typeof curP==='function'&&curP().ncCtry);
  const places=PLACES.filter((pl,k)=>k<3||(wide&&k<16)||(k===16&&i>=j51-1)), pl=places[Math.floor(Math.random()*places.length)];
  const sk=Object.keys(SUBJ)[Math.floor(Math.random()*4)], S=SUBJ[sk];
  if(m1){ const prep=pl[1]==='o'?'no':pl[1]==='a'?'na':pl[1]==='os'?'nos':'em'; return {p:`${S[0]} ${S[1]} ${prep} ${pl[0]}.`, m:`${S[3]} في ${pl[2]}`, itp:x.itp, place:1}; }
  const prep=pl[1]==='o'?'do':pl[1]==='a'?'da':pl[1]==='os'?'dos':'de'; return {p:`${S[0]} ${S[2]} ${prep} ${pl[0]}.`, m:`${S[4]} من ${pl[2]}`, itp:x.itp, place:1};
 }catch(e){ return x; } }
/* البلاد الجديدة تدخل الأسئلة فقط بعد أن يفتح المتعلم درس no/na ويرى بطاقة «بلاد أخرى» */
window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ ['ncPage','ncReadPage'].forEach(fn=>{ try{ const o=window[fn]; if(typeof o!=='function') return; window[fn]=function(i){ try{ const F=ncFlat(); if(F[i]&&F[i].t==='في الـ: no و na'){ const P_=curP(); if(!P_.ncCtry){ P_.ncCtry=Date.now(); persist(); } } }catch(e){} return o.apply(this,arguments); }; }catch(e){} }); },1600));
function sentencePool(L,i,F){
 const current=[],previous=[];
 function get(l,dst){ if(!l||l.rev||l.all)return;
   (l.intro||[]).forEach(st=>{(st.ex||[]).forEach(ex=>{if(!Array.isArray(ex)||ex.length<3)return; const x=extractPair(ex[0],ex[2],ex[0]);if(x)dst.push(x);});
     if(st.k==='break'&&st.p&&st.m){const x=extractPair(st.p,st.m,st.p);if(x)dst.push(x);}});
   (l.items||[]).forEach(it=>{const x=extractPair(it.p,it.m,it.p);if(x)dst.push(x);});
 }
 get(L,current);
 for(let k=0;k<i;k++)get(F[k],previous); /* كل الدروس السابقة لا آخر 35 فقط: تنوّع أكبر */
 /* 🤖 جمل المعلم الذكي (مفحوصة كلمةً كلمة) — تُقدَّم على الجمل الثابتة لأنها جديدة */
 const ai=[];
 try{ const taught=new Set(F.slice(0,i+1).filter(x=>x&&!x.rev&&!x.all).flatMap(l=>(l.items||[]).flatMap(it=>ptParts(it.p).map(bare)).concat((l.deepW||[]).map(bare))));
   const lists=[]; if(typeof aiLGet==='function'){ const c=aiLGet()[i]; if(c&&c.list) lists.push(...c.list); }
   if(typeof aiSGet==='function'){ const c=aiSGet(); if(c&&Array.isArray(c.list)) lists.push(...c.list); }
   const BL=typeof aiBlocked==='function'?aiBlocked(i,F):new Set();
   const VV=typeof aiVocab==='function'?aiVocab(i+1,F):null;
   lists.forEach(x=>{ const pp=ptClean(x.pt), mm=ptClean(x.ar); if(goodPt(pp)&&goodAr(mm)&&ptParts(pp).every(w=>taught.has(bare(w))&&!BL.has(bare(w)))&&(typeof aiTokOk!=='function'||aiTokOk(pp,VV))&&(typeof aiArOk!=='function'||aiArOk(pp,mm))){ const pr=extractPair(pp,typeof aiArFix==='function'?aiArFix(mm):mm,pp); if(pr){ pr.ai=1; ai.push(pr); } } });
 }catch(e){}
 current.unshift(...shuffle(ai));
 const out=uniq(current.concat(previous),x=>bare(x.p)).map(x=>varyPlace(varyAge(x,i,F),i,F));
 return uniq(out,x=>bare(x.p));
}
function closeWords(target,lang,known){
 const group=(lang==='ar'?AR_FORMS:PT_FORMS).find(g=>g.some(w=>bare(w)===bare(target)));
 const near=group?group.filter(x=>bare(x)!==bare(target)):[];
 const vocab=(known||[]).filter(x=>x&&x.k==='w').flatMap(x=>lang==='ar'?arParts(x.m):ptParts(x.p));
 const sim=(a,b)=>{ if(!a||!b)return 0;return 1-ncLev(String(a),String(b))/Math.max(String(a).length,String(b).length); };
 const other=uniq(vocab.filter(x=>x&&bare(x)!==bare(target)))
   .map(x=>({x,s:sim(bare(target),bare(x))})).filter(x=>x.s>=.43).sort((a,b)=>b.s-a.s).map(x=>x.x);
 return uniq(near.concat(other),x=>bare(x));
}
function extrasFor(sentence,lang,known){const W=lang==='ar'?arParts(sentence):ptParts(sentence);
 const used=new Set(W.map(x=>bare(x))), n=W.length>5?3:2, ranked=[];
 for(const w of shuffle(W)){const alt=closeWords(w,lang,known);for(const a of alt){if(!used.has(bare(a))&&!ranked.some(x=>bare(x)===bare(a)))ranked.push(a);if(ranked.length>=n)break;}if(ranked.length>=n)break;}
 return shuffle(ranked.slice(0,n));
}
function arabicAlternatives(ar){
 const w=arParts(ar);
 // Arabic allows a verbal clause and, in these specific patterns, an overt postverbal subject.
 if(w.length>=3&&/^(أنا|أنت|هو|هي|نحن|هم|هن)$/.test(w[0])&&/^[أنيت]/.test(w[1]))
   return [[w[1],w[0],...w.slice(2)].join(' ')];
 return [];
}
function twoWay(pair,known,dir){
 const toAr=dir==='ar',p=pair.p,m=pair.m;
 return {t:toAr?'pbar':'pbpt',q:toAr?`🧩 اقرأ الجملة البرتغالية ثم رتّب معناها بالعربية:<div class="pb-source pt" dir="ltr" lang="pt-BR">${esc(p)}</div>`:`🧩 اقرأ الجملة العربية ثم رتّب ترجمتها بالبرتغالية:<div class="pb-source" dir="rtl" lang="ar">${esc(m)}</div>`,order:1,orderLang:toAr?'ar':'pt',ans:toAr?arClean(m):p,extra:extrasFor(toAr?m:p,toAr?'ar':'pt',known).filter(t=>!new Set((toAr?arParts(m):ptParts(p)).map(bare)).has(bare(t))),say:toAr?p:null,autoSpeak:false,itp:pair.itp,alts:toAr?arabicAlternatives(m):[]};
}
function blanks(pair,known){
 const W=ptParts(pair.p);const ranked=[];
 W.forEach((w,i)=>{const group=PT_FORMS.find(g=>g.some(s=>bare(s)===bare(w)));if(group&&group.length>=3)ranked.push({w,i,ds:group.filter(x=>bare(x)!==bare(w)),score:PT_FORMS.indexOf(group)<12?20:10});});
 if(!ranked.length){W.forEach((w,i)=>{if(w.length<3||/^(eu|ele|ela|você|nós|um|uma|que|de|do|da|com)$/i.test(w))return;
   const ds=closeWords(w,'pt',known).filter(x=>bare(x)!==bare(w));if(ds.length>=2)ranked.push({w,i,ds,score:1});});}
 if(!ranked.length)return [];
 const one=shuffle(ranked.filter(x=>x.score===Math.max(...ranked.map(a=>a.score))))[0];
 const display=W.map((w,j)=>j===one.i?'____':w).join(' '),correct=one.w;
 const base=`<span class="pt pb-source" dir="ltr" lang="pt-BR">${esc(display)}</span><div class="small">${esc(pair.m)}</div>`;
 return [
  {t:'pbfill',q:'🧩 اختر الكلمة الصحيحة لإكمال الجملة: '+base,a:[correct,...shuffle(uniq(one.ds,x=>bare(x))).slice(0,3)],c:0,sayAns:0,itp:pair.itp},
  {t:'pbwrite',q:'✍️ اكتب الكلمة الناقصة بنفسك: '+base,write:1,ans:correct,itp:pair.itp}
 ];
}
function fiveWords(L,i,F){
  const valid=x=>x&&x.k==='w'&&/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]{2,}$/.test((x.p||'').trim())&&/^[\u0600-\u06FF]/.test((x.m||'').trim())&&!/[\/()\n،؟]/.test(x.m)&&arParts(x.m).length<=3;
  const cur=uniq((L.items||[]).filter(valid),x=>bare(x.p));
  const past=uniq(F.slice(0,i).filter(l=>!l.rev&&!l.all).flatMap(l=>l.items||[]).filter(valid),x=>bare(x.p));
  const combined=uniq([...cur,...past],x=>bare(x.p));
  if(combined.length<3)return null;
  // 4–7 depending on available taught vocabulary; never always the same five.
  const target=Math.min(combined.length,4+Math.floor(Math.random()*4));
  const profile=typeof curP==='function'?curP():{},last=profile.pbSpeakRecent||[];
  const ranked=shuffle(combined).sort((a,b)=>{const ia=last.indexOf(bare(a.p)),ib=last.indexOf(bare(b.p));return (ia<0?-1000:-ia)-(ib<0?-1000:-ib);});
  const curChosen=ranked.filter(x=>cur.some(y=>bare(y.p)===bare(x.p))).slice(0,Math.min(2,target));
  const picked=uniq([...curChosen,...ranked],x=>bare(x.p)).slice(0,target);
  return {t:'pbsp5',q:'🎙️ انطق الكلمة بالبرتغالية',speak5:picked.map(x=>({p:x.p,m:x.m})),itp:null,autoSpeak:false};
}
/* Pairing and dictation: same factual lesson vocabulary, no unrelated or unseen words. */
function wordPool(L,i,F){
 const valid=x=>x&&x.k==='w'&&/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,32}$/.test((x.p||'').trim())&&
  /^[\u0600-\u06FF]/.test((x.m||'').trim())&&!/[\/()؟\n]/.test(x.m)&&arParts(x.m).length<=4;
 const current=uniq((L.items||[]).filter(valid),x=>bare(x.p));
 const previous=uniq(F.slice(Math.max(0,i-15),i).filter(l=>!l.rev&&!l.all).flatMap(l=>l.items||[]).filter(valid),x=>bare(x.p));
 return uniq([...shuffle(current),...shuffle(previous)],x=>bare(x.p));
}
function matchExercise(L,i,F,audio){
 const pool=wordPool(L,i,F),got=[],ar=new Set(),pt=new Set();
 for(const x of pool){if(ar.has(bare(x.m))||pt.has(bare(x.p)))continue;
  got.push(x);ar.add(bare(x.m));pt.add(bare(x.p));if(got.length===4)break;}
 if(got.length<3)return null;
 return {t:audio?'pbpairaudio':'pbpairtext',q:audio?'🎧 استمع للكلمات البرتغالية وطابقها بمعناها بالعربية:':'🔗 اضغط على الأزواج المتطابقة بالعربية والبرتغالية:',
  match:shuffle(got).map(x=>[x.m,x.p]),matchFmt:audio?'ar-audio':'ar-text',itp:null,autoSpeak:false};
}
function multiBlanks(pair,known){
 const W=ptParts(pair.p);if(W.length<4)return null;
 let chosen=[];
 const scored=W.map((w,i)=>{const grp=PT_FORMS.find(g=>g.some(z=>bare(z)===bare(w)));return {w,i,grp,score:grp?7:0};});
 // At least two unambiguous written tokens, not punctuation or a name.
 let candidates=scored.filter(x=>x.i>0&&x.i<W.length-1&&x.w.length>=3&&/^[a-zà-ÿ]/.test(x.w)&&!(/^(que|com|por|para|uma|uns|umas|ele|ela|você|eles|elas)$/i.test(x.w)));
 candidates.sort((a,b)=>b.score-a.score||a.i-b.i);
 for(const x of candidates){if(chosen.every(y=>Math.abs(x.i-y.i)>1&&bare(x.w)!==bare(y.w))){chosen.push(x);if(chosen.length===2)break;}}
 if(chosen.length<2){for(const x of candidates)if(chosen.every(y=>x.i!==y.i&&bare(x.w)!==bare(y.w))){chosen.push(x);if(chosen.length===2)break;}}
 if(chosen.length!==2)return null;
 chosen.sort((a,b)=>a.i-b.i);
 let bank=chosen.map(x=>x.w),used=new Set(bank.map(x=>bare(x)));
 for(const x of chosen){for(const alt of closeWords(x.w,'pt',known)){
  if(!used.has(bare(alt))&&/^[A-Za-zÀ-ÿ]/.test(alt)){used.add(bare(alt));bank.push(alt);break;}
 }}
 const blanked=W.map((w,j)=>chosen.some(x=>x.i===j)?'____':w).join(' ');
 return {t:'pbmultislot',q:`🧩 أكمل الفراغين بالكلمات المناسبة:<div class="small" dir="rtl">${esc(pair.m)}</div>`,
   pbSlots:{words:W,missing:chosen.map(x=>x.i),bank:shuffle(bank)},ans:pair.p,itp:pair.itp,autoSpeak:false,
   why:''};
}
function dictation(pair){
 return {t:'pbdictation',q:'🎧 استمع ثم اكتب',
  write:1,ans:pair.p,say:pair.p,tr:pair.p+' · '+pair.m,itp:pair.itp};
}
function writeVocabulary(L,i,F){
 const cur=(L.items||[]).filter(x=>x&&x.k==='w'&&/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]{2,}$/.test(x.p)&&
  /^[\u0600-\u06ff]/.test(x.m)&&arParts(x.m).length<=3);
 const w=shuffle(cur)[0];if(!w)return null;
 return {t:'pbvocabwrite',q:`✍️ اكتب الكلمة المقابلة بالبرتغالية:<div class="pb-ar" dir="rtl">${esc(w.m)}</div>`,
  ans:w.p,write:1,itp:w.p,autoSpeak:false};
}
/* Many distinct production questions, anchored to known vocabulary and grammar.
   Optional AI-teacher sentences are pulled from its EXISTING cached validated pool;
   this function never makes an API call itself or injects future lessons. */
function richQuestions(L,i,F,limit){
 const taught=new Set(F.slice(0,i+1).filter(x=>x&&!x.rev&&!x.all).flatMap(l=>(l.items||[]).flatMap(it=>ptParts(it.p).map(bare)).concat((l.deepW||[]).map(bare))));
 let pool=sentencePool(L,i,F).slice();
 try{ if(typeof aiSGet==='function'){
   const cache=aiSGet();if(cache&&Array.isArray(cache.list))cache.list.forEach(s=>{
    const p=ptClean(s.pt),m=ptClean(s.ar);
    if(goodPt(p)&&goodAr(m)&&ptParts(p).every(x=>taught.has(bare(x)))){const pair=extractPair(p,m,p);if(pair)pool.push(pair);}
   });
 }}catch(_){ }
 pool=uniq(pool,x=>bare(x.p));
 const history=(typeof curP==='function'?(curP().pbSentRecent||[]):[]);
 const age=x=>/\b(?:anos?|idade|quinze|dez|vinte|tem quantos)\b/i.test(x.p)?1:0;
 const scored=shuffle(pool).sort((a,b)=>{
   const ra=history.indexOf(bare(a.p)),rb=history.indexOf(bare(b.p));
   return ((ra<0?-300:ra)-(rb<0?-300:rb))||age(a)-age(b);
 });
 const content=scored.filter(x=>!age(x));const aged=scored.filter(age);
 const selected=content.length?content.concat(aged.slice(0,1)):aged.slice(0,1);
 const known=F.slice(0,i+1).filter(l=>!l.rev&&!l.all).flatMap(l=>l.items||[]),out=[],take=Math.min(limit||14,Math.max(6,selected.length*2));
 for(let z=0;z<selected.length&&out.length<take;z++){
   const x=selected[z];const n=out.length;
   // alternate meanings, listening, writing and sentence building; no fixed repeated sample.
   const types=[twoWay(x,known,'ar'),twoWay(x,known,'pt'),dictation(x),...blanks(x,known).filter(y=>y.write)];
   const mb=multiBlanks(x,known);if(mb)types.push(mb);
   const generated=types[(z+((typeof curP==='function'?curP().pbQuestionRotate:0)||0))%types.length];
   generated._pbSentence=x.p;
   out.push(generated);
   if(selected.length<6&&n<take-1){const alt=types[(z+2)%types.length];if(alt!==generated){alt._pbSentence=x.p;out.push(alt);}}
 }
 const oral=fiveWords(L,i,F),audio=matchExercise(L,i,F,true);
 const oralMix=[];if(oral)oralMix.push(oral);if(audio)oralMix.push(audio);
 return oralMix.concat(out).slice(0,take);
}

/* ⚖️ ميزانية واضحة: 5–6 أسئلة جديدة فقط في الدرس، كل نوع مرة واحدة، وكل سؤال بجملة مختلفة
   لم تظهر في آخر الجلسات (ولا في «لنتذكر ما سبق» قبلها)، وجملة أعمار واحدة على الأكثر. */
function freshPairs(pool){ const recent=(typeof curP==='function'?(curP().pbSentRecent||[]):[]);
  const sorted=shuffle(pool).sort((a,b)=>{ const ra=recent.indexOf(bare(a.p)), rb=recent.indexOf(bare(b.p)); return (ra<0?-1000:-ra)-(rb<0?-1000:-rb) || (b.ai?1:0)-(a.ai?1:0); });
  const out=[]; let age=0; for(const x of sorted){ const isAge=x.age||/\banos\b/i.test(x.p); if(isAge){ if(age) continue; age=1; } out.push(x); } return out; }
function insertTypes(base,L,i,F){
 if(!L||L.rev||L.all)return base;
 const pool=freshPairs(sentencePool(L,i,F)),known=F.slice(0,i+1).filter(l=>!l.rev&&!l.all).flatMap(l=>l.items||[]);
 let k=0; const next=()=>pool[k++];
 const makers={
  two:()=>{ const x=next(); if(!x) return null; const q=twoWay(x,known,Math.random()<.5?'ar':'pt'); q._pbSentence=x.p; return q; },
  blank:()=>{ const x=next(); if(!x) return null; const c=blanks(x,known); if(!c.length) return null; const q=c[Math.random()<.6?1:0]||c[0]; q._pbSentence=x.p; return q; },
  multi:()=>{ for(let t=0;t<8;t++){ const x=next(); if(!x) return null; const q=multiBlanks(x,known); if(q){ q._pbSentence=x.p; return q; } } return null; },
  dict:()=>{ for(let t=0;t<3;t++){ const x=next(); if(!x) return null; if(ptParts(x.p).length<=8){ const q=dictation(x); q._pbSentence=x.p; return q; } } return null; },
  five:()=>fiveWords(L,i,F),
  match:()=>matchExercise(L,i,F,Math.random()<.35),
  vocab:()=>writeVocabulary(L,i,F)
 };
 const order=shuffle(Object.keys(makers)), want=5+(Math.random()<.5?1:0), add=[];
 for(const t of order){ if(add.length>=want) break; try{ const q=makers[t](); if(q) add.push(q); }catch(e){} }
 if(!add.length)return base;
 const spacing=Math.max(2,Math.floor(base.length/(add.length+1)));
 const out=base.slice();add.forEach((q,j)=>out.splice(Math.min(out.length,(j+1)*spacing+j),0,q));
 return out;
}
if(typeof ncBuildQs==='function'){const orig=ncBuildQs;ncBuildQs=function(L,i,F){return insertTypes(orig(L,i,F),L,i,F);};}
window.PB_EXERCISES={version:PB_VER,richQuestions,sentencePool,extrasFor,blanks,twoWay,fiveWords,matchExercise,multiBlanks,dictation,writeVocabulary,insertTypes};
})();
