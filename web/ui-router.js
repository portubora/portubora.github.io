/* ui-router.js — الموجّه (جزء من app.js سابقًا) */
/* ================= ROUTER ================= */
function route(){
  const h=location.hash;
  if(typeof kidRoute==='function' && kidRoute(h)) return;
  if(!STATE.onboarded && !/^#(backup|welcome|placement|lesson-|tutor|chal-)/.test(h) && Object.keys(curP().done).length===0){
    /* بعد تسجيل الخروج أو قبل تأكيد البريد: لا تظهر أسئلة البداية؛ تظهر شاشة الحساب فقط */
    let hold=false; try{ hold=localStorage.getItem('ptLoggedOut')==='1'||(typeof accState==='function'&&accState().lock==='unv'); }catch(e){}
    if(hold){ const v=document.getElementById('view'); if(v) v.innerHTML=''; setTimeout(()=>{ try{ accRun(); }catch(e){} },0); return; }
    return welcomePage(0); }
  if(Object.keys(curP().done).length>0 && !STATE.onboarded){ STATE.onboarded=true; persist(); }
  let m;
  if(typeof extraRoute==='function' && extraRoute(h)) return;
  if(h==='#path') return ncList();
  if(h==='#review') return reviewTab();
  if(h==='#tutor' || /^#tutor-\d+$/.test(h)) return tutorPage(h);
  if(h==='#me') return mePage();
  if(h==='#dict') return dictPage();
  if(h==='#placement') return placementPage();
  if(h==='#welcome') return welcomePage(0);
  if(h==='#cards') return playPage('cards');
  if((m=/^#play-([\w-]+)$/.exec(h))) return playPage(m[1]);
  if((m=/^#lesson-(\d+)(?:-\d+)?$/.exec(h))) return lessonPage(+m[1]);
  if(/^#rev-\d+$/.test(h)) return go('path'); /* مراجعة الوحدات القديمة أُلغيت */
  if((m=/^#day-(\d+)$/.exec(h))) return lessonPage(+m[1]);
  return homePage();
}
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', ()=>{ route(); try{ remDefault(); remSync(); }catch(e){} setTimeout(()=>{ if(location.hash===''||location.hash==='#home') {} },1500); });
