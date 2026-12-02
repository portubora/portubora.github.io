/* ui-home.js — الرئيسية ومسار الدروس (جزء من app.js سابقًا) */
/* ================= HOME ================= */
function ring(val, max, size, color, inner){
  const r=size/2-8, c=2*Math.PI*r, f=Math.min(1,max?val/max:0);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-f)}" transform="rotate(-90 ${size/2} ${size/2})"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" class="ringt">${inner}</text></svg>`;
}
function greet(){ const h=new Date().getHours(); return h<12?'صباح الخير':(h<18?'مساء النور':'مساء الخير'); }
function homePage(){
  const p=curP(), n=nextLesson(), pr=pendingRev(), d=getDay(n), g=p.goal||30, tc=todayCount(), due=Math.min(dueCount(),dailyCap()), w=wordOfDay(), col=lvColor(n);
  needAudio(Math.max(0,w.n));
  const si=streakInfo(), wk=(()=>{ const t=todayN(); let a=0,c=0,sec=0; for(let i=0;i<7;i++){ const x=p.days[t-i]; if(x){ a+=x.a||0; c+=x.c||0; sec+=x.s||0; } } return {a,acc:a?Math.round(c/a*100):0,sec}; })();
  const chd=p.chal&&p.chal[todayN()], rs=p.resume&&p.resume.n===n&&p.resume.part?p.resume:null, pct=rs?Math.round((rs.part-1)/rs.parts*100):(p.done[n]?100:0);
  shell('home','PortuBora 🇧🇷',`
  <div class="hello"><div class="av">${esc(displayName().slice(0,2))}</div><div><div class="hi">${greet()} يا ${esc(displayName())} 👋</div><div class="sub">${tc>=g?'🎉 حققت هدف اليوم!':(si.atRisk?'🧊 فاتك يوم والحماية أنقذت سلسلتك — حقق هدف اليوم!':'هيا نكمل هدف اليوم')}</div></div></div>
  ${pr!==null?`<button class="hero2" style="--c:#6A1B9A" id="contBtn"><div class="t"><div class="hs">🔁 دورك: درس المراجعة الشاملة · بعد ${esc(UNITS[pr][2])}</div><h3>أسئلة كثيرة على كل ما سبق لكي لا تنسى</h3></div><div class="pl">▶</div></button>`
   :`<button class="hero2" style="--c:${col}" id="contBtn"><div class="t"><div class="hs">${rs?'📌 أكمل من مكانك':(n===0&&!p.done[0]?'🚀 ابدأ الكورس':'📌 الوحدة التالية')} · الوحدة ${n+1} · ${LVR[levelOf(n)][2]}${rs?` · الجزء ${rs.part} من ${rs.parts}`:''}</div><h3>${esc(d.t)}</h3><div class="bar"><i style="width:${Math.max(4,pct)}%"></i></div></div><div class="pl">▶</div></button>`}
  <div class="st3"><div>${ring(tc,g,52,'var(--green)',`<tspan style="font-size:11px">${Math.min(tc,g)}/${g}</tspan>`)}<span>هدف اليوم</span></div><div><b>🔥 ${si.s}</b><span>يوم ${si.s?(si.freezeLeft?'· 🧊 محمية':'· 🧊 استُخدمت'):''}</span></div><div><b>💬 ${wordsLearned()}</b><span>كلمة بدأت تتعلمها · 🧠 ${wordsMastered()} متقنة</span></div></div>
  ${(maxDone()>=0)?`<div class="hsec">⚡ تمرّن الآن</div><div class="act3"><button class="hot" id="quickBtn"><div class="e">⚡</div><b>دقيقتان</b><small>5 أسئلة</small></button><button id="dailyBtn"><div class="e">📅</div><b>مراجعة اليوم</b><small>${due?due+' مستحق':'راجع'}</small></button><button data-go="challenge"><div class="e">🏆</div><b>تحدي اليوم</b><small>${chd?'✅ '+chd.s+'/10':'10 أسئلة'}</small></button></div><button class="btn sec wide hduel" data-go="duel">⚔️ تحدّى صديقًا</button>`:`<button id="dailyBtn" style="display:none"></button>`}
  ${typeof ncPlanHtml==='function'?ncPlanHtml():''}
  ${msgCard()}
  <div class="row2h"><div><div class="k">✨ كلمة اليوم</div><div style="display:flex;align-items:center;gap:6px"><b class="pt" style="font-size:1.25rem">${esc(WA(w.p))}</b><button class="say sm" data-say="${esc(WA(w.p))}">🔊</button></div><div class="small">${esc(w.m)} · ${esc(w.r)}</div></div><div><div class="k">📊 أسبوعك</div><b style="font-size:1.1rem">${minTxt(wk.sec)}</b><div class="small">${wk.a} سؤال · دقة ${wk.acc}%</div></div></div>
  ${shortcutsHtml()}
  ${IS_APP?'':`<div class="card note small">🎧 لصوت أوضح افتح الكورس في Chrome أو نزّل تطبيق الأندرويد.</div>`}
  <div class="sig"><b dir="ltr">PortuBora 🇧🇷</b> · بورتوبورا<br><small dir="ltr">AI-Powered Learning</small><br>«مَن عرف لغة قومٍ أمِنَ مكرهم»</div>`);
  $('#contBtn').onclick=()=>go(pr!==null?'rev-'+pr:'lesson-'+n);
  $('#dailyBtn').onclick=()=>go('play-daily'); const qb=$('#quickBtn'); if(qb) qb.onclick=()=>go('play-quick');
  bindMsgCard(); fetchRemoteMsg(); checkBadges(); try{ achChecks(); achShow(); }catch(e){} try{ bugHome(); }catch(e){}
  { const se=$('#scEdit'); if(se) se.onclick=()=>editShortcuts(homePage); }
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
}

/* ================= PATH ================= */
let openLevel=null;
function pathPage(){
  const p=curP(), nx=nextLesson(), prv=pendingRev();
  if(openLevel===null) openLevel=levelOf(nx);
  let h='';
  LVR.forEach(([a,b,name,code,sub,col],li)=>{
    const dn=Object.keys(p.done).map(Number).filter(x=>x>=a&&x<=b).length, tot=b-a+1;
    h+=`<div class="lvl ${openLevel===li?'open':''}" style="--c:${col}"><button class="lvh" data-lv="${li}">${ring(dn,tot,62,col,`${Math.round(dn/tot*100)}%`)}<div class="lvt"><b>${name} <span class="code">${code}</span></b><small>${sub} · ${dn}/${tot} درس</small></div><span class="chev">⌄</span></button>`;
    if(openLevel===li){
      h+='<div class="lvb">';
      UNITS.forEach(([ua,ub,ut])=>{ if(ua<a||ub>b) return;
        h+=`<div class="unit"><div class="uh">${ut}</div><div class="nodes">`;
        const ui=UNITS.findIndex(u=>u[0]===ua);
        let ni=0;
        for(let i=ua;i<=ub;i++){
          const PP=partsOf(i).length;
          if(PP>1){ const fo=firstOpenPart(i);
            for(let k=1;k<=PP;k++){ const st=partDone(i,k,p)?'done':(i===nx&&k===fo&&prv===null?'cur':(i<nx||(i===nx&&k<=fo)?'open':'lock')); const off=[0,1,2,1,0,-1,-2,-1][(ni++)%8];
              h+=`<div class="nodew" style="transform:translateX(${off*28}px)"><button class="node ${st} sub" data-ls="${i}-${k}">${st==='done'?'✓':(st==='cur'?'★':(st==='lock'?'🔒':lnum(i,k)))}</button><div class="nlab">${lnum(i,k)}. ${esc(lname(i,k))}${typeof noteChip==='function'?noteChip(i,k):''}</div>${st==='cur'?'<div class="startb">ابدأ</div>':''}</div>`; }
            continue; }
          const st=p.done[i]?'done':(i===nx&&prv===null?'cur':(i<=nx?'open':'lock')); const off=[0,1,2,1,0,-1,-2,-1][(ni++)%8];
          const rsm=p.resume&&p.resume.n===i&&p.resume.part?`<div class="small">📌 الجزء ${p.resume.part}/${p.resume.parts}</div>`:'';
          h+=`<div class="nodew" style="transform:translateX(${off*28}px)"><button class="node ${st}" data-ls="${i}">${st==='done'?'✓':(st==='cur'?'★':(st==='lock'?'🔒':lnum(i,0)))}</button><div class="nlab">${lnum(i,0)}. ${esc(getDay(i).t)}${typeof noteChip==='function'?noteChip(i,0):''}</div>${rsm}${st==='cur'?'<div class="startb">ابدأ</div>':''}</div>`;
        }
        if(ub>ua){ const unitDone=(()=>{ for(let k=ua;k<=ub;k++) if(!p.done[k]) return false; return true; })(), rd=p.rev&&p.rev[ui], rst=rd?'done':(unitDone?'cur':'lock');
          h+=`<div class="nodew"><button class="node rev ${rst}" data-rv="${ui}">${rd?'✓':'🔁'}</button><div class="nlab">🔁 مراجعة شاملة على كل ما سبق</div>${rst==='cur'?'<div class="startb">ابدأ</div>':''}</div>`; }
        h+='</div></div>';
      });
      h+='</div>';
    }
    h+='</div>';
  });
  shell('path','الدروس',h);
  document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{ const v=+b.dataset.lv; openLevel = openLevel===v ? -1 : v; pathPage(); });
  document.querySelectorAll('[data-ls]').forEach(b=>b.onclick=async()=>{ const i=b.dataset.ls; if(b.classList.contains('lock') && !(await confirmBox(`هذا الدرس ما زال مغلقًا لأن هناك دروسًا قبله لم تنهها. هل تريد أن تفتحه على أي حال؟`))) return; go('lesson-'+i); });
  document.querySelectorAll('[data-rv]').forEach(b=>b.onclick=async()=>{ if(b.classList.contains('lock') && !(await confirmBox('المراجعة الشاملة تُفتح عندما تنهي كل دروس الوحدة. هل تريد أن تفتحها على أي حال؟'))) return; go('rev-'+b.dataset.rv); });
  const cur=document.querySelector('.node.cur'); if(cur) setTimeout(()=>cur.scrollIntoView({block:'center',behavior:'smooth'}),80);
}
