/* kids.js — 🧒 PortuBora للصغار
   ملف الطفل يفتح على عالمه فقط (باقي البرنامج مخفي)، والخروج بضغطة طويلة (3 ثوانٍ) على لورو ثم زر تأكيد.
   الأنشطة: 👀 تعرّف · 🎧 اسمع والمس · 🃏 الذاكرة · 🗣️ قل مثلي · 📖 الحكاية — كل نشاط نجمة، والوحدة كاملة = ملصق.
   البرتغالية تتكرر بالصوت والصورة، والعربي يُسمع فقط للكلمات التي ليس لها صورة واضحة. */
function kidIs(p){ p=p||curP(); return !!(p&&p.kid); }
function kidOld(){ return (curP().kid||{}).age>=8; }
function kidHash(s){ let h=5381; s='pb-kid:'+String(s); for(let i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return 'h'+(h>>>0).toString(36); }
function kImg(v,cls){ v=String(v||''); let src, fb=''; if(v.startsWith('w:')) src='wimg/'+v.slice(2)+'.webp'; else if(v.startsWith('k:')) src='kimg/'+v.slice(2)+'.webp'; else { const n='kimg/'+[...v].map(c=>c.codePointAt(0)).filter(c=>c!==0xfe0f).map(c=>c.toString(16)).join('-'); src=n+'.svg'; fb=` onerror="this.onerror=null;this.src='${n}.webp'"`; }
  const an=/\b(big|big2)\b/.test(cls||'')?' ka-'+kAnim(v):''; return `<img class="${cls||'kimg'}${an}" src="${src}"${fb} alt="" draggable="false">`; }
/* حركة بسيطة تناسب كل كلمة: اليد تلوّح، القطة تقفز مرتين، الكلب يحرّك رأسه، التفاحة تنط وتتمايل… */
const KA_MAP={wave:'👋🙋',hop:'🐱🐰🐸🐭😺🦘🤸🏃',nod:'🐶🐮🐴🦁🐘🦒🐒🦛🐊🦓🦭👦👧👨👩👴👵👶🙂👩‍🏫',bounce:'🍎🍌🍊🍇🍉🍞🥚🎂🧃🥛🍚🧀🥝🍍☕🍬💧🥤🍽️🎒🧸⚽🎲',drive:'🚗🚌🚲🚆🏍️',fly:'✈️🐦🦋🦆🐔🪁',swim:'🐟🐢⛵🚢',spin:'☀️⭐',fall:'🌅🌧️☁️🌬️🌙🌈',pulse:'😊😢😠😴😨😋🤒🥶🥵❤️🩷👍👌🙅🥺🤗🤔',shake:'👕👖👗👟🧢🧦🧥'};
function kAnim(v){ if(/^k:/.test(v)) return 'pop'; const e=v.replace(/\ufe0f/g,''); for(const k in KA_MAP){ if(KA_MAP[k].replace(/\ufe0f/g,'').includes(e)&&e) return k; } return 'wobble'; }
function kReplay(root){ (root||document).querySelectorAll('img[class*="ka-"]').forEach(im=>{ const c=[...im.classList].find(x=>x.startsWith('ka-')); im.classList.remove(c); void im.offsetWidth; im.classList.add(c); }); }
function kidSt(){ const p=curP(); p.kidU=p.kidU||{}; p.kidS=p.kidS||[]; return p; }
function kidCheer(ok){ try{ ok?sfxWin():0; }catch(e){} }
function kidLouro(mood,size){ try{ return charSvg('louro',mood||'happy',size||70); }catch(e){ return kImg('🦜','kimg sm'); } }

/* الإطار: بدون قائمة سفلية، ولورو فوق — ضغطة طويلة عليه = خروج الوالدين */
/* ===== المستوى 1: كل وحدة مقسّمة لدروس صغيرة (4 كلمات)، والكلمة تُقدَّم بالعربي ثم بالبرتغالي ===== */
const KID_N=4;
function kidLs(U){ const L=[]; for(let i=0;i<U.w.length;i+=KID_N) L.push(U.w.slice(i,i+KID_N)); if(L.length>1&&L[L.length-1].length<3){ const x=L.pop(); L[L.length-1]=L[L.length-1].concat(x); } return L; }
const KID_ACT=[['learn','👀','تعرّف'],['tap','🎧','اسمع والمس'],['mem','🃏','الذاكرة'],['say','🗣️','قل مثلي']];
function kidLR(u,l){ const p=kidSt(), id=KID_U[u].id; p.kidL=p.kidL||{}; const o=p.kidL[id]=p.kidL[id]||{}; return o[l]=o[l]||{}; }
function kidLStars(u,l){ const r=((kidSt().kidL||{})[KID_U[u].id]||{})[l]||{}; return KID_ACT.filter(a=>r[a[0]]).length; }
function kidUDone(u){ const n=kidLs(KID_U[u]).length; let d=0; for(let l=0;l<n;l++) if(kidLStars(u,l)>=3) d++; return d; }
function kidUFull(u){ return kidUDone(u)===kidLs(KID_U[u]).length&&!!(kidSt().kidU[KID_U[u].id]||{}).story; }
function kidStars(u){ let s=0; const n=kidLs(KID_U[u]).length; for(let l=0;l<n;l++) s+=kidLStars(u,l); return s+((kidSt().kidU[KID_U[u].id]||{}).story?1:0); }
function kidTotal(){ let n=0; KID_U.forEach((_,i)=>n+=kidStars(i)); try{ KID_L2.forEach((_,i)=>n+=kidL2Stars(i)); n+=Object.keys(curP().kidL3||{}).length+Object.keys(curP().kidL4||{}).length; }catch(e){} return n; }
/* الصوت: عربي ← برتغالي (بطيء) ← برتغالي. بدون صوت عربي: البرتغالي فقط والعربي مكتوب كبيرًا على الشاشة */
function kidSay(pt,ar,cb){ const Q=[{id:'kq1',l:'pt',t:pt,p:700,r:.7},{id:'kq2',l:'pt',t:pt,p:100,r:.9}];
  if(window.AndroidApp&&AndroidApp.podPlay){ try{ AndroidApp.podPlay(JSON.stringify(Q)); return; }catch(e){} } speak(pt); }
function kidSayAr(ar,pt){ kidSay(pt,ar); }
function kidRoute(h){ if(!kidIs()){ document.body.classList.remove('kidmode'); return false; } let m;
  if((m=/^#kid-u(\d+)$/.exec(h))) return kidUnit(+m[1]), true;
  if((m=/^#kid-u(\d+)-story$/.exec(h))) return kidStory(+m[1]), true;
  if((m=/^#kid-u(\d+)-(\d+)$/.exec(h))) return kidLesson(+m[1],+m[2]), true;
  if((m=/^#kid-u(\d+)-(\d+)-(\w+)$/.exec(h))) return kidAct(+m[1],+m[2],m[3]), true;
  if(h==='#kid-album') return kidAlbum(), true;
  return kidHome(), true; }
function kidHome(){ window.KID_LV_I=0; go('kid'); }
function kidUnit(u){ const U=KID_U[u]; if(!U) return go('kid'); const Ls=kidLs(U), st=(kidSt().kidU[U.id]||{}).story;
  const own=kidOwn(); const B=kidShell(U.e+' '+U.t,`<div class="kdacts">${Ls.map((W,l)=>{ const s=kidLStars(u,l), op=own||l===0||kidLStars(u,l-1)>=4; return `<button class="kdles ${s>=3?'on':''}" ${op?`data-l="${l}"`:'disabled'}><b>الدرس ${l+1}</b><span class="kdmini">${W.map(w=>kImg(w[1],'kimg xs')).join('')}</span><i>${'★'.repeat(s)}${'☆'.repeat(4-s)}</i></button>`; }).join('')}
    <button class="kdles ${st?'on':''}" id="kdSt" ${own||kidUDone(u)===Ls.length?'':'disabled'}><b>📖 الحكاية</b><span class="small">بعد الدروس</span><i>${st?'⭐':''}</i></button></div>`,'kid');
  B.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>go('kid-u'+u+'-'+b.dataset.l)); $('#kdSt').onclick=()=>go('kid-u'+u+'-story'); }
function kidLesson(u,l){ const U=KID_U[u], W=kidLs(U)[l]; if(!W) return go('kid-u'+u); const r=kidLR(u,l);
  const own=kidOwn(), nx=KID_ACT.find(a=>!r[a[0]]);
  const B=kidShell(U.e+' '+U.t+' · '+(l+1),`<div class="kdmini big">${W.map(w=>`<span>${kImg(kL3(w[1],U),'kimg sm')}<small>${U.abc?esc(w[6]):esc(w[2])}</small></span>`).join('')}</div>
    ${nx?`<button class="kdbig" id="kdGo">▶️ ${r.learn?'أكمل':'ابدأ'}: ${nx[1]} ${nx[2]}</button>`:''}
    <div class="kdacts" style="margin-top:10px">${KID_ACT.map(([k,i,t],j)=>{ const op=own||j===0||r[KID_ACT[j-1][0]]; return `<button class="kdact ${r[k]?'on':''}" ${op?`data-a="${k}"`:'disabled'}><span>${op?i:'🔒'}</span><b>${t}</b><i>${r[k]?'⭐':''}</i></button>`; }).join('')}</div>`,'kid-u'+u);
  B.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>go('kid-u'+u+'-'+l+'-'+b.dataset.a)); const g=$('#kdGo'); if(g) g.onclick=()=>go('kid-u'+u+'-'+l+'-'+nx[0]); }
function kidOwn(){ try{ return ownerBypass(); }catch(e){ return false; } }
function kidStickerFor(u){ const p=kidSt(), r=p.kidU[KID_U[u].id]=p.kidU[KID_U[u].id]||{}; if(!r.st&&kidUFull(u)){ r.st=kidSticker(); persist(); return r.st; } return null; }
function kidWin(u,l,k,msg){ const r=kidLR(u,l); r[k]=1; const p=kidSt(); p.kidD=todayN(); persist(); const st=kidStickerFor(u); kidCheer(1);
  const Ls=kidLs(KID_U[u]), i=KID_ACT.findIndex(a=>a[0]===k), nx=KID_ACT[i+1];
  kidShell(KID_U[u].e+' '+KID_U[u].t,`<div class="kdwin">${kidLouro('party',150)}<h2>${msg||'أحسنت! ⭐'}</h2>${st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''}
    <button class="kdbig" id="kdNx">${nx?nx[1]+' '+nx[2]+' ←':l<Ls.length-1?'الدرس التالي ←':'📖 الحكاية ←'}</button><button class="kdbig sec" id="kdU">🏠 الدرس</button></div>`,'kid-u'+u);
  $('#kdNx').onclick=()=>nx?go('kid-u'+u+'-'+l+'-'+nx[0]):l<Ls.length-1?go('kid-u'+u+'-'+(l+1)):go('kid-u'+u+'-story'); $('#kdU').onclick=()=>go('kid-u'+u+'-'+l);
  try{ kidSay(['Muito bem!','Parabéns!','Isso aí!'][Math.floor(Math.random()*3)],'أحسنت!'); }catch(e){} }
function kidPick(a,n){ return shuffle(a.slice()).slice(0,n); }
function kidAsk(U,w){ return U.cmd?'Mostre '+w[0]+'!':/^(o|a) /.test(w[0])?'Cadê '+w[0]+'?':w[0]; }
function kidAct(u,l,k){ const U=KID_U[u], W=kidLs(U)[l]; if(!W) return go('kid-u'+u); { const r=kidLR(u,l), j=KID_ACT.findIndex(a=>a[0]===k); if(!kidOwn()&&j>0&&!r[KID_ACT[j-1][0]]) return go('kid-u'+u+'-'+l); } const old=kidOld(), title=U.e+' '+U.t, back='kid-u'+u+'-'+l;
  if(k==='learn'){ let i=0; const draw=()=>{ const w=W[i];
      if(U.abc){ const B=kidShell(title,`<div class="kdcard" id="kdC"><div class="kdabc">${kImg(w[1],'kimg big2 kdlet')}<div class="kdabw" id="kdW">${kImg(w[5],'kimg big2')}<div class="kdw pt" dir="ltr">${esc(w[4])}</div><div class="kdar">${esc(w[6])}</div></div></div></div>
        <div class="kdnav"><button class="kdbig sec" id="kdP" ${i?'':'disabled'}>→</button><span>${i+1} / ${W.length}</span><button class="kdbig" id="kdN">←</button></div>`,back);
        const tk=(window.__kdT=(window.__kdT||0)+1), L=$('#kdC .kdlet');
        const run=()=>{ $('#kdW').classList.remove('on'); L.classList.remove('ka-pulse'); void L.offsetWidth; L.classList.add('ka-pulse'); kidAbcSay(w,1);
          setTimeout(()=>{ if(window.__kdT!==tk||!$('#kdW')) return; $('#kdW').classList.add('on'); kReplay($('#kdW')); kidAbcSay(w,2); },3000); };
        run(); $('#kdC').onclick=()=>{ window.__kdT++; run(); }; $('#kdP').onclick=()=>{ i--; draw(); }; $('#kdN').onclick=()=>{ if(i<W.length-1){ i++; draw(); } else kidWin(u,l,'learn','تعرّفت على الحروف! ⭐'); }; return; }
      const B=kidShell(title,`<div class="kdcard" id="kdC">${kImg(w[1],'kimg big')}<div class="kdarbig">${esc(w[2])}</div><div class="kdw pt" dir="ltr">${esc(w[0])}</div></div>
        <div class="kdnav"><button class="kdbig sec" id="kdP" ${i?'':'disabled'}>→</button><span>${i+1} / ${W.length}</span><button class="kdbig" id="kdN">←</button></div>`,back);
      kidSay(w[0],w[2]); $('#kdC').onclick=()=>{ kReplay($('#kdC')); kidSay(w[0],w[2]); }; $('#kdP').onclick=()=>{ i--; draw(); }; $('#kdN').onclick=()=>{ if(i<W.length-1){ i++; draw(); } else kidWin(u,l,'learn','تعرّفت على الكلمات! ⭐'); }; }; return draw(); }
  if(k==='tap'){ const T=shuffle(W.concat(W)).filter((w,j,a)=>j===0||a[j-1]!==w).slice(0,Math.min(8,W.length*2)); let r=0, first=true, demoDone=false;
    const round=()=>{ const w=T[r], opts=shuffle([w].concat(kidPick(W.filter(x=>x!==w),old?3:2)));
      const B=kidShell(title,`<div class="kdq">${kidLouro('think',80)}<button class="kdsay" id="kdS">🔊</button></div><div class="kdopts n${opts.length}">${opts.map((o,j)=>`<button class="kdopt" data-j="${j}">${kImg(kL3(o[1],U),'kimg')}${old&&!U.abc?`<small>${esc(o[2])}</small>`:''}</button>`).join('')}</div><div class="kdprog">${'●'.repeat(r)}${'○'.repeat(T.length-r)}</div>`,back);
      const ask=()=>speak(w[0]); ask(); $('#kdS').onclick=ask; if(r===0&&!demoDone){ demoDone=true; kidDemo(B,opts.indexOf(w),()=>{}); }
      B.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ if(opts[+b.dataset.j]===w){ b.classList.add('ok'); const im=b.querySelector('img'); if(im) im.classList.add('ka-hop'); kidCheer(1); speak(w[0]); setTimeout(()=>{ r++; if(r>=W.length) first=false; r<T.length?round():kidWin(u,l,'tap'); },1100); } else { b.classList.add('no'); try{ sfxBad(); }catch(e){} setTimeout(()=>{ b.classList.remove('no'); speak(w[0]); },600); } }); }; return round(); }
  if(k==='mem'){ const P=W.slice(0,old?4:3), C=shuffle(U.abc?P.flatMap(w=>[{w,im:w[1]},{w,im:w[5]}]):P.concat(P).map(w=>({w,im:w[1]}))); let open=[], got=0, lock=false;
    const B=kidShell(title,`<div class="kdmem n${C.length}">${C.map((c,j)=>`<button class="kdmc" data-j="${j}"><span class="b">?</span><span class="f">${kImg(c.im,'kimg')}</span></button>`).join('')}</div>`,back);
    B.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ if(lock||b.classList.contains('up')) return; const c=C[+b.dataset.j]; b.classList.add('up'); speak(U.abc&&c.im===c.w[5]?c.w[4]:c.w[0]); open.push([b,c]);
      if(open.length===2){ lock=true; const [[b1,c1],[b2,c2]]=open; open=[]; if(c1.w===c2.w){ got++; try{ sfxOk(); }catch(e){} setTimeout(()=>{ b1.classList.add('done'); b2.classList.add('done'); lock=false; if(got===P.length) setTimeout(()=>kidWin(u,l,'mem','ذاكرة قوية! ⭐'),900); },700); } else setTimeout(()=>{ b1.classList.remove('up'); b2.classList.remove('up'); lock=false; },1100); } }); return; }
  if(k==='say'){ if(!micSupported()) return kidWin(u,l,'say'); let r=0, tries=0;
    const round=()=>{ const w0=W[r], w=U.abc?[w0[4],w0[5],w0[6]]:w0;
      const B=kidShell(title,`<div class="kdcard">${kImg(w[1],'kimg big')}<div class="kdarbig">${esc(w[2])}</div><div class="kdw pt" dir="ltr">${esc(w[0])}</div></div><button class="kdmic" id="kdM">🎙️</button><div class="kdfb" id="kdF">اسمع، ثم اضغط 🎙️ وقلها</div><div class="kdprog">${'●'.repeat(r)}${'○'.repeat(W.length-r)}</div>`,back);
      kidSay(w[0],w[2]); $('#kdM').onclick=()=>{ const m=$('#kdM'); m.classList.add('rec'); $('#kdF').textContent='🎙️ أسمعك…';
        listenPt((a)=>{ m.classList.remove('rec'); const sc=a?scoreSpeech(w[0],a).score:0; const nx=()=>{ r++; tries=0; r<W.length?round():kidWin(u,l,'say','نطقك جميل! ⭐'); };
          if(sc>=45){ kidCheer(1); $('#kdF').textContent='🎉 رائع!'; setTimeout(nx,1000); } else if(++tries>=2){ $('#kdF').textContent='👏 محاولة جميلة!'; setTimeout(nx,1300); } else { $('#kdF').textContent='اسمع مرة أخرى وحاول 💪'; speak(w[0]); } },null,'pt-BR'); }; }; return round(); }
  go(back); }
function kidStory(u){ const U=KID_U[u], S=U.st||[]; let i=0; const draw=()=>{ const s=S[i];
    const B=kidShell(U.e+' '+U.t,`<div class="kdstory" id="kdC">${kImg(s[0],'kimg big')}<div class="kdarbig">${esc(s[2])}</div><div class="kdw pt" dir="ltr">${esc(s[1])}</div></div>
      <div class="kdnav"><button class="kdbig sec" id="kdP" ${i?'':'disabled'}>→</button><span>${i+1} / ${S.length}</span><button class="kdbig" id="kdN">←</button></div>`,'kid-u'+u);
    kidSay(s[1],s[2]); $('#kdC').onclick=()=>{ kReplay($('#kdC')); kidSay(s[1],s[2]); }; $('#kdP').onclick=()=>{ i--; draw(); };
    $('#kdN').onclick=()=>{ if(i<S.length-1){ i++; draw(); } else { const p=kidSt(); (p.kidU[U.id]=p.kidU[U.id]||{}).story=1; p.kidD=todayN(); persist(); const st=kidStickerFor(u); kidCheer(1);
      kidShell(U.e+' '+U.t,`<div class="kdwin">${kidLouro('party',150)}<h2>حكاية جميلة! ⭐</h2>${st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''}<button class="kdbig" id="kdH">🏠</button></div>`,'kid'); $('#kdH').onclick=()=>go('kid'); } }; }; draw(); }

function kidShell(title,html,back){ document.body.classList.add('kidmode'); try{ kidGuard(); }catch(e){} document.querySelectorAll('.kdhand').forEach(h=>h.remove());
  shell('','',`<div class="kdtop"><span class="kdl" id="kdL">${kidLouro('happy',54)}</span><b>${title}</b><span class="kdstar">⭐ ${kidTotal()}</span>${back?`<button class="kdback" id="kdBk">🏠<small>الرئيسية</small></button>`:''}</div><div class="kdbody" id="kdB">${html}</div>`,{full:true});
  const L=$('#kdL'); let t=null; const start=e=>{ e.preventDefault(); t=setTimeout(kidExit,3000); L.classList.add('hold'); }, stop=()=>{ clearTimeout(t); L.classList.remove('hold'); };
  L.addEventListener('touchstart',start,{passive:false}); L.addEventListener('mousedown',start); ['touchend','touchcancel','mouseup','mouseleave'].forEach(ev=>L.addEventListener(ev,stop));
  const b=$('#kdBk'); if(b) b.onclick=()=>go('kid'); { const x=document.createElement('button'); x.className='kdexit'; x.type='button'; x.textContent='👨‍👩‍👧 خروج الوالدين'; x.style.cssText='display:block;margin:0 auto 10px;border:1.5px solid #CBD5CF;background:#fff;color:#5E6B62;border-radius:99px;padding:8px 18px;font-weight:700;font-size:14px'; x.onclick=kidExit; const kb=$('#kdB'); if(kb) kb.insertAdjacentElement('beforebegin',x); } /* 7.0.9: زر خروج الوالدين أعلى الصفحة */ return $('#kdB'); }
/* الخروج للكبار: ضغط مستمر 3 ثوانٍ على الببغاء لورو ثم زر تأكيد — بلا رقم سري حتى لا يُنسى */
/* 🔒 بوابة الوالدين: زر واضح ← يكتب الوالد اسمه (اسم ملف الكبار) أو إيميل الحساب */
function kidGateNorm(x){ return String(x||'').trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' '); }
function kidGateOk(v,pw){ let a={}; try{ a=(typeof accGet==='function'&&accGet())||{}; }catch(e){}
  if(pw){ try{ return !!(a.e&&a.pk&&String(v||'').length>0&&accPK(a.e,String(v))===a.pk); }catch(e){ return false; } }
  const t=kidGateNorm(v); if(t.length<2||t==='انا') return false; if(a.e&&kidGateNorm(a.e)===t) return true; if(a.n&&kidGateNorm(a.n)===t) return true;
  return Object.values(STATE.profiles||{}).some(pr=>pr&&!kidIs(pr)&&pr.name&&kidGateNorm(pr.name)!=='انا'&&kidGateNorm(pr.name)===t); }
function kidExit(){ if(document.getElementById('kdGate')) return; const m=document.createElement('div'); m.className='modal'; m.id='kdGate'; m.style.zIndex=100006;
  m.innerHTML=`<div class="mbox center"><div style="font-size:40px">👨‍👩‍👧</div><b>الخروج إلى حساب الكبار</b><p class="small" id="kdGT" style="margin:6px 0">اكتب اسمك كما سجّلته في الحساب، أو إيميل الحساب.</p><input class="wi" id="kdGIn" autocomplete="off" style="width:100%;text-align:center"><div class="small" id="kdGM" style="color:var(--red);min-height:18px;margin-top:4px"></div><div class="row2"><button class="btn" id="kdGOk">خروج</button><button class="btn sec" id="kdGNo">إلغاء</button></div><button class="link" id="kdGPw" style="display:block;margin:10px auto 0">نسيت الاسم؟ استخدم كلمة سر الحساب</button></div>`;
  document.body.appendChild(m); const inp=m.querySelector('#kdGIn'); setTimeout(()=>inp.focus(),100); m.querySelector('#kdGNo').onclick=()=>m.remove();
  let pwm=false; m.querySelector('#kdGPw').onclick=()=>{ pwm=true; inp.value=''; inp.type='password'; inp.setAttribute('dir','ltr'); m.querySelector('#kdGT').textContent='اكتب كلمة سر الحساب. إن نسيتها فاستخدم «نسيت كلمة السر» في شاشة الدخول.'; m.querySelector('#kdGPw').remove(); m.querySelector('#kdGM').textContent=''; inp.focus(); };
  const ok=()=>{ if(kidGateOk(inp.value,pwm)){ m.remove(); kidExitDo(); } else { m.querySelector('#kdGM').textContent='غير صحيح، حاول مرة أخرى.'; inp.select(); } };
  m.querySelector('#kdGOk').onclick=ok; inp.onkeydown=e=>{ if(e.key==='Enter') ok(); }; }
function kidExitDo(){ const p=curP();
  document.body.classList.remove('kidmode'); const par=p.kid.parent&&STATE.profiles[p.kid.parent]&&!kidIs(STATE.profiles[p.kid.parent])?p.kid.parent:Object.keys(STATE.profiles).find(k=>!kidIs(STATE.profiles[k]));
  if(par){ useProfile(par); persist(); go('kids'); } else { const id='p'+Date.now().toString(36); STATE.profiles[id]=newProfile('أنا'); useProfile(id); persist(); go('home'); } }

/* المسار: أي صفحة لغير الأطفال تُحوَّل لعالم الطفل */
function kidAlbum(){ const p=kidSt();
  kidShell('📒 ألبوم الملصقات',`<div class="kdalb">${KID_ST.map(s=>`<img class="kdstk ${p.kidS.includes(s)?'':'off'}" src="kst/${s}.webp">`).join('')}</div><div class="kdhint">كل وحدة تنهيها بخمس نجوم = ملصق جديد</div>`,'kid'); }

/* إضافة طفل (من الترحيب أو من «أطفالي») */
function kidSetup(fromWelcome){ document.body.classList.remove('kidmode');
  shell('','',`<div class="onb"><div class="logo">${kidLouro('happy',110)}</div><h2>🧒 PortuBora للصغار</h2>
    <input class="wi ar" id="kdNm" placeholder="اسم الطفل"><div class="small" style="margin:8px 0 4px">عمره</div><div class="kdages">${[4,5,6,7,8,9,10,11,12].map(a=>`<button class="chip" data-a="${a}">${a}</button>`).join('')}</div>
    <div class="small" style="margin:10px 0 4px">🦜 للخروج من عالم الطفل: اضغط «👨‍👩‍👧 خروج الوالدين» أعلى الشاشة، واكتب اسمك أو إيميل الحساب.</div>
    <button class="btn wide" id="kdGo">ابدأ ←</button><button class="btn sec wide" id="kdCx" style="margin-top:8px">رجوع</button></div>`,{full:true});
  let age=0; document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ age=+b.dataset.a; document.querySelectorAll('[data-a]').forEach(x=>x.classList.toggle('on',x===b)); });
  $('#kdCx').onclick=()=>{ document.body.classList.remove('kidmode'); if(fromWelcome) return welcomePage(0); if(location.hash==='#kids'&&typeof kidsPage==='function') return kidsPage(); go('kids'); };
  $('#kdGo').onclick=()=>{ const n=$('#kdNm').value.trim();
    if(!n) return toastMini('اكتب اسم الطفل'); if(!age) return toastMini('اختر العمر');
    const par=STATE.active; if(fromWelcome){ STATE.onboarded=true; }
    const id='k'+Date.now().toString(36); STATE.profiles[id]=Object.assign(newProfile(n.slice(0,30)),{kid:{age,parent:par}}); useProfile(id); persist(); go('kid'); }; }
/* صفحة الوالدين */
function kidsPage(){ const box=subPage('🧒 عالم الطفل','tools'), K=Object.entries(STATE.profiles).filter(([,p])=>kidIs(p));
  box.innerHTML=`<div class="why">🧒 عالم خاص للأطفال من 4 إلى 12 سنة: صور وأصوات وألعاب، بدون معلم ذكي ولا روابط خارجية. للخروج من عالم الطفل: اضغط مطولًا (3 ثوانٍ) على لورو ثم «نعم».</div>
   ${K.map(([id,p])=>{ const L=p.kidL||{}; let st=0, units=0; KID_U.forEach(U=>{ const o=L[U.id]||{}; const n=Object.values(o).reduce((s,r)=>s+Object.keys(r).length,0); st+=n; if(n) units++; }); const kp=p.kp||{done:{},test:{},weak:{}}, nd=Object.keys(kp.done||{}).length, tl=KID_PATH.reduce((n,S)=>n+S.ls.length,0), tests=Object.entries(kp.test||{}).map(([k,v])=>'المرحلة '+(+k+1)+': '+'⭐'.repeat(v)).join(' · '), wk=Object.keys(kp.weak||{}); return `<div class="card"><b>🧒 ${esc(p.name)}</b> <span class="small">· ${p.kid.age} سنوات</span><div class="small">🛤️ المسار: ${nd} من ${tl} درسًا${tests?' · 🏆 '+tests:''}</div>${wk.length?`<div class="small">🔁 كلمات يحتاج مراجعتها: <span class="pt" dir="ltr">${esc(wk.slice(0,8).join(' · '))}</span></div>`:''}<div class="small">📒 ${(p.kidS||[]).length} ملصقًا${p.kidD!=null?` · آخر لعب ${p.kidD===todayN()?'اليوم':'قبل '+(todayN()-p.kidD)+' يوم'}`:''}</div><button class="btn wide" data-k="${id}">▶️ افتح عالمه</button></div>`; }).join('')}
   <button class="btn sec wide" id="kdAdd">➕ أضف طفلًا</button>`;
  box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ const id=b.dataset.k; STATE.profiles[id].kid.parent=STATE.active; useProfile(id); persist(); go('kid'); });
  $('#kdAdd').onclick=()=>kidSetup(false); }

/* ربط: الترحيب يسأل «مين اللي هيتعلم؟» · الإشعارات لا تُبنى لملف طفل */
(function(){ if(typeof welcomePage!=='function') return; const wp=welcomePage; welcomePage=function(step){ wp(step); if(!step){ const b=$('#o1'); if(b){ b.textContent='👨 أنا من سيتعلّم'; b.insertAdjacentHTML('afterend','<button class="btn wide kdwel" id="oKid">🧒 طفلي هو من سيتعلّم</button>'); $('#oKid').onclick=()=>kidSetup(true); } } }; })();
(function(){ if(typeof nqBuild!=='function') return; const nb=nqBuild; nqBuild=function(now){ try{ if(kidIs()) return []; }catch(e){} return nb(now); }; })();

/* الحرف: اسمه بالبرتغالي، ثم «مثل: أناناس» بالعربي، ثم «A de abacaxi» */
function kidAbcSay(w,stage){ const Q=stage===2?[{id:'ka2',l:'pt',t:w[4],r:.8}]:[{id:'ka0',l:'pt',t:w[0],r:.7,p:700},{id:'ka1',l:'pt',t:w[0],r:.8}];
  if(window.AndroidApp&&AndroidApp.podPlay){ try{ AndroidApp.podPlay(JSON.stringify(Q)); return; }catch(e){} } speak(stage===2?w[4]:w[0]); }

/* 👆 عرض تعليمي بلا كلام: يد تتحرك إلى الجواب الصحيح وتلمسه، ثم يلعب الطفل */
function kidDemo(B,j,cb){ const t=B.querySelectorAll('.kdopt')[j]; if(!t) return cb&&cb(); const h=document.createElement('div'); h.className='kdhand'; h.textContent='👆'; document.body.appendChild(h);
  const r0=$('#kdS')?$('#kdS').getBoundingClientRect():{left:innerWidth/2,top:120,width:0,height:0}; h.style.left=(r0.left+r0.width/2-24)+'px'; h.style.top=(r0.top+r0.height)+'px';
  setTimeout(()=>{ const r=t.getBoundingClientRect(); h.style.left=(r.left+r.width/2-20)+'px'; h.style.top=(r.top+r.height/2)+'px'; },1600);
  setTimeout(()=>{ h.classList.add('tap'); t.classList.add('hint'); const im=t.querySelector('img'); if(im){ im.classList.add('ka-hop'); } try{ sfxOk(); }catch(e){} },2700);
  setTimeout(()=>{ h.remove(); t.classList.remove('hint'); const im=t.querySelector('img'); if(im) im.classList.remove('ka-hop'); speak(t.dataset.say||''); cb&&cb(); },4200); }

function kL3(v,U){ return U&&U.abc?String(v).replace('k:L_','k:L3_'):v; }
