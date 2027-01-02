# thompgt.github.io

Personal site for Thomas Pequegnot, built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com), deployed to GitHub Pages with GitHub Actions.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev       # dev server with hot reload at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Where things live

| What | Where |
| --- | --- |
| Name, bio, links, nav | `src/data/site.ts` |
| Experience, skills, interests | `src/data/resume.json` (checked by `src/data/resume.ts` on every build) |
| Résumé PDF (shown on `/resume`, linked from Contact) | `public/resume.pdf` |
| Home page tech stack (categories, tools, logos) | `src/data/techstack.ts` |
| Header and home page photos | `public/images/avatar.webp`, `public/images/portrait.webp` |
| Projects (one Markdown file each) | `src/content/projects/` |
| Project architecture diagrams (keyed by project file name) | `src/data/architecture.ts` |
| Pages | `src/pages/` |
| Layout and components | `src/layouts/`, `src/components/` |
| Theme colors, fonts, animations | `src/styles/global.css` |
| Images and static files | `public/` |

The `/resume` page shows the PDF set by `resumePdf` in `src/data/site.ts` in a zoomable
viewer (`src/components/PdfViewer.astro`, using PDF.js), and the Contact button downloads it.
To update the résumé, replace `public/resume.pdf` with a file of the same name; remove the
phone number first, since the file is public.

To add a project, copy any file in `src/content/projects/`, edit the front matter
(`title`, `summary`, `tags`, `order`, optional `repo` / `demo` links) and the body.
Optional fields build a richer page (see `f1-points-calculator.md`): `highlights` (bullets),
`screenshots`, `stack` (README-style badges), `stackLayers` (layer / tools table), and
`cover` + `coverCredit` for a photo behind the project card (shown in black and white until the card is hovered or focused).

## Deploying

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on
every push to `master`. In the repository settings, **Pages → Source** must be set
to **GitHub Actions**.

Old Jekyll URLs (`/cv/`, `/portfolio/...`, `/skills/`) redirect to their new pages;
see `redirects` in `astro.config.mjs`.
