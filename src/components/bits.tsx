import type { ReactNode } from 'react';
import type { Project, ProjectLink, Strings } from '../content';
import { projectImage } from '../images';
import { ArrowRight, External, GitHub, Heart, Play } from './Icons';

/** Small rose label above a section heading, with a heart instead of a bullet. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <Heart className="eyebrow-heart" width={14} height={14} />
      {children}
    </p>
  );
}

export function SectionHead({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="section-head">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  );
}

export function Chips({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * A project screenshot, or a soft illustrated placeholder when there is none yet.
 * `priority` loads it eagerly (use for the first image on a page).
 */
/** Placeholder art: a sensor in a landscape (default). */
function SensorArt() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
      <path className="ph-hill2" d="M0 132c40-18 80-24 120-14s80 8 120-8 60-14 80-8v78H0z" />
      <path className="ph-hill" d="M0 150c50-12 90-10 140 0s100 8 180-12v42H0z" />
      <g className="ph-tree">
        <path d="M70 140l14-34 14 34z" />
        <path d="M92 142l11-27 11 27z" />
        <path d="M226 136l13-30 13 30z" />
      </g>
      <circle className="ph-node" cx="168" cy="92" r="6" />
      <path className="ph-wave" d="M154 78a20 20 0 0 1 28 0M147 70a30 30 0 0 1 42 0M140 62a40 40 0 0 1 56 0" />
    </svg>
  );
}

/** Placeholder art: a web page under a magnifying glass. */
function ScanArt() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
      <rect className="ph-hill2" x="88" y="56" width="150" height="104" rx="10" />
      <path className="ph-hill" d="M98 56h130a10 10 0 0 1 10 10v8H88v-8a10 10 0 0 1 10-10z" />
      <g className="ph-tree">
        <circle cx="100" cy="65" r="3" />
        <circle cx="110" cy="65" r="3" />
        <rect x="102" y="88" width="64" height="7" rx="3.5" />
        <rect x="102" y="104" width="96" height="7" rx="3.5" />
        <rect x="102" y="120" width="80" height="7" rx="3.5" />
        <rect x="102" y="136" width="52" height="7" rx="3.5" />
      </g>
      <circle className="ph-wave" cx="206" cy="112" r="22" />
      <path className="ph-wave" d="M222 128l18 18" strokeWidth="6" />
      <circle className="ph-node" cx="206" cy="112" r="5" />
    </svg>
  );
}

export function ProjectVisual({
  project,
  index = 0,
  sizes,
  priority = false,
  t,
}: {
  project: Project;
  index?: number;
  sizes: string;
  priority?: boolean;
  t: Strings;
}) {
  const key = project.images[index];
  const img = key ? projectImage(key) : undefined;
  if (!img) {
    return (
      <div className="visual visual--placeholder" aria-hidden="true">
        {project.id === 'privacy-inspector' ? <ScanArt /> : <SensorArt />}
        <span className="ph-title">{project.title}</span>
      </div>
    );
  }
  return (
    <img
      className="visual"
      src={img.src}
      srcSet={img.srcSet}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={`${t.detail.screenshot} ${project.title}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
    />
  );
}

const linkIcon: Record<ProjectLink['type'], typeof GitHub> = { github: GitHub, live: External, demo: Play };

export function ProjectLinks({ project, t }: { project: Project; t: Strings }) {
  if (!project.links.length) return null;
  // When there are two GitHub links (e.g. X-it), name them by repository so they differ.
  const githubCount = project.links.filter((l) => l.type === 'github').length;
  return (
    <ul className="link-list">
      {project.links.map((link) => {
        const Icon = linkIcon[link.type];
        const label =
          link.type === 'github' && githubCount > 1
            ? `${t.detail.linkLabels.github}: ${link.url.split('/').pop()}`
            : t.detail.linkLabels[link.type];
        return (
          <li key={link.url}>
            <a className="btn btn--ghost" href={link.url} target="_blank" rel="noopener noreferrer">
              <Icon />
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="more-link" href={href}>
      {children}
      <ArrowRight width={18} height={18} />
    </a>
  );
}
