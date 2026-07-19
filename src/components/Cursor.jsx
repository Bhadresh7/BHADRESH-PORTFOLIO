"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Two-part custom cursor: a small solid dot that tracks precisely,
 * and a lagging glow ring that expands over interactive elements.
 * Disabled on touch/coarse pointers and under reduced-motion.
 */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 160, damping: 20, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 160, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const INTERACTIVE = "a, button, [role='button'], input, textarea, select, [data-cursor='hover']";

    function onMove(e) {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setHovering(Boolean(e.target?.closest?.(INTERACTIVE)));
    }
    function onLeave() {
      setVisible(false);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      {/* precise dot */}
      <motion.div
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-accent"
      />
      {/* lagging ring — outer div tracks, inner stays centred while it resizes */}
      <motion.div style={{ x: ringX, y: ringY }} className="absolute">
        <motion.div
          initial={false}
          animate={{
            opacity: visible ? 1 : 0,
            width: hovering ? 64 : 32,
            height: hovering ? 64 : 32,
          }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60"
        />
      </motion.div>
      {/* ambient glow */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 0.5 : 0 }}
        className="absolute -ml-[140px] -mt-[140px] h-[280px] w-[280px] rounded-full bg-accent/10 blur-[70px]"
      />
    </div>
  );
}
