"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import ThemeToggle from "@/components/ThemeToggle";
import Magnetic from "@/components/Magnetic";
import { EASE } from "@/lib/motion";

export default function Nav({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-[75] transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-bg/70 py-3 backdrop-blur-xl"
            : "border-b border-transparent py-6"
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-12">
          <Link
            href="/"
            className="font-display text-sm font-bold tracking-[0.2em] uppercase"
            aria-label="Home"
          >
            {profile.name}
            <span className="text-accent-ink">.</span>
          </Link>

          <ul className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${link.href}`}
                  className="group relative font-display text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-text"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-400 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-full border border-line px-3.5 py-2 font-display text-[11px] tracking-wider text-muted transition-colors hover:border-accent hover:text-accent-ink sm:flex"
              aria-label="Open command palette"
            >
              <Command size={13} />
              <span>K</span>
            </button>

            <ThemeToggle />

            <Magnetic strength={0.25} className="hidden md:inline-block">
              <Link
                href="/#contact"
                className="rounded-full bg-accent px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-black transition-transform hover:scale-[1.03]"
              >
                Let&apos;s talk
              </Link>
            </Magnetic>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-text md:hidden"
            >
              <Menu size={17} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-bg md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-display text-sm font-bold uppercase tracking-[0.2em]">
                {profile.name}
                <span className="text-accent-ink">.</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-line"
              >
                <X size={17} />
              </button>
            </div>

            <ul className="mt-10 px-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.6, ease: EASE }}
                  className="border-b border-line"
                >
                  <Link
                    href={`/${link.href}`}
                    onClick={() => setOpen(false)}
                    className="block py-5 font-display text-4xl font-bold uppercase tracking-tight"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3 px-6">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-line px-4 py-2 font-display text-xs uppercase tracking-widest text-muted"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
