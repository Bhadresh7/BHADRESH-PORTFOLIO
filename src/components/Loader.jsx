"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { EASE } from "@/lib/motion";

/**
 * Cinematic first-paint curtain. Counts to 100, then lifts.
 * Only shows once per browser session.
 */
export default function Loader() {
  const [done, setDone] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem("intro-seen");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return;

    setDone(false);
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const DURATION = 1600;
    let frame;

    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1);
      // ease-out so the last numbers slow down
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("intro-seen", "1");
        setTimeout(() => setDone(true), 350);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: EASE }}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-bg p-6 md:p-12"
        >
          <div className="flex items-baseline justify-between">
            <span className="text-eyebrow">{profile.fullName}</span>
            <span className="text-eyebrow">Portfolio · 2026</span>
          </div>

          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="text-hero text-text"
            >
              {String(count).padStart(3, "0")}
            </motion.div>
          </div>

          <div>
            <div className="mb-4 h-px w-full bg-line" />
            <motion.div
              className="h-px origin-left bg-accent"
              style={{ transform: `scaleX(${count / 100})` }}
              aria-hidden
            />
            <div className="mt-4 flex justify-between">
              <span className="text-eyebrow">Loading experience</span>
              <span className="text-eyebrow">{count}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
