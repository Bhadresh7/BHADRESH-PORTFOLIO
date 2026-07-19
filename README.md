# Portfolio

A typography-driven personal portfolio for a software engineer — dark by default, heavy on whitespace, motion, and storytelling.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · lucide-react

```bash
npm run dev     # http://localhost:3000
npm run build
npm start
```

## Before you ship — 3 things

1. **Your name.** Everything renders from [`src/data/portfolio.js`](src/data/portfolio.js). I used `Bhadresh` / `Bhadresh Kumar` as a placeholder because the name wasn't specified — change `profile.name` and `profile.fullName`.
2. **Résumé.** The download buttons point at `/resume.pdf`, which doesn't exist yet. Drop your PDF at `public/resume.pdf` or the link will 404.
3. **Real links.** Social URLs, email, phone, GitHub repo URLs and demo URLs in `portfolio.js` are all placeholders.

## Editing content

`src/data/portfolio.js` is the single source of truth — profile, about copy, stats, skills, experience, projects, achievements, tech stack, GitHub numbers, nav. No component needs touching to change copy.

Adding a project to the `projects` array automatically creates its detail page at `/work/<slug>`, adds it to the command palette, and adds it to the sitemap.

### Placeholders worth knowing about

- **Project screenshots.** There are none, so [`ProjectVisual.jsx`](src/components/ProjectVisual.jsx) renders an abstract app-window mock per project. To use real images, drop them in `public/projects/` and swap the inner content for `next/image` — there's a comment at the top of the file showing exactly what to replace.
- **GitHub activity.** The `github` object in `portfolio.js` is sample data, and the contribution grid is generated from a seeded PRNG (deterministic, so it doesn't break hydration). For live numbers, fetch the GitHub GraphQL API in a server component and replace the object.

## Design system

Tokens live in `src/app/globals.css` under `:root` / `[data-theme="light"]`, exposed to Tailwind via `@theme inline` — so `bg-accent`, `text-muted`, `border-line` etc. work in both themes and opacity modifiers (`bg-accent/25`) compile correctly.

| Token | Dark | Light |
| --- | --- | --- |
| `bg` | `#050505` | `#f7f6f3` |
| `surface` | `#111111` | `#ffffff` |
| `accent` | `#F5CA56` | `#F5CA56` |
| `accent-ink` | `#F5CA56` | `#8a6510` |
| `text` | `#FFFFFF` | `#0a0a0a` |
| `muted` | `#B3B3B3` | `#5c5c5c` |

`accent-ink` is a separate token deliberately: `#F5CA56` on a light background fails contrast, so accent *text* uses a darker gold while accent *fills* stay the brand colour.

Type scales — `.text-hero` (clamp 44→120px), `.text-display`, `.text-eyebrow` — are defined alongside the tokens.

## What's included

Hero with letter-by-letter reveal + typing cycle · split-screen About with count-up stats · glowing skill pills · expandable experience timeline · project cards with scroll parallax and pointer tilt · achievement cards · marquee tech wall · GitHub activity · large-type contact.

Plus: custom cursor, scroll progress bar, session-scoped loading screen, ⌘/Ctrl-K command palette, dark/light toggle (no flash — theme is applied pre-paint by an inline script), 404 page, sitemap, robots, JSON-LD, and a generated OG image at `/opengraph-image`.

## Accessibility & performance

- `prefers-reduced-motion` is respected globally, and individually by the cursor, magnetic buttons and typewriter (which renders static text instead of animating).
- Custom cursor only activates on fine pointers, so touch is unaffected.
- Skip-to-content link, visible focus rings, `aria-expanded` on the timeline accordion, keyboard nav in the palette, and `sr-only` text behind the split-letter headings so screen readers get whole sentences.
- All routes prerender as static HTML; below-the-fold sections are code-split via `next/dynamic`.

## Deploy

Push to a Git repo and import into Vercel — zero config. Set `NEXT_PUBLIC_SITE_URL` to your real domain so canonical URLs, OG tags and the sitemap point at the right place.
