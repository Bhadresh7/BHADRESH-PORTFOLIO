"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import ProjectVisual from "@/components/ProjectVisual";
import Magnetic from "@/components/Magnetic";
import { VIEWPORT, EASE } from "@/lib/motion";

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const reversed = index % 2 === 1;

  // Scroll parallax on the visual
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  // Pointer-driven tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springRX = useSpring(rx, { stiffness: 160, damping: 18 });
  const springRY = useSpring(ry, { stiffness: 160, damping: 18 });

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 9);
    rx.set(-py * 9);
  }
  function handleLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE }}
      className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
    >
      {/* visual */}
      <Link
        href={`/work/${project.slug}`}
        aria-label={`View ${project.title} case study`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`group relative block ${reversed ? "md:order-2" : ""}`}
        style={{ perspective: 1200 }}
      >
        <motion.div
          style={{ rotateX: springRX, rotateY: springRY, transformStyle: "preserve-3d" }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line transition-colors duration-500 group-hover:border-line-strong"
        >
          <motion.div style={{ y: imageY }} className="absolute -inset-y-[8%] inset-x-0">
            <ProjectVisual project={project} />
          </motion.div>

          {/* hover veil + cta */}
          <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
              View case study
              <ArrowUpRight size={13} />
            </span>
          </div>
        </motion.div>
      </Link>

      {/* copy */}
      <div className={reversed ? "md:order-1" : ""}>
        <div className="mb-5 flex items-center gap-4">
          <span className="font-display text-xs text-accent-ink">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px w-10 bg-line-strong" />
          <span className="text-eyebrow">{project.role}</span>
        </div>

        <h3 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-5xl lg:text-6xl">
          <Link href={`/work/${project.slug}`} className="transition-colors hover:text-accent-ink">
            {project.title}
          </Link>
        </h3>

        <p className="mt-4 font-display text-lg text-accent-ink">{project.tagline}</p>
        <p className="mt-5 max-w-lg leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-surface px-3 py-1.5 font-display text-[11px] uppercase tracking-[0.1em] text-muted"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Magnetic strength={0.25}>
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent-ink"
            >
              Case study
              <ArrowUpRight size={13} />
            </Link>
          </Magnetic>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.title} on GitHub`}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent-ink"
            >
              <Github size={16} />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent-ink"
            >
              Live demo
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative border-t border-line px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading eyebrow="Selected Work" title="Things I've shipped." index="04" />

        <div className="mt-24 space-y-32 md:space-y-44">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
