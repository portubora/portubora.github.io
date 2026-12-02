/* x-speech.js — صفحة فرعية والمايك (جزء من extras.js سابقًا) */
/* ===== الإضافات: النطق بالمايك، القراءة، الاختبارات، القواعد، تصريف الأفعال، ركن العرب، المصادر، Celpe-Bras، التحدي اليومي، ترتيب العائلة ===== */

/* ---------- صفحة فرعية بزرار خروج ---------- */
function subPage(title, back){
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">${title}</div></div><div id="stp" class="stp"></div>`,{full:true});
  $('#lsX').onclick=()=>go(back||'tools');
  return $('#stp');
}

/* ================= التعرف على الكلام (المايك) ================= */
function micSupported(){ return (IS_APP && window.AndroidApp && typeof AndroidApp.listen==='function') || !!(window.SpeechRecognition||window.webkitSpeechRecognition); }
function listenPt(cb, ev, lang){
  // Native/browser recognition may fail during first-time warmup. Restart once for
  // transient errors only, preserving language and the user-initiated mic action.
  let retry=0,finished=false;
  const run=()=>_pbListenPtCore((alts,err)=>{
    if(finished)return;
    if((!alts||!alts.length)&&['busy','no-speech','nomatch','client','timeout','nosvc'].includes(err)&&retry<1){
      retry++;if(ev)ev('restarting');setTimeout(run,err==='busy'?1150:850);return;
    }
    finished=true;cb(alts,err);
  },ev,lang);
  run();
}
function _pbListenPtCore(cb, ev, lang){
  if(IS_APP && window.AndroidApp && typeof AndroidApp.listen==='function'){
    // Native, in-page microphone. No Android recognition window or activity is launched.
    let completed=false, part=null;
    let timeout=null;
    const finish=(alternatives,error)=>{
      if(completed) return;
      completed=true;
      clearTimeout(timeout);
      if(window.onSpeech===handler) window.onSpeech=null;
      cb(alternatives,error);
    };
    const handler=value=>{
      if(completed) return;
      const s=String(value==null?'':value);
      if(s.startsWith('#part')){ const v=s.slice(5).split('|').filter(Boolean); if(v.length) part=v; return; }
      if(s==='#ready'){ if(ev) ev('ready'); return; }
      if(s==='#end'){ if(ev) ev('end'); return; }
      if(s.startsWith('#err')){
        const code=Number(s.slice(4));
        const codeMap={0:'nosvc',1:'network',2:'network',3:'audio',4:'network',5:'client',6:'no-speech',7:'nomatch',8:'busy',9:'not-allowed',10:'busy',11:'nosvc',12:'language',13:'language'};
        /* الكلمات القصيرة (oi, eu, e): أحيانًا يرفضها التعرّف في النهاية رغم أنه سمعها جزئيًا — نستعمل ما سمعه */
        if((code===6||code===7)&&part&&part.length){ finish(part,''); return; }
        finish(null,codeMap[code]||'err'); return;
      }
      finish(s?s.split('|').filter(Boolean):(part&&part.length?part:null),s||(part&&part.length)?'': 'nomatch');
    };
    window.onSpeech=handler;
    timeout=setTimeout(()=>finish(null,'timeout'),12500);
    try{ if(typeof AndroidApp.setLang==='function') AndroidApp.setLang(lang||'pt-BR'); }catch(e){}
    try{ if(!AndroidApp.listen()) finish(null,'nosvc'); }
    catch(e){finish(null,'nosvc');}
    return;
  }
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ cb(null,'unsupported'); return; }
  try{
    const r=new SR(); r.lang=lang||'pt-BR'; r.maxAlternatives=5; r.interimResults=true; let got=false, part=null;
    r.onstart=()=>ev&&ev('ready'); r.onspeechend=()=>ev&&ev('end');
    r.onresult=e=>{ const res=e.results[0]; const a=[]; for(let i=0;i<res.length;i++) a.push(res[i].transcript); if(!res.isFinal){ part=a; return; } if(got) return; got=true; cb(a); };
    r.onerror=e=>{ if(!got){ got=true; if(part&&/no-speech|nomatch/.test(e.error||'')) cb(part); else cb(null, e.error||'err'); } };
    r.onend=()=>{ if(!got){ got=true; if(part) cb(part); else cb(null,'nomatch'); } };
    r.start();
  }catch(e){ cb(null,'err'); }
}
const wtok=t=>bare(t).replace(/[^a-z0-9\s'-]/g,' ').split(/\s+/).filter(Boolean);
/* ما يسمعه التعرّف أحيانًا بدل الكلمات القصيرة جدًا */
const SHORT_EQ={oi:['oi','oy','oie','oii','hoi','ói'],eu:['eu','el','éu','eo','e u'],e:['e','é','ê','eh','he','i'],'é':['e','é','ê','eh','he'],a:['a','á','à','ah','ha'],o:['o','ó','ô','oh','ou'],ai:['ai','aí','ahi','hai'],'aí':['ai','aí'],sim:['sim','si','sin','sim sim'],nao:['não','nao','no','nã','naum'],ja:['já','ja','jah'],la:['lá','la','lah'],tu:['tu','tú'],me:['me','mi'],te:['te','ti','chi'],se:['se','si'],mas:['mas','mais'],mais:['mais','mas'],pai:['pai','pi','pay'],mae:['mãe','mae','mãi'],avo:['avó','avô','avo'],tchau:['tchau','chau','ciao','tchao','tiao']};
/* 🎙️ مقارنة متسامحة: نقارن «الصوت» لا الإملاء — الخدمة كثيرًا ما تكتب كلمة قريبة النطق (mão/não، fala/falo، vinte/vinti)
   فنحوّل الكلمتين لصيغة صوتية مبسطة ونقبل فرقًا صغيرًا حسب طول الكلمة. */
function spSnd(w){ return String(w).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/^h/,'').replace(/ç/g,'s').replace(/lh/g,'li').replace(/nh/g,'ni').replace(/ch/g,'x').replace(/qu(?=[ei])/g,'k').replace(/qu/g,'kw')
  .replace(/c(?=[ei])/g,'s').replace(/c/g,'k').replace(/g(?=[ei])/g,'j').replace(/gu(?=[ei])/g,'g').replace(/([aeiou])s(?=[aeiou])/g,'$1z').replace(/ss/g,'s')
  .replace(/z$/,'s').replace(/rr/g,'r').replace(/y/g,'i').replace(/w/g,'v').replace(/(.)\1+/g,'$1')
  .replace(/(?:am|ao|an)$/,'aw').replace(/(?:em|en)$/,'ei').replace(/m$/,'n').replace(/e$/,'i').replace(/es$/,'is').replace(/o$/,'u').replace(/os$/,'us').replace(/l$/,'u'); }
function spLev(a,b){ const m=a.length,n=b.length; if(!m) return n; if(!n) return m; let p=[...Array(n+1).keys()]; for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; }
function spSoundEq(t,h){ if(!t||!h) return false; const a=spSnd(t), b=spSnd(h); if(a===b) return true; const L=Math.max(a.length,b.length); if(L<3) return false; const d=spLev(a,b); if(L<=4) return d<=1&&a[0]===b[0]; return L<=6?d<=1:d<=2; }
function scoreSpeech(target, alts){
  const digitMap={'0':'zero','1':'um','2':'dois','3':'três','4':'quatro','5':'cinco','6':'seis','7':'sete','8':'oito','9':'nove','10':'dez','11':'onze','12':'doze','13':'treze','14':'quatorze','15':'quinze','16':'dezesseis','17':'dezessete','18':'dezoito','19':'dezenove','20':'vinte'};
  alts=(alts||[]).map(a=>String(a).replace(/\b(?:[0-9]|1[0-9]|20)\b/g,d=>digitMap[d]||d));
  const T=wtok(target), eq=(t,h)=>h===t||(t.length>3&&h.slice(0,t.length-1)===t.slice(0,-1))||((SHORT_EQ[t]||[]).some(v=>bare(v)===h))||spSoundEq(t,h); let best={score:0, hit:T.map(()=>false), heard:''};
  (alts||[]).forEach(a=>{ const H=wtok(a), n=T.length, m=H.length, L=[...Array(n+1)].map(()=>Array(m+1).fill(0));
    for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) L[i][j]=eq(T[i],H[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
    const hit=T.map(()=>false); let i=0,j=0; while(i<n&&j<m){ if(eq(T[i],H[j])){ hit[i]=true; i++; j++; } else if(L[i+1][j]>=L[i][j+1]) i++; else j++; }
    let s=L[0][0]/Math.max(1,n); const extra=Math.max(0,m-n-2); if(extra) s*=n/(n+extra); s=Math.round(s*100);
    if(s>best.score||!best.heard) best={score:s, hit, heard:a}; });
  return best;
}
function micErrText(err){
  return ({unsupported:'هذا المتصفح لا يدعم التعرف على الكلام. جرّب Chrome أو تطبيق الأندرويد.', nosvc:'خدمة التعرف على الكلام غير متاحة أو غير مفعّلة. فعّل خدمة التعرّف الصوتي من إعدادات الهاتف.', 'not-allowed':'يجب أن تسمح للصفحة باستخدام الميكروفون. وإذا كنت تفتح الكورس داخل Claude فقد يكون الميكروفون مغلقًا — جرّب التطبيق.', 'service-not-allowed':'الميكروفون غير متاح هنا. جرّب تطبيق الأندرويد.', nomatch:'لم أسمع شيئًا واضحًا. قرّب الهاتف وقل الجملة مرة أخرى. 💡 الكلمات القصيرة جدًا (oi، eu، e): قلها مرتين متتاليتين، مثل «oi oi».', 'no-speech':'لم أسمع صوتًا. اضغط وقل الجملة بعد الصافرة. 💡 الكلمات القصيرة جدًا: قلها مرتين متتاليتين، مثل «eu eu».', network:'تعذّر الاتصال بخدمة التعرف على الكلام. تأكد من الإنترنت وإعدادات الخدمة.', audio:'تعذّر تشغيل التسجيل الصوتي. تحقق من إذن الميكروفون وأنه ليس مستخدمًا في تطبيق آخر.', busy:'خدمة التعرف الصوتي مشغولة. انتظر لحظة ثم أعد المحاولة.', client:'تعذّر بدء الميكروفون. أعد المحاولة أو تجاوز الكلمة الحالية دون خسارة.', language:'حزمة اللغة البرتغالية البرازيلية غير متاحة في خدمة التعرف الصوتي.', timeout:'لم تستجب خدمة التعرّف. أعد المحاولة أو تجاوز الكلمة الحالية دون خسارة.'})[err]||'حدثت مشكلة في الميكروفون. حاول مرة أخرى.';
}
/* زرار مايك صغير + نتيجة مختصرة، بيتحط تحت أي جملة */
function micWidget(target){
  if(!micSupported()) return `<div class="small center" style="opacity:.7;margin-top:8px">🎙️ تقييم النطق بالميكروفون متاح في تطبيق الأندرويد وفي Chrome.</div>`;
  const id='mw'+Math.random().toString(36).slice(2,7);
  setTimeout(()=>{ const b=document.getElementById(id); if(!b) return; const out=document.getElementById(id+'o'), lab=document.getElementById(id+'l');
    const show=()=>setTimeout(()=>{ try{ out.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){} },60);
    b.onclick=()=>{ b.disabled=true; b.classList.add('rec'); lab.textContent='⏳ ثانية…'; out.innerHTML='';
      listenPt((alts,err)=>{ b.disabled=false; b.classList.remove('rec'); lab.textContent='اضغط 🎙️ وقل الجملة مرة أخرى';
        if(!alts){ out.innerHTML=`<div class="micerr">${micErrText(err)}</div>`; show(); return; }
        const r=scoreSpeech(target, alts); let k=0;
        const colored=target.split(/\s+/).map(w=>{ const ok=wtok(w).length? r.hit[k++] : true; return `<span class="${ok?'wok':'wno'}">${esc(w)}</span>`; }).join(' ');
        const msg=r.score>=85?'🌟 ممتاز!':r.score>=60?'👍 قريب! ركّز على الأحمر':'🔁 اسمع وحاول مرة أخرى';
        if(r.score>=85) sfxOk(); else sfxBad();
        const p=curP(); p.speak=p.speak||{n:0,good:0}; p.speak.n++; if(r.score>=85) p.speak.good++; persist();
        out.innerHTML=`<div class="micres ${r.score>=85?'good':r.score>=60?'mid':'bad'}"><div class="mscore">${r.score}%</div><div class="mbody"><b>${msg}</b><div class="pt mline">${colored}</div><div class="small">سمعتك: «<span class="pt">${esc(r.heard)}</span>»</div></div></div>`; show(); },
      st=>{ if(st==='ready') lab.textContent='🔴 أسمعك… تكلّم الآن'; if(st==='end') lab.textContent='⏳ أقيّم نطقك…'; }); };
  },50);
  return `<div class="microw"><button class="micbtn" id="${id}" title="قيّم نطقي">🎙️</button><span class="small" id="${id}l">اضغط 🎙️ وقل الجملة، وأنا أقيّم نطقك</span></div><div id="${id}o"></div>`;
}
