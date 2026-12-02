/* x-admin.js — لوحة الإدارة وكود السكربت (جزء من extras.js سابقًا) */
/* ===== لوحة الإدارة (مخفية) ===== */
const ADMIN_GS=k=>`// كود تطبيق البرتغالي (رسائل + المعلم Gemini) — لا تغيّر شيئًا
const KEY='${k}';
var UKEY='', OWNREQ=false, REFX='';
var QB_PROMPT='You write practice questions for an Arabic-speaking learner of Brazilian Portuguese. STRICT RULE: every question must test something that is written in the study note below. Use ONLY Portuguese words and phrases that appear in the note itself; never add new Portuguese words, new expressions, new example sentences or extra facts that are not in the note (no related expressions, no general knowledge). Wrong options may be other words from the note or wrong Arabic meanings. Step 1: list every distinct piece of information in the note (each Portuguese word or phrase with its meaning, each rule, pronunciation tip or usage difference). Step 2: for EACH piece write 5 different questions with varied types and angles (about 5 times the number of pieces, maximum 60; if the note is short, write fewer rather than inventing). Types: mcq (meaning or usage, 3-4 options), tf (true/false statement about the note), write (learner types a Portuguese word or phrase from the note; ans = the exact Portuguese), listen (say = Portuguese from the note, options = Arabic meanings), and fill-in-the-blank as mcq using a sentence from the note. Mix directions (Portuguese to Arabic and Arabic to Portuguese). Questions in simple Modern Standard Arabic (no dialect), Portuguese words in Latin letters. Return ONLY JSON: {"questions":[{"t":"mcq","q":"...","a":["...","...","..."],"c":0},{"t":"tf","q":"...","c":0},{"t":"write","q":"...","ans":"..."},{"t":"listen","q":"اسمع واختر المعنى","say":"...","a":["...","..."],"c":0}]} where c is the index of the correct option (for tf: 0 = true, 1 = false). Note: ';
const PR=PropertiesService.getScriptProperties();
function load(){ try{ return JSON.parse(PR.getProperty('msgs')||'[]'); }catch(e){ return []; } }
function save(a){ const t=new Date(); a=a.filter(m=>{ const x=mEnd(m); return !x||x>new Date(t-30*864e5); }); PR.setProperty('msgs', JSON.stringify(a.slice(-40))); }
function out(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function mEnd(m){ return m.to?new Date(m.to):(m.until?new Date(m.until+'T23:59:59'):null); }
function chalPage(c){ c=String(c||'').replace(/[^0-9A-Za-z-]/g,'').slice(0,90); if(!/^PB-[0-9]+-[0-9]+-[0-9]+-[0-9]+-[0-9a-fA-F]*(-[0-9]+)?(-[fm])?$/.test(c)) c='';
  var it='intent://chal/'+c+'#Intent;scheme=portubora;package=com.islambaz.portugues;end';
  var h='<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><style>body{font-family:sans-serif;background:#F3F5F2;text-align:center;padding:24px 16px;color:#1b2a22}a.b{display:block;background:#12A150;color:#fff;font-size:20px;font-weight:bold;padding:16px;border-radius:16px;text-decoration:none;margin:18px 0}.c{direction:ltr;background:#fff;border:1px dashed #9ab;padding:10px;border-radius:10px;font-size:15px;word-break:break-all;user-select:all}p{line-height:1.8}</style></head><body><div style="font-size:56px">⚔️</div><h2>تحدٍّ في PortuBora</h2>'+(c?'<a class="b" target="_top" href="'+it+'">⚔️ افتح التحدي في التطبيق</a><p>إذا لم يفتح التطبيق: حدّث PortuBora إلى آخر نسخة ثم اضغط الزر مرة أخرى.</p>':'<p>رابط التحدي غير صحيح.</p>')+'</body></html>';
  return HtmlService.createHtmlOutput(h).setTitle('تحدٍّ في PortuBora').addMetaTag('viewport','width=device-width, initial-scale=1'); }
function cmpV(a,b){ const x=String(a).split('.'), y=String(b).split('.'); for(let i=0;i<Math.max(x.length,y.length);i++){ const p=parseInt(x[i]||0,10)||0, q=parseInt(y[i]||0,10)||0; if(p!==q) return p<q?-1:1; } return 0; }
function updGet(){ const c=CacheService.getScriptCache(); let s=c.get('upd2'); if(!s){ try{ const r=UrlFetchApp.fetch('https://portubora.github.io/app/version.json?t='+Date.now(),{muteHttpExceptions:true}); if(r.getResponseCode()===200){ s=r.getContentText(); JSON.parse(s); c.put('upd2',s,600); } }catch(e){ s=null; } } try{ const j=JSON.parse(s||'{}'); if(j.v){ j.url=j.url||'https://portubora.github.io/app/PortuBora.apk'; return j; } }catch(e){} try{ return JSON.parse(PR.getProperty('UPD')||'{}'); }catch(e){ return {}; } }
function doGet(e){ if(e&&e.parameter&&e.parameter.duel) return chalPage(e.parameter.duel); if(e&&e.parameter&&(e.parameter.vf||e.parameter.mv||e.parameter.rs)) return accLink(e.parameter); const t=new Date(); const L=load().filter(m=>{ const x=mEnd(m); return !x||x>t; }).map(m=>Object.assign({},m,{fm:new Date(m.from||m.ts||0).getTime()||0,tm:mEnd(m)?mEnd(m).getTime():0}));
  if(e&&e.parameter&&e.parameter.v){ const UP=updGet(); if(UP.v&&UP.url&&cmpV(String(e.parameter.v),UP.v)<0) L.push({id:'up_'+UP.v,k:'تحديث',v:UP.v,dl:UP.url,n:UP.n||'',ts:+UP.ts||0,force:UP.force!==false,ar:'الإصدار '+UP.v+' متاح الآن'+(UP.n?' — '+UP.n:'')+'\\nاضغط هنا لتنزيل التحديث مباشرة.',fm:Date.now()-1000,tm:0}); }
  if(e&&e.parameter&&e.parameter.u){ const U=String(e.parameter.u); bigJ('BUG').forEach(function(x){ if(x.uid===U&&x.un&&!x.hid){ const R=(x.rp||[]).filter(function(r){ return r.by==='a'; }); const r=R[R.length-1]; L.push({id:'rp_'+x.id+'_'+(x.rp||[]).length,k:'رسالة',ar:'📬 ردّ عليك PortuBora: '+(r&&r.t?r.t.slice(0,140):(x.rs==='fix'?'تم إصلاح ما أبلغت عنه ✅':'تم تحديث حالة رسالتك')),fm:Date.now()-1000,tm:0}); } }); }
  if(e&&e.parameter&&e.parameter.a===KEY){ try{ const US=bigJ('USR'), NW=US.filter(function(u){ return u.reg&&Date.now()-u.reg<3*864e5; }); if(NW.length){ const u=NW[NW.length-1]; L.push({id:'nu_'+(u.reg||0),k:'إدارة',ar:'👤 مستخدم جديد: '+(u.n||u.e)+(u.v===0?' — لم يؤكد بريده بعد':'')+(NW.length>1?' (و'+(NW.length-1)+' غيره)':''),fm:Date.now()-1000,tm:0}); } const mt=+(PR.getProperty('MERRT')||0); if(mt&&Date.now()-mt<2*864e5) L.push({id:'me_'+mt,k:'إدارة',ar:'⚠️ تعذّر إرسال إيميل التأكيد — افتح «المستخدمين» لترى السبب، وأكّد البريد يدويًا لمن ينتظر',fm:Date.now()-1000,tm:0}); }catch(x){}
    const BA=bigJ('BUG').filter(function(x){ return x.st==='new'; }), BG=BA.filter(function(x){ return !x.kind||x.kind==='bug'; }), SP=BA.filter(function(x){ return x.kind&&x.kind!=='bug'; }); if(BG.length){ const nI=BG.reduce(function(t,x){ return t+x.items.length; },0); L.push({id:'bg_'+BG[BG.length-1].id,k:'إدارة',ar:'🐞 '+nI+' مشكلة جديدة من '+BG.length+' متعلم — افتح «صفحة المشكلات» من لوحة الإدارة',fm:Date.now()-1000,tm:0}); } if(SP.length){ const nm={edit:'✏️ طلب تعديل درس',sug:'💡 اقتراح',op:'👍 رأي',sup:'🎧 رسالة دعم',acc:'🔑 طلب حساب أو تفعيل'}; const cnt={}; SP.forEach(function(x){ cnt[x.kind]=(cnt[x.kind]||0)+1; }); L.push({id:'sp_'+SP[SP.length-1].id,k:'إدارة',ar:Object.keys(cnt).map(function(k){ return nm[k]+' ('+cnt[k]+')'; }).join(' · ')+' — جديد من المتعلمين، افتح لوحة الإدارة',fm:Date.now()-1000,tm:0}); } const P=bigJ('DLGP'); if(P.length){ const d=P[P.length-1]; L.push({id:'dp_'+d.id,k:'إدارة',ar:'🎭 حوار جديد مقترح: '+d.t+' ('+P.length+' بانتظارك) — افتح لوحة الإدارة',fm:Date.now()-1000,tm:0}); }  const CQn=bigJ('CQ').filter(x=>x.st==='new'); if(CQn.length) L.push({id:'cq_'+CQn[CQn.length-1].id,k:'إدارة',ar:'❓ أسئلة جديدة في ركن المتعلمين ('+CQn.length+') — افتح لوحة الإدارة',fm:Date.now()-1000,tm:0}); }
  return out(L); }
function bigJ(n){ try{ return JSON.parse(getBig(n)||'[]'); }catch(e){ return []; } }
function gemKeys(){ return String(PR.getProperty('GEM')||'').split(',').map(function(x){ return x.trim(); }).filter(function(x){ return x.length>10; }); }
function gemModels(){
  const c=CacheService.getScriptCache(), s=c.get('gm2'); if(s) return JSON.parse(s);
  const k=gemKeys()[0]||''; let list=[];
  try{
    const r=UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',{muteHttpExceptions:true,headers:{'x-goog-api-key':k}});
    const j=JSON.parse(r.getContentText());
    list=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).indexOf('generateContent')>=0)
      .map(m=>m.name.replace('models/',''))
      .filter(n=>/flash/.test(n) && !/(image|tts|audio|live|thinking|exp|embed|latest)/.test(n));
  }catch(e){}
  const ver=n=>parseFloat((n.match(/(d+(?:.d+)?)/)||[0,0])[1]);
  list.sort((a,b)=>(/lite/.test(b)-/lite/.test(a)) || (/preview/.test(a)-/preview/.test(b)) || (ver(b)-ver(a)));
  if(!list.length) list=['gemini-flash-lite-latest','gemini-flash-latest'];
  list=list.slice(0,6); c.put('gm2',JSON.stringify(list),21600); return list;
}
function gemCall(m,k,prompt,json,think,smart){
  const gc={maxOutputTokens:smart?8000:3000}; if(json) gc.responseMimeType='application/json'; if(think) gc.thinkingConfig=think;
  return UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',{method:'post',contentType:'application/json',muteHttpExceptions:true,headers:{'x-goog-api-key':k},
    payload:JSON.stringify({contents:[{role:'user',parts:[{text:String(prompt||'').slice(0,8000)}]}],generationConfig:gc})});
}
function gemOrder(light){
  let sp={}; try{ sp=JSON.parse(PR.getProperty('GSPD')||'{}'); }catch(e){}
  const L=gemModels(), sp1=(a,b)=>(sp[a]||8000)-(sp[b]||8000), lite=L.filter(m=>/lite/.test(m)).sort(sp1), full=L.filter(m=>!/lite/.test(m)).sort(sp1);
  return light?lite.concat(full):full.concat(lite);
}
function gemSpeed(m,ms){ let sp={}; try{ sp=JSON.parse(PR.getProperty('GSPD')||'{}'); }catch(e){} sp[m]=sp[m]?Math.round((sp[m]*2+ms)/3):ms; PR.setProperty('GSPD',JSON.stringify(sp)); }
function noteBank(t){
  const g=gem(QB_PROMPT+t,true,true); if(!g.ok) return [];
  try{ const s=String(g.text), st=[s.indexOf('['),s.indexOf('{')].filter(v=>v>=0), i=st.length?Math.min.apply(null,st):0, e=Math.max(s.lastIndexOf(']'),s.lastIndexOf('}')); const j=JSON.parse(s.slice(i,e+1)); return qbOnNote(t,qbClean(Array.isArray(j)?j:(j.questions||[]))); }catch(_){ return []; } }
function qbWords(t){ var o=[], w='', s=String(t||'').toLowerCase().normalize('NFD'); s+=' ';
  for(var i=0;i<s.length;i++){ var c=s.charCodeAt(i); if(c>=768&&c<=879) continue; if(c>=97&&c<=122) w+=s.charAt(i); else { if(w.length>=3) o.push(w); w=''; } } return o; }
function qbOnNote(note,L){ var set={}; qbWords(note).forEach(function(w){ set[w]=1; }); if(!Object.keys(set).length) return L||[];
  var ok=function(t){ var u=qbWords(t).filter(function(w){ return !set[w]; }); return !u.length||(u.length===1&&u[0].length<=4); };
  return (L||[]).filter(function(x){ return x&&ok(x.q)&&ok(x.ans)&&ok(x.say)&&(!Array.isArray(x.a)||x.t==='listen'||ok(x.a[x.c])); }); }
function qbClean(L){ return (L||[]).map(x=>{ if(!x||!x.q) return null; const t=String(x.t||'mcq'), o={t:t,q:String(x.q).slice(0,220)};
    if(t==='write'){ if(!x.ans||String(x.ans).length>60) return null; o.ans=String(x.ans); if(x.hint) o.hint=String(x.hint).slice(0,120); return o; }
    if(t==='tf'){ o.c=(x.c===1||x.c===false||x.c==='false')?1:0; return o; }
    if(!Array.isArray(x.a)||x.a.length<2||!(x.c>=0&&x.c<x.a.length)) return null; o.a=x.a.slice(0,4).map(v=>String(v).slice(0,140)); o.c=+x.c; if(t==='listen'&&x.say) o.say=String(x.say).slice(0,120); return o; }).filter(Boolean).slice(0,80); }
function csvKeys(n){ return String(PR.getProperty(n)||'').split(',').map(function(x){ return x.trim(); }).filter(function(x){ return x.length>10; }); }
/* مزوّدون احتياطيون عند تعثر Gemini: DeepSeek ثم ChatGPT ثم Claude */
function provCall(p,k,prompt,json,smart){
  const pr=String(prompt||'').slice(0,8000), mt=smart?6000:2500;
  if(p==='ant'){ const m=PR.getProperty('ANTM')||'claude-haiku-5-5';
    const r=UrlFetchApp.fetch('https://api.anthropic.com/v1/messages',{method:'post',contentType:'application/json',muteHttpExceptions:true,headers:{'x-api-key':k,'anthropic-version':'2023-06-01'},payload:JSON.stringify({model:m,max_tokens:mt,messages:[{role:'user',content:pr+(json?' Return ONLY valid JSON.':'')}]})});
    const c=r.getResponseCode(); if(c!==200) return {ok:false,c:c,m:m,b:String(r.getContentText()).slice(0,300)};
    const j=JSON.parse(r.getContentText()); return {ok:true,model:m,text:(j.content||[]).filter(function(x){ return x.type==='text'; }).map(function(x){ return x.text; }).join('')}; }
  const dsk=p==='dsk', m=PR.getProperty(dsk?'DSKM':'OAIM')||(dsk?'deepseek-v4-flash':'gpt-5-mini');
  const body={model:m,messages:[{role:'user',content:pr}]};
  if(dsk) body.max_tokens=mt; else { body.max_completion_tokens=mt; if(m.indexOf('gpt-5')===0||m.charAt(0)==='o') body.reasoning_effort=smart?'medium':'low'; }
  if(json) body.response_format={type:'json_object'};
  const r=UrlFetchApp.fetch(dsk?'https://api.deepseek.com/chat/completions':'https://api.openai.com/v1/chat/completions',{method:'post',contentType:'application/json',muteHttpExceptions:true,headers:{Authorization:'Bearer '+k},payload:JSON.stringify(body)});
  const c=r.getResponseCode(); if(c!==200) return {ok:false,c:c,m:m,b:String(r.getContentText()).slice(0,300)};
  const j=JSON.parse(r.getContentText()); const ch=(j.choices||[])[0]; return {ok:true,model:m,text:ch&&ch.message?String(ch.message.content||''):''};
}
function provFallback(prompt,json,smart,t0){
  const P=[['dsk','DSK'],['oai','OAI'],['ant','ANT']];
  for(let a=0;a<P.length;a++){ const ks=csvKeys(P[a][1]);
    for(let i=0;i<ks.length;i++){ if(Date.now()-t0>40000) return null;
      try{ const r=provCall(P[a][0],ks[i],prompt,json,smart); if(r.ok&&r.text) return {ok:true,text:r.text,model:P[a][0]+':'+r.model,ms:Date.now()-t0};
        try{ PR.setProperty('GERR',JSON.stringify({m:P[a][0]+':'+r.m,c:r.c,t:Date.now(),b:r.b})); }catch(_){} }catch(e){} } }
  return null;
}
const TSTD='TEACHING STANDARD (always follow, whatever model you are): '+
 '(1) Language = contemporary Brazilian Portuguese. Spelling = the official Brazilian orthography (Acordo Ortografico 1990, mandatory in Brazil since 2016; reference: VOLP of the Academia Brasileira de Letras). Never use European Portuguese spelling, vocabulary or grammar unless the student asks; if Brazil and Portugal differ, say so briefly. '+
 '(2) Grammar = Brazilian norma-padrao (Bechara; Cunha & Cintra) for writing. You may teach very common spoken forms (a gente, pra, te with voce, ter for haver) but label them clearly as spoken/informal. '+
 '(3) Pronunciation = neutral Brazilian accent of Rio de Janeiro / Sao Paulo national TV. When writing pronunciation in Arabic letters, use the app scheme: L at the end of a syllable = و (Qual [كواو], Brasil [برازيو]); final -de/-te = دژي/تشي, di/ti = دژي/تشي (Bom dia [بوⁿ دژيا], cidade [سيدادژي], noite [نويتشي]); j and g before e/i = ژ (gente [ژيⁿتشي]); v = ڤ; p = پ; unstressed final -o = و, final -e = ي; initial R and RR = هـ; nh = نْي, lh = لْي; nasal vowels marked with ⁿ (bom [بوⁿ], não [ناوⁿ], quando [كواⁿدو]); unstressed initial de-/des-/dez- sounds دژي (depois [دژيپويس], desculpa [دژيسكووپا], dezoito [دژيزويتو]); s before a voiced consonant = ز (desde [ديزدژي], mesmo [ميزمو]); ç and ss = س; s between vowels = ز; x usually = ش. '+
 '(4) If the request includes an APP REFERENCE list, its transcriptions and meanings are authoritative: copy them exactly and never contradict them. '+
 '(5) Grammar terms: give the Arabic name and the Portuguese name (e.g. الماضي التام · pretérito perfeito). '+
 '(7) Nouns: whenever you mention a Portuguese noun on its own (word lists, vocabulary, explanations, corrections), always write it WITH its definite article and say its gender, e.g. a água (مؤنث), o livro (مذكر), os olhos, as férias. Watch the classic traps: o dia, o mapa, o problema, o sistema, a mão, a foto. For nouns used for both sexes (o/a estudante) show both. '+
 '(6) Explanations in simple Modern Standard Arabic, no dialect. Be accurate; never invent rules or words; if unsure, say so. Keep content respectful of Muslim values (no alcohol/pork/romance promotion, no religious mockery).\\n\\n';
function gem(prompt,json,smart,light,alt){
  prompt=TSTD+String(prompt||'')+REFX;
  const paid=!UKEY&&(OWNREQ||PR.getProperty('PAIDALL')==='1'), prim=PR.getProperty('PRIM')||'gem';
  if(paid&&prim!=='gem'){ const ks=csvKeys({dsk:'DSK',oai:'OAI',ant:'ANT'}[prim]||'X'); for(let i=0;i<ks.length;i++){ try{ const r=provCall(prim,ks[i],prompt,json,smart); if(r.ok&&r.text) return {ok:true,text:r.text,model:prim+':'+r.model}; }catch(e){} } }
  const r0=gem0(prompt,json,smart,light,alt); if(r0.ok||UKEY) return r0; if(!paid) return r0;
  try{ const f=provFallback(prompt,json,smart,Date.now()); if(f) return f; }catch(e){}
  return r0;
}
function gem0(prompt,json,smart,light,alt){
  try{
    const ks=UKEY?[UKEY]:gemKeys(); if(!ks.length) return {ok:false,err:'nokey'};
    const t0=Date.now(), st=UKEY?0:((+PR.getProperty('GKI')||0)%ks.length); let last={ok:false,err:'busy'};
    for(let i=0;i<ks.length;i++){ if(Date.now()-t0>25000) break; const ki=(st+i)%ks.length, r=gem1(ks[ki],prompt,json,smart,light,alt,t0);
      if(r.ok){ if(!UKEY&&ki!==st) try{ PR.setProperty('GKI',String(ki)); }catch(_){} if(!UKEY) r.kn=ki+1; return r; }
      last=r; if(UKEY) return r; }
    if(!UKEY&&last.err==='nokey'&&ks.length) last.err='busy';
    return last;
  }catch(e){ return {ok:false,err:'busy',msg:String(e)}; }
}
function gem1(k,prompt,json,smart,light,alt,t0){
  try{
    let ord=gemOrder(light); if(alt&&ord.length>1) ord=ord.slice(1).concat(ord.slice(0,1)); let q429=0;
    for(const m of ord){
      if(Date.now()-t0>25000) break;
      for(const th of (smart?[{thinkingLevel:'medium'},{thinkingBudget:2048},null]:light?[{thinkingLevel:'minimal'},null]:[{thinkingLevel:'low'},{thinkingBudget:512},null])){
        const t=Date.now(), r=gemCall(m,k,prompt,json,th,smart), c=r.getResponseCode();
        if(c===200){ if(!smart) gemSpeed(m,Date.now()-t); const j=JSON.parse(r.getContentText()); const ct=((j.candidates||[])[0]||{}).content; return {ok:true,text:ct&&ct.parts?ct.parts.filter(p=>!p.thought).map(p=>p.text||'').join(''):'',model:m,ms:Date.now()-t0}; }
        if(c!==200) try{ PR.setProperty('GERR',JSON.stringify({m:m,c:c,t:Date.now(),b:String(r.getContentText()).slice(0,300)})); }catch(_){}
        if(c===400 && th) continue;
        if(c===403||c===401) return {ok:false,err:UKEY?'badkey':'nokey',code:c};
        if(c===429){ q429++; if(q429>=2) return {ok:false,err:'busy',code:429}; }
        if(!smart&&c!==429) gemSpeed(m,30000); break;
      }
    }
    return {ok:false,err:'busy'};
  }catch(e){ return {ok:false,err:'busy',msg:String(e)}; }
}
function wk(){ return Math.floor((Date.now()/864e5+3)/7); }
function lgKey(w,t,g){ return 'L_'+w+'_'+t+'_'+g; }
function getJ(k,d){ try{ const v=PR.getProperty(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function setJ(k,v){ PR.setProperty(k,JSON.stringify(v)); }
function lgUpd(u,d){ const k=lgKey(u.w,u.t,u.g), G=getJ(k,[]), e=G.find(x=>x.u===d.uid); if(e){ e.x=Math.max(e.x,Math.min((Math.floor(Date.now()/864e5+3)%7+1)*4000,+d.xp||0)); if(d.ts!=null && +d.ts>=0) e.s=Math.max(e.s||0,Math.min(20,+d.ts)); e.n=String(u.n||e.n).slice(0,16); e.a=String(u.a||e.a).slice(0,4); setJ(k,G); } }
function lgView(u,uid){ const G=getJ(lgKey(u.w,u.t,u.g),[]).slice().sort((a,b)=>b.x-a.x); return {ok:true,tier:u.t,week:u.w,ends:((u.w+1)*7-3)*864e5,prev:u.pv||null,list:G.map(e=>({n:e.n,a:e.a,x:e.x,s:e.s,me:e.u===uid}))}; }
function getBig(n){ let o='', i=0, v; while((v=PR.getProperty(n+'_'+i))!==null){ o+=v; i++; } return o; }
function setBig(n,str){ let i=0; for(;i*8000<str.length;i++) PR.setProperty(n+'_'+i,str.slice(i*8000,(i+1)*8000)); while(PR.getProperty(n+'_'+i)!==null){ PR.deleteProperty(n+'_'+i); i++; } }
function gwList(){ try{ return JSON.parse(getBig('GW')||'[]'); }catch(e){ return []; } }
function nw(d){
  const p=String(d.p||'').trim().replace(/^[^A-Za-zÀ-ÿ]+|[^A-Za-zÀ-ÿ]+$/g,''); if(!p||p.length>40||!/^[A-Za-zÀ-ÿ' \\-]+$/.test(p)) return {ok:false,err:'word'};
  const l=Math.max(0,Math.min(200,parseInt(d.l,10)||0));
  const lock=LockService.getScriptLock(); lock.waitLock(28000);
  try{
    const L=gwList(), e=L.find(x=>x[0].toLowerCase()===p.toLowerCase()); if(e){ e[4]=(e[4]||1)+1; setBig('GW',JSON.stringify(L)); return {ok:true,w:e}; }
    const r=gem('Check this Brazilian Portuguese word or form: "'+p+'" (seen in the sentence: "'+String(d.ctx||'').slice(0,120)+'"). Return JSON {"ok":true or false,"p":"the word with correct spelling and accents (keep the same form)","m":"its short meaning in simple Modern Standard Arabic","r":"its pronunciation written in Arabic letters, Brazilian accent"}. ok is false if it is not a real Portuguese word or is offensive.',true,false,true);
    if(!r.ok) return r; let j={}; try{ j=JSON.parse(String(r.text).replace(/^[^\\{]*/,'').replace(/[^\\}]*$/,'')); }catch(x){ return {ok:false,err:'ai_err'}; }
    if(!j.ok||!j.p||!j.m) return {ok:false,err:'notword'};
    const w=[String(j.p).slice(0,40),String(j.r||'').slice(0,40),String(j.m).slice(0,60),l,1];
    if(!L.find(x=>x[0].toLowerCase()===w[0].toLowerCase())){ L.push(w); setBig('GW',JSON.stringify(L.slice(-1500))); }
    return {ok:true,w:w};
  } finally { lock.releaseLock(); }
}
function hx(s){ return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(s),Utilities.Charset.UTF_8).map(b=>((b+256)%256).toString(16).padStart(2,'0')).join(''); }
/* ☁️ حفظ التقدم الكامل على الحساب (ملف لكل حساب في Drive) */
function csyncAuth(d){ const e=String(d.e||'').trim().toLowerCase().slice(0,80); if(!e||!d.pk) return null; const u=bigJ('USR').find(function(x){ return x.e===e; }); return (u&&u.h===hx(u.salt+d.pk))?e:null; }
function csyncFile(e,create){ const it=DriveApp.getFoldersByName('PortuBora_Sync'), fo=it.hasNext()?it.next():DriveApp.createFolder('PortuBora_Sync'), name=hx('sync|'+e).slice(0,40)+'.json', f=fo.getFilesByName(name); if(f.hasNext()) return f.next(); return create?fo.createFile(name,'{}','application/json'):null; }
function csync(d){ const e=csyncAuth(d); if(!e) return {ok:false,err:'auth'};
  const lock=LockService.getScriptLock(); lock.waitLock(20000);
  try{ const f=csyncFile(e,d.op==='csave'); let cur={}; if(f){ try{ cur=JSON.parse(f.getBlob().getDataAsString()||'{}'); }catch(x){ cur={}; } }
    if(d.op==='cget'){ if(!cur.ts) return {ok:true,ts:0}; return d.meta?{ok:true,ts:cur.ts,dev:cur.dev||'',sz:(cur.data||'').length}:{ok:true,ts:cur.ts,dev:cur.dev||'',data:cur.data||''}; }
    const data=String(d.data||''); if(data.length>8e6) return {ok:false,err:'big'};
    if(cur.ts&&cur.ts>(+d.base||0)&&cur.dev&&cur.dev!==String(d.dev||'')&&!d.force) return {ok:false,err:'newer',ts:cur.ts,dev:cur.dev};
    const ts=Date.now(); f.setContent(JSON.stringify({ts:ts,dev:String(d.dev||'').slice(0,12),data:data})); return {ok:true,ts:ts}; }
  finally{ lock.releaseLock(); } }

/* 📧 رسائل البريد: تأكيد الحساب، نقل الحساب لإيميل آخر، إعادة تعيين كلمة السر */
function mailUrl(){ return ScriptApp.getService().getUrl(); }
function mailSend(to,subj,title,body,btn,link){ MailApp.sendEmail({to:to,subject:subj,name:'PortuBora',replyTo:'portubora@gmail.com',htmlBody:'<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:480px;margin:auto;text-align:right;line-height:1.8"><h2 style="color:#0b7a45">🦜 PortuBora</h2><h3>'+title+'</h3><p>'+body+'</p><p style="text-align:center;margin:26px 0"><a href="'+link+'" style="background:#0b7a45;color:#fff;padding:14px 28px;border-radius:12px;text-decoration:none;font-weight:bold;font-size:17px">'+btn+'</a></p><p style="color:#888;font-size:12px">إذا لم تطلب هذا فتجاهل هذه الرسالة.</p></div>'}); }
function vfSend(u){ const now=Date.now(); if(u.vs&&now-u.vs<60000) return false; const tok=Utilities.getUuid().split('-').join(''); PR.setProperty('VF_'+tok,JSON.stringify({e:u.e,exp:now+3*864e5})); u.vs=now;
  try{ mailSend(u.e,'أكّد بريدك في PortuBora','أهلًا '+(u.n||'')+' 👋','اضغط الزر لتأكيد بريدك وتفعيل حسابك، ثم ارجع إلى التطبيق؛ سيُفتح حسابك وحده.','✅ أكّد بريدي',mailUrl()+'?vf='+tok); return true; }catch(x){ PR.setProperty('MERR',String(x)); PR.setProperty('MERRT',String(Date.now())); return false; } }
function lkPage(ok,title,msg){ return HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:440px;margin:40px auto;text-align:center;padding:20px;line-height:1.8"><div style="font-size:64px">'+(ok?'✅':'⚠️')+'</div><h2 style="color:'+(ok?'#0b7a45':'#c62828')+'">'+title+'</h2><p style="font-size:18px">'+msg+'</p><p style="color:#0b7a45;font-weight:bold">🦜 PortuBora</p></div>').setTitle('PortuBora').addMetaTag('viewport','width=device-width, initial-scale=1'); }
function accLink(p){
  const lock=LockService.getScriptLock(); lock.waitLock(15000);
  try{ const now=Date.now(), L=bigJ('USR');
    if(p.vf){ const k='VF_'+String(p.vf).slice(0,40), v=PR.getProperty(k); if(!v) return lkPage(false,'الرابط غير صالح','ربما استُخدم من قبل. افتح التطبيق: إن كان حسابك مفعّلًا فلا تحتاج شيئًا.'); const o=JSON.parse(v);
      if(o.exp<now){ PR.deleteProperty(k); return lkPage(false,'انتهت صلاحية الرابط','افتح التطبيق واضغط «أعد إرسال الرابط».'); }
      const u=L.find(function(x){ return x.e===o.e; }); if(!u) return lkPage(false,'الحساب غير موجود','سجّل من جديد في التطبيق.'); u.v=1; setBig('USR',JSON.stringify(L)); PR.deleteProperty(k);
      return lkPage(true,'تم تأكيد بريدك','ارجع الآن إلى تطبيق PortuBora؛ سيُفتح حسابك خلال ثوانٍ.'); }
    if(p.mv){ const k='MV_'+String(p.mv).slice(0,40), v=PR.getProperty(k); if(!v) return lkPage(false,'الرابط غير صالح','ربما استُخدم من قبل.'); const o=JSON.parse(v); PR.deleteProperty(k);
      if(o.exp<now) return lkPage(false,'انتهت صلاحية الرابط','اطلب نقل الحساب من التطبيق مرة أخرى.');
      if(L.find(function(x){ return x.e===o.ne; })) return lkPage(false,'هذا الإيميل مسجّل بحساب آخر','اختر إيميلًا آخر.');
      const u=L.find(function(x){ return x.e===o.e; }); if(!u) return lkPage(false,'الحساب غير موجود','');
      u.e=o.ne; u.salt=String(Math.random()).slice(2); u.h=hx(u.salt+o.npk); u.v=1; u.mc=0; setBig('USR',JSON.stringify(L));
      try{ const f=csyncFile(o.e,false); if(f) f.setName(hx('sync|'+o.ne).slice(0,40)+'.json'); }catch(x){}
      try{ const F=JSON.parse(getBig('FAM')||'{}'); let ch=0; for(const id in F){ const f=F[id]; if(f.o===o.e){ f.o=o.ne; ch=1; } const i=f.m.indexOf(o.e); if(i>=0){ f.m[i]=o.ne; ch=1; } const j=f.inv.indexOf(o.e); if(j>=0){ f.inv[j]=o.ne; ch=1; } if(f.base&&(o.e in f.base)){ f.base[o.ne]=f.base[o.e]; delete f.base[o.e]; } } if(ch) setBig('FAM',JSON.stringify(F)); }catch(x){}
      return lkPage(true,'تم نقل حسابك','حسابك وتقدّمك صارا على '+o.ne+'. ارجع إلى التطبيق؛ سيكمل وحده.'); }
    if(p.rs){ const k='RS_'+String(p.rs).slice(0,40), v=PR.getProperty(k); if(!v) return lkPage(false,'الرابط غير صالح','ربما استُخدم من قبل. اطلب رابطًا جديدًا من التطبيق.'); const o=JSON.parse(v);
      if(o.exp<now){ PR.deleteProperty(k); return lkPage(false,'انتهت صلاحية الرابط','اطلب رابطًا جديدًا من التطبيق: «نسيت كلمة السر».'); }
      return HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:420px;margin:30px auto;padding:20px;line-height:1.8;text-align:right"><h2 style="color:#0b7a45">🦜 PortuBora</h2><h3>🔑 اختر كلمة سر جديدة</h3><div dir="ltr" style="color:#555">'+o.e+'</div><input id="a" type="password" placeholder="كلمة السر الجديدة (6 أحرف على الأقل)" style="width:100%;padding:12px;margin:8px 0;font-size:17px;box-sizing:border-box" dir="ltr"><input id="b" type="password" placeholder="أعد كتابتها" style="width:100%;padding:12px;margin:8px 0;font-size:17px;box-sizing:border-box" dir="ltr"><button id="g" style="width:100%;padding:14px;background:#0b7a45;color:#fff;border:0;border-radius:12px;font-size:18px;font-weight:bold">💾 احفظ</button><p id="m" style="font-size:17px"></p></div><script>var M=document.getElementById("m");document.getElementById("g").onclick=function(){var a=document.getElementById("a").value,b=document.getElementById("b").value;if(a.length<6){M.textContent="كلمة السر 6 أحرف على الأقل";return;}if(a!==b){M.textContent="الكلمتان غير متطابقتين";return;}this.disabled=true;M.textContent="⏳";google.script.run.withSuccessHandler(function(r){M.innerHTML=r==="ok"?"✅ تم. ارجع إلى التطبيق وادخل بكلمة السر الجديدة؛ تقدّمك محفوظ كما هو.":"⚠️ "+r;}).rsDo("'+String(p.rs).slice(0,40)+'",a);};</script>').setTitle('PortuBora').addMetaTag('viewport','width=device-width, initial-scale=1'); }
  } finally { lock.releaseLock(); } }
function rsDo(tok,pw){ pw=String(pw||''); if(pw.length<6) return 'كلمة السر قصيرة';
  const lock=LockService.getScriptLock(); lock.waitLock(15000);
  try{ const k='RS_'+String(tok).slice(0,40), v=PR.getProperty(k); if(!v) return 'الرابط غير صالح'; const o=JSON.parse(v); if(o.exp<Date.now()){ PR.deleteProperty(k); return 'انتهت صلاحية الرابط'; }
    const L=bigJ('USR'), u=L.find(function(x){ return x.e===o.e; }); if(!u) return 'الحساب غير موجود';
    u.salt=String(Math.random()).slice(2); u.h=hx(u.salt+hx(o.e+'|'+pw)); u.mc=0; u.v=1; setBig('USR',JSON.stringify(L)); PR.deleteProperty(k);
    const P=bigJ('PWR').filter(function(x){ return x.e!==o.e; }); setBig('PWR',JSON.stringify(P)); return 'ok';
  } finally { lock.releaseLock(); } }
function authMail(){ MailApp.getRemainingDailyQuota(); ScriptApp.getService().getUrl(); }

function acc(d){
  const e=String(d.e||'').trim().toLowerCase().slice(0,80); if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(e)||!d.pk) return {ok:false,err:'bad'};
  const lock=LockService.getScriptLock(); lock.waitLock(15000);
  try{ const L=bigJ('USR'), now=Date.now(); let u=L.find(x=>x.e===e); const pub=x=>({ok:true,st:x.st,until:x.until,n:x.n,wa:x.wa,mc:x.mc?1:0,v:x.v===0?0:1});
    if(d.op==='ureg'||(d.op==='acct'&&!u&&d.reg)){ if(u) return {ok:false,err:'exists'}; const salt=String(Math.random()).slice(2); const r=d.reg||d;
      u={e:e,n:String(r.n||'').slice(0,40),wa:String(r.wa||'').slice(0,20),salt:salt,h:hx(salt+d.pk),st:'trial',until:now+14*864e5,reg:now,last:now,dev:String(d.dev||'').slice(0,12),ver:String(d.ver||'').slice(0,20),prog:d.prog||{},v:0};
      { const lc=+d.lic||0; if(lc>now) u.lic=Math.min(lc,now+5*365*864e5); }
      const sent=vfSend(u); L.push(u); setBig('USR',JSON.stringify(L.slice(-800))); const R=pub(u); R.sent=sent; return R; }
    if(!u||u.h!==hx(u.salt+d.pk)) return {ok:false,err:'auth'};
    if(d.op==='uvsend'){ const sent=u.v===0?vfSend(u):false; setBig('USR',JSON.stringify(L)); return {ok:true,sent:sent,v:u.v===0?0:1}; }
    if(d.op==='umove'){ const ne=String(d.ne||'').trim().toLowerCase().slice(0,80); if(ne.indexOf('@')<1||ne.indexOf('.')<0||!d.npk) return {ok:false,err:'bad'}; if(L.find(function(x){ return x.e===ne; })) return {ok:false,err:'exists'};
      const tok=Utilities.getUuid().split('-').join(''); PR.setProperty('MV_'+tok,JSON.stringify({e:e,ne:ne,npk:String(d.npk),exp:now+864e5}));
      try{ mailSend(ne,'تأكيد نقل حسابك في PortuBora','نقل حسابك إلى هذا البريد','طُلب نقل حساب PortuBora ('+e+') مع كل تقدّمه إلى هذا البريد. اضغط الزر للتأكيد.','✅ أكّد النقل',mailUrl()+'?mv='+tok); }catch(x){ PR.setProperty('MERR',String(x)); return {ok:false,err:'mail'}; }
      return {ok:true}; }
    if(d.op==='upw'){ if(!d.npk) return {ok:false}; u.salt=String(Math.random()).slice(2); u.h=hx(u.salt+d.npk); u.mc=0; }
    if(d.op==='wtok'){ const tok=Utilities.getUuid().split('-').join(''), code=String(100000+Math.floor(Math.random()*900000)), v=JSON.stringify({e:e,pk:d.pk,n:u.n,wa:u.wa,exp:now+10*60000}); PR.setProperty('WT_'+tok,v); PR.setProperty('WT_'+code,v); return {ok:true,tok:tok,code:code}; }
    u.last=now; if(d.dev) u.dev=String(d.dev).slice(0,12); if(d.ver) u.ver=String(d.ver).slice(0,20); if(d.prog&&typeof d.prog==='object') u.prog={d:+d.prog.d||0,s:+d.prog.s||0,x:+d.prog.x||0,b:+d.prog.b||0};
    setBig('USR',JSON.stringify(L)); return pub(u);
  } finally { lock.releaseLock(); } }
function famUser(d){ const e=String(d.e||'').trim().toLowerCase(); const L=bigJ('USR'); const u=L.find(function(x){ return x.e===e; }); if(!u||!d.pk||u.h!==hx(u.salt+d.pk)) return null; return {u:u,L:L}; }
function famWeek(){ return Math.floor((Date.now()+3*864e5)/(7*864e5)); }
function famOf(F,e){ for(const k in F){ if(F[k].m.indexOf(e)>=0) return k; } return null; }
function famView(F,fid,L,e){ const f=F[fid]; if(!f) return null; const wk=famWeek(); if(f.wk!==wk){ f.wk=wk; f.base={}; f.m.forEach(function(x){ const u=L.find(function(y){ return y.e===x; }); f.base[x]=u&&u.prog?(+u.prog.x||0):0; }); f.ch=1; }
  return {id:fid,n:f.n,o:f.o,me:e,members:f.m.map(function(x){ const u=L.find(function(y){ return y.e===x; })||{}; const p=u.prog||{}; return {e:x,n:u.n||x.split('@')[0],d:+p.d||0,s:+p.s||0,x:+p.x||0,w:Math.max(0,(+p.x||0)-((f.base||{})[x]||0)),last:u.last||0}; }),inv:f.o===e?f.inv:[]}; }
function fam(d){ const lock=LockService.getScriptLock(); lock.waitLock(15000);
  try{ let F={}; try{ F=JSON.parse(getBig('FAM')||'{}'); }catch(_){}
    if(d.op==='finfo'){ const f=F[String(d.fid||'')]; return f?{ok:true,n:f.n,c:f.m.length}:{ok:false,err:'nofam'}; }
    const A=famUser(d); if(!A) return {ok:false,err:'auth'}; const e=A.u.e, L=A.L; let mine=famOf(F,e), res={ok:true};
    const save=function(){ setBig('FAM',JSON.stringify(F)); };
    if(d.op==='fnew'){ if(mine) return {ok:false,err:'busy'}; const id=Utilities.getUuid().split('-').join('').slice(0,10); F[id]={o:e,n:'عائلة '+(A.u.n||e.split('@')[0]),m:[e],inv:[],wk:0}; mine=id; save(); }
    if(d.op==='fjoin'){ const f=F[String(d.fid||'')]; if(!f) return {ok:false,err:'nofam'}; if(mine&&mine!==d.fid) return {ok:false,err:'busy'}; if(f.m.indexOf(e)<0){ if(f.m.length>=12) return {ok:false,err:'full'}; f.m.push(e); if(f.base) f.base[e]=A.u.prog?(+A.u.prog.x||0):0; } f.inv=f.inv.filter(function(x){ return x!==e; }); mine=d.fid; save(); }
    if(d.op==='fdecl'){ const f=F[String(d.fid||'')]; if(f){ f.inv=f.inv.filter(function(x){ return x!==e; }); save(); } }
    if(d.op==='finv'){ const f=F[mine]; if(!f||f.o!==e) return {ok:false,err:'owner'}; const t=String(d.t||'').trim().toLowerCase(); if(t.indexOf('@')<1) return {ok:false,err:'bad'}; if(famOf(F,t)) return {ok:false,err:'busy'}; if(f.inv.indexOf(t)<0) f.inv.push(t); f.inv=f.inv.slice(-12); save(); }
    if(d.op==='fkick'){ const f=F[mine]; if(!f||f.o!==e) return {ok:false,err:'owner'}; const t=String(d.t||'').toLowerCase(); if(t!==e){ f.m=f.m.filter(function(x){ return x!==t; }); f.inv=f.inv.filter(function(x){ return x!==t; }); save(); } }
    if(d.op==='fleave'&&mine){ const f=F[mine]; f.m=f.m.filter(function(x){ return x!==e; }); if(!f.m.length) delete F[mine]; else if(f.o===e) f.o=f.m[0]; mine=null; save(); }
    const v=mine?famView(F,mine,L,e):null; if(F[mine]&&F[mine].ch){ delete F[mine].ch; save(); }
    res.fam=v; res.invites=Object.keys(F).filter(function(k){ return F[k].inv.indexOf(e)>=0; }).map(function(k){ return {fid:k,n:F[k].n}; }); return res;
  } finally { lock.releaseLock(); } }
function quota(uid,cost){
  if(OWNREQ) return {ok:true,left:999,lim:999}; /* المدير: بلا حد يومي — يعمل بمفاتيحه المدفوعة */
  uid=String(uid||'anon').slice(0,40); const day=Utilities.formatDate(new Date(),'America/Sao_Paulo','yyyyMMdd');
  const lock=LockService.getScriptLock(); lock.waitLock(15000);
  try{ let Q=bigJ('AQ'); if(!Q||Array.isArray(Q)||Q.day!==day) Q={day:day,g:0,u:{}};
    const lu=+(PR.getProperty('AIL')||30), lg=+(PR.getProperty('AIG')||1500), used=Q.u[uid]||0, lim=uid==='anon'?Math.min(lu,10):lu;
    if(Q.g+cost>lg) return {ok:false,err:'quota_all'}; if(used+cost>lim) return {ok:false,err:'quota',lim:lim};
    Q.u[uid]=used+cost; Q.g+=cost; setBig('AQ',JSON.stringify(Q)); return {ok:true,left:lim-used-cost,lim:lim};
  } finally { lock.releaseLock(); } }
function wqOk(q){ const S=v=>typeof v==='string'&&v.trim().length>0&&v.length<160, D=(a,n)=>Array.isArray(a)&&a.length>=n&&a.every(S);
  if(!q||!q.t) return false;
  if(q.t==='m') return S(q.pt)&&S(q.ar)&&D(q.d,2); if(q.t==='r') return S(q.pt)&&S(q.ar)&&D(q.d,2);
  if(q.t==='c') return S(q.pt)&&S(q.ans)&&S(q.ar)&&D(q.d,2)&&q.pt.toLowerCase().indexOf(q.ans.toLowerCase())>=0;
  if(q.t==='f') return S(q.pt)&&S(q.ar)&&typeof q.ok==='boolean'; return false; }
function wq(d){
  const w=wk(), b=Math.max(0,Math.min(60,parseInt(d.b,10)||0)), k='WQ_'+w+'_'+b, v=PR.getProperty(k); if(v) return {ok:true,week:w,qs:JSON.parse(v)};
  const lock=LockService.getScriptLock(); lock.waitLock(28000);
  try{
    const v2=PR.getProperty(k); if(v2) return {ok:true,week:w,qs:JSON.parse(v2)};
    const words=(Array.isArray(d.words)?d.words:[]).slice(0,450).map(x=>String(x[0]).slice(0,40)+' = '+String(x[1]).slice(0,30)).join('\\n');
    const prompt='You write a weekly practice quiz for Arabic speakers learning Brazilian Portuguese. The learner knows ONLY the words below. Build every Portuguese sentence (and every wrong option) ONLY from these words; you may conjugate the listed verbs and change gender or number of the listed words, but never use any other noun, verb or adjective, even a common one (plus very basic words: o, a, os, as, um, uma, eu, você, ele, ela, nós, é, está, não, sim, de, em, com, e, muito):\\n'+words+'\\n\\nReturn a JSON array of exactly 16 objects:\\n- 6 objects {"t":"m","pt":"short natural sentence, 3 to 7 words","ar":"its correct Arabic meaning","d":["wrong Arabic meaning","wrong Arabic meaning","wrong Arabic meaning"]}\\n- 4 objects {"t":"c","pt":"full sentence","ans":"one word of that sentence that will be hidden","ar":"Arabic meaning of the full sentence","d":["wrong word","wrong word"]} (the wrong words must clearly not fit)\\n- 3 objects {"t":"f","pt":"sentence","ar":"an Arabic meaning","ok":true or false} (when ok is false the Arabic meaning must be believable but wrong)\\n- 3 objects {"t":"r","ar":"Arabic sentence","pt":"its correct Portuguese","d":["wrong Portuguese","wrong Portuguese","wrong Portuguese"]} (each wrong option differs in one important word)\\nRules: everyday Brazilian Portuguese as people really speak, always with correct accents (você, está, não, é, até). Arabic must be simple Modern Standard Arabic, not dialect. No repeated sentences. Add to every object a field "g" whose value is an object giving the short Arabic meaning of every Portuguese word you used in that object that is NOT written exactly like in the list (conjugated forms included), for example "g":{"bebo":"أشرب"}; use {} if none. Output only the JSON array.';
    const r=gem(prompt,true,false); if(!r.ok) return r;
    let qs=[]; try{ qs=JSON.parse(String(r.text).replace(/^[^\\[]*/,'').replace(/[^\\]]*$/,'')); }catch(e){ return {ok:false,err:'ai_err'}; }
    qs=(Array.isArray(qs)?qs:[]).filter(wqOk).slice(0,20); if(qs.length<8) return {ok:false,err:'ai_err'};
    let j=JSON.stringify(qs); while(j.length>8500 && qs.length>8){ qs.pop(); j=JSON.stringify(qs); }
    PR.setProperty(k,j); PR.getKeys().forEach(kk=>{ const m=/^WQ_(\\d+)_/.exec(kk); if(m && +m[1]<w) PR.deleteProperty(kk); });
    return {ok:true,week:w,qs:qs};
  } finally { lock.releaseLock(); }
}
function lg(d){
  if(!d.uid||String(d.uid).length<6) return {ok:false,err:'uid'};
  const lock=LockService.getScriptLock(); lock.waitLock(15000);
  try{
    const w=wk(); let u=getJ('U_'+d.uid,null)||{t:0}; u.n=String(d.name||u.n||'متعلم').slice(0,16); u.a=String(d.av||u.a||'🙂').slice(0,4);
    if(u.w!==w){
      u.pv=null;
      if(u.w!=null && u.g!=null){ const s=getJ(lgKey(u.w,u.t,u.g),[]).slice().sort((a,b)=>b.x-a.x), r=s.findIndex(e=>e.u===d.uid);
        if(u.w===w-1 && r>=0){ const o=u.t; if(r<10 && s[r].x>0) u.t=Math.min(3,u.t+1); else if(s.length>=15 && r>=s.length-5) u.t=Math.max(0,u.t-1); u.pv={rank:r+1,of:s.length,from:o,to:u.t}; }
        else if(u.w<w-1) u.t=Math.max(0,u.t-1); }
      let g=0; while(getJ(lgKey(w,u.t,g),[]).length>=30) g++;
      const k=lgKey(w,u.t,g), G=getJ(k,[]); G.push({u:d.uid,n:u.n,a:u.a,x:0}); setJ(k,G); u.w=w; u.g=g;
      if(Math.random()<0.1) PR.getKeys().forEach(kk=>{ const m=/^L_(d+)_/.exec(kk); if(m && +m[1]<w-2) PR.deleteProperty(kk); else if(/^U_/.test(kk)){ const o=getJ(kk,{}); if(o.w<w-6) PR.deleteProperty(kk); } });
    }
    setJ('U_'+d.uid,u); lgUpd(u,d); return lgView(u,d.uid);
  } finally { lock.releaseLock(); }
}
/* Community dialogue vocabulary: only administrator-approved dialogues are public.
   The original client already sends w[], so retain it at submission and edits.
   Old pending dialogues without vocabulary receive a single Gemini extraction
   BEFORE approval; on API error approval is rejected (never half-published). */
function dlgWordsSafe(data){
  const a=Array.isArray(data)?data:[],seen={};const out=[];
  for(const v of a.slice(0,30)){
    if(!Array.isArray(v)||v.length<2)continue;
    const pt=String(v[0]||'').trim().slice(0,40), ar=String(v[1]||'').trim().slice(0,60), pr=String(v[2]||'').trim().slice(0,40);
    if(!/[A-Za-zÀ-ÿ]/.test(pt)||!/[؀-ۿ]/.test(ar))continue;
    const id=pt.toLowerCase();if(seen[id])continue;seen[id]=true;out.push([pt,ar,pr]);
    if(out.length>=8)break;
  }
  return out;
}
function dlgExtract(d){
  const prior=dlgWordsSafe(d.w);if(prior.length)return {ok:true,w:prior};
  const lines=(d.l||[]).slice(0,14).map(x=>String(x[1]||'').slice(0,180)+' = '+String(x[2]||'').slice(0,180)).join('\\n');
  const prompt='Extract up to 8 useful distinct words or short expressions from this approved Brazilian Portuguese learner dialogue. Each output word must be found in the Portuguese lines (use infinitive for verbs when appropriate). Each entry is ["Portuguese","short meaning in Modern Standard Arabic","Brazilian pronunciation written in Arabic letters"]. No names, phone numbers, addresses or other personal data. Return JSON only: {"w":[["palavra","معنى","نطق"]]}. Dialogue:\\n'+lines;
  const ai=gem(prompt,true,false);
  if(!ai.ok)return {ok:false,err:ai.err||'ai_err'};
  let j={};try{j=JSON.parse(ai.text);}catch(x){const m=String(ai.text).match(/\\{[\\s\\S]*\\}/);if(m)try{j=JSON.parse(m[0]);}catch(e){}}
  const w=dlgWordsSafe(j.w);
  return w.length?{ok:true,w:w}:{ok:false,err:'words_missing'};
}
/* dev7: preview translations on the administrator server without publishing. */
function dlgLineValidate(raw){
  if(!Array.isArray(raw)||raw.length<2||raw.length>14) return null;
  const rows=raw.map(x=>Array.isArray(x)?[String(x[0]||'').trim().slice(0,20),String(x[1]||'').trim().slice(0,200),String(x[2]||'').trim().slice(0,200)]:[]);
  return rows.some(x=>x.length!==3||x.some(t=>!t))?null:rows;
}
function dlgPreviewSign(id,rev,rows){
  // Binding the preview to the exact revision and rows blocks stale/unscreened publication.
  const msg=JSON.stringify([String(id),+rev||0,rows]);
  return Utilities.computeHmacSha256Signature(msg,KEY).map(b=>('0'+(b&255).toString(16)).slice(-2)).join('');
}
function dlgTranslatePreview(d){
  const z=bigJ('DLGA').find(x=>x.id===d.id);
  if(!z)return {ok:false,err:'notfound'};
  if(+d.baseRev!==+(z.rev||0))return {ok:false,err:'stale'};
  const rows=dlgLineValidate(d.l);if(!rows||rows.length!==z.l.length)return {ok:false,err:'lines'};
  const patches=[];
  for(let i=0;i<rows.length;i++){
    if(rows[i][0]!==z.l[i][0])return {ok:false,err:'speaker'};
    const pt=rows[i][1]!==z.l[i][1],ar=rows[i][2]!==z.l[i][2];
    if(pt&&ar)return {ok:false,err:'both_changed'};
    if(pt||ar)patches.push({i,side:ar?'ar':'pt',text:ar?rows[i][2]:rows[i][1],speaker:rows[i][0]});
  }
  if(patches.length){
    const prompt='You are a professional Brazilian Portuguese <> Modern Standard Arabic translator for a beginner language course. Translate ONLY the modified lines provided. ar means the supplied Arabic is authoritative and you must return natural Brazilian Portuguese; pt means the supplied Brazilian Portuguese is authoritative and you must return accurate Modern Standard Arabic. Preserve meaning, tone, politeness and speaker. Do NOT change the input, add explanations, or generate other lines. Output STRICT JSON object {"translations":[{"i":0,"translation":"..."}]} with exactly one result per patch. DATA: '+JSON.stringify(patches);
    const ai=gem(prompt,true,false);if(!ai.ok)return {ok:false,err:ai.err||'ai_err'};
    let obj;try{obj=JSON.parse(ai.text)}catch(e){return {ok:false,err:'translation_invalid'}}
    const all=obj&&obj.translations;if(!Array.isArray(all)||all.length!==patches.length)return {ok:false,err:'translation_invalid'};
    for(const patch of patches){
      const matches=all.filter(v=>v&&v.i===patch.i);
      if(matches.length!==1)return {ok:false,err:'translation_invalid'};
      const s=String(matches[0].translation||'').trim();
      if(!s||s.length>200||!(patch.side==='ar'?/[A-Za-zÀ-ÿ]/:/[\\u0600-\\u06FF]/).test(s))return {ok:false,err:'translation_invalid'};
      rows[patch.i][patch.side==='ar'?1:2]=s;
    }
  }
  return {ok:true,l:rows,baseRev:+(z.rev||0),previewToken:dlgPreviewSign(z.id,z.rev,rows),translated:patches.length};
}
function dlgBackfillOne(){
  const list=bigJ('DLGA');const entry=list.find(d=>dlgWordsSafe(d.w).length===0);
  if(!entry)return {ok:true,remaining:0,filled:0};
  const x=dlgExtract(entry);if(!x.ok)return {ok:false,err:x.err};
  entry.w=x.w;setBig('DLGA',JSON.stringify(list));
  return {ok:true,filled:1,remaining:list.filter(d=>!dlgWordsSafe(d.w).length).length};
}
function doPost(e){
  let d={}; try{ d=JSON.parse(e.postData.contents); }catch(x){}
  UKEY=(/^(AQ[.]|AIza)[A-Za-z0-9_.-]{20,}$/.test(String(d.uk||'')))?String(d.uk):''; OWNREQ=(d.key===KEY); REFX=String(d.ref||'').slice(0,4000);
  if(d.op==='ai'){ const q=quota(d.uid,d.smart?2:1); if(!q.ok) return out(q); const r=gem(String(d.prompt||'').slice(0,12000),d.json,d.smart,false,!!d.alt); r.left=q.left; r.lim=q.lim; if(!r.ok && d.key===KEY){ r.diag=PR.getProperty('GERR')||''; try{ r.models=gemOrder(); }catch(_){} r.haskey=!!gemKeys().length; r.kp=String(gemKeys()[0]||'').slice(0,4)+' ×'+gemKeys().length; } return out(r); }
  if(d.op==='lg') return out(lg(d));
  if(d.op==='wq') return out(wq(d));
  if(d.op==='nw'){ const q=UKEY?{ok:true}:quota(d.uid,1); if(!q.ok) return out(q); return out(nw(d)); }
  if(d.op==='csave'||d.op==='cget') return out(csync(d));
  if(d.op==='ureg'||d.op==='ulogin'||d.op==='acct'||d.op==='upw'||d.op==='wtok'||d.op==='uvsend'||d.op==='umove') return out(acc(d));
  if(['finfo','fget','fnew','fjoin','fdecl','finv','fkick','fleave'].indexOf(d.op)>=0) return out(fam(d));
  if(d.op==='wtokuse'){ const k='WT_'+String(d.tok||'').trim().slice(0,40), v=PR.getProperty(k); if(!v||String(d.tok||'').trim().length<6) return out({ok:false,err:'tok'}); PR.deleteProperty(k); const o=JSON.parse(v); if(o.exp<Date.now()) return out({ok:false,err:'tok'}); return out({ok:true,e:o.e,pk:o.pk,n:o.n,wa:o.wa}); }
  if(d.op==='ufgt'){ const e=String(d.e||'').trim().toLowerCase().slice(0,80); if(e.indexOf('@')<1) return out({ok:false}); const L=bigJ('PWR').filter(function(x){ return x.e!==e; }); L.push({e:e,wa:String(d.wa||'').slice(0,20),ts:Date.now()}); setBig('PWR',JSON.stringify(L.slice(-50)));
    let mail=false; const U=bigJ('USR').find(function(x){ return x.e===e; }); if(U){ const tk=Utilities.getUuid().split('-').join(''); PR.setProperty('RS_'+tk,JSON.stringify({e:e,exp:Date.now()+2*36e5})); try{ mailSend(e,'إعادة تعيين كلمة السر — PortuBora','نسيت كلمة السر؟','اضغط الزر واختر كلمة سر جديدة. تقدّمك يبقى محفوظًا كما هو. الرابط صالح ساعتين.','🔑 اختر كلمة سر جديدة',mailUrl()+'?rs='+tk); mail=true; }catch(x){ PR.setProperty('MERR',String(x)); } }
    return out({ok:true,mail:mail}); }
  if(d.op==='wfixes') return out({ok:true,list:bigJ('WFX')});
  if(d.op==='wrep'){ const q=UKEY?{ok:true}:quota(d.uid,1); if(!q.ok) return out(q); const p=String(d.p||'').slice(0,80); if(!p) return out({ok:false,err:'word'});
    const r=gem('A learner of Brazilian Portuguese (Arabic speaker) reports that this lesson entry may be wrong.\\nPortuguese: "'+p+'"\\nCurrent Arabic meaning: "'+String(d.m||'').slice(0,120)+'"\\nCurrent pronunciation in Arabic letters: "'+String(d.r||'').slice(0,80)+'"\\nLearner says: "'+String(d.sug||'').slice(0,300)+'"\\nDecide carefully. The meaning must be correct and written in simple Modern Standard Arabic (not Egyptian or other dialect). Return JSON only: {"fix":true or false,"m":"best short Arabic meaning","r":"pronunciation in Arabic letters for Brazilian accent","why":"one short Arabic sentence explaining"}. Set fix true only if the current meaning or pronunciation is wrong, misleading or dialectal.',true,false,true);
    if(!r.ok) return out(r); let j={}; try{ j=JSON.parse(String(r.text).replace(/^[^\\{]*/,'').replace(/[^\\}]*$/,'')); }catch(x){ return out({ok:false,err:'ai_err'}); }
    if(j.fix&&j.m){ const L=bigJ('WFX').filter(x=>x.p!==p); L.push({p:p,m:String(j.m).slice(0,120),r:String(j.r||d.r||'').slice(0,80),src:'ai',t:Date.now(),sug:String(d.sug||'').slice(0,200)}); setBig('WFX',JSON.stringify(L.slice(-1500))); }
    return out({ok:true,fix:!!(j.fix&&j.m),m:j.m,r:j.r,why:j.why}); }
  if(d.op==='gw') return out({ok:true,list:gwList()});
  if(d.op==='dlgs') return out({ok:true,list:bigJ('DLGA')});
  if(d.op==='dlg'){ if(!Array.isArray(d.l)||d.l.length<2) return out({ok:false}); const P=bigJ('DLGP'); P.push({id:'g'+Date.now()+Math.random().toString(36).slice(2,7),nick:String(d.nick||'متعلم').slice(0,16),t:String(d.t||'').slice(0,60),l:d.l.slice(0,14).map(x=>[String(x[0]||'').slice(0,20),String(x[1]||'').slice(0,200),String(x[2]||'').slice(0,200)]),q:(Array.isArray(d.q)?d.q:[]).slice(0,3),w:dlgWordsSafe(d.w)}); setBig('DLGP',JSON.stringify(P.slice(-25))); return out({ok:true}); }
  if(d.op==='cget'){ const Q=bigJ('CQ').filter(x=>x.st==='ok').map(x=>({id:x.id,n:x.n,k:x.k,q:x.q,a:x.a,nick:x.nick,ts:x.ts})); return out({ok:true,notes:bigJ('CN'),qs:Q}); }
  if(d.op==='cask'){ const n=+d.n, q0=String(d.q||'').trim().slice(0,300); if(!(n>=0)||q0.length<4) return out({ok:false,err:'q'});
    const qq=UKEY?{ok:true,left:null}:quota(d.uid,1); if(!qq.ok) return out(qq);
    const r=gem('You are a patient Brazilian Portuguese teacher for Arabic speakers. Lesson topic: '+String(d.lt||'').slice(0,120)+'. Answer the student question in simple Modern Standard Arabic (no dialect), at most 8 short lines. Write every Portuguese word or sentence followed by its Arabic pronunciation in square brackets. No markdown. No greetings or closing pleasantries. Question: '+q0,false,false,false,!!d.alt);
    if(!r.ok) return out(r);
    const L=bigJ('CQ'); const it={id:'q'+Date.now()+Math.random().toString(36).slice(2,6),n:n,k:+d.k||0,q:q0,a:String(r.text||'').slice(0,2500),nick:String(d.nick||'متعلم').slice(0,16),uid:String(d.uid||'').slice(0,40),st:'new',ts:Date.now()};
    L.push(it); while(L.length>400){ const i=L.findIndex(x=>x.st!=='ok'); L.splice(i>=0?i:0,1); } setBig('CQ',JSON.stringify(L)); return out({ok:true,id:it.id,a:it.a,left:qq.left}); }
  if(d.op==='nqget'){ let c={}; try{ c=JSON.parse(getBig('NQCFG')||'{}'); }catch(_){} return out({ok:true,cfg:c}); }
  if(d.op==='ncon'){ let c={}; try{ c=JSON.parse(getBig('NCCFG')||'{}'); }catch(_){} const e=String(d.e||'').trim().toLowerCase(); return out({ok:true,on:c.m==='all'||(c.m==='list'&&e&&(c.l||[]).indexOf(e)>=0)}); }
  if(d.op==='ncst'){ const lock=LockService.getScriptLock(); lock.waitLock(15000); try{ let S={}; try{ S=JSON.parse(getBig('NCS')||'{}'); }catch(_){} const T=d.t||{}; ['s','f','sec','b'].forEach(function(k){ S[k]=S[k]||{}; Object.keys(T[k]||{}).slice(0,60).forEach(function(i){ S[k][i]=(S[k][i]||0)+(+T[k][i]||0); }); });
    S.w=S.w||{}; Object.keys(T.w||{}).slice(0,200).forEach(function(p){ const v=T.w[p], k=String(p).slice(0,80); const o=S.w[k]||[0,0]; o[0]+=+v[0]||0; o[1]+=+v[1]||0; S.w[k]=o; });
    S.q=S.q||{}; Object.keys(T.q||{}).slice(0,30).forEach(function(k){ const v=T.q[k]; const o=S.q[k]||[0,0]; o[0]+=+v[0]||0; o[1]+=+v[1]||0; S.q[k]=o; });
    S.u=S.u||{}; const uid=String(d.uid||'').slice(0,24); if(uid){ const u=S.u[uid]||{}; u.t=Date.now(); u.mx=Math.max(+u.mx||0,+d.mx||0); u.n=(+u.n||0)+(+d.n||0); S.u[uid]=u; }
    let ks=Object.keys(S.w); if(ks.length>1500){ ks.sort(function(x,y){ return (S.w[x][0]+S.w[x][1])-(S.w[y][0]+S.w[y][1]); }); ks.slice(0,ks.length-1500).forEach(function(k){ delete S.w[k]; }); }
    setBig('NCS',JSON.stringify(S)); return out({ok:true}); } finally { lock.releaseLock(); } }
  if(d.op==='ncfb'){ const L=bigJ('NCF'); L.push({i:+d.i||0,t:String(d.lt||'').slice(0,60),r:(+d.r>0?1:-1),n:String(d.n||'').slice(0,400),uid:String(d.uid||'').slice(0,24),ts:Date.now()}); setBig('NCF',JSON.stringify(L.slice(-300))); return out({ok:true}); }
  if(d.op==='caps') return out({ok:true,link:2});
  if(d.op==='mymsgs'){ const U=String(d.uid||''); if(!U) return out({ok:false}); return out({ok:true,list:bigJ('BUG').filter(function(x){ return x.uid===U&&!x.hid; }).map(function(x){ return {id:x.id,kind:x.kind,ts:x.ts,items:x.items,rp:x.rp||[],rs:x.rs||'',fv:x.fv||'',un:x.un||0}; })}); }
  if(d.op==='myhide'){ const U=String(d.uid||''); if(!U) return out({ok:false}); const B=bigJ('BUG'); B.forEach(function(x){ if(x.uid===U&&(!d.id||x.id===d.id)){ x.hid=1; x.un=0; } }); setBig('BUG',JSON.stringify(B)); return out({ok:true}); }
  if(d.op==='myseen'){ const U=String(d.uid||''); const B=bigJ('BUG'); let ch=false; B.forEach(function(x){ if(x.uid===U&&x.un&&(!d.id||x.id===d.id)){ x.un=0; ch=true; } }); if(ch) setBig('BUG',JSON.stringify(B)); return out({ok:true}); }
  if(d.op==='mymore'){ const U=String(d.uid||''), t=String(d.t||'').slice(0,1200); const B=bigJ('BUG'); const x=B.filter(function(y){ return y.uid===U&&y.id===d.id; })[0]; if(!x||!t) return out({ok:false}); x.rp=(x.rp||[]).concat([{by:'u',t:t,ts:Date.now()}]).slice(-40); x.st='new'; x.un=0; setBig('BUG',JSON.stringify(B)); return out({ok:true}); }
  if(d.op==='bug'){ const it=(Array.isArray(d.items)?d.items:[]).slice(0,60).map(function(x){ return {d:String(x.d||'').slice(0,1200),page:String(x.page||'').slice(0,60),title:String(x.title||'').slice(0,80),q:String(x.q||'').slice(0,240),ver:String(x.ver||'').slice(0,20),app:String(x.app||'').slice(0,12),w:String(x.w||'').slice(0,20),time:String(x.time||'').slice(0,40)}; }).filter(function(x){ return x.d; }); if(!it.length) return out({ok:false}); const B=bigJ('BUG'); B.push({id:'b'+Date.now()+Math.random().toString(36).slice(2,6),kind:(['bug','edit','sug','op','sup','acc'].indexOf(d.kind)>=0?d.kind:'bug'),ts:Date.now(),nick:String(d.nick||'متعلم').slice(0,30),e:String(d.e||'').slice(0,80),uid:String(d.uid||'').slice(0,40),st:'new',items:it}); while(B.length>300) B.shift(); setBig('BUG',JSON.stringify(B)); return out({ok:true}); }
  if(d.key!==KEY) return out({ok:false,err:'key'});
  if(d.op==='bugreply'){ const B=bigJ('BUG'); const x=B.filter(function(y){ return y.id===d.id; })[0]; if(!x) return out({ok:false}); const t=String(d.t||'').slice(0,1500); if(t) x.rp=(x.rp||[]).concat([{by:'a',t:t,ts:Date.now()}]).slice(-40); if(['','rev','fix','no'].indexOf(d.rs)>=0&&d.rs!==undefined){ x.rs=d.rs; x.fv=String(d.fv||'').slice(0,20); } x.st='seen'; x.un=1; setBig('BUG',JSON.stringify(B)); return out({ok:true,item:x}); }
  if(d.op==='setupd'){ const v=String(d.v||'').replace(/[^0-9.]/g,'').slice(0,20), url=String(d.url||'').slice(0,300); if(!v||url.indexOf('https://')!==0) return out({ok:false}); PR.setProperty('UPD',JSON.stringify({v:v,url:url,n:String(d.n||'').slice(0,300),ts:Date.now()})); return out({ok:true}); }
  if(d.op==='admsum'){ const kd=function(x){ if(x.kind!=='sup') return x.kind||'bug'; const t=((x.items||[])[0]||{}).d||''; return /^✏️/.test(t)?'edit':/^👍/.test(t)?'op':/^🐞/.test(t)?'bug':'sug'; }; const c={bug:0,edit:0,sug:0,op:0,acc:0}; bigJ('BUG').forEach(function(x){ if(x.st==='new') c[kd(x)]=(c[kd(x)]||0)+1; }); c.cq=bigJ('CQ').filter(function(x){ return x.st==='new'; }).length; c.dlg=bigJ('DLGP').length; c.unv=bigJ('USR').filter(function(u){ return u.v===0&&u.st!=='cancel'; }).length; return out({ok:true,c:c,upd:updGet()}); }
  if(d.op==='bugs'){ return out({ok:true,list:bigJ('BUG')}); }
  if(d.op==='bugseen'){ const B=bigJ('BUG'); B.forEach(function(x){ if(!d.id||x.id===d.id) x.st='seen'; }); setBig('BUG',JSON.stringify(B)); return out({ok:true}); }
  if(d.op==='bugdel'){ setBig('BUG',JSON.stringify(d.id?bigJ('BUG').filter(function(x){ return x.id!==d.id; }):[])); return out({ok:true}); }
  if(d.op==='ncset'){ const c={m:['off','all','list'].indexOf(d.m)>=0?d.m:'off',l:(d.l||[]).map(function(x){ return String(x).trim().toLowerCase(); }).filter(function(x){ return x.indexOf('@')>0; }).slice(0,300)}; setBig('NCCFG',JSON.stringify(c)); return out({ok:true,cfg:c}); }
  if(d.op==='ncrep'){ let c={}, S={}; try{ c=JSON.parse(getBig('NCCFG')||'{}'); }catch(_){} try{ S=JSON.parse(getBig('NCS')||'{}'); }catch(_){} return out({ok:true,cfg:c,st:S,fb:bigJ('NCF')}); }
  if(d.op==='ncclr'){ setBig('NCS','{}'); setBig('NCF','[]'); return out({ok:true}); }
  if(d.op==='nqset'){ const v=JSON.stringify(d.cfg||{}); if(v.length>60000) return out({ok:false,err:'big'}); setBig('NQCFG',v); return out({ok:true}); }
  if(d.op==='clist') return out({ok:true,qs:bigJ('CQ'),notes:bigJ('CN')});
  if(d.op==='cqset'){ const L=bigJ('CQ'), x=L.find(y=>y.id===d.id); if(!x) return out({ok:false});
    if(d.del){ setBig('CQ',JSON.stringify(L.filter(y=>y.id!==d.id))); return out({ok:true}); }
    if(d.q!=null) x.q=String(d.q).slice(0,300); if(d.a!=null) x.a=String(d.a).slice(0,3000); if(d.st) x.st=String(d.st); setBig('CQ',JSON.stringify(L)); return out({ok:true}); }
  if(d.op==='cnadd'){ const n=+d.n, t=String(d.t||'').trim().slice(0,2000); if(!(n>=0)||!t) return out({ok:false});
    const L0=bigJ('CN'), old=L0.find(x=>x.id===d.id), qs=(old&&old.t===t&&old.qs)||[];
    const L=L0; const it={id:d.id||('n'+Date.now()),n:n,k:+d.k||0,q:String(d.q||'').slice(0,300),t:t,h:String(d.h||'').slice(0,200),qs:qs,ts:Date.now()};
    const i=L.findIndex(x=>x.id===it.id); if(i>=0) L[i]=it; else L.push(it); setBig('CN',JSON.stringify(L)); return out({ok:true,item:it}); }
  if(d.op==='cnbank'){ const L=bigJ('CN'), x=L.find(y=>y.id===d.id); if(!x) return out({ok:false}); const qs=noteBank((x.q?'Q: '+x.q+' — ':'')+x.t+(x.h?' — hint: '+x.h:'')); if(!qs.length) return out({ok:false,err:'ai_err'}); const L2=bigJ('CN'), y=L2.find(z=>z.id===d.id); if(y){ y.qs=qs; setBig('CN',JSON.stringify(L2)); } return out({ok:true,n:qs.length}); }
  if(d.op==='cndel'){ setBig('CN',JSON.stringify(bigJ('CN').filter(x=>x.id!==d.id))); return out({ok:true}); }
  let a=load();
  if(d.op==='add'){ const m={id:'m'+Date.now(),k:d.k||'',pt:d.pt||'',ar:d.ar||'',link:d.link||'',from:d.from||new Date().toISOString(),to:d.to||'',ts:new Date().toISOString()}; a.push(m); save(a); return out({ok:true,list:load()}); }
  if(d.op==='upd'){ const m=a.find(x=>x.id===d.id); if(m){ ['k','pt','ar','link','from','to'].forEach(f=>{ if(d[f]!=null) m[f]=d[f]; }); delete m.until; save(a); } return out({ok:true,list:load()}); }
  if(d.op==='del'){ a=a.filter(m=>m.id!==d.id); save(a); return out({ok:true,list:a}); }
  if(d.op==='setgem'){ if(d.gem) PR.setProperty('GEM',String(d.gem).trim()); else PR.deleteProperty('GEM'); PR.deleteProperty('GKI'); try{ CacheService.getScriptCache().remove('gm2'); PR.deleteProperty('GSPD'); PR.deleteProperty('GERR'); }catch(_){} return out({ok:true,has:!!gemKeys().length,n:gemKeys().length}); }
  if(d.op==='setkeys'){ if(d.paidall!==undefined) PR.setProperty('PAIDALL',d.paidall?'1':'0'); if(d.prim) PR.setProperty('PRIM',String(d.prim)); ['DSK','OAI','ANT','DSKM','OAIM','ANTM'].forEach(function(n){ const v=d[n.toLowerCase()]; if(v===undefined) return; if(String(v).trim()) PR.setProperty(n,String(v).trim()); else PR.deleteProperty(n); }); return out({ok:true,dsk:csvKeys('DSK').length,oai:csvKeys('OAI').length,ant:csvKeys('ANT').length}); }
  if(d.op==='ptest'){ const p=d.p, ks=csvKeys({dsk:'DSK',oai:'OAI',ant:'ANT'}[p]||'X'); if(!ks.length) return out({ok:false,err:'nokey'}); const r=provCall(p,ks[0],'Reply in one short Arabic sentence: the backup teacher is ready, then write Ola!',false,false); return out(r.ok?{ok:true,text:r.text,model:r.model}:{ok:false,err:'busy',c:r.c,b:r.b,model:r.m}); }
  if(d.op==='keystat'){ return out({ok:true,paidall:PR.getProperty('PAIDALL')==='1',prim:PR.getProperty('PRIM')||'gem',dsk:csvKeys('DSK').length,oai:csvKeys('OAI').length,ant:csvKeys('ANT').length,dskm:PR.getProperty('DSKM')||'',oaim:PR.getProperty('OAIM')||'',antm:PR.getProperty('ANTM')||''}); }
  if(d.op==='gemstat'){ const K=gemKeys(); return out({ok:true,has:!!K.length,n:K.length,tails:K.map(function(x){ return x.slice(-4); }),cur:(+PR.getProperty('GKI')||0)%Math.max(1,K.length)}); }
  if(d.op==='wfix'){ const p=String(d.p||'').slice(0,80); if(!p||!d.m) return out({ok:false}); const L=bigJ('WFX').filter(x=>x.p!==p); L.push({p:p,m:String(d.m).slice(0,120),r:String(d.r||'').slice(0,80),src:'admin',t:Date.now()}); setBig('WFX',JSON.stringify(L.slice(-1500))); return out({ok:true}); }
  if(d.op==='wfixdel'){ setBig('WFX',JSON.stringify(bigJ('WFX').filter(x=>x.p!==d.p))); return out({ok:true}); }
  if(d.op==='users'){ return out({ok:true,pwr:bigJ('PWR'),list:bigJ('USR').map(u=>({e:u.e,n:u.n,wa:u.wa,dev:u.dev,ver:u.ver,st:u.st,until:u.until,reg:u.reg,last:u.last,prog:u.prog,v:u.v===0?0:1,lic:u.lic||0})),mail:{err:PR.getProperty('MERR')||'',errAt:+(PR.getProperty('MERRT')||0),left:(function(){ try{ return MailApp.getRemainingDailyQuota(); }catch(e){ return -1; } })()}}); }
  if(d.op==='pwrdel'){ setBig('PWR',JSON.stringify(bigJ('PWR').filter(function(x){ return x.e!==d.e; }))); return out({ok:true}); }
  if(d.op==='uset'||d.op==='utmp'){ const L=bigJ('USR'), u=L.find(x=>x.e===String(d.e||'').toLowerCase()); if(!u) return out({ok:false,err:'nouser'}); const now=Date.now(), day=864e5;
    if(d.op==='utmp'){ u.salt=u.salt||String(Math.random()).slice(2); u.h=hx(u.salt+d.pk); u.mc=1; }
    else if(d.act==='days') { u.st='active'; u.until=now+(+d.days||30)*day; }
    else if(d.act==='extend'){ u.st='active'; u.until=Math.max(now,u.until||now)+(+d.days||30)*day; }
    else if(d.act==='open') { u.st='active'; u.until=0; }
    else if(d.act==='verify') u.v=1;
    else if(d.act==='lic'&&u.lic){ u.st='active'; u.until=u.lic; u.lic=0; }
    else if(d.act==='freeze') u.st='frozen';
    else if(d.act==='unfreeze') u.st=(u.until===0||u.until>now)?'active':'trial';
    else if(d.act==='cancel') u.st='cancel';
    setBig('USR',JSON.stringify(L)); return out({ok:true}); }
  if(d.op==='dlgp') return out({ok:true,list:bigJ('DLGP')});
  if(d.op==='dlgbackfill') return out(dlgBackfillOne());
  if(d.op==='aistat'){ const Q=bigJ('AQ'); return out({ok:true,g:(Q&&Q.g)||0,users:Q&&Q.u?Object.keys(Q.u).length:0,ail:+(PR.getProperty('AIL')||30),aig:+(PR.getProperty('AIG')||1500)}); }
  if(d.op==='setai'){ if(+d.ail>0) PR.setProperty('AIL',String(+d.ail)); if(+d.aig>0) PR.setProperty('AIG',String(+d.aig)); return out({ok:true}); }
  if(d.op==='dlgok'){
    const lock=LockService.getScriptLock();lock.waitLock(28000);
    try{
      const P=bigJ('DLGP'), x=P.find(z=>z.id===d.id);
      if(!x)return out({ok:false,err:'notfound'});
      const w=dlgExtract(x);
      if(!w.ok)return out({ok:false,err:w.err});
      x.w=w.w;x.approvedAt=Date.now();
      const A=bigJ('DLGA');if(!A.some(z=>z.id===x.id))A.unshift(x);
      setBig('DLGA',JSON.stringify(A.slice(0,80)));
      setBig('DLGP',JSON.stringify(P.filter(z=>z.id!==d.id)));
      return out({ok:true,words:x.w.length,lines:x.l.length});
    }finally{lock.releaseLock();}
  }
  if(d.op==='dlgpreview') return out(dlgTranslatePreview(d));
  if(d.op==='dlgupd'){
    const lock=LockService.getScriptLock();lock.waitLock(28000);
    try{
      const listName=bigJ('DLGA').some(z=>z.id===d.id)?'DLGA':'DLGP';
      const A=bigJ(listName),z=A.find(y=>y.id===d.id);
      if(!z)return out({ok:false,err:'notfound'});
      const title=String(d.t===undefined?z.t:d.t).trim().slice(0,60);
      if(!title)return out({ok:false,err:'title'});
      let lines=z.l;
      if(d.l!==undefined){
        if(!Array.isArray(d.l)||d.l.length<2||d.l.length>14)return out({ok:false,err:'lines'});
        lines=d.l.map(x=>Array.isArray(x)?[String(x[0]||'').trim().slice(0,20),String(x[1]||'').trim().slice(0,200),String(x[2]||'').trim().slice(0,200)]:[]);
        if(lines.some(x=>x.length!==3||x.some(a=>!a)))return out({ok:false,err:'lines'});
      }
      const changed=JSON.stringify(lines)!==JSON.stringify(z.l);
      if(changed && listName==='DLGA' && (!d.previewToken || d.previewToken!==dlgPreviewSign(z.id,z.rev,lines)))return out({ok:false,err:'preview_required'});
      if(listName==='DLGA' && d.baseRev!==undefined && +d.baseRev!==+(z.rev||0))return out({ok:false,err:'stale'});
      const candidate={...z,t:title,l:lines};
      if(d.q!==undefined){if(!Array.isArray(d.q))return out({ok:false,err:'questions'});candidate.q=d.q.slice(0,3);}
      if(changed){
        // Never retain stale extracted words from the previous dialogue revision.
        candidate.w=[];
        const result=dlgExtract(candidate);
        if(!result.ok)return out({ok:false,err:result.err||'words_missing'});
        candidate.w=result.w;
      }else if(d.w!==undefined){
        // Title-only revision retains words. Explicit word revision is validated.
        const words=dlgWordsSafe(d.w);
        if(!words.length)return out({ok:false,err:'words_missing'});
        candidate.w=words;
      }
      if(listName==='DLGA'&&!dlgWordsSafe(candidate.w).length)return out({ok:false,err:'words_missing'});
      candidate.rev=(+z.rev||0)+1; candidate.modifiedAt=Date.now();
      const history=bigJ('DLGH');history.push({op:'edit',id:z.id,at:Date.now(),prev:z});
      setBig('DLGH',JSON.stringify(history.slice(-20)));
      A[A.indexOf(z)]=candidate;setBig(listName,JSON.stringify(A));
      return out({ok:true,rev:candidate.rev,words:dlgWordsSafe(candidate.w).length,changed:changed});
    }finally{lock.releaseLock();}
  }
  if(d.op==='dlgdel'){
    const lock=LockService.getScriptLock();lock.waitLock(28000);
    try{
      const pending=bigJ('DLGP'),publicList=bigJ('DLGA');
      const prior=publicList.find(z=>z.id===d.id)||pending.find(z=>z.id===d.id);
      if(!prior)return out({ok:false,err:'notfound'});
      const history=bigJ('DLGH');history.push({op:'delete',id:d.id,at:Date.now(),prev:prior});
      setBig('DLGH',JSON.stringify(history.slice(-20)));
      setBig('DLGP',JSON.stringify(pending.filter(z=>z.id!==d.id)));
      setBig('DLGA',JSON.stringify(publicList.filter(z=>z.id!==d.id)));
      return out({ok:true,deleted:true});
    }finally{lock.releaseLock();}
  }
  return out({ok:true,list:a});
}`;
function adminGet(k,d){ try{ return localStorage.getItem(k)||d; }catch(e){ return d; } }
function adminSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function adminKey(){ let k=adminGet('ptAdminKey',''); if(!k){ const c='abcdefghjkmnpqrstuvwxyz23456789'; for(let i=0;i<10;i++) k+=c[Math.floor(Math.random()*c.length)]; adminSet('ptAdminKey',k); } return k; }
function adminPost(body){
  const u=msgUrl(); if(!u) return Promise.reject('url');
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...body,key:adminGet('ptAdminKey','')})}).then(r=>r.json());
}
function adminPage(){
  if(!IS_APP){ shell('me','🔐 لوحة الإدارة',`
    <div class="card"><div class="warn">لوحة الإدارة تعمل من <b>تطبيق أندرويد</b> فقط. الرسائل التي ترسلها منها تظهر لكل مستخدمي التطبيق.</div></div>`); return; }
  if(typeof pbAccEmail==='function'&&!PB_OWNER_EMAILS.includes(pbAccEmail())){ pbAdminLock(); shell('me','🔐 لوحة الإدارة','<div class="card"><div class="warn">لوحة الإدارة متاحة لحساب مدير التطبيق فقط.</div></div>'); return; }
  const unlocked=pbAdminOpen(); if(unlocked) pbAdminUnlock(); /* كل دخول للوحة يمدّد المدة */
  if(!unlocked){
    const has=adminGet('ptAdminPin','');
    shell('me','🔐 لوحة الإدارة',`
      <div class="card"><p>${has?'اكتب الرقم السري للدخول':'اختر رقمًا سريًا (4 أرقام أو أكثر) لحماية اللوحة على هذا الموبايل'}</p>
      <input id="apin" type="password" inputmode="numeric" class="inp" style="width:100%;font-size:1.3rem;text-align:center" dir="ltr">
      <button class="btn wide" id="ago" style="margin-top:10px">دخول</button><div id="aerr" class="small" style="color:var(--red);margin-top:6px"></div>${has?'<button class="link" id="aforgot" style="display:block;margin:10px auto 0">نسيت الرقم السري؟</button>':''}</div>`);
    const fg=$('#aforgot'); if(fg) fg.onclick=async()=>{
      const setNew=async()=>{ const n1=await askText('اختر رقمًا سريًا جديدًا (4 أرقام أو أكثر):',''); if(!n1||n1.trim().length<4){ $('#aerr').textContent='الرقم قصير'; return; } adminSet('ptAdminPin',n1.trim()); pbAdminUnlock(); try{ localStorage.setItem('ptAdminFor',pbAccEmail()); }catch(e){} toastMini('✅ تم تعيين رقم سري جديد'); adminPage(); };
      const OWN='portubora@gmail.com', a0=(typeof accGet==='function'&&accGet())||{};
      $('#aerr').textContent='⏳ أتحقق من حسابك…';
      if(a0.e===OWN&&a0.pk){ try{ const r=await accPost({op:'ulogin',e:a0.e,pk:a0.pk,dev:trDev()}); if(r&&r.ok){ $('#aerr').textContent=''; return setNew(); } }catch(_){} }
      $('#aerr').textContent='';
      const pw=await askText('اكتب كلمة سر حسابك في التطبيق ('+OWN+'):',''); if(pw){ try{ const r=await accPost({op:'ulogin',e:OWN,pk:accPK(OWN,pw),dev:trDev()}); if(r&&r.ok) return setNew(); }catch(_){} $('#aerr').textContent='كلمة السر غير صحيحة. جرّب المفتاح السري بدلًا منها.'; }
      const k=await askText('اكتب «مفتاح الإدارة السري» الموجود داخل كود السكربت (const KEY):',''); if(!k) return; const kk=k.trim().replace(/^['"]|['"]$/g,''); if(kk!==adminGet('ptAdminKey','')){ let okS=false; $('#aerr').textContent='⏳ أتحقق من المفتاح مع السكربت…'; try{ const u=msgUrl(); if(u){ const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'aistat',key:kk})}).then(x=>x.json()); okS=!!(r&&r.ok); } }catch(_){}
        if(!okS){ $('#aerr').textContent='المفتاح غير صحيح، أو كود السكربت لم يُنشر بعد بهذا المفتاح.'; return; } adminSet('ptAdminKey',kk); $('#aerr').textContent=''; }
      const n1=await askText('اختر رقمًا سريًا جديدًا (4 أرقام أو أكثر):',''); if(!n1||n1.trim().length<4){ $('#aerr').textContent='الرقم قصير'; return; } adminSet('ptAdminPin',n1.trim()); pbAdminUnlock(); try{ localStorage.setItem('ptAdminFor',pbAccEmail()); }catch(e){} toastMini('✅ تم تعيين رقم سري جديد'); adminPage(); };
    $('#ago').onclick=()=>{ const v=$('#apin').value.trim();
      if(!has){ if(v.length<4){ $('#aerr').textContent='الرقم قصير'; return; } adminSet('ptAdminPin',v); }
      else if(v!==has){ let f=0; try{ f=+(sessionStorage.getItem('ptPinF')||0)+1; sessionStorage.setItem('ptPinF',f); }catch(e){} $('#aerr').textContent='الرقم غير صحيح'+(f>=5?' — انتظر دقيقة':''); if(f>=5){ $('#ago').disabled=true; setTimeout(()=>{ try{ sessionStorage.setItem('ptPinF',0); }catch(e){} const b=$('#ago'); if(b) b.disabled=false; },60000); } return; }
      try{ sessionStorage.removeItem('ptPinF'); }catch(e){}
      pbAdminUnlock(); try{ localStorage.setItem('ptAdminFor',pbAccEmail()); }catch(e){} adminPage(); };
    return;
  }
  const u=msgUrl(), key=adminKey();
  const setup=`<details class="card" open><summary><b>⚙️ التجهيز (مرة واحدة)</b></summary>
    <ol class="small" style="line-height:1.9;padding-right:18px">
      <li>اضغط «📋 انسخ الكود».</li>
      <li>افتح في المتصفح: <b dir="ltr">script.google.com</b> وادخل بحساب Gmail، ثم «مشروع جديد» (New project).</li>
      <li>امسح كل المكتوب، والصق الكود، ثم اضغط حفظ 💾.</li>
      <li>«نشر» (Deploy) ← «نشر جديد» (New deployment) ← النوع: <b>تطبيق ويب</b> (Web app).</li>
      <li>«التنفيذ باسم»: <b>أنا</b> (Me) — «من له حق الوصول»: <b>أي شخص</b> (Anyone) ← نشر.</li>
      <li>وافق على الأذونات (لو ظهر تحذير: Advanced ← Go to … ← Allow).</li>
      <li>انسخ الرابط الذي ينتهي بـ <b dir="ltr">/exec</b> والصقه في الخانة تحت، واضغط «حفظ الرابط».</li>
      <li>أرسل الرابط نفسه إلى Claude ليثبّته في التطبيق لجميع المستخدمين.</li><li><b>إذا كان لديك سكربت سابق:</b> الصق الكود الجديد مكانه واحفظ، ثم «نشر» ← <b>إدارة عمليات النشر</b> (Manage deployments) ← ✏️ ← الإصدار: <b>إصدار جديد</b> (New version) ← نشر. سيظل الرابط كما هو.</li>
    </ol>
    <textarea id="agcode" readonly dir="ltr" style="width:100%;height:90px;font-size:.7rem">${esc(ADMIN_GS(key))}</textarea>
    <button class="btn sec wide" id="acopy">📋 انسخ الكود</button>
    <input id="aurl" class="inp" dir="ltr" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(adminGet('ptMsgUrl',''))}" style="width:100%;margin-top:10px">
    <button class="btn sec wide" id="asurl" style="margin-top:6px">💾 حفظ الرابط</button>
    <div class="small" style="margin-top:6px">مفتاحك السري (موجود داخل الكود): <b dir="ltr">${key}</b></div></details>`;
  shell('me','🔐 لوحة الإدارة',`${setup}
    <button class="card rowcard" onclick="go('ncadm')" style="width:100%;text-align:right"><span class="rc-i">📊</span><span class="rc-t"><b>تقرير المتدربين وزر المشاكل 🐞</b><small>احتياجات المتدربين، وأصعب الكلمات، ومن يرى زر الإبلاغ عن مشكلة</small></span></button>
    <div class="card"><b>🤖 المعلم الذكي (Gemini)</b><div class="small" id="gemSt" style="margin:4px 0">…</div>
      <button class="btn sec wide" onclick="keyGuide(0)" style="margin:4px 0">📸 الطريقة بالصور</button><ol class="small" style="line-height:1.8;padding-right:18px;margin:4px 0"><li>افتح <b dir="ltr">aistudio.google.com</b> بحساب Gmail ← <b>Get API key</b> ← <b>Create API key</b>.</li><li>انسخ المفتاح (يبدأ بـ AQ. أو AIza) والصقه هنا واضغط «حفظ».</li></ol>
      <div class="small" style="margin:4px 0">🔑 يمكنك إضافة أكثر من مفتاح (كل مفتاح في سطر). إذا انتهى رصيد مفتاح أو تعطّل، ينتقل المعلم إلى المفتاح التالي تلقائيًا. الأفضل أن يكون كل مفتاح من مشروع مختلف، لأن الرصيد المجاني محسوب على المشروع.</div><div id="gemKs" class="small" dir="ltr" style="margin:4px 0"></div>
      <textarea id="gemIn" class="inp" dir="ltr" placeholder="AQ.…&#10;AQ.…&#10;AQ.…" style="width:100%;height:80px;font-family:monospace;-webkit-text-security:disc"></textarea>
      <div class="row2"><button class="btn" id="gemSave">💾 حفظ المفاتيح</button><button class="btn sec" id="gemTest">🧪 جرّب المعلم</button></div><div class="small" id="gemMsg" style="margin-top:6px"></div></div>
    <div class="card"><b>🧠 خدمات المعلم الذكي المدفوعة</b>
      <div style="margin:6px 0"><b class="small">⭐ المعلم الأساسي</b><div class="kdages" style="justify-content:flex-start;margin-top:4px">${[['gem','Gemini (مجاني)'],['oai','ChatGPT'],['dsk','DeepSeek'],['ant','Claude']].map(([v,t])=>`<label class="chip" style="cursor:pointer"><input type="radio" name="pkPrim" value="${v}" ${v==='gem'?'checked':''}> ${t}</label>`).join('')}</div><div class="small">المعلم يبدأ بالخدمة الأساسية، وإذا تعثّرت ينتقل تلقائيًا إلى البقية. ضع مفتاح الخدمة التي تختارها تحت، ثم اضغط «حفظ».</div></div>
      <div id="pkSt" class="small"></div>
      ${[['dsk','🐋 DeepSeek','sk-…','deepseek-v4-flash'],['oai','🟢 ChatGPT (OpenAI)','sk-…','gpt-5-mini'],['ant','🟠 Claude (Anthropic)','sk-ant-…','claude-haiku-5-5']].map(([k,t,ph,dm])=>`<div style="margin-top:8px"><b class="small">${t}</b><textarea class="inp" dir="ltr" id="pk_${k}" placeholder="${ph}" style="width:100%;height:46px;font-family:monospace;-webkit-text-security:disc"></textarea><details class="small" style="margin-top:4px"><summary>⚙️ متقدم: النموذج</summary><select class="inp" dir="ltr" id="pm_${k}" style="width:100%;margin-top:4px"><option value="">تلقائي (${dm})</option>${(PK_MODELS[k]||[]).filter(x=>x!==dm).map(x=>`<option value="${x}">${x}</option>`).join('')}</select></details><div class="row2" style="margin-top:4px"><button class="btn sec" data-pt="${k}">🧪 جرّب</button><button class="btn sec" data-pd="${k}" style="color:var(--red)">🗑️ احذف المفتاح</button></div></div>`).join('')}
      <div style="margin-top:10px"><b class="small">💳 من يستخدم الخدمات المدفوعة؟</b><label class="small" style="display:block;margin-top:4px"><input type="radio" name="pkAll" value="0" checked> 🔒 أنا فقط (المالك) — المستخدمون يكتفون بـ Gemini المجاني</label><label class="small" style="display:block"><input type="radio" name="pkAll" value="1"> 👥 كل المستخدمين عندما ينتهي Gemini</label></div>
      <button class="btn wide" id="pkSave" style="margin-top:8px">💾 حفظ الإعدادات والمفاتيح</button><div class="small" id="pkMsg" style="margin-top:6px;white-space:pre-wrap;word-break:break-word"></div></div>
    <div class="card"><b>📊 استهلاك المعلم الذكي اليوم</b><div class="small" id="aiSt" style="margin:6px 0">…</div><div class="row2"><label class="small">لكل مستخدم/يوم<input class="inp" id="aiL" type="number" style="width:100%"></label><label class="small">الإجمالي/يوم<input class="inp" id="aiG" type="number" style="width:100%"></label></div><button class="btn sec wide" id="aiSave" style="margin-top:6px">💾 حفظ الحدود</button></div>
    <div class="card"><b>⏱️ مدة بقاء اللوحة مفتوحة</b><div class="small" style="margin:4px 0">لا يُطلب الرقم السري طوال هذه المدة على هذا الجهاز، حتى بعد إغلاق التطبيق.</div>
      <div class="kdages" style="justify-content:flex-start;flex-wrap:wrap;gap:6px">${[[5,'5 دقائق'],[10,'10 دقائق'],[30,'30 دقيقة'],[60,'ساعة'],[1440,'يوم']].map(([m,t])=>`<button class="pchip ${pbAdminTTL()===m?'on':''}" data-ttl="${m}">${t}</button>`).join('')}<button class="pchip" data-ttl="c">✏️ مدة أخرى</button></div>
      <div class="small" id="ttlSt" style="margin-top:6px"></div><button class="btn sec wide" id="admLockNow" style="margin-top:8px">🔒 اقفل اللوحة الآن</button></div>
    <button class="btn wide" onclick="location.hash='users'" style="margin:8px 0">👥 المستخدمون والتفعيل</button>
    <button class="btn wide" onclick="location.hash='anotif'" style="margin:0 0 8px">🔔 إشعارات الإدارة (كل الجديد)</button>
    <button class="btn wide" onclick="location.hash='sup-acc'" style="margin:0 0 8px">🔑 الحساب والتفعيل (طلبات المتعلمين)</button>
    <button class="btn wide" onclick="location.hash='bugs'" style="margin:0 0 8px">🐞 صفحة المشكلات (ما أرسله المتعلمون)</button>
    <div class="row2" style="margin:0 0 8px"><button class="btn sec" onclick="location.hash='sup-edit'">✏️ تعديل الدروس</button><button class="btn sec" onclick="location.hash='sup-sug'">💡 الاقتراحات</button></div><button class="btn sec wide" onclick="location.hash='sup-op'" style="margin:0 0 8px">👍 الآراء</button>
    ${trAdminCard()}
    ${dlgAdminCard()}
    <div class="card"><b>📣 رسالة جديدة</b>
      <select id="ak" class="inp" style="width:100%;margin-top:8px"><option value="">📣 رسالة (بدون عنوان)</option><option>نصيحة</option><option>تذكير</option><option>تعبير برازيلي</option><option>مثل برازيلي</option></select>
      <input id="apt" class="inp pt" dir="ltr" placeholder="جملة برتغالية (اختياري)" style="width:100%;margin-top:8px">
      <textarea id="aar" class="inp" placeholder="النص بالعربي" style="width:100%;height:80px;margin-top:8px"></textarea>
      <input id="alink" class="inp" dir="ltr" placeholder="رابط (اختياري)" style="width:100%;margin-top:8px">
      <input type="hidden" id="aid"><label class="small" style="display:block;margin-top:8px">⏰ تبدأ: <input id="afrom" type="datetime-local" class="inp" style="width:100%"></label><label class="small" style="display:block;margin-top:8px">⌛ تنتهي (اختياري): <input id="ato" type="datetime-local" class="inp" style="width:100%"></label><div class="small" style="color:var(--muted)">بتوقيت موبايلك. لو تركت «تبدأ» فارغة تظهر فورًا، ولو تركت «تنتهي» فارغة تظل ظاهرة حتى تحذفها.</div>
      <button class="btn wide" id="asend" style="margin-top:10px">📤 إرسال</button><button class="btn sec wide" id="acancel" style="margin-top:6px;display:none">إلغاء التعديل</button>
      <div id="amsg" class="small" style="margin-top:6px"></div></div>
    <div class="card"><b>📋 الرسائل المنشورة</b> <button class="btn sec sm" id="arel">🔄</button><div id="alist" class="small" style="margin-top:8px">${u?'جارٍ التحميل…':'جهّز الرابط أولًا.'}</div></div>`);
  const note=(t,bad)=>{ const e=$('#amsg'); if(e){ e.textContent=t; e.style.color=bad?'var(--red)':'var(--green)'; } };
  const dl=d=>{ if(!d) return ''; const x=new Date(d), z=n=>String(n).padStart(2,'0'); return `${x.getFullYear()}-${z(x.getMonth()+1)}-${z(x.getDate())}T${z(x.getHours())}:${z(x.getMinutes())}`; };
  const fmt=d=>d?new Date(d).toLocaleString('ar-EG',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
  let LIST=[];
  const resetForm=()=>{ ['aid','apt','aar','alink','afrom','ato'].forEach(i=>$('#'+i).value=''); $('#ak').value=''; $('#asend').textContent='📤 إرسال'; $('#acancel').style.display='none'; };
  const showList=list=>{ const el=$('#alist'); if(!el) return; LIST=list||[]; const now=new Date();
    const st=m=>{ const f=msgFrom(m), t=msgTo(m); return f>now?'<b style="color:#b45309">⏳ مجدولة</b>':(t&&t<=now?'<b style="color:var(--muted)">⌛ انتهت</b>':'<b style="color:var(--green)">✅ معروضة الآن</b>'); };
    const L=LIST.slice().sort((x,y)=>msgFrom(y)-msgFrom(x));
    el.innerHTML=L.length?L.map(m=>`<div style="border-bottom:1px solid var(--line);padding:6px 0">${st(m)}<br>${m.pt?`<b class="pt" dir="ltr">${esc(m.pt)}</b><br>`:''}${esc(m.ar||'')}<div style="color:var(--muted)">⏰ ${esc(fmt(msgFrom(m)))}${msgTo(m)?' ← ⌛ '+esc(fmt(msgTo(m))):' ← بدون نهاية'}</div><div class="row2" style="margin-top:4px"><button class="btn sec sm" data-aed="${esc(m.id)}">✏️ تعديل</button><button class="btn sec sm" data-adel="${esc(m.id)}">🗑️ حذف</button></div></div>`).join(''):'لا توجد رسائل.';
    el.querySelectorAll('[data-adel]').forEach(b=>b.onclick=()=>{ b.disabled=true; adminPost({op:'del',id:b.dataset.adel}).then(r=>{ if(r.ok){ showList(r.list); refreshMine(); } else note('المفتاح غير صحيح',1); }).catch(()=>note('تعذّر الاتصال',1)); });
    el.querySelectorAll('[data-aed]').forEach(b=>b.onclick=()=>{ const m=LIST.find(x=>x.id===b.dataset.aed); if(!m) return; $('#aid').value=m.id; $('#ak').value=m.k||''; $('#apt').value=m.pt||''; $('#aar').value=m.ar||''; $('#alink').value=m.link||''; $('#afrom').value=dl(msgFrom(m)); $('#ato').value=dl(msgTo(m)); $('#asend').textContent='💾 حفظ التعديل'; $('#acancel').style.display=''; $('#ak').scrollIntoView({behavior:'smooth',block:'center'}); }); };
  const refreshMine=()=>{ fetchRemoteMsg(true); };
  const load=()=>{ if(!msgUrl()) return; adminPost({op:'list'}).then(r=>r.ok?showList(r.list):($('#alist').textContent='المفتاح غير صحيح — تأكد أن الكود المنشور هو نفس الكود المنسوخ من هنا.')).catch(()=>{ $('#alist').textContent='تعذّر الاتصال — تأكد من الإنترنت والرابط.'; }); };
  $('#acopy').onclick=()=>{ const t=$('#agcode'); t.focus(); t.select(); let ok=false; try{ ok=document.execCommand('copy'); }catch(e){} if(!ok && navigator.clipboard) navigator.clipboard.writeText(t.value).then(()=>{},()=>{}); $('#acopy').textContent='✅ تم النسخ'; };
  $('#asurl').onclick=()=>{ const v=$('#aurl').value.trim(); if(v && !/^https:\/\/script\.google(usercontent)?\.com\/.+/.test(v)){ alertBox('يجب أن يبدأ الرابط بـ https://script.google.com'); return; } adminSet('ptMsgUrl',v); MSG_FETCHED=false; adminPage(); };
  $('#arel').onclick=load; $('#acancel').onclick=resetForm;
  $('#asend').onclick=()=>{ const ar=$('#aar').value.trim(), pt=$('#apt').value.trim(); if(!ar&&!pt){ note('اكتب الرسالة أولًا',1); return; } if(!msgUrl()){ note('جهّز الرابط أولًا',1); return; }
    $('#asend').disabled=true; note('جارٍ الإرسال…');
    const fv=$('#afrom').value, tv=$('#ato').value, from=fv?new Date(fv).toISOString():new Date().toISOString(), to=tv?new Date(tv).toISOString():'', id=$('#aid').value;
    if(to && new Date(to)<=new Date(from)){ $('#asend').disabled=false; note('يجب أن يكون وقت الانتهاء بعد وقت البداية',1); return; }
    adminPost({op:id?'upd':'add',id,k:$('#ak').value,pt,ar,link:$('#alink').value.trim(),from,to}).then(r=>{ $('#asend').disabled=false;
      if(r.ok){ note(id?'✅ تم حفظ التعديل':(new Date(from)>new Date()?'✅ تمت الجدولة — ستظهر للجميع في موعدها':'✅ تم النشر — ستظهر عند الجميع')); resetForm(); showList(r.list); refreshMine(); } else note('المفتاح غير صحيح',1); })
    .catch(()=>{ $('#asend').disabled=false; note('تعذّر الاتصال — تأكد من الإنترنت والرابط',1); }); };
  load();
  const gst=t=>{ const e=$('#gemSt'); if(e) e.textContent=t; }, gmsg=(t,bad)=>{ const e=$('#gemMsg'); if(e){ e.textContent=t; e.style.whiteSpace='pre-wrap'; e.style.wordBreak='break-word'; e.style.color=bad?'var(--red)':'var(--green)'; } };
  try{ dlgAdminBind(); }catch(e){} try{ trAdminBind(); }catch(e){}
  try{ const st=()=>{ const u=+(localStorage.getItem('ptAdminUntil')||0), m=Math.max(0,Math.round((u-Date.now())/60000)); const t=$('#ttlSt'); if(t) t.textContent=`المدة الحالية: ${pbAdminTTL()} دقيقة — تبقى مفتوحة حتى ${new Date(u).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})} (${m} دقيقة)`; };
    document.querySelectorAll('[data-ttl]').forEach(b=>b.onclick=async()=>{ let m=b.dataset.ttl; if(m==='c'){ const v=await askText('اكتب المدة بالدقائق (مثلًا 15 أو 120):',String(pbAdminTTL())); m=parseInt(v,10); if(!(m>0)) return; } localStorage.setItem('ptAdminTTL',String(+m)); pbAdminUnlock(); document.querySelectorAll('[data-ttl]').forEach(x=>x.classList.toggle('on',x===b||(+x.dataset.ttl===+m))); st(); toastMini('✅ اللوحة تبقى مفتوحة '+m+' دقيقة'); });
    const lk=$('#admLockNow'); if(lk) lk.onclick=()=>{ pbAdminLock(); toastMini('🔒 اللوحة مقفولة'); location.hash='me'; }; st(); }catch(e){}
  if(msgUrl()){ const ld=()=>adminPost({op:'aistat'}).then(r=>{ if(!r.ok){ $('#aiSt').textContent='حدّث كود الـ Script أولًا.'; return; } $('#aiSt').textContent=`اليوم: ${r.g} سؤال من ${r.aig} · ${r.users} مستخدم`; $('#aiL').value=r.ail; $('#aiG').value=r.aig; }).catch(()=>{}); ld(); $('#aiSave').onclick=()=>adminPost({op:'setai',ail:$('#aiL').value,aig:$('#aiG').value}).then(ld); }
  if(msgUrl()) adminPost({op:'gemstat'}).then(r=>{ const e=$('#gemKs'); if(e&&r.ok&&r.n) e.innerHTML='المفاتيح المحفوظة: '+(r.tails||[]).map((t,i)=>`<span class="pill">${i+1}) …${esc(t)}${i===r.cur?' ✅':''}</span>`).join(' '); return r; }).then(r=>gst(r.ok&&r.has?'✅ المعلم مفعّل لكل مستخدمي التطبيق'+(r.n>1?` — ${r.n} مفاتيح بالتناوب.`:'.'):(r.err==='key'?'⚠️ حدّث كود الـ Script أولًا (انظر التجهيز).':'⏳ لم يُضف مفتاح بعد.'))).catch(()=>gst('تعذّر الاتصال.')); else gst('جهّز الرابط أولًا.');
  $('#gemSave').onclick=()=>{ const L=$('#gemIn').value.split(/[\s,]+/).map(x=>x.trim()).filter(Boolean), bad=L.filter(x=>!/^(AQ\.|AIza)[\w.\-]{20,}$/.test(x)); if(!L.length){ gmsg('الصق المفتاح أولًا',1); return; } if(bad.length){ gmsg('مفتاح غير صحيح: '+bad[0].slice(0,8)+'… (المفتاح يبدأ بـ AQ. أو AIza)',1); return; } const v=[...new Set(L)].join(','); gmsg('جارٍ الحفظ…'); adminPost({op:'setgem',gem:v}).then(r=>{ if(r.ok&&r.has){ gmsg('✅ تم حفظ '+(r.n>1?r.n+' مفاتيح — بالتناوب التلقائي':'المفتاح')); gst('✅ المعلم مفعّل لكل مستخدمي التطبيق.'); try{ const e=$('#gemKs'); if(e) e.textContent=''; }catch(_){} $('#gemIn').value=''; } else gmsg(r.err==='key'?'المفتاح السري غير صحيح':'لم يُحفظ — حدّث كود الـ Script أولًا (نسخة جديدة).',1); }).catch(()=>gmsg('تعذّر الاتصال',1)); };
  { const pm=(t,bad)=>{ const e=$('#pkMsg'); if(e){ e.textContent=t; e.style.color=bad?'var(--red)':'var(--green)'; } }, ld=()=>adminPost({op:'keystat'}).then(r=>{ const e=$('#pkSt'); if(!r.ok){ if(e) e.textContent='حدّث كود الـ Script أولًا.'; return; } if(e) e.textContent=`المحفوظ: DeepSeek ${r.dsk} · ChatGPT ${r.oai} · Claude ${r.ant}`; ['dsk','oai','ant'].forEach(k=>{ const i=$('#pm_'+k); if(i&&r[k+'m']){ if(![...i.options].some(o=>o.value===r[k+'m'])) i.insertAdjacentHTML('beforeend',`<option value="${esc(r[k+'m'])}">${esc(r[k+'m'])}</option>`); i.value=r[k+'m']; } }); const ra=document.querySelector(`[name=pkAll][value="${r.paidall?1:0}"]`); if(ra) ra.checked=true; const rp=document.querySelector(`[name=pkPrim][value="${r.prim||'gem'}"]`); if(rp) rp.checked=true; try{ localStorage.setItem('ptPrim',r.prim||'gem'); }catch(e){} }).catch(()=>{});
    if(msgUrl()&&$('#pkSave')){ ld();
      $('#pkSave').onclick=()=>{ const body={op:'setkeys'}; let bad=''; ['dsk','oai','ant'].forEach(k=>{ const L=$('#pk_'+k).value.split(/[\s,]+/).map(x=>x.trim()).filter(Boolean); if(L.length){ if(L.some(x=>!(k==='ant'?/^sk-ant-/.test(x):/^sk-/.test(x)))) bad=k; body[k]=[...new Set(L)].join(','); } body[k+'m']=$('#pm_'+k).value.trim(); }); const pa=document.querySelector('[name=pkAll]:checked'); body.paidall=pa&&pa.value==='1'?1:0; const pp=document.querySelector('[name=pkPrim]:checked'); body.prim=pp?pp.value:'gem'; try{ localStorage.setItem('ptPrim',body.prim); }catch(e){}
        if(bad){ pm('مفتاح غير صحيح في '+({dsk:'DeepSeek',oai:'ChatGPT',ant:'Claude'})[bad],1); return; } pm('جارٍ الحفظ…'); adminPost(body).then(r=>{ if(r.ok){ pm(`✅ حُفظت: DeepSeek ${r.dsk} · ChatGPT ${r.oai} · Claude ${r.ant}`); ['dsk','oai','ant'].forEach(k=>$('#pk_'+k).value=''); ld(); } else pm(r.err==='key'?'حدّث كود الـ Script أولًا':'لم يُحفظ',1); }).catch(()=>pm('تعذّر الاتصال',1)); };
      document.querySelectorAll('[data-pd]').forEach(b=>b.onclick=async()=>{ const k=b.dataset.pd, n={dsk:'DeepSeek',oai:'ChatGPT',ant:'Claude'}[k]; if(!(await confirmBox('حذف كل مفاتيح '+n+' المحفوظة؟'))) return; pm('جارٍ الحذف…'); const body={op:'setkeys'}; body[k]=''; adminPost(body).then(r=>{ if(r.ok){ pm('🗑️ حُذفت مفاتيح '+n); ld(); } else pm('لم يُحذف',1); }).catch(()=>pm('تعذّر الاتصال',1)); });
      document.querySelectorAll('[data-pt]').forEach(b=>b.onclick=async()=>{ const k=b.dataset.pt, typed=$('#pk_'+k).value.trim(); if(typed){ if(!(k==='ant'?/^sk-ant-/.test(typed):/^sk-/.test(typed))){ pm('المفتاح غير صحيح: يبدأ بـ '+(k==='ant'?'sk-ant-':'sk-'),1); return; } pm('جارٍ الحفظ ثم التجربة…'); try{ const body={op:'setkeys'}; body[k]=[...new Set(typed.split(/[\s,]+/).filter(Boolean))].join(','); body[k+'m']=$('#pm_'+k).value.trim(); const r0=await adminPost(body); if(!r0.ok){ pm('لم يُحفظ المفتاح',1); return; } $('#pk_'+k).value=''; ld(); }catch(e){ pm('تعذّر الاتصال',1); return; } } pm('جارٍ السؤال…'); adminPost({op:'ptest',p:k}).then(r=>pm(r.ok?'✅ '+r.model+': '+String(r.text).slice(0,120):(r.err==='nokey'?'لا يوجد مفتاح محفوظ لهذه الخدمة':'❌ الرد: '+(r.c||'')+' '+(r.model||'')+'\n'+(r.b||'')),!r.ok)).catch(()=>pm('تعذّر الاتصال',1)); }); } }
  $('#gemTest').onclick=()=>{ gmsg('جارٍ السؤال…'); adminPost({op:'ai',prompt:'قل بجملة واحدة بالعربية: المعلم الذكي جاهز، ثم اكتب Olá!'}).then(r=>{ if(r.ok){ gmsg('✅ '+String(r.text).slice(0,120)); return; } let dg=''; try{ const g=r.diag?JSON.parse(r.diag):null; if(g) dg=`\n🔎 رد Google: ${g.c} على ${g.m}\n${g.b}`; }catch(_){ dg='\n'+r.diag; } gmsg(capFor(r.err)+(r.err==='key'?'':`\n(المفتاح المحفوظ: ${r.haskey?r.kp+'…':'لا يوجد'} · الموديلات: ${(r.models||[]).join('، ')||'—'})`)+dg,1); }).catch(()=>gmsg('تعذّر الاتصال — تأكد من الرابط وأن النشر «إصدار جديد».',1)); };
}
const PK_MODELS={dsk:['deepseek-v4-flash','deepseek-chat','deepseek-reasoner'],oai:['gpt-5-mini','gpt-5-nano','gpt-5','gpt-4.1-mini','gpt-4o-mini'],ant:['claude-haiku-5-5','claude-sonnet-5-5','claude-opus-5-5']};
function alertBox(t){ const m=document.createElement('div'); m.className="modal"; m.innerHTML=`<div class="mbox"><p>${esc(t)}</p><button class="btn wide">حسنًا</button></div>`; document.body.appendChild(m); m.querySelector('button').onclick=()=>m.remove(); }
