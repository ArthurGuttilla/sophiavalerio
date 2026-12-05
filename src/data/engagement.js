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
  turn: "E hoje, iniciamos um novo capítulo (formalmente)",
  lookUp: "Agora tira os olhos da tela…\ne olha pra mim.",
  lookUpButton: "olhei",
  question: "Já estamos casados desde que tomamos nossa decisão, mas que tal tornar esse pedido oficial?",

  // Texto final, depois do "Sim" — TODO: escreva o seu.
  finale: [
    "Escreva aqui o primeiro parágrafo do texto final.",
    "Mais um parágrafo, se quiser.",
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
  story: [
    "TODO: escreva aqui o começo da saga — quando você decidiu e por onde começou.",
    "TODO: as idas e vindas, as escolhas, os perrengues.",
    "TODO: o dia em que o anel ficou pronto.",
  ],
  photos: [],
};
