import { motion } from "framer-motion";
import Motif from "../components/Motif.jsx";
import PolaroidShow from "../components/PolaroidShow.jsx";
import { useRise, ExpBack, ExpHeader, ExpStory, ExpFoot } from "../components/expParts.jsx";

// A saga do anel — cabeçalho, a história e (se houver) fotos em polaroide.
export default function SagaScene({ d, onBack }) {
  const rise = useRise();
  const hasPhotos = d.photos && d.photos.length > 0;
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
        <ExpStory d={d} rise={rise} base={hasPhotos ? 0.45 : 0.3} />
        <ExpFoot rise={rise} delay={0.9} onBack={onBack} />
      </article>
    </motion.main>
  );
}
