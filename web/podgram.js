/* podgram.js — «قاعدة اليوم» في البودكاست: كل قاعدة سلسلة من 3 حلقات (الفكرة ← الأمثلة ← التمرين).
   المفتاح = رقم القاعدة في GRAM. a = شرح بالعربي · p = جملة برتغالية ومعناها · d = تمرين: سؤال بالعربي ثم الإجابة بالبرتغالية. */
const POD_GS={
 0:[ // artigos
  [['a','في البرتغالية «الـ» لها أربعة أشكال، لأن الكلمة إما مذكرة أو مؤنثة، وإما مفرد أو جمع.'],['a','للمذكر المفرد: o. وللمؤنث المفرد: a.'],['p','o livro','الكتاب'],['p','a casa','البيت'],['a','وفي الجمع: os للمذكر، وas للمؤنث.'],['p','os livros','الكتب'],['p','as casas','البيوت']],
  [['a','وللنكرة، أي «كتاب ما»، نستعمل um للمذكر، وuma للمؤنث.'],['p','um carro','سيارة'],['p','uma mesa','طاولة'],['a','وفي الجمع تعني «بعض»: uns للمذكر، وumas للمؤنث.'],['p','uns amigos','بعض الأصدقاء'],['a','انتبه: البرازيليون يضعون «الـ» قبل الأسماء أحيانًا: o João، a Maria.']],
  [['a','تمرين: قل الكلمة مع «الـ» المناسبة. أنتظرك قليلًا بعد كل سؤال.'],['d','الكتاب','o livro'],['d','البيت','a casa'],['d','الكتب','os livros'],['d','سيارة','um carro'],['d','طاولة','uma mesa']]],
 10:[ // pronomes
  [['a','الضمائر: eu أنا، você أنت، ele هو، ela هي.'],['p','Eu sou do Egito.','أنا من مصر.'],['p','Ela é professora.','هي معلمة.'],['a','وفي الجمع: nós نحن، vocês أنتم، eles هم، elas هن.']],
  [['a','في الكلام اليومي يقول البرازيليون a gente بمعنى «نحن»، والفعل معها مثل ele.'],['p','A gente vai ao cinema.','نحن ذاهبون إلى السينما.'],['p','Nós vamos ao cinema.','نحن ذاهبون إلى السينما.'],['a','وكلمة você مع الفعل مثل ele أيضًا: você fala، ele fala.']],
  [['a','تمرين: قل الضمير بالبرتغالية.'],['d','أنا','eu'],['d','هي','ela'],['d','نحن، بالطريقة اليومية','a gente'],['d','أنتم','vocês'],['d','هم','eles']]],
 2:[ // plural
  [['a','الجمع: غالبًا نضيف s فقط.'],['p','casa، casas','بيت، بيوت'],['p','livro، livros','كتاب، كتب'],['a','وما ينتهي بـ r أو z نضيف له es.'],['p','flor، flores','زهرة، زهور']],
  [['a','وما ينتهي بـ ão يصبح غالبًا ões: avião، aviões. وأحيانًا ães أو ãos: pão، pães، mão، mãos.'],['p','avião، aviões','طائرة، طائرات'],['a','وما ينتهي بـ l يصبح is: animal، animais.'],['p','animal، animais','حيوان، حيوانات'],['a','و«الـ» والصفة تُجمع أيضًا: os carros novos.']],
  [['a','تمرين: قل الجمع.'],['d','casa','casas'],['d','flor','flores'],['d','animal','animais'],['d','avião','aviões'],['d','الكتب الجديدة','os livros novos']]],
 9:[ // preposições
  [['a','حروف الجر تندمج مع «الـ». في = em، وem مع o تصبح no، ومع a تصبح na.'],['p','Moro no Brasil.','أسكن في البرازيل.'],['p','Estou na escola.','أنا في المدرسة.'],['a','ومن = de، وde مع o تصبح do، ومع a تصبح da.'],['p','Sou do Egito.','أنا من مصر.']],
  [['a','وإلى = para. في الكلام اليومي para مع o تصبح pro، ومع a تصبح pra.'],['p','Vou pro trabalho.','أذهب إلى العمل.'],['p','Vou pra casa.','أذهب إلى البيت.'],['a','وعلى = em أيضًا: o livro está na mesa، أي الكتاب على الطاولة.']],
  [['a','تمرين: كوّن الجملة.'],['d','أسكن في البرازيل','Moro no Brasil'],['d','أنا من مصر','Sou do Egito'],['d','أذهب إلى البيت','Vou pra casa'],['d','الكتاب على الطاولة','O livro está na mesa']]],
 1:[ // gênero
  [['a','كل اسم في البرتغالية مذكر أو مؤنث. غالبًا ما ينتهي بـ o مذكر، وما ينتهي بـ a مؤنث.'],['p','o menino','الولد'],['p','a menina','البنت'],['a','والصفة تتبع الاسم: o carro novo، a casa nova.']],
  [['a','وهناك استثناءات يجب حفظها: o dia اليوم، وo problema المشكلة، وo mapa الخريطة، كلها مذكرة.'],['p','o problema','المشكلة'],['a','وa mão اليد، وa foto الصورة، مؤنثتان.'],['p','a mão','اليد'],['a','والمهن: o professor، a professora.']],
  [['a','تمرين: قل الكلمة مع o أو a.'],['d','المشكلة','o problema'],['d','اليد','a mão'],['d','المعلمة','a professora'],['d','البيت الجديد','a casa nova']]],
 3:[ // ser e estar
  [['a','الفعل «يكون» له فعلان: ser وestar.'],['a','ser للصفات الثابتة: الأصل، والمهنة، والشكل.'],['p','Eu sou egípcio.','أنا مصري.'],['p','Ele é médico.','هو طبيب.'],['a','وestar للحالة المؤقتة والمكان.'],['p','Eu estou cansado.','أنا متعب.'],['p','Ela está em casa.','هي في البيت.']],
  [['a','لاحظ الفرق: Ele é feliz، أي هو إنسان سعيد بطبعه. وEle está feliz، أي سعيد الآن.'],['p','Ele é feliz.','هو سعيد بطبعه.'],['p','Ele está feliz.','هو سعيد الآن.'],['a','وللأماكن الثابتة نقول fica: O banco fica ali.']],
  [['a','تمرين: اختر ser أو estar.'],['d','أنا طبيب','Eu sou médico'],['d','أنا متعب','Eu estou cansado'],['d','هي من البرازيل','Ela é do Brasil'],['d','هو في العمل','Ele está no trabalho']]],
 4:[ // presente
  [['a','المضارع: نحذف آخر الفعل ar أو er أو ir، ونضع النهاية.'],['a','مع eu دائمًا o: falar ← eu falo.'],['p','Eu falo português.','أتكلم البرتغالية.'],['a','ومع ele وvocê: a لأفعال ar، وe لأفعال er وir.'],['p','Ele fala.','هو يتكلم.'],['p','Ela come.','هي تأكل.']],
  [['a','ومع nós: amos أو emos أو imos. ومع eles: am أو em.'],['p','Nós falamos.','نحن نتكلم.'],['p','Eles comem.','هم يأكلون.'],['a','أفعال شاذة مهمة: ir يذهب: vou، vai، vamos، vão.']],
  [['a','تمرين: صرّف الفعل.'],['d','أنا أعمل، من trabalhar','Eu trabalho'],['d','هي تأكل','Ela come'],['d','نحن نسكن، من morar','Nós moramos'],['d','هم يذهبون','Eles vão']]],
 5:[ // perfeito
  [['a','الماضي التام لحدث انتهى: أمس، الأسبوع الماضي.'],['a','أفعال ar: eu falei، ele falou.'],['p','Ontem eu trabalhei muito.','أمس عملت كثيرًا.'],['p','Ele comprou um carro.','هو اشترى سيارة.']],
  [['a','أفعال er وir: eu comi، ele comeu، eu parti، ele partiu.'],['p','Eu comi arroz.','أكلت أرزًا.'],['a','الشواذ المهمة: fui ذهبت أو كنت، fiz فعلت، tive كان عندي.'],['p','Eu fui ao mercado.','ذهبت إلى السوق.'],['p','Eu fiz o almoço.','أعددت الغداء.']],
  [['a','تمرين: حوّل إلى الماضي.'],['d','eu falo','eu falei'],['d','ele come','ele comeu'],['d','eu vou','eu fui'],['d','eu faço','eu fiz']]],
 6:[ // imperfeito
  [['a','الماضي المستمر لعادة في الماضي أو وصف: كنت أفعل.'],['a','أفعال ar: ava. eu morava، كنت أسكن.'],['p','Eu morava no Cairo.','كنت أسكن في القاهرة.'],['a','وأفعال er وir: ia. eu comia، كنت آكل.'],['p','Quando eu era criança, eu brincava muito.','عندما كنت طفلًا كنت ألعب كثيرًا.']],
  [['a','الفرق: falei، تكلمت مرة وانتهى. falava، كنت أتكلم عادةً.'],['p','Ontem eu falei com ele.','أمس تكلمت معه.'],['p','Antes eu falava pouco.','قبل ذلك كنت أتكلم قليلًا.'],['a','وكان: era وestava وtinha.']],
  [['a','تمرين: قل بالماضي المستمر.'],['d','كنت أسكن في مصر','Eu morava no Egito'],['d','كنت أعمل كثيرًا','Eu trabalhava muito'],['d','كان عندي سيارة','Eu tinha um carro']]],
 7:[ // futuro
  [['a','المستقبل في الكلام اليومي سهل: ir مع المصدر.'],['p','Eu vou viajar amanhã.','سأسافر غدًا.'],['p','Nós vamos comer.','سنأكل.']],
  [['a','وفي الكتابة الرسمية: المصدر مع ei أو á.'],['p','Viajarei amanhã.','سأسافر غدًا.'],['p','A reunião será às dez.','الاجتماع سيكون في العاشرة.'],['a','ستسمع الشكل الرسمي في الأخبار، وتكتبه في الإيميل الرسمي.']],
  [['a','تمرين: قل بالمستقبل اليومي.'],['d','سأعمل غدًا','Eu vou trabalhar amanhã'],['d','سنسافر','Nós vamos viajar'],['d','هي ستشتري','Ela vai comprar']]],
 15:[ // interrogativos
  [['a','أدوات السؤال: quem من، o que ماذا، onde أين، quando متى.'],['p','Onde fica o banco?','أين يقع البنك؟'],['p','Quando você chega?','متى تصل؟'],['a','وcomo كيف، quanto كم، qual أي.']],
  [['a','ولماذا: por que في أول الجملة، وpor quê في آخرها. والجواب porque، أي لأن.'],['p','Por que você está triste?','لماذا أنت حزين؟'],['p','Você está triste? Por quê?','أنت حزين؟ لماذا؟'],['p','Porque estou cansado.','لأنني متعب.']],
  [['a','تمرين: اسأل.'],['d','أين تسكن؟','Onde você mora?'],['d','كم السعر؟','Quanto custa?'],['d','لماذا؟ في آخر الجملة','Por quê?'],['d','ما اسمك؟','Qual é o seu nome?']]],
 11:[ // comparativos
  [['a','المقارنة: mais que أكثر من، menos que أقل من.'],['p','Ele é mais alto que eu.','هو أطول مني.'],['p','Aqui é menos caro que lá.','هنا أقل غلاءً من هناك.'],['a','والمساواة: tão … quanto.'],['p','Ela é tão alta quanto ele.','هي طويلة مثله.']],
  [['a','الشواذ: melhor أفضل، pior أسوأ، maior أكبر، menor أصغر.'],['p','Isso é melhor.','هذا أفضل.'],['p','A casa é maior que o apartamento.','البيت أكبر من الشقة.']],
  [['a','تمرين: قارن.'],['d','هذا أفضل','Isso é melhor'],['d','هو أطول مني','Ele é mais alto que eu'],['d','البيت أكبر','A casa é maior']]],
 20:[ // oblíquos
  [['a','ضمائر المفعول: me ني، te ك، o ه، a ها، nos نا.'],['p','Ela me ajudou.','هي ساعدتني.'],['p','Eu te amo.','أحبك.'],['a','في الكلام البرازيلي تأتي غالبًا قبل الفعل.']],
  [['a','o وa للغائب: Eu o conheço، أعرفه. لكن في الكلام اليومي يقولون كثيرًا: Eu conheço ele.'],['p','Eu o conheço.','أعرفه.'],['p','Eu conheço ele.','أعرفه (كلام يومي).'],['a','وlhe له أو لك: Vou lhe mandar.']],
  [['a','تمرين.'],['d','ساعدني','Me ajuda'],['d','أعرفها','Eu a conheço'],['d','أحبك','Eu te amo']]],
 14:[ // condicionais
  [['a','إذا للأمر الممكن: Se مع شكل خاص للمستقبل.'],['p','Se eu puder, eu vou.','إذا استطعت سأذهب.'],['p','Se chover, fico em casa.','إذا أمطرت أبقى في البيت.']],
  [['a','ولو للأمر الافتراضي: Se مع se، ثم ria.'],['p','Se eu tivesse dinheiro, compraria uma casa.','لو كان عندي مال لاشتريت بيتًا.'],['p','Se eu fosse você, iria.','لو كنت مكانك لذهبت.']],
  [['a','تمرين.'],['d','إذا استطعت سأذهب','Se eu puder, eu vou'],['d','لو كنت مكانك','Se eu fosse você'],['d','لو كان عندي وقت','Se eu tivesse tempo']]],
 12:[ // imperativo
  [['a','الأمر المهذب يأخذ شكل الـ subjuntivo: falar ← fale، comer ← coma.'],['p','Fale devagar, por favor.','تكلّم ببطء من فضلك.'],['p','Coma!','كُل!'],['a','والنهي: não قبل نفس الشكل.'],['p','Não faça isso!','لا تفعل هذا!']],
  [['a','الشواذ: venha تعال، vá اذهب، seja كن.'],['p','Venha aqui!','تعال هنا!'],['a','وفي الشارع يقولون أحيانًا: Vem! Olha!']],
  [['a','تمرين: أعطِ أمرًا.'],['d','تكلّم ببطء','Fale devagar'],['d','تعال هنا','Venha aqui'],['d','لا تفعل هذا','Não faça isso']]],
 13:[ // subjuntivo
  [['a','الـ subjuntivo يأتي بعد التمني والطلب والشك: espero que، quero que، talvez.'],['p','Espero que você venha.','أتمنى أن تأتي.'],['p','Talvez chova.','ربما تمطر.']],
  [['a','كيف نكوّنه؟ خذ eu في المضارع، احذف o، واعكس الحرف: ar تأخذ e، وer وir تأخذ a.'],['p','falar: que eu fale','أن أتكلم'],['p','comer: que ele coma','أن يأكل'],['a','الشواذ: seja، esteja، vá، tenha، faça.']],
  [['a','تمرين.'],['d','أتمنى أن تأتي','Espero que você venha'],['d','من المهم أن تدرس','É importante que você estude'],['d','ربما تمطر','Talvez chova']]],
 16:[ // futuro do pretérito
  [['a','الشرطي: لما كان سيحدث، وللطلب المهذب. المصدر مع ia.'],['p','Eu gostaria de um café.','أودّ قهوة.'],['p','Isso seria ótimo.','هذا سيكون رائعًا.']],
  [['a','يكثر جدًا في أسئلة الامتحان: Você trocaria de profissão؟ وO que você acrescentaria؟'],['p','Você trocaria de profissão?','هل كنت ستغير مهنتك؟'],['p','O que você acrescentaria?','ماذا كنت ستضيف؟'],['a','الشواذ: faria، diria، traria.']],
  [['a','تمرين.'],['d','أودّ أن أطلب','Eu gostaria de pedir'],['d','هذا سيكون أفضل','Isso seria melhor'],['d','ماذا كنت ستفعل؟','O que você faria?']]],
 8:[ // gerúndio
  [['a','المستمر: estar مع الفعل المنتهي بـ ndo. falar ← falando.'],['p','Estou estudando.','أنا أدرس الآن.'],['p','Ela está dormindo.','هي نائمة الآن.']],
  [['a','ar تصبح ando، er تصبح endo، ir تصبح indo.'],['p','Estou comendo.','آكل الآن.'],['p','Estamos saindo.','نحن خارجون الآن.']],
  [['a','تمرين.'],['d','أنا أعمل الآن','Estou trabalhando'],['d','هي تأكل الآن','Ela está comendo'],['d','نحن خارجون','Estamos saindo']]],
 19:[ // infinitivo pessoal
  [['a','المصدر الشخصي: مصدر له فاعل، بعد para وantes de وdepois de.'],['p','É para nós fazermos.','هذا لنا لنفعله.'],['p','Antes de eles chegarem…','قبل أن يصلوا…']],
  [['a','النهايات: mos مع nós، وem مع eles.'],['p','depois de comermos','بعد أن نأكل'],['p','sem eles saberem','دون أن يعرفوا']],
  [['a','تمرين.'],['d','قبل أن نخرج','Antes de sairmos'],['d','بعد أن يصلوا','Depois de eles chegarem']]],
 17:[ // particípio
  [['a','اسم المفعول: ar تصبح ado، er وir تصبحان ido.'],['p','falado','مُتكلَّم'],['p','vendido','مُباع'],['a','الشواذ: feito، dito، escrito، visto، aberto.']],
  [['a','ويتغير مع المؤنث والجمع: a loja está aberta.'],['p','A loja está aberta.','المحل مفتوح.'],['p','As portas estão fechadas.','الأبواب مغلقة.']],
  [['a','تمرين.'],['d','المحل مفتوح','A loja está aberta'],['d','مكتوب','escrito'],['d','مفعول أو منجز','feito']]],
 18:[ // voz passiva
  [['a','المبني للمجهول: ser مع اسم المفعول.'],['p','A casa foi vendida.','بيع البيت.'],['p','O jogo foi cancelado.','أُلغيت المباراة.']],
  [['a','وفي الإعلانات: الفعل مع se.'],['p','Aluga-se.','للإيجار.'],['p','Vende-se.','للبيع.']],
  [['a','تمرين.'],['d','بيع البيت','A casa foi vendida'],['d','للإيجار','Aluga-se']]]
};
/* اختيار الجزء: نكمل القاعدة الحالية حتى تنتهي، ثم التالية حسب ترتيب الوحدات. القواعد التي لم يصلها المتعلم لا تظهر. */
function podGramPick(u){ if(typeof GRAM==='undefined') return null; const p=curP(), GS=p.podGS=p.podGS||{};
  const el=GRAM.map((g,k)=>[g,k]).filter(([g,k])=>POD_GS[k]&&g[3]<=u).sort((a,b)=>a[0][3]-b[0][3]);
  if(!el.length) return null;
  const cur=el.find(([g,k])=>(GS[k]||0)<POD_GS[k].length);
  if(cur){ const k=cur[1]; return {k, part:GS[k]||0, n:POD_GS[k].length, rev:false}; }
  const PG=p.podG||{}; const k=el.slice().sort((a,b)=>(PG[a[1]]||0)-(PG[b[1]]||0))[0][1];
  return {k, part:POD_GS[k].length-1, n:POD_GS[k].length, rev:true}; }
function podGramDone(G){ try{ if(!G||G.rev) return; const p=curP(), GS=p.podGS=p.podGS||{}; GS[G.k]=Math.max(GS[G.k]||0, G.part+1); }catch(e){} }
