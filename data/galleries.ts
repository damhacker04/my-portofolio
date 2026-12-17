import type { ProjectSlug } from "./work";

export type Screen = { src: string; caption: string };
type Gallery = { desktop: Screen[]; mobile: Screen[] };

function screen(name: string, caption: string): Screen {
  return { src: `/screens/${name}.jpg`, caption };
}

// These are separate captures of actual pages at desktop and phone sizes.
// The lead screenshot is shared with the project index.
export const galleries: Record<ProjectSlug, Gallery> = {
  "ai-ceo-circle": {
    desktop: [
      screen("ceo-program", "The program overview pairs each outcome with a short description."),
      screen("ceo-ecosystem", "The two teams behind the leadership program."),
      screen("ceo-qualification", "Entry requirements and the questions applicants can use to check their fit."),
    ],
    mobile: [
      screen("ceo-home-mobile", "Opening headline over the city skyline"),
      screen("ceo-program-mobile", "Program outcomes on a narrow screen"),
      screen("ceo-ecosystem-mobile", "The teams behind the program"),
      screen("ceo-qualification-mobile", "Qualification checklist"),
    ],
  },
  saritama: {
    desktop: [
      screen("saritama-methods", "The termite control page lists treatment methods, building types and warranty coverage."),
      screen("saritama-buildings", "Past treatments across different types of buildings."),
      screen("saritama-terms", "The warranty page explains what happens after treatment."),
      screen("saritama-consultation", "The consultation page invites visitors to describe the problem."),
    ],
    mobile: [
      screen("saritama-home-mobile", "Homepage and consultation link"),
      screen("saritama-services-mobile", "Pest control services"),
      screen("saritama-projects-mobile", "Project documentation"),
      screen("saritama-warranty-mobile", "Warranty terms"),
      screen("saritama-contact-mobile", "Requesting a consultation"),
    ],
  },
  klinik: {
    desktop: [
      screen("klinik-services", "Patients can check how the queue, medical records and payments work before registering."),
      screen("klinik-register", "Registration for new patients."),
      screen("klinik-login", "Sign-in for returning users."),
    ],
    mobile: [
      screen("klinik-home-mobile", "Patient homepage"),
      screen("klinik-register-mobile", "New patient registration"),
      screen("klinik-login-mobile", "Patient sign-in"),
    ],
  },
  solarquiz: {
    desktop: [
      screen("solar-orbit", "The orbit view with controls for speed, rotation and light."),
      screen("solar-quiz", "Selecting a planet opens a question with four possible answers."),
    ],
    mobile: [],
  },
  tripaw: {
    desktop: [
      screen("tripaw-plan", "The planner starts with a choice of moods, from a quiet break to an outdoor adventure."),
      screen("tripaw-form", "Travel dates, departure city, destination and budget for a new itinerary."),
      screen("tripaw-catalog", "The hotel catalog filtered to Bali, with a nightly rate for each stay."),
      screen("tripaw-hotel", "A sample hotel listing with its facilities, location and room rates."),
      screen("tripaw-days", "A three-day sample itinerary for Bali, with times for each stop."),
    ],
    mobile: [
      screen("tripaw-home-mobile", "Tripaw homepage and planner"),
      screen("tripaw-plan-mobile", "Choosing the mood of a trip"),
      screen("tripaw-form-mobile", "Setting the dates and budget"),
      screen("tripaw-hotel-mobile", "Facilities at a sample hotel"),
      screen("tripaw-trip-mobile", "Overview of a sample trip to Bali"),
      screen("tripaw-days-mobile", "Three days of stops and travel times"),
    ],
  },
  "seni-religi": {
    desktop: [
      screen("senireligi-field", "The Banjari and Nasyid group shares photos from practice and performances."),
      screen("senireligi-about", "The organization’s introduction and a link to its committee."),
      screen("senireligi-banjari", "A dedicated page for the Banjari and Nasyid group."),
      screen("senireligi-archive", "Students can search the competition archive by event or participant."),
    ],
    mobile: [
      screen("senireligi-home-mobile", "The Seni Religi homepage at Brawijaya University"),
      screen("senireligi-about-mobile", "About the student organization"),
      screen("senireligi-banjari-mobile", "Introduction to Banjari and Nasyid"),
      screen("senireligi-archive-mobile", "Searching the competition archive"),
      screen("senireligi-field-mobile", "The group gallery on a phone"),
    ],
  },
  estara: {
    desktop: [
      screen("estara-album", "A graduation session in the magazine layout, with the album title beside the portraits."),
      screen("estara-grid", "The same album in grid view lets visitors compare all the photographs."),
      screen("estara-story", "A black-and-white portrait accompanies the studio’s introduction."),
    ],
    mobile: [
      screen("estara-home-mobile", "Swipeable graduation album covers"),
      screen("estara-album-mobile", "Opening a graduation album"),
      screen("estara-journey-mobile", "The studio’s story on a phone"),
      screen("estara-zoom-mobile", "A single portrait enlarged for close viewing"),
    ],
  },
  maxy: {
    desktop: [
      screen("maxy-overview", "Staff progress across six departments, shown with fictional employee data."),
      screen("maxy-targets", "Monthly targets and progress for each team lead."),
      screen("maxy-kpi", "Department performance indicators with target and actual values."),
      screen("maxy-report", "An individual workload report compares completed work with assigned targets."),
    ],
    mobile: [
      screen("maxy-login-mobile", "MAXY Performance sign-in"),
      screen("maxy-overview-mobile", "Staff progress with demo data"),
      screen("maxy-targets-mobile", "Monthly targets for team leads"),
      screen("maxy-kpi-mobile", "Department indicators and progress"),
      screen("maxy-report-mobile", "An individual workload report with demo data"),
    ],
  },
  tdr: { desktop: [], mobile: [] },
  rumahaman: { desktop: [], mobile: [] },
  trajectoria: { desktop: [], mobile: [] },
};
