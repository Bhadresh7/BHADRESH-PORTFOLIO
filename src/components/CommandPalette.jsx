"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, FolderGit2, Mail, Search, SunMoon } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import { navLinks, profile, projects } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeToggle";

export default function CommandPalette({ open, setOpen }) {
  const router = useRouter();
  const { toggle } = useTheme();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef(null);

  const go = useCallback(
    (href) => {
      setOpen(false);
      if (href.startsWith("http") || href.startsWith("mailto:")) {
        window.open(href, href.startsWith("mailto:") ? "_self" : "_blank", "noopener");
      } else {
        router.push(href);
      }
    },
    [router, setOpen]
  );

  const commands = useMemo(() => {
    const nav = navLinks.map((l) => ({
      group: "Navigate",
      label: l.label,
      icon: ArrowRight,
      run: () => go(`/${l.href}`),
    }));

    const work = projects.map((p) => ({
      group: "Projects",
      label: p.title,
      hint: p.tagline,
      icon: FolderGit2,
      run: () => go(`/work/${p.slug}`),
    }));

    const actions = [
      { group: "Actions", label: "Download résumé", icon: Download, run: () => go(profile.resumeUrl) },
      { group: "Actions", label: "Toggle theme", icon: SunMoon, run: () => { toggle(); setOpen(false); } },
      { group: "Actions", label: "Email me", icon: Mail, run: () => go(`mailto:${profile.email}`) },
      { group: "Actions", label: "GitHub profile", icon: Github, run: () => go(profile.socials.find((s) => s.label === "GitHub")?.href || "#") },
      { group: "Actions", label: "LinkedIn profile", icon: Linkedin, run: () => go(profile.socials.find((s) => s.label === "LinkedIn")?.href || "#") },
    ];

    return [...nav, ...work, ...actions];
  }, [go, toggle, setOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint?.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Global Ctrl/Cmd+K
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function onInputKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[active]?.run();
    }
  }

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[96] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search size={16} className="shrink-0 text-muted" />
              {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Search sections, projects, actions…"
                aria-label="Search commands"
                className="w-full bg-transparent py-4 text-sm text-text outline-none placeholder:text-muted"
              />
              <kbd className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 font-display text-[10px] text-muted sm:block">
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-4 py-8 text-center text-sm text-muted">No matches for “{query}”.</p>
              )}

              {results.map((cmd, i) => {
                const showGroup = cmd.group !== lastGroup;
                lastGroup = cmd.group;
                const Icon = cmd.icon;
                return (
                  <div key={`${cmd.group}-${cmd.label}`}>
                    {showGroup && (
                      <p className="px-3 pb-1.5 pt-3 font-display text-[10px] uppercase tracking-[0.2em] text-muted">
                        {cmd.group}
                      </p>
                    )}
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => cmd.run()}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        active === i ? "bg-surface-2 text-text" : "text-muted"
                      }`}
                    >
                      <Icon size={15} className={active === i ? "text-accent-ink" : ""} />
                      <span className="text-sm text-text">{cmd.label}</span>
                      {cmd.hint && (
                        <span className="ml-auto hidden truncate text-xs text-muted sm:block">
                          {cmd.hint}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
