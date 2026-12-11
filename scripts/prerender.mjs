// Writes a static HTML file for every route (EN + FI), a 404 page and sitemap.xml.
// Runs after `vite build` (client) and `vite build --ssr` (server entry).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const SITE = 'https://www.suhedasener.com';

const { render, allRoutes, pathFor } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');

// Images are imported by page components, so only the SSR build emitted them.
if (existsSync(join(ssrDir, 'assets'))) cpSync(join(ssrDir, 'assets'), join(dist, 'assets'), { recursive: true });

function page(route) {
  const { html, head } = render(route);
  return template
    .replace('<html lang="en">', `<html lang="${route.lang}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', html);
}

function write(path, contents) {
  const file = join(dist, path, 'index.html'); // "/projects" -> dist/projects/index.html
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents);
}

const routes = allRoutes();
for (const route of routes) write(pathFor(route), page(route));
writeFileSync(join(dist, '404.html'), page({ lang: 'en', page: 'notFound' }));

const urls = routes.map((r) => {
  const alts = ['en', 'fi']
    .map((lang) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${pathFor({ ...r, lang })}"/>`)
    .join('');
  return `  <url><loc>${SITE}${pathFor(r)}</loc>${alts}</url>`;
});
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages + 404.html + sitemap.xml`);
