/* قصص وحوارات الاستماع — المستوى 1 */
window.STORIES = Object.assign(window.STORIES||{}, {
1:{t:"صباح الخير في المخبز",l:[
["Ana","Bom dia!","صباح الخير!"],["Pedro","Bom dia! Tudo bem?","صباح الخير! كيف حالك؟"],["Ana","Tudo bem, e você?","بخير، وأنت؟"],["Pedro","Tudo bem, obrigado.","بخير، شكرًا."],["Ana","Tchau! Até amanhã!","مع السلامة! أراك غدًا!"]],
q:[{q:"متى حدث هذا الحوار؟",a:["الصباح","في الليل","بعد الظهر"],c:0},{q:"ماذا قال بيدرو في النهاية؟",a:["Desculpa","Tudo bem, obrigado","Com licença"],c:1}]},
2:{t:"الأم في المنزل",l:[
["Filho","Mãe, tem pão?","أمي، هل يوجد خبز؟"],["Mãe","Sim, tem pão.","نعم، يوجد خبز."],["Filho","E limão?","وليمون؟"],["Mãe","Não, não tem limão.","لا، لا يوجد ليمون."],["Filho","Tudo bem. Obrigado, mãe!","حسنًا. شكرًا يا أمي!"]],
q:[{q:"هل يوجد خبز في البيت؟",a:["نعم","لا"],c:0},{q:"ما الشيء غير الموجود؟",a:["الخبز","الليمون","الحليب"],c:1}]},
3:{t:"سيارة غالية؟",l:[
["Pedro","Olha o carro!","انظر إلى السيارة!"],["Ana","Que carro bonito!","يا لها من سيارة جميلة!"],["Pedro","É caro?","غالية؟"],["Ana","Sim, é muito caro.","نعم، غالية جدًا."],["Pedro","Hoje eu vou de ônibus, então!","إذن اليوم سأذهب بالحافلة!"]],
q:[{q:"كيف شكل السيارة؟",a:["قبيحة","جميلة","قديمة"],c:1},{q:"هل السيارة غالية؟",a:["نعم، جدًا","لا، رخيصة"],c:0}]},
4:{t:"التعارف",l:[
["Maria","Oi! Qual é o seu nome?","أهلًا! ما اسمك؟"],["Ahmed","Meu nome é Ahmed. E você?","اسمي أحمد. وأنتِ؟"],["Maria","Eu sou a Maria. De onde você é?","أنا ماريا. من أين أنت؟"],["Ahmed","Eu sou do Egito.","أنا من مصر."],["Maria","Muito prazer, Ahmed!","تشرفنا يا أحمد!"],["Ahmed","Prazer! Desculpa, eu falo um pouco de português.","تشرفنا! عذرًا، أنا أتكلم البرتغالية قليلًا."]],
q:[{q:"من أين أحمد؟",a:["من البرازيل","من مصر","من البرتغال"],c:1},{q:"كيف يتكلم أحمد البرتغالية؟",a:["جيد جدًا","قليلًا","لا يتكلمها أبدًا"],c:1}]},
5:{t:"رقم الهاتف",l:[
["Ana","Qual é o seu número?","ما رقمك؟"],["Pedro","É nove, nove, oito, sete, meia, dois.","9، 9، 8، 7، 6، 2."],["Ana","Meia?","ميا؟"],["Pedro","Sim, meia é seis!","نعم، meia تعني 6!"],["Ana","Obrigada! Tchau!","شكرًا! إلى اللقاء!"]],
q:[{q:"«meia» في رقم الهاتف معناها:",a:["5","6","نصف"],c:1},{q:"من يسأل عن الرقم؟",a:["آنا","بيدرو"],c:0}]},
6:{t:"بكم هذا؟",l:[
["Cliente","Com licença, quanto custa?","من فضلك، بكم؟"],["Vendedor","Cinquenta reais.","50 ريالًا."],["Cliente","Está caro! Tem desconto?","غالٍ! هل يوجد خصم؟"],["Vendedor","Quarenta e cinco no Pix.","خمسة وأربعون ريالًا عند الدفع عبر Pix."],["Cliente","Pode ser no Pix, então.","حسنًا، بالـ Pix."]],
q:[{q:"كم كان السعر الأول؟",a:["45","50","15"],c:1},{q:"كيف دفع الزبون؟",a:["نقدًا","بالبطاقة","بالـ Pix"],c:2}]},
7:{t:"في المخبز (padaria)",l:[
["Atendente","Bom dia! O que vai ser?","صباح الخير! ماذا تطلب؟"],["Cliente","Quero dez pães, por favor.","أريد 10 أرغفة خبز من فضلك."],["Atendente","Mais alguma coisa?","شيء آخر؟"],["Cliente","Um leite também.","وحليبًا أيضًا."],["Atendente","São quinze reais.","15 ريالًا."],["Cliente","Aceita cartão?","هل تقبلون البطاقة؟"],["Atendente","Aceito, sim!","نعم بالطبع!"]],
q:[{q:"كم رغيفًا اشترى الزبون؟",a:["2","10","15"],c:1},{q:"ماذا اشترى أيضًا؟",a:["قهوة","حليب","جبن"],c:1},{q:"كم الحساب؟",a:["10","15","50"],c:1}]},
8:{t:"من هذا؟",l:[
["Ana","Quem é ele?","من هذا؟"],["Pedro","É o meu irmão. Ele é médico.","هذا أخي. هو طبيب."],["Ana","Ele está cansado?","هل هو متعب؟"],["Pedro","Sim, ele trabalha muito.","نعم، يعمل كثيرًا."],["Ana","E você? Você é médico também?","وأنت؟ هل أنت طبيب أيضًا؟"],["Pedro","Não, eu sou professor.","لا، أنا مدرّس."]],
q:[{q:"ما عمل أخي بيدرو؟",a:["مدرّس","طبيب","سائق"],c:1},{q:"ما عمل بيدرو؟",a:["مدرّس","طبيب"],c:0},{q:"«هو متعب» = Ele ___ cansado",a:["é","está","tem"],c:1}]},
9:{t:"في المتجر الكبير",l:[
["Cliente","Com licença, onde fica o arroz?","من فضلك، أين الأرز؟"],["Funcionário","Fica ali, perto do feijão.","هناك، بجانب الفاصوليا."],["Cliente","Obrigado. Tem frango?","شكرًا. هل يتوفر الدجاج؟"],["Funcionário","Tem, sim.","نعم، يوجد."],["Caixa","CPF na nota?","CPF على الفاتورة؟"],["Cliente","Não, obrigado.","لا، شكرًا."],["Caixa","Precisa de sacola?","هل تحتاج كيسًا؟"],["Cliente","Sim, duas, por favor.","نعم، اثنان من فضلك."]],
q:[{q:"بجانب ماذا الأرز؟",a:["الدجاج","الفاصوليا","الحليب"],c:1},{q:"كم كيسًا يريد الزبون؟",a:["1","2","لا أحد"],c:1}]},
10:{t:"في الصيدلية",l:[
["Farmacêutico","Boa tarde! Pois não?","مساء الخير! كيف أستطيع مساعدتك؟"],["Cliente","Meu filho está doente. Ele está com febre.","ابني مريض، ويعاني من الحمى."],["Farmacêutico","Ele tem tosse também?","هل يعاني من السعال أيضًا؟"],["Cliente","Sim, e dor de garganta.","نعم، وحلقه يؤلمه."],["Farmacêutico","É melhor ir ao médico.","من الأفضل أن يذهب إلى الطبيب."],["Cliente","Tudo bem. Obrigado!","حسنًا. شكرًا!"]],
q:[{q:"من المريض؟",a:["الأب","الابن","الأم"],c:1},{q:"بماذا نصح الصيدلي؟",a:["يروح للدكتور","يأخذ ليمونًا","ينام"],c:0}]},
11:{t:"مع سائق الأوبر",l:[
["Motorista","Boa noite! Para onde?","مساء الخير! إلى أين؟"],["Ahmed","Para a Avenida Paulista, por favor.","إلى جادة باوليستا، من فضلك."],["Motorista","Vou por aqui, tudo bem?","سأسلك هذا الطريق، هل يناسبك؟"],["Ahmed","Tudo bem. É longe?","حسنًا. هل هو بعيد؟"],["Motorista","Não, é perto. Dez minutos.","لا، قريب. 10 دقائق."],["Ahmed","Pode parar ali, à direita.","يمكنك أن تتوقف هناك على اليمين."]],
q:[{q:"هل الطريق بعيد؟",a:["نعم، ساعة","لا، 10 دقائق"],c:1},{q:"أين طلب أحمد أن يتوقف؟",a:["على الشمال","على اليمين","على طول"],c:1}]},
12:{t:"مدرسة الأولاد",l:[
["Professora","Bom dia! Você é o pai do Lucas?","صباح الخير! هل أنت والد لوكاس؟"],["Pai","Sim. Que horas começa a aula?","نعم. متى تبدأ الحصة؟"],["Professora","Às sete e meia.","السابعة والنصف."],["Pai","E termina que horas?","ومتى تنتهي؟"],["Professora","Ao meio-dia. De segunda a sexta.","الظهر. من الاثنين إلى الجمعة."]],
q:[{q:"متى تبدأ الحصة؟",a:["7:00","7:30","12:00"],c:1},{q:"ما أيام المدرسة؟",a:["من السبت للخميس","من الاثنين إلى الجمعة","كل يوم"],c:1}]},
13:{t:"معاينة بيت",l:[
["Corretor","Esta é a sala, e ali é a cozinha.","هذه الصالة، وهناك المطبخ."],["Cliente","Quanto é o aluguel?","كم الإيجار؟"],["Corretor","Dois mil reais.","ألفا ريال."],["Cliente","Inclui condomínio?","هل يشمل الإيجار رسوم المبنى؟"],["Corretor","Não, o condomínio é trezentos.","لا، تبلغ رسوم المبنى ثلاثمائة ريال."],["Cliente","Preciso de fiador?","هل أحتاج كفيلًا؟"],["Corretor","Sim, ou seguro-fiança.","نعم، أو تأمين ضمان."]],
q:[{q:"كم الإيجار؟",a:["300","2000","2300"],c:1},{q:"مصاريف العمارة شاملة في الإيجار؟",a:["نعم","لا"],c:1}]},
14:{t:"خطط الويك إند",l:[
["Ana","O que você vai fazer amanhã?","ماذا ستفعل غدًا؟"],["Pedro","Vou trabalhar de manhã.","سأعمل في الصباح."],["Ana","E à tarde?","وماذا عن فترة ما بعد الظهر؟"],["Pedro","À tarde vou ao shopping com a família.","بعد الظهر سأذهب إلى مركز التسوّق مع عائلتي."],["Ana","Que legal! Vamos tomar um café depois?","رائع! نشرب قهوة بعدها؟"],["Pedro","Vamos!","هيا!"]],
q:[{q:"ماذا سيفعل بيدرو في الصباح؟",a:["سيعمل","سيذهب إلى المول","سينام"],c:0},{q:"«Vamos!» معناها:",a:["هيا!","لن أستطيع","غدًا"],c:0}]},
15:{t:"ما عملك؟",l:[
["Maria","Você trabalha aqui?","هل تعمل هنا؟"],["Ahmed","Sim, eu trabalho num escritório perto daqui.","نعم، أعمل في مكتب قريب من هنا."],["Maria","Você mora longe?","هل تسكن بعيدًا؟"],["Ahmed","Não, eu moro perto. E você?","لا، أسكن قريبًا. وأنتِ؟"],["Maria","Eu estudo na universidade e moro com a minha família.","أنا أدرس في الجامعة وأسكن مع عائلتي."]],
q:[{q:"أين يعمل أحمد؟",a:["في مكتب","في مدرسة","في الجامعة"],c:0},{q:"مع من تسكن ماريا؟",a:["وحدها","مع عائلتها","مع أصحابها"],c:1}]},
16:{t:"لا أفهم",l:[
["Atendente","Você pode assinar aqui?","هل يمكنك أن توقّع هنا؟"],["Ahmed","Desculpa, não entendo. Pode falar mais devagar?","عذرًا، لا أفهم. هل يمكنك أن تتكلم أبطأ؟"],["Atendente","Você... pode... assinar... aqui?","هل يمكنك... أن توقّع... هنا؟"],["Ahmed","Ah, sim! Agora eu entendo.","آه، نعم! الآن فهمت."],["Atendente","Você aprende rápido!","أنت تتعلم بسرعة!"]],
q:[{q:"ماذا طلبت الموظفة؟",a:["يدفع","يوقّع","ينتظر"],c:1},{q:"ماذا طلب أحمد؟",a:["تتكلم أبطأ","تتكلم إنجليزي","تكتب"],c:0}]},
17:{t:"في المطعم",l:[
["Garçom","Boa noite! Mesa para quantos?","مساء الخير! طاولة لكم شخص؟"],["Ahmed","Para quatro, por favor. O cardápio?","لأربعة أشخاص، من فضلك. هل يمكنني الاطلاع على قائمة الطعام؟"],["Garçom","Aqui está.","تفضل."],["Ahmed","Isso tem carne de porco?","هل يحتوي هذا الطبق على لحم الخنزير؟"],["Garçom","Não, é frango grelhado.","لا، هذا دجاج مشوي."],["Ahmed","Ótimo! Eu queria um, e um suco de laranja.","ممتاز! أريد واحدًا، وعصير برتقال."],["Garçom","Mais alguma coisa?","شيء آخر؟"],["Ahmed","Não, obrigado.","لا، شكرًا."]],
q:[{q:"الطاولة لكم شخص؟",a:["2","4","6"],c:1},{q:"الأكل فيه خنزير؟",a:["نعم","لا، دجاج"],c:1},{q:"ماذا طلب أحمد ليشرب؟",a:["قهوة","ماء","عصير برتقال"],c:2}]},
18:{t:"في محل الملابس",l:[
["Vendedora","Posso ajudar?","هل أستطيع أن أساعدك؟"],["Cliente","Só estou olhando, obrigado.","ألقي نظرة فقط، شكرًا."],["Cliente","Com licença, tem essa camisa em azul?","من فضلك، هل يوجد هذا القميص باللون الأزرق؟"],["Vendedora","Tem, sim. Qual é o seu tamanho?","نعم يوجد. ما مقاسك؟"],["Cliente","G. Posso experimentar?","مقاسي كبير (G). هل يمكنني تجربته؟"],["Vendedora","Claro, o provador fica ali.","بالطبع، غرفة القياس هناك."]],
q:[{q:"بأي لون يريد الزبون القميص؟",a:["أبيض","أزرق","أسود"],c:1},{q:"ما مقاسه؟",a:["P","M","G"],c:2}]},
19:{t:"البيت الجديد",l:[
["Ana","Como é a casa nova?","كيف يبدو المنزل الجديد؟"],["Pedro","É grande e bonita!","كبير وجميل!"],["Ana","E é cara?","وهل هو غالٍ؟"],["Pedro","Não, é mais barata do que a outra.","لا، أرخص من البيت الآخر."],["Ana","Que bom! E o bairro?","رائع! والحي؟"],["Pedro","O bairro é tranquilo.","الحي هادئ."]],
q:[{q:"البيت الجديد:",a:["صغير","كبير وجميل","قديم"],c:1},{q:"أغلى أم أرخص من البيت الآخر؟",a:["أغلى","أرخص"],c:1}]},
20:{t:"سيارة من؟",l:[
["Ana","Esse carro é seu?","هل هذه السيارة لك؟"],["Pedro","Não, é o carro do meu irmão.","لا، هذه سيارة أخي."],["Ana","E aquela moto?","والدراجة النارية التي هناك؟"],["Pedro","Aquela é minha!","تلك لي!"],["Ana","Que legal! E a casa dele é perto?","رائع! وهل بيته قريب؟"],["Pedro","Sim, a casa dele é aqui perto.","نعم، بيته قريب من هنا."]],
q:[{q:"لمن السيارة؟",a:["بيدرو","أخو بيدرو","آنا"],c:1},{q:"لمن الدراجة النارية؟",a:["بيدرو","أخوه"],c:0}]},
21:{t:"أين المفتاح؟",l:[
["Mãe","Onde está a chave do carro?","أين مفتاح السيارة؟"],["Filha","Está na mesa da cozinha.","على طاولة المطبخ."],["Mãe","Não, não está na mesa.","لا، ليس على الطاولة."],["Filha","Então está no seu casaco!","إذن هو في معطفك!"],["Mãe","Ah, é verdade! Obrigada, filha.","آه، صحيح! شكرًا يا ابنتي."]],
q:[{q:"عن ماذا تبحث الأم؟",a:["الهاتف المحمول","مفتاح السيارة","الحقيبة"],c:1},{q:"أين كان المفتاح في النهاية؟",a:["على الطاولة","في السترة","في العربية"],c:1}]},
22:{t:"عيد الميلاد",l:[
["Ana","Quando é o seu aniversário?","متى عيد ميلادك؟"],["Pedro","É dia dez de março. E o seu?","في العاشر من مارس. ومتى عيد ميلادك أنتِ؟"],["Ana","O meu é em julho.","عيد ميلادي في شهر يوليو."],["Pedro","Em julho está frio aqui!","في يوليو يكون الجو باردًا هنا!"],["Ana","Sim, mas eu gosto do frio.","نعم، لكني أحب البرد."]],
q:[{q:"متى عيد ميلاد بيدرو؟",a:["10 مارس","10 مايو","يوليو"],c:0},{q:"الجو في يوليو في البرازيل:",a:["حار","بارد"],c:1}]},
23:{t:"يوم أحمد",l:[
["Ahmed","Eu acordo às seis todo dia.","أستيقظ الساعة 6 كل يوم."],["Ahmed","Tomo café da manhã com a minha família.","أفطر مع عائلتي."],["Ahmed","Saio de casa às sete e meia.","أخرج من البيت في السابعة والنصف."],["Ahmed","Almoço no trabalho ao meio-dia.","أتغدى في العمل ظهرًا."],["Ahmed","À noite eu volto pra casa e janto.","في الليل أعود إلى البيت وأتعشى."],["Ahmed","Eu nunca durmo tarde.","لا أنام متأخرًا أبدًا."]],
q:[{q:"متى يستيقظ أحمد؟",a:["5","6","7"],c:1},{q:"أين يتغدى؟",a:["في البيت","في العمل","في المطعم"],c:1},{q:"هل ينام متأخرًا؟",a:["دائمًا","أحيانًا","أبدًا"],c:2}]},
24:{t:"أسئلة كثيرة",l:[
["Ana","Quem é aquele homem?","من هذا الرجل؟"],["Pedro","É o novo vizinho.","هذا الجار الجديد."],["Ana","De onde ele é?","من أين هو؟"],["Pedro","Do Egito, eu acho.","من مصر، أعتقد."],["Ana","Quando ele chegou?","متى وصل؟"],["Pedro","Semana passada. Por quê?","الأسبوع الماضي. لماذا؟"],["Ana","Porque eu quero conhecer ele!","لأنني أريد أن أتعرف عليه!"]],
q:[{q:"من هذا الرجل؟",a:["الجار الجديد","المعلّم","السائق"],c:0},{q:"ماذا تريد آنا؟",a:["تتعرف عليه","تسافر","أن تشتري شيئًا"],c:0}]},
25:{t:"يجب أن أذهب",l:[
["Pedro","Você quer mais café?","هل تريد مزيدًا من القهوة؟"],["Ahmed","Não, obrigado. Eu prefiro chá.","لا، شكرًا. أفضّل الشاي."],["Pedro","Tá bom! Aqui está.","حسنًا! تفضل."],["Ahmed","Obrigado! Desculpa, eu tenho que ir.","شكرًا! عذرًا، يجب أن أذهب."],["Pedro","De nada! Volta sempre!","العفو! تعال مرة أخرى!"]],
q:[{q:"ماذا يفضّل أحمد؟",a:["قهوة","شاي","عصير"],c:1},{q:"«Eu tenho que ir» معناها:",a:["يجب أن أذهب","أريد أن آكل","أنا متعب"],c:0}]},
26:{t:"مكالمة",l:[
["Clínica","Alô, Clínica Saúde, bom dia!","ألو، عيادة Saúde، صباح الخير!"],["Ahmed","Bom dia! Quero marcar um horário.","صباح الخير! أريد أن أحجز موعدًا."],["Clínica","Tem horário amanhã às três.","يوجد موعد غدًا الساعة 3."],["Ahmed","Pode ser às três, sim.","حسنًا، الساعة 3."],["Clínica","Qual é o seu nome?","ما اسمك، من فضلك؟"],["Ahmed","Ahmed. Me manda o endereço no zap?","أحمد. هل ترسلين لي العنوان على الواتساب؟"]],
q:[{q:"لماذا اتصل أحمد؟",a:["ليحجز موعدًا","ليلغي موعدًا","يسأل عن سعر"],c:0},{q:"متى الموعد؟",a:["اليوم 3","غدًا 3","غدًا 5"],c:1}]},
27:{t:"عميل جديد",l:[
["Cliente","Vocês têm esse produto em estoque?","هل هذا المنتج متوفر لديكم في المخزون؟"],["Vendedor","Temos, sim. Quantas unidades?","نعم، متوفر. كم قطعة تريد؟"],["Cliente","Vinte. Qual é o prazo de entrega?","عشرون قطعة. ما موعد التسليم؟"],["Vendedor","Três dias. O frete é grátis.","3 أيام. والشحن مجاني."],["Cliente","Ótimo! Vocês emitem nota fiscal?","ممتاز! هل تصدرون فاتورة رسمية؟"],["Vendedor","Claro! Vou te mandar o orçamento.","بالطبع! سأرسل لك عرض السعر."]],
q:[{q:"كم وحدة يريد العميل؟",a:["3","20","2"],c:1},{q:"الشحن:",a:["مجاني","غالٍ","لا يوجد شحن"],c:0}]},
28:{t:"أمس",l:[
["Ana","O que você fez ontem?","ماذا فعلت أمس؟"],["Pedro","Trabalhei muito e cheguei tarde.","عملتُ كثيرًا ووصلت متأخرًا."],["Ana","Você jantou?","هل تعشّيت؟"],["Pedro","Sim, comprei uma pizza.","نعم، اشتريت بيتزا."],["Ana","E pagou com Pix?","ودفعت بالـ Pix؟"],["Pedro","Não, paguei com cartão.","لا، دفعت بالبطاقة."]],
q:[{q:"متى وصل بيدرو إلى البيت؟",a:["مبكرًا","متأخر"],c:1},{q:"ماذا اشترى؟",a:["بيتزا","خبز","دجاج"],c:0},{q:"«دفعت» = Eu ___",a:["pago","paguei","pagou"],c:1}]},
29:{t:"عطلة نهاية الأسبوع الماضية",l:[
["Pedro","Como foi o seu fim de semana?","كيف كانت عطلة نهاية الأسبوع؟"],["Ahmed","Foi muito bom! Fui à praia com a família.","كانت رائعة! ذهبت إلى الشاطئ مع عائلتي."],["Pedro","Que legal! Vocês comeram peixe?","رائع! هل أكلتم سمكًا؟"],["Ahmed","Sim, comemos peixe e bebemos suco.","نعم، أكلنا سمكًا وشربنا عصيرًا."],["Pedro","E você teve tempo pra descansar?","وهل توفر لك وقت للراحة؟"],["Ahmed","Tive! Foi perfeito.","نعم! كانت مثالية."]],
q:[{q:"إلى أين ذهب أحمد؟",a:["البحر","الجبل","المول"],c:0},{q:"ماذا أكلوا؟",a:["دجاج","سمك","لحم"],c:1},{q:"«Foi muito bom» معناها:",a:["ستكون جميلة","كانت جميلة جدًا","جميلة جدًا الآن"],c:1}]}
});
