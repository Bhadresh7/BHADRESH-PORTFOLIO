"use client";

import { motion } from "framer-motion";
import { fadeUp, letterUp, stagger, VIEWPORT, EASE } from "@/lib/motion";

/** Generic scroll-triggered fade-up wrapper. */
export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } },
      }}
    >
      {children}
    </MotionTag>
  );
}

/** Staggers direct children with a fade-up each. */
export function RevealGroup({ children, className = "", stagger: s = 0.08, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(s, delay)}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className = "" }) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}

/**
 * Splits text into words and reveals each from behind a mask.
 * `per="letter"` animates individual characters (used by the hero).
 */
export function SplitText({
  text,
  className = "",
  per = "word",
  delay = 0,
  stagger: s,
  once = true,
}) {
  const step = s ?? (per === "letter" ? 0.028 : 0.06);
  const words = String(text).split(" ");

  return (
    <motion.span
      className={`inline-block ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10% 0px" }}
      variants={stagger(step, delay)}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap" aria-hidden>
          {per === "letter"
            ? word.split("").map((char, ci) => (
                <span key={ci} className="inline-block overflow-hidden align-bottom">
                  <motion.span className="inline-block" variants={letterUp}>
                    {char}
                  </motion.span>
                </span>
              ))
            : (
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span className="inline-block" variants={letterUp}>
                    {word}
                  </motion.span>
                </span>
              )}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
}
