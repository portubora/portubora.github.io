/* ui-router.js — الموجّه (جزء من app.js سابقًا) */
/* ================= ROUTER ================= */
function route(){
  const h=location.hash;
  if(typeof kidRoute==='function' && kidRoute(h)) return;
  if(!STATE.onboarded && !/^#(backup|welcome|placement|lesson-|tutor|chal-)/.test(h) && Object.keys(curP().done).length===0) return welcomePage(0);
  if(Object.keys(curP().done).length>0 && !STATE.onboarded){ STATE.onboarded=true; persist(); }
  let m;
  if(typeof extraRoute==='function' && extraRoute(h)) return;
  if(h==='#path') return (typeof ncList==='function'?ncList():pathPage()); /* طريق واحد للدروس: المنهج الجديد */
  if(h==='#review') return reviewTab();
  if(h==='#tutor' || /^#tutor-\d+$/.test(h)) return tutorPage(h);
  if(h==='#me') return mePage();
  if(h==='#dict') return dictPage();
  if(h==='#placement') return placementPage();
  if(h==='#welcome') return welcomePage(0);
  if(h==='#cards') return playPage('cards');
  if((m=/^#play-([\w-]+)$/.exec(h))) return playPage(m[1]);
  if((m=/^#lesson-(\d+)(?:-(\d+))?$/.exec(h))) return lessonPage(+m[1], m[2]?+m[2]:0);
  if((m=/^#rev-(\d+)$/.exec(h))) return revPage(+m[1]);
  if((m=/^#day-(\d+)$/.exec(h))) return lessonPage(+m[1]);
  return homePage();
}
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', ()=>{ route(); try{ remDefault(); remSync(); }catch(e){} setTimeout(()=>{ if(location.hash===''||location.hash==='#home') {} },1500); });
