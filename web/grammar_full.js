/* 📐 الشرح الكامل لكل قاعدة في «مرجع القواعد» — بالترتيب نفسه في GRAM.
   كل شرح: الفكرة · الجدول · أمثلة (البرتغالية + النطق + المعنى) · أخطاء شائعة · في الكلام البرازيلي */
(function(){
const LT=c=>/[A-Za-zÀ-ÿ]/.test(c)&&!/[\u0600-\u06FF]/.test(c);
const T=(head,rows)=>`<table class="gt"><tr>${head.map(h=>`<th${LT(h)?' dir="ltr"':''}>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${/[A-Za-zÀ-ÿ]/.test(c)&&!/[؀-ۿ]/.test(c)?' dir="ltr" class="pt"':''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E=list=>`<div class="gex">${list.map(([p,r,m])=>`<div class="gexr"><b class="pt s" dir="ltr" data-say="${p.replace(/"/g,'')}">${p}</b>${r?`<span class="gpr">${r}</span>`:''}<span class="gm">${m}</span></div>`).join('')}</div>`;
const H=(ic,t)=>`<h4 class="gh">${ic} ${t}</h4>`;
const W=list=>`<ul class="gw">${list.map(([bad,good,why])=>`<li><span class="gbad" dir="ltr">✗ ${bad}</span> <span class="ggood" dir="ltr">✓ ${good}</span><br><small>${why}</small></li>`).join('')}</ul>`;
const P=s=>`<p>${s}</p>`;
window.GH={T,E,W,P,H};
window.GRAM_FULL=[
/* 0 artigos */
P('في البرتغالية لا تأتي الكلمة وحدها غالبًا؛ يسبقها «أداة». أداة التعريف تعادل «الـ» في العربية، وأداة التنكير تعادل «واحد / بعض». والأداة تتغير حسب الكلمة: مذكرة أم مؤنثة، ومفردة أم جمع.')+
H('📋','الجدول')+T(['','مذكر','مؤنث'],[['تعريف مفرد (الـ)','o','a'],['تعريف جمع (الـ)','os','as'],['تنكير مفرد (واحد)','um','uma'],['تنكير جمع (بعض)','uns','umas']])+
H('🗣️','أمثلة')+E([['o livro','و ليڤرو','الكتاب'],['a casa','ا كازا','البيت'],['os livros','وس ليڤروس','الكتب'],['um carro','وⁿ كاهو','سيارة (واحدة)'],['uma mesa','وما ميزا','طاولة'],['uns amigos','وⁿس اميجوس','بعض الأصدقاء']])+
H('💡','متى نستعمل أداة التعريف؟')+P('البرازيلي يستعملها أكثر من العربي: مع أسماء البلاد (<b dir="ltr">o Brasil, o Egito, a Arábia Saudita</b>)، ومع الأشياء العامة (<b dir="ltr">Eu gosto do café</b> = أحب القهوة). ولا تأتي مع أغلب المدن: <b dir="ltr">São Paulo, Cairo</b>.')+
H('⚠️','أخطاء شائعة')+W([['o casa','a casa','casa مؤنثة، فأداتها a.'],['Eu moro em Brasil','Eu moro no Brasil','Brasil لها أداة: em + o = no.'],['um água','uma água','água مؤنثة.']]),
/* 1 gênero */
P('كل اسم في البرتغالية إما مذكر وإما مؤنث، حتى الأشياء. ويجب أن تعرف جنس الكلمة لأن الأداة والصفة تتبعانه.')+
H('📋','القاعدة العامة')+T(['النهاية','الجنس','مثال'],[['-o','مذكر غالبًا','o livro'],['-a','مؤنث غالبًا','a mesa'],['-ção / -dade','مؤنث دائمًا','a informação · a cidade'],['-ma (أصل يوناني)','مذكر','o problema · o sistema'],['-e أو حرف ساكن','لا قاعدة؛ احفظها','o leite · a noite · o hotel']])+
H('🔁','تحويل المذكر إلى مؤنث')+T(['مذكر','مؤنث','المعنى'],[['o menino','a menina','الولد / البنت'],['o professor','a professora','المعلم / المعلمة'],['o alemão','a alemã','الألماني / الألمانية'],['o estudante','a estudante','الطالب / الطالبة (لا تتغير)']])+
H('⚠️','استثناءات مهمة')+E([['o dia','و دژيا','اليوم (مذكر رغم -a)'],['o mapa','و ماپا','الخريطة'],['a mão','ا ماوⁿ','اليد (مؤنثة رغم -o)'],['a foto','ا فوتو','الصورة'],['a tribo','ا تريبو','القبيلة']])+
H('⚠️','أخطاء شائعة')+W([['a problema','o problema','الكلمات المنتهية بـ -ma من أصل يوناني مذكرة.'],['o mão','a mão','استثناء: مؤنثة.'],['uma dia','um dia','dia مذكرة.']]),
/* 2 plural */
P('الجمع في البرتغالية أسهل من العربية: لا يوجد مثنى، وأغلب الكلمات تُجمع بإضافة <b dir="ltr">-s</b>. وتتغير الأداة والصفة معها: <b dir="ltr">a casa bonita ← as casas bonitas</b>.')+
H('📋','الجدول')+T(['المفرد ينتهي بـ','الجمع','مثال'],[['حرف علة (a, e, o)','+ s','casa → casas'],['-r / -z / -s (مشددة)','+ es','flor → flores · luz → luzes'],['-l','-is','animal → animais · papel → papéis'],['-m','-ns','homem → homens'],['-ão (الأكثر)','-ões','avião → aviões'],['-ão (بعضها)','-ães / -ãos','pão → pães · mão → mãos']])+
H('🗣️','أمثلة')+E([['os carros novos','وس كاهوس نوڤوس','السيارات الجديدة'],['as mulheres','اس موليريس','النساء'],['dois hotéis','دويس وتيس','فندقان'],['três irmãos','تريس ايرماوⁿس','ثلاثة إخوة']])+
H('⚠️','أخطاء شائعة')+W([['os animals','os animais','-l تصبح -is.'],['as casa','as casas','الاسم يُجمع مع الأداة.'],['os homems','os homens','-m تصبح -ns.']])+
H('🇧🇷','في الكلام البرازيلي')+P('في الكلام السريع غير الرسمي قد تسمع <b dir="ltr">os carro</b> بدل <b dir="ltr">os carros</b>، لكن هذا خطأ في الكتابة وفي الامتحان. اكتب الجمع كاملًا دائمًا.'),
/* 3 ser e estar */
P('العربية تقول «أنا مصري» و«أنا متعب» بلا فعل. البرتغالية تحتاج فعلًا، ولها فعلان بمعنى «يكون»: <b dir="ltr">ser</b> لما هو ثابت ويعرّف الشيء، و<b dir="ltr">estar</b> لما هو مؤقت ويتغير.')+
H('📋','التصريف (المضارع)')+T(['','ser','estar'],[['eu','sou','estou'],['você / ele / ela','é','está'],['nós','somos','estamos'],['vocês / eles / elas','são','estão']])+
H('💡','متى ser؟ ومتى estar؟')+T(['ser (ثابت)','estar (مؤقت)'],[['الهوية والأصل: Sou do Egito.','الحالة: Estou cansado.'],['المهنة: Ela é médica.','المكان المؤقت: Estou em casa.'],['الصفة الدائمة: Ele é alto.','الطقس الآن: Está frio.'],['الوقت والتاريخ: São três horas.','حدث الآن: Estou estudando.']])+
H('🗣️','قارن')+E([['Ele é chato.','ايلي ي شاتو','هو شخص ممل (طبعه)'],['Ele está chato.','ايلي إستا شاتو','هو مزعج الآن (اليوم)'],['A sopa é boa.','ا سوپا ي بوا','الشوربة طيبة (نوعها)'],['A sopa está boa.','ا سوپا إستا بوا','الشوربة طعمها جيد (الآن)']])+
H('⚠️','أخطاء شائعة')+W([['Eu estou egípcio','Eu sou egípcio','الجنسية ثابتة ← ser.'],['Eu sou cansado','Eu estou cansado','التعب حالة مؤقتة ← estar.'],['Onde é você?','Onde você está?','مكان الشخص الآن ← estar.']])+
H('🇧🇷','ملاحظة')+P('أماكن الأشياء الثابتة (المباني والمدن) تأتي مع <b dir="ltr">ser</b> أو <b dir="ltr">ficar</b>: <b dir="ltr">Onde fica o banco?</b> = أين يقع البنك؟'),
/* 4 presente */
P('المضارع يُستعمل لما يحدث عادةً أو الآن أو لحقيقة عامة: «أتكلم، يأكل، نسكن». تأخذ المصدر وتحذف آخره (-ar أو -er أو -ir) ثم تضيف النهاية حسب الفاعل.')+
H('📋','الجدول')+T(['الفاعل','falar (يتكلم)','comer (يأكل)','partir (يغادر)'],[['eu','falo','como','parto'],['você / ele / ela','fala','come','parte'],['nós','falamos','comemos','partimos'],['vocês / eles / elas','falam','comem','partem']])+
H('🗣️','أمثلة')+E([['Eu falo árabe.','إيو فالو آرابي','أتكلم العربية.'],['Ela mora em Campinas.','ايلا مورا إيⁿ كاⁿپيناس','هي تسكن في كامبيناس.'],['Nós comemos arroz.','نوس كوميموس اهوس','نحن نأكل الأرز.'],['Eles abrem às oito.','ايليس ابريⁿ اس ويتو','يفتحون في الثامنة.']])+
H('⚠️','أفعال شاذة مهمة')+T(['','ter','ir','fazer','poder'],[['eu','tenho','vou','faço','posso'],['ele','tem','vai','faz','pode'],['nós','temos','vamos','fazemos','podemos'],['eles','têm','vão','fazem','podem']])+
H('⚠️','أخطاء شائعة')+W([['Eu fala','Eu falo','مع eu النهاية -o.'],['Nós fala','A gente fala / Nós falamos','nós تأخذ -mos، وa gente مثل ele.']]),
/* 5 perfeito */
P('الماضي التام لحدث بدأ وانتهى في وقت محدد: «أكلت أمس، سافرت السنة الماضية». يقابل الماضي العادي في العربية.')+
H('📋','الجدول')+T(['الفاعل','falar','comer','partir'],[['eu','falei','comi','parti'],['você / ele / ela','falou','comeu','partiu'],['nós','falamos','comemos','partimos'],['vocês / eles / elas','falaram','comeram','partiram']])+
H('⚠️','شواذ مهمة جدًا')+T(['','ser / ir','ter','fazer','estar'],[['eu','fui','tive','fiz','estive'],['ele','foi','teve','fez','esteve'],['nós','fomos','tivemos','fizemos','estivemos'],['eles','foram','tiveram','fizeram','estiveram']])+P('لاحظ: <b dir="ltr">fui</b> تعني «كنتُ» أو «ذهبتُ»، والسياق يحدد.')+
H('🗣️','أمثلة')+E([['Ontem eu comi pizza.','أوⁿتيⁿ إيو كومي پيتسا','أمس أكلت بيتزا.'],['Ela viajou para o Rio.','ايلا ڤياژو پارا و هيو','سافرت إلى ريو.'],['Fui ao mercado.','فوي او ميركادو','ذهبت إلى السوق.']])+
H('💡','كلمات تدل عليه')+P('<b dir="ltr">ontem</b> (أمس) · <b dir="ltr">semana passada</b> (الأسبوع الماضي) · <b dir="ltr">em 2020</b> · <b dir="ltr">já</b> (سبق أن).')+
H('⚠️','أخطاء شائعة')+W([['Ontem eu falo','Ontem eu falei','مع «أمس» نستعمل الماضي.'],['Eu fazi','Eu fiz','fazer شاذ.']]),
/* 6 imperfeito */
P('الماضي المستمر لما «كان يحدث» أو «كان معتادًا»: الوصف في الماضي، والعادات القديمة، والخلفية لقصة. يقابل «كنت أفعل» في العربية.')+
H('📋','الجدول')+T(['الفاعل','morar (-ar)','comer (-er)','dormir (-ir)'],[['eu','morava','comia','dormia'],['ele','morava','comia','dormia'],['nós','morávamos','comíamos','dormíamos'],['eles','moravam','comiam','dormiam']])+
H('⚠️','الشواذ (أربعة فقط)')+T(['','ser','ter','vir','pôr'],[['eu / ele','era','tinha','vinha','punha'],['nós','éramos','tínhamos','vínhamos','púnhamos'],['eles','eram','tinham','vinham','punham']])+
H('🗣️','أمثلة')+E([['Eu morava no Cairo.','إيو موراڤا نو كايرو','كنت أسكن في القاهرة.'],['Quando era criança, eu jogava futebol.','كواⁿدو ايرا كرياⁿسا إيو ژوجاڤا فوتشيبوو','عندما كنت طفلًا كنت ألعب الكرة.'],['Estava chovendo quando eu saí.','إستاڤا شوڤيⁿدو كواⁿدو إيو ساي','كانت تمطر عندما خرجت.']])+
H('💡','الفرق مع الماضي التام')+T(['imperfeito (خلفية / عادة)','perfeito (حدث واحد انتهى)'],[['Eu lia um livro…','… quando ele chegou.'],['كنت أقرأ كتابًا…','… عندما وصل.']])+
H('⚠️','خطأ شائع')+W([['Quando eu fui criança','Quando eu era criança','الطفولة فترة ووصف ← imperfeito.']]),
/* 7 futuro */
P('للمستقبل طريقتان. في الكلام اليومي البرازيلي: <b dir="ltr">ir + المصدر</b> («سوف أ…»). وفي الكتابة الرسمية: المستقبل البسيط بنهايات تضاف إلى المصدر كاملًا.')+
H('📋','الطريقة اليومية: ir + المصدر')+T(['الفاعل','ir','+ مصدر'],[['eu','vou','viajar'],['ele','vai','comer'],['nós','vamos','sair'],['eles','vão','estudar']])+
H('📋','الطريقة الرسمية: المصدر + النهاية')+T(['الفاعل','النهاية','مثال'],[['eu','-ei','falarei'],['ele','-á','falará'],['nós','-emos','falaremos'],['eles','-ão','falarão']])+P('الشواذ: <b dir="ltr">farei</b> (سأفعل) · <b dir="ltr">direi</b> (سأقول) · <b dir="ltr">trarei</b> (سأحضر).')+
H('🗣️','أمثلة')+E([['Vou viajar amanhã.','ڤو ڤياژار امانياⁿ','سأسافر غدًا.'],['Nós vamos comer fora.','نوس ڤاموس كومير فورا','سنأكل خارج البيت.'],['O evento acontecerá em maio.','و إيڤيⁿتو اكوⁿتيسيرا إيⁿ مايو','سيُقام الحدث في مايو. (رسمي)']])+
H('💡','نصيحة')+P('في الكلام والكتابة غير الرسمية استعمل <b dir="ltr">vou + المصدر</b>؛ وفي رسائل Celpe‑Bras الرسمية يمكنك استعمال المستقبل البسيط.')+
H('⚠️','خطأ شائع')+W([['Eu vou a viajar','Eu vou viajar','لا يوجد a بين ir والمصدر.']]),
/* 8 gerúndio */
P('للتعبير عن حدث يجري الآن («أنا أدرس الآن») يستعمل البرازيلي <b dir="ltr">estar</b> + الفعل بنهاية <b dir="ltr">-ndo</b>.')+
H('📋','تكوين -ndo')+T(['المصدر','احذف -r وأضف -ndo','المعنى'],[['falar','falando','يتكلم'],['comer','comendo','يأكل'],['dormir','dormindo','ينام'],['fazer','fazendo','يفعل']])+P('لا يوجد شواذ تقريبًا، وهذا يسهّلها جدًا.')+
H('🗣️','أمثلة')+E([['Estou estudando.','إستو إستوداⁿدو','أنا أدرس الآن.'],['Ela está dormindo.','ايلا إستا دورميⁿدو','هي نائمة الآن.'],['O que você está fazendo?','و كي ڤوسي إستا فازيⁿدو','ماذا تفعل الآن؟'],['Estava chovendo.','إستاڤا شوڤيⁿدو','كانت تمطر.']])+
H('💡','ملاحظة')+P('في البرتغال يقولون <b dir="ltr">estou a estudar</b>، أما في البرازيل فـ <b dir="ltr">estou estudando</b> فقط.')+
H('⚠️','خطأ شائع')+W([['Eu estudando agora','Eu estou estudando agora','لا تحذف estar.']]),
/* 9 preposições */
P('حروف الجر الأساسية: <b dir="ltr">de</b> (من / لـ)، <b dir="ltr">em</b> (في)، <b dir="ltr">a / para</b> (إلى)، <b dir="ltr">por</b> (عبر / بسبب). وعندما يأتي بعدها اسم معه أداة تعريف (o, a, os, as) يندمجان في كلمة واحدة، وهذا إجباري.')+
H('📋','جدول الدمج')+T(['','+ o','+ a','+ os','+ as'],[['de (من)','do','da','dos','das'],['em (في)','no','na','nos','nas'],['a (إلى)','ao','à','aos','às'],['por (عبر)','pelo','pela','pelos','pelas']])+
H('🗣️','أمثلة')+E([['Sou do Egito.','سو دو إيژيتو','أنا من مصر. (de + o Egito)'],['Ela é da Síria.','ايلا ي دا سيريا','هي من سوريا. (de + a Síria)'],['Moro no Brasil.','مورو نو برازيو','أسكن في البرازيل. (em + o Brasil)'],['Estou na escola.','إستو نا إسكولا','أنا في المدرسة.'],['Vou ao banco.','ڤو او باⁿكو','أذهب إلى البنك.'],['Passei pela praça.','پاسيي پيلا پراسا','مررت عبر الميدان.']])+
H('💡','المدن بلا دمج')+P('أغلب المدن ليس لها أداة، فلا دمج: <b dir="ltr">Sou de São Paulo · Moro em Campinas</b>. أما البلاد فأغلبها لها أداة: <b dir="ltr">do Brasil, da Arábia Saudita, dos Estados Unidos</b>.')+
H('🇧🇷','في الكلام البرازيلي')+P('<b dir="ltr">para + o = pro</b> و<b dir="ltr">para + a = pra</b>: <b dir="ltr">Vou pro trabalho</b> (أذهب إلى العمل). هذا عامّي، اكتب <b dir="ltr">para o</b> في الرسائل الرسمية.')+
H('⚠️','أخطاء شائعة')+W([['Sou de o Egito','Sou do Egito','الدمج إجباري.'],['Moro em o Brasil','Moro no Brasil','em + o = no.'],['Sou do São Paulo','Sou de São Paulo','المدن غالبًا بلا أداة.']]),
/* 10 pronomes pessoais */
P('الضمائر الشخصية هي الفاعل: أنا، أنت، هو… والبرتغالية البرازيلية تستعمل <b dir="ltr">você</b> بدل tu في أغلب البلاد، و<b dir="ltr">a gente</b> كثيرًا بدل nós.')+
H('📋','الجدول')+T(['الضمير','المعنى','الفعل معه مثل'],[['eu','أنا','eu'],['você','أنت / أنتِ','ele'],['ele / ela','هو / هي','ele'],['nós','نحن','nós (-mos)'],['a gente','نحن (عامّي)','ele'],['vocês','أنتم / أنتن','eles'],['eles / elas','هم / هن','eles']])+
H('🗣️','أمثلة')+E([['Você fala português?','ڤوسي فالا پورتوجيس','هل تتكلم البرتغالية؟'],['A gente vai ao cinema.','ا ژيⁿتشي ڤاي او سينيما','سنذهب إلى السينما.'],['Nós vamos ao cinema.','نوس ڤاموس او سينيما','نذهب إلى السينما. (رسمي أكثر)']])+
H('💡','الاحترام')+P('للتعامل باحترام مع شخص أكبر أو غريب: <b dir="ltr">o senhor</b> (حضرتك للرجل) و<b dir="ltr">a senhora</b> (للمرأة)، والفعل معهما مثل ele.')+
H('⚠️','أخطاء شائعة')+W([['A gente vamos','A gente vai','a gente مع فعل ele.'],['Você falas','Você fala','você مع فعل ele.']]),
/* 11 comparativos */
P('للمقارنة بين شيئين: «أكثر من، أقل من، مثل». الصفة لا تتغير، بل نضيف كلمات قبلها وبعدها.')+
H('📋','الجدول')+T(['المعنى','الصيغة','مثال'],[['أكثر … من','mais … (do) que','Ele é mais alto que eu.'],['أقل … من','menos … (do) que','É menos caro que o outro.'],['مثل / بقدر','tão … quanto','Ela é tão inteligente quanto ele.'],['الأكثر','o mais …','o mais barato']])+
H('⚠️','الشواذ (لا تقل mais bom)')+T(['الصفة','المقارنة','المعنى'],[['bom','melhor','أفضل'],['mau / ruim','pior','أسوأ'],['grande','maior','أكبر'],['pequeno','menor','أصغر']])+
H('🗣️','أمثلة')+E([['São Paulo é maior que o Rio.','ساوⁿ پاولو ي مايور كي و هيو','ساو باولو أكبر من ريو.'],['Este café é melhor.','إستشي كافي ي ميليور','هذه القهوة أفضل.'],['Ela é a mais nova.','ايلا ي ا مايس نوڤا','هي الأصغر سنًا.']])+
H('⚠️','أخطاء شائعة')+W([['mais bom','melhor','bom شاذة.'],['mais grande','maior','grande شاذة.']]),
/* 12 imperativo */
P('الأمر لطلب شيء: «تكلّم ببطء، تعالَ، لا تفعل». في البرازيل يُستعمل غالبًا شكل يشبه الـ subjuntivo، وهو نفسه للأمر وللنهي.')+
H('📋','تكوين الأمر (لـ você)')+T(['المصدر','قاعدة','الأمر','النهي'],[['falar (-ar)','-ar ← -e','fale','não fale'],['comer (-er)','-er ← -a','coma','não coma'],['abrir (-ir)','-ir ← -a','abra','não abra']])+
H('⚠️','الشواذ')+T(['المصدر','الأمر','المعنى'],[['ser','seja','كُن'],['ir','vá','اذهب'],['estar','esteja','كُن (حالة)'],['fazer','faça','افعل'],['vir','venha','تعالَ']])+
H('🗣️','أمثلة')+E([['Fale devagar, por favor.','فالي دژيڤاجار، پور فاڤور','تكلم ببطء من فضلك.'],['Não faça isso!','ناوⁿ فاسا إيسو','لا تفعل هذا!'],['Venha aqui.','ڤينيا أكي','تعال هنا.']])+
H('🇧🇷','في الكلام البرازيلي')+P('بين الأصدقاء يُسمع أيضًا الشكل المأخوذ من المضارع: <b dir="ltr">Fala!</b> (تكلّم!) <b dir="ltr">Vem cá!</b> (تعال هنا!). وللتلطيف أضف <b dir="ltr">por favor</b>.'),
/* 13 subjuntivo */
P('الـ subjuntivo «صيغة غير الواقع»: نستعملها بعد التمني والطلب والشك والمشاعر، أي عندما لا نقرر حقيقة بل نعبّر عن رغبة أو احتمال. وغالبًا بعد <b dir="ltr">que</b>.')+
H('📋','التكوين')+P('خذ فعل eu في المضارع، احذف <b dir="ltr">-o</b>، وأضف النهاية «المعاكسة»:')+T(['','falar (falo)','comer (como)','fazer (faço)'],[['que eu / ele','fale','coma','faça'],['que nós','falemos','comamos','façamos'],['que eles','falem','comam','façam']])+
H('⚠️','الشواذ')+P('<b dir="ltr">ser → seja · estar → esteja · ir → vá · ter → tenha · saber → saiba · querer → queira</b>')+
H('💡','الكلمات التي تستدعيه')+T(['النوع','أمثلة'],[['التمني','Espero que… · Tomara que…'],['الطلب','Quero que… · Peço que…'],['الشك','Talvez… · Duvido que…'],['الضرورة','É importante que… · É preciso que…'],['المشاعر','Fico feliz que…']])+
H('🗣️','أمثلة')+E([['Espero que você venha.','إيسپيرو كي ڤوسي ڤينيا','أرجو أن تأتي.'],['Talvez chova amanhã.','تاوڤيس شوڤا امانياⁿ','ربما تمطر غدًا.'],['É importante que você estude.','ي إيⁿپورتاⁿتشي كي ڤوسي إستودژي','من المهم أن تدرس.']])+
H('⚠️','خطأ شائع')+W([['Espero que você vem','Espero que você venha','بعد espero que ← subjuntivo.']]),
/* 14 condicionais */
P('جملة الشرط لها نوعان. الأول: شرط ممكن الحدوث («إذا أمطرت سأبقى»). والثاني: شرط افتراضي أو مستبعد («لو كنت غنيًا لسافرت»).')+
H('📋','النوعان')+T(['النوع','الشرط (Se …)','الجواب'],[['ممكن','Se + futuro do subjuntivo: Se chover','المضارع / المستقبل: fico em casa'],['افتراضي','Se + imperfeito do subjuntivo: Se eu fosse rico','الشرطي: viajaria']])+
H('📋','صيغ الشرط المهمة')+T(['المصدر','ممكن (Se eu…)','افتراضي (Se eu…)'],[['ser','for','fosse'],['ter','tiver','tivesse'],['poder','puder','pudesse'],['fazer','fizer','fizesse'],['falar','falar','falasse']])+
H('🗣️','أمثلة')+E([['Se chover, fico em casa.','سي شوڤير، فيكو إيⁿ كازا','إذا أمطرت أبقى في البيت.'],['Se eu puder, eu vou.','سي إيو پودير، إيو ڤو','إذا استطعت سأذهب.'],['Se eu fosse rico, viajaria.','سي إيو فوسي هيكو، ڤياژاريا','لو كنت غنيًا لسافرت.']])+
H('⚠️','خطأ شائع')+W([['Se eu posso, vou','Se eu puder, vou','بعد Se للمستقبل ← صيغة puder.']]),
/* 15 interrogativos */
P('أدوات السؤال تأتي في أول الجملة، وفي الكلام تبقى الجملة بترتيبها العادي مع رفع نبرة الصوت.')+
H('📋','الجدول')+T(['الأداة','المعنى','مثال'],[['quem','مَن','Quem é ele?'],['o que','ماذا / ما','O que você quer?'],['onde','أين','Onde fica o banco?'],['quando','متى','Quando você chega?'],['por que','لماذا','Por que você está triste?'],['como','كيف','Como vai?'],['quanto / quanta','كم','Quanto custa?'],['qual / quais','أيّ / ما','Qual é o seu nome?']])+
H('💡','por que / porque')+T(['الكتابة','المعنى'],[['por que (كلمتان)','لماذا (في أول السؤال)'],['porque (كلمة)','لأن (في الجواب)'],['por quê (في آخر الجملة)','لماذا؟ — Você saiu. Por quê?']])+
H('🗣️','أمثلة')+E([['Onde você mora?','أوⁿدژي ڤوسي مورا','أين تسكن؟'],['Quanto custa isso?','كواⁿتو كوستا إيسو','كم سعر هذا؟'],['Qual é o problema?','كواو ي و پروبليما','ما المشكلة؟']])+
H('⚠️','خطأ شائع')+W([['Que é seu nome?','Qual é o seu nome?','مع «ما اسمك؟» نستعمل qual.']]),
/* 16 futuro do pretérito */
P('الشرطي (futuro do pretérito) يعبّر عما «كان سيحدث» أو «قد يحدث»، ويُستعمل كثيرًا للطلب المهذب ولإبداء الرأي بلطف. وهو كثير جدًا في أسئلة امتحان Celpe‑Bras.')+
H('📋','التكوين: المصدر + النهاية')+T(['الفاعل','النهاية','gostar'],[['eu','-ia','gostaria'],['ele','-ia','gostaria'],['nós','-íamos','gostaríamos'],['eles','-iam','gostariam']])+P('الشواذ: <b dir="ltr">fazer → faria · dizer → diria · trazer → traria</b>.')+
H('🗣️','أمثلة')+E([['Eu gostaria de um café.','إيو جوستاريا دژي وⁿ كافي','أودّ فنجان قهوة.'],['Isso seria ótimo.','إيسو سيريا وتشيمو','سيكون هذا رائعًا.'],['Você trocaria de profissão?','ڤوسي تروكاريا دژي پروفيساوⁿ','هل كنت ستغير مهنتك؟'],['Eu faria diferente.','إيو فاريا دژيفيريⁿتشي','كنت سأفعل بطريقة مختلفة.']])+
H('💡','مع الشرط الافتراضي')+P('<b dir="ltr">Se eu tivesse tempo, estudaria mais.</b> = لو كان عندي وقت لدرست أكثر.'),
/* 17 particípio */
P('اسم المفعول (particípio) يقابل «مفتوح، مكتوب، مُباع». يُستعمل كصفة، ومع ter للتجربة، ومع ser للمبني للمجهول.')+
H('📋','التكوين')+T(['المصدر','النهاية','مثال'],[['-ar','-ado','falar → falado'],['-er','-ido','vender → vendido'],['-ir','-ido','partir → partido']])+
H('⚠️','الشواذ')+T(['المصدر','particípio','المعنى'],[['fazer','feito','مصنوع / مفعول'],['dizer','dito','مقول'],['escrever','escrito','مكتوب'],['ver','visto','مَرئي'],['abrir','aberto','مفتوح'],['pôr','posto','موضوع'],['vir','vindo','آتٍ']])+
H('💡','يتغير مثل الصفة')+P('عندما يكون صفة يتبع الاسم في الجنس والعدد: <b dir="ltr">a porta aberta · os livros escritos</b>.')+
H('🗣️','أمثلة')+E([['A loja está aberta.','ا لوژا إستا ابيرتا','المحل مفتوح.'],['O carro foi vendido.','و كاهو فوي ڤيⁿدژيدو','بيعت السيارة.'],['Tenho feito muito exercício.','تينيو فيتو مويⁿتو إيزيرسيسيو','أمارس الرياضة كثيرًا مؤخرًا.']]),
/* 18 voz passiva */
P('المبني للمجهول: نركّز على ما حدث للشيء بدل من فعله: «بيع البيت». الصيغة: <b dir="ltr">ser</b> (بالزمن المطلوب) + particípio يتبع الاسم.')+
H('📋','الصيغة')+T(['الزمن','مثال','المعنى'],[['مضارع','A casa é vendida.','يُباع البيت.'],['ماضٍ','A casa foi vendida.','بيع البيت.'],['مستقبل','A casa será vendida.','سيُباع البيت.']])+P('ولذكر الفاعل نضيف <b dir="ltr">por</b> (مدموجة): <b dir="ltr">O livro foi escrito por Jorge Amado.</b>')+
H('💡','الصيغة مع se (في الإعلانات)')+E([['Vende-se.','ڤيندژي سي','للبيع.'],['Aluga-se apartamento.','الوجا سي اپارتاميⁿتو','شقة للإيجار.'],['Precisa-se de motorista.','پريسيزا سي دژي موتوريستا','مطلوب سائق.']])+
H('⚠️','خطأ شائع')+W([['As casas foi vendido','As casas foram vendidas','ser وparticípio يتبعان الاسم الجمع المؤنث.']]),
/* 19 infinitivo pessoal */
P('من خصائص البرتغالية: المصدر قد يأخذ نهاية تدل على الفاعل. يُستعمل بعد حروف مثل <b dir="ltr">para, antes de, depois de, sem, ao</b>، عندما يكون للمصدر فاعل خاص.')+
H('📋','التكوين: المصدر + النهاية')+T(['الفاعل','النهاية','chegar'],[['eu','—','chegar'],['ele / você','—','chegar'],['nós','-mos','chegarmos'],['eles / vocês','-em','chegarem']])+
H('🗣️','أمثلة')+E([['Antes de eles chegarem, vamos limpar.','آⁿتشيس دژي ايليس شيجاريⁿ، ڤاموس ليⁿپار','قبل أن يصلوا سننظف.'],['É para nós fazermos.','ي پارا نوس فازيرموس','هذا لكي نفعله نحن.'],['Depois de terminarem, podem sair.','دژيپويس دژي تيرميناريⁿ، پوديⁿ ساير','بعد أن تنتهوا يمكنكم الخروج.']])+
H('💡','متى لا نحتاجه؟')+P('إذا كان الفاعل نفسه في الجملتين نستعمل المصدر العادي: <b dir="ltr">Estudo para passar</b> (أدرس لأنجح).'),
/* 20 oblíquos */
P('ضمائر المفعول تحلّ محل الاسم بعد الفعل: «رأيتُه، ساعدتني». وفي الكلام البرازيلي تأتي غالبًا قبل الفعل.')+
H('📋','الجدول')+T(['الفاعل','مفعول مباشر','مفعول غير مباشر (لـ)'],[['eu','me','me'],['você','te / o / a','te / lhe'],['ele / ela','o / a','lhe'],['nós','nos','nos'],['eles / elas','os / as','lhes']])+
H('🗣️','أمثلة')+E([['Eu te amo.','إيو تشي امو','أحبك.'],['Ela me ajudou.','ايلا مي اژودو','ساعدتني.'],['Eu o conheço.','إيو و كونييسو','أعرفه.'],['Vou te ligar.','ڤو تشي ليجار','سأتصل بك.']])+
H('🇧🇷','في الكلام البرازيلي')+P('في الكلام اليومي يقول البرازيلي غالبًا <b dir="ltr">Eu vi ele</b> بدل <b dir="ltr">Eu o vi</b> (رأيته). الأولى مقبولة في الكلام، والثانية أفضل في الكتابة الرسمية.')
];
})();
