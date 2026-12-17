import { work } from "@/data/work";

type Note = {
  title: string;
  excerpt: string;
  topics: string[];
  opening: string;
  steps: [string, string, string];
  caption: string;
  mobileCaption?: string;
  quote?: { text: string; credit: string; language: string };
};

export const notes: Record<string, Note> = {
  tripaw: {
    title: "A 45-second limit for three AI providers",
    excerpt: "If the first request fails after 30 seconds, how much longer should a traveler wait? In Tripaw, the next two attempts share the 15 seconds left.",
    topics: ["Travel", "AI", "Laravel"],
    opening: "Someone planning a holiday makes one request for an itinerary. Behind the scenes, Tripaw might make three. I had 48 hours to build the planner, and one of the first decisions I had to make was when to give up on a slow response.",
    steps: ["Claude Sonnet", "Gemini Flash", "Groq"],
    caption: "The first successful response ends the search. A failed call passes only the remaining time to the next provider.",
  },
  "ai-ceo-circle": {
    title: "How much room does a translation need?",
    excerpt: "A city skyline sits behind the opening lines of AI CEO Circle. What happens to the composition when those lines change language?",
    topics: ["Typography", "Localization", "Next.js"],
    opening: "The tallest building in the photograph sits just to the right of the headline. That gave me a useful boundary for the type. Every extra word could push the line into the bright part of the picture or send the application button further down the page.",
    steps: ["Program", "Qualification", "Apply"],
    caption: "The English navigation gives applicants a short path from the program description to the entry requirements and application.",
    mobileCaption: "The introduction, program and qualification pages use the same italic accent to emphasize a few words on each phone screen.",
  },
  maxy: {
    title: "Three views of the same review",
    excerpt: "An employee wants to check a score. A team lead needs to see whose review is still open. How should the same evaluation look to each of them?",
    topics: ["Dashboards", "Data modeling", "Laravel"],
    opening: "A score of 80 tells you very little on its own. Which goal did it belong to? How much does that goal count toward the final review? For a company with six departments, the answers also depend on whose work you’re looking at.",
    steps: ["Individual goal", "Weighted score", "Review report"],
    caption: "Each goal contributes to the final review according to its assigned weight. A simple average would give every goal the same influence.",
  },
  saritama: {
    title: "When a WhatsApp link is enough",
    excerpt: "“Do you cover my area?” fits in a short message. Describing the damage to a building might take a photograph.",
    topics: ["Forms", "Local services", "Next.js"],
    opening: "Saritama was my first freelance client. The company handles pest control in eight cities, so a visitor could be looking for help with a completely different kind of building from the one in the first photograph.",
    steps: ["Choose a service", "Check coverage", "Contact the team"],
    caption: "One route through the site for a visitor who already knows which service they need.",
    mobileCaption: "On a phone, the visitor can go from the home page to a service description and then straight to the consultation form.",
    quote: {
      text: "Ceritakan kondisi bangunan Anda.",
      language: "id",
      credit: "“Tell us about the condition of your building.” From Saritama’s contact page.",
    },
  },
  klinik: {
    title: "What changes while a patient waits?",
    excerpt: "At the clinic, a patient watches the queue move. For the staff, the same visit can involve a consultation, a stock check and a printed receipt.",
    topics: ["Healthcare", "Polling", "Supabase"],
    opening: "A doctor can call the next patient a second after the queue refreshes on someone’s phone. For the person watching the queue, that means a short stretch when the number on the screen lags behind what’s happening in the waiting room.",
    steps: ["Request queue", "Show position", "Wait 30 seconds"],
    caption: "The patient’s dashboard polls for an update every 30 seconds. Over a minute, that works out to two scheduled checks per open dashboard.",
    mobileCaption: "The clinic’s blue registration button takes new patients to the sign-up form. Returning patients can go straight to sign-in.",
  },
  tdr: {
    title: "Who earns a commission?",
    excerpt: "The buyer sees a checkout screen. Behind that order, the store also has to account for the person who referred the sale.",
    topics: ["E-commerce", "Payments", "Systems analysis"],
    opening: "Our team had 48 hours to put together a motorcycle parts store at Maxy Academy. As the system analyst, I had to trace a purchase from the referral through to payment and work out which roles had a stake in it.",
    steps: ["Referral", "Order", "Commission"],
    caption: "To work out who earns a commission, follow an order back to the referral and the role of the person who made it.",
  },
  rumahaman: {
    title: "Finding the right kind of support",
    excerpt: "How RumahAman organizes support services by category and keeps its AI chat separate from those recommendations.",
    topics: ["Android", "Kotlin", "Jetpack Compose"],
    opening: "A person looking for support may already know which service they need. They might also have a question they want to ask first. Those are different starting points, and each has its own place in the Android app.",
    steps: ["Repository", "View model", "Compose screen"],
    caption: "The route from stored data to the interface. The view model prepares the state that the screen displays.",
  },
  trajectoria: {
    title: "Tracing a student’s submission",
    excerpt: "Before our team built the Flutter screens, I mapped what would happen between a student submitting work and receiving feedback.",
    topics: ["Education", "API design", "Firebase"],
    opening: "Submitting an assignment looks like a single action on a phone. In Trajectoria it connects a student, a particular point in a learning path and a review that comes back from Gemini. At SEVENT 9.0 my job was to describe those connections for the team.",
    steps: ["Student submission", "Cloud Function", "Gemini review"],
    caption: "A Firebase function handles the handoff between the student’s submission and Gemini’s review.",
  },
  solarquiz: {
    title: "Clicking a planet in orbit",
    excerpt: "A planet makes an unusual quiz button. It moves while you aim, and the pointer gives you a position on a flat screen.",
    topics: ["Three.js", "Interaction", "JavaScript"],
    opening: "Imagine trying to click Mars while it moves across a field of stars. A fixed button would drift away from the planet as soon as the next frame appeared. I wanted the planet itself to open its questions, wherever it happened to be in its orbit.",
    steps: ["Pointer position", "Camera ray", "Planet hit"],
    caption: "A ray from the camera passes through the pointer position. The nearest planet it intersects is the one under the pointer.",
  },
};

export const articles = work.map(({ slug, name, img, category, year, notes: sections }) => {
  const { title, excerpt, topics, opening } = notes[slug];
  const words = [excerpt, opening, ...sections.map(({ title, body }) => `${title} ${body}`)]
    .join(" ").split(/\s+/).length;
  return { slug, name, img, category, year, title, excerpt, topics, minutes: Math.ceil(words / 200) };
});

export type Article = (typeof articles)[number];
