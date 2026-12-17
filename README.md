# Kaesar Adam Rafano

Personal portfolio built with Next.js App Router, React and TypeScript. The site includes project galleries, field notes, a CV, and two forms that open a draft in the visitor’s email app.

## Development

Use Node.js 24 LTS and npm. The tests use Node’s built-in TypeScript support.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The portfolio runs locally without API keys.

## Adding a project

1. Add a project with a unique, stable slug to `data/work.ts`. The first four completed projects appear on the home page. Omit unavailable website and source links.
2. Add the same slug to `data/cases.ts`, `data/galleries.ts` and `data/notes.ts`. TypeScript checks these keys against the project list. Note sections and captions belong with the note.
3. Store gallery images in `public/screens/`. Use the filename without the `.jpg` extension in the gallery and an empty array when a size has no screenshots.
4. Check the project and its note at `/work/<slug>` and `/notes/<slug>`, including navigation back to the index.

The filters on both indexes use `data/categories.ts`. Contact links and the CV path live in `data/profile.ts`. The About timeline uses `data/experience.ts`.

## Code organization

- `app/` contains routes, metadata, page layouts and route-specific controls.
- `components/` contains shared UI. The navigation hook manages routing and cancellation. The animation functions control timing and rendering.
- `lib/` contains framework-independent logic for email drafts, circular navigation and the Trail game. The React components handle input, timers, storage and browser APIs.

## Search and indexing

The production origin in `lib/seo.ts` drives canonical URLs, the sitemap and the profile’s structured data. The sitemap includes the navigation pages, all work entries and all published notes. The home and About pages describe the same person using a shared identifier.

The homepage publishes the Google Search Console HTML verification tag for the URL-prefix property `https://adamrafano.vercel.app/`. Keep this public value in `data/profile.ts` to retain verification. If you move the site or reuse the repository, replace it with your own tag’s `content` value or override it with `GOOGLE_SITE_VERIFICATION` at build time. Submit `sitemap.xml` in the property’s Sitemaps report.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Check the layouts at desktop and phone widths after UI changes. Exercise filters, the screenshot viewer, mobile navigation, keyboard focus and reduced motion. See [DESIGN.md](DESIGN.md) for the visual conventions.
