"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { VIEWPORT, EASE } from "@/lib/motion";

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-line px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading eyebrow="Skills" title="The tools I reach for." index="02" />

        <div className="mt-20 space-y-14">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.7, ease: EASE, delay: (gi % 3) * 0.06 }}
              className="grid gap-6 border-b border-line pb-12 md:grid-cols-[220px_1fr] md:gap-12"
            >
              <div className="flex items-start gap-4">
                <span className="mt-1.5 font-display text-[10px] text-accent-ink">
                  {String(gi + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold uppercase tracking-[0.06em]">
                  {group.category}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.45, ease: EASE, delay: i * 0.035 }}
                  >
                    <span className="glow-pill group relative inline-flex cursor-default items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-text">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/40 transition-all duration-300 group-hover:bg-accent group-hover:shadow-[0_0_10px_2px_var(--accent)]" />
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
