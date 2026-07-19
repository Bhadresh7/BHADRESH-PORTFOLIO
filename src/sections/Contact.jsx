"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Copy, Check, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { SplitText } from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import { VIEWPORT, EASE } from "@/lib/motion";

export default function Contact() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden border-t border-line px-6 py-32 md:px-12 md:py-48"
    >
      {/* ambient glow */}
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.7 }}
          className="mb-10 flex items-center gap-4"
        >
          <span className="text-eyebrow text-accent-ink">Call to action</span>
          <span className="h-px w-16 bg-line-strong" />
        </motion.div>

        <h2 className="text-hero max-w-[16ch]">
          <SplitText text="LET'S BUILD SOMETHING GREAT TOGETHER." per="word" />
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
          className="mt-16 grid gap-12 border-t border-line pt-12 md:grid-cols-2"
        >
          <div>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              I&apos;m open to freelance work, full-time roles and training engagements. If
              you&apos;ve got a problem worth solving, I&apos;d like to hear about it.
            </p>

            <div className="mt-9 space-y-4">
              <button
                onClick={copyEmail}
                className="group flex items-center gap-3 font-display text-lg tracking-tight text-text transition-colors hover:text-accent-ink md:text-2xl"
                aria-label={`Copy email address ${profile.email}`}
              >
                <Mail size={17} className="shrink-0 text-accent-ink" />
                {profile.email}
                <span className="text-muted transition-colors group-hover:text-accent-ink">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </span>
              </button>

              <p className="flex items-center gap-3 text-sm text-muted">
                <MapPin size={15} className="text-accent-ink" />
                {profile.location}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-8 md:items-end">
            <Magnetic strength={0.3}>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-5 font-display text-sm font-semibold uppercase tracking-[0.14em] text-black transition-transform hover:scale-[1.03]"
              >
                Start a conversation
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>

            <ul className="flex flex-wrap gap-x-7 gap-y-3 md:justify-end">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 font-display text-sm uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent-ink"
                  >
                    {s.label}
                    <ArrowUpRight
                      size={13}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
