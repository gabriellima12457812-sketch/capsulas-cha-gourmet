/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA MARCA — EDITE AQUI ANTES DE SUBIR PARA A VERCEL
 * ============================================================================
 * Alterando apenas este arquivo você atualiza:
 * 1. Número do WhatsApp Business (formato internacional: 55 + DDD + número)
 * 2. @ do Instagram e link do perfil
 * 3. Nome da marca e slogan
 * 4. Preços dos kits e adicional opcional de creatina
 * 5. Sabores, formatos e textos da Área da Marca
 */

export const BRAND_CONFIG = {
  // Nome exibido no cabeçalho, rodapé e mensagem do WhatsApp
  brandName: 'Ateliê Infusão',
  tagline: 'Cápsulas Artesanais de Chá Gourmet',

  // 👉 ALTERE AQUI SEU WHATSAPP PRINCIPAL DE ATENDIMENTO (55 + DDD + 9 dígitos)
  whatsappNumber: '5547991688741',

  // 👉 WHATSAPP DE CONTROLE INTERNO (usado na Área da Marca e no aviso silencioso)
  controlWhatsappNumber: '5547999158919',

  // 👉 AVISO "FANTASMA" SILENCIOSO (invisível para o cliente):
  // Opção gratuita CallMeBot: cole aqui a apikey do número 47 99915-8919
  callMeBotApiKey: '',
  // Ou cole uma URL de Webhook (Zapier / Make / n8n) para receber o pedido em segundo plano
  silentControlWebhookUrl: '',

  // 👉 ALTERE AQUI SEU @ DO INSTAGRAM (com @)
  instagramHandle: '@capsulasgourmet.chas',
  // Link completo do Instagram (gerado automaticamente abaixo se preferir)
  instagramUrl: 'https://instagram.com/capsulasgourmet.chas',

  // Cidade/região opcional exibida no rodapé
  locationNote: 'Produção artesanal sob encomenda • Envio para todo o Brasil',

  // 👉 ALTERE AQUI OS PREÇOS DOS KITS (em Reais, use ponto para centavos)
  kits: [
    {
      id: 'degustacao',
      name: 'Caixa Degustação',
      capsules: 6,
      price: 24.0,
      badge: '',
      description: 'Ideal para experimentar os sabores pela primeira vez.',
    },
    {
      id: 'classica',
      name: 'Caixa Clássica',
      capsules: 10,
      price: 39.0,
      badge: 'Mais vendida',
      description: 'O equilíbrio perfeito para sua rotina quente ou gelada.',
    },
    {
      id: 'presente',
      name: 'Caixa Presente',
      capsules: 20,
      price: 69.0,
      badge: 'Melhor custo/un.',
      description: 'Caixa rígida especial para presentear ou garantir o mês.',
    },
  ],

  // 👉 ADICIONAL OPCIONAL DE CREATINA (+4g por cápsula do sabor Fitness)
  // Deixe 0 caso já esteja incluso no valor do kit ou coloque ex: 2.50
  creatineExtraPerCapsule: 0.0,
  creatineLabel: '+4g creatina/un.',

  // Sabores disponíveis
  flavors: [
    {
      id: 'hibisco-citrico',
      name: 'Hibisco Cítrico',
      ingredients: 'Hibisco, casca de laranja e maçã liofilizada',
      note: 'Vibrante, levemente ácido e espetacular gelado',
      accent: 'hibiscus',
      isFitness: false,
      hasCreatineOption: false,
    },
    {
      id: 'morango-jardim',
      name: 'Morango do Jardim',
      ingredients: 'Morango, maçã e hibisco',
      note: 'Frutado, aromático e delicadamente adocicado',
      accent: 'berry',
      isFitness: false,
      hasCreatineOption: false,
    },
    {
      id: 'abacaxi-refrescante',
      name: 'Abacaxi Refrescante',
      ingredients: 'Abacaxi, hortelã e capim-limão',
      note: 'Tropical e ultra refrescante na coqueteleira',
      accent: 'citrus',
      isFitness: false,
      hasCreatineOption: false,
    },
    {
      id: 'gengibre-limao',
      name: 'Gengibre com Limão',
      ingredients: 'Gengibre, casca de limão e capim-limão',
      note: 'Toque picante revigorante para começar o dia',
      accent: 'ginger',
      isFitness: false,
      hasCreatineOption: false,
    },
    {
      id: 'camomila-maca',
      name: 'Camomila com Maçã',
      ingredients: 'Camomila e maçã liofilizada',
      note: 'Acolhedor e suave, perfeito para o ritual noturno',
      accent: 'chamomile',
      isFitness: false,
      hasCreatineOption: false,
    },
    {
      id: 'erva-doce-laranja',
      name: 'Erva-doce com Laranja',
      ingredients: 'Funcho, laranja e maçã',
      note: 'Equilibrado, digestivo e com perfume cítrico',
      accent: 'orange',
      isFitness: false,
      hasCreatineOption: false,
    },
    {
      id: 'cha-verde-fitness',
      name: 'Chá Verde + Limão + Creatina',
      ingredients: 'Chá verde selecionado, limão e opção de +4g creatina pura/un.',
      note: 'Pré ou pós-treino prático: 30s no micro-ondas + gelo',
      accent: 'sage',
      isFitness: true,
      hasCreatineOption: true,
    },
  ],

  // Formatos das cápsulas artesanais
  shapes: [
    { id: 'rosas', name: 'Rosas', subtitle: 'Esculpida em pétalas' },
    { id: 'flores', name: 'Flores', subtitle: 'Botânica delicada' },
    { id: 'borboletas', name: 'Borboletas', subtitle: 'Leve e presenteável' },
    { id: 'coracoes', name: 'Corações', subtitle: 'Romântica e charmosa' },
    { id: 'cilindrico', name: 'Cilíndrico Clássico', subtitle: 'Minimalista e versátil' },
  ],

  // Perguntas frequentes (FAQ)
  faqs: [
    {
      question: 'Tem açúcar? Serve para dieta low carb e diabéticos?',
      answer:
        'Não contém nenhum açúcar! Nossas cápsulas são feitas com eritritol puro de grau alimentício, um adoçante natural de índice glicêmico zero que não eleva a glicemia. É excelente para quem segue dieta low carb, cetogênica ou busca reduzir o consumo de açúcar — em caso de diabetes, vale sempre confirmar com seu nutricionista ou médico.',
    },
    {
      question: 'Como tomar gelado na coqueteleira em 30 segundos?',
      answer:
        'É super prático: coloque 1 cápsula em um copo com 50 ml de água, leve ao micro-ondas por 30 segundos até dissolver a base cristalina e liberar o aroma das ervas e frutas. Depois, despeje esse concentrado direto na sua coqueteleira com bastante gelo e complete com água gelada (cerca de 150–200 ml). Agite e aproveite!',
    },
    {
      question: 'Qual a validade e como devo armazenar?',
      answer:
        'A validade é de 60 a 90 dias a partir da data de produção. Armazene em local seco, fresco e ao abrigo da luz, entre 15 °C e 25 °C. Atenção: nunca guarde na geladeira, pois a umidade altera a textura cristalina do eritritol.',
    },
    {
      question: 'Como funciona a produção sob encomenda e o envio?',
      answer:
        'Cada kit é produzido fresco após a confirmação do seu pedido no WhatsApp. Todas as cápsulas recebem selagem térmica individual contra umidade e seguem organizadas em caixa rígida protetora, garantindo que cheguem intactas e aromáticas até você.',
    },
  ],
};

/**
 * Conteúdo da Área Interna da Marca (Instagram & Produção)
 */
export const BRAND_STUDIO_DATA = {
  bioOptions: [
    {
      title: 'Bio 1 — Foco em Praticidade & Gelado 30s',
      getText: (cfg) =>
        `✨ Cápsulas Artesanais de Chá Gourmet\n🌿 100% Sem Açúcar (base de eritritol puro)\n🧊 Quente em segundos ou gelado em 30s\n📦 Monte seu kit sob encomenda 👇`,
    },
    {
      title: 'Bio 2 — Foco Boutique & Presentes',
      getText: (cfg) =>
        `🌸 Chás encapsulados à mão • Zero Açúcar\n🍓 Frutas liofilizadas + ervas selecionadas\n💪 Linha Fitness opcional com +4g de creatina\n👇 Monte sua caixa personalizada (${cfg.instagramHandle})`,
    },
  ],

  highlights: [
    {
      name: 'Como Preparar',
      text: `☕ QUENTE:\n1 cápsula + 200 ml de água quente.\nMexa suavemente e aguarde 8–10 min de infusão para as ervas e frutas liberarem todo o sabor.\n\n🧊 GELADO (30s):\n1 cápsula + 50 ml de água → 30s no micro-ondas → despeje na coqueteleira com gelo e água gelada!`,
    },
    {
      name: 'Sabores',
      text: `🌺 Hibisco Cítrico (hibisco, laranja e maçã)\n🍓 Morango do Jardim (morango, maçã e hibisco)\n🍍 Abacaxi Refrescante (abacaxi, hortelã e capim-limão)\n🍋 Gengibre com Limão (gengibre, limão e capim-limão)\n🌼 Camomila com Maçã (camomila e maçã)\n🍊 Erva-doce com Laranja (funcho, laranja e maçã)\n💪 Chá Verde + Limão + Creatina (Linha Fitness opcional +4g)`,
    },
    {
      name: 'Gelado 30s',
      text: `⚡ O jeito mais rápido de tomar chá gelado artesanal:\n1️⃣ Coloque 1 cápsula + 50 ml de água na xícara\n2️⃣ 30 segundos no micro-ondas\n3️⃣ Jogue na coqueteleira com MUITO gelo + água gelada\n4️⃣ Agite e pronto — zero açúcar e super refrescante!`,
    },
    {
      name: 'Dúvidas',
      text: `❓ Tem açúcar?\nZero! Base de eritritol puro (ideal para low carb).\n\n❓ Validade?\n60 a 90 dias em local seco (15–25 °C). Nunca coloque na geladeira!\n\n❓ Posso misturar sabores?\nSim! Você monta seu kit personalizado pelo link da bio.`,
    },
    {
      name: 'Envio',
      text: `📦 PRODUÇÃO SOB ENCOMENDA\nCada cápsula é feita fresca, selada individualmente contra umidade e enviada em caixa rígida.\n\n👉 Monte seu kit no link da bio e envie o pedido pronto no WhatsApp!`,
    },
  ],

  reelsChecklist: [
    {
      id: 'reel-1',
      title: 'Reel 1 — O “Efeito Uau” do Gelado em 30s',
      hook: '“Você não precisa esperar 1 hora para tomar chá gelado natural…”',
      script:
        'Mostre a cápsula de Hibisco Cítrico em close, 50 ml de água, corte rápido no micro-ondas (30s) e câmera lenta caindo no copo cheio de gelo + hortelã. CTA: “Monte seu kit no link da bio”.',
    },
    {
      id: 'reel-2',
      title: 'Reel 2 — ASMR de Desmoldagem & Selagem',
      hook: '“Como nascem nossas cápsulas artesanais 100% sem açúcar”',
      script:
        'Som real da cápsula em formato de rosa saindo do molde, frutas liofilizadas aparecendo por dentro e fechamento na embalagem térmica + caixa rígida. CTA: “Qual formato você escolheria?”.',
    },
    {
      id: 'reel-3',
      title: 'Reel 3 — Pré-treino Fitness (Chá Verde + Creatina)',
      hook: '“Já pensou tomar sua creatina com chá gelado gourmet em 30s?”',
      script:
        'Mostre a cápsula verde sálvia dissolvendo e indo para a coqueteleira antes do treino. Destaque +4g creatina/un. e zero açúcar. CTA: “Envia pra quem treina com você”.',
    },
    {
      id: 'reel-4',
      title: 'Reel 4 — Unboxing da Caixa Presente (20 cápsulas)',
      hook: '“O presente mais criativo (e zero açúcar) que você vai ver hoje”',
      script:
        'Abertura da caixa rígida com os formatos Rosas, Borboletas e Corações variados. Mostre o preço por unidade da caixa de 20. CTA: “Link na bio para montar a sua”.',
    },
    {
      id: 'reel-5',
      title: 'Reel 5 — Respondendo Dúvidas (Eritritol & Armazenamento)',
      hook: '“Tem açúcar? Pode colocar na geladeira? Te respondo em 20s!”',
      script:
        'Enquanto prepara Camomila com Maçã quente (200 ml), responda com legendas limpas: 100% eritritol puro, validade 60–90 dias fora da geladeira (15–25 °C). CTA: “Dúvidas? Comenta aqui”.',
    },
  ],

  productionSpecs: [
    {
      label: 'Temperatura do Eritritol',
      value: '123 °C – 125 °C',
      detail: 'Ponto ideal de fusão límpida sem caramelização excessiva; acompanhar com termômetro culinário.',
    },
    {
      label: 'Resfriamento no Molde',
      value: '60 minutos',
      detail: 'Resfriamento completo em temperatura ambiente antes de desmoldar para preservar brilho e evitar trincas.',
    },
    {
      label: 'Proporção Quente',
      value: '200 ml de água quente',
      detail: '1 cápsula em 200 ml de água quente, mexer e aguardar infusão de 8 a 10 minutos.',
    },
    {
      label: 'Proporção Gelado 30s',
      value: '50 ml + 30s micro-ondas',
      detail: 'Dissolver 1 cápsula em 50 ml de água (30s micro-ondas) e transferir para coqueteleira com gelo + água gelada.',
    },
    {
      label: 'Selagem & Conservação',
      value: '15 °C – 25 °C (Seco)',
      detail: 'Selagem térmica individual imediata contra umidade. Validade 60–90 dias. Nunca refrigerar.',
    },
  ],
};
