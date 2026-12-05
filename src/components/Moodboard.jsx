import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

// ─────────────────────────────────────────────────────────────
//  Moodboard: um quadro de referências colado com fita, contando
//  em ordem o caminho até o anel. Cada capítulo é um lote de fotos.
//  Tocar numa foto amplia.
// ─────────────────────────────────────────────────────────────

// Rotação/deslocamento "à mão", fixos por posição (não mudam a cada render).
function jitter(i) {
  const r = Math.sin(i * 12.9898) * 43758.5453;
  const f = r - Math.floor(r);
  return { rot: (f - 0.5) * 7, tape: (f * 30) - 15, y: (f - 0.5) * 10 };
}

export default function Moodboard({ chapters, ending = [] }) {
  const [open, setOpen] = useState(null);
  const filled = (chapters || []).filter((c) => c.photos && c.photos.length);
  if (!filled.length && !ending.length) return null;
  const src = (f) => `${import.meta.env.BASE_URL}${f}`;
  let n = 0;

  return (
    <div className="mood">
      <span className="mood__label">moodboard · o caminho até o anel</span>
      {filled.map((c, ci) => (
        <section key={ci} className="mood__chapter">
          <header className="mood__head">
            <span className="mood__num">{ci + 1}</span>
            {c.title && <span className="mood__title">{c.title}</span>}
          </header>
          <div className="mood__grid">
            {c.photos.map((f) => {
              const j = jitter(n++);
              return (
                <motion.button
                  key={f}
                  type="button"
                  className="mood__pin"
                  style={{ rotate: j.rot, y: j.y }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.04, rotate: 0, zIndex: 2 }}
                  onClick={() => setOpen(f)}
                >
                  <span className="mood__tape" style={{ rotate: `${j.tape}deg` }} aria-hidden="true" />
                  <img src={src(f)} alt="" loading="lazy" draggable="false" />
                </motion.button>
              );
            })}
          </div>
          {c.note && (
            <motion.p
              className="mood__note"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6 }}
            >
              {c.note}
            </motion.p>
          )}
        </section>
      ))}

      {ending.map((e, ei) => (
        <section key={ei} className="mood__chapter">
          <header className="mood__head">
            <span className="mood__num">{filled.length + ei + 1}</span>
          </header>
          <motion.div
            className={`mood__video${e.image ? " mood__video--img" : ""}`}
            style={{ rotate: ei % 2 ? 1 : -1 }}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mood__tape" aria-hidden="true" />
            {e.video ? (
              <video src={src(e.video)} controls playsInline preload="metadata" />
            ) : (
              <img src={src(e.image)} alt="" loading="lazy" draggable="false" />
            )}
          </motion.div>
        </section>
      ))}

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="mood__zoom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
            >
              <motion.img
                src={src(open)}
                alt=""
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
              />
              <button type="button" className="mood__close" aria-label="fechar">×</button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
