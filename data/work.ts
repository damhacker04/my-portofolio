import { projects } from "./index";

type ProjectDetails = {
  slug: string;
  year: number;
  name: string;
  kind: string;
  category: "Websites" | "Platforms" | "Stores" | "Apps" | "Experiments";
  role: string;
  stack: string[];
  summary: string;
  intro: string;
  notes: { title: string; body: string }[];
  tint: `#${string}`;
};

function project(id: number, details: ProjectDetails) {
  const source = projects.find((item) => item.id === id);
  if (!source) throw new Error(`Missing project data for ${details.slug}`);

  const { img, liveUrl, githubLink } = source;
  // Keep the original URLs on file while their hosting is unavailable.
  return { id, img, liveUrl: id === 1 || id === 3 ? "" : liveUrl,
    githubLink: id === 1 ? "" : githubLink, ...details };
}

export const inProgress = {
  name: "UKM Seni Religi", slug: "seni-religi", category: "Platforms", year: 2026,
  role: "Development lead",
  summary: "A platform for more than 100 members of a student organization at Brawijaya University.",
} as const;

export const work = [
  project(2, {
    slug: "ai-ceo-circle",
    year: 2026,
    name: "AI CEO Circle",
    kind: "Executive education",
    category: "Websites",
    role: "Full-stack development",
    stack: ["Next.js", "TypeScript", "JavaScript"],
    summary: "A bilingual site for an AI mentoring program in Indonesia and Singapore.",
    intro: "I took the site from the first concept through deployment. Executives can read about the program and check the entry requirements in English or Indonesian before applying.",
    notes: [
      {
        title: "Two languages in the same layout",
        body: "The two versions share a layout in Next.js. A heading that fits neatly in English can break across several lines in Indonesian, especially beside the application link in the navigation.",
      },
      {
        title: "Type over the skyline",
        body: "I used the darker side of the city photograph for the opening text. The orange in the italic headline appears again on the application button, so the two stand out against the navy background.",
      },
    ],
    tint: "#f2e9e3",
  }),
  project(5, {
    slug: "saritama",
    year: 2025,
    name: "Saritama",
    kind: "Company website",
    category: "Websites",
    role: "Full-stack development",
    stack: ["Next.js", "JavaScript", "shadcn/ui"],
    summary: "The first website for a Jakarta pest control company serving eight cities.",
    intro: "PT Saritama Dharma Buana was my first freelance client. I built and launched the site in under four weeks, working as the sole developer.",
    notes: [
      {
        title: "Can they handle this job?",
        body: "I grouped the work into three service categories and built a gallery of six past projects. Visitors can check coverage in their city and read the warranty terms before getting in touch.",
      },
      {
        title: "Sending an inquiry",
        body: "A visitor with a quick question can open a WhatsApp conversation directly. For jobs that need a closer look, the contact form accepts a file alongside the message.",
      },
    ],
    tint: "#f1e5e5",
  }),
  project(3, {
    slug: "tripaw",
    year: 2026,
    name: "Tripaw",
    kind: "AI trip planner",
    category: "Platforms",
    role: "Full-stack development",
    stack: ["Laravel", "Livewire", "Filament", "Midtrans", "GitHub Actions"],
    summary: "A travel planner that builds an itinerary around the kind of trip you want.",
    intro: "I built Tripaw on my own during a 48-hour sprint at Maxy Academy. The first question for travelers is how they want the trip to feel.",
    notes: [
      {
        title: "Starting with a mood",
        body: "You can start with a quiet break or an outdoor adventure. I paired each option with a short explanation so travelers can choose a direction without writing a prompt.",
      },
      {
        title: "One deadline for three providers",
        body: "The planner starts with Claude Sonnet. If that request fails, it tries Gemini and then Groq. I gave the whole sequence a 45-second limit to avoid making travelers wait through three full timeouts.",
      },
      {
        title: "Finding the bottleneck",
        body: "A slow itinerary could mean a delay at the model provider or a slow database query. I logged response times for the AI calls and flagged queries that ran longer than 800 milliseconds.",
      },
    ],
    tint: "#e4eeeb",
  }),
  project(6, {
    slug: "klinik",
    year: 2026,
    name: "Klinik Sehat Selalu",
    kind: "Clinic management",
    category: "Platforms",
    role: "Full-stack development",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    summary: "A clinic system that follows a patient from registration to the pharmacy and cashier.",
    intro: "A patient waiting for an appointment and a pharmacist checking stock need different information about the same visit. I built six dashboards around the people involved in that visit.",
    notes: [
      {
        title: "Keeping the queue current",
        body: "The queue checks for changes every 30 seconds. Patients can keep their place in view while nurses and doctors work through the day’s appointments.",
      },
      {
        title: "After the consultation",
        body: "The pharmacy dashboard tracks medicine stock and the cashier can print a receipt. The six dashboards share a PostgreSQL database on Supabase, with 21 tables behind the different views.",
      },
    ],
    tint: "#e4efef",
  }),
  project(1, {
    slug: "maxy",
    year: 2026,
    name: "MAXY Performance",
    kind: "Performance management",
    category: "Platforms",
    role: "Full-stack development",
    stack: ["Laravel", "PHP", "JavaScript", "Tailwind CSS"],
    summary: "A performance review tool for more than 40 employees across six departments.",
    intro: "I built a Laravel application for MAXY to run employee reviews. The same evaluation needs to make sense to the person being reviewed, their team lead and an executive looking across departments.",
    notes: [
      {
        title: "Who reviews whom",
        body: "I modeled the reporting structure around three roles. Staff, team leads and executives each have a different view of performance depending on where they sit in the organization.",
      },
      {
        title: "From individual goals to a report",
        body: "Each performance indicator carries its own weight in the final score. The application updates progress as evaluations come in and generates reports from those scores.",
      },
    ],
    tint: "#e7e9f1",
  }),
  project(4, {
    slug: "tdr",
    year: 2026,
    name: "TDR Seamless Transaction",
    kind: "Motorcycle parts store",
    category: "Stores",
    role: "Systems analysis",
    stack: ["Laravel", "Filament", "Midtrans", "Telegram Bot API", "Docker"],
    summary: "A motorcycle parts store that tracks payments and affiliate commissions.",
    intro: "I worked as the system analyst on a 48-hour sprint at Maxy Academy. Our team had to account for what happens to an order after checkout, including who earns a commission.",
    notes: [
      {
        title: "Following an order",
        body: "An affiliate sale involves a buyer, a payment provider and the people who referred the order. The commission rules depend on the role each person plays in that sale.",
      },
      {
        title: "Where the systems meet",
        body: "The team connected the Laravel store to Midtrans for payments and a Telegram bot for notifications. The application also includes a Filament admin panel for managing the store.",
      },
    ],
    tint: "#ebe9ef",
  }),
  project(7, {
    slug: "rumahaman",
    year: 2025,
    name: "RumahAman",
    kind: "Support services",
    category: "Apps",
    role: "Android development",
    stack: ["Kotlin", "Jetpack Compose", "Hilt", "Firebase", "Groq"],
    summary: "An Android app that helps people experiencing violence find support services.",
    intro: "RumahAman brings service recommendations and an AI chat into a single Android app. I worked in Kotlin and Jetpack Compose across 16 screens.",
    notes: [
      {
        title: "Finding support",
        body: "The app groups recommendations by four categories of violence and three types of service. A separate chat uses Llama through the Groq API.",
      },
      {
        title: "Behind the screens",
        body: "The Compose screens get their state from view models. Hilt supplies the repositories that handle data access, and Firebase Cloud Functions send push notifications.",
      },
    ],
    tint: "#efe8f0",
  }),
  project(8, {
    slug: "trajectoria",
    year: 2025,
    name: "Trajectoria",
    kind: "Learning app",
    category: "Apps",
    role: "Systems analysis",
    stack: ["Flutter", "Dart", "Firebase", "Firestore", "Gemini"],
    summary: "A learning app that uses Gemini to give students feedback on their submissions.",
    intro: "I was the system analyst for Trajectoria at SEVENT 9.0, a national software engineering competition. My part of the work began before the team wrote the Flutter app.",
    notes: [
      {
        title: "Mapping the learning path",
        body: "I drew the relationships between the data and mapped how the two user roles interact with the app. The learning material spans five levels, so the relationships mattered as much as the individual screens.",
      },
      {
        title: "A shared contract",
        body: "I documented the use cases, data flows and API contracts for the team. One of the flows connects a student’s submission to a Firebase function that calls Gemini for review.",
      },
    ],
    tint: "#edece8",
  }),
  project(9, {
    slug: "solarquiz",
    year: 2025,
    name: "SolarQuiz",
    kind: "Interactive 3D quiz",
    category: "Experiments",
    role: "Front-end development",
    stack: ["Three.js", "JavaScript", "HTML", "CSS"],
    summary: "Explore eight planets in 3D and test what you know about each one.",
    intro: "I built a solar system in a single HTML file. The planets double as the menu for a 40-question astronomy quiz.",
    notes: [
      {
        title: "Picking a moving planet",
        body: "All eight planets stay in orbit against a field of 3,000 stars. I used raycasting in Three.js to identify the planet under the pointer as it moves through the scene.",
      },
      {
        title: "Five questions per planet",
        body: "Each planet has five questions. The quiz shuffles the answers so players can revisit a planet without relying on where the right answer appeared last time.",
      },
    ],
    tint: "#e9e8f2",
  }),
];

export type WorkItem = (typeof work)[number];
export const featured = work.slice(0, 4);
