import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";
import SiteChrome from "@/components/SiteChrome";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bhadresh.dev";
const DESCRIPTION =
  "Portfolio of " +
  profile.fullName +
  " — Full Stack Developer, Flutter Developer and Technical Trainer building mobile, web and AI products end to end.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.fullName} — ${profile.title}`,
    template: `%s — ${profile.fullName}`,
  },
  description: DESCRIPTION,
  keywords: [
    "Flutter Developer",
    "Full Stack Developer",
    "Technical Trainer",
    "Firebase",
    "Spring Boot",
    "Node.js",
    "React",
    profile.fullName,
  ],
  authors: [{ name: profile.fullName, url: SITE_URL }],
  creator: profile.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${profile.fullName} — Portfolio`,
    title: `${profile.fullName} — ${profile.title}`,
    description: DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: profile.fullName }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} — ${profile.title}`,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#f7f6f3" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  jobTitle: profile.title,
  description: DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: profile.location },
  sameAs: profile.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
  knowsAbout: ["Flutter", "Firebase", "Spring Boot", "Node.js", "React", "Machine Learning"],
};

// Applies the persisted theme before paint so there is no flash of the wrong palette.
const THEME_INIT = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="grain min-h-screen bg-bg text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>
        <SiteChrome />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
