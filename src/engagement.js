// ─────────────────────────────────────────────────────────────
//  Estado do noivado — salvo de forma PERMANENTE (localStorage),
//  diferente das outras datas, que voltam a travar a cada sessão.
//
//  - anel:  ela pegou o 💍 no jogo das estrelas → a data 06/12 destrava
//  - sim:   ela tocou em "Sim" → vira noivado oficial no site
//
//  Para zerar (testes): abra o site com ?noivado=reset antes do #:
//    http://localhost:5173/?dia=2026-12-06&noivado=reset#/home
// ─────────────────────────────────────────────────────────────
import { today } from "./today.js";

const RING = "sv_noivado_anel";
const YES = "sv_noivado_sim";
const OPENED = "sv_noivado_aberta"; // ela abriu a data 06/12

// Dia do pedido (mês base 0: 11 = dezembro).
export const ENG_Y = 2026;
export const ENG_M = 11;
export const ENG_D = 6;

try {
  if (new URLSearchParams(window.location.search).get("noivado") === "reset") {
    localStorage.removeItem(RING);
    localStorage.removeItem(YES);
    localStorage.removeItem(OPENED);
  }
} catch {
  /* ignore */
}

function get(k) {
  try {
    return localStorage.getItem(k) === "1";
  } catch {
    return false;
  }
}
function set(k) {
  try {
    localStorage.setItem(k, "1");
  } catch {
    /* ignore */
  }
}

export const hasRing = () => get(RING);
export const setRing = () => set(RING);
export const saidYes = () => get(YES);
export const setYes = () => set(YES);
export const hasOpened = () => get(OPENED);
export const setOpened = () => set(OPENED);

// O jogo aparece a partir de 06/12/2026 (e continua aparecendo até o anel
// ser pego, caso ela só abra o site depois da meia-noite).
export function isGameTime(now = today()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return d >= new Date(ENG_Y, ENG_M, ENG_D) && !hasRing();
}
