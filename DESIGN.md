---
name: Kaesar Adam Rafano — Portfolio
description: A typographic project index with screenshots of Kaesar's own work.
colors:
  paper: "#F2F2F0"
  surface: "#E5E5E2"
  ink: "#171717"
  muted: "#6B6B66"
  rule: "#D8D8D5"
  stone: "#BCBCB4"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "min(6.075vw, 148px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(26px, 2.5vw, 54px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.48
  label:
    fontFamily: "Geist, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.48
    letterSpacing: "0.05em"
---

# Kaesar Adam Rafano

The owner selected [Serhii Rohachov’s portfolio](https://serhiirohachov.com/) as the visual reference. The identity, location, work, photography, contact details and writing belong to Kaesar.

## Layout

Use the full width. Keep the KAR monogram at the left edge of the fixed header. The navigation includes Work, Notes, About, Partner and Contact, followed by a live Jakarta clock. A small dot marks the active section. On narrow screens a dark full-screen menu replaces the navigation.

The home page opens with a four-line uppercase introduction, a short personal paragraph on the right and a ruled list of four projects. Align the number, brace, project name, role and screenshot across all rows. Show the summary and enlarge the screenshot on hover. Keep the summary visible on small screens. The full Work index uses a more compact list and a floating screenshot. Notes shares its filters.

Work groups completed projects and work in progress. Case studies keep project facts in view beside a vertical gallery, followed by phone screens when available, the project story and a related note. Notes pairs a featured story with a three-column index. Articles use a centered title, a narrow reading column and captioned figures. About carries the portrait, project outcomes, experience, toolkit and CV. Partner uses a charcoal spread with a tilted grid of project screens. Contact pairs a large title with a plain underlined form. Both forms open an email draft for review and offer a copyable fallback.

## Color and motion

Use the locally served Geist family throughout the interface. Reserve monospace for the small game display. Light is the initial theme. Project screenshots supply most of the color. Use individual pale tints only while inspecting a project. Use the footer switch for the dark palette.

On desktop the footer pairs a playable keyboard game with a large contact link. On mobile use the contact link alone above the page credits. Preserve keyboard access, reduced motion and readable text on both themes.

The opening expands KAR into Kaesar Adam Rafano and parts two black panels once per tab session. Section links reveal the destination name from the click position. A visible project preview moves to the first screenshot instead. Keep native browsing behavior for modifier clicks, same-page links, downloads and external URLs. Skip these transitions when the visitor requests reduced motion.

## Implementation

Global styles live in `app/globals.css`. Page-specific rules live alongside their routes or components. `data/work.ts` orders projects and adds summaries and notes to the images and URLs in `data/index.ts`. The home page uses the first four entries. Review the headline and excerpt for each note in `app/notes/articles.ts` when changing the list.

Store additional captures in `public/screens` and update `data/galleries.ts` with captions. Keep desktop and phone captures separate. Use an empty array when the corresponding screens are unavailable. Project stories live in `data/cases.ts`. Navigation and intro behavior live in `components/Motion.tsx`, `components/navigationMotion.ts` and `app/motion.css`.
