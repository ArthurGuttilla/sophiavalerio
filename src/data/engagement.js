// ─────────────────────────────────────────────────────────────
//  06 de dezembro de 2026 — O NOIVADO
//  Travada até ela pegar o 💍 no jogo das estrelas (popup do dia 6).
//  Rota: /#/data/noivado
//
//  ✏️  Edite os textos abaixo à vontade. As fotos entram em `photos`
//  (mesmo formato das outras datas: arquivos em public/media/...,
//  sem extensão — o site tenta .jpg e .jpeg).
// ─────────────────────────────────────────────────────────────
export const ENGAGEMENT_ID = "noivado";

export const engagementDate = {
  id: ENGAGEMENT_ID,
  day: 6,
  month: 12,
  dateLabel: "06 de dezembro de 2026",
  kicker: "Surpresa",
  title: "O nosso sim",
  motif: "hearts",
  scene: "proposal",

  // Textos do card na linha do tempo
  summary: "O dia em que o namoro virou noivado.",
  lockedTitle: "???",
  lockedSummary: "Ainda não é hora…",
  readySummary: "Abra quando estiver pronta 💍",

  // Cena
  turn: "E hoje, iniciamos um novo capítulo (formalmente).",
  lookUp: "Agora tira os olhos da tela…\ne olha pra mim.",
  lookUpButton: "👀",
  question: "Já estamos casados desde que tomamos nossa decisão, mas que tal tornar esse pedido oficial?",

  // Texto final, depois do "Sim". Um item por parágrafo; \n quebra a linha.
  finale: [
    "Cresci vendo o amor de perto. Meus avós, pais da minha mãe, não se desgrudavam. Até a morte.\nMeus pais, dois pombinhos.",
    "Esse momento celebra o início da nossa história, perpetuando um amor.\nQue ele sirva de exemplo para nossos filhos.",
    "Viver ao seu lado será lembrar da minha essência diariamente.\nDo jeitinho que eu me sentia e do jeitinho que eu olhava para a vida quando criança.\nMas agora com sonhos e ambições de adulto.",
    "Com o sonho de conhecer o mundo.\nCom o sonho de ter uma família.\nCom o sonho de viver a vida.",
    "De todas as experiências que imagino, das boas às ruins que a vida proporciona, fico feliz em saber que elas serão ao seu lado, sempre.",
    "E eternamente te admirando.",
    "Te amo, minha noiva 💍",
  ],

  // Link do álbum completo (aparece embaixo das polaroides).
  albumUrl: "https://photos.app.goo.gl/LRsZrdspfZ2XqH8d6",

  // Fotos do álbum "Sophtilla", de junho a novembro, em ordem cronológica.
  photos: [
    { file: "media/images/2026-12-06-d0614", caption: "junho" },
    { file: "media/images/2026-12-06-d0621", caption: "junho" },
    { file: "media/images/2026-12-06-mes06", caption: "junho" },
    { file: "media/images/2026-12-06-mes06-b", caption: "junho" },
    { file: "media/images/2026-12-06-d0629", caption: "junho" },
    { file: "media/images/2026-12-06-d0705", caption: "julho" },
    { file: "media/images/2026-12-06-d0710", caption: "julho" },
    { file: "media/images/2026-12-06-mes07", caption: "julho" },
    { file: "media/images/2026-12-06-mes07-b", caption: "julho" },
    { file: "media/images/2026-12-06-mes08", caption: "agosto" },
    { file: "media/images/2026-12-06-mes08-b", caption: "agosto" },
    { file: "media/images/2026-12-06-d0822", caption: "agosto" },
    { file: "media/images/2026-12-06-mes09", caption: "setembro" },
    { file: "media/images/2026-12-06-mes10", caption: "outubro" },
    { file: "media/images/2026-12-06-mes10-b", caption: "outubro" },
    { file: "media/images/2026-12-06-d1013", caption: "outubro" },
    { file: "media/images/2026-12-06-mes11", caption: "novembro" },
    { file: "media/images/2026-12-06-d1121", caption: "novembro" },
    { file: "media/images/2026-12-06-mes11-b", caption: "novembro" },
  ],
};

// ─────────────────────────────────────────────────────────────
//  A SAGA DO ANEL — ao lado do card 06/12.
//  Aparece na linha do tempo depois que ela diz "Sim".
//  Rota: /#/data/saga-do-anel
//
//  ✏️  Escreva a história em `story` (um parágrafo por item).
//  Fotos opcionais em `photos` (mesmo formato das polaroides).
// ─────────────────────────────────────────────────────────────
export const SAGA_ID = "saga-do-anel";

export const sagaDate = {
  id: SAGA_ID,
  dateLabel: "até 06 de dezembro de 2026",
  kicker: "Bastidores",
  title: "A saga do anel",
  scene: "saga",
  motif: "hearts",
  summary: "Como cheguei ao seu anel de noivado.",
  // Itens: texto simples = parágrafo; { topic, text } = tópico em destaque;
  // { quote, cite } = citação.
  story: [
    "Esse anel foi pensado com muito carinho para representar nosso vínculo e respeitar a sua individualidade.",
    "O design que elaborei tem dois principais significados.",
    {
      topic: "Arquitetura",
      text: "O trabalho foi elaborado para manter o modelo mais tradicional, mas sendo ele único. Ao fuçarmos o seu perfil, o time entendeu comigo seu estilo: tradicional, mas sofisticado. A solução: manter solitário, mas trabalhar uma arquitetura do aro.",
    },
    {
      topic: "Significado religioso",
      text: "Pensando nisso, precisávamos trabalhar algo que fizesse sentido. E então lembrei de meu amigo Mateus:",
    },
    {
      quote: "De modo que já não são mais dois, porém uma só carne. Portanto, o que Deus ajuntou não o separe o homem.",
      cite: "Mateus 19:6",
    },
    "Os aros trabalham a união de dois corpos.",
    {
      topic: "Significado temporal",
      text: "O diamante navete aponta para frente e para trás, o futuro que iremos construir juntos e o passado do qual não iremos nos esquecer: de nossa individualidade, de nossa história, de nossa vida como indivíduos.",
    },
    "O anel é único, elegante, tradicional, mas ao mesmo tempo sofisticado. Como você. Tudo pensado para você.",
    "Ah, eles ainda estão me devendo a gravação \"Guttilla\" para a srta. Guttilla lembrar sempre como se escreve esse nome.",
    "Afinal, será o seu.",
  ],

  // Linha do tempo da busca (aparece depois do texto).
  // Campos: date, title, text, photo (arquivo com extensão em public/),
  // link { href, label }, instagram (usuário, sem @).
  timeline: [
    {
      date: "30 de agosto de 2026",
      title: "Início da busca",
    },
    {
      title: "Cotação e orçamento",
      text: "+10 lojas, incluindo Gabi (eu não lembrava dela, foi um choque para os dois quando descobrimos tudo kkkkk)",
      photo: "media/images/saga-orcamento-gabi.png",
    },
    {
      date: "15 de setembro – 4 de dezembro",
      title: "Projeto anel Sophia, com Crayons",
      link: { href: "https://www.crayons.com.br/", label: "Crayons" },
      instagram: "crayonsaopaulo",
      // Fotos logo depois da janela do Instagram.
      photos: [
        "media/images/saga-crayons-1.jpg",
        "media/images/saga-crayons-2.jpg",
      ],
      // Moodboard do processo, em ordem cronológica: um bloco por lote.
      // { title (opcional), photos: ["media/images/saga-mood-1-01.jpg", ...] }
      moodboard: [
        {
          // Lote 1
          photos: [
            "media/images/saga-mood-1-01.png",
            "media/images/saga-mood-1-02.webp",
            "media/images/saga-mood-1-03.webp",
            "media/images/saga-mood-1-04.webp",
            "media/images/saga-mood-1-05.webp",
            "media/images/saga-mood-1-06.webp",
            "media/images/saga-mood-1-07.webp",
            "media/images/saga-mood-1-08.webp",
          ],
        },
        {
          // Lote 2
          photos: [
            "media/images/saga-mood-2-01.jpg",
            "media/images/saga-mood-2-02.jpg",
            "media/images/saga-mood-2-03.webp",
            "media/images/saga-mood-2-04.webp",
            "media/images/saga-mood-2-05.webp",
            "media/images/saga-mood-2-06.webp",
            "media/images/saga-mood-2-07.webp",
            "media/images/saga-mood-2-08.webp",
            "media/images/saga-mood-2-09.webp",
            "media/images/saga-mood-2-10.webp",
            "media/images/saga-mood-2-11.jpg",
            "media/images/saga-mood-2-12.jpg",
            "media/images/saga-mood-2-13.jpg",
            "media/images/saga-mood-2-14.jpg",
            "media/images/saga-mood-2-15.jpg",
            "media/images/saga-mood-2-16.webp",
            "media/images/saga-mood-2-17.webp",
            "media/images/saga-mood-2-18.jpg",
            "media/images/saga-mood-2-19.jpg",
          ],
          // Linha escrita à mão depois das fotos do lote.
          note: "Primeiro contrato fechado era um modelo de 1,5 quilates central + 4 pedras de 0,5 quilates (ainda bem que mudei de ideia)",
        },
        {
          // Lote 3
          photos: [
            "media/images/saga-mood-3-01.jpg",
            "media/images/saga-mood-3-02.jpg",
            "media/images/saga-mood-3-03.jpg",
            "media/images/saga-mood-3-04.jpg",
            "media/images/saga-mood-3-05.jpg",
            "media/images/saga-mood-3-06.jpg",
            "media/images/saga-mood-3-07.jpg",
            "media/images/saga-mood-3-08.jpg",
            "media/images/saga-mood-3-09.jpg",
            "media/images/saga-mood-3-10.jpg",
            "media/images/saga-mood-3-11.jpg",
            "media/images/saga-mood-3-12.jpg",
          ],
        },
        {
          // Lote 4
          photos: [
            "media/images/saga-mood-4-01.jpg",
            "media/images/saga-mood-4-02.jpg",
            "media/images/saga-mood-4-03.jpg",
            "media/images/saga-mood-4-04.jpg",
            "media/images/saga-mood-4-05.jpg",
            "media/images/saga-mood-4-06.jpg",
            "media/images/saga-mood-4-07.jpg",
            "media/images/saga-mood-4-08.jpg",
            "media/images/saga-mood-4-09.jpg",
            "media/images/saga-mood-4-10.jpg",
          ],
        },
        {
          // Lote 5
          photos: [
            "media/images/saga-mood-5-01.jpg",
            "media/images/saga-mood-5-02.jpg",
            "media/images/saga-mood-5-03.jpg",
            "media/images/saga-mood-5-04.jpg",
            "media/images/saga-mood-5-05.jpg",
            "media/images/saga-mood-5-06.jpg",
            "media/images/saga-mood-5-07.jpg",
            "media/images/saga-mood-5-08.jpg",
            "media/images/saga-mood-5-09.jpg",
            "media/images/saga-mood-5-10.jpg",
            "media/images/saga-mood-5-11.jpg",
          ],
          note: "Sempre me incomodei com as garras do diamante, então demos um jeito de deixar tudo natural, orgânico, do jeito que gostamos.",
        },
      ],
      // Quadros que fecham o moodboard, em ordem (vídeo ou imagem/GIF).
      moodboardEnd: [
        { video: "media/videos/saga-anel-final.mp4" },
        { image: "media/images/saga-anel-final.gif" },
      ],
    },
  ],
  photos: [],
};
