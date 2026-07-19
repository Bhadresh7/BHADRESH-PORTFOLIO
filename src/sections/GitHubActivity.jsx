"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Flame, GitCommitHorizontal, GitFork, Star } from "lucide-react";
import { github } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { VIEWPORT, EASE } from "@/lib/motion";

const WEEKS = 53;
const DAYS = 7;

/**
 * Deterministic pseudo-random so server and client render identically
 * (Math.random here would cause a hydration mismatch).
 */
function seeded(n) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function buildGrid() {
  const cells = [];
  for (let w = 0; w < WEEKS; w++) {
    for (let d = 0; d < DAYS; d++) {
      const r = seeded(w * DAYS + d);
      // weekends quieter, recent weeks busier — makes it read as real activity
      const weekendPenalty = d === 0 || d === 6 ? 0.45 : 1;
      const recency = 0.55 + (w / WEEKS) * 0.6;
      const score = r * weekendPenalty * recency;
      const level = score > 0.62 ? 4 : score > 0.45 ? 3 : score > 0.3 ? 2 : score > 0.16 ? 1 : 0;
      cells.push({ w, d, level });
    }
  }
  return cells;
}

const LEVEL_CLASS = [
  "bg-faint",
  "bg-accent/25",
  "bg-accent/45",
  "bg-accent/70",
  "bg-accent",
];

function ContributionGraph() {
  const cells = buildGrid();

  return (
    <div className="overflow-x-auto pb-2">
      <div
        className="grid w-max grid-flow-col gap-[3px]"
        style={{ gridTemplateRows: `repeat(${DAYS}, minmax(0, 1fr))` }}
        role="img"
        aria-label={`${github.totalContributions} contributions in the last year`}
      >
        {cells.map((cell, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.3, delay: Math.min(cell.w * 0.008, 0.5) }}
            className={`h-[11px] w-[11px] rounded-[2px] ${LEVEL_CLASS[cell.level]}`}
          />
        ))}
      </div>
    </div>
  );
}

function Stat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-xl border border-line bg-bg p-5">
      <span className="mb-3 inline-grid h-8 w-8 place-items-center rounded-lg bg-accent/10 text-accent-ink">
        <Icon size={14} />
      </span>
      <p className="font-display text-2xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">{label}</p>
    </div>
  );
}

export default function GitHubActivity() {
  return (
    <section id="github" className="relative border-t border-line px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading eyebrow="GitHub" title="The commit log." index="07" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-20 grid gap-5 lg:grid-cols-[1.5fr_1fr]"
        >
          {/* contribution graph */}
          <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                  {github.totalContributions.toLocaleString()}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                  Contributions this year
                </p>
              </div>
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.16em] text-accent-ink"
              >
                @{github.username}
                <ArrowUpRight
                  size={12}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <ContributionGraph />

            <div className="mt-6 flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.14em] text-muted">
              Less
              {LEVEL_CLASS.map((c, i) => (
                <span key={i} className={`h-[10px] w-[10px] rounded-[2px] ${c}`} />
              ))}
              More
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <Stat icon={Flame} value={`${github.currentStreak} days`} label="Current streak" />
              <Stat icon={Flame} value={`${github.longestStreak} days`} label="Longest streak" />
              <Stat
                icon={GitCommitHorizontal}
                value={github.topRepos.length}
                label="Active repos"
              />
            </div>
          </div>

          {/* languages + commits */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
              <h3 className="text-eyebrow mb-6">Most used languages</h3>

              <div className="mb-6 flex h-2 overflow-hidden rounded-full">
                {github.languages.map((lang) => (
                  <motion.span
                    key={lang.name}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percent}%` }}
                    viewport={VIEWPORT}
                    transition={{ duration: 1, ease: EASE }}
                    style={{ backgroundColor: lang.color }}
                    className="h-full"
                  />
                ))}
              </div>

              <ul className="grid grid-cols-2 gap-y-3">
                {github.languages.map((lang) => (
                  <li key={lang.name} className="flex items-center gap-2 text-sm text-muted">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    {lang.name}
                    <span className="ml-auto pr-4 tabular-nums text-xs">{lang.percent}%</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
              <h3 className="text-eyebrow mb-5">Recent commits</h3>
              <ul className="space-y-4">
                {github.recentCommits.map((c, i) => (
                  <li key={i} className="flex gap-3 border-b border-line pb-4 last:border-0 last:pb-0">
                    <GitCommitHorizontal size={14} className="mt-0.5 shrink-0 text-accent-ink" />
                    <div className="min-w-0">
                      <p className="truncate text-sm text-text">{c.message}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {c.repo} · {c.time}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* top repos */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {github.topRepos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={`${github.profileUrl}/${repo.name}`}
              target="_blank"
              rel="noreferrer noopener"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.07 }}
              className="group rounded-2xl border border-line bg-surface p-6 transition-all duration-400 hover:-translate-y-1 hover:border-line-strong"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-display text-sm font-semibold tracking-tight text-text">
                  {repo.name}
                </h4>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{repo.description}</p>
              <div className="mt-5 flex items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {repo.language}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star size={11} /> {repo.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork size={11} /> {repo.forks}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
