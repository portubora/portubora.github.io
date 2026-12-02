/* ✨ تفاعل الشاشة كلها: انتقال متحرك بين الأسئلة والصفحات، اهتزاز حقيقي من التطبيق، صوت حسرة مع الخطأ،
   ومع الإجابة الصحيحة: إطار أخضر يلمع + نطّة لكارت السؤال + قصاصات تغطي الشاشة. ومع الخطأ: الشاشة تهتز وإطار أحمر. */
(function(){
  const vibOn=()=>{ try{ return STATE.settings.vib!==false; }catch(e){ return true; } };
  /* 0 = صحيح (نبضة خفيفة) · 1 = خطأ (اهتزاز شديد على مرتين) · 2 = احتفال سلسلة */
  window.vib=function(k){ if(!vibOn()) return; try{ if(window.AndroidApp&&AndroidApp.vibe){ AndroidApp.vibe(k); return; } }catch(e){}
    try{ navigator.vibrate&&navigator.vibrate(k===0?40:k===1?[180,80,220]:[50,60,50,60,120]); }catch(e){} };

  /* الأصوات عبر قناة الوسائط (Media) فتعمل والجوال على الصامت، ما دام صوت الوسائط غير مكتوم */
  const ac=()=>{ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); return AC; }catch(e){ return null; } };
  const sfxOn=()=>{ try{ return STATE.settings.sfx!==false; }catch(e){ return true; } };
  function okSound(){ if(!sfxOn()) return; const A=ac(); if(!A) return; const t=A.currentTime;
    [[784,0],[1175,.09]].forEach(([f,d])=>{ const o=A.createOscillator(), g=A.createGain(); o.type='triangle'; o.frequency.setValueAtTime(f,t+d);
      g.gain.setValueAtTime(0.0001,t+d); g.gain.exponentialRampToValueAtTime(0.22,t+d+0.015); g.gain.exponentialRampToValueAtTime(0.0001,t+d+0.22); o.connect(g).connect(A.destination); o.start(t+d); o.stop(t+d+0.25); }); }
  /* «واه… وااه»: نغمتان نازلتان مع رعشة، صوت حسرة قصير */
  function sighSound(){ if(!sfxOn()) return; const A=ac(); if(!A) return; const t=A.currentTime, lp=A.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1300; lp.connect(A.destination);
    [[311,277,0,.26],[262,196,.28,.55]].forEach(([f1,f2,d,len])=>{ const o=A.createOscillator(), g=A.createGain(), v=A.createOscillator(), vg=A.createGain();
      o.type='sawtooth'; o.frequency.setValueAtTime(f1,t+d); o.frequency.linearRampToValueAtTime(f2,t+d+len);
      v.frequency.value=6; vg.gain.value=d?7:3; v.connect(vg).connect(o.frequency);
      g.gain.setValueAtTime(0.0001,t+d); g.gain.exponentialRampToValueAtTime(0.16,t+d+0.04); g.gain.setValueAtTime(0.16,t+d+len*0.7); g.gain.exponentialRampToValueAtTime(0.0001,t+d+len);
      o.connect(g).connect(lp); o.start(t+d); v.start(t+d); o.stop(t+d+len+0.02); v.stop(t+d+len+0.02); }); }
  /* الصوت والاهتزاز مع الإجابة رجعا كما كانا (sfxOk/sfxBad الأصليتان في core.js) */

  /* طبقة تأثيرات فوق الشاشة كلها */
  const css=document.createElement('style'); css.textContent=`
#sfxL{position:fixed;inset:0;pointer-events:none;z-index:9998}
#sfxL .edge{position:absolute;inset:0;border-radius:0;opacity:0}
#sfxL .edge.g{box-shadow:inset 0 0 0 6px #22B35A,inset 0 0 60px 18px rgba(34,179,90,.55);animation:sfxEdge .75s ease-out}
#sfxL .edge.r{box-shadow:inset 0 0 0 5px #E5484D,inset 0 0 50px 14px rgba(229,72,77,.45);animation:sfxEdge .7s ease-out}
@keyframes sfxEdge{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
#sfxL canvas{position:absolute;inset:0;width:100%;height:100%}
.sfxPop{animation:sfxPop .45s cubic-bezier(.3,1.6,.5,1)}@keyframes sfxPop{0%{transform:scale(1)}35%{transform:scale(1.06)}100%{transform:scale(1)}}
.sfxShake{animation:sfxShake .45s ease-in-out}@keyframes sfxShake{0%,100%{transform:none}15%{transform:translateX(-12px)}30%{transform:translateX(11px)}45%{transform:translateX(-9px)}60%{transform:translateX(7px)}75%{transform:translateX(-4px)}}
@keyframes sfxInN{from{transform:translateX(-100%);opacity:.2}to{transform:none;opacity:1}}
@keyframes sfxInP{from{transform:translateX(100%);opacity:.2}to{transform:none;opacity:1}}
.sfxInN{animation:sfxInN .34s cubic-bezier(.2,.8,.3,1)}.sfxInP{animation:sfxInP .34s cubic-bezier(.2,.8,.3,1)}
.ncq .qcard{animation:none}
html,body{overflow-x:hidden}
`; document.head.appendChild(css);
  const layer=()=>{ let L=document.getElementById('sfxL'); if(!L){ L=document.createElement('div'); L.id='sfxL'; document.body.appendChild(L); } return L; };
  function edge(c){ const L=layer(), e=document.createElement('div'); e.className='edge '+c; L.appendChild(e); setTimeout(()=>e.remove(),800); }
  function cls(el,c){ if(!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(()=>el.classList.remove(c),600); }
  /* قصاصات تطلع من تحت وتغطي الشاشة — ألوان التطبيق والعلم البرازيلي، بلا قوس قزح */
  const COL=['#0B6B3A','#22B35A','#F6C21C','#FFD94A','#1B4FBF','#FFFFFF'];
  function confetti(big){ try{ const L=layer(), cv=document.createElement('canvas'), W=innerWidth, H=innerHeight, dpr=Math.min(2,devicePixelRatio||1); cv.width=W*dpr; cv.height=H*dpr; L.appendChild(cv);
    const x=cv.getContext('2d'); x.scale(dpr,dpr); const N=big?150:80, P=[];
    for(let i=0;i<N;i++){ const fromL=i%2===0; P.push({x:fromL?W*0.08:W*0.92, y:H+10, vx:(fromL?1:-1)*(2+Math.random()*5.5), vy:-(11+Math.random()*(big?9:6)), r:4+Math.random()*5, a:Math.random()*6, va:(Math.random()-.5)*.4, c:COL[i%COL.length], st:big&&i%3===0}); }
    const t0=performance.now(); (function f(t){ const k=(t-t0)/1000; x.clearRect(0,0,W,H); let live=0;
      P.forEach(p=>{ p.vy+=0.32; p.vx*=0.99; p.x+=p.vx; p.y+=p.vy; p.a+=p.va; if(p.y<H+20) live++; x.save(); x.globalAlpha=Math.max(0,1-k/2.2); x.translate(p.x,p.y); x.rotate(p.a); x.fillStyle=p.c;
        if(p.st){ x.beginPath(); for(let j=0;j<5;j++){ x.lineTo(Math.cos((18+72*j)*Math.PI/180)*p.r*1.4,-Math.sin((18+72*j)*Math.PI/180)*p.r*1.4); x.lineTo(Math.cos((54+72*j)*Math.PI/180)*p.r*.6,-Math.sin((54+72*j)*Math.PI/180)*p.r*.6); } x.closePath(); x.fill(); }
        else { x.strokeStyle='rgba(0,0,0,.08)'; x.fillRect(-p.r,-p.r/2,p.r*2,p.r); x.strokeRect(-p.r,-p.r/2,p.r*2,p.r); } x.restore(); });
      if(live&&k<2.4) requestAnimationFrame(f); else cv.remove(); })(t0); }catch(e){} }
  window.screenFx=function(ok,streak){ try{ const q=document.querySelector('.qcard')||document.querySelector('.stage')||document.querySelector('#ncBox');
    if(ok){ edge('g'); cls(q,'sfxPop'); const big=streak>=5&&streak%5===0; confetti(big); if(big) setTimeout(()=>vib(2),120); }
    else { try{ document.querySelectorAll('#sfxL canvas').forEach(c=>c.remove()); const fc=document.getElementById('fxCan'); if(fc) fc.getContext('2d').clearRect(0,0,fc.width,fc.height); if(typeof FX!=='undefined'&&FX.parts) FX.parts.length=0; }catch(e){} edge('r'); cls(document.querySelector('#ncBox')||document.querySelector('.page')||document.body,'sfxShake'); } }catch(e){} };

  /* تأثيرات الإجابة على الشاشة أُلغيت بطلب المتعلم: يبقى السلوك القديم كما كان */
  /* الانتقال: السؤال الجديد أو الصفحة الجديدة تنزلق إلى الشاشة. التالي يدخل من الشمال (مثل السحب)، والسابق من اليمين */
  let dir='next', last=0;
  document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('button'); if(!b) return; const tx=(b.textContent||'').trim();
    if(b.id==='ncP'||/السابق/.test(tx)) dir='prev'; else if(b.classList.contains('sh-go')||b.id==='ncN'||/التالي|استمرار|هيا نبدأ|متابعة/.test(tx)) dir='next'; },true);
  function slide(el){ const now=Date.now(); if(!el||now-last<150) return; last=now; el.classList.remove('sfxInN','sfxInP','q2in-next','q2in-prev'); void el.offsetWidth; el.classList.add(dir==='prev'?'sfxInP':'sfxInN'); dir='next'; }
  window.q2Anim=function(el,d){ dir=d==='prev'?'prev':'next'; slide(el); };
  new MutationObserver(ms=>{ const box=document.getElementById('ncBox'); if(!box) return;
    for(const m of ms){ if(m.target===box||(m.target.classList&&m.target.classList.contains('ncq'))){
      const added=[...m.addedNodes].filter(n=>n.nodeType===1&&!n.classList.contains('sheet')&&n.id!=='sfxL');
      if(added.length&&(m.target===box||added.some(n=>n.classList.contains('qcard')||n.querySelector&&n.querySelector('.qcard')))){ slide(m.target===box?box:(added[0])); return; } } } })
    .observe(document.documentElement,{childList:true,subtree:true});
})();
