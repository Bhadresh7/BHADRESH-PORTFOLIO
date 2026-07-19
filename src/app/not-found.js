import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "404 — Page not found",
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-center px-6 py-32 md:px-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 25%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <p className="text-eyebrow mb-8">Error 404</p>

        <h1 className="text-hero">
          <span className="block">This page</span>
          <span className="block text-outline">doesn&apos;t</span>
          <span className="block">exist.</span>
        </h1>

        <p className="mt-10 max-w-md leading-relaxed text-muted">
          The link is broken, or the page moved. Either way, there&apos;s nothing here — let&apos;s
          get you back to something that works.
        </p>

        <Link
          href="/"
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.14em] text-black transition-transform hover:scale-[1.03]"
        >
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
