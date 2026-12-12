import { Chips, Eyebrow, ProjectLinks, ProjectVisual } from '../components/bits';
import { ArrowLeft, ArrowRight } from '../components/Icons';
import { getProjects, getStrings, pathFor, type Lang } from '../content';

export function ProjectsPage({ lang }: { lang: Lang }) {
  const t = getStrings(lang);
  const projects = getProjects(lang);
  return (
    <div className="container page">
      <header className="page-head">
        <Eyebrow>{t.nav.work}</Eyebrow>
        <h1>{t.projectsPage.title}</h1>
        <p className="section-intro">{t.projectsPage.intro}</p>
      </header>
      <ul className="project-grid">
        {projects.map((p, i) => (
          <li key={p.id} className="project-card reveal">
            <ProjectVisual project={p} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 360px" priority={i < 2} t={t} />
            <div className="project-card-body">
              <p className="case-tagline">{p.tagline}</p>
              <h2 className="project-card-title">
                <a href={pathFor({ lang, page: 'project', projectId: p.id })} className="stretched">
                  {p.title}
                </a>
                {p.inProgress && <span className="badge">{t.work.inProgress}</span>}
              </h2>
              <p>{p.summary}</p>
              <Chips items={p.stack.slice(0, 5)} label={t.work.stack} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectPage({ lang, id }: { lang: Lang; id: string }) {
  const t = getStrings(lang);
  const projects = getProjects(lang);
  const index = projects.findIndex((p) => p.id === id);
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container page project-page" aria-labelledby="project-title">
      <a className="back-link" href={pathFor({ lang, page: 'projects' })}>
        <ArrowLeft width={18} height={18} />
        {t.detail.back}
      </a>
      <header className="project-head">
        <Eyebrow>{p.tagline}</Eyebrow>
        <h1 id="project-title">
          {p.title}
          {p.inProgress && <span className="badge">{t.work.inProgress}</span>}
        </h1>
        {p.context && <p className="case-context">{p.context}</p>}
        <p className="project-summary">{p.summary}</p>
      </header>

      <figure className="project-figure">
        <ProjectVisual project={p} sizes="(max-width: 1100px) 100vw, 1040px" priority t={t} />
      </figure>

      <div className="project-layout">
        <div className="project-main">
          {p.problem && (
            <section aria-labelledby="h-problem">
              <h2 id="h-problem">{t.work.problem}</h2>
              <p>{p.problem}</p>
            </section>
          )}
          <section aria-labelledby="h-built">
            <h2 id="h-built">{p.teamBuilt ? t.work.builtTeam : t.work.built}</h2>
            <ul className="built-list">
              {p.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
          {p.role && (
            <section aria-labelledby="h-role">
              <h2 id="h-role">{t.work.role}</h2>
              <ul className="built-list">
                {p.role.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </section>
          )}
          {p.result && (
            <section aria-labelledby="h-result">
              <h2 id="h-result">{t.work.result}</h2>
              <p className="case-result">{p.result}</p>
            </section>
          )}
          {p.images[1] && (
            <figure className="project-figure project-figure--second">
              <ProjectVisual project={p} index={1} sizes="(max-width: 900px) 100vw, 640px" t={t} />
            </figure>
          )}
        </div>
        <aside className="project-aside">
          <h2>{t.work.stack}</h2>
          <Chips items={p.stack} />
          {p.links.length > 0 && (
            <>
              <h2>{t.detail.links}</h2>
              <ProjectLinks project={p} t={t} />
            </>
          )}
        </aside>
      </div>

      <nav className="pager" aria-label={t.nav.projects}>
        <a href={pathFor({ lang, page: 'project', projectId: prev.id })} rel="prev">
          <span className="pager-label">
            <ArrowLeft width={16} height={16} />
            {t.detail.previous}
          </span>
          <span className="pager-title">{prev.title}</span>
        </a>
        <a href={pathFor({ lang, page: 'project', projectId: next.id })} rel="next" className="pager-next">
          <span className="pager-label">
            {t.detail.next}
            <ArrowRight width={16} height={16} />
          </span>
          <span className="pager-title">{next.title}</span>
        </a>
      </nav>
    </article>
  );
}
