import { getProjects, getStrings, langs, pathFor, site, type Route } from './content';

export interface PageMeta {
  title: string;
  description: string;
  /** Absolute canonical URL. */
  url: string;
  alternates: { lang: string; url: string }[];
  type: 'website' | 'article' | 'profile';
  image: string;
  imageAlt: string;
  jsonLd?: object;
  noindex?: boolean;
}

const abs = (path: string) => site.url + path;

export function getMeta(route: Route): PageMeta {
  const t = getStrings(route.lang);
  const ogImage = abs('/og-image.png');
  const imageAlt = `${site.name}, ${t.hero.role}`;
  const alternates =
    route.page === 'notFound'
      ? []
      : [
          ...langs.map((lang) => ({ lang, url: abs(pathFor({ ...route, lang })) })),
          { lang: 'x-default', url: abs(pathFor({ ...route, lang: 'en' })) },
        ];
  const common = { url: abs(pathFor(route)), alternates, image: ogImage, imageAlt };

  switch (route.page) {
    case 'home':
      return {
        ...common,
        title: t.meta.homeTitle,
        description: t.meta.homeDescription,
        type: 'profile',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          jobTitle: t.hero.role,
          url: site.url,
          email: `mailto:${site.email}`,
          address: { '@type': 'PostalAddress', addressLocality: 'Oulu', addressCountry: 'FI' },
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'Oulu University of Applied Sciences' },
          knowsLanguage: ['en', 'fi', 'tr'],
          sameAs: [site.linkedin, site.github],
        },
      };
    case 'projects':
      return { ...common, title: t.meta.projectsTitle, description: t.meta.projectsDescription, type: 'website' };
    case 'project': {
      const p = getProjects(route.lang).find((x) => x.id === route.projectId)!;
      return {
        ...common,
        title: `${p.title}: ${p.tagline} · ${site.name}`,
        description: p.summary,
        type: 'article',
      };
    }
    default:
      return { ...common, title: t.meta.notFoundTitle, description: t.notFound.text, type: 'website', noindex: true };
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** HTML for the <head>, inserted at <!--head--> by the prerender script. */
export function renderHead(m: PageMeta, lang: string): string {
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    m.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${m.url}" />`,
    ...m.alternates.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.url}" />`),
    `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${m.url}" />`,
    `<meta property="og:locale" content="${lang === 'fi' ? 'fi_FI' : 'en_US'}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (m.jsonLd) tags.push(`<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`);
  return tags.join('\n    ');
}
