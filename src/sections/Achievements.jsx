"use client";

import { motion } from "framer-motion";
import {
  Crown,
  GitPullRequest,
  HeartHandshake,
  Presentation,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { achievements } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { VIEWPORT, EASE } from "@/lib/motion";

const ICONS = {
  crown: Crown,
  presentation: Presentation,
  trophy: Trophy,
  "git-pull-request": GitPullRequest,
  users: Users,
  "heart-handshake": HeartHandshake,
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-line px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading eyebrow="Achievements" title="Beyond the codebase." index="05" />

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = ICONS[item.icon] || Sparkles;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-line-strong md:p-8"
              >
                {/* corner glow on hover */}
                <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg text-accent-ink transition-colors duration-400 group-hover:border-accent/40">
                    <Icon size={17} />
                  </span>
                  <span className="font-display text-[10px] uppercase tracking-[0.2em] text-muted">
                    {item.year}
                  </span>
                </div>

                <p className="relative mt-7 font-display text-[10px] uppercase tracking-[0.24em] text-accent-ink">
                  {item.category}
                </p>
                <h3 className="relative mt-2.5 font-display text-xl font-bold leading-snug tracking-tight">
                  {item.title}
                </h3>
                <p className="relative mt-1 text-sm text-muted">{item.org}</p>
                <p className="relative mt-4 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
