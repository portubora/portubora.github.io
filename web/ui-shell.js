/* ui-shell.js — الهيكل والتنقل (جزء من app.js سابقًا) */
/* ===== app.js — UI ===== */
const $ = s => document.querySelector(s);
const view = $('#view');
const TABS=[['home','🏠','الرئيسية'],['path','📚','الدروس'],['review','🔁','المراجعة'],['tutor','🤖','المدرس'],['me','👤','حسابي']];

function applySettings(){
  const s=STATE.settings; document.documentElement.style.fontSize=(16*s.font)+'px';
  const dark = s.theme==='dark' || (s.theme==='auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  try{ if(window.AndroidApp && AndroidApp.setDark) AndroidApp.setDark(!!dark); }catch(e){}
  const tc=document.querySelector('meta[name=theme-color]'); if(tc) tc.content = dark?'#0E1512':'#F3F6F2';
}
applySettings();

function shell(tab, title, html, opts={}){
  const p=curP();
  document.body.classList.toggle('full', !!opts.full);
  $('#top').innerHTML = opts.full ? '' : `<div class="tb"><div class="tt">${title}</div><div class="chips">${(()=>{ try{ const c=lgCached(); return c&&curP().lgOn?`<span class="chip" title="ميداليتك في الدوري">${LG_TIERS[c.tier||0][0]}</span>`:''; }catch(e){ return ''; } })()}${(()=>{ try{ if(typeof TRIAL_ON==="undefined"||!TRIAL_ON||trOwner()) return ""; const as=(typeof accState==="function")?accState():{legacy:1}; const st=(as.legacy||as.need)?trState():{left:as.ok?as.left:null,lic:!as.trial}; if(st.left==null) return ""; return `<span class="chip" style="${st.left<=3?"background:#fde2e1;color:#c62828":""}" title="${st.lic?"مدة التفعيل":"الفترة التجريبية"}">⏳ ${st.left===1?"يوم":st.left===2?"يومان":st.left+(st.left<=10?" أيام":" يومًا")}</span>`; }catch(e){ return ""; } })()}${(()=>{ try{ if(typeof trOwnerSafe!=="function"||!trOwnerSafe()) return ""; const o=ownerBypass(); return `<span class="chip" onclick="ownerModeToggle()" style="cursor:pointer;${o?"background:#fff3cd;color:#8a5a00":""}" title="اضغط للتبديل">${o?"🔓 معاينة":"🎓 متعلم"}</span>`; }catch(e){ return ""; } })()}<span class="chip" title="أيام متتالية">🔥 ${typeof ncStreakDays==="function"?Math.max(ncStreakDays(),0):streakOf()}</span><span class="chip" title="نجومك">⭐ ${typeof ncStars==="function"?ncStars():(p.xp||0)}</span></div></div>`;
  view.innerHTML = html;
  $('#nav').innerHTML = opts.full ? '' : TABS.map(([k,i,l])=>`<button class="nb ${k===tab?'on':''}" data-tab="${k}"><span class="ni">${i}</span><span class="nl">${l}</span></button>`).join('');
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go(b.dataset.tab));
  view.scrollTop=0; window.scrollTo(0,0);
}
function go(h){ location.hash=h; }
