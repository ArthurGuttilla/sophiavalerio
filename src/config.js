// ─────────────────────────────────────────────────────────────
//  Configuração do gate de senha (client-side)
// ─────────────────────────────────────────────────────────────
//
//  A SENHA é:  admiração
//
//  Para trocar a senha:
//   1. Escolha a nova senha.
//   2. Rode no terminal, dentro da pasta do projeto:
//        node -e 'const p=process.argv[1];let x=0x811c9dc5;for(let i=0;i<p.length;i++){x^=p.charCodeAt(i);x=Math.imul(x,0x01000193);}console.log(x>>>0)' "suanova senha"
//      (use a senha já em minúsculas e sem espaços nas pontas)
//   3. Cole o número resultante em PASSWORD_HASH abaixo.
//
//  Observação: isto é um cadeado leve — afasta visitantes casuais e
//  evita indexação, mas não é segurança real (o conteúdo está no código).
//
import { today } from "./today.js";

export const PASSWORD_HASH = 695893318; // "admiração"

// Senhas de um dia só: nesse dia, SÓ elas funcionam (a senha normal não).
// Chave "AAAA-MM-DD" (data do aparelho; respeita ?dia= para testes).
const DAY_PASSWORDS = {
  "2026-12-06": [4114330322, 2737954245], // "patagônia" / "patagonia"
};

function todayKey() {
  const d = today();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function checkPassword(str) {
  const h = hashPassword(str);
  const special = DAY_PASSWORDS[todayKey()];
  return special ? special.includes(h) : h === PASSWORD_HASH;
}

// Algoritmo de hash (FNV-1a) — precisa bater com o usado acima.
export function hashPassword(str) {
  let x = 0x811c9dc5;
  const s = String(str).normalize("NFC").toLowerCase().trim();
  for (let i = 0; i < s.length; i++) {
    x ^= s.charCodeAt(i);
    x = Math.imul(x, 0x01000193);
  }
  return x >>> 0;
}
