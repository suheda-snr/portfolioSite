import type { ProjectText, Strings } from './types';

export const en: Strings = {
  meta: {
    homeTitle: 'Suheda Sener · Software & Systems Engineer in Oulu',
    homeDescription:
      'IT engineering student in Oulu, Finland, graduating in May 2027. Experience in software development, IT systems, testing and troubleshooting. Looking for junior roles and traineeships.',
    projectsTitle: 'Projects · Suheda Sener',
    projectsDescription:
      'Projects by Suheda Sener, from a bachelor’s thesis and a hackathon final to web, mobile, backend and automation projects.',
    notFoundTitle: 'Page not found · Suheda Sener',
  },
  nav: { work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact', projects: 'Projects', mainLabel: 'Main', menu: 'Menu' },
  skipLink: 'Skip to content',
  theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  langSwitch: { label: 'Language', other: 'Suomeksi', otherShort: 'FI' },
  cv: 'Download CV',
  hero: {
    hello: 'Hei, I’m',
    role: 'Software & Systems Engineer',
    lead: 'I’m studying IT engineering at OAMK in Oulu and will graduate in May 2027. I’ve worked on web and mobile apps, backend services and IoT projects. I enjoy figuring out how things work, seeing the bigger picture and turning what I learn into something practical.',
    status: 'Looking for junior roles and traineeships · Oulu, Finland',
    sayHello: 'Get in touch',
    avatarAlt: 'Illustration of Suheda waving',
  },
  about: {
    eyebrow: 'About',
    title: 'A bit about me',
    paragraphs: [
      'I like working on the parts of a system that have to work together: hardware and sensors, the data they produce, the services that process it, and the screens people actually use. Most of my projects have touched several of these at once.',
      'I started out studying metallurgical engineering. I switched to IT when I noticed I could spend hours solving problems and building small tools without noticing the time pass. During my studies I also took part in a cross-university Erasmus+ project in the Netherlands.',
      'Right now I’m looking for a junior role or traineeship in Finland. I’m interested in software development, IT systems, testing and QA, integrations and technical support, and I’m happy to learn whatever the job needs.',
    ],
    educationLabel: 'Education',
    degree: 'Bachelor of Engineering in Information Technologies',
    school: 'Oulu University of Applied Sciences',
    graduation: 'Graduating May 2027',
    gpa: 'GPA 4.97 / 5',
    basedLabel: 'Based in',
    based: 'Oulu, Finland',
    languagesLabel: 'Languages',
    languages: [
      { name: 'English', level: 'fluent' },
      { name: 'Finnish', level: 'intermediate (B1)' },
      { name: 'Turkish', level: 'native' },
    ],
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Two projects I learned the most from',
    intro: 'Both combine hardware, data and software, so they show how I approach a problem from start to finish.',
    problem: 'Problem',
    built: 'What I built',
    builtTeam: 'What the team built',
    stack: 'Stack',
    result: 'Result',
    role: 'My role',
    readMore: 'Read the case study',
    moreTitle: 'More projects',
    allProjects: 'See all projects',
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
          'Investigated recurring Nextcloud backup failures in a production environment and traced them to their root causes. Worked with the team to evaluate possible fixes, weighing reliability and the impact on production.',
        tags: ['Nextcloud', 'Troubleshooting', 'Production systems'],
      },
      {
        role: 'Full-Stack Developer Intern',
        company: 'Wasala Oy',
        period: 'Jan 2026 – Apr 2026',
        start: '2026-01',
        end: '2026-04',
        description:
          'Developed backend functionality for Autotori, a vehicle listing aggregator, with Node.js and Express: data ingestion, normalization and REST APIs. Also implemented search, filtering and AI-assisted features in the React/Vite app as part of a Scrum team.',
        tags: ['Node.js', 'Express', 'REST APIs', 'React', 'Vite', 'Scrum'],
      },
      {
        role: 'Full-Stack Developer Intern',
        company: 'The Zimba Company Oy',
        period: 'Oct 2025 – Jan 2026',
        start: '2025-10',
        end: '2026-01',
        description:
          'Developed features for cross-platform React Native apps, including functionality that uses large language models (LLMs), in an agile team.',
        tags: ['React Native', 'LLM integration', 'Agile'],
      },
    ],
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Skills and tools',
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
        title: 'Cloud, AI & ML',
        items: [
          'Azure',
          'Render',
          'Cloudflare',
          'Machine learning (Random Forest)',
          'Anomaly detection',
          'LLM integration',
          'Prompt design',
          'AI-assisted development',
        ],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Get in touch',
    text: 'If you’re hiring a junior or trainee for software development, IT systems, testing or support, or you’d just like to talk about a project, I’d be glad to hear from you. You can email me or send a message on LinkedIn.',
    emailLabel: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  projectsPage: {
    title: 'Projects',
    intro: 'My bachelor’s thesis, a hackathon final, and the school, team and personal projects I’ve worked on along the way.',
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
  footer: { built: 'Built with React and Vite', source: 'Source on GitHub' },
};

export const enProjects: Record<string, ProjectText> = {
  argus: {
    tagline: 'Forest fire early-warning system',
    context: 'Bachelor’s thesis, 2026 · co-authored with Seraj Shekh',
    summary:
      'An early-warning system that combines ground sensors with open weather and fire data, flags unusual conditions with a Random Forest model, and uses an LLM to explain alerts in plain language.',
    problem:
      'The warning signs of forest fire risk are spread across different sources. We wanted to combine sensor readings from the ground with open environmental data and turn them into alerts people can actually act on.',
    built: [
      'ESP32 sensor nodes measuring temperature, humidity and gas, with MicroPython firmware and a Raspberry Pi 5 as the gateway',
      'A data pipeline combining the sensor readings with open data from EFFIS and the Finnish Meteorological Institute (FMI)',
      'A Random Forest model trained on more than 15,000 EFFIS fire detections and FMI weather data',
      'A FastAPI and PostgreSQL backend, and a React dashboard with a risk map of Finland’s regions',
      'Alerts in Finnish and English, explained by an LLM through the OpenAI API',
    ],
    // CHECK(Suheda): confirm how you and Seraj split the work.
    role: [
      'I built and wired the ESP32 sensor nodes and wrote their MicroPython firmware. Seraj and I designed the system together and co-wrote the thesis.',
    ],
    // CHECK(Suheda): confirm the prototype ran from sensors to dashboard.
    result: 'Completed as my bachelor’s thesis at OAMK in 2026, with a working prototype from the sensors to the dashboard.',
  },
  helios: {
    tagline: 'Telemetry monitoring & simulation system',
    context: 'Qtathon 2025 · finalist',
    summary:
      'A monitoring app for spacesuit telemetry that raises safety alerts in real time, with a built-in simulator so the alerts can be tested without real hardware.',
    problem:
      'Safety alerts for a spacesuit have to work every time, but you can’t wait for real hardware or real emergencies to test them.',
    built: [
      'Real-time spacesuit telemetry and vitals monitoring over MQTT',
      'Automated, multi-level safety alerts with audio notifications',
      'A simulator for sensor readings and emergency scenarios, used to verify the alert logic without hardware',
      'Mission planning and task tracking',
    ],
    role: [
      'I implemented the telemetry processing, the simulator and the MQTT integration',
      'I built the mission and task management and the alert handling',
      'I designed the Qt/QML interface components and visualizations',
    ],
    result: 'Finalist at Qtathon 2025: top 10 of about 200 teams.',
  },
  'privacy-inspector': {
    tagline: 'AI-assisted privacy scanning tool',
    context: 'Team project (4 students) · January–February 2026',
    summary:
      'A tool that scans a computer’s app data and websites for personal and tracking data. It then uses AI to rate the privacy risks and suggest what to do about them.',
    teamBuilt: true,
    built: [
      'A scanner for Windows app data folders (JSON, text and SQLite files) that detects personal data such as email addresses and phone numbers',
      'A website scanner that finds tracking scripts, cookies and data collection',
      'AI analysis with Google Gemini that classifies the findings, rates their risk and suggests fixes',
      'A FastAPI backend and a React/TypeScript web interface for the results',
    ],
    role: [
      'Set up the FastAPI backend and its API documentation (Swagger)',
      'Built the AI analysis service with Gemini, including the prompts and the risk recommendations',
      'Connected the desktop and website scanners to the AI analysis, and helped build the website scanner',
      'Connected the React frontend to the scanning APIs',
    ],
  },
  'x-it': {
    tagline: 'Escape room platform',
    context: 'Erasmus+ project with students from the Netherlands',
    summary:
      'A tablet app for escape room staff to check players in, and a social mobile app for players. A simulator stood in for the room’s real hardware.',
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
      'Backend developer (part-time): built features for games, players and bookings, and made sure bookings stayed valid and data stayed consistent across the apps',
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
  'duunitori-scraper': {
    tagline: 'Job listing automation',
    context: 'Personal project',
    summary: 'A Puppeteer tool that collects job listings from Duunitori and saves them as JSON, on a daily schedule.',
    problem:
      'I wanted Duunitori’s job listings as structured data, the way an API would provide them, and kept up to date automatically.',
    built: [
      'Puppeteer scripts that extract job title, company and details',
      'JSON export of the parsed data',
      'Robust selectors with fallbacks for when the page structure changes',
      'Daily runs with Windows Task Scheduler',
    ],
    // CHECK(Suheda): confirm you built it alone.
    role: ['Solo project: I designed and built it myself'],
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
    tagline: 'Daily SMS automation',
    context: 'Personal project · 2025',
    summary:
      'A small TypeScript bot that sends me a motivational text message every morning at 7, fully automated with GitHub Actions.',
    problem:
      'I wanted a small boost of positivity at the start of each day, and a hands-on way to practise automation and working with third-party APIs.',
    built: [
      'Fetches a random quote from the ZenQuotes API, with a fallback message if the API is unavailable',
      'Adds a short, randomly chosen encouragement to the quote',
      'Sends the message as an SMS through the Twilio API',
      'Runs automatically every morning with a scheduled GitHub Actions workflow, with credentials stored as secrets',
    ],
    role: ['Solo project: I designed and built it myself'],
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
    role: ['I designed and built the site myself'],
  },
};
