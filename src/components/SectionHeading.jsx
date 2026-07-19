"use client";

import { motion } from "framer-motion";
import { SplitText } from "@/components/Reveal";
import { VIEWPORT, EASE } from "@/lib/motion";

export default function SectionHeading({ eyebrow, title, index, align = "left" }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className={`mb-6 flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}
      >
        {index && <span className="font-display text-xs text-accent-ink">{index}</span>}
        <span className="text-eyebrow">{eyebrow}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="h-px w-16 origin-left bg-line-strong"
        />
      </motion.div>

      <h2 className="text-display max-w-5xl">
        <SplitText text={title} per="word" />
      </h2>
    </div>
  );
}
