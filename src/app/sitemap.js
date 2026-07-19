import { projects } from "@/data/portfolio";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bhadresh.dev";

export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.8,
    })),
  ];
}
