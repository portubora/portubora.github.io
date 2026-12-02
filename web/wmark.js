/* 🦜 (فوق المحتوى بشفافية ومزج multiply حتى تظهر على كل الأجهزة مهما كانت خلفيات الصفحات، ولا تستقبل اللمس) علامة مائية ملونة (لورو + PortuBora) خلف المحتوى: في صفحات الأسئلة وفي الوحدة المفتوحة فقط */
(function(){
  const css=document.createElement('style'); css.textContent=`
#pbWm{position:fixed;left:50%;top:55%;transform:translate(-50%,-50%);z-index:40;pointer-events:none;text-align:center;opacity:0;transition:opacity .25s;mix-blend-mode:multiply}
#pbWm img{width:190px;height:190px;border-radius:50%;display:block;margin:0 auto}
#pbWm div{font:900 46px/1.1 Nunito,system-ui,sans-serif;color:#0B6B3A;margin-top:6px;direction:ltr}
#pbWm div span{color:#F2B705}
html.wmq #pbWm{opacity:.025} html.wmu #pbWm{opacity:.03}`;
  document.head.appendChild(css);
  function el(){ let w=document.getElementById('pbWm'); if(!w){ w=document.createElement('div'); w.id='pbWm'; w.setAttribute('aria-hidden','true'); w.innerHTML='<img src="wimg/ch_louro_base.webp" alt=""><div>Portu<span>Bora</span></div>'; document.body.appendChild(w); } return w; }
  const vis=e=>{ if(!e) return false; const r=e.getBoundingClientRect(); return r.width>0&&r.height>0; };
  function upd(){ try{ el(); const H=document.documentElement;
    const q=[...document.querySelectorAll('.qcard')].some(vis);
    let u=false; if(!q){ const P=[...document.querySelectorAll('.l2path')].filter(vis); u=P.some(p=>{ const r=p.getBoundingClientRect(); return r.top<innerHeight*0.7&&r.bottom>innerHeight*0.35; }); }
    H.classList.toggle('wmq',q); H.classList.toggle('wmu',!q&&u); }catch(e){} }
  let t=0; const sch=()=>{ if(t) return; t=requestAnimationFrame(()=>{ t=0; upd(); }); };
  new MutationObserver(sch).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('scroll',sch,{passive:true,capture:true}); addEventListener('resize',sch); addEventListener('hashchange',sch);
})();
