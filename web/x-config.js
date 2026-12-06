/* x-config.js — إعدادات المالك والتواصل وPDF والرسائل (جزء من extras.js سابقًا) */
/* ================= إعدادات صاحب التطبيق ================= */
const APP_VER="7.0.7";
const MSG_URL='https://script.google.com/macros/s/AKfycbxjNDHm8pdxu1OOfQN_WSP97thy8wkUpggdYkH2Q2fGvLKAeriOXumrI0vCZH1U9lmtcA/exec';                        // رابط Google Apps Script (/exec) — يتحط لما المالك يبعته

/* ================= تواصل مع صاحب التطبيق ================= */
function openExt(url){ if(IS_APP){ location.href=url; return; } const a=document.createElement('a'); a.href=url; a.target='_blank'; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove(); }
function contactBox(){
  const m=document.createElement('div'); m.className='modal'; let type='💡 اقتراح';
  const types=['💡 اقتراح','✏️ تعديل في درس','👍 رأي','🐞 مشكلة'];
  m.innerHTML=`<div class="mbox"><b>🎧 الدعم والمساعدة</b><p class="small">اختر نوع الرسالة واكتبها، وتصل إلى PortuBora مباشرة.</p><div class="ctype">${types.map((t,i)=>`<button class="pchip ${i?'':'on'}" data-ct="${i}">${t}</button>`).join('')}</div><textarea class="wi" id="ctx" style="min-height:110px" placeholder="اكتب رسالتك هنا…"></textarea><div class="row2"><button class="btn" data-ok>📤 إرسال</button><button class="btn sec" data-no>إلغاء</button></div></div>`;
  document.body.appendChild(m);
  m.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{ m.querySelectorAll('[data-ct]').forEach(x=>x.classList.remove('on')); b.classList.add('on'); type=types[+b.dataset.ct]; });
  m.querySelector('[data-no]').onclick=()=>m.remove();
  m.querySelector('[data-ok]').onclick=()=>{ const t=m.querySelector('#ctx').value.trim(); if(!t){ m.querySelector('#ctx').focus(); return; }
    const lv=(()=>{ try{ return 'الوحدة '+(nextLesson()+1); }catch(e){ return ''; } })();
    const txt=`${type} — تطبيق PortuBora (نسخة ${APP_VER}${IS_APP?' أندرويد':' ويب'}${lv?' · '+lv:''})\n\n${t}`;
    m.remove(); const K={'💡 اقتراح':'sug','✏️ تعديل في درس':'edit','👍 رأي':'op','🐞 مشكلة':'bug'}[type]||'sug';
    pbOutboxAdd({kind:K,items:[{d:type+'\n'+t,page:location.hash||'#me',title:lv,q:'',ver:APP_VER,app:IS_APP?'أندرويد':'ويب',w:innerWidth+'×'+innerHeight,time:new Date().toLocaleString('ar-EG')}]}); };
}

/* ================= PDF كلمات الدرس ================= */
async function savePdf(pdf, name, msg){
  try{
    if(IS_APP&&window.AndroidApp&&AndroidApp.saveFile){ const ok=AndroidApp.saveFile(name, pdf.output('datauristring').split(',')[1]); if(msg) msg.textContent=ok?'✅ حُفظ في مجلد Download باسم '+name:'لم أستطع حفظه.'; return; }
    const dl=window.claude&&claude.use? await claude.use('downloads'):null;
    if(dl){ await dl.save({filename:name, data:pdf.output('blob')}); if(msg) msg.textContent='✅ نُزّل.'; return; }
    pdf.save(name); if(msg) msg.textContent='✅ نُزّل.';
  }catch(e){ if(msg) msg.textContent= e&&e.code==='declined'?'أُلغي.':'التنزيل غير متاح هنا.'; }
}
async function loadJsPdf(){ if(window.jspdf) return; await new Promise((res,rej)=>{ const s=document.createElement('script'); s.src= IS_APP?'jspdf.umd.min.js':'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); }
async function lessonPdf(n, msg){
  if(msg) msg.textContent='يتم تجهيز الملف… 📄';
  try{
    try{ await document.fonts.load('700 30px Cairo'); await document.fonts.load('700 30px Inter'); }catch(e){}
    await loadJsPdf();
    const d=getDay(n), ws=wordsOf(n), W=1240, H=1754, rowH=66, top0=300, per=Math.floor((H-top0-150)/rowH);
    const pages=Math.max(1,Math.ceil(ws.length/per));
    const pdf=new window.jspdf.jsPDF({orientation:'portrait',unit:'mm',format:'a4'});
    for(let pg=0;pg<pages;pg++){
      const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
      x.fillStyle='#fff'; x.fillRect(0,0,W,H);
      x.fillStyle='#0b7a45'; x.fillRect(0,0,W,150);
      const T=(t,X,y,f,col,al,dir)=>{ x.font=f+', sans-serif'; x.fillStyle=col; x.textAlign=al||'right'; x.direction=dir||'rtl'; x.fillText(t,X,y); };
      T(`الدرس ${n}: ${d.t}`,W-60,95,'800 46px Cairo','#fff','right');
      T(`كلمات الدرس — ${ws.length} كلمة${pages>1?` · صفحة ${pg+1} من ${pages}`:''}`,W-60,210,'700 30px Cairo','#333','right');
      T('Português',60,270,'800 28px Inter','#1d3f8f','left','ltr'); T('النطق',W*0.52,270,'800 28px Cairo','#1d3f8f','center'); T('المعنى',W-60,270,'800 28px Cairo','#1d3f8f','right');
      x.strokeStyle='#0b7a45'; x.lineWidth=3; x.beginPath(); x.moveTo(50,285); x.lineTo(W-50,285); x.stroke();
      ws.slice(pg*per,(pg+1)*per).forEach((w,k)=>{ const y=top0+k*rowH+40; if(k%2===0){ x.fillStyle='#f3f8f5'; x.fillRect(50,y-44,W-100,rowH); }
        const fit=(t,f,max)=>{ let s=+f.match(/(\d+)px/)[1]; x.font=f+', sans-serif'; while(x.measureText(t).width>max && s>14){ s-=2; x.font=f.replace(/\d+px/,s+'px')+', sans-serif'; } return f.replace(/\d+px/,s+'px'); };
        T(WA(w.p),62,y,fit(WA(w.p),'700 30px Inter',W*0.36),'#0b3d91','left','ltr');
        T(w.r,W*0.52,y,fit(w.r,'600 26px Cairo',W*0.26),'#444','center');
        T(w.m,W-62,y,fit(w.m,'700 28px Cairo',W*0.28),'#111','right'); });
      T('PortuBora 🇧🇷',W/2,H-60,'600 24px Cairo','#0b7a45','center');
      if(pg) pdf.addPage(); pdf.addImage(c.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,297);
    }
    await savePdf(pdf, `Palavras-Licao-${n}.pdf`, msg);
  }catch(e){ if(msg) msg.textContent='حدثت مشكلة في إنشاء الملف.'; }
}

/* ================= رسائل الشاشة الرئيسية ================= */
const MSG_BANK=[
 ['مثل برازيلي','Devagar se vai ao longe.','من يمشي على مهله يصل بعيدًا.'],
 ['مثل برازيلي','Água mole em pedra dura, tanto bate até que fura.','الماء اللين على الحجر الصلب، من كثرة الطرق يثقبه — الاستمرار يغلب.'],
 ['مثل برازيلي','Quem não arrisca não petisca.','من لا يجرّب لا يكسب.'],
 ['مثل برازيلي','Mais vale um pássaro na mão do que dois voando.','عصفور في اليد خير من عشرة على الشجرة.'],
 ['مثل برازيلي','Quem espera sempre alcança.','من صبر نال.'],
 ['مثل برازيلي','A pressa é inimiga da perfeição.','الاستعجال عدو الإتقان.'],
 ['مثل برازيلي','De grão em grão, a galinha enche o papo.','حبة بعد حبة تملأ الدجاجة حوصلتها — القليل مع القليل يكثر.'],
 ['مثل برازيلي','Antes tarde do que nunca.','أن تأتي متأخرًا خير من ألا تأتي.'],
 ['مثل برازيلي','Quem tem boca vai a Roma.','من عنده لسان يصل إلى روما — اسأل تصل.'],
 ['مثل برازيلي','Em boca fechada não entra mosca.','الفم المغلق لا يدخله الذباب — في السكوت سلامة.'],
 ['مثل برازيلي','Cada macaco no seu galho.','كل قرد على غصنه — كلٌّ في شأنه.'],
 ['مثل برازيلي','Diga-me com quem andas e te direi quem és.','أخبرني من صاحبك أخبرك من أنت.'],
 ['مثل برازيلي','Quem semeia vento colhe tempestade.','من يزرع الريح يحصد العاصفة.'],
 ['مثل برازيلي','O hábito não faz o monge.','ليس كل من لبس جبّة شيخًا.'],
 ['مثل برازيلي','Mais vale prevenir do que remediar.','الوقاية خير من العلاج.'],
 ['مثل برازيلي','Quem ri por último ri melhor.','من يضحك أخيرًا يضحك كثيرًا.'],
 ['مثل برازيلي','Uma mão lava a outra.','يد تغسل الأخرى — الناس لبعضهم.'],
 ['مثل برازيلي','Filho de peixe, peixinho é.','ابن البط عوّام.'],
 ['مثل برازيلي','Casa de ferreiro, espeto de pau.','باب النجار مخلّع.'],
 ['مثل برازيلي','Não adianta chorar pelo leite derramado.','لا فائدة من البكاء على الحليب المسكوب — ما فات مات.'],
 ['مثل برازيلي','Cão que ladra não morde.','الكلب الذي ينبح لا يعض.'],
 ['مثل برازيلي','A união faz a força.','الاتحاد قوة.'],
 ['مثل برازيلي','Quem não tem cão caça com gato.','من ليس عنده كلب يصطاد بقطة — تصرّف بما معك.'],
 ['مثل برازيلي','Longe dos olhos, longe do coração.','بعيد عن العين بعيد عن القلب.'],
 ['مثل برازيلي','Há males que vêm para o bem.','رُبّ ضارة نافعة.'],
 ['مثل برازيلي','Deus ajuda quem cedo madruga.','الله يساعد من يستيقظ مبكرًا.'],
 ['مثل برازيلي','Gato escaldado tem medo de água fria.','من احترق بالحساء يخشى حتى الماء البارد.'],
 ['مثل برازيلي','Quem planta colhe.','من يزرع يحصد.'],
 ['مثل برازيلي','A prática leva à perfeição.','التمرين يوصلك إلى الإتقان.'],
 ['مثل برازيلي','Nem tudo que reluz é ouro.','ليس كل ما يلمع ذهبًا.'],
 ['مثل برازيلي','Quem procura acha.','من يبحث يجد.'],
 ['مثل برازيلي','Tempo é dinheiro.','الوقت من ذهب.'],
 ['مثل برازيلي','Amigos, amigos, negócios à parte.','الأصدقاء أصدقاء والعمل عمل.'],
 ['مثل برازيلي','Querer é poder.','من يريد يستطيع.'],
 ['تعبير برازيلي','Tô de boa.','أنا مسترخٍ / بخير.'],
 ['تعبير برازيلي','Que saudade!','اشتقت إليك كثيرًا! (كلمة saudade ليس لها ترجمة واحدة: حنين وشوق)'],
 ['تعبير برازيلي','Fica à vontade.','خذ راحتك.'],
 ['تعبير برازيلي','Bom apetite!','بالهنا والشفا!'],
 ['تعبير برازيلي','Saúde!','يرحمكم الله (بعد العطسة) / في صحتك.'],
 ['تعبير برازيلي','Valeu!','تسلم! / شكرًا (عامية).'],
 ['تعبير برازيلي','Nossa!','يا إلهي! / يا سلام! (تعجب)'],
 ['تعبير برازيلي','Se Deus quiser.','إن شاء الله.'],
 ['تعبير برازيلي','Graças a Deus.','الحمد لله.'],
 ['تعبير برازيلي','Boa sorte!','بالتوفيق!'],
 ['تعبير برازيلي','Fica com Deus.','في رعاية الله (عندما تودّع أحدًا).'],
 ['تعبير برازيلي','Tudo certo.','كل شيء على ما يرام.'],
 ['تعبير برازيلي','Com licença.','عن إذنك / لو سمحت.'],
 ['تعبير برازيلي','Não tem problema.','لا توجد مشكلة.'],
 ['تعبير برازيلي','Pode deixar!','اتركها عليّ! / حاضر.'],
 ['تعبير برازيلي','Imagina!','لا بأس! (رد على شكرًا)'],
 ['تعبير برازيلي','Bora!','هيا بنا!'],
 ['تعبير برازيلي','Que legal!','رائع جدًا!'],
 ['تعبير برازيلي','Tá bom.','حسنًا.'],
 ['تعبير برازيلي','Sem dúvida.','بدون شك.'],
 ['تعبير برازيلي','Tanto faz.','لا فرق عندي.'],
 ['نصيحة','','ادرس 15 دقيقة كل يوم، أفضل من ساعتين مرة في الأسبوع.'],
 ['نصيحة','','تكلّم بصوت عالٍ وأنت تدرس — سمعك ولسانك يجب أن يعتادا معًا.'],
 ['نصيحة','','لا تخف من الخطأ: البرازيليون يحبون الأجنبي الذي يحاول أن يتكلم.'],
 ['نصيحة','','غيّر لغة هاتفك إلى البرتغالية أسبوعًا واحدًا، وستتعلم كلمات كثيرة دون أن تشعر.'],
 ['نصيحة','','اسمع أغنية برازيلية تحبها واقرأ كلماتها وأنت تسمع.'],
 ['نصيحة','','قبل أن تنام اكتب 3 جمل عن يومك بالبرتغالية.'],
 ['نصيحة','','وأنت تشتري أي شيء، قل اسمه بالبرتغالية في ذهنك.'],
 ['نصيحة','','مرة في الأسبوع ادخل «راجع أخطاءك» من تبويب المراجعة.'],
 ['نصيحة','','شاهد مسلسلًا برازيليًا بترجمة برتغالية وليس عربية.'],
 ['نصيحة','','قل جملة واحدة على الأقل كل يوم لشخص برازيلي: أمين الصندوق، الجار، السائق.'],
 ['نصيحة','','استخدم «قلّد النطق»: اسمع وكرر فورًا بنفس النغمة.'],
 ['نصيحة','','احفظ الجمل كاملة وليس الكلمات وحدها — الجملة تبقى في الذهن أكثر.'],
 ['نصيحة','','علّم أحدًا من عائلتك ما تعلمته اليوم — من يعلّم يتعلم مرتين.'],
 ['نصيحة','','إذا نسيت كلمة، صِفها بكلمات أخرى. هذه مهارة مهمة جدًا.'],
 ['نصيحة','','الأصوات الأنفية (ão، õe) تأتي بالتكرار، لا تستعجل.'],
 ['نصيحة','','ضع أوراقًا لاصقة على أشياء البيت بأسمائها البرتغالية.'],
 ['نصيحة','','كل يوم تعلّم فعلًا واحدًا من «تصريف الأفعال» وكوّن به جملة.'],
 ['نصيحة','','اقرأ عنوان خبر برازيلي واحد كل يوم.'],
 ['نصيحة','','عُدّ أي شيء بالأرقام البرتغالية: الدرج، المال، الخطوات.'],
 ['نصيحة','','عندما تسمع كلمة جديدة في الشارع، سجّلها وابحث عنها في القاموس.'],
 ['نصيحة','','تكلّم مع نفسك بالبرتغالية وأنت تفعل شيئًا: «Agora eu vou cozinhar».'],
 ['نصيحة','','صوّر شيئًا وقل اسمه وأنت ترسله لأحد بالبرتغالية.'],
 ['نصيحة','','إذا شعرت بالملل، ادرس 5 دقائق فقط — الاستمرار أهم من الكمية.'],
 ['نصيحة','','الخطأ في الـ gênero (o / a) عادي، والبرازيلي سيفهمك. أكمل الكلام.'],
 ['نصيحة','','جرّب «حوارات الاستماع» بدون ترجمة أولًا، ثم بالترجمة.'],
 ['تذكير','','🔥 لا تقطع السلسلة! أنجز هدف اليوم.'],
 ['تذكير','','📅 لديك مراجعة مستحقة؟ هذه أهم 5 دقائق في يومك.'],
 ['تذكير','','⚡ هل قمت بتحدي اليوم؟ نافس عائلتك!'],
 ['تذكير','','🎧 اسمع حوار درس قديم بدون ترجمة.'],
 ['تذكير','','🗣️ قم بـ 5 دقائق «قلّد النطق» اليوم.'],
 ['تذكير','','📝 يوجد اختبار وحدة ينتظرك في «الأدوات».'],
 ['تذكير','','📚 افتح «كلمات دروسي» وراجع كلمات آخر درس.'],
 ['تذكير','','🌙 زُر «ركن العرب» وتعرّف على كلمات برتغالية أصلها عربي.'],
 ['تذكير','','✍️ اكتب موضوعًا قصيرًا من «مواضيع كتابة» ودع المعلم يصححه.'],
 ['تذكير','','🔤 تعلّم تصريف فعل جديد اليوم.']
];
function dailyMsg(){ const t=todayN(); const m=MSG_BANK[((t*7)%MSG_BANK.length+MSG_BANK.length)%MSG_BANK.length]; return {id:'d'+t, k:m[0], pt:m[1], ar:m[2]}; }
function msgFrom(m){ return m.from?new Date(m.from):(m.ts?new Date(m.ts):new Date(0)); }
function msgTo(m){ return m.to?new Date(m.to):(m.until?new Date(m.until+'T23:59:59'):null); }
function msgActive(m,now){ now=now||new Date(); const f=msgFrom(m), t=msgTo(m); return f<=now && (!t||t>now); }
function remoteList(){ try{ const v=JSON.parse(localStorage.getItem('ptRemoteList')||'null'); if(Array.isArray(v)) return v; const o=JSON.parse(localStorage.getItem('ptRemoteMsg')||'null'); return o&&o.id?[o]:[]; }catch(e){ return []; } }
function currentMsg(){
  try{ const now=new Date(), act=remoteList().filter(m=>m&&m.id&&!/^(up_|rp_|bg_|sp_|dp_|cq_)/.test(m.id)&&msgActive(m,now)).sort((x,y)=>msgFrom(y)-msgFrom(x));
    if(act.length) return {...act[0], remote:1}; }catch(e){}
  return dailyMsg();
}
function msgCard(){
  const m=currentMsg(); if(!m) return '';
  const icon={'مثل برازيلي':'🇧🇷','تعبير برازيلي':'💬','نصيحة':'💡','تذكير':'⏰'}[m.k]||'📣';
  return `<div class="card msgc" id="msgc">${m.k?`<div class="mh"><span class="small">${icon+' '+esc(m.k)}</span></div>`:''}
    ${m.pt?`<div class="mpt"><button class="say sm" data-say="${esc(m.pt)}">🔊</button><b class="pt">${esc(m.pt)}</b></div>`:''}${m.ar?`<div>${esc(m.ar)}</div>`:''}${m.link?`<a class="link" href="${esc(m.link)}" target="_blank" rel="noopener">${esc(m.linkText||'افتح')}</a>`:''}</div>`;
}
let MSG_TMR=0;
function bindMsgCard(){ clearTimeout(MSG_TMR); const now=Date.now(); let nx=Infinity; remoteList().forEach(m=>{ [msgFrom(m),msgTo(m)].forEach(d=>{ if(d&&d.getTime()>now) nx=Math.min(nx,d.getTime()); }); }); if(nx<now+864e5) MSG_TMR=setTimeout(()=>{ if(location.hash.replace('#','') in {'':1,home:1}) homePage(); }, nx-now+1000); }
let MSG_FETCHED=false;
/* 📣 بيانات التواصل في الرسائل المرسلة — مؤقت حتى الرفع على المتجر: عند الرفع ضع رابط المتجر في PB_STORE (أو احذف PB_CONTACT) */
const PB_STORE='https://portubora.github.io/app';
function pbPromo(){ return `🦜 PortuBora — كورس البرتغالية البرازيلية للعرب\n📲 حمّل التطبيق: ${PB_STORE}`; }
function msgUrl(){ try{ return MSG_URL || localStorage.getItem('ptMsgUrl') || ''; }catch(e){ return MSG_URL; } }
function fetchRemoteMsg(force){
  try{ if(IS_APP) gwFetch(); }catch(e){}
  const u=msgUrl(); if(!u || (MSG_FETCHED&&!force)) return; MSG_FETCHED=true;
  fetch((typeof pbMsgQ==='function'?pbMsgQ(u):u)+((typeof pbMsgQ==='function'?pbMsgQ(u):u).includes('?')?'&':'?')+'t='+Date.now()).then(r=>r.ok?r.json():null).then(j=>{ if(!j) return;
    const list=Array.isArray(j)?j:(j&&j.id?[j]:[]); const old=localStorage.getItem('ptRemoteList'), nv=JSON.stringify(list);
    localStorage.setItem('ptRemoteList', nv); localStorage.removeItem('ptRemoteMsg');
    try{ dlgFetch(); }catch(e){} try{ if(IS_APP&&AndroidApp.setMsgUrl) AndroidApp.setMsgUrl(typeof pbMsgQ==='function'?pbMsgQ(u):u, list.filter(m=>m&&m.id&&msgActive(m)).map(m=>m.id).join(',')); }catch(e){}
    if(old!==nv && location.hash.replace('#','') in {'':1,home:1}){ homePage(); } else { try{ pbBellChip(); pbUpdCard(); }catch(e){} } }).catch(()=>{});
}

/* 📤 صندوق الإرسال: الرسالة تُحفظ فورًا ويظهر التأكيد مباشرة، ثم تُرسل في الخلفية — وإن لم يوجد إنترنت تُرسل تلقائيًا عند عودته */
function pbOutbox(){ try{ return JSON.parse(localStorage.getItem('ptOutbox')||'[]'); }catch(e){ return []; } }
function pbOutboxSave(L){ try{ localStorage.setItem('ptOutbox',JSON.stringify(L.slice(-100))); }catch(e){} }
function pbOutboxAdd(msg,silent){ const L=pbOutbox(); L.push(Object.assign({oid:Date.now().toString(36)+Math.random().toString(36).slice(2,6)},msg)); pbOutboxSave(L);
  if(!silent) toastMini(navigator.onLine===false?'📥 حُفظت رسالتك، وسنرسلها تلقائيًا عند توفر الإنترنت':'✅ وصلت رسالتك إلى PortuBora. شكرًا لك!');
  setTimeout(pbOutboxFlush,50); }
let PB_OB_BUSY=false;
async function pbOutboxFlush(){ if(PB_OB_BUSY) return; const u=(typeof msgUrl==='function')?msgUrl():''; if(!u) return; let L=pbOutbox(); if(!L.length) return; PB_OB_BUSY=true;
  try{ const A=(typeof accGet==='function'&&accGet())||{}, p=curP();
    for(const m of L){ try{ const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'bug',kind:m.kind||'bug',items:m.items,nick:A.n||p.lgName||p.name||'متعلم',e:A.e||'',uid:(typeof lgId==='function'?lgId():'')})}).then(x=>x.json());
        if(r&&r.ok){ pbOutboxSave(pbOutbox().filter(x=>x.oid!==m.oid)); try{ localStorage.removeItem('ptMyMsgs'); setTimeout(()=>{ try{ pbBellRefresh(); }catch(e){} },800); }catch(e){} } else break; }catch(e){ break; } } }finally{ PB_OB_BUSY=false; } }
window.addEventListener('online',()=>setTimeout(pbOutboxFlush,1500)); setTimeout(pbOutboxFlush,4000); setInterval(pbOutboxFlush,3*60000);
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') setTimeout(pbOutboxFlush,1500); });

/* 🎧 الدعم والمساعدة v2: خانات تصنيف لكل نوع + نص الرسالة منفصل */
function pbLessonOpts(sel){ try{ const F=ncFlat(), D=ncDone(); let lim=F.length-1; try{ lim=ncOpenIdx(F); }catch(e){} return F.map((l,i)=>(!l.rev&&!l.all&&(i<=lim||D[i]))?`<option value="${i}" ${i===sel?'selected':''}>الدرس ${i+1}: ${esc(l.t)}</option>`:'').join(''); }catch(e){ return ''; } }
function contactBox(pref){ pref=pref||{};
  const T=[['bug','🐞 مشكلة'],['edit','✏️ تعديل في درس'],['op','👍 رأي'],['sug','💡 اقتراح'],['acc','🔑 الحساب والتفعيل']]; let K=pref.k||'bug';
  const cur=(()=>{ try{ if(window.__ncActiveLessonIndex!=null) return window.__ncActiveLessonIndex; const D=ncDone(); return Math.max(0,...Object.keys(D).map(Number)); }catch(e){ return 0; } })();
  const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100005;
  const chips=(name,arr,on)=>`<div class="ctype" data-g="${name}">${arr.map(([v,t])=>`<button type="button" class="pchip ${v===on?'on':''}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const fields=k=>{ const L=`<select class="wi" id="cfL">${pbLessonOpts(cur)}</select>`;
    if(k==='bug') return `<div class="cfl">أين المشكلة؟</div>${chips('where',[['lesson','📘 في درس'],['general','⚙️ في التطبيق عامةً']],'lesson')}<div id="cfLw">${L}</div><div class="cfl">اكتب المشكلة</div>`;
    if(k==='edit') return `<div class="cfl">الدرس</div>${L}<div class="cfl">ما الذي يحتاج تعديلًا؟</div>${chips('field',[['word','كلمة'],['tr','ترجمة'],['pron','نطق'],['exp','شرح'],['q','سؤال']],'tr')}<input class="wi" id="cfC" placeholder="المكتوب حاليًا (اختياري)"><input class="wi" id="cfF" placeholder="الصحيح في رأيك (اختياري)" style="margin-top:6px"><div class="cfl">ملاحظات</div>`;
    if(k==='op') return `<div class="cfl">رأيك عن</div>${chips('about',[['app','التطبيق عامةً'],['lessons','الدروس'],['qs','الأسئلة'],['ai','المعلم الذكي'],['look','الشكل']],'app')}<div class="cfl">تقييمك</div><div class="cfstars" id="cfS">${[1,2,3,4,5].map(n=>`<button type="button" data-s="${n}">☆</button>`).join('')}</div><div class="cfl">اكتب رأيك</div>`;
    if(k==='acc') return `<div class="cfl">الموضوع</div>${chips('topic',[['act','طلب تفعيل أو تجديد'],['login','مشكلة في الدخول'],['pass','نسيت كلمة السر'],['other','أخرى']],pref.topic||'act')}${(()=>{ try{ const a=accGet(); return a&&a.e?`<div class="small" style="margin:4px 0">إيميل الحساب: <bdi dir="ltr">${esc(a.e)}</bdi></div>`:''; }catch(e){ return ''; } })()}<div class="cfl">التفاصيل</div>`;
    return `<div class="cfl">المجال</div>${chips('area',[['lesson','📘 درس جديد'],['feature','✨ ميزة جديدة'],['improve','🔧 تحسين موجود']],'feature')}<input class="wi" id="cfT" placeholder="عنوان قصير للاقتراح"><div class="cfl">التفاصيل</div>`; };
  const draw=()=>{ m.innerHTML=`<div class="mbox" style="max-height:88vh;overflow:auto"><b>🎧 الدعم والمساعدة</b><p class="small" style="margin:4px 0">اختر نوع الرسالة، ثم املأ الخانات، وتصل إلى PortuBora مباشرة.</p>${chips('kind',T,K)}<div id="cfX">${fields(K)}</div><textarea class="wi" id="ctx" style="min-height:96px" placeholder="اكتب رسالتك هنا…"></textarea><div class="row2"><button class="btn" data-ok>📤 إرسال</button><button class="btn sec" data-no>إلغاء</button></div><button type="button" class="btn sec wide" id="cfMine" style="margin-top:8px">📬 رسائلي وردود PortuBora</button></div>`; bind(); { const mb=m.querySelector('#cfMine'); if(mb) mb.onclick=()=>{ m.remove(); if(document.querySelector('#trLock,#acForm,#pbLock')) pbMyMsgsModal(); else go('mymsgs'); }; } };
  let stars=0;
  const val=g=>{ const b=m.querySelector(`[data-g="${g}"] .on`); return b?b.dataset.v:''; };
  const bind=()=>{ m.querySelectorAll('[data-g]').forEach(gr=>gr.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ if(gr.dataset.g==='kind'){ K=b.dataset.v; stars=0; draw(); return; } gr.querySelectorAll('[data-v]').forEach(x=>x.classList.remove('on')); b.classList.add('on'); if(gr.dataset.g==='where'){ const w=m.querySelector('#cfLw'); if(w) w.hidden=b.dataset.v!=='lesson'; } }));
    m.querySelectorAll('#cfS [data-s]').forEach(b=>b.onclick=()=>{ stars=+b.dataset.s; m.querySelectorAll('#cfS [data-s]').forEach(x=>x.textContent=+x.dataset.s<=stars?'★':'☆'); });
    m.querySelector('[data-no]').onclick=()=>m.remove();
    m.querySelector('[data-ok]').onclick=()=>{ const t=m.querySelector('#ctx').value.trim(); if(!t&&K!=='op'&&K!=='acc'){ m.querySelector('#ctx').focus(); toastMini('اكتب رسالتك أولًا'); return; } if(K==='op'&&!stars&&!t){ toastMini('اختر تقييمًا أو اكتب رأيك'); return; }
      const F=ncFlat(), li=m.querySelector('#cfL')?+m.querySelector('#cfL').value:-1, f={};
      if(K==='bug'){ f.where=val('where'); if(f.where==='lesson'&&li>=0){ f.li=li; f.lesson=`الدرس ${li+1}: ${F[li].t}`; } }
      if(K==='edit'){ if(li>=0){ f.li=li; f.lesson=`الدرس ${li+1}: ${F[li].t}`; } f.field=val('field'); const c=m.querySelector('#cfC').value.trim(), x=m.querySelector('#cfF').value.trim(); if(c) f.cur=c; if(x) f.fix=x; }
      if(K==='op'){ f.about=val('about'); if(stars) f.stars=stars; }
      if(K==='acc'){ f.topic=val('topic'); try{ const a=accGet(); if(a&&a.e) f.email=a.e; }catch(e){} if(pref.dev) f.dev=pref.dev; }
      if(K==='sug'){ f.area=val('area'); const tt=m.querySelector('#cfT').value.trim(); if(tt) f.title=tt; }
      m.remove(); pbOutboxAdd({kind:K,items:[{d:t||(K==='acc'?({act:'طلب تفعيل أو تجديد',login:'مشكلة في الدخول',pass:'نسيت كلمة السر'}[f.topic]||'رسالة بخصوص الحساب'):''),f,page:location.hash||'#me',title:'',q:'',ver:APP_VER,app:IS_APP?'أندرويد':'ويب',w:innerWidth+'×'+innerHeight,time:new Date().toLocaleString('ar-EG')}]}); }; };
  if(!document.getElementById('cfCss')){ const c=document.createElement('style'); c.id='cfCss'; c.textContent='.cfl{font-weight:800;font-size:13px;color:#0B6B3A;margin:10px 0 4px}.cfstars button{font-size:28px;border:0;background:none;color:#F2B705;padding:0 2px}#cfX select.wi{width:100%;direction:rtl;padding-inline-start:12px;padding-inline-end:34px;text-overflow:ellipsis}'; document.head.appendChild(c); }
  document.body.appendChild(m); draw(); if(pref.t){ const x=m.querySelector('#ctx'); if(x) x.value=pref.t; }
}
