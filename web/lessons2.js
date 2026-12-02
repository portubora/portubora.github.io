/* lessons2.js — 📚 صفحة الدروس الجديدة: كارت «أنت الآن في»، الوحدات المكتملة مطويّة، والوحدة الحالية طريق متعرّج
   (أخضر ✓ للمنتهي، أصفر كبير مع لورو للحالي، رمادي بقفل للقادم)، والامتحان كأس، وملاحظات الدروس ظاهرة كما كانت. */
(function(){
const CSS=`
.l2hero{background:#0B6B3A;color:#fff;border-radius:24px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;margin:4px 0 12px}
.l2hero .l2top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.l2hero .l2k{font-size:12px;font-weight:700;opacity:.85}.l2hero .l2t{font-size:17px;font-weight:900;line-height:1.35}
.l2go{border:0;font-family:inherit;background:#F6C21C;color:#17251C;font-weight:900;font-size:12.5px;border-radius:999px;padding:7px 12px;white-space:nowrap;cursor:pointer}
.l2bar{height:10px;border-radius:999px;background:rgba(255,255,255,.2);overflow:hidden}.l2bar i{display:block;height:100%;background:#F6C21C;border-radius:999px}
.l2hero .l2s{font-size:12px;font-weight:700;opacity:.9}
.l2more{background:#fff;border-radius:18px;box-shadow:0 2px 0 #E6E1D3;margin-bottom:12px;overflow:hidden}
.l2more>summary{list-style:none;padding:10px 14px;font-weight:800;font-size:14px;cursor:pointer;display:flex;justify-content:space-between}
.l2more>summary::-webkit-details-marker{display:none}.l2more[open]>summary{border-bottom:1px solid #EEE9DA}
.l2more .card{box-shadow:none;margin:0;border-radius:0}
.l2lvl{margin:14px 4px 6px;font-size:12px;font-weight:800;color:#5E6B62}
.l2u{width:100%;border:0;font-family:inherit;text-align:right;color:#17251C;background:#fff;border-radius:18px;padding:10px 14px;display:flex;align-items:center;gap:10px;box-shadow:0 2px 0 #E6E1D3;margin-bottom:8px;cursor:pointer}
.l2u .l2ic{width:36px;height:36px;border-radius:12px;background:#E3F1E8;display:flex;align-items:center;justify-content:center;font-size:19px;flex:none}
.l2u .l2n{flex:1;font-weight:800;font-size:14px;line-height:1.35}.l2u .l2st{font-size:12px;font-weight:800;color:#0B6B3A;white-space:nowrap}
.l2ar{font-size:15px;color:#5E6B62;font-weight:900;margin-inline-start:4px}
.l2lvh{width:100%;border:0;font-family:inherit;background:#E3F1E8;color:#0B6B3A;border-radius:16px;padding:10px 14px;display:flex;align-items:center;gap:8px;font-weight:900;font-size:14px;margin:12px 0 8px;cursor:pointer;text-align:right}.l2lvh>span:first-child{flex:1}
.l2grp .l2ic{background:#0B6B3A!important;color:#fff;font-size:16px}
.l2u.l2lock{opacity:.6}.l2u.l2lock .l2ic{background:#EEE9DA}.l2u.l2lock .l2st{color:#5E6B62}
.l2u.l2cur{background:#FFF5D1;box-shadow:none;padding:12px 14px}.l2u.l2cur .l2ic{width:48px;height:48px;border-radius:16px;background:#F6C21C;font-size:24px}
.l2u.l2cur .l2n{font-size:16.5px;font-weight:900}.l2u .l2sub{display:block;font-size:12px;font-weight:700;color:#7A5A00}
.l2path{display:flex;flex-direction:column;align-items:center;gap:18px;padding:14px 0 18px}
.l2nw{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;width:150px}
.l2nw.x1{transform:translateX(-52px)}.l2nw.x2{transform:translateX(-86px)}.l2nw.x3{transform:translateX(52px)}.l2nw.x4{transform:translateX(86px)}
.l2nd{width:64px;height:64px;border-radius:50%;border:0;display:flex;align-items:center;justify-content:center;font-family:inherit;font-weight:900;font-size:20px;cursor:pointer;padding:0}
.l2nd.done{background:#0B6B3A;box-shadow:0 5px 0 #08542d;color:#fff}
.l2nd.cur{width:84px;height:84px;background:#F6C21C;box-shadow:0 6px 0 #C99A00,0 0 0 8px rgba(246,194,28,.25)}
.l2nd.open{background:#fff;box-shadow:0 5px 0 #D3CCB8;color:#0B6B3A}
.l2nd.lock{background:#E7E2D3;box-shadow:0 5px 0 #D3CCB8}
.l2nd.ex{border-radius:22px;width:72px;height:72px}.l2nd.ex.done{background:#F6C21C;box-shadow:0 5px 0 #C99A00;color:#17251C;font-size:15px}
.l2lb{font-size:12.5px;font-weight:800;text-align:center;line-height:1.35;color:#17251C}.l2nw.lk .l2lb{color:#9A9380}
.l2stars{font-size:12px;letter-spacing:1px;color:#C99A00}.l2stars span{color:#D8D2C0}
.l2start{border:0;font-family:inherit;background:#17251C;color:#F6C21C;font-weight:900;font-size:13px;border-radius:999px;padding:4px 16px;cursor:pointer}
.l2louro{position:absolute;top:6px;width:70px;height:70px;border-radius:50%;border:3px solid #F6C21C;background:#fff;pointer-events:none}
.l2nw.x0 .l2louro,.l2nw.x3 .l2louro,.l2nw.x4 .l2louro{left:-80px}.l2nw.x1 .l2louro,.l2nw.x2 .l2louro{right:-80px}
`;
function css(){ if(document.getElementById('l2css')) return; const s=document.createElement('style'); s.id='l2css'; s.textContent=CSS; document.head.appendChild(s); }
const OK='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
const LOCK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9A9380" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const PLAY='<svg width="30" height="30" viewBox="0 0 24 24" fill="#17251C" aria-hidden="true"><path d="M16 5v14L5 12z"/></svg>';
const CUP='<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>';
const OPEN={}; // الوحدات التي فتحها المتعلم يدويًا في هذه الجلسة

window.ncList=function(){
  css(); const F=ncFlat(), D=ncDone(), goal=ncGoal(), today=ncToday(), cur=F.findIndex((l,i)=>!D[i]||(l.rev&&!D[i].pass)), lim=ncOpenIdx(F), f=NC_SEX()==='f';
  const M=ncM(), learned=F.filter((_,i)=>D[i]).flatMap(l=>l.items||[]), mem=learned.filter(x=>M[x.p]&&M[x.p].st===3).length;
  const gl=Math.ceil(goal/5), dl=Math.min(today,gl);
  const stOf=(l,i)=>{ const ex=l.rev||l.all; return D[i]&&(!ex||D[i].pass||l.all)?'done':i===cur?'cur':i>lim?'lock':'open'; };
  /* الوحدات */
  const units=[]; F.forEach((l,i)=>{ let u=units[units.length-1]; if(!u||u.ui!==l.ui){ u={ui:l.ui,unit:l.unit,uic:l.uic,idx:[]}; units.push(u); } u.idx.push(i); });
  units.forEach(u=>{ const les=u.idx.filter(i=>!F[i].rev&&!F[i].all); u.tot=les.length; u.dn=les.filter(i=>stOf(F[i],i)==='done').length; u.done=u.idx.every(i=>stOf(F[i],i)==='done'); u.cur=u.idx.includes(cur); u.lock=!u.done&&!u.cur&&u.idx.every(i=>stOf(F[i],i)==='lock'); });
  const cu=units.find(u=>u.cur)||units[units.length-1], done=Object.keys(D).length;
  let html=`<div class="l2hero"><div class="l2top"><div><div class="l2k">${f?'أنتِ':'أنت'} الآن في</div><div class="l2t">الوحدة ${cu.ui+1}: ${esc(cu.unit)}</div></div><button class="l2go" id="l2Go">${f?'اذهبي':'اذهب'} لدرسي</button></div>
    <div class="l2bar"><i style="width:${cu.tot?Math.round(cu.dn/cu.tot*100):0}%"></i></div><div class="l2s">${cu.dn} من ${cu.tot} ${cu.tot===1?'درس':'دروس'} · ${done} ${f?'أنهيتِها':'أنهيتها'} في الكورس · اليوم ${dl} من ${gl}</div></div>`;
  /* 🎯 هدفي اليومي والتدريب — ظاهر كما كان */
  html+=`<div class="card"><div class="rowsb"><b>🎯 هدفي اليومي</b><span class="small">${f?'👩':'👨'} <button class="link" id="ncSx">تغيير الصيغة</button></span></div>
  <div class="ncgoal">${[5,10,15,20].map(g=>`<button class="pchip${g===goal?' on':''}" data-g="${g}">${g} دقائق</button>`).join('')}</div>
  <div class="ncbar"><i style="width:${Math.round(dl/gl*100)}%"></i></div><div class="small center">${dl>=gl?'🎉 أنجزت هدف اليوم! يمكنك المتابعة أكثر.':`اليوم: ${dl} من ${gl} ${gl===1?'درس':'دروس'}`} · 🔥 ${ncStreakDays()} ${ncStreakDays()===1?'يوم':'أيام'} متتالية</div>
  <button class="btn wide" id="ncGoS" style="margin-top:8px">${dl>=gl?'➕ درس إضافي':dl?'▶️ أكمل جلسة اليوم':'▶️ ابدأ جلسة اليوم'}</button>
  <div class="ncmem">✅ محفوظة: <b>${mem}</b> · ⏳ في التثبيت: <b>${learned.length-mem}</b></div></div>
  ${learned.length?(()=>{ const wk=ncWeak(F).length, ch=ncChal(), dd=ncDay(), cv=Math.min(ch.n,ch.v(dd)), msgs=wk?[`${wk} ${wk>10?'كلمة تحتاج':'كلمات تحتاج'} إلى قليل من التقوية 💪`,'كلماتك يمكن أن تصبح أقوى!','دقيقتان من التدريب = كلمات لا تُنسى ✨']:['كل كلماتك قوية! حافظ عليها بتدريب سريع 🌟'];
    return `<div class="card ncprac"><div class="rowsb"><b>💪 تدرّب</b><span class="ncst2">⭐ ${ncStars()}</span></div><div>${msgs[todayN()%msgs.length]}</div><div class="row2" style="margin-top:8px"><button class="btn" id="ncPgo">تدرّب الآن</button><button class="btn sec" id="ncWgo">قوّة كلماتي</button></div>
      <div class="ncchal">${dd.got[ch.id]?'✅':'🎯'} <b>تحدي اليوم:</b> ${ch.t} <span class="small">(${cv}/${ch.n}) · +15 ⭐</span><div class="ncbar"><i style="width:${Math.round(cv/ch.n*100)}%"></i></div></div></div>`; })():''}`;
  /* المستويات ← الوحدات ← الدروس، كلها تُفتح وتُطوى في مكانها بلا قفز */
  const pathHtml=u=>{ let h='<div class="l2path">', k=0; u.idx.forEach(i=>{ const l=F[i], ex=l.rev||l.all, st=stOf(l,i), x=[0,1,2,1,0,3,4,3][(k++)%8];
      const chip=(!ex&&typeof noteChip==='function')?noteChip(l.ui,100+l.li):'';
      const ic=st==='done'?(ex?`${D[i].score||100}%`:OK):st==='lock'?(ex?CUP:LOCK):st==='cur'?(ex?CUP:PLAY):(ex?CUP:esc(String(l.li+1)));
      const stars=st==='done'&&!ex?`<div class="l2stars">${'★'.repeat(D[i].s||1)}<span>${'★'.repeat(3-(D[i].s||1))}</span></div>`:'';
      h+=`<div class="l2nw x${x} ${st==='lock'?'lk':''}">${st==='cur'?'<img class="l2louro" src="wimg/ui_louro.webp" alt="">':''}<button class="l2nd ${st}${ex?' ex':''}" data-n="${i}" aria-label="${esc(l.t)}">${ic}</button><div class="l2lb">${esc(l.t)}</div>${stars}${chip}${st==='cur'?`<button class="l2start" data-n="${i}">ابدأ</button>`:''}</div>`; });
    return h+'</div>'; };
  window.__l2path=ui=>pathHtml(units.find(u=>u.ui===ui));
  const unitRow=u=>{ const open=u.cur; if(u.cur) return `<div class="l2ub"><div class="l2u l2cur"><span class="l2ic">${u.uic}</span><span class="l2n">الوحدة ${u.ui+1}: ${esc(u.unit)}<span class="l2sub">${u.dn} من ${u.tot} ${u.tot===1?'درس':'دروس'}</span></span></div><div class="l2body">${pathHtml(u)}</div></div>`; return `<div class="l2ub"><button class="l2u ${u.lock?'l2lock':''}" data-u="${u.ui}" aria-expanded="false"><span class="l2ic">${u.uic}</span><span class="l2n">الوحدة ${u.ui+1}: ${esc(u.unit)}${u.cur?`<span class="l2sub">${u.dn} من ${u.tot} ${u.tot===1?'درس':'دروس'}</span>`:''}</span><span class="l2st">${u.done?'✓':u.lock?'🔒':`${u.dn}/${u.tot}`}</span><span class="l2ar">${open?'⌃':'⌄'}</span></button><div class="l2body" ${open?'':'hidden'}>${open?pathHtml(u):''}</div></div>`; };
  const levels=[]; units.forEach(u=>{ const LV=(typeof LVR!=='undefined')?LVR.filter(r=>r[0]<=u.ui).pop():null; let g=levels[levels.length-1]; if(!g||g.LV!==LV){ g={LV,us:[]}; levels.push(g); } g.us.push(u); });
  levels.forEach(g=>{ const hasCur=g.us.some(u=>u.cur), allDone=g.us.every(u=>u.done), dn=g.us.filter(u=>u.done).length;
    const prev=g.us.filter(u=>u.done&&!u.cur), rest=g.us.filter(u=>!(u.done&&!u.cur));
    let body='';
    if(prev.length) body+=`<div class="l2ub"><button class="l2u l2grp" data-tg="1" aria-expanded="false"><span class="l2ic">✓</span><span class="l2n">الوحدات السابقة (${prev.length})</span><span class="l2ar">⌄</span></button><div class="l2body" hidden>${prev.map(unitRow).join('')}</div></div>`;
    body+=rest.map(unitRow).join('');
    const name=g.LV?`${g.LV[2]} · ${g.LV[3]}`:'الدروس';
    html+=`<div class="l2ub l2lv"><button class="l2lvh" data-tg="1" aria-expanded="${hasCur}"><span>${esc(name)}</span><span class="small">${allDone?'✓ مكتمل':`${dn}/${g.us.length} وحدة`}</span><span class="l2ar">${hasCur?'⌃':'⌄'}</span></button><div class="l2body" ${hasCur?'':'hidden'}>${body}</div></div>`; });
  shell('path','📚 الدروس',html);
  const bindN=r=>r.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{ const n=+b.dataset.n; if(n>lim&&!(typeof trOwnerSafe==='function'&&trOwnerSafe())){ toastMini('🔒 يُفتح بعد اجتياز الامتحان السابق'); return; } go('newc-'+n); }); const bindTg=r=>{}; bindN(document);
  /* فتح/طيّ في المكان نفسه — بلا إعادة رسم ولا تمرير */
  document.querySelectorAll('[data-u],[data-tg]').forEach(b=>b.onclick=()=>{ const wrap=b.parentElement, body=wrap&&wrap.querySelector(':scope>.l2body'); if(!body) return;
    if(b.dataset.u!==undefined&&!body.innerHTML){ body.innerHTML=window.__l2path(+b.dataset.u); bindN(body); bindTg(body); }
    const open=body.hidden; body.hidden=!open; b.setAttribute('aria-expanded',open); const ar=b.querySelector(':scope>.l2ar'); if(ar) ar.textContent=open?'⌃':'⌄'; });
  document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{ curP().ncGoal=+b.dataset.g; persist(); ncList(); });
  const pg=$('#ncPgo'); if(pg) pg.onclick=()=>go('newc-p'); const wg=$('#ncWgo'); if(wg) wg.onclick=()=>go('newc-w');
  const sx=$('#ncSx'); if(sx) sx.onclick=()=>{ STATE.settings.sex=''; persist(); go('newc-0'); };
  const toCur=sm=>{ const c=document.querySelector('.l2nd.cur'); if(c) c.scrollIntoView({block:'center',behavior:sm?'smooth':'auto'}); };
  const gs=$('#ncGoS'); if(gs) gs.onclick=()=>go('newc-'+Math.max(0,cur));
  $('#l2Go').onclick=()=>toCur(1); /* بلا تمرير تلقائي عند فتح الصفحة: تبقى حيث هي */
};
})();
