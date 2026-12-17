import type { ProjectSlug } from "./work";

type CaseStudy = {
  cover: string;
  challenge: string;
  approach: string;
  result: string;
};

export const cases: Record<ProjectSlug, CaseStudy> = {
  tripaw: {
    cover: "Trip planner landing page",
    challenge: "A traveler can usually describe the trip they want in a few words. Turning that into an itinerary gets tricky when the AI service takes too long to respond.",
    approach: "I used short descriptions to help travelers pick a mood. Behind the form, Claude, Gemini and Groq share a 45-second time limit. If one fails, the next gets whatever time remains.",
    result: "The planner can try another model without making the traveler start over. I also logged response times and flagged database queries over 800 milliseconds so I could trace a slow request.",
  },
  "ai-ceo-circle": {
    cover: "Program introduction and application link",
    challenge: "An executive visiting the site needs to understand the program and find the application quickly. The Indonesian text takes more space than the English version in a narrow header.",
    approach: "I built a shared layout for both languages in Next.js. I placed the introduction over the darker side of the skyline and used the same orange accent for the headline and application link.",
    result: "Visitors can review the mentoring program, check the entry requirements and find the application in either language.",
  },
  "seni-religi": {
    cover: "UKM Seni Religi at Brawijaya University",
    challenge: "A student looking for a group to join wants to see what its members do. The committee also needs to keep the site current as events pass and new members take over.",
    approach: "I connected the group profiles, galleries and activity pages to Sanity. Editors can publish a story with photos and give each group its own page to share.",
    result: "The site is live on the university’s domain. The committee can publish a new event or record a competition result without waiting for a developer to update the site.",
  },
  estara: {
    cover: "Estara’s interactive gallery of graduation album covers",
    challenge: "A single cover opens into a stack of photographs. If the animation starts while the browser is still loading the pictures, visitors see empty frames move across the screen.",
    approach: "I prepared the photos in small batches and checked that the browser could display them before starting the transition. GSAP moves each picture into position when the layout changes.",
    result: "The staging site lets visitors open an album from the gallery, compare photographs in a grid and zoom in on a portrait. Closing the portrait takes them back to its place in the album.",
  },
  maxy: {
    cover: "Sign-in for MAXY Performance",
    challenge: "A team lead needs to check several reviews at once. An employee needs to know how individual goals affect their own score. Both views have to agree.",
    approach: "I mapped the reporting structure in Laravel and gave staff, team leads and executives separate views. Each performance indicator has a weight that determines its share of the final score.",
    result: "As evaluations come in, progress updates and reports draw from the same scores across all six departments.",
  },
  saritama: {
    cover: "Pest control services homepage",
    challenge: "Before asking for a quote, a customer needs to know whether the company serves their city and has handled a similar problem.",
    approach: "I grouped the services into three categories and paired them with six past projects. I added coverage details, warranty terms and two ways to get in touch.",
    result: "Visitors can check coverage across eight cities, ask a quick question on WhatsApp or attach a file to a more detailed inquiry.",
  },
  klinik: {
    cover: "Clinic management interface",
    challenge: "A patient’s place in the queue changes while staff are busy with other visits. The same visit later needs a pharmacy record and a receipt.",
    approach: "I connected the six dashboards to one PostgreSQL database through Supabase. The queue checks for changes every 30 seconds, while the pharmacy and cashier each have their own tools.",
    result: "Patients can follow the queue as it moves. After a consultation, the pharmacist can check stock and the cashier can print a receipt.",
  },
  tdr: {
    cover: "Motorcycle parts storefront",
    challenge: "A paid order can involve several people. The store needs to track who referred the sale and which commission rules apply to each role.",
    approach: "As the analyst, I traced how an order moves between the buyer, the affiliate and the payment provider. Our team connected the Laravel store to Midtrans and Telegram.",
    result: "The store tracks payments and calculates commissions by affiliate role. Staff can manage the store in Filament and receive updates through Telegram.",
  },
  rumahaman: {
    cover: "Android app overview",
    challenge: "Someone looking for help may know what happened to them without knowing which type of service to look for.",
    approach: "I organized recommendations around four categories of violence and three types of support. The Android interface keeps browsing services separate from the optional AI chat.",
    result: "People can explore relevant services directly or open a conversation in the app. The 16 screens share a Kotlin data layer and use Firebase for notifications.",
  },
  trajectoria: {
    cover: "Sign-in and registration screens",
    challenge: "The team needed a clear account of how two user roles would work through five levels of learning material, from finding a task to getting feedback.",
    approach: "I mapped the data relationships, described each use case and wrote the API contracts. For a submission, I traced the path from the Flutter app to a Firebase function that requests a review from Gemini.",
    result: "The team had a shared specification for the app’s screens and services. Students can submit their work and receive feedback through that flow.",
  },
  solarquiz: {
    cover: "Interactive solar system",
    challenge: "The quiz starts when a player picks a planet. Each planet keeps moving, so a fixed click target would fall out of step with its orbit.",
    approach: "I used raycasting in Three.js to work out which planet is under the pointer. Each planet opens its own set of questions, with the answers shuffled each time.",
    result: "Players can explore eight planets and answer five questions on each. The whole scene and all 40 questions run from a single HTML file.",
  },
};
