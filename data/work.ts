import aiCircleCover from "@/public/ai-ceo-circle.png";
import saritamaCover from "@/public/saritama_web.png";
import type { ProjectCategory } from "./categories";

export type ProjectSummary = {
  slug: string;
  year: number;
  name: string;
  category: ProjectCategory;
  role: string;
  summary: string;
};

type ProjectDetails = ProjectSummary & {
  kind: string;
  stack: readonly string[];
  intro: string;
  img: string;
  liveUrl?: string;
  staging?: boolean;
  githubLink?: string;
  githubPrivate?: boolean;
  tint: `#${string}`;
};

const projects = [
  {
    slug: "ai-ceo-circle",
    year: 2026,
    name: "AI CEO Circle",
    kind: "Executive education",
    category: "Websites",
    role: "Full-stack development",
    stack: ["Next.js", "TypeScript", "JavaScript"],
    summary: "A bilingual site for an AI mentoring program in Indonesia and Singapore.",
    intro: "I took the site from the first concept through deployment. Executives can read about the program and check the entry requirements in English or Indonesian before applying.",
    img: aiCircleCover.src,
    githubLink: "https://github.com/damhacker04/landing-page-ai-ceo-circle",
    liveUrl: "https://www.aiceocircle.com/",
    tint: "#f2e9e3",
  },
  {
    slug: "saritama",
    year: 2025,
    name: "Saritama",
    kind: "Company website",
    category: "Websites",
    role: "Full-stack development",
    stack: ["Next.js", "JavaScript", "shadcn/ui"],
    summary: "The first website for a Jakarta pest control company serving eight cities.",
    intro: "PT Saritama Dharma Buana was my first freelance client. I built and launched the site in under four weeks, working as the sole developer.",
    img: saritamaCover.src,
    githubLink: "https://github.com/damhacker04/saritama",
    liveUrl: "https://saritama.vercel.app/",
    tint: "#f1e5e5",
  },
  {
    slug: "tripaw",
    year: 2026,
    name: "Tripaw",
    kind: "AI trip planner",
    category: "Platforms",
    role: "Full-stack development",
    stack: ["Laravel", "Livewire", "Filament", "Midtrans", "GitHub Actions"],
    summary: "A travel planner that builds an itinerary around the kind of trip you want.",
    intro: "I built Tripaw on my own during a 48-hour sprint at Maxy Academy. The first question for travelers is how they want the trip to feel.",
    img: "/landing-page-tripaw.png",
    githubLink: "https://github.com/damhacker04/travel-itinerery-ai",
    tint: "#e4eeeb",
  },
  {
    slug: "klinik",
    year: 2026,
    name: "Klinik Sehat Selalu",
    kind: "Clinic management",
    category: "Platforms",
    role: "Full-stack development",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    summary: "A clinic system that follows a patient from registration to the pharmacy and cashier.",
    intro: "A patient waiting for an appointment and a pharmacist checking stock need different information about the same visit. I built six dashboards around the people involved in that visit.",
    img: "/screens/klinik-home.jpg",
    githubLink: "https://github.com/damhacker04/klinik-sehat-selalu",
    liveUrl: "https://klinik-sehat-selalu.vercel.app",
    tint: "#e4efef",
  },
  {
    slug: "seni-religi",
    year: 2026,
    name: "UKM Seni Religi",
    kind: "Student organization website",
    category: "Websites",
    role: "Development lead",
    stack: ["Next.js", "TypeScript", "Sanity", "GSAP", "Tailwind CSS"],
    summary: "The official website of Brawijaya University’s religious arts student organization.",
    intro: "I led a team of three to launch the site. Students can explore the arts groups and see their work, while the committee can publish news, events and competition results through Sanity.",
    img: "/screens/senireligi-home.jpg",
    githubLink: "https://github.com/medkomsr/website-ukm-sr",
    liveUrl: "https://senireligi.ub.ac.id/",
    tint: "#e5ece1",
  },
  {
    slug: "maxy",
    year: 2026,
    name: "MAXY Performance",
    kind: "Performance management",
    category: "Platforms",
    role: "Full-stack development",
    stack: ["Laravel", "PHP", "JavaScript", "Tailwind CSS"],
    summary: "A performance review tool for more than 40 employees across six departments.",
    intro: "I built a Laravel application for MAXY to run employee reviews. The same evaluation needs to make sense to the person being reviewed, their team lead and an executive looking across departments.",
    img: "/performance-management-maxy.png",
    githubLink: "https://github.com/damhacker04/performance-management-maxy",
    githubPrivate: true,
    tint: "#e7e9f1",
  },
  {
    slug: "tdr",
    year: 2026,
    name: "TDR Seamless Transaction",
    kind: "Motorcycle parts store",
    category: "Stores",
    role: "Systems analysis",
    stack: ["Laravel", "Filament", "Midtrans", "Telegram Bot API", "Docker"],
    summary: "A motorcycle parts store that tracks payments and affiliate commissions.",
    intro: "I worked as the system analyst on a 48-hour sprint at Maxy Academy. Our team had to account for what happens to an order after checkout, including who earns a commission.",
    img: "/landing-page-tdr.png",
    githubLink: "https://github.com/SutaSS/TDR-Seamless-Transaction",
    tint: "#ebe9ef",
  },
  {
    slug: "rumahaman",
    year: 2025,
    name: "RumahAman",
    kind: "Support services",
    category: "Apps",
    role: "Android development",
    stack: ["Kotlin", "Jetpack Compose", "Hilt", "Firebase", "Groq"],
    summary: "An Android app that helps people experiencing violence find support services.",
    intro: "RumahAman brings service recommendations and an AI chat into a single Android app. I worked in Kotlin and Jetpack Compose across 16 screens.",
    img: "/RumahAman.png",
    githubLink: "https://github.com/damhacker04/PAPB-Rumah-Aman",
    tint: "#efe8f0",
  },
  {
    slug: "trajectoria",
    year: 2025,
    name: "Trajectoria",
    kind: "Learning app",
    category: "Apps",
    role: "Systems analysis",
    stack: ["Flutter", "Dart", "Firebase", "Firestore", "Gemini"],
    summary: "A learning app that uses Gemini to give students feedback on their submissions.",
    intro: "I was the system analyst for Trajectoria at SEVENT 9.0, a national software engineering competition. My part of the work began before the team wrote the Flutter app.",
    img: "/Trajectory.png",
    githubLink: "https://github.com/damhacker04/trajectoria",
    tint: "#edece8",
  },
  {
    slug: "solarquiz",
    year: 2025,
    name: "SolarQuiz",
    kind: "Interactive 3D quiz",
    category: "Experiments",
    role: "Front-end development",
    stack: ["Three.js", "JavaScript", "HTML", "CSS"],
    summary: "Explore eight planets in 3D and test what you know about each one.",
    intro: "I built a solar system in a single HTML file. The planets double as the menu for a 40-question astronomy quiz.",
    img: "/solar3d_web.png",
    githubLink: "https://github.com/damhacker04/project-akhir-komputer-grafis",
    liveUrl: "https://project-akhir-komputer-grafis.vercel.app/",
    tint: "#e9e8f2",
  },
  {
    slug: "estara",
    year: 2026,
    name: "Estara",
    kind: "Photography portfolio",
    category: "Websites",
    role: "Front-end development",
    stack: ["Next.js", "TypeScript", "GSAP", "WebGL", "Sanity"],
    summary: "A graduation photography portfolio where each portrait opens a full album.",
    intro: "I built an interactive gallery for Estara. Visitors can swipe through the covers, open a session and switch between a grid and a magazine layout. The staging site uses sample photographs.",
    img: "/screens/estara-home.jpg",
    githubLink: "https://github.com/damhacker04/estara",
    liveUrl: "https://estara-staging.vercel.app/",
    staging: true,
    tint: "#f0eae2",
  },
] as const satisfies readonly ProjectDetails[];

export type ProjectSlug = (typeof projects)[number]["slug"];
export type WorkItem = ProjectDetails & { slug: ProjectSlug };
export const work: readonly WorkItem[] = projects;

const featuredSlugs: readonly ProjectSlug[] = ["seni-religi", "ai-ceo-circle", "maxy", "tripaw"];
export const featured = featuredSlugs.map((slug) => work.find((project) => project.slug === slug)!);
