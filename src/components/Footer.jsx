"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em]">
            {profile.fullName}
            <span className="text-accent-ink">.</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            © {year} — Designed &amp; built in {profile.location}.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Footer">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={`/${l.href}`}
              className="font-display text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1 font-display text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-ink"
            >
              {s.label}
              <ArrowUpRight
                size={12}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
