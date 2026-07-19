"use client";

import { Leaf, MessageSquare, ScanLine, Sparkles } from "lucide-react";

const ICONS = {
  "scan-line": ScanLine,
  leaf: Leaf,
  "message-square": MessageSquare,
};

/**
 * Placeholder project visual — an abstract app-window mock.
 *
 * To use a real screenshot instead, drop the file in /public and swap the
 * inner content for:
 *   <Image src={`/projects/${slug}.png`} alt="" fill className="object-cover" />
 */
export default function ProjectVisual({ project, className = "" }) {
  const Icon = ICONS[project.accentIcon] || Sparkles;

  return (
    <div className={`relative h-full w-full overflow-hidden bg-surface ${className}`}>
      {/* tinted wash unique to the project */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />

      {/* grid */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* app window mock */}
      <div className="absolute inset-x-[8%] bottom-0 top-[14%] overflow-hidden rounded-t-xl border border-line-strong bg-bg/85 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="ml-3 font-display text-[10px] uppercase tracking-[0.18em] text-muted">
            {project.slug}
          </span>
        </div>

        <div className="space-y-3 p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 text-accent-ink">
              <Icon size={16} />
            </span>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-1/3 rounded-full bg-line-strong" />
              <div className="h-2 w-1/5 rounded-full bg-line" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-2 rounded-lg border border-line p-3">
                <div className="h-1.5 w-2/3 rounded-full bg-line-strong" />
                <div className="h-1.5 w-full rounded-full bg-line" />
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-1">
            <div className="h-1.5 w-full rounded-full bg-line" />
            <div className="h-1.5 w-4/5 rounded-full bg-line" />
            <div className="h-1.5 w-2/3 rounded-full bg-line" />
          </div>
        </div>
      </div>

      {/* oversized year, watermark style */}
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute right-5 top-4 font-display text-6xl font-bold tracking-tighter md:text-8xl"
      >
        {project.year}
      </span>
    </div>
  );
}
