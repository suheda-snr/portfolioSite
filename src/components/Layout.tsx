import type { ReactNode } from 'react';
import { getStrings, pathFor, site, type Lang, type Route } from '../content';
import { Close, GitHub, Heart, LinkedIn, Mail, Menu, Moon, Sun } from './Icons';

function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'fi' : 'en';
}

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const t = getStrings(route.lang);
  const home = pathFor({ lang: route.lang, page: 'home' });
  // On the home page, section links are plain anchors; elsewhere they go back to home.
  const anchor = (id: string) => (route.page === 'home' ? `#${id}` : `${home}#${id}`);
  const alt = otherLang(route.lang);
  const altRoute: Route = route.page === 'notFound' ? { lang: alt, page: 'home' } : { ...route, lang: alt };
  const projectsPath = pathFor({ lang: route.lang, page: 'projects' });

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipLink}
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href={home}>
            <Heart className="brand-heart" width={16} height={16} />
            {site.name}
          </a>
          {/* Shown on small screens only when JavaScript runs; without JS the nav stays visible. */}
          <button
            type="button"
            className="icon-btn menu-toggle"
            data-menu-toggle=""
            aria-controls="site-nav"
            aria-expanded="false"
            aria-label={t.nav.menu}
          >
            <Menu className="icon-menu" />
            <Close className="icon-close" />
          </button>
          <nav className="site-nav" id="site-nav" aria-label={t.nav.mainLabel}>
            <ul>
              <li>
                <a href={anchor('work')}>{t.nav.work}</a>
              </li>
              <li>
                <a href={projectsPath} aria-current={route.page === 'projects' ? 'page' : undefined}>
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a href={anchor('experience')}>{t.nav.experience}</a>
              </li>
              <li>
                <a href={anchor('skills')}>{t.nav.skills}</a>
              </li>
              <li>
                <a href={anchor('contact')}>{t.nav.contact}</a>
              </li>
            </ul>
          </nav>
          <div className="header-actions">
            <a className="lang-switch" href={pathFor(altRoute)} hrefLang={alt} lang={alt}>
              <span className="visually-hidden">{t.langSwitch.other}</span>
              <span aria-hidden="true">{t.langSwitch.otherShort}</span>
            </a>
            <button
              type="button"
              className="icon-btn theme-toggle"
              data-theme-toggle=""
              data-label-dark={t.theme.toDark}
              data-label-light={t.theme.toLight}
              aria-label={t.theme.toDark}
            >
              <Moon className="icon-moon" />
              <Sun className="icon-sun" />
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {new Date().getFullYear()} {site.name} · {t.footer.built} ·{' '}
            <a href={site.repo} target="_blank" rel="noopener noreferrer">
              {t.footer.source}
            </a>
          </p>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${site.email}`} aria-label={`${t.contact.emailLabel}: ${site.email}`}>
                <Mail />
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t.contact.linkedin}>
                <LinkedIn />
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label={t.contact.github}>
                <GitHub />
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
