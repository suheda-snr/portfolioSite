# suhedasener.com

Personal portfolio of Suheda Sener, Software & Systems Engineer in Oulu, Finland.
Live: https://www.suhedasener.com

Built with React, TypeScript and Vite. Every page is prerendered to static HTML,
in English (`/`) and Finnish (`/fi/`).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build and prerender into dist/
npm run check    # check the built pages
```

Requires Node 22.12 or newer.

## Edit content

- Text: `src/content/en.ts` and `src/content/fi.ts`
- Projects (order, stack, links, images): `src/content/projects.ts`
- Screenshots: `python scripts/optimize-images.py <folder>`, then add the name to
  the project's `images` list
- CV: replace `public/cv.pdf`

## Deploy

Netlify builds from `netlify.toml` and publishes `dist/`. Push a branch for a
deploy preview, merge to `main` to publish.
