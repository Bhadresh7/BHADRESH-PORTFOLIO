"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import ProjectVisual from "@/components/ProjectVisual";
import Footer from "@/components/Footer";
import Magnetic from "@/components/Magnetic";
import { Reveal } from "@/components/Reveal";
import { EASE, VIEWPORT } from "@/lib/motion";

function Meta({ label, value }) {
  return (
    <div className="border-t border-line pt-5">
      <p className="text-eyebrow mb-2">{label}</p>
      <p className="font-display text-sm tracking-tight text-text">{value}</p>
    </div>
  );
}

export default function ProjectDetail({ project, next }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <>
      <article className="px-6 pt-32 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1400px]">
          {/* back */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2.5 font-display text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-ink"
            >
              <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" />
              All work
            </Link>
          </motion.div>

          {/* title */}
          <header className="mt-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="mb-6 flex flex-wrap items-center gap-4"
            >
              <span className="text-eyebrow text-accent-ink">{project.year}</span>
              <span className="h-px w-10 bg-line-strong" />
              <span className="text-eyebrow">{project.role}</span>
            </motion.div>

            <h1 className="text-hero">
              {project.title.split(" ").map((word, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.07 }}
                  >
                    {word}
                  </motion.span>
                  {i < project.title.split(" ").length - 1 && <span>&nbsp;</span>}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
              className="mt-7 max-w-2xl font-display text-xl text-accent-ink md:text-2xl"
            >
              {project.tagline}
            </motion.p>
          </header>
        </div>
      </article>

      {/* oversized visual */}
      <div ref={heroRef} className="mt-16 overflow-hidden px-6 md:mt-24 md:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
          className="mx-auto max-w-[1400px]"
        >
          <motion.div
            style={{ y: visualY, scale: visualScale }}
            className="aspect-[16/9] overflow-hidden rounded-2xl border border-line"
          >
            <ProjectVisual project={project} />
          </motion.div>
        </motion.div>
      </div>

      {/* body */}
      <div className="px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-16 md:grid-cols-[1fr_320px] md:gap-24">
            {/* narrative */}
            <div className="max-w-2xl space-y-16">
              {[
                { label: "The problem", body: project.problem },
                { label: "The approach", body: project.solution },
                { label: "The outcome", body: project.outcome },
              ].map((block) => (
                <Reveal key={block.label}>
                  <section>
                    <h2 className="text-eyebrow mb-5">{block.label}</h2>
                    <p className="text-lg leading-[1.8] text-muted">{block.body}</p>
                  </section>
                </Reveal>
              ))}

              <Reveal>
                <section>
                  <h2 className="text-eyebrow mb-6">What it does</h2>
                  <ul className="space-y-4">
                    {project.features.map((f, i) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={VIEWPORT}
                        transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
                        className="flex gap-4 border-b border-line pb-4 text-base leading-relaxed text-muted last:border-0"
                      >
                        <Check size={16} className="mt-1 shrink-0 text-accent-ink" />
                        {f}
                      </motion.li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            </div>

            {/* sidebar */}
            <aside className="md:sticky md:top-32 md:self-start">
              <div className="space-y-5">
                <Meta label="Year" value={project.year} />
                <Meta label="Role" value={project.role} />

                <div className="border-t border-line pt-5">
                  <p className="text-eyebrow mb-3">Stack</p>
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line bg-surface px-3 py-1.5 font-display text-[11px] uppercase tracking-[0.1em] text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-line pt-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between rounded-xl border border-line bg-surface px-5 py-4 font-display text-xs uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent-ink"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Github size={15} /> Source code
                      </span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between rounded-xl bg-accent px-5 py-4 font-display text-xs font-semibold uppercase tracking-[0.14em] text-black"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <ExternalLink size={15} /> Live demo
                      </span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <p className="rounded-xl border border-dashed border-line px-5 py-4 text-center font-display text-[11px] uppercase tracking-[0.14em] text-muted">
                      Demo available on request
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* next project */}
      <section className="border-t border-line px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="text-eyebrow mb-8">Next project</p>
            <Magnetic strength={0.12}>
              <Link href={`/work/${next.slug}`} className="group block">
                <h2 className="text-display transition-colors group-hover:text-accent-ink">
                  {next.title}
                </h2>
                <span className="mt-6 inline-flex items-center gap-3 font-display text-xs uppercase tracking-[0.16em] text-muted">
                  View case study
                  <span className="h-px w-12 bg-accent transition-all duration-400 group-hover:w-20" />
                </span>
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
