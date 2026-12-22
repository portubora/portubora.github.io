/* kidspath.js — 🧒 المسار المتتابع + ركن «🎈 العب واتعلم»
   الدرس يمشي وحده خطوة خطوة: موقف ← تعرّف ← اسمع والمس (بمساعدة ثم بدونها) ← لعبة ← قل مثلي ← تشجيع.
   في آخر كل مرحلة اختبار بلا مساعدة (3 نجوم)، والكلمات التي أخطأ فيها تعود في مراجعة قبل الدرس التالي. */
function kpSt(){ const p=kidSt(); p.kp=p.kp||{done:{},test:{},weak:{},demo:0}; ['done','test','weak'].forEach(k=>p.kp[k]=p.kp[k]||{}); return p.kp; }
function kpKey(s,l){ return s+'-'+l; }
function kpOpen(s,l){ if(kidOwn()) return true; const K=kpSt(); if(s===0&&l===0) return true; if(l===0) return !!K.test[s-1]; return !!K.done[kpKey(s,l-1)]; }
function kpTestOpen(s){ if(kidOwn()) return true; return KID_PATH[s].ls.every((_,l)=>kpSt().done[kpKey(s,l)]); }
function kpNext(){ const K=kpSt(); for(let s=0;s<KID_PATH.length;s++){ for(let l=0;l<KID_PATH[s].ls.length;l++) if(!K.done[kpKey(s,l)]) return {s,l}; if(!K.test[s]) return {s,t:1}; } return null; }
function kpWords(s){ const W=[]; KID_PATH[s].ls.forEach(L=>(L.w||[]).forEach(w=>W.push(w))); return W; }

/* ===== الصفحة الرئيسية: خريطة المسار ===== */
kidHome=function(){ const p=kidSt(), K=kpSt(), nx=kpNext();
  const map=KID_PATH.map((S,s)=>{ const lock=!kpOpen(s,0);
    return `<div class="kpst ${lock?'lock':''}" style="--kc:${S.c}"><div class="kpsh">${kImg(S.e,'kimg xs')} <b>المرحلة ${s+1}: ${S.t}</b></div><div class="kprow">${S.ls.map((L,l)=>{ const d=K.done[kpKey(s,l)], cur=nx&&nx.s===s&&nx.l===l, op=kpOpen(s,l);
      return `<button class="kpdot ${d?'done':''} ${cur?'cur':''}" ${op?`data-k="kid-p${s}-${l}"`:'disabled'} title="${esc(L.t)}">${op?kImg(L.e,'kimg xs'):'🔒'}${d?'<i>⭐</i>':''}</button>`; }).join('')}
      <button class="kpdot test ${K.test[s]?'done':''} ${nx&&nx.s===s&&nx.t?'cur':''}" ${kpTestOpen(s)?`data-k="kid-t${s}"`:'disabled'}>🏆${K.test[s]?`<i>${'⭐'.repeat(K.test[s])}</i>`:''}</button></div></div>`; }).join('');
  const B=kidShell('مرحبًا يا '+esc(p.name)+'!',`${nx?`<button class="kdbig kpgo" id="kpGo">▶️ ${nx.t?'اختبار المرحلة '+(nx.s+1):esc(KID_PATH[nx.s].ls[nx.l].t)}</button>`:'<div class="kdnew center">🏆 أنهيت كل المسار!</div>'}
    <div class="kpmap">${map}</div><div class="kdrow2"><button class="kdbig sec" id="kdPl">🎈 العب واتعلم</button><button class="kdbig sec" id="kdAl">📒 ملصقاتي (${p.kidS.length})</button></div>`);
  B.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>go(b.dataset.k)); if($('#kpGo')) $('#kpGo').onclick=()=>go(nx.t?'kid-t'+nx.s:'kid-p'+nx.s+'-'+nx.l);
  $('#kdPl').onclick=()=>go('kid-play'); $('#kdAl').onclick=()=>go('kid-album'); };
(function(){ const kr=kidRoute; kidRoute=function(h){ if(!kidIs()) return kr(h); let m;
  if((m=/^#kid-p(\d+)-(\d+)$/.exec(h))) return kpLesson(+m[1],+m[2]), true;
  if((m=/^#kid-t(\d+)$/.exec(h))) return kpTest(+m[1]), true;
  if(h==='#kid-play') return kpPlay(), true;
  if((m=/^#kid-play-(\d+)$/.exec(h))) return kpTopic(+m[1]), true;
  if((m=/^#kid-play-(\d+)-(\w+)$/.exec(h))) return kpTopicGame(+m[1],m[2]), true;
  return kr(h); }; })();

/* ===== تشجيع: الكلمة البرتغالية تهتز وهي تُنطق، والعربي تحتها ===== */
const KP_PRAISE=[['Muito bem!','أحسنت!'],['Parabéns!','مبروك!'],['Isso aí!','هكذا!'],['Que legal!','رائع!']];
function kpPraise(B,next,big){ const [pt,ar]=KP_PRAISE[Math.floor(Math.random()*KP_PRAISE.length)]; kidCheer(1);
  B.innerHTML=`<div class="kdwin">${kidLouro('party',big?150:120)}<div class="kpraise pt" dir="ltr" id="kpPr">${pt}</div><div class="kdarbig">${ar}</div>${big||''}<button class="kdbig" id="kpNx">←</button></div>`;
  const pr=$('#kpPr'); const say=()=>{ pr.classList.remove('talk'); void pr.offsetWidth; pr.classList.add('talk'); speak(pt); }; setTimeout(say,200); pr.onclick=say; $('#kpNx').onclick=next; }

/* ===== الدرس: تشغيل متتابع ===== */
function kpLesson(s,l){ const S=KID_PATH[s], L=S&&S.ls[l]; if(!L||!kpOpen(s,l)) return go('kid');
  const done=()=>{ const K=kpSt(); const first=!K.done[kpKey(s,l)]; K.done[kpKey(s,l)]=1; kidSt().kidD=todayN(); persist(); const st=first&&l===S.ls.length-1?kidSticker():null;
    const B=kidShell(L.t,'','kid'); kpPraise($('#kdB'),()=>go('kid'),st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''); };
  if(L.dlg!=null){ window.KID_PATH_CB=done; return kidL3(L.dlg); }
  if(L.sto!=null){ window.KID_PATH_CB=done; return kidL4(L.sto); }
  const W=L.w, weak=Object.keys(kpSt().weak).slice(0,3).map(k=>kpSt().weak[k]).filter(w=>!W.some(x=>x[0]===w[0]));
  const steps=[]; if(weak.length>=2) steps.push(['tap',weak,'🔁 مراجعة']); steps.push(['learn']); steps.push(['tap',W]); if(L.sc) steps.push(['scene']); steps.push([['balloon','fish','basket','mem'][(s*3+l)%4],W]); if(micSupported()) steps.push(['say',W]);
  let i=0, atEnd=false; const B0=()=>kidShell(S.e+' '+L.t,'','kid'), next=()=>{ i++; atEnd=false; run(); }, prev=()=>{ if(i>0){ i--; atEnd=true; run(); } else go('kid'); };
  kpBackArm(()=>window.__kpPrev&&window.__kpPrev());
  const run=()=>{ const st=steps[i]; if(!st) return done(); const B=B0(); const box=$('#kdB'); box.insertAdjacentHTML('afterbegin',`<div class="kpprog">${steps.map((_,j)=>`<i class="${j<i?'on':j===i?'cur':''}"></i>`).join('')}</div><div id="kpA"></div>`); const A=$('#kpA');
    window.__kpPrev=prev;
    if(st[0]==='scene') return kpScene(A,L.sc,next,prev,atEnd);
    if(st[0]==='learn') return kpLearn(A,W,next,prev,atEnd);
    window.__kpPrev=prev;
    if(st[0]==='tap') return kpTap(A,st[1],{help:!st[2]&&true,n:Math.min(8,st[1].length*2),weak:!!st[2]},next);
    if(st[0]==='say') return kpSay(A,st[1].slice(0,3),next);
    return kpGame(A,st[0],st[1],next); };
  run(); }
(function(){ /* بعد حوار أو حكاية داخل المسار نعود للمسار */
  const w3=kidL3Win; kidL3Win=function(i){ if(window.KID_PATH_CB){ const cb=window.KID_PATH_CB; window.KID_PATH_CB=null; const p=kidSt(); p.kidL3=p.kidL3||{}; p.kidL3[KID_L3[i].id]=1; persist(); return cb(); } return w3(i); };
  const w4=kidL4Win; kidL4Win=function(i){ if(window.KID_PATH_CB){ const cb=window.KID_PATH_CB; window.KID_PATH_CB=null; const p=kidSt(); p.kidL4=p.kidL4||{}; p.kidL4[KID_L4[i].id]=1; persist(); return cb(); } return w4(i); }; })();

function kpScene(A,sc,next,prev,atEnd){ let i=atEnd?sc.length-1:0; const draw=()=>{ const x=sc[i]; window.__kpPrev=()=>{ if(i>0){ i--; draw(); } else prev&&prev(); };
    A.innerHTML=`<div class="kdstory" id="kdC">${kImg(x[0],'kimg big')}<div class="kdw pt" dir="ltr">${esc(x[1])}</div><div class="kdar">${esc(x[2])}</div></div><div class="kdnav"><button class="kdbig sec" id="kdP">→</button><span>${i+1} / ${sc.length}</span><button class="kdbig" id="kdN">←</button></div>`;
    speak(x[1]); $('#kdC').onclick=()=>{ kReplay($('#kdC')); speak(x[1]); }; $('#kdP').onclick=()=>window.__kpPrev(); $('#kdN').onclick=()=>{ i++; i<sc.length?draw():next(); }; }; draw(); }
function kpLearn(A,W,next,prev,atEnd){ let i=atEnd?W.length-1:0; const draw=()=>{ const w=W[i]; window.__kpPrev=()=>{ if(i>0){ i--; draw(); } else if(prev) prev(); else go('kid'); };
    A.innerHTML=`<div class="kdcard" id="kdC">${kImg(w[1],'kimg big')}<div class="kdarbig">${esc(w[2])}</div><div class="kdw pt" dir="ltr">${esc(w[0])}</div></div><div class="kdnav"><button class="kdbig sec" id="kdP">→</button><span dir="ltr">${i+1} / ${W.length}</span><button class="kdbig" id="kdN">←</button></div>`;
    kidSay(w[0]); $('#kdC').onclick=()=>{ kReplay($('#kdC')); kidSay(w[0]); }; $('#kdP').onclick=()=>window.__kpPrev(); $('#kdN').onclick=()=>{ i++; i<W.length?draw():next(); }; }; draw(); }
/* اسمع والمس — help: أول ظهور لكل كلمة تتوهج صورتها الصحيحة بعد ثانيتين (تعلّم بلا خطأ) */
function kpTap(A,W,o,next){ const seq=[]; const pool=W.slice(); for(let k=0;k<o.n;k++) seq.push(pool[k%pool.length]); const T=o.help?W.concat(shuffle(seq.slice(W.length))):shuffle(seq); let r=0; const seen=new Set();
  const round=()=>{ const w=T[r], others=W.filter(x=>x!==w), opts=shuffle([w].concat(shuffle(others).slice(0,Math.min(2,others.length)))); const helped=o.help&&!seen.has(w[0]); seen.add(w[0]);
    A.innerHTML=`<div class="kdq">${kidLouro('think',70)}<button class="kdsay" id="kdS">🔊</button></div><div class="kdopts n${opts.length}">${opts.map((x,j)=>`<button class="kdopt" data-j="${j}">${kImg(x[1],'kimg')}</button>`).join('')}</div><div class="kdprog">${'●'.repeat(r)}${'○'.repeat(T.length-r)}</div>`;
    const ask=()=>speak(w[0]); ask(); $('#kdS').onclick=ask; let hintT=null, miss=0;
    if(helped){ const K=kpSt(); if(!K.demo){ K.demo=1; persist(); kidDemo(A,opts.indexOf(w)); } else hintT=setTimeout(()=>{ const b=A.querySelectorAll('.kdopt')[opts.indexOf(w)]; if(b){ b.classList.add('hint'); const im=b.querySelector('img'); if(im) im.classList.add('ka-hop'); } },1800); }
    A.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ clearTimeout(hintT); if(opts[+b.dataset.j]===w){ b.classList.add('ok'); const im=b.querySelector('img'); if(im) im.classList.add('ka-hop'); try{ sfxOk(); }catch(e){} if(o.weak&&!miss) delete kpSt().weak[w[0]]; setTimeout(()=>{ r++; r<T.length?round():next(); },900); }
      else { miss++; b.classList.add('no'); try{ sfxBad(); }catch(e){} setTimeout(()=>{ b.classList.remove('no'); ask(); const c=A.querySelectorAll('.kdopt')[opts.indexOf(w)]; if(c&&miss>=2) c.classList.add('hint'); },600); } }); };
  round(); }
function kpSay(A,W,next){ let r=0, tries=0; const round=()=>{ const w=W[r];
    A.innerHTML=`<div class="kdcard">${kImg(w[1],'kimg big2')}<div class="kdarbig sm">${esc(w[2])}</div><div class="kdw pt" dir="ltr">${esc(w[0])}</div></div><button class="kdmic" id="kdM">🎙️</button><div class="kdfb" id="kdF">🎙️</div>`;
    kidSay(w[0]); $('#kdM').onclick=()=>{ const m=$('#kdM'); m.classList.add('rec'); listenPt(a=>{ m.classList.remove('rec'); const sc=a?scoreSpeech(w[0],a).score:0; const nx=()=>{ r++; tries=0; r<W.length?round():next(); };
      if(sc>=45){ try{ sfxOk(); }catch(e){} $('#kdF').textContent='🎉'; setTimeout(nx,900); } else if(++tries>=2){ $('#kdF').textContent='👏'; setTimeout(nx,1000); } else { $('#kdF').textContent='🔁'; speak(w[0]); } },null,'pt-BR'); }; }; round(); }

/* ===== الألعاب ===== */
function kpGame(A,g,W,next){ if(g==='mem') return kpMem(A,W,next); let r=0; const N=6;
  const round=()=>{ const w=W[r%W.length===0?Math.floor(Math.random()*W.length):Math.floor(Math.random()*W.length)], opts=shuffle(W.slice()).slice(0,Math.min(4,W.length)); if(!opts.includes(w)) opts[0]=w; const O=shuffle(opts);
    if(g==='balloon') A.innerHTML=`<div class="kdq"><button class="kdsay" id="kdS">🔊</button></div><div class="kpsky">${O.map((x,j)=>`<button class="kpbal" data-j="${j}" style="--d:${-(j*2.1+1)}s;--x:${6+j*23}%;--c:${['#EF5350','#42A5F5','#FFCA28','#66BB6A'][j%4]}"><span>${kImg(x[1],'kimg')}</span></button>`).join('')}</div>`;
    else if(g==='fish') A.innerHTML=`<div class="kdq"><button class="kdsay" id="kdS">🔊</button></div><div class="kpsea">${O.map((x,j)=>`<button class="kpfish" data-j="${j}" style="--d:${-(j*2.3+1.5)}s;--y:${6+j*23}%"><span class="fb">🐟</span><span class="fi">${kImg(x[1],'kimg')}</span></button>`).join('')}</div>`;
    else A.innerHTML=`<div class="kdq"><button class="kdsay" id="kdS">🔊</button></div><div class="kpitems">${O.map((x,j)=>`<button class="kpit" data-j="${j}">${kImg(x[1],'kimg')}</button>`).join('')}</div><div class="kpbask" id="kpBk">🧺</div>`;
    A.insertAdjacentHTML('beforeend',`<div class="kdprog">${'●'.repeat(r)}${'○'.repeat(N-r)}</div>`);
    const ask=()=>speak(w[0]); ask(); $('#kdS').onclick=ask;
    const win=b=>{ try{ sfxOk(); }catch(e){} b.classList.add(g==='balloon'?'pop':g==='fish'?'caught':'drop'); setTimeout(()=>{ r++; r<N?round():next(); },900); };
    const lose=b=>{ b.classList.add('no'); try{ sfxBad(); }catch(e){} setTimeout(()=>{ b.classList.remove('no'); ask(); },600); };
    A.querySelectorAll('[data-j]').forEach(b=>{ const x=O[+b.dataset.j];
      if(g==='basket') kpDrag(b,$('#kpBk'),()=>x===w?win(b):lose(b)); else b.onclick=()=>x===w?win(b):lose(b); }); };
  round(); }
function kpDrag(el,target,onDrop){ let sx=0,sy=0,dr=false; el.addEventListener('pointerdown',e=>{ dr=true; sx=e.clientX; sy=e.clientY; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
  el.addEventListener('pointermove',e=>{ if(!dr) return; el.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) scale(1.1)`; });
  el.addEventListener('pointerup',e=>{ if(!dr) return; dr=false; el.classList.remove('drag'); const t=target.getBoundingClientRect(), moved=Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy); el.style.transform='';
    if(moved<12||(e.clientX>t.left-30&&e.clientX<t.right+30&&e.clientY>t.top-40&&e.clientY<t.bottom+30)) onDrop(); }); }
function kpMem(A,W,next){ const P=W.slice(0,3), C=shuffle(P.concat(P)); let open=[], got=0, lock=false;
  A.innerHTML=`<div class="kdmem n6">${C.map((w,j)=>`<button class="kdmc" data-j="${j}"><span class="b">?</span><span class="f">${kImg(w[1],'kimg')}</span></button>`).join('')}</div>`;
  A.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ if(lock||b.classList.contains('up')) return; const w=C[+b.dataset.j]; b.classList.add('up'); speak(w[0]); open.push([b,w]);
    if(open.length===2){ lock=true; const [[b1,w1],[b2,w2]]=open; open=[]; if(w1===w2){ got++; try{ sfxOk(); }catch(e){} setTimeout(()=>{ b1.classList.add('done'); b2.classList.add('done'); lock=false; if(got===P.length) setTimeout(next,700); },600); } else setTimeout(()=>{ b1.classList.remove('up'); b2.classList.remove('up'); lock=false; },1100); } }); }

/* ===== اختبار المرحلة: بلا مساعدة، 8 أسئلة، 3 نجوم ===== */
function kpTest(s){ const S=KID_PATH[s]; if(!S||!kpTestOpen(s)) return go('kid'); const W=kpWords(s); if(W.length<3){ kpSt().test[s]=3; persist(); return go('kid'); }
  const T=shuffle(W.concat(W)).slice(0,8); let r=0, ok=0;
  const round=()=>{ const w=T[r], opts=shuffle([w].concat(shuffle(W.filter(x=>x!==w)).slice(0,2)));
    kidShell('🏆 اختبار: '+S.t,`<div class="kdq">${kidLouro('think',70)}<button class="kdsay" id="kdS">🔊</button></div><div class="kdopts n3">${opts.map((x,j)=>`<button class="kdopt" data-j="${j}">${kImg(x[1],'kimg')}</button>`).join('')}</div><div class="kdprog">${'●'.repeat(r)}${'○'.repeat(T.length-r)}</div>`,'kid');
    const ask=()=>speak(w[0]); ask(); $('#kdS').onclick=ask;
    document.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ document.querySelectorAll('[data-j]').forEach(x=>x.disabled=true); const right=opts[+b.dataset.j]===w;
      if(right){ ok++; b.classList.add('ok'); try{ sfxOk(); }catch(e){} } else { b.classList.add('no'); kpSt().weak[w[0]]=w; persist(); try{ sfxBad(); }catch(e){} const c=document.querySelectorAll('.kdopt')[opts.indexOf(w)]; if(c) c.classList.add('hint'); speak(w[0]); }
      setTimeout(()=>{ r++; r<T.length?round():fin(); },right?800:1600); }); };
  const fin=()=>{ const pc=ok/T.length, stars=pc>=.9?3:pc>=.75?2:pc>=.6?1:0, K=kpSt(); if(stars) K.test[s]=Math.max(K.test[s]||0,stars); persist();
    const B=kidShell('🏆 اختبار: '+S.t,'','kid'), box=$('#kdB');
    if(stars){ const st=kidSticker(); kpPraise(box,()=>go('kid'),`<div class="kpstars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><div class="small">${ok} من ${T.length}</div>${st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''}`); }
    else box.innerHTML=`<div class="kdwin">${kidLouro('happy',120)}<div class="kpstars">☆☆☆</div><div class="kdarbig">نحاول مرة أخرى!</div><div class="small">${ok} من ${T.length}</div><button class="kdbig" id="kpR">🔁</button><button class="kdbig sec" id="kpH">🏠</button></div>`;
    const R=$('#kpR'); if(R) R.onclick=()=>kpTest(s); const H=$('#kpH'); if(H) H.onclick=()=>go('kid'); };
  round(); }

/* ===== 🎈 العب واتعلم (اختياري) ===== */
function kpTopW(t){ const T=KID_TOP[t]; if(T.w) return T.w; const U=KID_U.find(u=>u.id===T.u); return U?U.w:[]; }
function kpPlay(){ const B=kidShell('🎈 العب واتعلم',`<div class="kdgrid">${KID_TOP.map((T,t)=>T.old&&!kidOld()&&!kidOwn()?'':`<button class="kdtile" style="--kc:#FFB300" data-t="${t}">${kImg(T.e)}<b>${T.t}</b></button>`).join('')}</div>`,'kid');
  B.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>go('kid-play-'+b.dataset.t)); }
const KP_G=[['cards','👀','بطاقات'],['balloon','🎈','البالونات'],['fish','🎣','الصيد'],['basket','🧺','السلة'],['mem','🃏','الذاكرة'],['tap','🎧','اسمع والمس']];
function kpTopic(t){ const T=KID_TOP[t]; if(!T) return go('kid-play');
  const B=kidShell(T.e+' '+T.t,`<div class="kdgrid">${KP_G.map(([g,e,n])=>`<button class="kdtile" style="--kc:#26A69A" data-g="${g}"><span class="kpge">${e}</span><b>${n}</b></button>`).join('')}</div>`,'kid-play');
  B.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>go('kid-play-'+t+'-'+b.dataset.g)); }
function kpTopicGame(t,g){ const T=KID_TOP[t]; if(!T) return go('kid-play'); const all=kpTopW(t), ord=T.u==='num'||T.u==='abc'||(!!T.w&&/أيام/.test(T.t)), W=(g==='cards'&&ord)?all.slice():shuffle(all.slice()).slice(0,g==='cards'?all.length:4); /* 7.0.9: البطاقات بالترتيب للأرقام والأيام والحروف؛ الألعاب تخلط للاختبار */
  kidShell(T.e+' '+T.t,'<div id="kpA"></div>','kid-play-'+t); kpBackArm(()=>window.__kpPrev?window.__kpPrev():go('kid-play-'+t)); window.__kpPrev=()=>go('kid-play-'+t); const A=$('#kpA'), fin=()=>{ const p=kidSt(); p.kpPlays=(p.kpPlays||0)+1; let st=null; if(p.kpPlays%5===0) st=kidSticker(); persist(); kpPraise($('#kdB'),()=>go('kid-play-'+t),st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''); };
  if(g==='cards') return kpLearn(A,W,fin,()=>go('kid-play-'+t)); if(g==='tap') return kpTap(A,W,{help:false,n:8},fin); return kpGame(A,g,W,fin); }

/* ===== التنقل داخل عالم الطفل =====
   العنوان يبقى دائمًا #kid والصفحة الحالية في KID_VIEW، وفي التاريخ «حارس» واحد فوق الصفحة.
   زر الرجوع في الهاتف: داخل الدرس يرجع بطاقة/خطوة واحدة، ومن أي صفحة أخرى يرجع للرئيسية، ومن الرئيسية لا يحدث شيء. */
let KP_BACK=null; window.KID_VIEW='kid';
function kpBackArm(fn){ KP_BACK=fn; }
function kidGuard(){ try{ if(!(history.state&&history.state.kidS)){ history.replaceState({kidB:1},'','#kid'); history.pushState({kidS:1},'','#kid'); } }catch(e){} }
(function(){ const g0=go; go=function(h){ try{ if(kidIs()&&/^kid/.test(h)){ KP_BACK=null; window.KID_VIEW=h; if(location.hash!=='#kid'){ location.replace('#kid'); } kidRoute('#'+h); kidGuard(); return; } }catch(e){} return g0(h); }; })();
(function(){ const kr=kidRoute; kidRoute=function(h){ if(kidIs()&&h==='#kid'&&window.KID_VIEW&&window.KID_VIEW!=='kid'&&!window.__kidFresh){ return kr('#'+window.KID_VIEW); } window.__kidFresh=0; return kr(h); }; })();
window.addEventListener('popstate',()=>{ if(!kidIs()) return; const f=KP_BACK;
  if(f) f(); else if(window.KID_VIEW&&window.KID_VIEW!=='kid'){ const v=window.KID_VIEW, up=/^kid-play-\d+-\w+$/.test(v)?v.replace(/-\w+$/,''):/^kid-play-\d+$/.test(v)?'kid-play':'kid'; go(up); }
  try{ history.pushState({kidS:1},'','#kid'); }catch(e){} });
