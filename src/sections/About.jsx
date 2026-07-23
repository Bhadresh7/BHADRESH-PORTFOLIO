"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { about, profile } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { VIEWPORT, EASE } from "@/lib/motion";

/** Counts up to `value` the first time it scrolls into view. */
function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const rounded = useTransform(spring, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      <span className="text-accent-ink">{suffix}</span>
    </span>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-line px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading eyebrow="About" title="I care about the last ten percent." index="01" />

        {/* split screen */}
        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-24">
          {/* left — sticky visual */}
          <motion.div style={{ y: parallaxY }} className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src="/profile.jpg"
                  alt={profile.fullName}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 flex flex-col justify-end p-8">
                  <div className="translate-y-4 opacity-0 transition-all duration-700 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    <h3 className="font-display text-3xl font-bold text-white mb-2">{profile.fullName}</h3>
                    <p className="text-white/90 text-base font-medium leading-relaxed">
                      Software Developer and Technical Trainer
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 border border-line-strong rounded-2xl pointer-events-none transition-colors duration-700 group-hover:border-white/20" />
              </div>
            </Reveal>
          </motion.div>

          {/* right — story */}
          <div>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={`mb-7 leading-[1.85] ${i === 0 ? "text-lg text-text md:text-xl" : "text-base text-muted"
                    }`}
                >
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <a
                href={profile.resumeUrl}
                download
                className="group mt-4 inline-flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.14em] text-accent-ink"
              >
                Download full résumé
                <span className="h-px w-10 bg-accent transition-all duration-400 group-hover:w-16" />
              </a>
            </Reveal>
          </div>
        </div>

        {/* stats */}
        {about.stats && about.stats.length > 0 && (
          <div className="mt-28 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {about.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                className="group bg-bg p-7 transition-colors duration-500 hover:bg-surface md:p-10"
              >
                <p className="font-display text-4xl font-bold tracking-tight md:text-6xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
