"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/BrandIcons";
import { profile } from "@/data/portfolio";
import Magnetic from "@/components/Magnetic";
import { EASE } from "@/lib/motion";

const ICONS = { github: Github, linkedin: Linkedin, twitter: Twitter, mail: Mail };

/* ── Typing animation ─────────────────────────────────────── */
function Typewriter({ words }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const current = words[index % words.length];
    const complete = text === current;
    const empty = text === "";

    let delay = deleting ? 45 : 85;
    if (complete && !deleting) delay = 1900; // hold on the full word
    if (empty && deleting) delay = 350;

    const timer = setTimeout(() => {
      if (!deleting && complete) {
        setDeleting(true);
      } else if (deleting && empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduce]);

  if (reduce) return <span className="text-accent-ink">{words[0]}</span>;

  return (
    <span className="text-accent-ink">
      {text}
      <span className="animate-caret ml-0.5 font-light text-accent">|</span>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}

/* ── Animated background ──────────────────────────────────── */
function Backdrop() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 260]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 75%)",
        }}
      />
      {/* drifting orbs */}
      <motion.div
        style={{ y }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-32 top-10 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[130px]"
      />
      <motion.div
        animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full bg-accent/[0.07] blur-[130px]"
      />
      {/* bottom fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}

/* ── Hero ─────────────────────────────────────────────────── */
export default function Hero() {
  const { scrollYProgress } = useScroll();
  const titleY = useTransform(scrollYProgress, [0, 0.25], [0, -90]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  const lines = [profile.hero.line1, profile.hero.line2, profile.hero.line3];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center px-6 pb-20 pt-32 md:px-12"
    >
      <Backdrop />

      <div className="relative mx-auto w-full max-w-[1400px]">
        {/* name + role */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <span className="flex items-center gap-2.5 text-eyebrow">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available for work
          </span>
          <span className="h-px w-10 bg-line-strong" aria-hidden />
          <span className="text-eyebrow">{profile.location}</span>
        </motion.div>

        {/* headline — letter by letter */}
        <motion.h1 style={{ y: titleY, opacity: titleOpacity }} className="text-hero">
          <span className="sr-only">
            {lines.join(" ")} — {profile.fullName}, {profile.title}
          </span>
          {lines.map((line, li) => (
            <span key={li} className="block overflow-hidden">
              {line.split("").map((char, ci) => (
                <motion.span
                  key={ci}
                  aria-hidden
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 1,
                    ease: EASE,
                    delay: 0.5 + li * 0.1 + ci * 0.022,
                  }}
                >
                  {char === " " ? " " : char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>

        {/* intro + typing */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.15 }}
          className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-[1.1fr_1fr] md:gap-20"
        >
          <div>
            <p className="font-display text-xl font-medium tracking-tight md:text-2xl">
              {profile.fullName} — <Typewriter words={profile.typingRoles} />
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{profile.intro}</p>
          </div>

          <div className="flex flex-col items-start gap-7 md:items-end">
            <div className="flex flex-wrap gap-3">
              <Magnetic strength={0.3}>
                <a
                  href={profile.resumeUrl}
                  download
                  className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-black transition-transform hover:scale-[1.03]"
                >
                  <Download size={14} />
                  Résumé
                </a>
              </Magnetic>

              <Magnetic strength={0.3}>
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-text transition-colors hover:border-accent hover:text-accent-ink"
                >
                  <Mail size={14} />
                  Get in touch
                </Link>
              </Magnetic>
            </div>

            <div className="flex gap-2.5">
              {profile.socials.map((s) => {
                const Icon = ICONS[s.icon] || Mail;
                return (
                  <Magnetic key={s.label} strength={0.4}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:bg-accent hover:text-black"
                    >
                      <Icon size={16} />
                    </a>
                  </Magnetic>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-16 flex items-center gap-3"
        >
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            className="text-accent-ink"
          >
            <ArrowDown size={15} />
          </motion.span>
          <span className="text-eyebrow">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}
