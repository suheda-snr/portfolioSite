import { en, enProjects } from './en';
import { fi, fiProjects } from './fi';
import { projectBases } from './projects';
import type { Lang, Project, Strings } from './types';

export type { Lang, Project, ProjectLink, Strings } from './types';

export const site = {
  name: 'Suheda Sener',
  url: 'https://www.suhedasener.com',
  email: 'sener.suheda@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/suheda-sener',
  github: 'https://github.com/suheda-snr',
  repo: 'https://github.com/suheda-snr/portfolioSite',
  /** Put the PDF at public/cv.pdf. */
  cv: '/cv.pdf',
  cvFileName: 'Suheda_Sener_CV.pdf',
};

export const langs: Lang[] = ['en', 'fi'];

const strings: Record<Lang, Strings> = { en, fi };
const projectText = { en: enProjects, fi: fiProjects };

export function getStrings(lang: Lang): Strings {
  return strings[lang];
}

export function getProjects(lang: Lang): Project[] {
  return projectBases.map((base) => {
    const text = projectText[lang][base.id];
    if (!text) throw new Error(`Missing ${lang} text for project "${base.id}"`);
    return { ...base, ...text };
  });
}

/* ---------- URLs ---------- */

export type Page = 'home' | 'projects' | 'project' | 'notFound';

export interface Route {
  lang: Lang;
  page: Page;
  projectId?: string;
}

const prefix = (lang: Lang) => (lang === 'fi' ? '/fi' : '');

export function pathFor(route: Route): string {
  const p = prefix(route.lang);
  switch (route.page) {
    case 'home':
      return p + '/';
    case 'projects':
      return p + '/projects';
    case 'project':
      return `${p}/projects/${route.projectId}`;
    default:
      return p + '/404';
  }
}

export function parsePath(pathname: string): Route {
  let path = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  let lang: Lang = 'en';
  if (path === '/fi' || path.startsWith('/fi/')) {
    lang = 'fi';
    path = path.slice(3) || '/';
  }
  if (path === '/') return { lang, page: 'home' };
  if (path === '/projects') return { lang, page: 'projects' };
  const m = path.match(/^\/projects\/([\w-]+)$/);
  if (m && projectBases.some((p) => p.id === m[1])) return { lang, page: 'project', projectId: m[1] };
  return { lang, page: 'notFound' };
}

/** Every URL that is prerendered to its own HTML file. */
export function allRoutes(): Route[] {
  return langs.flatMap((lang) => [
    { lang, page: 'home' as const },
    { lang, page: 'projects' as const },
    ...projectBases.map((p) => ({ lang, page: 'project' as const, projectId: p.id })),
  ]);
}
