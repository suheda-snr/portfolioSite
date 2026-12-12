export type Lang = 'en' | 'fi';

export interface ProjectLink {
  type: 'github' | 'live' | 'demo';
  url: string;
}

/** Facts that are the same in every language. */
export interface ProjectBase {
  id: string;
  title: string;
  stack: string[];
  links: ProjectLink[];
  /** Keys in src/assets/projects/manifest.json, first one is the cover. */
  images: string[];
  /** Shown as a full case study on the home page. */
  featured?: boolean;
  inProgress?: boolean;
}

/** Text that is translated. Optional fields are hidden when missing. */
export interface ProjectText {
  tagline: string;
  context?: string;
  summary: string;
  /** Optional: leave out when there's no separate problem statement. */
  problem?: string;
  built: string[];
  /** True when `built` lists what the whole team built (changes the heading). */
  teamBuilt?: boolean;
  role?: string[];
  result?: string;
}

export type Project = ProjectBase & ProjectText;

export interface Job {
  role: string;
  company: string;
  period: string;
  /** Machine-readable start/end, used for <time> elements. */
  start: string;
  end: string;
  description: string;
  tags: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Strings {
  meta: {
    homeTitle: string;
    homeDescription: string;
    projectsTitle: string;
    projectsDescription: string;
    notFoundTitle: string;
  };
  nav: { work: string; experience: string; skills: string; contact: string; projects: string; mainLabel: string; menu: string };
  skipLink: string;
  theme: { toDark: string; toLight: string };
  langSwitch: { label: string; other: string; otherShort: string };
  cv: string;
  hero: { hello: string; role: string; lead: string; status: string; sayHello: string; avatarAlt: string };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    educationLabel: string;
    degree: string;
    school: string;
    graduation: string;
    gpa: string;
    basedLabel: string;
    based: string;
    languagesLabel: string;
    languages: { name: string; level: string }[];
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    problem: string;
    built: string;
    builtTeam: string;
    stack: string;
    result: string;
    role: string;
    readMore: string;
    moreTitle: string;
    allProjects: string;
    inProgress: string;
  };
  experience: { eyebrow: string; title: string; jobs: Job[] };
  skills: { eyebrow: string; title: string; groups: SkillGroup[] };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    emailLabel: string;
    copy: string;
    copied: string;
    linkedin: string;
    github: string;
  };
  projectsPage: { title: string; intro: string };
  detail: { back: string; links: string; linkLabels: Record<ProjectLink['type'], string>; next: string; previous: string; screenshot: string };
  notFound: { title: string; text: string; home: string };
  footer: { built: string; source: string };
}
