import { useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Motif from "../components/Motif.jsx";
import PolaroidShow from "../components/PolaroidShow.jsx";
import Moodboard from "../components/Moodboard.jsx";
import { useRise, ExpBack, ExpHeader, ExpFoot } from "../components/expParts.jsx";

// Um bloco da história: parágrafo, tópico em destaque ou citação.
function SagaBlock({ b, motionProps }) {
  if (typeof b === "string") return <motion.p {...motionProps}>{b}</motion.p>;
  if (b.quote) {
    return (
      <motion.blockquote className="saga__quote" {...motionProps}>
        <p>“{b.quote}”</p>
        {b.cite && <cite>{b.cite}</cite>}
      </motion.blockquote>
    );
  }
  return (
    <motion.div className="saga__topic" {...motionProps}>
      <span className="saga__topic-name">{b.topic}</span>
      <p>{b.text}</p>
    </motion.div>
  );
}

// Título com a palavra do link virando hiperlink.
function LinkedTitle({ title, link }) {
  if (!link || !title.includes(link.label)) return title;
  const [before, after] = title.split(link.label);
  return (
    <>
      {before}
      <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
      {after}
    </>
  );
}

// "Janela" com o perfil do Instagram (o Instagram não deixa embutir perfis,
// então é um cartão no formato de janela que abre o perfil).
function InstaWindow({ user }) {
  const url = `https://www.instagram.com/${user}/`;
  return (
    <a className="igwin" href={url} target="_blank" rel="noopener noreferrer">
      <div className="igwin__bar" aria-hidden="true">
        <span /><span /><span />
        <em>instagram.com/{user}</em>
      </div>
      <div className="igwin__body">
        <div className="igwin__avatar" aria-hidden="true"><span>💍</span></div>
        <div className="igwin__info">
          <strong>@{user}</strong>
          <small>Instagram</small>
        </div>
        <span className="igwin__btn">ver perfil</span>
      </div>
    </a>
  );
}

function Timeline({ items, rise, base }) {
  const [zoom, setZoom] = useState(null);
  return (
    <>
    {zoom && createPortal(
      <div className="mood__zoom" onClick={() => setZoom(null)}>
        <img src={`${import.meta.env.BASE_URL}${zoom}`} alt="" />
        <button type="button" className="mood__close" aria-label="fechar">×</button>
      </div>,
      document.body
    )}
    <ol className="saga__timeline">
      {items.map((it, i) => (
        <motion.li key={i} className="saga__step" {...rise(base + i * 0.12)}>
          <span className="saga__dot" aria-hidden="true" />
          {it.date && <span className="saga__date">{it.date}</span>}
          <p className="saga__step-title"><LinkedTitle title={it.title} link={it.link} /></p>
          {it.text && <p className="saga__step-text">{it.text}</p>}
          {it.photo && (
            <figure className="saga__photo">
              <img src={`${import.meta.env.BASE_URL}${it.photo}`} alt={it.title} loading="lazy" />
            </figure>
          )}
          {it.instagram && <InstaWindow user={it.instagram} />}
          {it.photos && it.photos.length > 0 && (
            <div className="saga__photos">
              {it.photos.map((f) => (
                <figure key={f} className="saga__photo saga__photo--zoom" onClick={() => setZoom(f)}>
                  <img src={`${import.meta.env.BASE_URL}${f}`} alt="" loading="lazy" />
                </figure>
              ))}
            </div>
          )}
          {it.moodboard && <Moodboard chapters={it.moodboard} ending={it.moodboardEnd} />}
        </motion.li>
      ))}
    </ol>
    </>
  );
}

// A saga do anel — cabeçalho, a história e (se houver) fotos em polaroide.
export default function SagaScene({ d, onBack }) {
  const rise = useRise();
  const hasPhotos = d.photos && d.photos.length > 0;
  const base = hasPhotos ? 0.45 : 0.3;
  return (
    <motion.main
      className="exp"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Motif variant={d.motif} seed={777} />
      <ExpBack onClick={onBack} />
      <article className="exp__inner">
        <motion.span className="saga__ring" aria-hidden="true" {...rise(0)}>💍</motion.span>
        <ExpHeader d={d} rise={rise} />
        {hasPhotos && <PolaroidShow photos={d.photos} rise={rise} delay={0.3} />}
        <div className="exp__story saga__story">
          {d.story.map((b, i) => (
            <SagaBlock key={i} b={b} motionProps={rise(base + i * 0.1)} />
          ))}
        </div>
        {d.timeline && d.timeline.length > 0 && (
          <Timeline items={d.timeline} rise={rise} base={base + d.story.length * 0.1 + 0.1} />
        )}
        <ExpFoot rise={rise} delay={base + d.story.length * 0.1 + 0.4} onBack={onBack} />
      </article>
    </motion.main>
  );
}
