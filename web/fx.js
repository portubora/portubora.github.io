/* 🎉 الاحتفالات والكومبو + ردود الفعل الكوميدية على الخطأ
   fxCorrect(streak, anchorEl) · fxWrong(misses, anchorEl) · fxRecover(anchorEl)
   الإعداد: STATE.settings.fx = 'full' | 'lite' | 'off' */
const FX={c:null,ctx:null,parts:[],raf:0};
function fxMode(){ try{ const m=STATE.settings.fx||'full'; if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches&&m==='full') return 'lite'; return m; }catch(e){ return 'full'; } }
function fxCanvas(){ if(FX.c&&document.body.contains(FX.c)) return FX.ctx; const c=document.createElement('canvas'); c.id='fxCan'; c.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999';
  document.body.appendChild(c); FX.c=c; FX.ctx=c.getContext('2d'); fxResize(); window.addEventListener('resize',fxResize); return FX.ctx; }
function fxResize(){ if(!FX.c) return; const d=window.devicePixelRatio||1; FX.c.width=innerWidth*d; FX.c.height=innerHeight*d; FX.ctx.setTransform(d,0,0,d,0,0); }
const FX_COL=['#12A150','#FFD23F','#2F6FED','#ef4565','#ff8a3d','#9b6bff','#fff'];
function fxAdd(p){ FX.parts.push(Object.assign({x:0,y:0,vx:0,vy:0,g:.25,r:0,vr:0,life:90,age:0,s:8,c:'#fff',k:'rect',drag:.99},p)); if(!FX.raf) FX.raf=requestAnimationFrame(fxTick); }
function fxTick(){ const ctx=FX.ctx; if(!ctx){ FX.raf=0; return; } ctx.clearRect(0,0,innerWidth,innerHeight);
  FX.parts=FX.parts.filter(p=>p.age<p.life); for(const p of FX.parts){ p.age++; p.vx*=p.drag; p.vy=p.vy*p.drag+p.g; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr;
    const a=Math.max(0,1-Math.max(0,p.age-p.life*.7)/(p.life*.3)); ctx.save(); ctx.globalAlpha=a; ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; ctx.strokeStyle='#1d1d1b'; ctx.lineWidth=1.5;
    if(p.k==='rect'){ ctx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66*Math.abs(Math.cos(p.age/6))+1); }
    else if(p.k==='star'){ ctx.beginPath(); for(let i=0;i<10;i++){ const rr=i%2?p.s*.45:p.s; ctx.lineTo(Math.cos(i*Math.PI/5)*rr,Math.sin(i*Math.PI/5)*rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if(p.k==='candy'){ ctx.beginPath(); ctx.ellipse(0,0,p.s,p.s*.65,0,0,7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.s,0); ctx.lineTo(p.s*1.8,-p.s*.6); ctx.lineTo(p.s*1.8,p.s*.6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-p.s,0); ctx.lineTo(-p.s*1.8,-p.s*.6); ctx.lineTo(-p.s*1.8,p.s*.6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-p.s*.4,-p.s*.5); ctx.lineTo(p.s*.2,p.s*.5); ctx.stroke(); }
    else if(p.k==='spark'){ ctx.beginPath(); ctx.arc(0,0,p.s*(1-p.age/p.life*.6),0,7); ctx.fill(); ctx.globalAlpha=a*.35; ctx.beginPath(); ctx.arc(-p.vx*2,-p.vy*2,p.s*.8,0,7); ctx.fill(); }
    else if(p.k==='rocket'){ ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(0,0,3,0,7); ctx.fill(); if(p.age>=p.life-1){ if(p.gold) fxStars(p.x,p.y,p.n,p.tw); else fxBoom(p.x,p.y,p.n||46,p.pal); } }
    else if(p.k==='feather'){ ctx.beginPath(); ctx.ellipse(0,0,p.s,p.s*.32,0,0,7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-p.s,0); ctx.lineTo(p.s,0); ctx.stroke(); }
    else if(p.k==='drop'){ ctx.fillStyle='#7cc7ff'; ctx.beginPath(); ctx.ellipse(0,0,2.2,6,0,0,7); ctx.fill(); }
    ctx.restore(); }
  FX.raf=FX.parts.length?requestAnimationFrame(fxTick):0; if(!FX.raf) ctx.clearRect(0,0,innerWidth,innerHeight); }
function fxBoom(x,y,n,pal){ pal=pal||[FX_COL[Math.floor(Math.random()*6)],FX_COL[Math.floor(Math.random()*6)]]; for(let i=0;i<n;i++){ const a=Math.PI*2*i/n, v=3+Math.random()*3.5; fxAdd({k:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.06,drag:.965,s:2.6+Math.random()*1.6,c:pal[i%pal.length],life:60+Math.random()*25}); } }
function fxAnchor(el){ const r=el&&el.getBoundingClientRect?el.getBoundingClientRect():null; return r?{x:r.left+r.width/2,y:r.top+r.height/3}:{x:innerWidth/2,y:innerHeight/3}; }
/* مستويات الاحتفال حسب عدد الإجابات الصحيحة المتتالية */
function fxLevel(st){ return st>=10?5:st>=6?4:st>=4?3:st>=2?2:1; }
/* احتفال هادئ (المنهج الجديد): مفرقعتان صغيرتان في الأعلى والجوانب؛ من 10 نجوم ذهبية، ومن 20 تلمع أكثر — العدد ثابت */
function fxCalm(st){ comboBadge(st); const m=fxMode(); if(m==='off') return; fxCanvas(); const gold=st>=10, n=st>=20?30:22;
  for(let i=0;i<(m==='lite'?1:2);i++) setTimeout(()=>{ const x=innerWidth*(i%2?.76+Math.random()*.16:.08+Math.random()*.16); fxAdd({k:'rocket',x,y:innerHeight*.5,vx:0,vy:-8,g:.12,life:28,n,gold,tw:st>=20}); },i*220); }
function fxStars(x,y,n,tw){ for(let i=0;i<n;i++){ const a=Math.PI*2*i/n, v=2.2+Math.random()*2.6; fxAdd({k:'star',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.04,drag:.96,s:3+Math.random()*2.5,c:['#FFD23F','#FFE89A','#F5C518'][i%3],vr:.15,life:(tw?75:55)+Math.random()*20}); } }
function fxCorrect(st,el){ if(window.__ncCalm) return fxCalm(st); const m=fxMode(); comboBadge(st); if(m==='off') return; fxCanvas(); const a=fxAnchor(el), L=fxLevel(st), lite=m==='lite';
  if(L===1){ for(let i=0;i<(lite?6:12);i++) fxAdd({k:'star',x:a.x,y:a.y,vx:(Math.random()-.5)*7,vy:-3-Math.random()*4,g:.18,s:5+Math.random()*4,c:'#FFD23F',vr:.2,life:50}); return; }
  if(L===2){ for(let i=0;i<(lite?40:90);i++) fxAdd({k:'rect',x:innerWidth*Math.random(),y:-10-Math.random()*80,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,g:.05,drag:.995,s:7+Math.random()*6,c:FX_COL[i%6],vr:(Math.random()-.5)*.3,life:150}); return; }
  if(L===3){ for(const side of [0,1]) for(let i=0;i<(lite?20:45);i++){ const x=side?innerWidth+10:-10; fxAdd({k:'candy',x,y:innerHeight*.75,vx:(side?-1:1)*(4+Math.random()*6),vy:-9-Math.random()*7,g:.28,s:6+Math.random()*4,c:FX_COL[i%6],vr:(Math.random()-.5)*.4,life:120}); } return; }
  const shots=L===4?(lite?2:4):(lite?4:9);
  for(let i=0;i<shots;i++) setTimeout(()=>fxAdd({k:'rocket',x:innerWidth*(.15+Math.random()*.7),y:innerHeight,vx:(Math.random()-.5)*1.5,vy:-11-Math.random()*4,g:.12,life:40+Math.random()*12,n:L===5?70:46}),i*(L===5?260:330));
  if(L===5) for(let i=0;i<(lite?50:120);i++) fxAdd({k:i%3?'rect':'candy',x:innerWidth*Math.random(),y:-20-Math.random()*200,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,g:.05,drag:.995,s:6+Math.random()*6,c:['#12A150','#FFD23F','#2F6FED'][i%3],vr:.2,life:190});
}
function fxFeathers(el,n){ fxCanvas(); const a=fxAnchor(el); for(let i=0;i<(n||14);i++) fxAdd({k:'feather',x:a.x,y:a.y,vx:(Math.random()-.5)*8,vy:-4-Math.random()*4,g:.06,drag:.97,s:9+Math.random()*6,c:['#2F6FED','#FFD23F','#12A150','#ef4565'][i%4],vr:(Math.random()-.5)*.15,life:140}); }
function comboBadge(st){ let b=document.getElementById('comboB'); if(st<2){ if(b) b.remove(); return; }
  if(!b){ b=document.createElement('div'); b.id='comboB'; document.body.appendChild(b); comboDrag(b); } b.className='comboB l'+fxLevel(st); b.innerHTML=`🔥 ×${st}`; b.style.animation='none'; void b.offsetWidth; b.style.animation=''; }
/* مشهد الخطأ: سحابة ومطر ومظلة — ثم شمس وقوس قزح عند التصحيح */
function fxWrong(miss,el){ comboBadge(0); const m=fxMode(); if(m==='off'||!el) return; let w=el.querySelector('.fxsky'); if(!w){ w=document.createElement('div'); w.className='fxsky'; el.appendChild(w); }
  w.innerHTML=miss>=2?`<div class="cloud">☁️</div>${miss>=3?'<div class="rain">'+'<i></i>'.repeat(10)+'</div><div class="umb">☂️</div>':''}`:''; }
function fxRecover(el){ if(!el) return; const w=el.querySelector('.fxsky'); if(w) w.innerHTML='<div class="sun">☀️</div>'; if(fxMode()!=='off'){ fxCanvas(); const a=fxAnchor(el.querySelector('.stg-ch')||el); for(let i=0;i<16;i++) fxAdd({k:'star',x:a.x,y:a.y,vx:(Math.random()-.5)*8,vy:-3-Math.random()*5,g:.16,s:5+Math.random()*5,c:'#FFD23F',vr:.2,life:60}); } }
/* 🇧🇷 احتفال الختام: الشخصية تجري بعلم البرازيل عبر الشاشة وسط الألعاب النارية */
const FX_FLAG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230" width="96" height="110"><path d="M14 10 V228" stroke="#8a5a3b" stroke-width="9" stroke-linecap="round"/><circle cx="14" cy="10" r="8" fill="#FFD23F" stroke="#1d1d1b" stroke-width="3"/><g class="fxwave"><path d="M18 18 q45 -12 90 0 q45 12 88 0 v118 q-43 12 -88 0 q-45 -12 -90 0z" fill="#12A150" stroke="#1d1d1b" stroke-width="4"/><path d="M107 30 l78 48 l-78 48 l-78 -48z" fill="#FFD23F"/><circle cx="107" cy="78" r="28" fill="#2F6FED"/><path d="M80 72 q27 -8 54 10" stroke="#fff" stroke-width="5" fill="none"/><g fill="#fff"><circle cx="96" cy="88" r="2.4"/><circle cx="110" cy="94" r="2"/><circle cx="120" cy="86" r="2.2"/><circle cx="104" cy="98" r="1.8"/></g></g></svg>`;
function fxFinale(ch){ const m=fxMode(); if(m==='off') return; ch=ch||'louro'; const o=document.createElement('div'); o.className='fxrun';
  o.innerHTML=`<div class="fxrunner"><div class="fxflag">${FX_FLAG}</div>${charFull(ch,'party',130)}</div>`; document.body.appendChild(o);
  fxCanvas(); const n=m==='lite'?4:10; for(let i=0;i<n;i++) setTimeout(()=>fxAdd({k:'rocket',x:innerWidth*(.1+Math.random()*.8),y:innerHeight,vx:(Math.random()-.5)*1.5,vy:-11-Math.random()*4,g:.12,life:40+Math.random()*12,n:60,pal:[['#12A150','#FFD23F'],['#2F6FED','#fff'],['#FFD23F','#12A150']][i%3]}),i*380);
  if(m==='full') for(let i=0;i<80;i++) fxAdd({k:'rect',x:innerWidth*Math.random(),y:-20-Math.random()*200,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,g:.05,drag:.995,s:7+Math.random()*6,c:['#12A150','#FFD23F','#2F6FED'][i%3],vr:.2,life:200});
  setTimeout(()=>o.remove(),4600); }
/* 🎭 المسرح: الشخصية بجسمها كامل + فقاعة الكلام، وتتفاعل مع كل إجابة */
function stageHtml(ch,text,mood){ return `<div class="stage" data-ch="${ch}"><div class="stg-ch">${charFull(ch,mood||(ch==='thiago'?'talk':'teach'),150)}</div><div class="bubble"><div class="bn">${CHARS[ch].n}</div><div class="bt">${text}</div></div><div class="fxsky"></div></div>`; }
function stageSet(st,mood,cls,say){ const c=st.querySelector('.stg-ch'); if(!c) return; c.className='stg-ch'+(cls?' '+cls:''); c.innerHTML=charFull(st.dataset.ch,mood,150)+(cls==='bonk'?'<div class="dizzy">💫</div>':'');
  if(say!=null){ const b=st.querySelector('.bt'); if(b) b.innerHTML=say; } }
function stageReact(st,ok,streak,miss,recovered){ if(!st) return; const ch=st.dataset.ch, m=fxMode();
  if(ok){ if(recovered){ fxRecover(st); stageSet(st,ch==='louro'?'party':'happy','',ch==='karim'?'الحمد لله! 🤲 صححتها':'أخيرًا! صححتها 💪'); }
    else { const s=st.querySelector('.fxsky'); if(s) s.innerHTML=''; stageSet(st,streak>=4?'party':'happy',streak>=3?'dance':'',null); }
    fxCorrect(streak,st.querySelector('.stg-ch')); return; }
  if(m==='off'){ stageSet(st,'oops','',null); return; }
  fxWrong(miss,st);
  if(miss<=1) stageSet(st,'oops','',null);
  else if(miss===2){ if(['yara','sara','karim','lia'].includes(ch)) stageSet(st,'gag','sag2',null); else { stageSet(st,'oops','bonk',null); if(ch==='louro') setTimeout(()=>fxFeathers(st.querySelector('.stg-ch'),16),450); } }
  else { const drama={louro:'crawl',thiago:'faint',yara:'sag2',sara:'sag2',karim:'sag2',lia:'sag2'}[ch]||'sag2'; stageSet(st,ch==='louro'?'sad':'sad',drama,null); if(ch==='louro') fxFeathers(st.querySelector('.stg-ch'),8); }
}
window.addEventListener('hashchange',()=>{ try{ comboBadge(0); }catch(e){} });

/* 🔥 شارة السلسلة: بجوار زر الملاحظات، ويمكن سحبها لأي مكان ويُحفظ مكانها */
function comboDrag(b){ try{ const s=JSON.parse(localStorage.getItem('ptComboPos')||'null'); if(s){ b.style.left=s.x+'px'; b.style.top=s.y+'px'; } }catch(e){}
  let d=null; b.addEventListener('pointerdown',e=>{ const r=b.getBoundingClientRect(); d={dx:e.clientX-r.left, dy:e.clientY-r.top}; try{ b.setPointerCapture(e.pointerId); }catch(_){} e.preventDefault(); });
  b.addEventListener('pointermove',e=>{ if(!d) return; const W=innerWidth-b.offsetWidth, H=innerHeight-b.offsetHeight; const x=Math.max(0,Math.min(W,e.clientX-d.dx)), y=Math.max(0,Math.min(H,e.clientY-d.dy)); b.style.left=x+'px'; b.style.top=y+'px'; });
  const end=()=>{ if(!d) return; d=null; try{ localStorage.setItem('ptComboPos',JSON.stringify({x:parseInt(b.style.left)||80,y:parseInt(b.style.top)||20})); }catch(e){} };
  b.addEventListener('pointerup',end); b.addEventListener('pointercancel',end); }
