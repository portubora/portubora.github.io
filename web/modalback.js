/* modalback.js — زر الرجوع في الموبايل يغلق النافذة المفتوحة (الملاحظات، ركن المتعلمين، أي .modal) بدل أن يترك الصفحة.
   عند فتح نافذة نضيف خطوة في السجل بنفس الرابط؛ الرجوع يغلق آخر نافذة. وإن أُغلقت بزرها نحذف الخطوة الزائدة. */
(function(){
  let seq=0, ignore=0;
  const open=()=>[...document.body.children].filter(x=>x.__pbm&&x.isConnected&&x.classList.contains('modal'));
  function add(m){ if(m.__pbm||m.dataset.noback!=null) return; m.__pbm=++seq; try{ history.pushState(Object.assign({},history.state||{},{pbm:m.__pbm}),'',location.href); }catch(e){} }
  function gone(m){ const id=m.__pbm; if(!id||m.__pbmBack) return;
    setTimeout(()=>{ try{ if(!open().length&&history.state&&history.state.pbm===id){ ignore++; history.back(); } }catch(e){} },0); }
  new MutationObserver(ms=>{ ms.forEach(r=>{ r.removedNodes.forEach(n=>{ if(n.nodeType===1&&n.__pbm) gone(n); }); r.addedNodes.forEach(n=>{ if(n.nodeType===1&&n.classList&&n.classList.contains('modal')) add(n); }); }); })
    .observe(document.body||document.documentElement,{childList:true});
  window.addEventListener('popstate',e=>{
    if(ignore){ ignore--; e.stopImmediatePropagation(); return; }
    const L=open(); if(!L.length) return;
    const m=L[L.length-1]; m.__pbmBack=1; e.stopImmediatePropagation();
    const x=m.querySelector('[data-x],#ncnX,.x,#nNo,#sNo,#eNo'); if(x) x.click(); if(m.isConnected) m.remove();
  },true);
})();
