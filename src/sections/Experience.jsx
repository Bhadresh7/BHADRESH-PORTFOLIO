"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronDown, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { VIEWPORT, EASE } from "@/lib/motion";

function TimelineCard({ job, index }) {
  const [open, setOpen] = useState(index === 0);
  const panelId = `exp-panel-${index}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.75, ease: EASE, delay: index * 0.1 }}
      className="relative pl-10 md:pl-16"
    >
      {/* node on the timeline */}
      <span className="absolute left-0 top-7 grid h-3 w-3 -translate-x-1/2 place-items-center md:left-0">
        <span className="absolute h-3 w-3 rounded-full bg-accent/25" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
      </span>

      <div
        className={`rounded-2xl border bg-surface transition-colors duration-400 ${
          open ? "border-line-strong" : "border-line hover:border-line-strong"
        }`}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-start justify-between gap-6 p-6 text-left md:p-8"
        >
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-display text-[11px] uppercase tracking-[0.2em] text-accent-ink">
                {job.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-muted">
                <MapPin size={11} />
                {job.location}
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              {job.role}
            </h3>
            <p className="mt-1 text-sm text-muted">{job.company}</p>
          </div>

          <span
            className={`mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-400 ${
              open ? "rotate-180 border-accent text-accent-ink" : ""
            }`}
          >
            <ChevronDown size={16} />
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="space-y-8 border-t border-line px-6 py-7 md:px-8 md:py-9">
                <p className="max-w-2xl leading-relaxed text-muted">{job.summary}</p>

                <div>
                  <h4 className="text-eyebrow mb-4">Responsibilities</h4>
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-eyebrow mb-4">Key achievements</h4>
                  <ul className="space-y-2.5">
                    {job.achievements.map((a) => (
                      <li key={a} className="flex gap-3 text-sm leading-relaxed text-text">
                        <Award size={14} className="mt-0.5 shrink-0 text-accent-ink" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-eyebrow mb-4">Technologies</h4>
                  <ul className="flex flex-wrap gap-2">
                    {job.technologies.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line bg-bg px-3 py-1.5 font-display text-[11px] uppercase tracking-[0.1em] text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative border-t border-line px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading eyebrow="Experience" title="Where I've been building." index="03" />

        <div className="relative mt-20">
          {/* the line itself, drawn on scroll */}
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.2, ease: EASE }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-accent/50 via-line to-transparent"
            aria-hidden
          />
          <div className="space-y-8">
            {experience.map((job, i) => (
              <TimelineCard key={`${job.company}-${job.role}`} job={job} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
