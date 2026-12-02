/* 📸 كروت الإنجاز + 🎁 الإهداء */
const ACH_TH={g:['#2fbf6a','#0b5d2e'],y:['#fbbf24','#b45309'],b:['#3b82f6','#1e3a8a']};
function achDraw(a, to, msg){
  const W=1080,H=1920,c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'), th=ACH_TH[a.th]||ACH_TH.g;
  const g=x.createRadialGradient(W*.3,H*.2,50,W*.5,H*.5,H*.85); g.addColorStop(0,th[0]); g.addColorStop(1,th[1]); x.fillStyle=g; x.fillRect(0,0,W,H);
  x.fillStyle='rgba(255,255,255,.06)'; for(let i=0;i<14;i++){ x.beginPath(); x.arc((i*317)%W,(i*541)%H,60+(i*37)%140,0,7); x.fill(); }
  const T=(t,y,f,col,al)=>{ x.font=f; x.fillStyle=col||'#fff'; x.textAlign=al||'center'; x.direction='rtl'; x.fillText(t,W/2,y); };
  const wrap=(t,y,f,lh,max)=>{ x.font=f; const ws=String(t).split(' '); let line='', ys=y; ws.forEach(w=>{ const tt=line?line+' '+w:w; if(x.measureText(tt).width>max&&line){ T(line,ys,f); line=w; ys+=lh; } else line=tt; }); if(line) T(line,ys,f); return ys; };
  x.direction='ltr'; T('PortuBora 🇧🇷',170,'800 88px Cairo'); T('AI-Powered Learning',235,'600 40px Cairo, sans-serif','rgba(255,255,255,.85)');
  T(a.e,800,'360px sans-serif');
  let y=wrap(a.t,1010,'800 82px Cairo',100,940); y=wrap(a.s||'',y+80,'600 50px Cairo',64,940);
  const nm=displayName(); x.font='800 54px Cairo'; const nw=x.measureText(nm).width+90; x.fillStyle='rgba(255,255,255,.18)'; x.beginPath(); x.roundRect((W-nw)/2,y+70,nw,100,50); x.fill(); T(nm,y+140,'800 54px Cairo');
  y+=190;
  if(to){ x.fillStyle='rgba(255,255,255,.14)'; x.beginPath(); x.roundRect(90,y+20,W-180,msg?250:150,40); x.fill(); T('🎁 إهداء إلى '+to,y+105,'800 58px Cairo'); if(msg) wrap(msg,y+190,'600 46px Cairo',60,W-260); }
  T('تعلّم البرتغالية البرازيلية… وتكلّم بثقة!',H-170,'700 48px Cairo','rgba(255,255,255,.95)'); T('📲 حمّل التطبيق: portubora.github.io/app',H-100,'600 36px Cairo','rgba(255,255,255,.85)');
  return c;
}
function achText(a,to,msg){ return `${a.e} ${a.t}${a.s?' — '+a.s:''}\nعلى PortuBora 🇧🇷${to?`\n🎁 إهداء إلى ${to}`:''}${msg?`\n${msg}`:''}\n\n${pbPromo()}`; }
async function achSend(c,txt){
  const url=c.toDataURL('image/png');
  if(IS_APP&&AndroidApp.shareImage){ try{ if(AndroidApp.shareImage(url.split(',')[1],txt)) return; }catch(e){} openExt('https://wa.me/?text='+encodeURIComponent(txt)); return; }
  try{ const b=await (await fetch(url)).blob(), f=new File([b],'PortuBora.png',{type:'image/png'}); if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],text:txt}); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
  const l=document.createElement('a'); l.href=url; l.download='PortuBora.png'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(()=>openExt('https://wa.me/?text='+encodeURIComponent(txt)),600);
}
const GIFT_MSGS=['شكرًا لأنك شجعتني 💚','تعال نتعلم معًا 🇧🇷','أنت قدوتي في التعلّم 🌟'];
function shareAch(a, onClose){
  const m=document.createElement('div'); m.className='modal'; let to='', msg='';
  m.innerHTML=`<div class="mbox achbox"><img id="achI" alt=""><div class="achf"><b style="display:block;margin-bottom:4px">🎁 إهداء (اختياري)</b><input class="inp" id="achTo" placeholder="اسم الشخص، مثل: أحمد" maxlength="20"><div class="achm">${GIFT_MSGS.map((t,i)=>`<button class="pchip" data-m="${i}">${t}</button>`).join('')}<button class="pchip" data-m="c">✏️ رسالتي</button></div><input class="inp" id="achMsg" placeholder="اكتب رسالتك" maxlength="60" style="display:none"></div>
  <button class="btn wide" id="achGo">📤 شارك على واتساب</button><button class="btn sec wide" id="achNo" style="margin-top:6px">ليس الآن</button></div>`;
  document.body.appendChild(m);
  const draw=()=>{ m.querySelector('#achI').src=achDraw(a,to,msg).toDataURL('image/jpeg',.7); };
  m.querySelector('#achTo').oninput=e=>{ to=e.target.value.trim(); draw(); };
  m.querySelector('#achMsg').oninput=e=>{ msg=e.target.value.trim(); draw(); };
  m.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ m.querySelectorAll('[data-m]').forEach(z=>z.classList.toggle('on',z===b)); const c=b.dataset.m==='c', mi=m.querySelector('#achMsg'); mi.style.display=c?'':'none'; msg=c?mi.value.trim():GIFT_MSGS[+b.dataset.m]; draw(); });
  m.querySelector('#achNo').onclick=()=>{ m.remove(); onClose&&onClose(); };
  m.querySelector('#achGo').onclick=()=>{ achSend(achDraw(a,to,msg), achText(a,to,msg)); m.remove(); onClose&&onClose(); };
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(draw);
}
/* طابور الإنجازات: تظهر في الرئيسية فقط حتى لا تقطع الدرس */
function achPush(a){ const p=curP(); p.achQ=p.achQ||[]; if(!p.achQ.some(x=>x.t===a.t)) p.achQ.push(a); if(p.achQ.length>3) p.achQ=p.achQ.slice(-3); persist(); }
function achShow(){ const p=curP(); if(!p.achQ||!p.achQ.length||document.querySelector('.achbox')) return; const a=p.achQ.shift(); persist(); setTimeout(()=>shareAch(a),700); }
function achChecks(){ const p=curP(), st=streakOf(p); if([3,7,14,30,60,100,200,365].includes(st) && p.stkSh!==st){ p.stkSh=st; achPush({e:'🔥',t:`${st} أيام متتالية!`,s:'أذاكر البرتغالية كل يوم',th:'y'}); } }
function achLevel(n){ const li=LVR.findIndex(l=>n>=l[0]&&n<=l[1]); if(li<0) return; const l=LVR[li], p=curP(); for(let i=l[0];i<=l[1];i++) if(!p.done[i]) return; achPush({e:'🎓',t:`أنهيت ${l[2]}`,s:`${l[3]} · ${l[4]} · ${l[1]-l[0]+1} درسًا`,th:'g'}); }
