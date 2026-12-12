import avatar320 from '../assets/avatar-320.webp';
import avatar500 from '../assets/avatar-500.webp';
import { Chips, MoreLink, ProjectVisual, SectionHead } from '../components/bits';
import { Download, GitHub, Heart, LinkedIn, Mail } from '../components/Icons';
import { getProjects, getStrings, pathFor, site, type Lang, type Project, type Strings } from '../content';

export function Home({ lang }: { lang: Lang }) {
  const t = getStrings(lang);
  const projects = getProjects(lang);
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <Hero t={t} />
      <About t={t} />

      <section className="section" aria-labelledby="work-title" id="work">
        <div className="container">
          <SectionHead id="work-title" eyebrow={t.work.eyebrow} title={t.work.title} intro={t.work.intro} />
          <div className="case-studies">
            {featured.map((p, i) => (
              <CaseStudy key={p.id} project={p} lang={lang} t={t} flip={i % 2 === 1} />
            ))}
          </div>

          <h3 className="sub-head">{t.work.moreTitle}</h3>
          <ul className="mini-projects">
            {others.map((p) => (
              <li key={p.id} className="mini-project reveal">
                <a href={pathFor({ lang, page: 'project', projectId: p.id })} className="mini-link">
                  <span className="mini-title">
                    {p.title}
                    {p.inProgress && <span className="badge">{t.work.inProgress}</span>}
                  </span>
                  <span className="mini-tagline">{p.tagline}</span>
                </a>
                <p>{p.summary}</p>
                <Chips items={p.stack.slice(0, 4)} label={t.work.stack} />
              </li>
            ))}
          </ul>
          <MoreLink href={pathFor({ lang, page: 'projects' })}>{t.work.allProjects}</MoreLink>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="experience-title" id="experience">
        <div className="container">
          <SectionHead id="experience-title" eyebrow={t.experience.eyebrow} title={t.experience.title} />
          <ol className="timeline">
            {t.experience.jobs.map((job) => (
              <li key={job.company} className="job reveal">
                <p className="job-period">
                  <time dateTime={job.start}>{job.period.split('–')[0].trim()}</time> –{' '}
                  <time dateTime={job.end}>{job.period.split('–')[1].trim()}</time>
                </p>
                <div className="job-body">
                  <h3 className="job-role">
                    {job.role} <span className="job-company">· {job.company}</span>
                  </h3>
                  <p>{job.description}</p>
                  <Chips items={job.tags} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title" id="skills">
        <div className="container">
          <SectionHead id="skills-title" eyebrow={t.skills.eyebrow} title={t.skills.title} />
          <div className="skill-groups">
            {t.skills.groups.map((g) => (
              <div key={g.title} className="skill-group reveal">
                <h3>{g.title}</h3>
                <Chips items={g.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact t={t} />
    </>
  );
}

function Hero({ t }: { t: Strings }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1 id="hero-title">
            <span className="hero-hello">{t.hero.hello}</span>
            <span className="hero-name">{site.name}</span>
            <span className="hero-role">{t.hero.role}</span>
          </h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {t.hero.status}
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={site.cv} download={site.cvFileName}>
              <Download />
              {t.cv}
            </a>
            <a className="btn btn--soft" href="#contact">
              <Heart width={18} height={18} />
              {t.hero.sayHello}
            </a>
          </div>
        </div>
        <div className="avatar">
          <div className="avatar-blob" aria-hidden="true" />
          <img
            className="avatar-img"
            src={avatar500}
            srcSet={`${avatar320} 320w, ${avatar500} 500w`}
            sizes="(max-width: 760px) 280px, 380px"
            width={500}
            height={500}
            alt={t.hero.avatarAlt}
            fetchPriority="high"
          />
          <Heart className="avatar-heart h1" aria-hidden="true" />
          <Heart className="avatar-heart h2" aria-hidden="true" />
          <Heart className="avatar-heart h3" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function About({ t }: { t: Strings }) {
  const a = t.about;
  return (
    <section className="section" aria-labelledby="about-title" id="about">
      <div className="container about-grid">
        <div className="about-text">
          <SectionHead id="about-title" eyebrow={a.eyebrow} title={a.title} />
          {a.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="facts reveal">
          <div>
            <dt>{a.educationLabel}</dt>
            <dd>
              <strong>{a.degree}</strong>
              <br />
              {a.school}
              <br />
              {a.graduation} · {a.gpa}
            </dd>
          </div>
          <div>
            <dt>{a.basedLabel}</dt>
            <dd>{a.based}</dd>
          </div>
          <div>
            <dt>{a.languagesLabel}</dt>
            <dd>
              <ul className="lang-list">
                {a.languages.map((l) => (
                  <li key={l.name}>
                    <strong>{l.name}</strong> <span className="muted">{l.level}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function CaseStudy({ project: p, lang, t, flip }: { project: Project; lang: Lang; t: Strings; flip: boolean }) {
  const href = pathFor({ lang, page: 'project', projectId: p.id });
  return (
    <article className={`case reveal${flip ? ' case--flip' : ''}`} aria-labelledby={`case-${p.id}`}>
      <a className="case-visual" href={href} tabIndex={-1} aria-hidden="true">
        <ProjectVisual project={p} sizes="(max-width: 900px) 100vw, 560px" t={t} />
      </a>
      <div className="case-body">
        <p className="case-tagline">{p.tagline}</p>
        <h3 id={`case-${p.id}`} className="case-title">
          <a href={href}>{p.title}</a>
        </h3>
        {p.context && <p className="case-context">{p.context}</p>}
        <dl className="case-fields">
          {p.problem && (
            <div>
              <dt>{t.work.problem}</dt>
              <dd>{p.problem}</dd>
            </div>
          )}
          <div>
            <dt>{p.teamBuilt ? t.work.builtTeam : t.work.built}</dt>
            <dd>
              <ul className="built-list">
                {p.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>{t.work.stack}</dt>
            <dd>
              <Chips items={p.stack} />
            </dd>
          </div>
          {p.result && (
            <div>
              <dt>{t.work.result}</dt>
              <dd className="case-result">{p.result}</dd>
            </div>
          )}
        </dl>
        <MoreLink href={href}>
          {t.work.readMore}
          <span className="visually-hidden">: {p.title}</span>
        </MoreLink>
      </div>
    </article>
  );
}

function Contact({ t }: { t: Strings }) {
  const c = t.contact;
  return (
    <section className="section" aria-labelledby="contact-title" id="contact">
      <div className="container">
        <div className="contact-card">
          <div className="contact-text">
            <SectionHead id="contact-title" eyebrow={c.eyebrow} title={c.title} />
            <p>{c.text}</p>
          </div>
          <div className="contact-actions">
            <div className="email-row">
              <Mail className="email-icon" />
              <a className="email" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <button
                type="button"
                className="btn btn--small btn--ghost"
                data-copy={site.email}
                data-copied-label={c.copied}
                aria-label={`${c.copy} ${c.emailLabel.toLowerCase()}`}
              >
                <span data-copy-text="">{c.copy}</span>
              </button>
            </div>
            <div className="btn-row">
              <a className="btn btn--primary" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedIn />
                {c.linkedin}
              </a>
              <a className="btn btn--ghost" href={site.github} target="_blank" rel="noopener noreferrer">
                <GitHub />
                {c.github}
              </a>
              <a className="btn btn--soft" href={site.cv} download={site.cvFileName}>
                <Download />
                {t.cv}
              </a>
            </div>
            <p className="copy-status" role="status" aria-live="polite" data-copy-status="" />
          </div>
        </div>
      </div>
    </section>
  );
}
