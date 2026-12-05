import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// ─────────────────────────────────────────────────────────────
//  Polaroides que vão "caindo" uma a uma sobre a mesa, de tempos em
//  tempos, com o mês escrito à mão. Tocar adianta a próxima.
//  Ao chegar na última, a mesa é limpa e recomeça.
// ─────────────────────────────────────────────────────────────
const INTERVAL = 3200;
const KEEP = 4; // quantas ficam visíveis na pilha

function Photo({ file, caption }) {
  const [stage, setStage] = useState(0); // 0=jpg, 1=jpeg, 2=sem foto
  const base = `${import.meta.env.BASE_URL}${file}`;
  const url = stage === 0 ? `${base}.jpg` : stage === 1 ? `${base}.jpeg` : null;
  return url ? (
    <img
      className="polaroid__img"
      src={url}
      alt={caption || ""}
      draggable="false"
      onError={() => setStage((s) => s + 1)}
    />
  ) : (
    <div className="polaroid__img polaroid__img--ph">📷</div>
  );
}

export default function PolaroidShow({ photos, albumUrl, rise, delay = 0 }) {
  const reduce = useReducedMotion();
  const [pile, setPile] = useState([]);
  const next = useRef(0);
  const uid = useRef(0);
  const timer = useRef(null);

  function drop() {
    const i = next.current;
    // Recomeça: limpa a mesa antes da primeira foto de novo.
    if (i === 0 && uid.current > 0) {
      setPile([]);
      next.current = 0;
    }
    const side = Math.random() < 0.5 ? -1 : 1;
    const entry = {
      id: ++uid.current,
      i,
      rot: (Math.random() - 0.5) * 18,
      dx: (Math.random() - 0.5) * 36,
      dy: (Math.random() - 0.5) * 18,
      fromX: side * (160 + Math.random() * 120),
      fromRot: side * (25 + Math.random() * 25),
    };
    setPile((p) => [...p, entry].slice(-KEEP));
    next.current = (i + 1) % photos.length;
  }

  function schedule() {
    clearInterval(timer.current);
    timer.current = setInterval(drop, INTERVAL);
  }

  useEffect(() => {
    if (!photos || photos.length === 0) return undefined;
    const first = setTimeout(drop, 400);
    schedule();
    return () => {
      clearTimeout(first);
      clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function tap() {
    drop();
    schedule(); // reinicia o tempo depois do toque
  }

  if (!photos || photos.length === 0) return null;
  const current = pile[pile.length - 1];

  return (
    <motion.section className="polaroids" {...(rise ? rise(delay) : {})}>
      <button
        type="button"
        className="polaroids__table"
        onClick={tap}
        aria-label="ver a próxima foto"
      >
        <AnimatePresence>
          {pile.map((e, k) => {
            const ph = photos[e.i];
            const depth = pile.length - 1 - k; // 0 = a de cima
            return (
              <motion.figure
                key={e.id}
                className="polaroid"
                style={{ zIndex: k + 1 }}
                initial={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, x: e.fromX, y: -140, rotate: e.fromRot, scale: 1.25 }
                }
                animate={{
                  opacity: depth > 2 ? 0.55 : 1,
                  x: e.dx,
                  y: e.dy,
                  rotate: e.rot,
                  scale: 1 - depth * 0.03,
                }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
                transition={
                  reduce
                    ? { duration: 0.3 }
                    : { type: "spring", stiffness: 140, damping: 16, mass: 0.9 }
                }
              >
                <Photo file={ph.file} caption={ph.caption} />
                <figcaption className="polaroid__cap">{ph.caption}</figcaption>
              </motion.figure>
            );
          })}
        </AnimatePresence>
      </button>

      <p className="polaroids__count" aria-live="polite">
        {current ? `${current.i + 1} / ${photos.length}` : ""} · toque para a próxima
      </p>

      {albumUrl && (
        <a
          className="btn btn--ghost polaroids__album"
          href={albumUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          📸 ver o álbum completo
        </a>
      )}
    </motion.section>
  );
}
