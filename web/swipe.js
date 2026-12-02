/* ↔️ حركة موحّدة في التطبيق: اسحب من الشمال لليمين = التالي، ومن اليمين للشمال = السابق (مثل تقليب كتاب عربي).
   في الأسئلة: يعمل السحب بعد الإجابة فقط (عند ظهور الشريحة)، وفي الإجابة الخطأ بعد ثانيتين. زر «استمرار» يبقى كما هو. */
function q2Anim(el,dir){ if(!el) return; el.classList.remove('q2in-next','q2in-prev'); void el.offsetWidth; el.classList.add(dir==='prev'?'q2in-prev':'q2in-next'); }
(function(){
  const vis=el=>!!(el&&el.offsetParent!==null&&!el.disabled);
  const btnBy=re=>[...document.querySelectorAll('#app button, .page button, main button, #ncBox button')].reverse().find(b=>vis(b)&&re.test((b.textContent||'').trim())&&!b.closest('.modal'));
  function doNext(){
    if(document.querySelector('.modal')) return false;
    const sh=document.querySelector('.sheet'); const go=sh&&sh.querySelector('.sh-go');
    if(go&&go.isConnected&&!go.disabled){ if(sh.classList.contains('bad')&&Date.now()-(sh.__t0||0)<2000) return false; go.click(); return true; }
    if(document.querySelector('#ncBox .qcard, .ncq .qcard')) return false; /* سؤال بلا إجابة بعد: لا شيء */
    const n=document.getElementById('ncN'); if(vis(n)){ n.click(); return true; }
    const b=btnBy(/التالي/); if(b){ b.click(); return true; }
    return false; }
  function doPrev(){
    if(document.querySelector('.modal')) return false;
    if(document.querySelector('.sheet .sh-go')||document.querySelector('#ncBox .qcard')) return false;
    const p=document.getElementById('ncP'); if(vis(p)){ p.click(); return true; }
    const b=btnBy(/السابق/); if(b){ b.click(); return true; }
    return false; }
  /* تتبّع وقت ظهور الشريحة */
  new MutationObserver(()=>{ const sh=document.querySelector('.sheet'); if(sh&&!sh.__t0) sh.__t0=Date.now(); }).observe(document.documentElement,{childList:true,subtree:true});
  const noSwipe=el=>{ for(let e=el;e&&e!==document.body;e=e.parentElement){ if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.isContentEditable) return true;
    if(e.dataset&&e.dataset.noswipe!=null) return true; if(e.classList&&(e.classList.contains('mgrid')||e.classList.contains('pb-order')||e.classList.contains('tiles'))) return true;
    const cs=getComputedStyle(e); if((cs.overflowX==='auto'||cs.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+4) return true; } return false; };
  let sx=0, sy=0, st=0, ok=false;
  document.addEventListener('touchstart',e=>{ const t=e.touches[0]; if(!t||e.touches.length>1){ ok=false; return; } sx=t.clientX; sy=t.clientY; st=Date.now(); ok=!noSwipe(e.target) && sx>24 && sx<window.innerWidth-24; },{passive:true});
  document.addEventListener('touchend',e=>{ if(!ok) return; ok=false; const t=e.changedTouches[0]; if(!t) return; const dx=t.clientX-sx, dy=t.clientY-sy, dt=Date.now()-st;
    if(dt>700||Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*0.55) return;
    if(dx>0) doNext(); else doPrev(); },{passive:true});
  /* زر الرجوع في الجوال داخل الدرس: يرجع خطوة (الشرح ⇄ الكروت) بدل الخروج */
  window.addEventListener('popstate',e=>{ const N=window.__ncNav; if(!N||!N.pushed) return; if(document.querySelector('.modal')) return;
    if(!document.getElementById('ncBox')||N.i!==window.__ncActiveLessonIndex){ N.pushed=0; return; }
    N.pushed--; N.prev(); e.stopImmediatePropagation(); },true);
  /* أنيميشن: كل سؤال جديد يدخل من الشمال */
  const s=document.createElement('style'); s.textContent=`
@keyframes q2inN{from{transform:translateX(-46px);opacity:0}to{transform:none;opacity:1}}
@keyframes q2inP{from{transform:translateX(46px);opacity:0}to{transform:none;opacity:1}}
.q2in-next{animation:q2inN .28s ease-out}.q2in-prev{animation:q2inP .28s ease-out}
.ncq .qcard{animation:q2inN .28s ease-out}
.ncnav{display:flex;gap:8px;align-items:stretch}.ncnav #ncP{flex:0 0 auto;margin-top:14px;border-radius:14px;padding:0 16px}.ncnav #ncN{flex:1}
.sheet .sh-go{display:none!important}.q2swh{display:block;width:auto;max-width:70%;margin:8px auto 0;text-align:center;font-size:.8rem;font-weight:700;color:#4A5A52;background:#ffffffcc;border:1px solid #B9CBC1;border-radius:999px;padding:5px 14px;animation:q2nudge 1.6s ease-in-out 1s 2}@keyframes q2nudge{50%{transform:translateX(10px)}}`;
  document.head.appendChild(s);
  /* تلميح صغير أول 5 مرات */
  /* زر «استمرار» مخفي: التنبيه مكانه، والسحب أو لمس التنبيه ينقلك للسؤال التالي */
  new MutationObserver(()=>{ const go=document.querySelector('.sheet .sh-go'); if(!go||go.__h) return; go.__h=1;
    const out=/نفدت/.test(go.textContent); go.insertAdjacentHTML('afterend',`<button type="button" class="q2swh">${out?'💔 نفدت القلوب — ':''}اسحب ➜ للسؤال التالي</button>`);
    const h=go.nextElementSibling; if(h) h.onclick=()=>go.click(); }).observe(document.documentElement,{childList:true,subtree:true});
})();
