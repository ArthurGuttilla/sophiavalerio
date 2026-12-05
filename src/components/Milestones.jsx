import { motion } from "framer-motion";
import { formatSince } from "../dateUtils.js";
import { saidYes, ENG_Y, ENG_M, ENG_D } from "../engagement.js";

// Marcos: tempo (anos, meses e dias) desde cada data-base até hoje.
export const BASES = [
  { verb: "conversando", y: 2026, m: 3, d: 6, label: "06 de abril de 2026" },   // 06/04
  { verb: "se encontrando", y: 2026, m: 4, d: 6, label: "06 de maio de 2026" }, // 06/05
  { verb: "namorando", y: 2026, m: 5, d: 20, label: "20 de junho de 2026" },    // 20/06
];

const ENGAGED = { verb: "noivos", y: ENG_Y, m: ENG_M, d: ENG_D, label: "06 de dezembro de 2026" };

export default function Milestones() {
  const list = saidYes() ? [...BASES, ENGAGED] : BASES;
  return (
    <motion.section
      className="miles"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {list.map((b) => {
        const raw = formatSince(b.y, b.m, b.d);
        const since = raw === "hoje" ? "0 dias" : raw;
        return (
          <p className="miles__line" key={b.verb}>
            há{" "}
            <span className="miles__num" title={`desde ${b.label}`}>{since}</span>{" "}
            {b.verb}
          </p>
        );
      })}
    </motion.section>
  );
}
