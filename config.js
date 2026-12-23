/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA MARCA — EDITE AQUI ANTES DE SUBIR PARA A VERCEL
 * ============================================================================
 * Alterando apenas este arquivo você atualiza:
 * 1. Número do WhatsApp Business (formato internacional: 55 + DDD + número)
 * 2. @ do Instagram e link do perfil
 * 3. Nome da marca e slogan
 * 4. Preços dos kits e adicional opcional de creatina
 * 5. Sabores e textos da Área da Marca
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

  // 👉 ADICIONAL OPCIONAL DE CREATINA (5 g por cápsula, sob encomenda — valor a definir)
  creatineExtraPerCapsule: 0.0,
  creatineLabel: '+5g de creatina/un. (sob encomenda)',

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
      ingredients: 'Chá verde selecionado e limão — creatina opcional (adicional de 5 g por cápsula, sob encomenda)',
      note: 'Pré ou pós-treino prático: 30s no micro-ondas + gelo',
      accent: 'sage',
      isFitness: true,
      hasCreatineOption: true,
    },
  ],

  // Perguntas frequentes (FAQ)
  faqs: [
    {
      question: 'Tem açúcar?',
      answer:
        'Não contém açúcar! Nossas cápsulas são adoçadas com eritritol puro, sem açúcar — prontas para preparar quente ou gelado sem precisar adicionar açúcar.',
    },
    {
      question: 'Como tomar gelado na coqueteleira em 30 segundos?',
      answer:
        'É super prático: coloque 1 cápsula em um copo com 50 ml de água, leve ao micro-ondas por 30 segundos até a base de eritritol dissolver e liberar o aroma das ervas e frutas. Depois, despeje esse concentrado direto na sua coqueteleira com bastante gelo e complete com água gelada (cerca de 150–200 ml). Agite e aproveite!',
    },
    {
      question: 'Como devo armazenar as cápsulas?',
      answer:
        'Armazene em local seco, fresco e ao abrigo da luz. Atenção: nunca guarde na geladeira, pois a umidade altera a textura do eritritol.',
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
        `✨ Cápsulas Artesanais de Chá Gourmet\n🌿 Eritritol puro, sem açúcar\n🧊 Quente em segundos ou gelado em 30s\n📦 Encomendas no WhatsApp 👇`,
    },
    {
      title: 'Bio 2 — Foco Artesanal & Creatina Opcional',
      getText: (cfg) =>
        `🍵 Cápsulas artesanais de chá • 100% Sem Açúcar\n🍓 Frutas, ervas e flores selecionadas\n💪 Creatina opcional (+5 g por cápsula, sob encomenda)\n👇 Monte seu kit (${cfg.instagramHandle})`,
    },
  ],

  highlights: [
    {
      name: 'Como Preparar',
      text: `☕ QUENTE:\n1 cápsula + 200 ml de água quente.\nMexa suavemente até a base de eritritol dissolver e aguarde 8–10 min de infusão.\n\n🧊 GELADO (30s):\n1 cápsula + 50 ml de água → 30s no micro-ondas → despeje na coqueteleira com gelo e água gelada!`,
    },
    {
      name: 'Sabores',
      text: `🌺 Hibisco Cítrico (hibisco, laranja e maçã)\n🍓 Morango do Jardim (morango, maçã e hibisco)\n🍍 Abacaxi Refrescante (abacaxi, hortelã e capim-limão)\n🍋 Gengibre com Limão (gengibre, limão e capim-limão)\n🌼 Camomila com Maçã (camomila e maçã)\n🍊 Erva-doce com Laranja (funcho, laranja e maçã)\n💪 Chá Verde + Limão + Creatina (creatina opcional: +5 g por cápsula, sob encomenda)`,
    },
    {
      name: 'Gelado 30s',
      text: `⚡ O jeito mais rápido de tomar chá gelado artesanal:\n1️⃣ Coloque 1 cápsula + 50 ml de água na xícara\n2️⃣ 30 segundos no micro-ondas\n3️⃣ Jogue na coqueteleira com MUITO gelo + água gelada\n4️⃣ Agite e pronto — sem açúcar e super refrescante!`,
    },
    {
      name: 'Dúvidas',
      text: `❓ Tem açúcar?\nZero! Adoçado com eritritol puro, sem açúcar.\n\n❓ Como guardar?\nEm local seco e fresco, ao abrigo da luz. Nunca coloque na geladeira!\n\n❓ Posso misturar sabores?\nSim! Você monta seu kit personalizado pelo link da bio.`,
    },
    {
      name: 'Envio',
      text: `📦 PRODUÇÃO SOB ENCOMENDA\nCada kit é produzido fresco após a confirmação no WhatsApp.\n\n👉 Monte seu kit no link da bio e envie o pedido pronto no WhatsApp!`,
    },
  ],

  reelsChecklist: [
    {
      id: 'reel-1',
      title: 'Reel 1 — O “Efeito Uau” do Gelado em 30s',
      hook: '“Você não precisa esperar 1 hora para tomar chá gelado natural…”',
      script:
        'Mostre a cápsula em close, 50 ml de água, corte rápido no micro-ondas (30s) e câmera lenta caindo no copo cheio de gelo + hortelã. CTA: “Monte seu kit no link da bio”.',
    },
    {
      id: 'reel-2',
      title: 'Reel 2 — Bastidores da Produção Artesanal',
      hook: '“Como nascem nossas cápsulas artesanais 100% sem açúcar”',
      script:
        'Mostre a cápsula real (disco de eritritol com frutas, ervas e flores no topo) saindo do preparo e sendo embalada sob encomenda. CTA: “Qual sabor você quer provar primeiro?”.',
    },
    {
      id: 'reel-3',
      title: 'Reel 3 — Pré-treino Prático (Creatina Opcional +5 g)',
      hook: '“Já pensou tomar sua creatina com chá gelado gourmet em 30s?”',
      script:
        'Mostre o preparo na coqueteleira antes do treino. Destaque creatina opcional (+5 g por cápsula, sob encomenda) e zero açúcar. CTA: “Envia pra quem treina com você”.',
    },
    {
      id: 'reel-4',
      title: 'Reel 4 — Unboxing do Kit (6, 10 ou 20 cápsulas)',
      hook: '“Um presente criativo e 100% sem açúcar”',
      script:
        'Mostre a variedade de sabores com frutas e flores reais no topo. Mostre o preço por unidade da caixa de 20. CTA: “Link na bio para montar a sua”.',
    },
    {
      id: 'reel-5',
      title: 'Reel 5 — Respondendo Dúvidas (Eritritol & Armazenamento)',
      hook: '“Tem açúcar? Pode colocar na geladeira? Te respondo em 20s!”',
      script:
        'Enquanto prepara chá quente (200 ml), responda com legendas limpas: eritritol puro, sem açúcar, guardar em local seco fora da geladeira. CTA: “Dúvidas? Comenta aqui”.',
    },
  ],

  productionSpecs: [
    {
      label: 'Temperatura do Eritritol',
      value: '123 °C – 125 °C',
      detail: 'Ponto ideal de fusão sem caramelização excessiva; acompanhar com termômetro culinário.',
    },
    {
      label: 'Resfriamento no Molde',
      value: '60 minutos',
      detail: 'Resfriamento completo em temperatura ambiente antes de desmoldar.',
    },
    {
      label: 'Proporção Quente',
      value: '200 ml de água quente',
      detail: '1 cápsula em 200 ml de água quente, mexer até a base de eritritol dissolver e aguardar infusão de 8 a 10 minutos.',
    },
    {
      label: 'Proporção Gelado 30s',
      value: '50 ml + 30s micro-ondas',
      detail: 'Dissolver 1 cápsula em 50 ml de água (30s micro-ondas) e transferir para coqueteleira com gelo + água gelada.',
    },
    {
      label: 'Conservação',
      value: 'Local seco e fresco',
      detail: 'Guardar ao abrigo da luz e umidade. Nunca refrigerar.',
    },
  ],
};
