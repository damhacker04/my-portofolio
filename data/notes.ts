import { work, type ProjectSlug } from "./work";

type Note = {
  title: string;
  excerpt: string;
  topics: string[];
  opening: string;
  sections: { title: string; body: string }[];
  steps: [string, string, string];
  caption: string;
  mobileCaption?: string;
  quote?: { text: string; credit: string; language: string };
};

export const notes: Record<ProjectSlug, Note> = {
  tripaw: {
    title: "A 45-second limit for three AI providers",
    excerpt: "If the first request fails after 30 seconds, how much longer should a traveler wait? In Tripaw, the next two attempts share the 15 seconds left.",
    topics: ["Travel", "AI", "Laravel"],
    opening: "Someone planning a holiday makes one request for an itinerary. Behind the scenes, Tripaw might make three. I had 48 hours to build the planner, and one of the first decisions I had to make was when to give up on a slow response.",
    sections: [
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
    steps: ["Claude Sonnet", "Gemini Flash", "Groq"],
    caption: "The first successful response ends the search. A failed call passes only the remaining time to the next provider.",
    mobileCaption: "From the first choice of mood to a three-day sample itinerary in Bali.",
  },
  "ai-ceo-circle": {
    title: "How much room does a translation need?",
    excerpt: "A city skyline sits behind the opening lines of AI CEO Circle. What happens to the composition when those lines change language?",
    topics: ["Typography", "Localization", "Next.js"],
    opening: "The tallest building in the photograph sits just to the right of the headline. That gave me a useful boundary for the type. Every extra word could push the line into the bright part of the picture or send the application button further down the page.",
    sections: [
      {
        title: "Two languages in the same layout",
        body: "The two versions share a layout in Next.js. A heading that fits neatly in English can break across several lines in Indonesian, especially beside the application link in the navigation.",
      },
      {
        title: "Type over the skyline",
        body: "I used the darker side of the city photograph for the opening text. The orange in the italic headline appears again on the application button, so the two stand out against the navy background.",
      },
    ],
    steps: ["Program", "Qualification", "Apply"],
    caption: "The English navigation gives applicants a short path from the program description to the entry requirements and application.",
    mobileCaption: "The introduction, program and qualification pages use the same italic accent to emphasize a few words on each phone screen.",
  },
  "seni-religi": {
    title: "A group photo in two sizes",
    excerpt: "A small photo gives you a sense of the performance. Open it on a large screen and you might want to pick out a friend in the back row.",
    topics: ["Photography", "Responsive images", "Sanity"],
    opening: "On the UKM Seni Religi site, each arts group has a gallery. A visitor might scroll past a dozen photos and open just one. I wanted to save the largest files for that one tap.",
    sections: [
      {
        title: "Letting the browser choose",
        body: "I gave the browser six thumbnail widths, from 240 to 960 pixels. It picks a size based on the space the photo takes up and the screen’s pixel density. Sanity serves that version directly.",
      },
      {
        title: "Opening the full frame",
        body: "When someone taps a photo, the viewer requests a larger version of the same image. I kept the original proportions so everyone at the edges stays in the frame. Closing the viewer returns keyboard focus to the thumbnail.",
      },
    ],
    steps: ["Group profile", "Gallery thumbnail", "Enlarged photo"],
    caption: "Each group’s gallery uses the same source photo for the preview and the enlarged view.",
    mobileCaption: "The committee can update the text and photographs on these pages from Sanity.",
  },
  estara: {
    title: "Getting an album ready four photos at a time",
    excerpt: "In Estara, every picture in an album moves into place when it opens. What happens if one of the pictures is still loading?",
    topics: ["Photography", "Image loading", "GSAP"],
    opening: "A cover photo can look ready long before the rest of the album is. The moment someone selects that cover, I need all the pictures in the opening animation to be ready to draw.",
    sections: [
      {
        title: "Starting during the intro",
        body: "While the introduction plays, I start loading album photos in batches of four. I give those requests low priority so the browser can focus on the images already in view. The background work pauses between albums when the tab is hidden.",
      },
      {
        title: "Waiting for the right image",
        body: "A phone can pick a different image size from a laptop. I use the same size options for preloading and for the album, then wait for the browser to decode the images on the page. That last check tells me when the stack can start moving.",
      },
    ],
    steps: ["Select a cover", "Decode the photos", "Open the album"],
    caption: "The selected cover gives the opening animation its starting position.",
    mobileCaption: "On a phone, visitors can swipe through the covers and tap a photograph to look closer.",
  },
  maxy: {
    title: "Three views of the same review",
    excerpt: "An employee wants to check a score. A team lead needs to see whose review is still open. How should the same evaluation look to each of them?",
    topics: ["Dashboards", "Data modeling", "Laravel"],
    opening: "A score of 80 tells you very little on its own. Which goal did it belong to? How much does that goal count toward the final review? For a company with six departments, the answers also depend on whose work you’re looking at.",
    sections: [
      {
        title: "Who reviews whom",
        body: "I modeled the reporting structure around three roles. Staff, team leads and executives each have a different view of performance depending on where they sit in the organization.",
      },
      {
        title: "From individual goals to a report",
        body: "Each performance indicator carries its own weight in the final score. The application updates progress as evaluations come in and generates reports from those scores.",
      },
    ],
    steps: ["Individual goal", "Weighted score", "Review report"],
    caption: "Each goal contributes to the final review according to its assigned weight. A simple average would give every goal the same influence.",
    mobileCaption: "Sign-in, department progress and an individual report on mobile. The names and figures in this demo are fictional.",
  },
  saritama: {
    title: "When a WhatsApp link is enough",
    excerpt: "“Do you cover my area?” fits in a short message. Describing the damage to a building might take a photograph.",
    topics: ["Forms", "Local services", "Next.js"],
    opening: "Saritama was my first freelance client. The company handles pest control in eight cities, so a visitor could be looking for help with a completely different kind of building from the one in the first photograph.",
    sections: [
      {
        title: "Can they handle this job?",
        body: "I grouped the work into three service categories and built a gallery of six past projects. Visitors can check coverage in their city and read the warranty terms before getting in touch.",
      },
      {
        title: "Sending an inquiry",
        body: "A visitor with a quick question can open a WhatsApp conversation directly. For jobs that need a closer look, the contact form accepts a file alongside the message.",
      },
    ],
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
    sections: [
      {
        title: "Keeping the queue current",
        body: "The queue checks for changes every 30 seconds. Patients can keep their place in view while nurses and doctors work through the day’s appointments.",
      },
      {
        title: "After the consultation",
        body: "The pharmacy dashboard tracks medicine stock and the cashier can print a receipt. The six dashboards share a PostgreSQL database on Supabase, with 21 tables behind the different views.",
      },
    ],
    steps: ["Request queue", "Show position", "Wait 30 seconds"],
    caption: "The patient’s dashboard polls for an update every 30 seconds. Over a minute, that works out to two scheduled checks per open dashboard.",
    mobileCaption: "The clinic’s blue registration button takes new patients to the sign-up form. Returning patients can go straight to sign-in.",
  },
  tdr: {
    title: "Who earns a commission?",
    excerpt: "The buyer sees a checkout screen. Behind that order, the store also has to account for the person who referred the sale.",
    topics: ["E-commerce", "Payments", "Systems analysis"],
    opening: "Our team had 48 hours to put together a motorcycle parts store at Maxy Academy. As the system analyst, I had to trace a purchase from the referral through to payment and work out which roles had a stake in it.",
    sections: [
      {
        title: "Following an order",
        body: "An affiliate sale involves a buyer, a payment provider and the people who referred the order. The commission rules depend on the role each person plays in that sale.",
      },
      {
        title: "Where the systems meet",
        body: "The team connected the Laravel store to Midtrans for payments and a Telegram bot for notifications. The application also includes a Filament admin panel for managing the store.",
      },
    ],
    steps: ["Referral", "Order", "Commission"],
    caption: "To work out who earns a commission, follow an order back to the referral and the role of the person who made it.",
  },
  rumahaman: {
    title: "Finding the right kind of support",
    excerpt: "How RumahAman organizes support services by category and keeps its AI chat separate from those recommendations.",
    topics: ["Android", "Kotlin", "Jetpack Compose"],
    opening: "A person looking for support may already know which service they need. They might also have a question they want to ask first. Those are different starting points, and each has its own place in the Android app.",
    sections: [
      {
        title: "Finding support",
        body: "The app groups recommendations by four categories of violence and three types of service. A separate chat uses Llama through the Groq API.",
      },
      {
        title: "Behind the screens",
        body: "The Compose screens get their state from view models. Hilt supplies the repositories that handle data access, and Firebase Cloud Functions send push notifications.",
      },
    ],
    steps: ["Repository", "View model", "Compose screen"],
    caption: "The route from stored data to the interface. The view model prepares the state that the screen displays.",
  },
  trajectoria: {
    title: "Tracing a student’s submission",
    excerpt: "Before our team built the Flutter screens, I mapped what would happen between a student submitting work and receiving feedback.",
    topics: ["Education", "API design", "Firebase"],
    opening: "Submitting an assignment looks like a single action on a phone. In Trajectoria it connects a student, a particular point in a learning path and a review that comes back from Gemini. At SEVENT 9.0 my job was to describe those connections for the team.",
    sections: [
      {
        title: "Mapping the learning path",
        body: "I drew the relationships between the data and mapped how the two user roles interact with the app. The learning material spans five levels, so the relationships mattered as much as the individual screens.",
      },
      {
        title: "A shared contract",
        body: "I documented the use cases, data flows and API contracts for the team. One of the flows connects a student’s submission to a Firebase function that calls Gemini for review.",
      },
    ],
    steps: ["Student submission", "Cloud Function", "Gemini review"],
    caption: "A Firebase function handles the handoff between the student’s submission and Gemini’s review.",
  },
  solarquiz: {
    title: "Clicking a planet in orbit",
    excerpt: "A planet makes an unusual quiz button. It moves while you aim, and the pointer gives you a position on a flat screen.",
    topics: ["Three.js", "Interaction", "JavaScript"],
    opening: "Imagine trying to click Mars while it moves across a field of stars. A fixed button would drift away from the planet as soon as the next frame appeared. I wanted the planet itself to open its questions, wherever it happened to be in its orbit.",
    sections: [
      {
        title: "Picking a moving planet",
        body: "All eight planets stay in orbit against a field of 3,000 stars. I used raycasting in Three.js to identify the planet under the pointer as it moves through the scene.",
      },
      {
        title: "Five questions per planet",
        body: "Each planet has five questions. The quiz shuffles the answers so players can revisit a planet without relying on where the right answer appeared last time.",
      },
    ],
    steps: ["Pointer position", "Camera ray", "Planet hit"],
    caption: "A ray from the camera passes through the pointer position. The nearest planet it intersects is the one under the pointer.",
  },
};

export const articles = work.map(({ slug, name, kind, img, category, year }) => {
  const { title, excerpt, topics, opening, sections } = notes[slug];
  const words = [excerpt, opening, ...sections.map(({ title, body }) => `${title} ${body}`)]
    .join(" ").split(/\s+/).length;
  return { slug, name, kind, img, category, year, title, excerpt, topics, minutes: Math.ceil(words / 200) };
});

export type Article = (typeof articles)[number];
