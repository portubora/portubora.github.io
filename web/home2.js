/* home2.js — 🏠 الرئيسية الجديدة (مشهد لورو + خطة اليوم + زر «تابع» + ركن سريع + اختصاراتي + جملة اليوم)
   كل النص فصحى بسيطة، باسم المتعلم ومذكر/مؤنث حسب اختياره. */
(function(){
const CSS=`
.h2hero{position:relative;background:#0B6B3A;border-radius:28px;padding:16px;color:#fff;display:flex;gap:12px;align-items:center;overflow:hidden;margin:4px 0 14px}
.h2hero:before{content:'';position:absolute;left:-40px;bottom:-60px;width:180px;height:180px;border-radius:50%;background:#0E7C44}
.h2hero img{position:relative;width:104px;height:104px;border-radius:50%;border:4px solid #F6C21C;flex:none;background:#fff}
.h2hero .h2_bx{position:relative;display:flex;flex-direction:column;gap:6px;min-width:0}
.h2bub{background:#fff;color:#17251C;border-radius:16px 16px 4px 16px;padding:8px 12px;line-height:1.5}
.h2bub .h2_g{font-weight:900;font-size:17px;color:#0B6B3A}
.h2bub .h2_l{font-weight:700;font-size:14px}
.h2hero .h2s{font-size:12px;opacity:.9;font-weight:600}
.h2plan{background:#fff;border-radius:24px;padding:14px 16px;display:flex;align-items:center;gap:14px;box-shadow:0 2px 0 #E6E1D3;margin-bottom:14px}
.h2ring{position:relative;width:92px;height:92px;flex:none}
.h2ring .h2_c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.h2ring b{font-weight:900;font-size:24px;line-height:1}.h2ring span{font-size:11px;font-weight:700;color:#5E6B62}
.h2rows{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}
.h2row{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;background:none;border:0;padding:4px 0;font-family:inherit;color:#17251C;text-align:right;cursor:pointer}
.h2row .h2_d{width:18px;height:18px;border-radius:50%;flex:none;box-sizing:border-box;display:flex;align-items:center;justify-content:center}
.h2row.h2ok .h2_d{background:#0B6B3A}.h2row.h2ok{color:#5E6B62}
.h2row.h2nx .h2_d{border:3px solid #F6C21C}.h2row .h2_d.h2_o{border:3px solid #D8D2C0}
.h2row .h2_tag{margin-inline-start:auto;font-size:11px;background:#FFF5D1;color:#7A5A00;border-radius:999px;padding:1px 8px}
.h2cta{width:100%;border:0;font-family:inherit;display:flex;align-items:center;justify-content:space-between;background:#F6C21C;color:#17251C;border-radius:22px;padding:14px 18px;box-shadow:0 5px 0 #C99A00;margin-bottom:6px;cursor:pointer;text-align:right}
.h2cta .h2_t1{display:block;font-size:12px;font-weight:700;color:#5C4600}.h2cta .h2_t2{display:block;font-size:19px;font-weight:900}
.h2cta .h2_pl{width:48px;height:48px;border-radius:50%;background:#17251C;display:flex;align-items:center;justify-content:center;flex:none}
.h2cta:active{transform:translateY(3px);box-shadow:0 2px 0 #C99A00}
.h2h{margin:16px 2px 8px;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:space-between}
.h2qk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.h2qk::-webkit-scrollbar{display:none}
.h2q{min-width:0;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:4px;border:0;font-family:inherit;text-align:right;cursor:pointer;background:#fff;color:#17251C;box-shadow:0 2px 0 #E6E1D3}
.h2q .h2_k{font-size:11px;font-weight:700;color:#5E6B62}.h2q.h2bl{background:#1E3A8A;color:#fff;box-shadow:none}.h2q.h2bl .h2_k{color:#C9D5F5}
.h2q .h2w{font-size:16px;font-weight:900;overflow-wrap:anywhere}
.h2sc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.h2t{color:#17251C;background:#fff;border:0;border-radius:18px;padding:10px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;box-shadow:0 2px 0 #E6E1D3;font-size:11.5px;font-weight:800;line-height:1.3;font-family:inherit;cursor:pointer;min-height:78px}
.h2t .h2_i{width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;background:#E3F1E8}
.h2t:nth-child(4n+2) .h2_i{background:#FFF5D1}.h2t:nth-child(4n+3) .h2_i{background:#E4EAF8}.h2t:nth-child(4n+4) .h2_i{background:#F4E6EE}
.h2ex{background:#fff;border-radius:20px;padding:12px 14px;display:flex;align-items:center;gap:12px;box-shadow:0 2px 0 #E6E1D3;margin-top:16px}
.h2ex .h2_sp{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:#0B6B3A;display:flex;align-items:center;justify-content:center;cursor:pointer}
.h2ex .h2_x{flex:1;display:flex;flex-direction:column;gap:2px;line-height:1.45;min-width:0}
.h2ex .h2_p{font-weight:900;font-size:16px;color:#0B6B3A}.h2ex .h2_r{font-size:12px;color:#5E6B62;font-weight:700}.h2ex .h2_m{font-weight:800;font-size:13.5px}
`;
function css(){ if(document.getElementById('h2css')) return; const s=document.createElement('style'); s.id='h2css'; s.textContent=CSS; document.head.appendChild(s); }
const CHECK='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
const SPK='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6"/></svg>';
const PLAY='<svg width="22" height="22" viewBox="0 0 24 24" fill="#F6C21C" aria-hidden="true"><path d="M16 5v14L5 12z"/></svg>';

/* خطة اليوم: نفس صفوف «📋 خطة اليوم» (ونستدعي ncPlanHtml لتمنح نجوم إكمال الخطة كما كانت) */
function planRows(){ try{ ncPlanHtml(); }catch(e){}
  const F=ncFlat(), D=ncDone(), p=curP(), t=todayN(), M=ncM();
  const cur=F.findIndex((l,i)=>!D[i]||(l.rev&&!D[i].pass)), i=cur<0?F.length-1:cur, has=F.slice(0,i).flatMap(l=>l.items||[]).filter(it=>M[it.p]).length, gl=Math.ceil(ncGoal()/5), lt=ncToday(), ch=ncChal(), dd=ncDay();
  const rows=[]; if(has>=12) rows.push({id:'daily',t:'تمرين اليوم',ok:p.ncDP===t,go:'newc-'+i});
  if(has>=12) rows.push({id:'weak',t:'نقاط ضعفي',ok:p.ncWK===t,go:'newc-k'});
  rows.push({id:'lesson',t:gl>1?`الدرس الجديد (${Math.min(lt,gl)} من ${gl})`:'الدرس الجديد',ok:lt>=gl,go:'newc-'+i});
  rows.push({id:'chal',t:'تحدي اليوم',ok:!!dd.got[ch.id],go:'newc',sub:ch.t});
  return {rows,i,L:F[i],gl,lt}; }

function streak(){ const s=curP().ncSt||{}; const t=todayN(); return s.last>=t-1?(s.n||0):0; }
function gr(){ const h=new Date().getHours(); return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'; }
function nWord(n,one,two,many){ return n===1?one:n===2?two:n+' '+many; }

/* كلمة اليوم من الدروس التي أنهاها المتعلم في المنهج الجديد */
function word(){ try{ const F=ncFlat(), D=ncDone(); const pool=F.filter((l,i)=>D[i]&&!l.rev&&!l.all).flatMap(l=>l.items||[]).filter(it=>it.k==='w'&&String(it.p).split(' ').length<=3&&!/[\/…]/.test(it.p)&&it.m);
  if(pool.length) return pool[((todayN()*7)%pool.length+pool.length)%pool.length]; }catch(e){} try{ return wordOfDay(); }catch(e){ return null; } }

window.homePage=function(){
  css(); const p=curP(), f=(typeof NC_SEX==='function'&&NC_SEX()==='f'), name=displayName();
  const P=planRows(), done=P.rows.filter(r=>r.ok).length, tot=P.rows.length, next=P.rows.find(r=>!r.ok), st=streak();
  const lessonsLeft=Math.max(0,P.gl-P.lt);
  let line;
  if(!next) line=f?`أحسنتِ يا ${name}! أكملتِ خطة اليوم.`:`أحسنت يا ${name}! أكملت خطة اليوم.`;
  else if(done===0) line=f?`${name}، لنبدأ خطة اليوم معًا.`:`${name}، لنبدأ خطة اليوم معًا.`;
  else if(next.id==='lesson'&&lessonsLeft>0) line=`${name}، ${f?'بقي لكِ':'بقي لك'} ${nWord(lessonsLeft,'درس واحد','درسان','دروس')} ${f?'لتُكملي':'لتُكمل'} خطة اليوم.`;
  else { const k=tot-done; line=`${name}، ${f?'بقي لكِ':'بقي لك'} ${nWord(k,'مهمة واحدة','مهمتان','مهام')} ${f?'لتُكملي':'لتُكمل'} خطة اليوم.`; }
  const g=next?gr():(new Date().getHours()<18?'Parabéns!':'Parabéns! Boa noite');
  const sub=st>1?`لورو ${f?'سعيد بكِ':'سعيد بك'} — ${nWord(st,'يوم','يومان','أيام')} متتالية`:(st===1?'اليوم الأول في سلسلتك — عُد غدًا لتكبر':(f?'ابدئي سلسلة أيامك اليوم':'ابدأ سلسلة أيامك اليوم'));
  /* الحلقة: الأخضر للمنجز */
  const C=2*Math.PI*38, frac=tot?done/tot:0;
  const ring=`<div class="h2ring"><svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="38" fill="none" stroke="#EEE9DA" stroke-width="10"/>${frac>0?`<circle cx="46" cy="46" r="38" fill="none" stroke="#0B6B3A" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(C*frac).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 46 46)"/>`:''}</svg><div class="h2_c"><b>${done}/${tot}</b><span>خطة اليوم</span></div></div>`;
  const rows=P.rows.map(r=>`<button class="h2row ${r.ok?'h2ok':(r===next?'h2nx':'')}" data-go="${r.go}"><span class="h2_d ${!r.ok&&r!==next?'h2_o':''}">${r.ok?CHECK:''}</span><span>${esc(r.t)}</span>${r===next?'<span class="h2_tag">التالي</span>':''}</button>`).join('');
  /* زر «تابع» */
  const L=P.L||{}, unitN=(L.ui||0)+1;
  const cta=next?(next.id==='lesson'?{t1:`${f?'تابعي':'تابع'} من حيث توقفت · الوحدة ${unitN}`,t2:`الدرس: ${L.t||''}`,go:next.go}
     :next.id==='daily'?{t1:`${f?'ابدئي':'ابدأ'} بتمرين اليوم (5–10 دقائق)`,t2:'تمرين اليوم',go:next.go}
     :next.id==='weak'?{t1:'تمارين على أخطائك',t2:'نقاط ضعفي',go:next.go}
     :{t1:'تحدي اليوم',t2:next.sub||'تحدي اليوم',go:next.go})
     :{t1:f?'أكملتِ الخطة — هل تريدين المزيد؟':'أكملت الخطة — هل تريد المزيد؟',t2:`درس إضافي: ${L.t||''}`,go:'newc-'+P.i};
  /* ركن سريع */
  const w=word(); const wp=w?(typeof WA==='function'?WA(w.p):w.p):'';
  const quick=`${w?`<button class="h2q" data-say="${esc(wp)}"><span class="h2_k">كلمة اليوم 🔊</span><span class="h2w" dir="ltr" style="text-align:right;color:#0B6B3A">${esc(wp)}</span><span style="font-size:12px;font-weight:600">${esc(w.m)}</span></button>`:''}
    <button class="h2q" data-go="pod"><span class="h2_k">بودكاست اليوم</span><span style="font-size:13.5px;font-weight:800;line-height:1.35">حلقة من كلماتك</span><span style="font-size:12px;font-weight:700;color:#0B6B3A">استمع ▸</span></button>
    <button class="h2q" data-go="newc-w"><span class="h2_k">كلماتي</span><span style="font-size:13.5px;font-weight:800">${(()=>{ try{ return Object.keys(ncM()).length; }catch(e){ return 0; } })()} كلمة</span><span style="font-size:12px;font-weight:700;color:#0B6B3A">راجعها ▸</span></button>`;
  /* اختصاراتي: 7 يختارها + «كل الأدوات» = 8 (4 أعمدة × صفان) */
  /* دائمًا 8 مربعات: اختيارات المتعلم (حتى 7) تُكمَّل من الافتراضية، ثم «كل الأدوات» */
  let sc=[]; try{ const mine=myShortcuts(), all=mine.concat(SC_DEF.filter(h=>!mine.includes(h))).concat(TOOLS.map(t=>t[0]).filter(h=>h!=='ncadm'&&!mine.includes(h)&&!SC_DEF.includes(h))); sc=[...new Set(all)].slice(0,7).map(h=>TOOLS.find(t=>t[0]===h)).filter(Boolean); }catch(e){}
  const tiles=sc.map(([h,i,t])=>`<button class="h2t" data-go="${h}"><span class="h2_i">${i}</span><span>${esc(t)}</span></button>`).join('')+`<button class="h2t" data-go="tools"><span class="h2_i">🧰</span><span>كل الأدوات</span></button>`;
  /* جملة اليوم / رسالة: صندوق بسيط بلا وصف — الجملة وصوتها ومعناها */
  let ex=''; try{ const m=currentMsg(); if(m&&(m.pt||m.ar)) ex=`<div class="h2ex" id="msgc">${m.pt?`<button class="h2_sp" data-say="${esc(m.pt)}" aria-label="استمع">${SPK}</button>`:''}<div class="h2_x">${m.pt?`<b class="h2_p pt" dir="ltr">${esc(m.pt)}</b>`:''}${m.r?`<span class="h2_r">${esc(m.r)}</span>`:''}${m.ar?`<span class="h2_m">${esc(m.ar)}</span>`:''}${m.link?`<a class="link" href="${esc(m.link)}" target="_blank" rel="noopener">${esc(m.linkText||'افتح')}</a>`:''}</div></div>`; }catch(e){}
  let th=''; try{ th=(typeof famHomeCard==='function'?famHomeCard():'')||(typeof cultHomeCard==='function'?cultHomeCard():'')||(typeof trapHomeCard==='function'?trapHomeCard():'')||(typeof slangHomeCard==='function'?slangHomeCard():''); }catch(e){}
  const askPl=p.ncAskPl&&!Object.values(ncDone()).some(r=>r&&!r.placed);
  shell('home','PortuBora 🇧🇷',`
  ${askPl?`<div class="card ncnew" id="ncPl"><b>🎯 حدّد مستواك قبل أن تبدأ</b><div class="small">إن كنت تعرف شيئًا من البرتغالية، فأسئلة قصيرة (من 3 إلى 10 دقائق) تفتح لك الوحدات المناسبة حتى لا تبدأ من الصفر. هذا ليس درسًا.</div><div class="row2" style="margin-top:8px"><button class="btn" id="ncPlGo">ابدأ اختبار المستوى</button><button class="btn sec" id="ncPlNo">أبدأ من الأول</button></div></div>`:''}
  ${typeof ncNewHtml==='function'?ncNewHtml():''}
  <div class="h2hero"><img src="wimg/ui_louro.webp" alt="لورو"><div class="h2_bx"><div class="h2bub"><div class="h2_g" dir="ltr" style="text-align:right">${esc(g)}</div><div class="h2_l">${esc(line)}</div></div><div class="h2s">${esc(sub)}</div></div></div>
  <div class="h2plan">${ring}<div class="h2rows">${rows}</div></div>
  <button class="h2cta" id="contBtn" data-go="${cta.go}"><span><span class="h2_t1">${esc(cta.t1)}</span><span class="h2_t2">${esc(cta.t2)}</span></span><span class="h2_pl">${PLAY}</span></button>
  <div class="h2h"><span>ركن سريع</span></div><div class="h2qk">${quick}</div>
  ${th}
  <div class="h2h"><span>اختصاراتي</span><button class="pchip" id="scEdit">تعديل</button></div><div class="h2sc">${tiles}</div>
  ${ex}
  ${IS_APP?'':`<div class="card note small" style="margin-top:14px">🎧 لصوت أوضح افتح الكورس في Chrome أو نزّل تطبيق الأندرويد.</div>`}
  <div class="sig"><b dir="ltr">PortuBora 🇧🇷</b> · بورتوبورا<br><small dir="ltr">AI-Powered Learning</small><br>«مَن عرف لغة قومٍ أمِنَ مكرهم»</div>`);
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  document.querySelectorAll('.h2q[data-say],.h2ex [data-say]').forEach(b=>b.onclick=()=>{ try{ speak(b.dataset.say); }catch(e){} });
  { const se=$('#scEdit'); if(se) se.onclick=()=>editShortcuts(homePage); }
  { const g1=$('#ncPlGo'), g2=$('#ncPlNo'); if(g1) g1.onclick=()=>go('placement'); if(g2) g2.onclick=()=>{ p.ncAskPl=0; persist(); homePage(); }; }
  try{ const sn=$('#trSn'); if(sn) sn.onclick=()=>{ curP().trapSnooze=Date.now()+3*864e5; persist(); $('#trHome').remove(); }; const ss=$('#slSn'); if(ss) ss.onclick=()=>{ curP().slSnooze=Date.now()+3*864e5; persist(); $('#slHome').remove(); }; }catch(e){}
  try{ bindMsgCard(); fetchRemoteMsg(); }catch(e){} try{ checkBadges(); }catch(e){} try{ achChecks(); achShow(); }catch(e){} try{ bugHome(); }catch(e){}
  try{ ncMigrate(); }catch(e){}
};
})();
