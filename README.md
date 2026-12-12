# suhedasener.com

Personal portfolio of Suheda Sener, Software & Systems Engineer in Oulu, Finland.
Live: https://www.suhedasener.com

React + TypeScript components, built with Vite and **prerendered to static HTML**
at build time. Every page is real HTML for search engines, LinkedIn previews and
recruiters' tools. Visitors download about 2 KB of JavaScript (theme toggle and
copy-email button), and the site works with JavaScript turned off.

## Pages

| English | Finnish | What it is |
| --- | --- | --- |
| `/` | `/fi/` | Home: hero, about, featured work, experience, skills, contact |
| `/projects/` | `/fi/projects/` | All projects |
| `/projects/<id>/` | `/fi/projects/<id>/` | One page per project |

Projects, in site order: Argus, HELIOS (both featured on the home page),
Privacy Inspector, X-it, NordFlix, Duunitori Job Scraper, Tastopia, Daily Motivation
SMS, and this portfolio. That makes 22 pages plus `404.html` and `sitemap.xml`.

## Commands

```bash
npm install
npm run dev       # local dev server at http://localhost:5173 (renders in the browser)
npm run build     # typecheck, build, and prerender every page into dist/
npm run check     # verify dist/ has real text, unique titles and meta tags
npm run preview   # serve dist/ at http://localhost:4173
```

Requires Node 22.12 or newer. Run `npm run build && npm run check` before pushing.

## Editing content

All text lives in `src/content/`:

| File | What's in it |
| --- | --- |
| `en.ts`, `fi.ts` | All page text, experience, skills, and per-project text, per language |
| `projects.ts` | Project order, stack, links and screenshot keys (same in both languages) |
| `index.ts` | Email, LinkedIn, GitHub and CV file name |
| `types.ts` | The shape both languages must follow (TypeScript flags anything missing) |

Two markers in the code show what still needs your input:

- `TODO(Suheda)`: missing content (a screenshot or a working link).
- `CHECK(Suheda)`: text that is written but needs you to confirm it's accurate.

**Adding a project:** add an entry to `projects.ts` (its position sets the order),
then add text with the same `id` to both `enProjects` in `en.ts` and `fiProjects`
in `fi.ts`. The build creates its pages and sitemap entries automatically.

**Removing a project:** delete it from those three places, then delete its
images from `src/assets/projects/` and their entries in `manifest.json`.

**Screenshots:** put PNG/JPG files in a folder and run
`python scripts/optimize-images.py <folder>` (needs Pillow). It writes 640px and
1200px WebP files to `src/assets/projects/` and records their sizes in
`manifest.json`. Then add the file name (without extension) to the project's
`images` list in `projects.ts`. Projects without images show a drawn placeholder.

**CV:** replace `public/cv.pdf`. It downloads as `Suheda_Sener_CV.pdf`.

## How it's built

```
src/
  content/       text and project data (see above)
  pages/         Home, Projects (list and detail), NotFound
  components/    Layout (header, footer), shared bits, icons
  styles/        tokens.css (colors, type, spacing, light and dark),
                 base.css (shared components), sections.css (page sections)
  assets/        avatar and project screenshots (WebP)
  entry-server.tsx   renders one route to HTML
  meta.ts        title, description, canonical/hreflang, Open Graph, JSON-LD
  enhance.ts     the only client script
scripts/
  prerender.mjs     writes dist/<route>/index.html, 404.html and sitemap.xml
  check-build.mjs   sanity checks on dist/
  optimize-images.py
```

- Fonts (Bricolage Grotesque, Nunito Sans) are self-hosted through `@fontsource`.
- On screens narrower than 900px the nav collapses into a menu button
  (`enhance.ts`). Without JavaScript the nav stays visible as a scrollable row.
- Dark mode follows the system setting; the header toggle overrides it and is
  remembered in the browser.
- Animations are turned off for visitors who prefer reduced motion.

## Deploying

Netlify builds with `npm ci && npm run build` and publishes `dist/`
(see `netlify.toml`, which also sets cache and security headers).

1. Push the branch and open a pull request. Netlify posts a deploy preview link.
2. In the Netlify UI, check that the build settings are empty or match
   `netlify.toml` (UI settings can override the file).
3. Check the preview, then merge to `main` to publish.
4. After publishing, refresh the link preview in LinkedIn's Post Inspector and
   submit `https://www.suhedasener.com/sitemap.xml` in Google Search Console.
