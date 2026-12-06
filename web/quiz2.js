/* 🎨 صفحة الأسئلة الجديدة: صور المعلمين، فقاعة بيضاء، اختيارات كبيرة، شريط تقدّم سميك مع لورو، وعدّاد 🔥 */
const Q2IMG={
  yara:{q:'teach',ok:'happy',party:'happy',bad:'think',sad:'waiting'},
  sara:{q:'base',ok:'happy',party:'check',bad:'oops',sad:'list'},
  karim:{q:'explain',ok:'ok',party:'ok',bad:'question',sad:'rules'},
  thiago:{q:'idea',ok:'wow',party:'game',bad:'confused',sad:'confused'},
  lia:{q:'curious',ok:'happy',party:'heart',bad:'base',sad:'read'},
  louro:{q:'thinking',ok:'happy',party:'party',bad:'worried',sad:'sad'}
};
function q2Key(mood){ mood=mood||'teach'; return mood==='happy'?'ok':mood==='party'?'party':mood==='oops'?'bad':(mood==='gag'||mood==='sad')?'sad':'q'; }
function chImg(ch,mood,size){ const m=Q2IMG[ch]; if(!m) return ''; const s=m[q2Key(mood)]||m.q; return `<img class="q2img" src="wimg/ch_${ch}_${s}.webp" alt="" width="${size||64}" height="${size||64}" draggable="false">`; }
function stageHtml(ch,text,mood){ const img=chImg(ch,mood);
  if(!img) return `<div class="stage" data-ch="${ch}"><div class="stg-ch">${charFull(ch,mood||(ch==='thiago'?'talk':'teach'),150)}</div><div class="bubble"><div class="bn">${CHARS[ch].n}</div><div class="bt">${text}</div></div><div class="fxsky"></div></div>`;
  return `<div class="stage q2st" data-ch="${ch}"><div class="stg-ch q2av">${img}</div><div class="bubble"><div class="bn">${CHARS[ch].n}</div><div class="bt">${text}</div></div><div class="fxsky"></div></div>`; }
function stageSet(st,mood,cls,say){ const c=st.querySelector('.stg-ch'); if(!c) return; const img=chImg(st.dataset.ch,mood);
  if(img){ const k=q2Key(mood); c.className='stg-ch q2av '+(k==='ok'||k==='party'?'q2ok':k==='q'?'':'q2bad'); c.innerHTML=img; }
  else { c.className='stg-ch'+(cls?' '+cls:''); c.innerHTML=charFull(st.dataset.ch,mood,150)+(cls==='bonk'?'<div class="dizzy">💫</div>':''); }
  if(say!=null){ const b=st.querySelector('.bt'); if(b) b.innerHTML=say; } }

/* الشريط العلوي داخل الدرس: ✕ · شريط سميك عليه لورو · 🔥 ثم «السؤال N من M · اسم الدرس» */
function q2Top(){ const bar=document.querySelector('.ncbar.top'), ls=document.querySelector('.lsbar'); if(!bar||!ls||ls.dataset.q2) return; ls.dataset.q2=1;
  const x=ls.querySelector('#ncX'), t=ls.querySelector('.stitle'), nb=ls.querySelector('#ncNb');
  const row=document.createElement('div'); row.className='q2row';
  const wrap=document.createElement('div'); wrap.className='q2bw'; bar.parentNode.removeChild(bar); wrap.appendChild(bar);
  wrap.insertAdjacentHTML('beforeend','<img class="q2mk" src="wimg/ch_louro_base.webp" alt="">');
  row.appendChild(x); row.appendChild(wrap); row.insertAdjacentHTML('beforeend','<b class="q2fire" id="q2Fire">🔥 0</b>');
  const sub=document.createElement('div'); sub.className='q2sub'; sub.innerHTML=`<span id="q2N"></span><span class="q2lt">${t?t.innerHTML:''}</span>`; if(nb) sub.appendChild(nb);
  ls.innerHTML=''; ls.classList.add('q2ls'); ls.appendChild(row); ls.appendChild(sub);
  const pr=bar.querySelector('#ncPr'), mk=wrap.querySelector('.q2mk');
  const pos=()=>{ const w=parseFloat(pr.style.width)||0; mk.style.right=`calc(${Math.min(100,w)}% - 15px)`; };
  pos(); new MutationObserver(pos).observe(pr,{attributes:true,attributeFilter:['style']}); }
function q2Upd(i,n,streak){ const N=document.getElementById('q2N'), f=document.getElementById('q2Fire');
  if(N) N.textContent=n?`السؤال ${Math.min(i+1,n)} من ${n} · `:'';
  if(document.querySelector('.q2ls')){ const cb=document.getElementById('comboB'); if(cb) cb.style.display='none'; }
  const mk=document.querySelector('.q2mk'); if(mk&&streak!=null){ const up=streak>(q2Upd._s||0); q2Upd._s=streak; if(up){ mk.src='wimg/ch_louro_'+(streak>=5?'party':'happy')+'.webp'; clearTimeout(q2Upd._t); q2Upd._t=setTimeout(()=>{ mk.src='wimg/ch_louro_base.webp'; },1600); } }
  if(f&&streak!=null){ f.textContent='🔥 '+streak; f.classList.toggle('on',streak>0); if(streak>0){ f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); } } }
setInterval(()=>{ if(document.hidden) return; const N=document.getElementById('q2N'); if(N&&N.textContent&&!document.querySelector('#ncBox .qcard')) N.textContent=''; },600);

(function(){ const css=`
.q2ls{flex-direction:column;align-items:stretch;gap:4px}
.q2row{display:flex;align-items:center;gap:10px}
.q2row #ncX{flex:0 0 auto}
.q2bw{position:relative;flex:1;height:30px;display:flex;align-items:center}
.q2bw .ncbar.top{flex:1;height:16px!important;margin:0!important;border-radius:10px;background:#E3EAE6}
.q2bw .ncbar.top i{background:linear-gradient(90deg,#F5C518,#3FAE6A)!important;border-radius:10px;box-shadow:inset 0 -4px 0 #0001}
.q2mk{position:absolute;top:0;width:30px;height:30px;border-radius:50%;border:2px solid #fff;box-shadow:0 2px 6px #0003;transition:right .4s}
.q2fire{flex:0 0 auto;font-size:1rem;color:#9AA5A0;min-width:44px;text-align:center}
.q2fire.on{color:#E8590C}
.q2fire.pop{animation:q2pop .45s ease}
@keyframes q2pop{40%{transform:scale(1.35)}}
.q2sub{display:flex;align-items:center;gap:6px;font-size:.85rem;color:#6B7A72;padding:0 2px}
.q2sub .q2lt{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.q2sub #q2N{font-weight:700;color:#3C4A43;white-space:nowrap}
.q2nearmsg{background:#FFF4D6;border:2px solid #F5C518;border-radius:14px;padding:9px 12px;margin:10px 0;font-weight:700;color:#7A5A00;text-align:center}
.pb-dict-input.q2near{background:#FDE7E5!important;border-bottom-color:#E5534B!important}
.q2ls~#comboB,body:has(.q2ls) #comboB{display:none!important}
.q2sub .ncnb{transform:scale(.8);margin:-6px 0}
.qcard.hasstage{background:transparent!important;box-shadow:none!important;border:0!important;padding:4px 2px 10px!important}
.qcard.hasstage .stage.q2st{display:flex!important;flex-direction:row;align-items:flex-start;gap:10px;max-height:none!important;overflow:visible!important;min-height:0!important;margin:0 0 12px!important}
.q2st .stg-ch{flex:0 0 64px;width:64px;height:64px;position:relative}
.q2st .q2img{width:64px;height:64px;border-radius:50%;border:3px solid #F5C518;background:#fff;box-shadow:0 3px 8px #0002;display:block}
.q2st .stg-ch.q2ok .q2img{border-color:#3FAE6A;animation:q2hop .6s ease}
.q2st .stg-ch.q2bad .q2img{border-color:#E5534B;animation:q2shk .45s ease}
@keyframes q2hop{30%{transform:translateY(-10px) scale(1.06)}60%{transform:translateY(0)}80%{transform:translateY(-4px)}}
@keyframes q2shk{20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
.q2st .bubble{flex:1;min-width:0;background:#fff!important;border:2px solid #E3E8E5!important;border-radius:18px!important;padding:9px 13px!important;margin:4px 0 0!important;box-shadow:0 3px 0 #E3E8E5!important}
.q2st .bubble:after{right:-9px!important;left:auto!important;top:18px!important;bottom:auto!important;border-color:#E3E8E5!important}
.q2st .bubble .bn{font-size:.75rem;color:#8A968F;margin:0 0 2px;font-weight:700}
.q2st .bubble .bt{font-weight:700;font-size:1rem!important;line-height:1.5!important;color:#1F2A24}
.qcard.hasstage .sayrow{background:#fff;border:2px solid #E3E8E5;border-radius:18px;padding:8px;margin:0 0 12px!important;box-shadow:0 3px 0 #E3E8E5}
.qcard.hasstage .say.huge{background:#2F6FED!important;color:#fff!important;border:0!important;border-radius:14px!important;box-shadow:0 4px 0 #1F4FB8}
.qcard.hasstage .say.slow{background:#EAF1FF!important;border:0!important;border-radius:12px!important;box-shadow:0 3px 0 #C9D9FB}
.qcard.hasstage .opts{gap:10px!important}
.qcard.hasstage .opt{min-height:54px!important;padding:12px 14px!important;font-size:1.05rem!important;border:2px solid #E1E7E3!important;border-radius:16px!important;background:#fff!important;box-shadow:0 4px 0 #E1E7E3!important;color:#1F2A24;transition:transform .08s}
.qcard.hasstage .opt:active{transform:translateY(3px);box-shadow:0 1px 0 #E1E7E3!important}
.qcard.hasstage .opt.sel{border-color:#2F6FED!important;background:#EAF1FF!important;color:#1B4FBF;box-shadow:0 4px 0 #2F6FED66!important}
.qcard.hasstage .opt.ok{border-color:#3FAE6A!important;background:#DFF6E7!important;color:#0E7A3E;box-shadow:0 4px 0 #3FAE6A66!important}
.qcard.hasstage .opt.no{border-color:#E5534B!important;background:#FDE7E5!important;color:#B4231B;box-shadow:0 4px 0 #E5534B55!important}
.qbar #qCheck{background:#12A150;color:#fff;border-radius:16px;font-size:1.12rem;min-height:54px;box-shadow:0 4px 0 #0B7A3B;border:0}
.qbar #qCheck:disabled{background:#CFD8D3;box-shadow:0 4px 0 #B8C3BD;color:#fff;opacity:1}
.sheet.good{background:#D7F5E1!important}
.sheet.bad{background:#FDE3E1!important}
.sheet .sh-ch{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.sheet .sh-ch .q2img{flex:0 0 52px;width:52px;height:52px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px #0002}
.sheet.good .sh-ch .q2img{animation:q2hop .6s ease}
.sheet .sh-t{font-size:1.15rem;font-weight:800}
.sheet .q2strk{font-size:.9rem;font-weight:700;color:#E8590C;margin-inline-start:6px}
.sheet.good .sh-go{background:#12A150!important;box-shadow:0 4px 0 #0B7A3B}
.sheet.bad .sh-go{background:#E5534B!important;box-shadow:0 4px 0 #B4231B}
.sheet .sh-why{background:#fff;border:2px solid #F3B8B3;border-radius:14px;padding:8px 12px;text-decoration:none;font-weight:700;color:#B4231B}
`; const s=document.createElement('style'); s.textContent=css; document.head.appendChild(s); })();

window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ try{ if(typeof ncPage==='function'){ const op=ncPage; ncPage=function(){ const r=op.apply(this,arguments); try{ q2Top(); }catch(e){} return r; }; } }catch(e){} },60));

/* 🏁 صفحة نهاية الدرس والامتحان: لورو بصورته، نجوم واضحة، وكروت لما حُفظ */
function q2DaysTxt(n){ return n===1?'يوم واحد':n===2?'يومان متتاليان':n<=10?n+' أيام متتالية':n+' يومًا متتاليًا'; }
function q2Result(r){ if(!r||r.dataset.q2) return; r.dataset.q2=1;
  const be=r.querySelector('.bigemo'), em=be?be.textContent.trim():'', st=r.querySelector('.ncstars'), h=r.querySelector('h2');
  const n=st?(st.textContent.match(/⭐/g)||[]).length:0, pct=h&&/^\d+%$/.test(h.textContent.trim())?parseInt(h.textContent):null;
  const mood=em==='🌟'?'party':em==='🏆'?'proud':em==='📚'?'thinking':n===3?'party':'happy';
  const hero=document.createElement('div'); hero.className='q2hero'+(mood==='thinking'?' soft':'');
  hero.innerHTML=`<div class="q2rays"></div><img src="wimg/ch_louro_${mood}.webp" alt="">`;
  if(be) be.replaceWith(hero); else r.insertBefore(hero,r.firstChild);
  if(st){ st.innerHTML=[0,1,2].map(k=>`<span class="q2star${k<n?' on':''}" style="animation-delay:${.25+k*.2}s">★</span>`).join(''); st.classList.add('q2stars'); if(hero.nextSibling!==st) hero.after(st); }
  if(pct!=null){ h.classList.add('q2pct', pct>=80?'ok':'no'); }
  const learned=[...r.querySelectorAll('p.small')].find(x=>/تعلّمت/.test(x.textContent));
  if(learned){ const ws=[...learned.querySelectorAll('b')].map(b=>b.outerHTML); learned.className='q2learn'; learned.innerHTML=`<div class="q2lt">📚 تعلّمت في هذا الدرس</div><div class="q2chips">${ws.map(w=>`<span>${w}</span>`).join('')}</div>`; }
  const mem=r.querySelector('.ncmem');
  if(mem){ const segs=mem.innerHTML.split(' · '), tiles=[]; let saved='';
    segs.forEach(sg=>{ const num=(sg.match(/<b>(\d+)<\/b>/)||[])[1]; if(num==null) return;
      if(/اتحفظت|حُفظت الآن/.test(sg)){ tiles.push(['✅','حُفظت الآن',num,'g']); const m=sg.match(/\((.*)\)/); if(m) saved=m[1]; }
      else if(/رجعت|عادت إلى التثبيت/.test(sg)) tiles.push(['🔁','عادت إلى التثبيت',num,'r']);
      else if(/التثبيت/.test(sg)) tiles.push(['⏳','في التثبيت',num,'y']); });
    if(tiles.length){ mem.className='q2tiles'; mem.innerHTML=tiles.map(t=>`<div class="q2tile ${t[3]}"><b>${t[2]}</b><span>${t[0]} ${t[1]}</span></div>`).join('')+(saved?`<div class="q2saved">${saved}</div>`:''); } }
  const sk=[...r.querySelectorAll('.small')].find(x=>/^🔥/.test(x.textContent.trim())&&/متتالي/.test(x.textContent));
  if(sk&&typeof ncStreakDays==='function'){ const d=ncStreakDays(); sk.className='q2streak'; sk.innerHTML=`🔥 ${q2DaysTxt(d)}`; }
}
new MutationObserver(()=>{ const r=document.querySelector('#ncBox .result:not([data-q2])'); if(r) try{ q2Result(r); }catch(e){} }).observe(document.documentElement,{childList:true,subtree:true});
(function(){ const s=document.createElement('style'); s.textContent=`
.q2hero{position:relative;width:150px;height:150px;margin:4px auto 6px;display:flex;align-items:center;justify-content:center}
.q2hero img{position:relative;width:128px;height:128px;border-radius:50%;border:5px solid #F5C518;background:#fff;box-shadow:0 8px 20px #0002;animation:q2in .6s cubic-bezier(.3,1.6,.5,1)}
.q2hero.soft img{border-color:#9FC3F5}
.q2rays{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(#F5C51833 0 12deg,transparent 12deg 30deg);animation:q2spin 14s linear infinite}
.q2hero.soft .q2rays{background:radial-gradient(#DCE9FB,transparent 70%);animation:none}
@keyframes q2in{from{transform:scale(.3);opacity:0}}
@keyframes q2spin{to{transform:rotate(360deg)}}
.q2stars{display:flex;justify-content:center;gap:8px;margin:2px 0 6px}
.q2star{font-size:2.6rem;line-height:1;color:#DDE3E0;text-shadow:0 3px 0 #C9D1CD}
.q2star.on{color:#F5C518;text-shadow:0 3px 0 #D9A300;animation:q2in .5s cubic-bezier(.3,1.6,.5,1) both}
.result h2{font-size:1.3rem;margin:6px 0}
.q2pct{font-size:2.4rem!important;font-weight:800}.q2pct.ok{color:#12A150}.q2pct.no{color:#E8590C}
.q2learn{background:#fff;border:2px solid #E3E8E5;border-radius:16px;padding:10px;margin:10px 0}
.q2lt{font-size:.85rem;color:#6B7A72;font-weight:700;margin-bottom:6px}
.q2chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.q2chips span{background:#EAF1FF;border-radius:10px;padding:3px 10px}
.q2chips b{color:#1B4FBF}
.q2tiles{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.q2tile{flex:1;min-width:90px;border-radius:16px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;border:2px solid}
.q2tile b{font-size:1.5rem;line-height:1.2}.q2tile span{font-size:.8rem;font-weight:700}
.q2tile.g{background:#DFF6E7;border-color:#A8E2BD;color:#0E7A3E}
.q2tile.y{background:#FFF6DA;border-color:#F3DB8E;color:#8A6400}
.q2tile.r{background:#FDE7E5;border-color:#F3B8B3;color:#B4231B}
.q2saved{flex-basis:100%;font-size:.85rem;color:#0E7A3E}
.q2streak{display:inline-block;background:#FFF0E5;color:#C2410C;font-weight:800;border-radius:20px;padding:5px 14px;margin:4px 0;font-size:.95rem}
.result .btn{border-radius:16px;min-height:52px}
`; document.head.appendChild(s); })();

/* 👁️ أسئلة الاستماع: زر يُظهر معنى المسموع بالعربية عند الحاجة (يساعد الأذن ولا يكشف الإجابة) */
let Q2MEAN=null;
/* مقارنة تحفظ العلامات: avó ≠ avô */
function q2Acc(t){ return String(t||'').toLowerCase().replace(/[?!.,;:…¿¡"«»]/g,'').replace(/\s+/g,' ').trim(); }
function q2Mean(q){ if(q.tr&&/·/.test(q.tr)) return q.tr.split('·').pop().trim(); if(q.meaning) return q.meaning; if(q.ar) return q.ar;
  try{ if(!Q2MEAN){ Q2MEAN=new Map(); ncFlat().forEach(l=>(l.items||[]).forEach(x=>{ if(x.p&&x.m) Q2MEAN.set(q2Acc(x.p),x.m); (x.ex||[]).forEach(e=>{ if(Array.isArray(e)&&e[2]) Q2MEAN.set(q2Acc(e[0]),e[2]); }); })); }
    return Q2MEAN.get(q2Acc(q.say))||''; }catch(e){ return ''; } }
function q2Listen(box,q){ if(!q||!q.say||q.speak||q.speak5||q.hint||q.t==='lm'||q.t==='pmc'||q.match) return; if((q.a||[]).some(o=>/[\u0600-\u06FF]/.test(String(o)))) return; /* سؤال معنى: المعنى بالعربي يكشف الإجابة */ const m=q2Mean(q); if(!m) return;
  const txt=box.innerText, nm=t=>String(t).replace(/[\s.،؟?!]+/g,' ').trim(); if(txt.includes(m)||(q.a||[]).some(o=>nm(o)===nm(m))) return;
  const row=box.querySelector('.sayrow'); if(!row) return; const d=document.createElement('div'); d.className='q2mean';
  d.innerHTML='<button type="button" class="q2meanB">👁️ اعرض المعنى بالعربية</button>'; row.insertAdjacentElement('afterend',d);
  d.querySelector('button').onclick=()=>{ d.innerHTML=`<div class="q2meanT">${esc(m)}</div>`; }; }
(function(){ const s=document.createElement('style'); s.textContent=`.q2mean{text-align:center;margin:-4px 0 12px}.q2meanB{background:#fff;border:2px dashed #C9D9FB;color:#1B4FBF;border-radius:12px;padding:6px 14px;font-weight:700;font-size:.9rem}.q2meanT{display:inline-block;background:#EAF1FF;color:#1B4FBF;border-radius:12px;padding:6px 14px;font-weight:800;font-size:1.05rem}`; document.head.appendChild(s); })();

/* ✍️ كلمة تختلف بالعلامة فقط وهي كلمة أخرى معروفة (avó/avô، é/e، está/esta، país/pais، lá/lã) */
let Q2ACCSET=null;
function q2AccPair(v,ans){ try{ if(!Q2ACCSET){ Q2ACCSET=new Set(); ncFlat().forEach(l=>(l.items||[]).forEach(x=>String(x.p||'').split(/\s+/).forEach(t=>{ const k=q2Acc(t); if(k) Q2ACCSET.add(k); }))); }
  const V=String(v).trim().split(/\s+/), A=String(ans).trim().split(/\s+/); if(V.length!==A.length) return false;
  return V.some((w,k)=>{ const a=q2Acc(A[k]), b=q2Acc(w); return a!==b && bare(a)===bare(b) && Q2ACCSET.has(b); }); }catch(e){ return false; } }

/* ✅ مترادفات يقولها البرازيلي: كل منهما إجابة صحيحة عند الكتابة (مثل Oi وOlá) */
const Q2SYN=[['marido','esposo'],['esposa','mulher'],['pai','papai'],['mãe','mamãe'],['avô','vovô'],['avó','vovó'],['tchau','até logo','até mais'],['desculpa','desculpe','perdão'],['bonito','lindo'],['bonita','linda'],['legal','bacana'],['tá bom','beleza','ok'],['trabalho','serviço']];
(function(){ const o=window.synOk; const N=t=>q2Acc(t).replace(/^(o|a|os|as|um|uma)\s+/,'');
  window.synOk=function(v,ans){ try{ if(o&&o(v,ans)) return true; const a=N(ans), b=N(v); return Q2SYN.some(g=>g.includes(a)&&g.includes(b)); }catch(e){ return false; } }; })();

/* لا نضع مرادف الإجابة بين الخيارات الخاطئة (avô مع vovô، marido مع esposo…): كلاهما صحيح فيصير السؤال ظالمًا */
(function(){ if(typeof ncQsFor!=='function') return; const o=ncQsFor;
  const W=s=>String(s||'').toLowerCase().replace(/[.!?¿¡,;:]+/g,'').replace(/^(o|a|os|as)\s+/,'').trim();
  const syn=(a,b)=>{ a=W(a); b=W(b); return a!==b&&Q2SYN.some(g=>g.includes(a)&&g.includes(b)); };
  window.ncQsFor=function(it,known){ const qs=o.apply(this,arguments); try{ const K=(known||[]).concat(ncFlat().flatMap(l=>l.items||[]));
    qs.forEach(q=>{ if(!Array.isArray(q.a)||typeof q.c!=='number'||q.t==='lp'||!it) return; const byM=q.a[q.c]!==it.p; /* الخيارات معانٍ عربية أم كلمات؟ */
      q.a=q.a.map((v,j)=>{ if(j===q.c) return v; const x=K.find(y=>y&&(byM?y.m===v:y.p===v)); if(!x||!syn(x.p,it.p)) return v;
        const r=(known||[]).find(y=>y&&y.p&&y.m&&y.p!==it.p&&!syn(y.p,it.p)&&!q.a.includes(byM?y.m:y.p)&&(byM?y.m!==it.m:true)); return r?(byM?r.m:r.p):null; });
      const keep=q.a.map((v,j)=>[v,j]).filter(([v])=>v!==null); const cv=q.a[q.c]; q.a=keep.map(([v])=>v); q.c=q.a.indexOf(cv); }); }catch(e){} return qs; }; })();

/* ⚖️ توازن أنواع الأسئلة: «اختر» لا تزيد على 40%، والباقي نطق وكتابة، وبطاقات النطق المتتالية (عربي ← انطق بالبرتغالية) في كل جلسة */
window.q2Mix=function(qs,i,F){ try{ if(!Array.isArray(qs)||qs.length<5) return qs; F=F||ncFlat(); i=Math.max(0,Math.min(i==null?F.length-1:i,F.length-1));
  const known=F.slice(0,i+1).filter(l=>!l.rev&&!l.all).flatMap(l=>l.items||[]), IT=new Map(); F.forEach(l=>(l.items||[]).forEach(x=>{ if(x&&x.p&&!IT.has(x.p)) IT.set(x.p,x); }));
  const isCh=q=>q&&Array.isArray(q.a)&&!q.match&&!q.order&&!q.write&&!q.speak&&!q.speak5&&!q.pbSlots;
  let excess=qs.filter(isCh).length-Math.round(qs.length*0.4), flip=Math.random()<.5?0:1;
  shuffle(qs.map((q,j)=>[q,j]).filter(([q])=>isCh(q)&&!q._rq&&q.itp&&IT.has(q.itp))).forEach(([q,j])=>{ if(excess<=0) return;
    const nW=qs.filter(x=>x&&(x.write||x.t==='pbdictation')).length, nS=qs.filter(x=>x&&(x.speak||x.speak5)).length, v=ncQsFor(IT.get(q.itp),known), want=nW>nS+2?'spk':nS>nW+2?'wr':(flip++%2===0)?'spk':'wr', r=v.find(x=>x.t===want)||v.find(x=>x.t==='spk'||x.t==='wr'); if(r){ qs[j]=r; excess--; } });
  if(!qs.some(q=>q&&q.speak5)&&window.PB_EXERCISES&&PB_EXERCISES.fiveWords){ const f=PB_EXERCISES.fiveWords(F[i]&&!F[i].rev&&!F[i].all?F[i]:{items:[]},i,F); if(f) qs.splice(Math.min(qs.length,2+Math.floor(Math.random()*3)),0,f); }
}catch(e){} return qs; };
(function(){ const W=(n,ix)=>{ const o=window[n]; if(typeof o!=='function') return; window[n]=function(){ return q2Mix(o.apply(this,arguments),arguments[ix.i],arguments[ix.F]); }; };
  W('ncBuildQs',{i:1,F:2}); W('ncPreQs',{i:0,F:1}); W('ncDailyQs',{i:0,F:1}); W('ncPopQs',{i:0,F:1}); })();

/* 🎙️ في أسئلة الكتابة بالخانات: زر ميكروفون يملأ الخانات بما قلته، والكتابة تبقى متاحة للتعديل قبل «تحقّق» */
(function(){
  const css=document.createElement('style'); css.textContent='.q2dmic{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;margin:0 0 0 10px;padding:0;border-radius:50%;border:2px solid #CFE0FA;background:#EEF4FF;font-size:1.2rem;vertical-align:middle;flex:0 0 auto}.q2dmic.on{background:#E5484D;border-color:#E5484D;color:#fff;animation:q2mp 1s infinite}@keyframes q2mp{50%{transform:scale(1.05)}}.q2dmst{text-align:center;font-size:.85rem;color:#5E6B62;margin-top:6px;min-height:1.2em}';
  document.head.appendChild(css);
  const clean=w=>String(w||'').replace(/[.,!?;:…¿¡"“”]/g,'').trim();
  function fill(ins,alt){ const ws=String(alt).trim().split(/\s+/).map(clean).filter(Boolean); if(!ws.length) return false;
    ins.forEach((x,k)=>{ x.value=ws[k]||''; x.dispatchEvent(new Event('input',{bubbles:true})); }); return true; }
  function score(ins,alt){ const ws=String(alt).trim().split(/\s+/).map(clean).filter(Boolean); let s=Math.abs(ws.length-ins.length)*10; ins.forEach((x,k)=>{ const m=+(x.dataset.max||x.maxLength||0); if(m>0&&ws[k]!=null) s+=Math.abs(ws[k].length-m); }); return s; }
  function add(line){ if(line.__q2mic||typeof listenPt!=='function'||typeof micSupported!=='function'||!micSupported()) return; line.__q2mic=1;
    const b=document.createElement('button'); b.type='button'; b.className='q2dmic'; b.setAttribute('aria-label','قلها بصوتك'); b.innerHTML='🎙️'; const st=document.createElement('div'); st.className='q2dmst';
    line.appendChild(b); line.insertAdjacentElement('afterend',st);
    b.onclick=()=>{ if(b.classList.contains('on')) return; const ins=[...line.querySelectorAll('input')]; try{ document.activeElement&&document.activeElement.blur(); }catch(e){} if(!ins.length) return; b.classList.add('on'); b.innerHTML='🎙️'; st.textContent='🎙️ تكلّم الآن…';
      listenPt((alts,err)=>{ b.classList.remove('on'); b.innerHTML='🎙️';
        const A=(alts||[]).filter(Boolean); if(!A.length){ st.textContent='لم أسمع جيدًا. اكتبها بيدك أو جرّب مرة أخرى.'; return; }
        const best=A.slice().sort((a,c)=>score(ins,a)-score(ins,c))[0]; fill(ins,best); st.textContent='✍️ راجع الكلمات والعلامات ثم اضغط «تحقّق».';
        }); }; }
  new MutationObserver(()=>{ document.querySelectorAll('.pb-dict-line').forEach(l=>{ if(l.querySelector('input')&&!l.closest('.sheet')) add(l); }); }).observe(document.documentElement,{childList:true,subtree:true});
})();

/* 🧠 إثراء أسئلة الدرس: جمل جديدة ألّفها المعلم تجمع كلمات الدرس مع كلمات سابقة (مفحوصة كلمةً كلمة)، بأنواع مختلفة */
(function(){ const o=window.ncBuildQs; if(typeof o!=='function'||!window.PB_EXERCISES) return; const X=PB_EXERCISES;
  window.ncBuildQs=function(L,i,F){ const qs=o.apply(this,arguments); try{ if(!L||L.rev||L.all) return qs;
    const used=new Set(qs.map(q=>q&&q._pbSentence&&bare(q._pbSentence)).filter(Boolean)), ITP=new Set((L.items||[]).map(x=>bare(x.p)));
    const ai=X.sentencePool(L,i,F).filter(x=>x.ai&&!used.has(bare(x.p))&&!ITP.has(bare(x.p)));
    if(!ai.length){ try{ setTimeout(()=>typeof aiLessonFill==='function'&&aiLessonFill(i,F),300); }catch(e){} return qs; }
    const known=F.slice(0,i+1).filter(l=>!l.rev&&!l.all).flatMap(l=>l.items||[]);
    const mk=[x=>X.twoWay(x,known,'ar'),x=>X.dictation(x),x=>X.twoWay(x,known,'pt'),x=>{ const b=X.blanks(x,known); return b[1]||b[0]; },x=>X.multiBlanks(x,known)];
    const add=[]; shuffle(ai).slice(0,6).forEach((x,k)=>{ for(let t=0;t<mk.length;t++){ const q=mk[(k+t)%mk.length](x); if(q){ q._pbSentence=x.p; q._ai=1; add.push(q); break; } } });
    const sp=Math.max(2,Math.floor(qs.length/(add.length+1))); add.forEach((q,j)=>qs.splice(Math.min(qs.length,(j+1)*sp+j),0,q));
  }catch(e){} return qs; }; })();

/* 🎭 اختبار/مراجعة الحوارات من المنهج الجديد: جمل حوارات الدروس التي أنهاها المتعلم (المستحقة أولًا) */
(function(){ const o=window.dialogueExamQuestions; if(typeof o!=='function') return;
  function ncDlgQs(total,dueOnly){ try{ const F=ncFlat(), D=ncDone(), M=ncM(), C=ncClock(); let L=F.map((l,i)=>({l,i})).filter(({l,i})=>D[i]&&typeof l.dlg==='function');
      const due=x=>(x.l.items||[]).some(it=>{ const m=M[it.p]; return m&&m.st<3&&m.due<=C; });
      if(dueOnly){ const d=L.filter(due); L=d.length?d:L.slice(-4); }
      const out=[]; shuffle(L).forEach(({l,i})=>{ let Dg=null; try{ Dg=l.dlg(); }catch(e){} if(!Dg) return; const lines=Dg.lines||[];
        (Dg.qs?Dg.qs():[]).forEach(q=>out.push(Object.assign({},q,{key:'ncd'+i+':'+(q.say||q.q)})));
        lines.forEach(([j,pt,ar],k)=>{ const others=shuffle(lines.filter((x,y)=>y!==k&&x[2]!==ar)).slice(0,2).map(x=>x[2]); if(others.length>=2){ const a=shuffle([ar,...others]); out.push({key:'ncdl'+i+':'+k,q:'🎧 اسمع الجملة من الحوار: ما معناها؟',say:pt,a,c:a.indexOf(ar),tr:pt+' · '+ar}); }
          if(pt.split(' ').length<=7&&Math.random()<.4) out.push({key:'ncdw'+i+':'+k,t:'pbdictation',q:'🎧 استمع ثم اكتب',write:1,say:pt,ans:pt,tr:pt+' · '+ar}); }); });
      return out.slice(0,total); }catch(e){ return []; } }
  /* حواراتك وكلماتك وجملك المحفوظة أولًا (المسار الأصلي)، ثم حوارات دروس المنهج الجديد لإكمال العدد */
  window.dialogueExamQuestions=function(total,dueOnly){ total=total||25; let r=[]; try{ r=o.apply(this,arguments)||[]; }catch(e){} const mine=r.slice(0,Math.max(Math.ceil(total/2),total-20)); const rest=ncDlgQs(total-mine.length,dueOnly); return shuffle(mine.concat(rest)).slice(0,total); }; })();

/* 🎙️ أي خانة يكتب فيها المتعلم بالبرتغالية: ميكروفون بجانبها، والكتابة تبقى متاحة */
(function(){
  const SEL='#wt,#fIn,#clTa,#cbA,#gsi,#vq,input#dIn,input#wsIn,#wIn,input.pb-cloze-input,textarea[lang^="pt"],input[lang^="pt"]';
  const css=document.createElement('style'); css.textContent='.q2fmic{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;border:2px solid #CFE0FA;background:#EEF4FF;font-size:1.15rem;padding:0;flex:0 0 auto}.q2fmic.on{background:#E5484D;border-color:#E5484D;animation:q2mp 1s infinite}.q2fwrap{display:flex;align-items:center;gap:8px}.q2fwrap>input{flex:1;min-width:0}.q2frow{display:flex;justify-content:flex-end;margin-top:6px}';
  document.head.appendChild(css);
  const nearMic=el=>{ for(let p=el.parentElement,k=0;p&&k<2;p=p.parentElement,k++){ if([...p.querySelectorAll('button')].some(b=>/🎙/.test(b.textContent)&&!b.classList.contains('q2fmic'))) return true; } return false; };
  function add(el){ if(el.__q2mic||el.closest('.pb-dict-line')||el.readOnly||el.disabled) return; el.__q2mic=1; if(nearMic(el)) return;
    if(typeof listenPt!=='function'||typeof micSupported!=='function'||!micSupported()) return;
    const b=document.createElement('button'); b.type='button'; b.className='q2fmic'; b.setAttribute('aria-label','قلها بصوتك'); b.textContent='🎙️';
    if(el.tagName==='TEXTAREA'){ const r=document.createElement('div'); r.className='q2frow'; r.appendChild(b); el.insertAdjacentElement('afterend',r); }
    else if(el.matches('input#dIn,input#wsIn,#vq,#gsi')){ const w=document.createElement('span'); w.className='q2fwrap'; el.parentNode.insertBefore(w,el); w.appendChild(el); w.appendChild(b); }
    else { const line=el.closest('.pb-cloze-line')||el.parentElement; b.style.marginInlineStart='10px'; b.style.verticalAlign='middle'; line.appendChild(b); } /* داخل جملة: الميكروفون في آخر السطر، والخانة تبقى بحجمها */
    b.onclick=()=>{ if(b.classList.contains('on')) return; try{ document.activeElement&&document.activeElement.blur(); }catch(e){} b.classList.add('on');
      listenPt((alts)=>{ b.classList.remove('on'); const t=((alts||[]).filter(Boolean)[0]||'').trim(); if(!t){ try{ toastMini('لم أسمع جيدًا. جرّب مرة أخرى أو اكتب بيدك.'); }catch(e){} return; }
        let v=t; const ln=el.closest('.pb-cloze-line'); if(ln){ const K=w=>bare(String(w).replace(/[.,!?;:…¿¡]/g,'')).toLowerCase(), ctx=new Set(ln.textContent.split(/\s+/).map(K).filter(Boolean)); const ws=t.split(/\s+/).filter(w=>!ctx.has(K(w))); if(ws.length) v=ws.join(' '); } /* داخل جملة: نأخذ الكلمة الناقصة فقط */
        el.value=el.tagName==='TEXTAREA'&&el.value.trim()?el.value.replace(/\s*$/,' ')+v:v; el.dispatchEvent(new Event('input',{bubbles:true})); }); }; }
  new MutationObserver(()=>{ document.querySelectorAll(SEL).forEach(el=>{ if(!el.__q2mic&&el.isConnected) add(el); }); }).observe(document.documentElement,{childList:true,subtree:true});
})();

/* 🎧 الحوار: السطر الذي يُنطق الآن يتلوّن باسم صاحبه */
(function(){ const c=document.createElement('style'); c.textContent='.ncdl{border-radius:12px;padding:6px 8px;transition:background .2s}.ncdl.on{background:#FFF6D6;box-shadow:inset 3px 0 0 #F6C21C}'; document.head.appendChild(c); })();

/* 📋 ورقة التصحيح: يمكن طيّها لرؤية السؤال والمقارنة، ثم فتحها */
(function(){ const c=document.createElement('style'); c.textContent='.sheet .q2fold{position:absolute;top:6px;left:50%;transform:translateX(-50%);border:0;background:#0000;padding:4px 18px;font-size:13px;font-weight:800;color:#5E6B62;font-family:inherit}.sheet{transition:translate .25s ease}.sheet.q2folded{translate:0 calc(100% - 64px)}';
  document.head.appendChild(c);
  new MutationObserver(ms=>{ for(const m of ms) for(const n of m.addedNodes){ if(n.nodeType===1&&n.classList&&n.classList.contains('sheet')&&!n.querySelector('.q2fold')){ const b=document.createElement('button'); b.type='button'; b.className='q2fold'; b.textContent='⌄ أظهر السؤال'; if(getComputedStyle(n).position==='static') n.style.position='relative';
      b.onclick=e=>{ e.stopPropagation(); const f=n.classList.toggle('q2folded'); b.textContent=f?'⌃ أظهر التصحيح':'⌄ أظهر السؤال'; }; n.insertBefore(b,n.firstChild); } } }).observe(document.documentElement,{childList:true,subtree:true}); })();

/* 👁️ أزرار معاينة الإدارة */
(function(){ const c=document.createElement('style'); c.textContent='.admskip{display:flex;gap:8px;justify-content:center;margin:4px 0 8px}.admskip button{border:1.5px dashed #B08900;background:#FFF8E1;color:#7A5B00;border-radius:999px;padding:5px 12px;font:800 12px inherit;font-family:inherit}'; document.head.appendChild(c); })();
