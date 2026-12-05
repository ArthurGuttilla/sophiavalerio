// ─────────────────────────────────────────────────────────────
//  "Hoje" do site — com modo de teste.
//
//  Para simular outro dia, abra o site com ?dia=AAAA-MM-DD antes do #:
//    http://localhost:5173/?dia=2026-12-06#/home
//  O dia simulado fica guardado na aba (sessionStorage) enquanto você navega.
//  Para voltar ao dia real: ?dia=hoje
// ─────────────────────────────────────────────────────────────
const KEY = "sv_today";

function readOverride() {
  try {
    const v = new URLSearchParams(window.location.search).get("dia");
    if (v !== null) {
      if (v === "" || v === "hoje") sessionStorage.removeItem(KEY);
      else sessionStorage.setItem(KEY, v);
    }
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function today() {
  const o = readOverride();
  const m = o && /^(\d{4})-(\d{2})-(\d{2})$/.exec(o);
  if (m) {
    const real = new Date();
    return new Date(+m[1], +m[2] - 1, +m[3], real.getHours(), real.getMinutes(), real.getSeconds());
  }
  return new Date();
}
