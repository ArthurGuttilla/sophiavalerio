import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion, useAnimationControls } from "framer-motion";
import { setRing } from "../engagement.js";
import { ENGAGEMENT_ID } from "../data/engagement.js";

// ─────────────────────────────────────────────────────────────
//  Jogo das estrelas — popup do dia 06/12/2026
//
//  intro   → estrelas caem como sempre; "estão ????? há ?? dias"
//  flood   → de repente, inunda: a tela lota de estrelas
//  shake   → chacoalhar 3x (celular) / sacudir o mouse (computador)
//  collect → sobram 6 estrelas: tocar uma a uma
//  ring    → a chuva para; cai devagar um 💍 que foge 2x do dedo
//  done    → "uma nova data apareceu na linha do tempo"
// ─────────────────────────────────────────────────────────────

const SHAKES = 3;
const KEEP = 6;
const PILE = 260;
const RING_DODGES = 2;

// Onde ficam as 6 estrelas finais (longe do card central, fáceis de tocar).
const KEEPER_SPOTS = [
  [18, 16], [80, 13], [11, 46], [87, 50], [25, 85], [74, 87],
];

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const isCoarse = () => {
  try {
    return window.matchMedia("(pointer: coarse)").matches;
  } catch {
    return false;
  }
};

export default function StarGame({ onRing }) {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const coarse = useMemo(isCoarse, []);

  const [open, setOpen] = useState(true);
  const [phase, setPhase] = useState("intro");
  const [shakes, setShakes] = useState(0);
  const [collected, setCollected] = useState([]);
  const [ringPos, setRingPos] = useState({ x: 50, y: 44 });
  const [dodges, setDodges] = useState(0);
  const [needsPermission, setNeedsPermission] = useState(false);

  const wobble = useAnimationControls();
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const lastShake = useRef(0);

  // ── Chuva "de sempre" (mesma do popup normal do dia 6).
  const rain = useMemo(() => {
    const r = rng(311);
    return Array.from({ length: 34 }, (_, i) => ({
      emoji: ["⭐", "✨", "🌟"][i % 3],
      left: r() * 100,
      delay: r() * 1.6,
      dur: 3.2 + r() * 2.6,
      size: 1.1 + r() * 1.6,
      drift: (r() - 0.5) * 60,
    }));
  }, []);

  // ── O "monte" de estrelas que lota a tela.
  const pile = useMemo(() => {
    const r = rng(977);
    const stars = Array.from({ length: PILE }, (_, i) => ({
      key: i,
      emoji: ["⭐", "🌟", "✨", "⭐"][i % 4],
      left: r() * 100,
      top: r() * 100,
      size: 1.7 + r() * 1.9,
      rot: (r() - 0.5) * 70,
      delay: r() * 2.4,
      group: i % SHAKES, // em qual chacoalhada ela sai
      fall: 0.8 + r() * 0.6,
      fallDelay: r() * 0.35,
      keeper: false,
    }));
    KEEPER_SPOTS.forEach(([left, top], k) => {
      stars.push({
        key: `k${k}`,
        k,
        emoji: "🌟",
        left,
        top,
        size: 2.6,
        rot: 0,
        delay: 1.2 + k * 0.15,
        group: SHAKES,
        keeper: true,
      });
    });
    return stars;
  }, []);

  // ── Linha do tempo automática das fases iniciais.
  useEffect(() => {
    if (phase === "intro") {
      const t = setTimeout(() => setPhase("flood"), reduce ? 1500 : 3200);
      return () => clearTimeout(t);
    }
    if (phase === "flood") {
      const t = setTimeout(() => setPhase("shake"), reduce ? 600 : 3300);
      return () => clearTimeout(t);
    }
  }, [phase, reduce]);

  function addShake() {
    if (phaseRef.current !== "shake") return;
    const now = Date.now();
    if (now - lastShake.current < 800) return;
    lastShake.current = now;
    try { navigator.vibrate?.(60); } catch { /* ignore */ }
    if (!reduce) wobble.start({ x: [0, -16, 16, -10, 10, 0], transition: { duration: 0.5 } });
    setShakes((s) => {
      const n = Math.min(SHAKES, s + 1);
      if (n >= SHAKES) setTimeout(() => setPhase("collect"), 1100);
      return n;
    });
  }

  // ── Acelerômetro / giroscópio (mesma lógica da caixa da data secreta).
  const lastAcc = useRef(null);
  const motionOn = useRef(false);
  const onMotion = useRef(null);
  onMotion.current = (e) => {
    let shook = false;
    const a = e.accelerationIncludingGravity || e.acceleration;
    if (a) {
      const cur = { x: a.x || 0, y: a.y || 0, z: a.z || 0 };
      if (lastAcc.current) {
        const d =
          Math.abs(cur.x - lastAcc.current.x) +
          Math.abs(cur.y - lastAcc.current.y) +
          Math.abs(cur.z - lastAcc.current.z);
        if (d > 16) shook = true;
      }
      lastAcc.current = cur;
    }
    const r = e.rotationRate;
    if (r && Math.abs(r.alpha || 0) + Math.abs(r.beta || 0) + Math.abs(r.gamma || 0) > 260) {
      shook = true;
    }
    if (shook) addShake();
  };

  useEffect(() => {
    const handler = (e) => onMotion.current(e);
    const DME = window.DeviceMotionEvent;
    if (DME && typeof DME.requestPermission === "function") {
      setNeedsPermission(true); // iOS: precisa de um toque para liberar
    } else if (DME) {
      window.addEventListener("devicemotion", handler);
      motionOn.current = true;
    }
    onMotion.handler = handler;
    return () => window.removeEventListener("devicemotion", handler);
  }, []);

  async function askPermission() {
    try {
      const res = await window.DeviceMotionEvent.requestPermission();
      if (res === "granted" && !motionOn.current) {
        window.addEventListener("devicemotion", onMotion.handler);
        motionOn.current = true;
      }
    } catch {
      /* sem sensor: segue no fallback de esfregar a tela */
    }
    setNeedsPermission(false);
  }

  // ── Computador (e fallback no celular): sacudir o ponteiro de um lado
  //    pro outro. 4 viradas rápidas de direção = 1 chacoalhada.
  const wig = useRef({ x: null, dir: 0, travel: 0, flips: [] });
  function onPointerMove(e) {
    if (phaseRef.current !== "shake") return;
    const w = wig.current;
    if (w.x === null) { w.x = e.clientX; return; }
    const dx = e.clientX - w.x;
    w.x = e.clientX;
    if (dx === 0) return;
    const dir = Math.sign(dx);
    if (dir === w.dir) {
      w.travel += Math.abs(dx);
      return;
    }
    if (w.travel > 40) {
      const now = Date.now();
      w.flips = w.flips.filter((t) => now - t < 1000);
      w.flips.push(now);
      if (w.flips.length >= 4) {
        w.flips = [];
        addShake();
      }
    }
    w.dir = dir;
    w.travel = Math.abs(dx);
  }

  function collect(k) {
    if (phase !== "collect" || collected.includes(k)) return;
    try { navigator.vibrate?.(25); } catch { /* ignore */ }
    const next = [...collected, k];
    setCollected(next);
    if (next.length >= KEEP) setTimeout(() => setPhase("ring"), 700);
  }

  function touchRing(e) {
    e.preventDefault();
    if (phase !== "ring") return;
    if (dodges < RING_DODGES) {
      // Foge um pouco do dedo.
      setRingPos((p) => {
        const side = p.x > 50 ? -1 : 1;
        const x = Math.max(16, Math.min(84, p.x + side * (16 + Math.random() * 12)));
        const y = Math.max(22, Math.min(78, p.y + (Math.random() - 0.5) * 30));
        return { x, y };
      });
      setDodges((d) => d + 1);
      return;
    }
    try { navigator.vibrate?.([40, 60, 120]); } catch { /* ignore */ }
    setRing();
    setPhase("done");
    onRing?.();
  }

  if (!open) return null;

  // A chuva "de sempre" para quando a tela já está lotada, para que cada
  // chacoalhada mostre claramente o monte diminuindo.
  const raining = phase === "intro" || phase === "flood";
  const pileOn = phase === "flood" || phase === "shake" || phase === "collect";

  let hint = null;
  if (phase === "shake") {
    hint = coarse
      ? "Chacoalhe o celular para tirar as estrelas 📳"
      : "Sacuda o mouse de um lado pro outro para tirar as estrelas";
  } else if (phase === "collect") {
    hint = `Sobraram ${KEEP}. Pegue uma a uma ✨ ${collected.length}/${KEEP}`;
  } else if (phase === "ring") {
    hint = dodges === 0 ? "…" : dodges === 1 ? "ops" : "mais uma vez…";
  }

  return (
    <motion.div
      className="sgame"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      onPointerMove={onPointerMove}
      role="dialog"
      aria-modal="true"
      aria-label="Dia 6"
    >
      <div className="sgame__backdrop" />

      {/* Chuva de sempre */}
      <AnimatePresence>
        {raining && !reduce && (
          <motion.div
            className="sgame__rain"
            aria-hidden="true"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {rain.map((p, i) => (
              <motion.span
                key={i}
                className="sgame__drop"
                style={{ left: `${p.left}%`, fontSize: `${p.size}rem` }}
                initial={{ y: "-12vh", x: 0, opacity: 0, rotate: 0 }}
                animate={{ y: "112vh", x: p.drift, opacity: [0, 1, 1, 0.9], rotate: 180 }}
                transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}
              >
                {p.emoji}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card central */}
      <motion.div
        className="anniv__card sgame__card"
        initial={{ scale: reduce ? 1 : 0.8, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {phase !== "done" ? (
          <>
            <span className="anniv__emoji" aria-hidden="true">🌟</span>
            <p className="anniv__title">Dia 6 🌟</p>
            <p className="anniv__message">
              Sophia e Arthur estão <span className="sgame__mask">?????</span> há{" "}
              <span className="sgame__mask">??</span> dias.
            </p>
          </>
        ) : (
          <>
            <motion.span
              className="anniv__emoji sgame__caught"
              aria-hidden="true"
              initial={{ scale: reduce ? 1 : 0.2, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 12 }}
            >
              💍
            </motion.span>
            <p className="anniv__title">Dia 6 💍</p>
            <p className="anniv__message">Uma nova data apareceu na linha do tempo…</p>
            <div className="sgame__actions">
              <button className="btn" onClick={() => navigate(`/data/${ENGAGEMENT_ID}`)}>
                abrir agora
              </button>
              <button className="btn btn--ghost" onClick={() => setOpen(false)}>
                depois
              </button>
            </div>
          </>
        )}
      </motion.div>

      {/* A tela lotada de estrelas */}
      {pileOn && (
        <motion.div className="sgame__pile" animate={wobble}>
          {pile.map((s) => {
            if (s.keeper) {
              const got = collected.includes(s.k);
              const live = phase === "collect" && !got;
              return (
                <motion.button
                  key={s.key}
                  className={`sgame__star sgame__star--keep ${live ? "is-live" : ""}`}
                  style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: `${s.size}rem` }}
                  initial={{ y: reduce ? 0 : "-110vh" }}
                  animate={
                    got
                      ? { y: 0, scale: 1.8, opacity: 0 }
                      : live && !reduce
                      ? { y: 0, scale: [1, 1.15, 1], opacity: 1 }
                      : { y: 0, scale: 1, opacity: 1 }
                  }
                  transition={
                    got
                      ? { duration: 0.45 }
                      : live
                      ? { scale: { duration: 1.1, repeat: Infinity }, y: { duration: 0 } }
                      : { duration: 0.7, delay: s.delay, ease: [0.3, 0.9, 0.4, 1] }
                  }
                  onPointerDown={(e) => { e.preventDefault(); collect(s.k); }}
                  disabled={!live}
                  aria-label="pegar estrela"
                  tabIndex={live ? 0 : -1}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && collect(s.k)}
                >
                  {s.emoji}
                </motion.button>
              );
            }
            const gone = shakes > s.group;
            return (
              <motion.span
                key={s.key}
                className="sgame__star"
                aria-hidden="true"
                style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: `${s.size}rem` }}
                initial={{ y: reduce ? 0 : "-110vh", rotate: s.rot }}
                animate={
                  gone
                    ? { y: "115vh", rotate: s.rot + 220, opacity: 0 }
                    : { y: 0, rotate: s.rot, opacity: 1 }
                }
                transition={
                  gone
                    ? { duration: s.fall, delay: s.fallDelay, ease: "easeIn" }
                    : { duration: 0.7, delay: s.delay, ease: [0.3, 0.9, 0.4, 1] }
                }
              >
                {s.emoji}
              </motion.span>
            );
          })}
        </motion.div>
      )}

      {/* O anel que cai devagar e foge do dedo */}
      {phase === "ring" && (
        <motion.button
          className="sgame__ring"
          aria-label="pegar o anel"
          initial={{ left: `${ringPos.x}%`, top: "-12%", rotate: -12 }}
          animate={{ left: `${ringPos.x}%`, top: `${ringPos.y}%`, rotate: reduce ? 0 : [-8, 8, -8] }}
          transition={
            dodges === 0
              ? {
                  top: { duration: reduce ? 0.4 : 5, ease: [0.2, 0.7, 0.3, 1] },
                  left: { duration: 0.4 },
                  rotate: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                }
              : {
                  top: { type: "spring", stiffness: 260, damping: 18 },
                  left: { type: "spring", stiffness: 260, damping: 18 },
                  rotate: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                }
          }
          onPointerDown={touchRing}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && touchRing(e)}
        >
          💍
        </motion.button>
      )}

      {/* Dicas + progresso */}
      {hint && (
        <div className="sgame__hud">
          <p className="sgame__hint">{hint}</p>
          {phase === "shake" && coarse && needsPermission && (
            <button className="btn btn--ghost sgame__perm" onClick={askPermission}>
              toque aqui antes de chacoalhar
            </button>
          )}
          {phase === "shake" && coarse && !needsPermission && (
            <p className="sgame__sub">(se não funcionar, esfregue o dedo na tela de um lado pro outro)</p>
          )}
        </div>
      )}
    </motion.div>
  );
}
