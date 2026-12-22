/* kids2.js — مستويات الأطفال 🐥 2 جمل · 🦜 3 حوارات · 🦅 4 مواقف، مع المعلمتين يارا وسارة */
const KID_LV=[['🐣','كلمات'],['🐥','جمل'],['🦜','حوارات'],['🦅','مواقف']];
function kidL2Stars(i){ const r=(kidSt().kidL2||{})[KID_L2[i].id]||{}; return ['learn','tap','build','say'].filter(k=>r[k]).length; }
function kidLvDone(l){ const p=kidSt(); if(l===0) return KID_U.filter((_,i)=>kidUFull(i)).length; if(l===1) return KID_L2.filter((_,i)=>kidL2Stars(i)===4).length; if(l===2) return Object.keys(p.kidL3||{}).length; return Object.keys(p.kidL4||{}).length; }
function kidLvOpen(l){ if(!l) return true; try{ if(ownerBypass()) return true; }catch(e){} return l===1?kidLvDone(0)>=5:l===2?kidLvDone(1)>=4:kidLvDone(2)>=3; }
const KID_LV_NEED=['','أنهِ 5 وحدات كاملة من الكلمات','أنهِ 4 وحدات من الجمل','أنهِ 3 حوارات'];
function kidTeach(id,size){ try{ return charSvg(id,'happy',size||60); }catch(e){ return ''; } }
function kidSticker(){ const p=kidSt(), left=KID_ST.filter(s=>!p.kidS.includes(s)); if(!left.length) return null; const s=left[Math.floor(Math.random()*left.length)]; p.kidS.push(s); persist(); return s; }
function kidFill(t,w){ return t.replace('{p}',w[0]).replace('{a}',w[2]); }

/* الصفحة الرئيسية بمستويات */
kidHome=function(){ const p=kidSt(); window.KID_LV_I=window.KID_LV_I||0; const L=KID_LV_I, op=kidLvOpen(L);
  let body='';
  if(!op) body=`<div class="kdlock">🔒<div>${KID_LV_NEED[L]}</div></div>`;
  else if(L===0) body=`<div class="kdgrid">${KID_U.map((U,i)=>{ const n=kidLs(U).length, d=kidUDone(i), f=kidUFull(i); return `<button class="kdtile" style="--kc:${U.c}" data-g="kid-u${i}">${kImg(U.id==='fam'?'w:pais':U.e)}<b>${U.t}</b><span class="kds">${f?'🏆':'●'.repeat(d)+'○'.repeat(n-d)}</span></button>`; }).join('')}</div>`;
  else if(L===1) body=`<div class="kdhost">${kidTeach('yara',56)}<span>المعلمة <b>يارا</b>: هيا نركّب جملًا!</span></div><div class="kdgrid">${KID_L2.map((U,i)=>{ const s=kidL2Stars(i); return `<button class="kdtile" style="--kc:#FFB300" data-g="kid-l2-${i}">${kImg(U.e)}<b>${U.t}</b><span class="kds">${'★'.repeat(s)}${'☆'.repeat(4-s)}</span></button>`; }).join('')}</div>`;
  else if(L===2) body=`<div class="kdhost">${kidTeach('sara',56)}<span>المعلمة <b>سارة</b>: تعال نتكلم!</span></div><div class="kdgrid">${KID_L3.map((D,i)=>`<button class="kdtile" style="--kc:#26A69A" data-g="kid-l3-${i}">${kImg(D.e)}<b>${D.t}</b><span class="kds">${(p.kidL3||{})[D.id]?'⭐':'☆'}</span></button>`).join('')}</div>`;
  else body=`<div class="kdhost">${kidTeach('yara',48)}${kidTeach('sara',48)}<span>حكايات تختار أنت ماذا يحدث فيها!</span></div><div class="kdgrid">${KID_L4.map((S,i)=>`<button class="kdtile" style="--kc:#7E57C2" data-g="kid-l4-${i}">${kImg(S.e)}<b>${S.t}</b><span class="kds">${(p.kidL4||{})[S.id]?'⭐':'☆'}</span></button>`).join('')}</div>`;
  const B=kidShell('مرحبًا يا '+esc(p.name)+'!',`<div class="kdlv">${KID_LV.map(([e,t],i)=>`<button class="${i===L?'on':''}" data-l="${i}">${kidLvOpen(i)?e:'🔒'}<small>${t}</small></button>`).join('')}</div>${body}
    <button class="kdbig" id="kdAl">📒 ألبوم الملصقات (${p.kidS.length})</button><div class="kdhint">للوالدين: اضغط «👨‍👩‍👧 خروج الوالدين» أعلى الشاشة</div>`);
  B.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ window.KID_LV_I=+b.dataset.l; kidHome(); });
  B.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>go(b.dataset.g)); $('#kdAl').onclick=()=>go('kid-album'); };
(function(){ const kr=kidRoute; kidRoute=function(h){ if(!kidIs()) return kr(h); let m;
  if((m=/^#kid-l2-(\d+)$/.exec(h))) return kidL2Unit(+m[1]), true;
  if((m=/^#kid-l2-(\d+)-(\w+)$/.exec(h))) return kidL2Act(+m[1],m[2]), true;
  if((m=/^#kid-l3-(\d+)$/.exec(h))) return kidL3(+m[1]), true;
  if((m=/^#kid-l4-(\d+)$/.exec(h))) return kidL4(+m[1]), true;
  return kr(h); }; })();

/* 🐥 المستوى 2 */
const KID_L2A=[['learn','👀','اسمع الجمل'],['tap','🎧','اسمع والمس'],['build','🧩','ركّب الجملة'],['say','🗣️','قل الجملة']];
function kidL2Unit(i){ const U=KID_L2[i]; if(!U||!kidLvOpen(1)) return go('kid'); const r=(kidSt().kidL2||{})[U.id]||{};
  const B=kidShell(U.e+' '+U.t,`<div class="kdhost">${kidTeach('yara',50)}<span class="pt" dir="ltr">${esc(U.pat[0].replace('{p}','…'))}</span></div><div class="kdacts">${KID_L2A.map(([k,e,t],j)=>{ const op=kidOwn()||j===0||r[KID_L2A[j-1][0]]; return `<button class="kdact ${r[k]?'on':''}" ${op?`data-a="${k}"`:'disabled'}><span>${op?e:'🔒'}</span><b>${t}</b><i>${r[k]?'⭐':''}</i></button>`; }).join('')}</div>`,'kid');
  B.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>go('kid-l2-'+i+'-'+b.dataset.a)); }
function kidL2Win(i,k,msg){ const p=kidSt(), U=KID_L2[i]; p.kidL2=p.kidL2||{}; const r=p.kidL2[U.id]=p.kidL2[U.id]||{}; const was=kidL2Stars(i)===4; r[k]=1; p.kidD=todayN(); persist();
  const st=!was&&kidL2Stars(i)===4&&!r.st?(r.st=kidSticker()):null; persist(); kidCheer(1);
  const B=kidShell(U.e+' '+U.t,`<div class="kdwin">${kidTeach('yara',140)}<h2>${msg||'أحسنت! ⭐'}</h2>${st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''}<button class="kdbig" id="kdNx">التالي ←</button><button class="kdbig sec" id="kdU">🏠 الوحدة</button></div>`,'kid');
  const j=KID_L2A.findIndex(a=>a[0]===k), nx=KID_L2A[j+1]; $('#kdNx').onclick=()=>nx?go('kid-l2-'+i+'-'+nx[0]):go('kid'); $('#kdU').onclick=()=>go('kid-l2-'+i); try{ speak('Muito bem!'); }catch(e){} }
function kidL2Act(i,k){ const U=KID_L2[i]; if(!U||!kidLvOpen(1)) return go('kid'); const T=kidPick(U.pool,5), title=U.e+' '+U.t, old=kidOld(), back='kid-l2-'+i;
  const sent=w=>kidFill(U.pat[0],w), ar=w=>kidFill(U.pat[1],w);
  if(k==='learn'){ let j=0; const draw=()=>{ const w=T[j]; const B=kidShell(title,`<div class="kdcard" id="kdC"><div class="kdpair">${U.pat[0].startsWith('{p}')?'':kImg(U.e,'kimg')}${kImg(w[1],'kimg big2')}</div><div class="kdarbig">${esc(ar(w))}</div><div class="kdw pt" dir="ltr">${esc(sent(w))}</div><span id="kdT"></span><span id="kdA"></span></div>
      <div class="kdnav"><button class="kdbig sec" id="kdP" ${j?'':'disabled'}>→</button><span>${j+1} / ${T.length}</span><button class="kdbig" id="kdN">←</button></div>`,back);
      kidSay(sent(w),ar(w)); $('#kdC').onclick=()=>kidSay(sent(w),ar(w)); $('#kdT').onclick=()=>$('#kdA').style.display='';
      $('#kdP').onclick=()=>{ j--; draw(); }; $('#kdN').onclick=()=>{ if(j<T.length-1){ j++; draw(); } else kidL2Win(i,'learn'); }; }; return draw(); }
  if(k==='tap'){ let r=0; const round=()=>{ const w=T[r], opts=shuffle([w].concat(kidPick(U.pool.filter(x=>x!==w),old?3:2)));
      const B=kidShell(title,`<div class="kdq">${kidTeach('yara',80)}<button class="kdsay" id="kdS">🔊</button></div><div class="kdopts n${opts.length}">${opts.map((o,j)=>`<button class="kdopt" data-j="${j}">${kImg(o[1],'kimg')}</button>`).join('')}</div><div class="kdprog">${'●'.repeat(r)}${'○'.repeat(T.length-r)}</div>`,back);
      const ask=()=>speak(sent(w)); ask(); $('#kdS').onclick=ask; if(r===0&&!window.__l2demo){ window.__l2demo=1; kidDemo(B,opts.indexOf(w)); }
      B.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ if(opts[+b.dataset.j]===w){ b.classList.add('ok'); kidCheer(1); setTimeout(()=>{ r++; r<T.length?round():kidL2Win(i,'tap'); },900); } else { b.classList.add('no'); try{ sfxBad(); }catch(e){} setTimeout(()=>{ b.classList.remove('no'); speak(sent(w)); },700); } }); }; return round(); }
  if(k==='build'){ let r=0; const round=()=>{ const w=T[r], words=sent(w).replace(/[.?!]$/,'').split(' '), punct=(sent(w).match(/[.?!]$/)||[''])[0]; let got=[];
      const B=kidShell(title,`<div class="kdcard">${kImg(w[1],'kimg')}<div class="kdarbig sm">${esc(ar(w))}</div><button class="kdsay sm" id="kdS">🔊</button><div class="kdslot pt" dir="ltr" id="kdSl">…</div></div><div class="kdtiles" dir="ltr">${shuffle(words.map((x,j)=>({x,j}))).map(o=>`<button class="kdtl pt" data-j="${o.j}">${esc(o.x)}</button>`).join('')}</div><div class="kdprog">${'●'.repeat(r)}${'○'.repeat(T.length-r)}</div>`,back);
      const ask=()=>kidSay(sent(w),ar(w)); ask(); $('#kdS').onclick=ask;
      B.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ const j=+b.dataset.j; if(words[j]===words[got.length]){ got.push(j); b.disabled=true; b.classList.add('ok'); $('#kdSl').textContent=words.slice(0,got.length).join(' ')+(got.length===words.length?punct:' …');
          if(got.length===words.length){ kidCheer(1); speak(sent(w)); setTimeout(()=>{ r++; r<Math.min(4,T.length)?round():kidL2Win(i,'build','ركّبت الجمل كلها! ⭐'); },1300); } } else { b.classList.add('no'); setTimeout(()=>b.classList.remove('no'),500); } }); };
    return round(); }
  if(k==='say'){ if(!micSupported()) return kidL2Win(i,'say'); let r=0, tries=0; const round=()=>{ const w=T[r];
      const B=kidShell(title,`<div class="kdcard">${kImg(w[1],'kimg big2')}<div class="kdarbig">${esc(ar(w))}</div><div class="kdw pt" dir="ltr">${esc(sent(w))}</div></div><button class="kdmic" id="kdM">🎙️</button><div class="kdfb" id="kdF">اسمع، ثم اضغط 🎙️ وقلها</div><div class="kdprog">${'●'.repeat(r)}${'○'.repeat(Math.min(4,T.length)-r)}</div>`,back);
      kidSay(sent(w),ar(w)); $('#kdM').onclick=()=>{ const m=$('#kdM'); m.classList.add('rec'); $('#kdF').textContent='🎙️ أسمعك…'; listenPt((a,err)=>{ m.classList.remove('rec'); const sc=a?scoreSpeech(sent(w),a).score:0; const nx=()=>{ r++; tries=0; r<Math.min(4,T.length)?round():kidL2Win(i,'say','تتكلم البرتغالية! ⭐'); };
        if(sc>=45){ kidCheer(1); $('#kdF').textContent='🎉 رائع!'; setTimeout(nx,1000); } else if(++tries>=2){ $('#kdF').textContent='👏 محاولة جميلة!'; setTimeout(nx,1200); } else { $('#kdF').textContent='اسمع مرة أخرى وحاول 💪'; speak(sent(w)); } },null,'pt-BR'); }; }; return round(); }
  go(back); }

/* 🦜 المستوى 3: حوار مكتوب */
function kidL3(i){ const D=KID_L3[i]; if(!D||(!window.KID_PATH_CB&&!kidLvOpen(2))) return go('kid'); /* إصلاح 7.0.8: الحوار من المسار لا يخضع لشرط المستويات القديمة */ const old=kidOld(); let j=0;
  const step=()=>{ const t=D.d[j]; if(!t) return kidL3Win(i);
    if(t.s){ const B=kidShell(D.e+' '+D.t,`<div class="kdchat">${kidTeach(D.h,110)}<div class="kdbub pt" dir="ltr">${esc(t.s)}</div><div class="kdarbig sm">${esc(t.a)}</div><span id="kdT"></span><span id="kdA"></span></div><button class="kdbig" id="kdN">←</button>`,'kid');
      kidSayThen(t.s,t.a,()=>{ if(D.d[j+1]&&D.d[j+1].k&&$('#kdN')) setTimeout(()=>{ if($('#kdN')){ j++; step(); } },700); });
      $('#kdN').onclick=()=>{ j++; step(); }; return; }
    const opts=shuffle(t.k.map((o,n)=>({o,n})));
    const B=kidShell(D.e+' '+D.t,`<div class="kdchat me">${kidTeach(D.h,64)}<div class="kdq2">🙋 دورك! ماذا تقول؟</div></div><div class="kdopts n2">${opts.map(({o,n},q)=>`<button class="kdopt" data-q="${q}">${kImg(o[1],'kimg')}<small>${esc(o[2])}</small></button>`).join('')}</div>
      ${micSupported()?'<button class="kdmic" id="kdM">🎙️</button>':''}<div class="kdfb" id="kdF">${micSupported()?'المس الصورة لتسمعها، ثم قلها بصوتك 🎙️':'المس الجواب المناسب'}</div>`,'kid');
    const ok=n=>t.any||n===0||t.free; let picked=null;
    const accept=n=>{ const o=t.k[n]; if(!ok(n)){ kidFb('🤔 فكّر مرة أخرى… ماذا يناسب؟'); return; } kidCheer(1); kidFb('🎉 '+o[0]); speak(o[0]); setTimeout(()=>{ j++; step(); },1500); };
    function kidFb(x){ const f=$('#kdF'); if(f) f.textContent=x; }
    B.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ const n=opts[+b.dataset.q].n; picked=n; kidSay(t.k[n][0],t.k[n][2]); B.querySelectorAll('[data-q]').forEach(x=>x.classList.toggle('sel',x===b)); if(!micSupported()) accept(n); else if(!ok(n)) kidFb('🤔 هل هذا يناسب؟ اختر غيره'); else kidFb('أحسنت الاختيار! الآن قلها 🎙️'); });
    const m=$('#kdM'); if(m) m.onclick=()=>{ m.classList.add('rec'); kidFb('🎙️ أسمعك…'); listenPt((a)=>{ m.classList.remove('rec'); if(t.free&&a&&a[0]) return accept(0); let best=-1,bs=0; t.k.forEach((o,n)=>{ const s=a?scoreSpeech(o[0],a).score:0; if(s>bs){ bs=s; best=n; } });
      if(bs>=40) accept(best); else { t.tries=(t.tries||0)+1; if(t.tries>=2&&picked!=null&&ok(picked)) accept(picked); else kidFb('اسمعها مرة أخرى وحاول 💪'); } },null,'pt-BR'); }; };
  step(); }
function kidL3Win(i){ const p=kidSt(), D=KID_L3[i]; p.kidL3=p.kidL3||{}; const first=!p.kidL3[D.id]; p.kidL3[D.id]=1; p.kidD=todayN(); persist(); const st=first?kidSticker():null; kidCheer(1);
  kidShell(D.e+' '+D.t,`<div class="kdwin">${kidTeach(D.h,140)}<h2>تكلمت البرتغالية في حوار كامل! ⭐</h2>${st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''}<button class="kdbig" id="kdA2">🔁 مرة أخرى</button><button class="kdbig sec" id="kdH">🏠</button></div>`,'kid');
  $('#kdA2').onclick=()=>kidL3(i); $('#kdH').onclick=()=>go('kid'); try{ speak('Parabéns!'); }catch(e){} }

/* 🦅 المستوى 4: حكاية باختيارات */
function kidL4(i){ const S=KID_L4[i]; if(!S||(!window.KID_PATH_CB&&!kidLvOpen(3))) return go('kid'); /* إصلاح 7.0.8: الحكاية من المسار لا تخضع لشرط المستويات القديمة */ let j=0, said=0;
  const page=()=>{ const g=S.pg[j]; if(!g) return kidL4Win(i);
    const B=kidShell(S.e+' '+S.t,`<div class="kdstory">${kImg(g.i,'kimg big2')}<div class="kdarbig sm">${esc(g.a)}</div><div class="kdw pt" dir="ltr">${esc(g.p)}</div></div>
      ${g.c?`<div class="kdopts n2">${g.c.map((c,q)=>`<button class="kdopt" data-q="${q}">${kImg(c[1],'kimg')}<small>${esc(c[2])}</small></button>`).join('')}</div>`:g.say&&micSupported()?`<div class="kdq2 center">🗣️ قل: <b class="pt" dir="ltr">${esc(g.say)}</b></div><button class="kdmic" id="kdM">🎙️</button><div class="kdfb" id="kdF"></div>`:`<button class="kdbig" id="kdN">←</button>`}`,'kid');
    kidSay(g.p,g.a);
    const nxt=()=>{ j=g.n!=null?g.n:j+1; page(); };
    if(g.c) B.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ const c=g.c[+b.dataset.q]; kidSay(c[0],c[2]); b.classList.add('ok'); setTimeout(()=>{ j=c[3]; page(); },1400); });
    const n=$('#kdN'); if(n) n.onclick=nxt;
    const m=$('#kdM'); if(m){ let tries=0; setTimeout(()=>{ if($('#kdM')) speak(g.say); },2500); m.onclick=()=>{ m.classList.add('rec'); listenPt(a=>{ m.classList.remove('rec'); const sc=a?scoreSpeech(g.say,a).score:0; const f=$('#kdF'); if(sc>=45){ said++; kidCheer(1); if(f) f.textContent='🎉 رائع!'; setTimeout(nxt,1000); } else if(++tries>=2){ if(f) f.textContent='👏 محاولة جميلة!'; setTimeout(nxt,1100); } else { if(f) f.textContent='اسمع وحاول مرة أخرى 💪'; speak(g.say); } },null,'pt-BR'); }; } };
  page(); }
function kidL4Win(i){ const p=kidSt(), S=KID_L4[i]; p.kidL4=p.kidL4||{}; const first=!p.kidL4[S.id]; p.kidL4[S.id]=1; p.kidD=todayN(); persist(); const st=first?kidSticker():null; kidCheer(1);
  kidShell(S.e+' '+S.t,`<div class="kdwin"><div>${kidTeach('yara',100)}${kidTeach('sara',100)}</div><h2>انتهت الحكاية! ⭐</h2><div class="small">جرّب مرة أخرى واختر شيئًا مختلفًا</div>${st?`<div class="kdnew">🎁 ملصق جديد!</div><img class="kdstk big" src="kst/${st}.webp">`:''}<button class="kdbig" id="kdA2">🔁 اختر طريقًا آخر</button><button class="kdbig sec" id="kdH">🏠</button></div>`,'kid');
  $('#kdA2').onclick=()=>kidL4(i); $('#kdH').onclick=()=>go('kid'); }

/* نطق برتغالي ثم معناه بالعربي، ثم cb عند الانتهاء */
function kidSayThen(pt,ar,cb){ sayThen(pt,.85,cb); }
