/* 🧩 تصنيف الكلمات لتركيب جمل بسيطة: الفئة + الجنس + (c قابل للعد / u غير قابل)
   F طعام · D مشروب · R أسرة · T شيء · P مكان · A حيوان · J مهنة */
const NC_TAG={
 // طعام
 'ovo':'Fmc','uva':'Ffc','bolo':'Fmc','pão':'Fmc','chocolate':'Fmu','açúcar':'Fmu','carne':'Ffu','frango':'Fmu','arroz':'Fmu','feijão':'Fmu',
 'peixe':'Fmu','queijo':'Fmu','salada':'Ffc','sobremesa':'Ffc','fruta':'Ffc','tomate':'Fmc','cebola':'Ffc','batata':'Ffc','cenoura':'Ffc','pepino':'Fmc',
 'banana':'Ffc','maçã':'Ffc','laranja':'Ffc','limão':'Fmc','manga':'Ffc','melancia':'Ffc','abacaxi':'Fmc','morango':'Fmc','mamão':'Fmc','goiaba':'Ffc','lentilha':'Ffu','feijoada':'Ffu',
 // مشروبات
 'água':'Dfu','leite':'Dmu','café':'Dmu','chá':'Dmu','suco':'Dmc','refrigerante':'Dmc','cafezinho':'Dmc',
 // أسرة
 'mãe':'Rf','pai':'Rm','irmão':'Rm','irmã':'Rf','filho':'Rm','filha':'Rf','avô':'Rm','avó':'Rf','marido':'Rm','esposa':'Rf','bebê':'Rm',
 'tio':'Rm','tia':'Rf','primo':'Rm','prima':'Rf','sobrinho':'Rm','sobrinha':'Rf','neto':'Rm','neta':'Rf','cunhado':'Rm','cunhada':'Rf','sogro':'Rm','sogra':'Rf',
 // أشياء
 'bola':'Tf','chave':'Tf','faca':'Tf','carro':'Tm','casa':'Tf','mesa':'Tf','celular':'Tm','cartão':'Tm','cama':'Tf','cadeira':'Tf','camisa':'Tf','calça':'Tf',
 'sapato':'Tm','vestido':'Tm','passaporte':'Tm','documento':'Tm','remédio':'Tm','camiseta':'Tf','casaco':'Tm','guarda-chuva':'Tm','carregador':'Tm','notebook':'Tm',
 'sofá':'Tm','armário':'Tm','geladeira':'Tf','fogão':'Tm','copo':'Tm','garfo':'Tm','colher':'Tf','xícara':'Tf','panela':'Tf','garrafa':'Tf','frigideira':'Tf',
 'forno':'Tm','lâmpada':'Tf','sacola':'Tf','computador':'Tm','bicicleta':'Tf','livro':'Tm','caneta':'Tf','relógio':'Tm','bolsa':'Tf','mala':'Tf',
 // أماكن
 'rua':'Pf','cidade':'Pf','hotel':'Pm','banco':'Pm','farmácia':'Pf','mercado':'Pm','escola':'Pf','hospital':'Pm','aeroporto':'Pm','praia':'Pf','cinema':'Pm',
 'mesquita':'Pf','loja':'Pf','cozinha':'Pf','banheiro':'Pm','sala':'Pf','oficina':'Pf','delegacia':'Pf','rodoviária':'Pf','padaria':'Pf','restaurante':'Pm','parque':'Pm','shopping':'Pm',
 // حيوانات
 'elefante':'Am','pato':'Am','vaca':'Af','gato':'Am','cachorro':'Am','pássaro':'Am','cavalo':'Am','galinha':'Af','macaco':'Am','cobra':'Af',
 // مهن (المذكر والمؤنث)
 'médico':'Jm','médica':'Jf','engenheiro':'Jm','engenheira':'Jf','professor':'Jm','professora':'Jf','vendedor':'Jm','vendedora':'Jf','motorista':'Jm',
 'enfermeiro':'Jm','enfermeira':'Jf','advogado':'Jm','advogada':'Jf','cozinheiro':'Jm','cozinheira':'Jf','comerciante':'Jm','dentista':'Jm','mecânico':'Jm','eletricista':'Jm','encanador':'Jm','contador':'Jm'
};
