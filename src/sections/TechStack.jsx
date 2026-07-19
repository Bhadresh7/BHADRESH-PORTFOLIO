"use client";

import { motion } from "framer-motion";
import { techStack } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { VIEWPORT, EASE } from "@/lib/motion";

/** Infinite marquee row. Content is duplicated so the loop is seamless. */
function Marquee({ items, duration, reverse = false }) {
  const doubled = [...items, ...items];
  return (
    <div className="mask-fade-r overflow-hidden py-1.5">
      <div
        className="animate-marquee flex w-max gap-3"
        style={{
          "--marquee-duration": `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="glow-pill inline-flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-surface px-5 py-3 font-display text-sm tracking-tight text-muted transition-colors duration-300 hover:text-text"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent/50" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="relative border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHeading eyebrow="Tech Stack" title="Everything in the toolbox." index="06" />
      </div>

      <div className="mt-20 space-y-8">
        {techStack.map((group, i) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.07 }}
          >
            <div className="mx-auto mb-3 max-w-[1400px] px-6 md:px-12">
              <span className="text-eyebrow">{group.group}</span>
            </div>
            <Marquee items={group.items} duration={26 + i * 5} reverse={i % 2 === 1} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
