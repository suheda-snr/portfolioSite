import type { ProjectBase } from './types';

// Order here is the order on the site. Translated text lives in en.ts / fi.ts.
export const projectBases: ProjectBase[] = [
  {
    id: 'argus',
    title: 'Argus',
    featured: true,
    stack: [
      'ESP32',
      'MicroPython',
      'Raspberry Pi',
      'Python',
      'Random Forest',
      'FastAPI',
      'PostgreSQL',
      'React',
      'Tailwind CSS',
      'OpenAI API',
      'EFFIS',
      'FMI Open Data API',
    ],
    links: [{ type: 'github', url: 'https://github.com/Seraj-Shekh/Argus' }],
    // TODO(Suheda): add an Argus screenshot (dashboard or sensor node) and list its key here.
    images: [],
  },
  {
    id: 'helios',
    title: 'HELIOS',
    featured: true,
    stack: ['Python', 'PySide6 / Qt', 'QML', 'MQTT', 'paho-mqtt'],
    links: [
      { type: 'github', url: 'https://github.com/suheda-snr/helios_sms' },
      { type: 'demo', url: 'https://screenrec.com/share/dga6i08ZjX' },
    ],
    images: ['helios', 'helios2'],
  },
  {
    id: 'privacy-inspector',
    title: 'Privacy Inspector',
    stack: [
      'Python',
      'FastAPI',
      'Google Gemini API',
      'Selenium',
      'BeautifulSoup',
      'SQLite',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
    ],
    links: [{ type: 'github', url: 'https://github.com/AI-Enhanced-Privacy-Inspection-Tool/privacy-inspector' }],
    // TODO(Suheda): add a Privacy Inspector screenshot (results view) and list its key here.
    images: [],
  },
  {
    id: 'x-it',
    title: 'X-it',
    stack: ['React Native', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Docker', 'Zustand', 'Swagger', 'Firebase'],
    links: [
      { type: 'github', url: 'https://github.com/oamk-fontys/X-it-back-end' },
      { type: 'github', url: 'https://github.com/suheda-snr/X-itOS' },
      { type: 'demo', url: 'https://drive.google.com/file/d/1DXj9GvRWpvcBLgPs0MP7Yp7aC3ZYOx_u/view' },
    ],
    images: ['xit'],
  },
  {
    id: 'nordflix',
    title: 'NordFlix',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Mocha', 'Postman', 'Azure', 'Render', 'Figma'],
    links: [
      { type: 'github', url: 'https://github.com/suheda-snr/nordflix' },
      { type: 'live', url: 'https://green-bay-0f0301810.4.azurestaticapps.net/' },
    ],
    images: ['nordflix'],
  },
  {
    id: 'duunitori-scraper',
    title: 'Duunitori Job Scraper',
    stack: ['Node.js', 'JavaScript', 'Puppeteer'],
    // TODO(Suheda): the old demo video link (Google Drive) returns 404. Add a working link if you have one.
    links: [{ type: 'github', url: 'https://github.com/suheda-snr/duunitori.fi-job-scraper' }],
    images: ['duunitori'],
  },
  {
    id: 'tastopia',
    title: 'Tastopia',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Figma'],
    links: [{ type: 'github', url: 'https://github.com/suheda-snr/tastopia' }],
    images: ['tastopia', 'tastopia2'],
  },
  {
    id: 'twilio-motivation',
    title: 'Daily Motivation SMS',
    stack: ['Node.js', 'JavaScript', 'Twilio API', 'node-cron'],
    // TODO(Suheda): https://github.com/suheda-snr/twilio-motivation returns 404 (private or renamed?).
    // Make the repo public or add the correct URL here.
    links: [],
    images: ['twilio'],
  },
  {
    id: 'portfolio',
    title: 'This portfolio',
    stack: ['React', 'TypeScript', 'Vite', 'CSS', 'Netlify'],
    links: [
      { type: 'github', url: 'https://github.com/suheda-snr/portfolioSite' },
      { type: 'live', url: 'https://www.suhedasener.com/' },
    ],
    images: ['portfolio'],
  },
];
