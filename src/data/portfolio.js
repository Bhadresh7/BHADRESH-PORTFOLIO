// ─────────────────────────────────────────────────────────────
// Single source of truth for every piece of content on the site.
// Edit here; nothing else needs to change.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Bhadresh",
  fullName: "Bhadresh",
  title: "Full Stack Developer · Flutter Developer · Technical Trainer",
  location: "Puducherry, India",
  email: "bhadreshpalani19@gmail.com",
  phone: "+91 8523989764",
  resumeUrl: "/resume.pdf",
  intro:
    "I build products end to end — mobile apps that feel native, backends that stay up, and AI features that actually ship. Then I teach other people how to do the same.",
  hero: {
    line1: "BUILDING DIGITAL",
    line2: "EXPERIENCES THAT SOLVE",
    line3: "REAL PROBLEMS.",
  },
  typingRoles: [
    "Full Stack Developer",
    "Flutter Developer",
    "Technical Trainer",
    "Problem Solver",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Bhadresh7", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bhadresh-p-bb426024b/", icon: "linkedin" },
    { label: "Email", href: "mailto:bhadreshpalani19@gmail.com", icon: "mail" },
  ],
};

export const about = {
  eyebrow: "About",
  heading: "I care about the\nlast 10% .",
  paragraphs: [
    "I started out writing small Flutter apps to solve problems I personally had. That habit never left — most of what I've built since began as somebody's actual, concrete frustration rather than a feature request.",
    "Today I work across the stack: Flutter and Firebase on the front, Spring Boot and Node.js behind it, and increasingly a layer of applied ML in between. I'm the person on the team who cares about the part everyone else calls done — the empty states, the offline case, the 200ms of jank nobody wants to chase.",
    "I also train. As a Technical Trainer at Ocean Academy I've taken cohorts of students from their first `main()` to shipping real apps, and teaching has made me a sharper engineer than any framework ever did.",
    "I am also passionate about Artificial Intelligence and developer tools. I have built a self-hosted AI infrastructure using MCP, LM Studio, FastMCP, FastAPI, and a locally hosted Gemma model, enabling secure remote AI interactions and tool execution. Currently, I am actively exploring automation tools to streamline workflows and enhance system efficiency. I am currently focusing on building automated systems to reduce manual interventions in development and deployment lifecycles.",
  ],

};

export const skills = [
  {
    category: "Programming",
    items: ["Dart", "JavaScript", "Java", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Node.js", "Express", "REST APIs"],
  },
  {
    category: "Mobile",
    items: ["Flutter", "Android", "Provider", "Play Store Deploy"],
  },
  {
    category: "Databases",
    items: ["Firebase", "PostgreSQL", "MySQL", "Hive"],
  },
  {
    category: "Cloud",
    items: ["Firebase Cloud", "Hostinger VPS", "GCP", "Vercel", "Cloud Functions"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Docker", "Postman", "Figma"],
  },
];

export const experience = [
  {
    company: "Ocean Academy",
    role: "Part-Time Technical Trainer",
    duration: "Sep 2025 — Present · 11 mos",
    location: "Puducherry, India",
    summary:
      "Lead trainer for the mobile and full-stack tracks, guiding students toward successful careers in the software industry.",
    responsibilities: [
      "Design and deliver the Flutter, Java and full-stack curriculum for cohorts of 30–40 students.",
      "Run weekly code reviews and pair-programming clinics with junior developers.",
    ],
    technologies: ["Java", "Spring Boot", "Flutter", "PostgreSQL"],
    achievements: [
      "Mentored 50+ students.",
    ],
  },
  {
    company: "Ocean Academy",
    role: "Full-Time Software Developer",
    duration: "Sep 2024 — Sep 2025 · 1 yr 1 mo",
    location: "Puducherry, India",
    summary:
      "Built and shipped client production apps for the academy's development wing.",
    responsibilities: [
      "Built production mobile and web applications for academy clients, end to end.",
      "Owned release engineering: CI pipelines, Play Store submissions and crash triage.",
      "Trained students on Java Full Stack Development.",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Spring Boot", "Node.js", "MySQL", "Git"],
    achievements: [
      "Shipped 3 production level apps, including two government-facing civic platforms.",
      "Cut average app cold-start time by 40% through a state-management refactor.",
    ],
  },
  {
    company: "Levitate Studios",
    role: "Flutter & Backend Developer Intern",
    duration: "Sep 2025 — Apr 2026 · 8 mos",
    location: "Puducherry, India (Hybrid)",
    summary:
      "While working as an Intern at Levitate Studios, I gained hands-on experience in Node.js for backend development and PostgreSQL for database management. I deployed and managed applications on Hostinger VPS, configured OpenLiteSpeed servers, and implemented cron jobs to automate scheduled tasks.",
    responsibilities: [
      "Developed the backend for Farm-Thoughts, a milk delivery system, using Node.js and PostgreSQL.",
      "Deployed and managed applications on Hostinger VPS and configured OpenLiteSpeed servers.",
      "Implemented cron jobs to automate scheduled tasks and regular maintenance.",
      "Explored and configured Flutter Web deployment for real-world production environments.",
    ],
    technologies: ["Node.js", "PostgreSQL", "Hostinger VPS", "OpenLiteSpeed", "Flutter Web"],
    achievements: [
      "Successfully built and deployed the backend architecture for a production milk delivery system (Farm-Thoughts).",
      "Strengthened server-side infrastructure by implementing automated cron jobs and optimized OpenLiteSpeed configurations.",
    ],
  },

];

export const projects = [
  {
    slug: "ibm-certscan",
    title: "IBM CertScan",
    tagline: "Certificate verification, reduced to a camera tap.",
    year: "2025",
    role: "Full Stack Developer",
    accentIcon: "scan-line",
    summary:
      "An OCR-driven credential verification platform that reads certificate data straight from a photo, validates it against an institutional registry, and returns a verdict in under two seconds.",
    problem:
      "Verifying a stack of student certificates was a manual, error-prone job — someone reading serial numbers off paper and typing them into a spreadsheet. It took hours, and forged certificates slipped through regularly.",
    solution:
      "CertScan puts a camera between the paper and the database. A server-side OCR pass using Python and Flask extracts the credential ID, issuer and holder name; the backend cross-checks it against the issuing registry and returns a signed verification result. Bulk mode processes an entire batch from a single multi-page scan.",
    outcome:
      "Verification time dropped from roughly four minutes per certificate to under two seconds, and the audit trail is now automatic rather than reconstructed after the fact.",
    features: [
      "Server-side OCR processing using Python and Flask",
      "Registry cross-validation with a tamper-evident verification log",
      "Integration with Google Apps Script for Google Drive and Sheets data management",
      "Offline-first queue that syncs results when connectivity returns",
      "Role-based admin dashboard built with React.js",
    ],
    tech: ["React.js", "Firebase", "Google Apps Script", "Python", "Flask"],
    github: "https://github.com/bhadresh/ibm-certscan",
    demo: "https://checkcert.in",
    gradient: "from-[#F5CA56]/25 via-[#F5CA56]/5 to-transparent",
    featured: true,
  },
  {
    slug: "farm-thoughts",
    title: "Farm-Thoughts",
    tagline: "A scalable milk delivery system.",
    year: "2026",
    role: "Backend Developer",
    accentIcon: "database",
    summary:
      "A milk delivery platform built to handle recurring orders, customer subscriptions, and automated scheduling for daily deliveries.",
    problem:
      "Managing daily milk deliveries required significant manual coordination, leading to errors in subscription tracking, missed deliveries, and inefficient billing.",
    solution:
      "I developed a robust backend architecture that automated subscription tracking and daily delivery schedules. By leveraging cron jobs and a PostgreSQL database, the system efficiently handles recurring tasks and provides reliable data for delivery routing.",
    outcome:
      "The backend infrastructure stabilized the delivery operations, drastically reducing manual scheduling errors and providing a scalable foundation for the platform's growth.",
    features: [
      "Subscription and recurring order management",
      "Automated cron jobs for daily scheduling and maintenance",
      "Robust REST API for mobile and web clients",
      "Deployed and optimized on Hostinger VPS with OpenLiteSpeed",
    ],
    tech: ["Node.js", "PostgreSQL", "Hostinger VPS", "OpenLiteSpeed"],
    github: "",
    demo: "",
    gradient: "from-blue-500/25 via-blue-500/5 to-transparent",
    featured: true,
  },
  {
    slug: "oa-techfest-networking",
    title: "OA TechFest 2026 Networking Platform",
    tagline: "Gamified networking with real-time leaderboards.",
    year: "2026",
    role: "Full Stack Developer",
    accentIcon: "users",
    summary:
      "A gamified networking application built for OA TechFest 2026 to encourage attendees to connect, using QR codes and a real-time leaderboard system.",
    problem:
      "At large technical events, attendees often stay in their own groups and hesitate to network. We needed a fun, low-friction way to encourage spontaneous interactions.",
    solution:
      "I built a mobile-responsive web platform where each attendee receives a unique QR code. Scanning another attendee's code logs a connection and awards points, driving engagement through a live leaderboard.",
    outcome:
      "The platform successfully gamified the event, driving hundreds of connections and significantly increasing attendee interaction compared to previous years.",
    features: [
      "QR code generation and scanning for quick profile linking",
      "Real-time leaderboard synced via Firebase",
      "Mobile-first responsive design using Flutter Web",
      "Instant points calculation and ranking updates",
    ],
    tech: ["Flutter Web", "Dart", "Firebase", "QR Codes"],
    github: "https://github.com/Bhadresh7",
    demo: "https://networking.oceanacademy.in/",
    gradient: "from-purple-500/25 via-purple-500/5 to-transparent",
    featured: true,
  },
  {
    slug: "skin-chat-app",
    title: "S.K.I.N Chat App",
    tagline: "Real-time messaging with end-to-end encryption.",
    year: "2024",
    role: "Full Stack Developer",
    accentIcon: "message-square",
    summary:
      "A privacy-first messaging application with end-to-end encrypted conversations, ephemeral media, and a real-time presence layer.",
    problem:
      "Most casual chat apps quietly retain everything. I wanted a messenger where the privacy guarantee was structural rather than a policy page — the server should not be able to read messages even if it wanted to.",
    solution:
      "S.K.I.N encrypts messages on-device before they ever hit the wire; Firebase relays ciphertext and stores nothing readable. Media messages self-destruct on a timer, and presence and typing indicators run in real-time using Firebase.",
    outcome:
      "Message delivery holds sub-100ms round trips on a normal connection, and the encryption architecture became the reference implementation I now teach in the academy's security module.",
    features: [
      "End-to-end encrypted one-to-one and group messaging",
      "Ephemeral media with configurable self-destruct timers",
      "Live presence, typing indicators and read receipts via Firebase",
      "Offline message queue with automatic reconciliation on reconnect",
      "Biometric app lock and encrypted local storage",
    ],
    tech: ["Flutter", "Firebase", "Provider"],
    github: "https://github.com/bhadresh/skin-chat",
    demo: "https://play.google.com/store/apps/details?id=com.chat.skin_chat_app&pcampaignid=web_share",
    gradient: "from-sky-400/25 via-sky-400/5 to-transparent",
    featured: true,
  },
  {
    slug: "green-puducherry",
    title: "Green Puducherry App",
    tagline: "A civic reporting loop that actually closes.",
    year: "2024",
    role: "Lead Mobile Developer",
    accentIcon: "leaf",
    summary:
      "A citizen-facing environmental reporting app for Puducherry — geo-tagged issue reports, municipal routing, and a public resolution tracker that keeps the loop visible.",
    problem:
      "Residents had no reliable way to report illegal dumping, tree felling or drainage failures. Complaints went into a phone line and disappeared; nobody could see whether anything had happened.",
    solution:
      "The app lets anyone photograph an issue, auto-tags location and category, and routes it to the responsible municipal department. Every report gets a public status thread, so resolution is visible to the person who filed it and to everyone else.",
    outcome:
      "Reports that used to vanish now carry a timestamped public trail, and the ward-level heatmap gives the municipality a view of where problems actually cluster.",
    features: [
      "One-tap geo-tagged reporting with offline capture and deferred sync",
      "Automatic department routing based on issue category and ward",
      "Public resolution timeline for every submitted report",
      "Ward-level heatmap surfacing recurring problem zones",
      "Multilingual interface — English, Tamil and French",
    ],
    tech: ["Flutter", "Firebase", "Cloud Functions", "Node.js"],
    github: "https://github.com/bhadresh/green-puducherry",
    demo: "https://play.google.com/store/apps/details?id=com.green.pondy&pcampaignid=web_share",
    gradient: "from-emerald-400/25 via-emerald-400/5 to-transparent",
    featured: true,
  },
];

export const achievements = [
  {
    category: "Event Management",
    title: "Food and Traffic Team Coordinator",
    org: "OA Techfest",
    year: "2025 — 2026",
    description:
      "Coordinated the traffic management team in OA Techfest 2025 and served as coordinator for both food and traffic teams in OA Techfest 2026.",
    icon: "users",
  },
  {
    category: "Volunteering",
    title: "AI Knowledge Sharing & Portal Development",
    org: "IBM Skill Build & NASSCOM Foundation CSR",
    year: "2023 — Present",
    description:
      "Visited 20+ colleges to share knowledge about AI. Created the checkcert.in portal for students to upload their certificates for verification.",
    icon: "heart-handshake",
  },

];

export const techStack = [
  { group: "Programming", items: ["Dart", "JavaScript", "Java", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"] },
  { group: "Backend", items: ["Spring Boot", "Node.js", "Express", "REST APIs"] },
  { group: "Mobile", items: ["Flutter", "Android", "Provider", "Play Store Deploy"] },
  { group: "Databases", items: ["Firebase", "PostgreSQL", "MySQL", "Hive"] },
  { group: "Cloud", items: ["Firebase Cloud", "Hostinger VPS", "GCP", "Vercel", "Cloud Functions"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "Figma"] },
];

// NOTE: sample data. To show live numbers, fetch the GitHub REST/GraphQL API
// in a server component and replace this object.
export const github = {
  username: "Bhadresh7",
  profileUrl: "https://github.com/Bhadresh7",
  totalContributions: 1247,
  currentStreak: 34,
  longestStreak: 96,
  languages: [
    { name: "Dart", percent: 38, color: "#00B4AB" },
    { name: "JavaScript", percent: 22, color: "#F1E05A" },
    { name: "Java", percent: 16, color: "#B07219" },
    { name: "TypeScript", percent: 12, color: "#3178C6" },
    { name: "Python", percent: 8, color: "#3572A5" },
    { name: "Other", percent: 4, color: "#8B8B8B" },
  ],
  topRepos: [
    { name: "ibm-certscan", description: "OCR-based certificate verification platform", language: "Dart", stars: 48, forks: 12 },
    { name: "green-puducherry", description: "Civic environmental reporting app", language: "Dart", stars: 36, forks: 9 },
    { name: "skin-chat", description: "End-to-end encrypted real-time messenger", language: "Dart", stars: 29, forks: 7 },
    { name: "flutter-starter-kit", description: "Opinionated Flutter project scaffold", language: "Dart", stars: 21, forks: 5 },
  ],
  recentCommits: [
    { repo: "ibm-certscan", message: "Fix OCR edge detection on low-contrast scans", time: "2 hours ago" },
    { repo: "skin-chat", message: "Add biometric lock to the session resume flow", time: "1 day ago" },
    { repo: "green-puducherry", message: "Cache ward heatmap tiles for offline viewing", time: "3 days ago" },
    { repo: "flutter-starter-kit", message: "Bump analyzer rules to the 2026 lint set", time: "5 days ago" },
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];
