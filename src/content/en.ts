import type { ProjectText, Strings } from './types';

export const en: Strings = {
  meta: {
    homeTitle: 'Suheda Sener · Software & Systems Engineer in Oulu',
    homeDescription:
      'IT engineering student in Oulu, Finland, building end-to-end systems: sensor data pipelines, real-time monitoring, ML anomaly detection, backends and user interfaces.',
    projectsTitle: 'Projects · Suheda Sener',
    projectsDescription:
      'Projects by Suheda Sener: Argus forest fire early warning, HELIOS telemetry monitoring, and full-stack, mobile and automation work.',
    notFoundTitle: 'Page not found · Suheda Sener',
  },
  nav: { work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact', projects: 'Projects', mainLabel: 'Main' },
  skipLink: 'Skip to content',
  theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  langSwitch: { label: 'Language', other: 'Suomeksi', otherShort: 'FI' },
  cv: 'Download CV',
  hero: {
    hello: 'Hei, I’m',
    role: 'Software & Systems Engineer',
    lead: 'I’m an IT engineering student in Oulu who builds end-to-end systems: sensor data pipelines, real-time monitoring, ML anomaly detection, and the backends and interfaces around them.',
    status: 'Open to junior roles · Oulu, Finland',
    sayHello: 'Say hello',
    avatarAlt: 'Illustration of Suheda waving',
  },
  about: {
    eyebrow: 'About',
    title: 'Sensors, data, models and the screens people use',
    paragraphs: [
      'I build systems from end to end: sensor nodes and data pipelines, real-time monitoring, machine-learning anomaly detection, and the backends and user interfaces that tie them together.',
      'I switched to IT from Metallurgical Engineering when I noticed I could spend hours solving problems and building tools without noticing the time pass. During my studies I also took part in a cross-university Erasmus+ project in the Netherlands.',
      'I’m looking for junior roles in software development, systems, test automation and integration in Finland.',
    ],
    educationLabel: 'Education',
    degree: 'B.Eng. in Information Technologies',
    school: 'Oulu University of Applied Sciences',
    graduation: 'Graduating May 2027',
    gpa: 'GPA 4.97 / 5',
    basedLabel: 'Based in',
    based: 'Oulu, Finland',
    languagesLabel: 'Languages',
    languages: [
      { name: 'English', level: 'fluent' },
      { name: 'Finnish', level: 'intermediate, B1' },
      { name: 'Turkish', level: 'native' },
    ],
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Systems I’ve built',
    intro: 'Two projects that show how I work across hardware, data, models and interfaces.',
    problem: 'Problem',
    built: 'What I built',
    stack: 'Stack',
    result: 'Result',
    role: 'My role',
    readMore: 'Read the case study',
    moreTitle: 'More projects',
    allProjects: 'See all projects with screenshots',
    inProgress: 'In progress',
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Where I’ve worked',
    jobs: [
      {
        role: 'Trainee',
        company: 'Haltian Oy',
        period: 'Feb 2026 – Apr 2026',
        start: '2026-02',
        end: '2026-04',
        description:
          'Diagnosed recurring Nextcloud backup failures by tracing root causes in the live production environment, and evaluated potential fixes with the team, weighing reliability and production impact.',
        tags: ['Nextcloud', 'Root-cause analysis', 'Production systems'],
      },
      {
        role: 'Full-Stack Developer',
        company: 'Wasala Oy',
        period: 'Jan 2026 – Apr 2026',
        start: '2026-01',
        end: '2026-04',
        description:
          'Built the Node.js/Express backend of Autotori, a vehicle listing aggregator: data ingestion, normalization and REST APIs. Implemented search, filtering and AI-assisted features in React/Vite, working in a Scrum team.',
        tags: ['Node.js', 'Express', 'REST APIs', 'React', 'Vite', 'Scrum'],
      },
      {
        role: 'Full-Stack Developer Intern',
        company: 'The Zimba Company Oy',
        period: 'Oct 2025 – Jan 2026',
        start: '2025-10',
        end: '2026-01',
        description:
          'Built features, including LLM-powered functionality, for cross-platform React Native apps in an agile team.',
        tags: ['React Native', 'LLM integration', 'Agile'],
      },
    ],
  },
  skills: {
    eyebrow: 'Skills',
    title: 'What I work with',
    groups: [
      { title: 'Systems & IoT', items: ['MQTT', 'ESP32', 'Real-time telemetry', 'Simulation', 'Linux', 'Wireshark'] },
      {
        title: 'Testing & DevOps',
        items: ['Automated & integration testing', 'Postman', 'Puppeteer', 'CI/CD', 'GitHub Actions', 'Git'],
      },
      { title: 'Programming', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'Kotlin'] },
      {
        title: 'Backend & Data',
        items: ['Node.js', 'Express', 'FastAPI', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB'],
      },
      { title: 'Frontend', items: ['React', 'React Native', 'Next.js', 'Qt/QML', 'Tailwind CSS', 'Figma'] },
      {
        title: 'Cloud & ML',
        items: ['Azure', 'Render', 'Cloudflare', 'Random Forest', 'Anomaly detection', 'LLM integration'],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Say hello',
    text: 'Hiring for a junior software, systems, test automation or integration role? Or just want to talk about a project? Send me an email or message me on LinkedIn.',
    emailLabel: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  projectsPage: {
    title: 'Projects',
    intro: 'From my bachelor’s thesis and a hackathon final to school, team and personal projects.',
  },
  detail: {
    back: 'All projects',
    links: 'Links',
    linkLabels: { github: 'Source on GitHub', live: 'Live site', demo: 'Demo video' },
    next: 'Next project',
    previous: 'Previous project',
    screenshot: 'Screenshot of',
  },
  notFound: {
    title: 'This page wandered off',
    text: 'The page you’re looking for doesn’t exist or has moved.',
    home: 'Back to the home page',
  },
  footer: { built: 'Built with React and Vite, prerendered to static HTML.', source: 'Source on GitHub' },
};

export const enProjects: Record<string, ProjectText> = {
  argus: {
    tagline: 'Forest fire early-warning system',
    context: 'Bachelor’s thesis, 2026 · co-authored with Seraj Shekh',
    summary:
      'Combines ESP32 sensor nodes with open environmental data, detects anomalies with a Random Forest model and explains alerts with an LLM.',
    problem:
      'Spot early signs of forest fire risk by combining readings from sensors on the ground with open environmental data, and turn what the system detects into alerts people can act on.',
    built: [
      'ESP32 sensor nodes and open data (EFFIS, FMI Open Data API) feeding a data pipeline',
      'A Random Forest anomaly detector on environmental time-series data',
      'A FastAPI and PostgreSQL backend',
      'A real-time monitoring dashboard',
      'LLM-assisted alert interpretation via the OpenAI API',
    ],
    // TODO(Suheda): add "My role" (which parts you built) and a "Result" (e.g. evaluation outcome).
  },
  helios: {
    tagline: 'Telemetry monitoring & simulation system',
    context: 'Qtathon 2025 · finalist',
    summary:
      'Real-time spacesuit telemetry over MQTT with automated safety alerts, plus a simulator that tests the alert logic without hardware.',
    problem:
      'Safety alerts for a spacesuit have to work every time, but you can’t wait for real hardware or real emergencies to test them.',
    built: [
      'Real-time spacesuit telemetry and vitals monitoring over MQTT',
      'Automated, multi-level safety alerts with audio notifications',
      'A simulator for sensor readings and emergency scenarios, used to verify the alert logic without hardware',
      'Mission planning and task tracking',
    ],
    role: [
      'Implemented telemetry processing, the simulator and the MQTT integration',
      'Built mission and task management and the alert handling',
      'Designed the QML/Qt UI components and visualizations',
    ],
    result: 'Finalist at Qtathon 2025: top 10 of about 200 teams.',
  },
  'x-it': {
    tagline: 'Escape room platform',
    context: 'Erasmus+ project with students from the Netherlands',
    summary:
      'A tablet check-in app and a social mobile app for escape rooms, with a simulator standing in for the room hardware.',
    problem:
      'Escape rooms need on-site check-in, live puzzle monitoring and booking management, and the team had to build it without the physical room hardware.',
    built: [
      'Tablet check-in app with QR ticket scanning',
      'Real-time puzzle and clue status, with the hardware simulated in Firebase',
      'Automatic session tracking and statistics (time, hints used, success or failure)',
      'Leaderboards and a social mobile app for players',
      'Company-side management for rooms, scheduling, profiles and subscriptions',
    ],
    role: [
      'Backend developer (part-time): features for games, players and bookings, keeping bookings valid and data consistent with the apps',
      'Implemented company registration, room management and scheduling',
      'Worked on the Firebase integration that simulates the hardware for the tablet app',
      'Helped set up the Docker containers',
    ],
  },
  nordflix: {
    tagline: 'Full-stack movie app',
    context: 'Advanced web applications course',
    summary:
      'Browse movies and series, write reviews, save favourites, join interest groups and see Finnish cinema showtimes.',
    problem:
      'Bring global movie data (TMDb) and Finnish cinema schedules (Finnkino) into one app with reviews, favourites and groups.',
    built: [
      'Movie and series browsing with details from the TMDb API',
      'Reviews, favourites and interest-based groups',
      'Showtimes in Finland from the Finnkino API, with caching for performance',
      'Automated unit and integration tests with Mocha',
    ],
    role: [
      'Developed full-stack features: frontend UI and backend APIs',
      'Integrated the TMDb and Finnkino APIs',
      'Wrote automated unit and integration tests in Mocha',
      'Handled deployment and performance optimization',
    ],
    result: 'Deployed and live on Azure.',
  },
  matchnplay: {
    tagline: 'Sports matchmaking platform',
    context: 'Personal project, in progress',
    summary: 'A backend for organising games, forming teams and chatting with other players.',
    problem: 'Players need an easy way to find games and teammates.',
    built: [
      'OTP-based sign-in with email verification (in progress)',
      'Game creation and team management',
      'Chat and feedback',
      'Dockerized backend and database, with Redis caching',
    ],
    role: [
      'Started the project on my own after noticing the need',
      'Designing the backend architecture and database schema',
      'Implementing authentication, game and team logic, and messaging',
    ],
  },
  'duunitori-scraper': {
    tagline: 'Job listing automation',
    context: 'Personal project',
    summary: 'A Puppeteer tool that collects job listings from Duunitori and saves them as JSON, on a daily schedule.',
    problem: 'Get Duunitori job listings as structured data, as if from an API, and keep them up to date automatically.',
    built: [
      'Puppeteer scripts that extract job title, company and details',
      'JSON export of the parsed data',
      'Robust selectors with fallbacks for when the page structure changes',
      'Daily runs with Windows Task Scheduler',
    ],
  },
  tastopia: {
    tagline: 'Recipe sharing web app',
    context: 'First web development school project · team of 4 · 6 weeks',
    summary: 'Share, search and rate recipes, with sign-in and a responsive UI.',
    problem: 'Give home cooks one place to share recipes, find new ones and rate each other’s.',
    built: [
      'Recipe sharing with descriptions and images',
      'Search by keyword or category, ratings and reviews',
      'JWT authentication with Express middleware',
      'A responsive UI for mobile and desktop',
    ],
    role: [
      'Designed the database schema with PostgreSQL and Sequelize',
      'Implemented backend APIs in Express for search and authentication',
      'Built the home, recipe details and search results pages',
    ],
    result: 'Grade 5/5.',
  },
  'twilio-motivation': {
    tagline: 'SMS automation',
    context: 'Personal project',
    summary: 'A Node.js tool that sends a daily motivational text message through the Twilio API.',
    problem: 'Send a different motivational message every day without doing it by hand.',
    built: [
      'Scheduled SMS delivery with node-cron',
      'Randomized daily quotes and a configurable recipient list',
      'Handling of Twilio API rate limits',
    ],
  },
  portfolio: {
    tagline: 'Personal website',
    summary: 'This site: bilingual, prerendered to static HTML so search engines and link previews see the real content.',
    problem:
      'A portfolio has to load fast, read well on a phone, work in English and Finnish, and show real content to recruiters’ tools and link previews.',
    built: [
      'React components rendered to static HTML at build time with Vite',
      'English and Finnish versions on their own URLs',
      'Light and dark themes, and motion that respects reduced-motion settings',
      'Per-page titles, descriptions and Open Graph tags, plus a sitemap',
    ],
  },
};
