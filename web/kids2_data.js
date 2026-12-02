/* kids2_data.js — المستويات 2 و3 و4 للأطفال.
   🐥 2 جمل قصيرة (المعلمة يارا): قوالب + بنك كلمات، فتتولد جمل جديدة في كل مرة.
   🦜 3 حوارات (المعلمة سارة): حوار مكتوب جاهز، الطفل يرد بالمايك أو يختار — بدون معلم ذكي.
   🦅 4 مواقف (يارا وسارة): حكاية يختار فيها الطفل ماذا يحدث، ويرد بصوته في نقاط معينة. */
const KID_L2=[
 {id:'quero',e:'🙋',t:'أريد…',h:'yara',pat:['Eu quero {p}.','أريد {a}'],pool:[['banana','🍌','موزة'],['maçã','🍎','تفاحة'],['água','💧','ماء'],['leite','🥛','حليب'],['pão','🍞','خبز'],['suco','🧃','عصير'],['bolo','🎂','كعكة'],['uva','🍇','عنب'],['a bola','⚽','الكرة'],['o livro','📖','الكتاب'],['a mamãe','👩','ماما']]},
 {id:'tenho',e:'🎒',t:'عندي…',h:'yara',pat:['Eu tenho {p}.','عندي {a}'],pool:[['um cachorro','🐶','كلب'],['um gato','🐱','قطة'],['uma bola','⚽','كرة'],['um irmão','👦','أخ'],['uma irmã','👧','أخت'],['um livro','📖','كتاب'],['uma mochila','🎒','حقيبة'],['um lápis','✏️','قلم'],['uma bicicleta','🚲','دراجة'],['um brinquedo','🧸','لعبة']]},
 {id:'cade',e:'🔎',t:'أين…؟',h:'yara',pat:['Cadê {p}?','أين {a}؟'],pool:[['o gato','🐱','القطة'],['a bola','⚽','الكرة'],['o papai','👨','بابا'],['a mamãe','👩','ماما'],['o livro','📖','الكتاب'],['o tênis','👟','الحذاء'],['o carro','🚗','السيارة'],['o leite','🥛','الحليب'],['a mochila','🎒','الحقيبة'],['o bebê','👶','الطفل']]},
 {id:'gosto',e:'❤️',t:'أحب…',h:'yara',pat:['Eu gosto {p}.','أحب {a}'],pool:[['de banana','🍌','الموز'],['do gato','🐱','القطة'],['da escola','🏫','المدرسة'],['de bolo','🎂','الكعك'],['de leite','🥛','الحليب'],['do sol','☀️','الشمس'],['de desenhar','🖍️','الرسم'],['de correr','🏃','الجري'],['da vovó','👵','جدتي'],['de ler','📚','القراءة']]},
 {id:'cor',e:'🎨',t:'لونه…',h:'yara',pat:['{p}','{a}'],pool:[['A maçã é vermelha.','🍎','التفاحة حمراء'],['A banana é amarela.','🍌','الموزة صفراء'],['O sol é amarelo.','☀️','الشمس صفراء'],['O leite é branco.','🥛','الحليب أبيض'],['A uva é roxa.','🍇','العنب بنفسجي'],['A laranja é laranja.','🍊','البرتقالة برتقالية'],['O carro é vermelho.','🚗','السيارة حمراء'],['A camiseta é azul.','👕','القميص أزرق'],['A nuvem é branca.','☁️','السحابة بيضاء'],['O sapo é verde.','🐸','الضفدع أخضر']]},
 {id:'estou',e:'😊',t:'أنا…',h:'yara',pat:['Eu estou {p}.','أنا {a}'],pool:[['feliz','😊','سعيد'],['triste','😢','حزين'],['cansado','😴','متعب'],['com fome','🍽️','جائع'],['com sede','🥤','أشعر بالعطش'],['com frio','🥶','بردان'],['com calor','🥵','أشعر بالحر'],['com medo','😨','خائف'],['bem','👍','بخير']]},
 {id:'grande',e:'🐘',t:'كبير وصغير',h:'yara',pat:['{p}','{a}'],pool:[['O elefante é grande.','🐘','الفيل كبير'],['O rato é pequeno.','🐭','الفأر صغير'],['O leão é forte.','🦁','الأسد قوي'],['A tartaruga é lenta.','🐢','السلحفاة بطيئة'],['O coelho é rápido.','🐰','الأرنب سريع'],['A girafa é alta.','🦒','الزرافة طويلة'],['O bebê é pequeno.','👶','الطفل صغير'],['O avião é rápido.','✈️','الطائرة سريعة']]},
 {id:'faco',e:'🏃',t:'أنا أفعل…',h:'yara',pat:['Eu {p}.','أنا {a}'],pool:[['como','🍽️','آكل'],['bebo água','💧','أشرب الماء'],['durmo','😴','أنام'],['corro','🏃','أجري'],['pulo','🤸','أقفز'],['leio','📚','أقرأ'],['desenho','🖍️','أرسم'],['brinco','🧸','ألعب'],['escovo os dentes','🪥','أنظف أسناني'],['lavo as mãos','🧼','أغسل يديّ']]}
];
/* حوارات: s = الشخصية (sara/yara) · k = دور الطفل: خيارات [برتغالي, صورة, عربي] والأول هو الصحيح الأنسب */
const KID_L3=[
 {id:'esc1',e:'🏫',t:'أول يوم في المدرسة',h:'sara',d:[
  {s:'Bom dia! Eu sou a professora Sara.',a:'صباح الخير! أنا المعلمة سارة.'},
  {k:[['Bom dia, professora!','👋','صباح الخير يا معلمتي!'],['Boa noite!','🌙','تصبح على خير!']]},
  {s:'Qual é o seu nome?',a:'ما اسمك؟'},
  {k:[['Meu nome é…','🙋','اسمي…'],['Eu quero bolo.','🎂','أريد كعكة.']],free:1},
  {s:'Que nome bonito! Quantos anos você tem?',a:'اسم جميل! كم عمرك؟'},
  {k:[['Eu tenho seis anos.','k:n6','عمري ست سنوات.'],['Eu tenho um gato.','🐱','عندي قطة.']]},
  {s:'Muito bem! Vamos brincar?',a:'ممتاز! هيا نلعب؟'},
  {k:[['Sim! Vamos!','👍','نعم! هيا!'],['Tchau!','🙋','مع السلامة!']]},
  {s:'Que legal! Seja bem-vindo!',a:'رائع! أهلًا بك!'}]},
 {id:'fei',e:'🛒',t:'في السوق مع ماما',h:'yara',d:[
  {s:'Oi! Bom dia! O que você quer?',a:'أهلًا! صباح الخير! ماذا تريد؟'},
  {k:[['Eu quero banana, por favor.','🍌','أريد موزًا من فضلك.'],['Eu estou cansado.','😴','أنا متعب.']]},
  {s:'Quantas bananas?',a:'كم موزة؟'},
  {k:[['Cinco, por favor.','k:n5','خمسة من فضلك.'],['Azul.','🟦','أزرق.']]},
  {s:'Aqui está! Mais alguma coisa?',a:'تفضل! تريد شيئًا آخر؟'},
  {k:[['Não, obrigado!','🙅','لا، شكرًا!'],['Cadê o gato?','🐱','أين القطة؟']]},
  {s:'De nada! Tchau, tchau!',a:'العفو! مع السلامة!'},
  {k:[['Tchau!','👋','مع السلامة!'],['Bom dia!','🌅','صباح الخير!']]}]},
 {id:'med',e:'🩺',t:'عند الطبيبة',h:'sara',d:[
  {s:'Oi! Eu sou a doutora Sara. Tudo bem?',a:'أهلًا! أنا الطبيبة سارة. كيف حالك؟'},
  {k:[['Não, eu estou com dor.','🤒','لا، أنا أتألم.'],['Eu gosto de bolo.','🎂','أحب الكعك.']]},
  {s:'Onde dói?',a:'أين الألم؟'},
  {k:[['Na barriga.','w:barriga','في بطني.'],['No carro.','🚗','في السيارة.']]},
  {s:'Você comeu muito doce?',a:'هل أكلت حلوى كثيرة؟'},
  {k:[['Sim, um pouco.','🍬','نعم، قليلًا.'],['O sol é amarelo.','☀️','الشمس صفراء.']]},
  {s:'Beba água e descanse. Vai ficar bem!',a:'اشرب الماء واسترح. ستكون بخير!'},
  {k:[['Obrigado, doutora!','🤗','شكرًا يا دكتورة!'],['Eu quero leite.','🥛','أريد حليبًا.']]}]},
 {id:'par',e:'⚽',t:'في الحديقة',h:'yara',d:[
  {s:'Oi! Eu sou a Yara. Você quer brincar?',a:'أهلًا! أنا يارا. هل تريد أن تلعب؟'},
  {k:[['Sim! Eu quero brincar!','👍','نعم! أريد أن ألعب!'],['Boa noite!','🌙','تصبح على خير!']]},
  {s:'Você gosta de bola?',a:'هل تحب الكرة؟'},
  {k:[['Sim, eu gosto de bola!','⚽','نعم، أحب الكرة!'],['Eu tenho dez anos.','🔟','عمري عشر سنوات.']]},
  {s:'Que legal! Cadê a bola?',a:'رائع! أين الكرة؟'},
  {k:[['Está aqui!','👉','هنا!'],['Eu estou triste.','😢','أنا حزين.']]},
  {s:'Vamos correr!',a:'هيا نجري!'},
  {k:[['Vamos!','🏃','هيا!'],['Não, obrigado.','🙅','لا، شكرًا.']]},
  {s:'Você corre muito rápido! Até amanhã!',a:'أنت تجري بسرعة كبيرة! إلى الغد!'}]},
 {id:'lan',e:'🍽️',t:'وقت الطعام',h:'sara',d:[
  {s:'Hora do lanche! Você está com fome?',a:'وقت الوجبة! هل أنت جائع؟'},
  {k:[['Sim, estou com fome!','🍽️','نعم، أنا جائع!'],['O carro é vermelho.','🚗','السيارة حمراء.']]},
  {s:'Você quer pão ou bolo?',a:'تريد خبزًا أم كعكة؟'},
  {k:[['Eu quero pão, por favor.','🍞','أريد خبزًا من فضلك.'],['Eu quero bolo, por favor.','🎂','أريد كعكة من فضلك.']],any:1},
  {s:'E para beber? Água ou suco?',a:'وماذا تشرب؟ ماء أم عصير؟'},
  {k:[['Água, por favor.','💧','ماء من فضلك.'],['Suco, por favor.','🧃','عصير من فضلك.']],any:1},
  {s:'Aqui está. Bom apetite!',a:'تفضل. بالهناء والشفاء!'},
  {k:[['Obrigado!','🤗','شكرًا!'],['Cadê o sol?','☀️','أين الشمس؟']]}]},
 {id:'vis',e:'🏠',t:'زيارة صديقة',h:'yara',d:[
  {s:'Oi! Entra, por favor!',a:'أهلًا! تفضل بالدخول!'},
  {k:[['Obrigado! Com licença.','🤗','شكرًا! بعد إذنك.'],['Eu estou com frio.','🥶','أنا بردان.']]},
  {s:'Esta é a minha mamãe.',a:'هذه أمي.'},
  {k:[['Oi! Tudo bem?','👋','أهلًا! كيف حالك؟'],['Eu quero bola.','⚽','أريد كرة.']]},
  {s:'Você tem irmãos?',a:'هل عندك إخوة؟'},
  {k:[['Sim, eu tenho uma irmã.','👧','نعم، عندي أخت.'],['Sim, eu tenho um irmão.','👦','نعم، عندي أخ.']],any:1},
  {s:'Que bom! Vamos desenhar?',a:'جميل! هيا نرسم؟'},
  {k:[['Sim, eu gosto de desenhar!','🖍️','نعم، أحب الرسم!'],['Boa noite!','🌙','تصبح على خير!']]}]}
];
/* مواقف: p = صفحة سرد · c = اختيار يغيّر الحكاية [برتغالي, صورة, عربي, إلى الصفحة] · say = يقولها الطفل */
const KID_L4=[
 {id:'chuva',e:'🌧️',t:'يوم ممطر',pg:[
  {i:'🌧️',p:'Hoje está chovendo. A Yara olha pela janela.',a:'اليوم تمطر. يارا تنظر من النافذة.'},
  {i:'🤔',p:'O que a Yara faz?',a:'ماذا تفعل يارا؟',c:[['Ela lê um livro.','📚','تقرأ كتابًا.',2],['Ela desenha.','🖍️','ترسم.',3]]},
  {i:'📚',p:'A Yara lê um livro sobre animais. Ela vê um leão!',a:'تقرأ يارا كتابًا عن الحيوانات. ترى أسدًا!',say:'O leão é grande!',n:4},
  {i:'🖍️',p:'A Yara desenha um sol amarelo. Que bonito!',a:'ترسم يارا شمسًا صفراء. ما أجملها!',say:'O sol é amarelo!',n:4},
  {i:'🌈',p:'A chuva para. Olha o sol! Vamos brincar lá fora!',a:'توقف المطر. انظر، الشمس! هيا نلعب في الخارج!',say:'Vamos brincar!'}]},
 {id:'fome',e:'🍽️',t:'سارة جائعة',pg:[
  {i:'😋',p:'A Sara chega da escola. Ela está com fome.',a:'تصل سارة من المدرسة. هي جائعة.',say:'Eu estou com fome!'},
  {i:'👩',p:'A mamãe pergunta: você quer arroz ou pão?',a:'تسأل ماما: تريدين أرزًا أم خبزًا؟',c:[['Eu quero arroz.','🍚','أريد أرزًا.',2],['Eu quero pão.','🍞','أريد خبزًا.',3]]},
  {i:'🍚',p:'A Sara come arroz com frango. Hum, que gostoso!',a:'تأكل سارة الأرز مع الدجاج. ما ألذه!',n:4},
  {i:'🍞',p:'A Sara come pão com queijo. Hum, que gostoso!',a:'تأكل سارة الخبز مع الجبن. ما ألذه!',n:4},
  {i:'🥛',p:'Depois, ela bebe leite e diz: obrigada, mamãe!',a:'بعدها تشرب الحليب وتقول: شكرًا يا ماما!',say:'Obrigada, mamãe!'}]},
 {id:'gato',e:'🐱',t:'أين القطة؟',pg:[
  {i:'🐱',p:'A Yara tem um gato. O nome dele é Bigode.',a:'عند يارا قطة اسمها بيجودي.'},
  {i:'🔎',p:'Cadê o Bigode? Onde ele está?',a:'أين بيجودي؟ أين هو؟',c:[['Na cozinha?','🍳','في المطبخ؟',2],['No quarto?','🛏️','في الغرفة؟',3]]},
  {i:'🍳',p:'Na cozinha não está. Só tem a mamãe cozinhando.',a:'ليس في المطبخ. ماما فقط تطبخ.',n:3},
  {i:'🛏️',p:'Olha! O Bigode está na cama, dormindo!',a:'انظر! بيجودي على السرير، نائم!',say:'Achei o gato!'},
  {i:'😺',p:'O Bigode acorda e faz: miau! A Yara está feliz.',a:'يستيقظ بيجودي ويقول: مياو! يارا سعيدة.',say:'Eu estou feliz!'}]}
];
