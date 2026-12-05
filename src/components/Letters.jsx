import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { letters } from "../data/letters.js";
import { hasOpened } from "../engagement.js";

// Cartas do dia 20: um envelope por mês de namoro. Tocar abre a carta.
function Block({ b }) {
  if (typeof b === "string") {
    return (
      <p>
        {b.split("\n").map((line, i, arr) => (
          <span key={i}>
            {line}
            {i < arr.length - 1 && <br />}
          </span>
        ))}
      </p>
    );
  }
  if (b.list) {
    return (
      <ul>
        {b.list.map((li, i) => (
          <li key={i}>{li}</li>
        ))}
      </ul>
    );
  }
  if (b.quote) {
    return (
      <blockquote>
        “{b.quote}”{b.cite && <cite>{b.cite}</cite>}
      </blockquote>
    );
  }
  return null;
}

function Letter({ l, onClose }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="letter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Carta de ${l.label}`}
    >
      <div className="letter__backdrop" onClick={onClose} />
      <motion.article
        className="letter__paper"
        initial={reduce ? { opacity: 0 } : { y: 80, rotate: -2, opacity: 0, scale: 0.92 }}
        animate={{ y: 0, rotate: 0, opacity: 1, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { y: 60, opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="letter__close" onClick={onClose} aria-label="fechar">
          ×
        </button>
        <p className="letter__date">{l.date}</p>
        <h3 className="letter__title">{l.label}</h3>
        {l.photo && (
          <img
            className="letter__photo"
            src={`${import.meta.env.BASE_URL}${l.photo}`}
            alt={`foto de ${l.label}`}
          />
        )}
        <div className="letter__body">
          {l.body.map((b, i) => (
            <Block key={i} b={b} />
          ))}
        </div>
        <p className="letter__sign">{hasOpened() ? "Arthur, seu noivo 🤍" : "Arthur 🤍"}</p>
      </motion.article>
    </motion.div>
  );
}

export default function Letters() {
  const [open, setOpen] = useState(null);
  const current = letters.find((l) => l.id === open);

  return (
    <motion.section
      className="letters"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="letters__kicker">todo dia 20</p>
      <h2 className="letters__title">Cartas de namoro</h2>
      <ul className="letters__list">
        {letters.map((l, i) => (
          <li key={l.id}>
            <motion.button
              className="envelope"
              onClick={() => setOpen(l.id)}
              aria-label={`Abrir a carta de ${l.label}`}
              style={{ rotate: `${(i % 2 ? 1 : -1) * (1.5 + (i % 3))}deg` }}
              whileHover={{ y: -6, rotate: 0 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="envelope__flap" aria-hidden="true" />
              <span className="envelope__seal" aria-hidden="true">{l.months}</span>
              <span className="envelope__label">{l.label}</span>
              <span className="envelope__date">{l.short}</span>
            </motion.button>
          </li>
        ))}
      </ul>

      {createPortal(
        <AnimatePresence>
          {current && <Letter l={current} onClose={() => setOpen(null)} />}
        </AnimatePresence>,
        document.body
      )}
    </motion.section>
  );
}
