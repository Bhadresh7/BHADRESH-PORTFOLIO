// ─────────────────────────────────────────────────────────────
// Single source of truth for every piece of content on the site.
// Edit here; nothing else needs to change.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Bhadresh",
  fullName: "Bhadresh Kumar",
  title: "Full Stack Developer · Flutter Developer · Technical Trainer",
  location: "Puducherry, India",
  email: "hello@bhadresh.dev",
  phone: "+91 00000 00000",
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
    "AI Engineer",
    "Technical Trainer",
    "Problem Solver",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/bhadresh", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/bhadresh", icon: "linkedin" },
    { label: "X", href: "https://x.com/bhadresh", icon: "twitter" },
    { label: "Email", href: "mailto:hello@bhadresh.dev", icon: "mail" },
  ],
};

export const about = {
  eyebrow: "About",
  heading: "I care about the\nlast 10% .",
  paragraphs: [
    "I started out writing small Flutter apps to solve problems I personally had. That habit never left — most of what I've built since began as somebody's actual, concrete frustration rather than a feature request.",
    "Today I work across the stack: Flutter and Firebase on the front, Spring Boot and Node.js behind it, and increasingly a layer of applied ML in between. I'm the person on the team who cares about the part everyone else calls done — the empty states, the offline case, the 200ms of jank nobody wants to chase.",
    "I also train. As a Technical Trainer at Ocean Academy I've taken cohorts of students from their first `main()` to shipping real apps, and teaching has made me a sharper engineer than any framework ever did.",
  ],
  stats: [
    { value: 32, suffix: "+", label: "Projects Completed" },
    { value: 24, suffix: "+", label: "Technologies Used" },
    { value: 300, suffix: "+", label: "Students Mentored" },
    { value: 1200, suffix: "+", label: "GitHub Contributions" },
  ],
};

export const skills = [
  {
    category: "Programming",
    items: ["Dart", "JavaScript", "TypeScript", "Java", "Python", "SQL", "Kotlin"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Node.js", "Express", "REST APIs", "GraphQL", "WebSockets"],
  },
  {
    category: "Mobile",
    items: ["Flutter", "Riverpod", "BLoC", "Android", "iOS", "Play Store Deploy"],
  },
  {
    category: "Databases",
    items: ["Firebase", "PostgreSQL", "MySQL", "MongoDB", "Hive", "Redis"],
  },
  {
    category: "AI / Machine Learning",
    items: ["TensorFlow Lite", "OpenCV", "OCR", "LangChain", "Claude API", "Prompt Engineering"],
  },
  {
    category: "Cloud",
    items: ["Firebase Cloud", "AWS EC2", "Vercel", "Cloud Functions", "Cloudinary"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub Actions", "Docker", "Postman", "Figma", "Jira"],
  },
];

export const experience = [
  {
    company: "Ocean Academy",
    role: "Technical Trainer & Developer",
    duration: "2023 — Present",
    location: "Puducherry, India",
    summary:
      "Lead trainer for the mobile and full-stack tracks, while building and shipping client production apps for the academy's development wing.",
    responsibilities: [
      "Design and deliver the Flutter, Java and full-stack curriculum for cohorts of 30–40 students.",
      "Build production mobile and web applications for academy clients, end to end.",
      "Run weekly code reviews and pair-programming clinics with junior developers.",
      "Own release engineering: CI pipelines, Play Store submissions and crash triage.",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Spring Boot", "Node.js", "MySQL", "Git"],
    achievements: [
      "Mentored 300+ students, with 70%+ of the placement cohort landing developer roles.",
      "Shipped 12 production apps, including two government-facing civic platforms.",
      "Cut average app cold-start time by 40% through a state-management refactor.",
    ],
  },
  {
    company: "Freelance / Independent",
    role: "Full Stack & Mobile Developer",
    duration: "2022 — 2023",
    location: "Remote",
    summary:
      "Worked directly with early-stage founders and small businesses to take products from a whiteboard sketch to the store listing.",
    responsibilities: [
      "Scoped and delivered cross-platform Flutter apps for startup and SMB clients.",
      "Built REST backends with Node.js and Firebase, including auth and payments.",
      "Handled deployment, analytics instrumentation and post-launch iteration.",
    ],
    technologies: ["Flutter", "Firebase", "Node.js", "Express", "MongoDB", "Razorpay"],
    achievements: [
      "Delivered 15+ client projects with a 100% on-time launch record.",
      "Built a real-time chat stack later reused as the foundation for S.K.I.N.",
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
      "CertScan puts a camera between the paper and the database. An on-device OCR pass extracts the credential ID, issuer and holder name; the backend cross-checks it against the issuing registry and returns a signed verification result. Bulk mode processes an entire batch from a single multi-page scan.",
    outcome:
      "Verification time dropped from roughly four minutes per certificate to under two seconds, and the audit trail is now automatic rather than reconstructed after the fact.",
    features: [
      "On-device OCR with automatic edge detection and perspective correction",
      "Registry cross-validation with a tamper-evident verification log",
      "Bulk batch scanning for multi-certificate verification runs",
      "Offline-first queue that syncs results when connectivity returns",
      "Role-based admin dashboard with exportable audit reports",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Google ML Kit", "Spring Boot", "PostgreSQL"],
    github: "https://github.com/bhadresh/ibm-certscan",
    demo: "",
    gradient: "from-[#F5CA56]/25 via-[#F5CA56]/5 to-transparent",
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
    tech: ["Flutter", "Firebase", "Google Maps API", "Cloud Functions", "Node.js"],
    github: "https://github.com/bhadresh/green-puducherry",
    demo: "",
    gradient: "from-emerald-400/25 via-emerald-400/5 to-transparent",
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
      "A privacy-first messaging application with end-to-end encrypted conversations, ephemeral media, and a real-time presence layer built on WebSockets.",
    problem:
      "Most casual chat apps quietly retain everything. I wanted a messenger where the privacy guarantee was structural rather than a policy page — the server should not be able to read messages even if it wanted to.",
    solution:
      "S.K.I.N encrypts messages on-device before they ever hit the wire; the server relays ciphertext and stores nothing readable. Media messages self-destruct on a timer, and presence and typing indicators run over a persistent socket channel rather than polling.",
    outcome:
      "Message delivery holds sub-100ms round trips on a normal connection, and the encryption architecture became the reference implementation I now teach in the academy's security module.",
    features: [
      "End-to-end encrypted one-to-one and group messaging",
      "Ephemeral media with configurable self-destruct timers",
      "Live presence, typing indicators and read receipts over WebSockets",
      "Offline message queue with automatic reconciliation on reconnect",
      "Biometric app lock and encrypted local storage",
    ],
    tech: ["Flutter", "Firebase", "WebSockets", "Node.js", "MongoDB", "Hive"],
    github: "https://github.com/bhadresh/skin-chat",
    demo: "",
    gradient: "from-sky-400/25 via-sky-400/5 to-transparent",
    featured: true,
  },
];

export const achievements = [
  {
    category: "Leadership",
    title: "Lead Technical Trainer",
    org: "Ocean Academy",
    year: "2023 — Present",
    description:
      "Own the mobile and full-stack curriculum end to end, from syllabus design through placement preparation for every cohort.",
    icon: "crown",
  },
  {
    category: "Workshops",
    title: "Flutter Bootcamp Series",
    org: "Regional Engineering Colleges",
    year: "2024",
    description:
      "Ran 15+ hands-on workshops taking students from zero Dart experience to a deployed app inside a single weekend.",
    icon: "presentation",
  },
  {
    category: "Hackathons",
    title: "Smart India Hackathon — Finalist",
    org: "Government of India",
    year: "2024",
    description:
      "Built and pitched a civic-tech reporting platform that became the foundation for the Green Puducherry App.",
    icon: "trophy",
  },
  {
    category: "Open Source",
    title: "Flutter Package Contributions",
    org: "pub.dev community",
    year: "2023 — Present",
    description:
      "Contributed fixes and documentation to widely-used Flutter packages, plus published internal tooling for the academy.",
    icon: "git-pull-request",
  },
  {
    category: "Community",
    title: "Developer Community Organiser",
    org: "Puducherry Dev Circle",
    year: "2023 — Present",
    description:
      "Co-organise monthly meetups connecting local student developers with working engineers and hiring teams.",
    icon: "users",
  },
  {
    category: "Volunteering",
    title: "Digital Literacy Programme",
    org: "Local Schools Initiative",
    year: "2023",
    description:
      "Taught foundational computing and programming to students in under-resourced schools across the region.",
    icon: "heart-handshake",
  },
];

export const techStack = [
  { group: "Frontend", items: ["React", "Next.js", "Tailwind", "Framer Motion", "TypeScript"] },
  { group: "Backend", items: ["Spring Boot", "Node.js", "Express", "GraphQL", "REST"] },
  { group: "AI", items: ["TensorFlow Lite", "OpenCV", "LangChain", "Claude API", "ML Kit"] },
  { group: "Cloud", items: ["Firebase", "AWS", "Vercel", "Cloud Functions"] },
  { group: "Mobile", items: ["Flutter", "Dart", "Riverpod", "BLoC", "Android"] },
  { group: "Database", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Hive"] },
  { group: "DevOps", items: ["Docker", "GitHub Actions", "Git", "CI/CD", "Nginx"] },
];

// NOTE: sample data. To show live numbers, fetch the GitHub REST/GraphQL API
// in a server component and replace this object.
export const github = {
  username: "bhadresh",
  profileUrl: "https://github.com/bhadresh",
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
