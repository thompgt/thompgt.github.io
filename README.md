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
| Experience, education, skills, coursework | `src/data/resume.ts` |
| Home page tech stack (categories, tools, logos) | `src/data/techstack.ts` |
| Projects (one Markdown file each) | `src/content/projects/` |
| Pages | `src/pages/` |
| Layout and components | `src/layouts/`, `src/components/` |
| Theme colors, fonts, animations | `src/styles/global.css` |
| Images and static files | `public/` |

To turn on the résumé download button in the Contact section, put the PDF in `public/`
(e.g. `public/resume.pdf`) and set `resumePdf: '/resume.pdf'` in `src/data/site.ts`.

To add a project, copy any file in `src/content/projects/`, edit the front matter
(`title`, `summary`, `tags`, `order`, optional `repo` / `demo` links) and the body.

## Deploying

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on
every push to `master`. In the repository settings, **Pages → Source** must be set
to **GitHub Actions**.

Old Jekyll URLs (`/cv/`, `/portfolio/...`, `/skills/`) redirect to their new pages;
see `redirects` in `astro.config.mjs`.
