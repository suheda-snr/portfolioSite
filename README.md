# suhedasener.com

Personal portfolio of Suheda Sener, Software & Systems Engineer in Oulu, Finland.
Live: https://www.suhedasener.com

React + TypeScript components, built with Vite and **prerendered to static HTML**
at build time, so every page (English at `/`, Finnish at `/fi/`) is real HTML for
search engines, LinkedIn previews and recruiters' tools. Visitors download about
2 KB of JavaScript (theme toggle and copy-email button).

## Commands

```bash
npm install
npm run dev       # local dev server at http://localhost:5173 (renders in the browser)
npm run build     # typecheck, build, and prerender every page into dist/
npm run check     # verify dist/ has real text, unique titles and meta tags
npm run preview   # serve dist/ at http://localhost:4173
```

Requires Node 22.12 or newer.

## Editing content

All text lives in `src/content/`:

| File | What's in it |
| --- | --- |
| `en.ts`, `fi.ts` | All page text, experience, skills, and per-project text, per language |
| `projects.ts` | Project order, stack, links and screenshot keys (same in both languages) |
| `index.ts` | Email, LinkedIn, GitHub and CV file name |

Search for `TODO(Suheda)` to find content that still needs input.

**Screenshots:** put PNG/JPG files in a folder and run
`python scripts/optimize-images.py <folder>` (needs Pillow). It writes resized WebP
files to `src/assets/projects/` and records their sizes. Then add the file name
(without extension) to the project's `images` list in `projects.ts`.

**CV:** replace `public/cv.pdf`. It downloads as `Suheda_Sener_CV.pdf`.

## How it's built

- `src/entry-server.tsx` renders a route to HTML; `scripts/prerender.mjs` writes
  `dist/<route>/index.html` for every route, plus `404.html` and `sitemap.xml`.
- `src/meta.ts` builds each page's title, description, canonical/hreflang links,
  Open Graph tags and JSON-LD.
- `src/enhance.ts` is the only client script.
- Styles: `src/styles/tokens.css` (colors, type scale, spacing, light and dark),
  `base.css` (shared components), `sections.css` (page sections).

## Deploying

Netlify builds with `npm ci && npm run build` and publishes `dist/` (see `netlify.toml`).
