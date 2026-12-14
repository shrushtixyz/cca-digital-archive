# Interaction Through Us | CCA IxD Digital Archive

A digital archive for the Interaction Design program at California College of the Arts, proposed by **Shrushti Chavan** for *Telling Stories*, Fall 2026.

## Pages

- **Home**: pixel gradient hero, program history, and a letter
- **Gallery**: student work, newest first, filtered by year
- **Alumni**: profiles and class lists
- **Sticky Notes**: notes to the people who shaped IxD
- **Contribute**: add work or memories to the archive

## Develop

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build     # type check + production build into dist/
npm run preview   # serve dist/ locally
```

`dist/` is a static site. Deploy it to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages). Build command `npm run build`, output directory `dist`.

## Editing content

- Gallery entries: `src/data/archive.ts` (images in `public/works/`)
- Alumni: `src/data/alumni.ts` (photos in `public/alumni/`)
- Sticky notes: `src/data/notes.ts`

Contributed entries and sticky notes are stored only in the browser session. There is no backend yet.
