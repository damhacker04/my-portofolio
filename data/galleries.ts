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
  tripaw: { desktop: [], mobile: [] },
  maxy: { desktop: [], mobile: [] },
  tdr: { desktop: [], mobile: [] },
  rumahaman: { desktop: [], mobile: [] },
  trajectoria: { desktop: [], mobile: [] },
};
