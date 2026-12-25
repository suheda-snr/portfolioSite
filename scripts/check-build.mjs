// Sanity checks on the built site (run after `npm run build`):
// every page is real HTML with its own title, description, canonical and OG tags,
// and none of them is the old "You need to enable JavaScript" shell.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const failures = [];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return name.endsWith('.html') ? [p] : [];
  });
}

const expectations = {
  'index.html': ['Suheda Sener', 'Systems, Software &amp; Applied AI Engineer', 'Elisa Echo', 'Software Engineering Trainee', 'Argus', 'HELIOS', 'GPA 4.97 / 5', 'YKI'],
  'fi/index.html': ['Järjestelmä-, ohjelmisto- ja tekoälyinsinööri', 'Elisa Echo', 'Ohjelmistotekniikan harjoittelija', 'Oulun ammattikorkeakoulu'],
  'projects/index.html': ['NordFlix', 'Tastopia', 'Duunitori Job Scraper', 'Privacy Inspector'],
  'projects/privacy-inspector/index.html': ['What the team built', 'Google Gemini API'],
  'projects/helios/index.html': ['Qtathon 2025', 'MQTT'],
  'projects/elisa-echo/index.html': ['Since AI Hackathon 2026', 'What the team built', 'pgvector', 'github.com/suheda-snr/ElisaEcho'],
  'fi/projects/elisa-echo/index.html': ['Elisa-haasteen prototyyppi', 'Mitä tiimi rakensi'],
};

const titles = new Map();
for (const file of htmlFiles(dist)) {
  const rel = relative(dist, file).replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const fail = (msg) => failures.push(`${rel}: ${msg}`);

  if (/enable JavaScript to run this app/i.test(html)) fail('contains the JavaScript placeholder');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  if (!title) fail('missing <title>');
  else if (rel !== '404.html') {
    if (titles.has(title)) fail(`duplicate title (also ${titles.get(title)})`);
    titles.set(title, rel);
  }
  for (const tag of ['name="description"', 'property="og:title"', 'property="og:image"', 'property="og:description"']) {
    if (!html.includes(tag)) fail(`missing ${tag}`);
  }
  if (rel !== '404.html' && !html.includes('rel="canonical"')) fail('missing canonical link');
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  if (rel !== '404.html' && text.length < 400) fail(`only ${text.length} characters of text`);
  if (/<img(?![^>]*\balt=)[^>]*>/.test(html)) fail('an <img> has no alt attribute');
  for (const phrase of expectations[rel] ?? []) if (!html.includes(phrase)) fail(`missing text "${phrase}"`);
}

for (const f of ['sitemap.xml', 'robots.txt', 'og-image.png', '404.html']) {
  if (!existsSync(join(dist, f))) failures.push(`missing dist/${f}`);
}

if (failures.length) {
  console.error(`✗ ${failures.length} problem(s):\n  ` + failures.join('\n  '));
  process.exit(1);
}
console.log(`✓ ${titles.size + 1} HTML pages contain real content, unique titles and meta tags`);
