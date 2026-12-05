import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Motif from "../components/Motif.jsx";
import PolaroidShow from "../components/PolaroidShow.jsx";
import { useRise, ExpBack, ExpFoot } from "../components/expParts.jsx";
import { BASES } from "../components/Milestones.jsx";
import { formatSince } from "../dateUtils.js";
import { saidYes, setYes, setOpened } from "../engagement.js";

// 06/12 — o pedido.
// Fases: recap (marcos até aqui) -> look ("olha pra mim") ->
//        ask (Quer casar comigo? Sim / Não fujão) -> yes (chuva + texto + fotos)
const NO_TRIES = 5;

export default function ProposalScene({ d, onBack }) {
  const rise = useRise();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(() => (saidYes() ? "yes" : "recap"));
  const [noTries, setNoTries] = useState(0);
  const [noPos, setNoPos] = useState({ x: 58, y: 30 });
  const [celebrate, setCelebrate] = useState(false);

  // A partir daqui, as cartas passam a ser assinadas "Arthur, seu noivo".
  useEffect(() => { setOpened(); }, []);

  const confetti = useMemo(() => {
    let seed = 6122026 % 233280;
    const r = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: 46 }, (_, i) => ({
      emoji: ["💍", "💖", "✨", "🤍"][i % 4],
      left: r() * 100,
      delay: r() * 2,
      dur: 3 + r() * 2.5,
      size: 1.2 + r() * 1.6,
      drift: (r() - 0.5) * 80,
    }));
  }, []);

  function fleeNo(e) {
    if (e && e.preventDefault) e.preventDefault();
    setNoTries((t) => t + 1);
    setNoPos({ x: 6 + Math.random() * 66, y: Math.random() * 72 });
  }

  function sayYes() {
    setYes();
    setCelebrate(true);
    setPhase("yes");
    try { navigator.vibrate?.([60, 80, 160]); } catch { /* ignore */ }
  }

  const noScale = Math.max(0.35, 1 - noTries * 0.15);

  return (
    <motion.main
      className="exp exp--secret"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Motif variant={d.motif} seed={612} />
      <ExpBack onClick={onBack} />

      {celebrate && !reduce && (
        <div className="proposal__rain" aria-hidden="true">
          {confetti.map((p, i) => (
            <motion.span
              key={i}
              className="proposal__drop"
              style={{ left: `${p.left}%`, fontSize: `${p.size}rem` }}
              initial={{ y: "-12vh", x: 0, opacity: 0, rotate: 0 }}
              animate={{ y: "112vh", x: p.drift, opacity: [0, 1, 1, 0.9], rotate: 200 }}
              transition={{ duration: p.dur, delay: p.delay, repeat: 2, ease: "linear" }}
            >
              {p.emoji}
            </motion.span>
          ))}
        </div>
      )}

      <article className="exp__inner secret proposal">
        <motion.p className="exp__date" {...rise(0.05)}>{d.dateLabel}</motion.p>

        {phase === "recap" && (
          <div className="secret__stage proposal__recap">
            {BASES.map((b, i) => (
              <motion.p className="proposal__line" key={b.verb} {...rise(0.4 + i * 0.9)}>
                há <strong>{formatSince(b.y, b.m, b.d)}</strong> {b.verb}
              </motion.p>
            ))}
            <motion.p className="proposal__turn" {...rise(0.4 + BASES.length * 0.9 + 0.4)}>
              {d.turn}
            </motion.p>
            <motion.button
              className="btn"
              {...rise(0.4 + BASES.length * 0.9 + 1.4)}
              onClick={() => setPhase("look")}
            >
              continuar
            </motion.button>
          </div>
        )}

        {phase === "look" && (
          <motion.div
            className="secret__stage"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="proposal__turn">{d.lookUp}</p>
            <motion.button
              className="btn btn--ghost proposal__eyes"
              aria-label="olhei"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 0.6 }}
              onClick={() => setPhase("ask")}
            >
              {d.lookUpButton}
            </motion.button>
          </motion.div>
        )}

        {phase === "ask" && (
          <motion.div
            className="secret__ask"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="proposal__ring"
              aria-hidden="true"
              animate={reduce ? {} : { scale: [1, 1.08, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              💍
            </motion.span>
            <h1 className="secret__question">{d.question}</h1>
            <div className="secret__buttons">
              <button className="btn secret__yes" onClick={sayYes}>
                Sim
              </button>
              {noTries < NO_TRIES && (
                <button
                  className="btn btn--ghost secret__no"
                  style={{
                    left: `${noPos.x}%`,
                    top: `${noPos.y}%`,
                    transform: `scale(${noScale})`,
                  }}
                  onMouseEnter={fleeNo}
                  onPointerDown={fleeNo}
                  onClick={fleeNo}
                >
                  Não
                </button>
              )}
            </div>
          </motion.div>
        )}

        {phase === "yes" && (
          <motion.div
            className="secret__yesbox"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="secret__couple"
              initial={{ scale: reduce ? 1 : 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              💍
            </motion.span>
            <p className="exp__kicker">Oficialmente noivos</p>
            <h1 className="exp__title">{d.title}</h1>
            <PolaroidShow photos={d.photos} albumUrl={d.albumUrl} rise={rise} delay={0.5} />
            <div className="secret__finale">
              {(d.finale || []).map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.6 + i * 0.5 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>
            <ExpFoot rise={rise} delay={0.6 + (d.finale || []).length * 0.5} onBack={onBack} />
          </motion.div>
        )}
      </article>
    </motion.main>
  );
}
