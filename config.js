/* =====================================================================
   CONFIGURAÇÃO DA LOJA — MUDE SÓ ESTE ARQUIVO
   Os PRODUTOS e PREÇOS você muda na Área do criador (admin.html)
   ou direto na aba "Produtos" da sua Planilha Google.
   ===================================================================== */
const CONFIG = {
  nomeLoja: "TRIEN",
  frase: "Do seu jeito: com nome, foto, frase ou arte que você escolher.",
  // WhatsApp da loja: 55 + DDD + número, só números. Ex.: "5542999999999"
  whatsapp: "55DDDNUMERO",
  // Link do App da Web do Google Apps Script (termina em /exec). Veja o LEIA-ME, passo 2.
  linkPlanilha: "",
  cidade: "Ponta Grossa - PR",

  // MARCA — cores, fontes e imagens da loja
  marca: {
    corPrincipal: "#3b2a8f",   // azul da marca: topo, botões e preços
    corDestaque: "#ffc83d",    // amarelo do lápis: destaques
    corFundo: "#f7f7fb",       // fundo da página (branco)
    corTexto: "#1d1a3a",       // cor das letras
    fonte: "Nunito",           // mesma fonte da logo (Google Fonts). Vazio = fonte padrão
    logo: "",                  // ex.: "imagens/logo.png" — aparece no topo, acima do nome
    imagemCapa: "",            // ex.: "imagens/capa.jpg" — foto de fundo do topo
    logoLapis: true,           // true = escreve o nome com o lápis no lugar do I (logo TRIEN)
    cantos: 16                 // arredondamento dos cartões (0 = quadrado)
  },
  instagram: "", // ex.: "@minhaloja"

  // QUEM SOMOS — texto sobre a marca. Deixe uma linha vazia para começar um novo parágrafo. Vazio = a seção não aparece.
  quemSomos: `Somos dois amigos, estudantes de Enfermagem, com um objetivo em comum: criar produtos que facilitem o dia a dia de quem estuda.

A TRIEN nasceu depois de três anos de amizade. Cada peça é feita do seu jeito, com nome, foto, frase ou a arte que você escolher, e você aprova a arte antes da produção.

Fazemos produtos para acadêmicos, presentes, lembranças de festas e brindes. Chame no WhatsApp e conte sua ideia.`,
  // Fundadores (aparecem em Quem somos). Foto: arquivo na pasta "fotos". Vazio [] = não aparece.
  fundadores: [
    { nome: "Geovana Munhoz Dorocinski", papel: "Cofundadora · Estudante de Enfermagem", foto: "fotos/geovana.jpg" },
    { nome: "Renan Bronovski", papel: "Cofundador · Estudante de Enfermagem", foto: "fotos/renan.jpg" }
  ],
  // De onde vem o nome (aparece em Quem somos). Vazio [] = não aparece.
  nomeOrigem: "TRIEN vem de triênio: um período de três anos. O nome guarda os três anos de amizade que vieram antes da empresa.",
  significado: [
    { letra: "T", palavra: "Transformação" },
    { letra: "R", palavra: "Realização" },
    { letra: "I", palavra: "Identidade" },
    { letra: "E", palavra: "Empreendedorismo" },
    { letra: "N", palavra: "Novos caminhos" }
  ],
  entrega: [
    { id: "retirada", nome: "Retirar comigo (grátis)", taxa: 0,
      info: "Combine o local e o horário da retirada pelo WhatsApp." },
    { id: "entrega", nome: "Entrega", taxa: 0, aCombinar: true, pedeEndereco: true,
      info: "A taxa de entrega depende da distância e do tamanho do pedido. Combinamos o valor com você pelo WhatsApp antes de confirmar." }
  ],
  pagamentos: ["Pix", "Cartão (link de pagamento)", "Dinheiro na retirada"],

  // ARTE — o cliente escolhe no Personalizar: arte da loja (preço normal) ou arte do zero (com acréscimo).
  // acrescimo: valor somado UMA vez por produto no pedido (não por unidade). 0 = "valor a combinar no WhatsApp".
  arteLoja: { nome: "Arte da loja", info: "Escolha uma arte criada pela TRIEN e mude o nome, a frase ou as cores." },
  arteDoZero: { nome: "Arte do zero", info: "A gente cria até 5 modelos de arte novos, só para você, com um orçamento exclusivo para contar a sua história. Mais modelos têm custo adicional.", acrescimo: 0 },

  // TEXTOS DA PÁGINA INICIAL
  textos: {
    selo: "Feito sob medida em Ponta Grossa",
    titulo: "Produtos com a sua cara para o dia a dia produtivo e prático",
    subtitulo: "Camisetas, canecas, garrafas, ecobags e muito mais, personalizados com nome, foto ou a arte que você imaginar.",
    destaques: ["Arte aprovada antes de produzir", "Artes da loja para personalizar ou arte criada do zero", "A partir de 1 unidade", "Retirada grátis ou entrega na cidade"],
    prazo: "5 a 10 dias úteis depois da aprovação da arte, conforme a demanda. Sempre avisamos você sobre o envio e a entrega.",
    minimo: "1 unidade (para brindes em quantidade, peça orçamento)",
    chamadaFinal: "Tem uma ideia? A gente transforma em produto."
  },
  // Vantagens (3 cartões)
  vantagens: [
    { titulo: "Arte do seu jeito", texto: "Você manda a ideia, a foto ou a frase. A gente monta a arte e envia para você aprovar." },
    { titulo: "Para presente ou empresa", texto: "Aniversários, formaturas, eventos, equipes e brindes para clientes." },
    { titulo: "Atendimento próximo", texto: "Tudo combinado pelo WhatsApp, do pedido até a entrega." }
  ],
  // Depoimentos REAIS de clientes. Deixe vazio [] para não mostrar esta parte.
  // Ex.: { nome: "Ana", texto: "A caneca ficou linda!", detalhe: "Presente de aniversário" }
  depoimentos: [],
  // Perguntas frequentes
  perguntas: [
    { p: "Como envio a minha arte ou foto?", r: "Depois de enviar o pedido, mande a imagem pelo WhatsApp. Se não tiver arte, descreva a ideia e a gente cria." },
    { p: "Posso ver como vai ficar antes?", r: "Sim. Você recebe uma prévia da arte e só depois de aprovar o produto vai para a produção." },
    { p: "Qual é o prazo?", r: "O prazo começa depois da aprovação da arte. Para datas especiais, avise no campo Observações." },
    { p: "Como pago?", r: "Pix, cartão por link de pagamento ou dinheiro na retirada. Tudo é combinado pelo WhatsApp." },
    { p: "Vocês fazem brindes em quantidade?", r: "Sim. Escreva a quantidade no pedido ou chame no WhatsApp para um orçamento." }
  ],

  // MODELOS DA LOJA — artes prontas da TRIEN. Aparecem na categoria indicada, na parte "Modelos da loja".
  // produto = id do produto (ex.: "camiseta"). Sem foto = aparece como espaço "Em breve".
  modelosLoja: [
    { cat: "Roupas", nome: "Modelo da loja 1", produto: "camiseta", foto: "", desc: "" },
    { cat: "Roupas", nome: "Modelo da loja 2", produto: "moletom", foto: "", desc: "" },
    { cat: "Roupas", nome: "Modelo da loja 3", produto: "meias", foto: "", desc: "" }
  ],

  // Produtos de exemplo: o site só usa esta lista enquanto o linkPlanilha estiver vazio.
  produtosExemplo: [
    { id:"camiseta", nome:"Camiseta", cat:"Roupas", preco:49.90, emoji:"👕", foto:"", desc:"Algodão, com estampa da sua arte, nome ou foto.", opcoes:{ Modelo:["Curso","Empresa","Do seu jeito"], Tamanho:["PP","P","M","G","GG","XG"], Cor:["Branca","Preta","Cinza","Off-white"] } },
    { id:"camisa", nome:"Camisa (gola polo)", cat:"Roupas", preco:69.90, emoji:"👔", foto:"", desc:"Ideal para equipes, eventos e empresas.", opcoes:{ Modelo:["Curso","Empresa","Do seu jeito"], Tamanho:["P","M","G","GG","XG"], Cor:["Branca","Preta","Azul-marinho"] } },
    { id:"moletom", nome:"Moletom", cat:"Roupas", preco:119.90, emoji:"🧥", foto:"", desc:"Com ou sem capuz, quentinho e personalizado.", opcoes:{ Tamanho:["P","M","G","GG","XG"], Modelo:["Com capuz","Sem capuz"], Cor:["Preto","Cinza","Off-white"] } },
    { id:"meias", nome:"Meias personalizadas", cat:"Roupas", preco:29.90, emoji:"🧦", foto:"", desc:"Meias com estampa do seu curso, nome, foto ou arte.", opcoes:{ Tamanho:["Infantil","34 a 38","39 a 43"], Cano:["Curto","Médio","Alto"] } },
    { id:"caneca", nome:"Caneca", cat:"Para seu dia a dia", preco:34.90, emoji:"☕", foto:"", desc:"Cerâmica 325 ml, com foto, nome ou frase.", opcoes:{ Modelo:["Branca","Mágica (muda de cor)","Alça colorida"] } },
    { id:"xicara", nome:"Xícara", cat:"Para seu dia a dia", preco:29.90, emoji:"🍵", foto:"", desc:"Xícara de porcelana com pires.", opcoes:{} },
    { id:"garrafa", nome:"Garrafa", cat:"Para seu dia a dia", preco:44.90, emoji:"🧴", foto:"", desc:"Garrafa de alumínio ou térmica com nome.", opcoes:{ Modelo:["Alumínio 500 ml","Térmica 500 ml"], Cor:["Branca","Preta","Rosa","Azul"] } },
    { id:"ecobag", nome:"Ecobag", cat:"Acessórios", preco:29.90, emoji:"👜", foto:"", desc:"Sacola de tecido resistente com sua estampa.", opcoes:{ Cor:["Cru","Preta"] } },
    { id:"capinha", nome:"Capinha de celular", cat:"Acessórios", preco:39.90, emoji:"📱", foto:"", desc:"Escreva o modelo exato do celular na personalização.", opcoes:{ Tipo:["Transparente","Fosca","Antichoque"] } },
    { id:"caneta", nome:"Caneta", cat:"Papelaria", preco:6.90, emoji:"🖊️", foto:"", desc:"Caneta com nome gravado. Ótima para brindes.", opcoes:{ Cor:["Azul","Preta","Rosa","Dourada"] } },
    { id:"bloco", nome:"Bloco de anotações", cat:"Papelaria", preco:19.90, emoji:"📒", foto:"", desc:"Capa personalizada, folhas pautadas ou lisas.", opcoes:{ Folhas:["Pautadas","Lisas","Pontilhadas"] } },
    { id:"figurinhas", nome:"Figurinhas (cartela)", cat:"Papelaria", preco:12.90, emoji:"✨", foto:"", desc:"Cartela de adesivos com suas artes ou fotos.", opcoes:{ Acabamento:["Brilho","Fosco","Holográfico"] } },
    { id:"mousepad", nome:"Mouse pad", cat:"Escritório", preco:29.90, emoji:"🖱️", foto:"", desc:"Mouse pad com a sua arte, frase ou foto.", opcoes:{ Formato:["Retangular","Redondo","Com apoio de punho"] } },
    { id:"agenda", nome:"Agenda / Planner", cat:"Escritório", preco:59.90, emoji:"📔", foto:"", desc:"Capa personalizada para organizar estudos, plantões e compromissos.", opcoes:{ Tipo:["Agenda 2027","Planner sem data"] } },
    { id:"cracha", nome:"Crachá e cordão", cat:"Escritório", preco:19.90, emoji:"🪪", foto:"", desc:"Porta-crachá e cordão personalizados para estágio, trabalho e eventos.", opcoes:{ Tipo:["Só crachá","Só cordão","Crachá + cordão"] } },
    { id:"portacanetas", nome:"Porta-canetas", cat:"Escritório", preco:24.90, emoji:"✏️", foto:"", desc:"Porta-canetas de mesa com nome ou arte.", opcoes:{} },
    { id:"calendario", nome:"Calendário de mesa", cat:"Escritório", preco:34.90, emoji:"📅", foto:"", desc:"Calendário com fotos ou artes que você escolher.", opcoes:{ Ano:["2027"] } },
  ]
};
