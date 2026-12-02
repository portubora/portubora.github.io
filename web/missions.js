/* missions.js — 🎯 مهمات الحوار التمثيلي: هدف واضح، جمل تحضيرية، ✓ لكل جزء، وتقييم في النهاية */
const MISSIONS=[
 {id:'pad',e:'🥖',t:'فطور من المخبز',role:'a baker at a padaria (bakery) in Brazil',
  g:['سلّم على البائع','اطلب خبزًا','اطلب مشروبًا','اسأل عن السعر','ادفع واشكره'],
  prep:[['Bom dia!','صباح الخير!'],['Quero cinco pães, por favor.','أريد خمسة أرغفة من فضلك.'],['Um café com leite.','قهوة بالحليب.'],['Quanto custa?','كم السعر؟'],['Pode ser no Pix? Obrigado!','ممكن بالبيكس؟ شكرًا!']]},
 {id:'res',e:'🍽️',t:'غداء حلال',role:'a friendly waiter in a restaurant in Brazil',
  g:['اطلب طاولة','اسأل هل الأكل حلال','اطلب طبقًا','اطلب مشروبًا بدون سكر','اطلب الحساب'],
  prep:[['Uma mesa para dois, por favor.','طاولة لشخصين من فضلك.'],['É halal?','هل هو حلال؟'],['Eu quero o prato do dia.','أريد طبق اليوم.'],['Um suco sem açúcar.','عصير بدون سكر.'],['A conta, por favor.','الحساب من فضلك.']]},
 {id:'ube',e:'🚗',t:'مشوار بأوبر',role:'an Uber driver in São Paulo picking up the passenger',
  g:['سلّم على السائق','قل له إلى أين تذهب','اسأل كم من الوقت','اطلب منه أن يتوقف','اشكره وودّعه'],
  prep:[['Boa tarde!','مساء الخير!'],['Vou para o shopping, por favor.','أنا ذاهب إلى المول من فضلك.'],['Quanto tempo?','كم من الوقت؟'],['Pode parar aqui?','ممكن تتوقف هنا؟'],['Obrigado! Tchau!','شكرًا! مع السلامة!']]},
 {id:'med',e:'🩺',t:'عند الطبيب',role:'a doctor at a clinic in Brazil',
  g:['قل ما الذي يؤلمك','قل منذ متى','أجب هل عندك حمّى','اسأل عن الدواء','اشكر الطبيب'],
  prep:[['Estou com dor de cabeça.','عندي صداع.'],['Desde ontem.','منذ أمس.'],['Sim, eu tenho febre.','نعم، عندي حمّى.'],['Tem remédio para isso?','هل يوجد دواء لهذا؟'],['Obrigado, doutor!','شكرًا يا دكتور!']]},
 {id:'ban',e:'🏦',t:'فتح حساب في البنك',role:'a bank clerk in Brazil helping a customer',
  g:['قل إنك تريد فتح حساب','قل إن معك وثيقة وCPF','أعطِ رقم جوالك','اسأل عن البيكس','اشكره'],
  prep:[['Quero abrir uma conta.','أريد أن أفتح حسابًا.'],['Eu tenho o documento e o CPF.','معي الوثيقة ورقم CPF.'],['O meu número é...','رقمي هو…'],['Posso usar o Pix?','هل أستطيع استعمال البيكس؟'],['Muito obrigado!','شكرًا جزيلًا!']]},
 {id:'alu',e:'🏠',t:'استئجار شقة',role:'a rental agent at an imobiliária in Brazil',
  g:['قل إنك تريد استئجار شقة','حدّد عدد الغرف','اسأل عن الإيجار','اسأل هل يشمل رسوم العمارة','اطلب موعدًا لتراها'],
  prep:[['Quero alugar um apartamento.','أريد أن أستأجر شقة.'],['Com dois quartos.','بغرفتين.'],['Quanto é o aluguel?','كم الإيجار؟'],['Inclui o condomínio?','هل يشمل رسوم العمارة؟'],['Posso ver amanhã?','هل أستطيع أن أراها غدًا؟']]},
 {id:'viz',e:'👋',t:'تعارف مع الجار',role:'a friendly Brazilian neighbor meeting the student for the first time',
  g:['سلّم وقل اسمك','قل من أين أنت','قل ماذا تعمل','اسأله عن اسمه','ودّعه بلطف'],
  prep:[['Oi! Eu me chamo Ahmed.','أهلًا! اسمي أحمد.'],['Eu sou do Egito.','أنا من مصر.'],['Eu sou engenheiro.','أنا مهندس.'],['E você, como se chama?','وأنت، ما اسمك؟'],['Muito prazer! Até mais!','تشرفت! إلى اللقاء!']]},
 {id:'esc',e:'🏫',t:'مع معلمة الأولاد',role:'the teacher of the student\'s child at a Brazilian school',
  g:['سلّم وعرّف بنفسك','قل اسم ابنك أو ابنتك','اسأل عن موعد الدراسة','اسأل كيف حاله في المدرسة','اشكرها'],
  prep:[['Bom dia! Eu sou o pai da Sara.','صباح الخير! أنا أبو سارة.'],['A minha filha se chama Sara.','ابنتي اسمها سارة.'],['Que horas começa a aula?','متى يبدأ الدرس؟'],['Ela está bem na escola?','هل هي بخير في المدرسة؟'],['Obrigado, professora!','شكرًا يا أستاذة!']]},
 {id:'cli',e:'🤝',t:'عميل في العمل',role:'a Brazilian client interested in buying a product from the student\'s company',
  g:['رحّب بالعميل','اسأله ماذا يحتاج','قل له السعر','اسأله عن طريقة الدفع','اتفقا على موعد'],
  prep:[['Bom dia! Tudo bem?','صباح الخير! كيف حالك؟'],['O que você precisa?','ماذا تحتاج؟'],['Custa mil reais.','السعر ألف ريال.'],['Cartão ou Pix?','بطاقة أم بيكس؟'],['Amanhã às dez?','غدًا الساعة العاشرة؟']]},
 {id:'mer',e:'🛒',t:'في السوق',role:'a vendor at a Brazilian street market (feira) selling fruit',
  g:['سلّم على البائع','اطلب فاكهة','اسأل عن السعر','قل إنه غالٍ واطلب سعرًا أقل','اشترِ وادفع'],
  prep:[['Oi, bom dia!','أهلًا، صباح الخير!'],['Quero bananas, por favor.','أريد موزًا من فضلك.'],['Quanto custa?','كم السعر؟'],['É caro! Faz mais barato?','غالٍ! هل تجعله أرخص؟'],['Tá bom. Pode ser no Pix?','حسنًا. ممكن بالبيكس؟']]},
];
function misDone(id){ return !!(((curP().missions)||{})[id]||{}).done; }
function misGrid(){ return `<div class="small" style="margin:10px 0 4px"><b>🎯 مهمات</b> — هدف واضح، وتعرف ماذا أنجزت</div><button class="btn wide mcall" style="margin-bottom:8px" onclick="callSurprise()">🎲 مكالمة مفاجئة: موقف جديد كل مرة</button><div class="grid2">${MISSIONS.map(m=>`<button class="tile" data-mis="${m.id}">${misDone(m.id)?'✅ ':''}${m.e} ${m.t}</button>`).join('')}</div>`; }
function misBrief(tb,m){
  tb.innerHTML=`<div class="card" style="padding:10px 12px"><div class="rowsb"><b>🎯 ${m.e} ${m.t}</b><button class="link" id="mBk">→ رجوع</button></div><div class="small">المطلوب منك بالبرتغالية:</div><div class="misbar">${m.g.map((x,i)=>`<span>${i+1}. ${x}</span>`).join('')}</div>
    <div class="row2"><button class="btn" id="mGo">💬 بالكتابة</button><button class="btn mcall" id="mCall">📞 مكالمة</button></div></div>
    <div class="card" style="margin-top:8px;padding:10px 12px"><div class="small"><b>💬 جمل ستحتاجها</b> (اضغط لتسمع):</div>${m.prep.map(([pt,ar])=>`<div class="misp" data-say="${esc(pt)}"><div class="pt" dir="ltr">🔊 ${esc(pt)}</div><small>${esc(ar)}</small></div>`).join('')}</div>`;
  $('#mBk').onclick=()=>{ TUT.scen=null; TUT.mis=null; tRole(tb); };
  $('#mCall').onclick=()=>callStart(m);
  $('#mGo').onclick=()=>{ TUT.scen=['mis-'+m.id, m.e+' '+m.t, m.role]; TUT.mis=m; TUT.got=[]; TUT.misFin=0; TUT.turns=[]; TUT.rid=null; tRole(tb); };
}
function misBar(){ const m=TUT.mis; if(!m) return ''; const got=new Set(TUT.got||[]);
  return `<div class="misbar">${m.g.map((x,i)=>`<span class="${got.has(i+1)?'on':''}">${got.has(i+1)?'✓':'○'} ${x}</span>`).join('')}</div>`; }
function misPrompt(){ const m=TUT.mis; if(!m) return ''; return `\nThe student has a MISSION. Goals (Arabic): ${m.g.map((x,i)=>(i+1)+') '+x).join('; ')}. Play your role so each goal can naturally happen. Add to the JSON: "done": [numbers of the goals the student has ACHIEVED so far in this whole conversation, by saying it in Portuguese (be fair, small mistakes are OK)].`; }
function misUpdate(r){ const m=TUT.mis; if(!m||!r||!Array.isArray(r.done)) return; const s=new Set(TUT.got||[]); r.done.map(Number).filter(n=>n>=1&&n<=m.g.length).forEach(n=>s.add(n)); TUT.got=[...s].sort((a,b)=>a-b);
  if(TUT.got.length===m.g.length&&!TUT.misFin){ TUT.misFin=1; const p=curP(); p.missions=p.missions||{}; const fixes=TUT.turns.filter(t=>t.who==='me'&&t.fix).length, me=TUT.turns.filter(t=>t.who==='me').length; const o=p.missions[m.id]||{};
    p.missions[m.id]={done:1,best:Math.max(o.best||0,me?Math.round((me-fixes)/me*100):0),t:Date.now()}; persist(); try{ sfxWin(); }catch(e){}
    setTimeout(()=>{ const c=$('#chat'); if(c) c.insertAdjacentHTML('beforeend',`<div class="card center misfin"><div class="bigemo">🏆</div><b>أنجزت المهمة!</b><div class="small">${me} رسالة · ${fixes?fixes+' تصحيح':'بدون أخطاء 👏'}</div><div class="row2" style="margin-top:8px"><button class="btn" onclick="TUT.scen=null;TUT.mis=null;TUT.misFin=0;tRole($('#tb'))">🎯 مهمة أخرى</button></div></div>`); },400); } }
