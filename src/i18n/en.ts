import type { Dictionary } from './types';
import { experienceYears as xp, profile } from '../data/profile';

const years = (n: number) => (n === 1 ? 'a year' : `${n} years`);

export const en: Dictionary = {
  meta: {
    title: `${profile.name} · Full Stack Developer`,
    description: `${profile.name} — Full Stack Developer. Portfolio, projects and contact.`,
  },
  nav: {
    links: [
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'education', label: 'Education' },
      { id: 'contact', label: 'Contact' },
    ],
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    language: 'Language',
  },
  hero: {
    greeting: 'hello, world',
    role: 'Full Stack Developer',
    tagline:
      'I build fast, scalable web applications, from the frontend to the database, with attention to detail.',
    ctaProjects: 'View projects',
    ctaContact: 'Get in touch',
  },
  player: {
    classLabel: 'Class',
    classValue: 'Full Stack',
    levelLabel: 'Level',
    levelValue: (n) => `${n} yrs XP`,
    baseLabel: 'Base',
    available: 'Open to new projects',
    unavailable: 'Not available',
  },
  weather: {
    title: '// weather',
    locating: 'Getting location...',
    loading: 'Loading weather...',
    error: 'Could not load the weather',
    noData: 'No data',
    wind: 'WIND',
    useMyLocation: 'Use my location',
    locatingMe: 'Locating...',
    unknown: 'Unknown condition',
    conditions: {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Rime fog',
      51: 'Light drizzle',
      53: 'Drizzle',
      55: 'Dense drizzle',
      56: 'Freezing drizzle',
      57: 'Dense freezing drizzle',
      61: 'Light rain',
      63: 'Rain',
      65: 'Heavy rain',
      66: 'Freezing rain',
      67: 'Heavy freezing rain',
      71: 'Light snow',
      73: 'Snow',
      75: 'Heavy snow',
      77: 'Snow grains',
      80: 'Light showers',
      81: 'Showers',
      82: 'Violent showers',
      85: 'Snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with hail',
      99: 'Thunderstorm with heavy hail',
    },
  },
  about: {
    title: 'About me',
    bio: [
      `I'm a full stack developer with ${years(xp.career)} of experience in JavaScript and TypeScript, building modern interfaces with React and services with Node.js. I currently work on web scraping and large-scale data extraction projects.`,
      `I've been working with relational databases such as PostgreSQL, MySQL and SQLite for ${years(xp.databases)}, and ${years(xp.python)} ago I added Python and new frameworks to my toolkit, which lets me take a product from end to end.`,
      "Right now I'm focused on my current role, where I'm known for being responsible, dedicated and detail-oriented in everything I deliver. That said, I'm always open to hearing about new opportunities.",
    ],
    stats: [
      { label: 'Years of XP', value: `${xp.career}+` },
      { label: 'Projects', value: '10+' },
    ],
    stackLabel: 'Main stack',
  },
  skills: {
    title: 'Skills',
    groups: [
      {
        title: 'Frontend',
        items: [
          'JavaScript',
          'TypeScript',
          'React',
          'React Native',
          'Next.js',
          'Astro',
          'Tailwind CSS',
        ],
      },
      {
        title: 'Backend & Scraping',
        items: ['Node.js', 'Puppeteer', 'REST APIs', 'Python', 'Git'],
      },
      {
        title: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB'],
      },
    ],
  },
  projects: {
    title: 'Projects',
    code: 'code',
    demo: 'live',
    items: [
      {
        title: 'SabumFit',
        description:
          'Landing page for a gym: showcases its disciplines (CrossFit, strength, functional training, powerlifting and weightlifting), instructors and a photo gallery, with smooth scroll navigation and a responsive design.',
        tags: ['React', 'JavaScript', 'Vite', 'Bootstrap'],
        repo: 'https://github.com/FacundoMaciel/gym_sabumFit',
        demo: 'https://gym-sabum-fit.vercel.app/',
      },
      {
        title: 'Axionline Reclamos App',
        description:
          'Web and mobile app where citizens report public issues (garbage, loose cables, etc.) and municipal staff manage them: claim creation and tracking, login, account recovery and Google Maps integration.',
        tags: ['React', 'React Native', 'TypeScript', 'Google Maps'],
        demo: 'https://reclamos.ciudaddecorrientes.gov.ar/',
      },
      {
        title: 'Dorados on the Fly',
        description:
          'Freelance landing page for a fly fishing company: offers, image gallery and contact, with an elegant, responsive design.',
        tags: ['Astro', 'React', 'Tailwind CSS'],
        demo: 'https://www.doradosonthefly.com/',
      },
      {
        title: 'Portfolio',
        description:
          'This site: minimalist HUD-inspired design, light/dark mode, Spanish/English and a real-time weather widget.',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
        repo: `${profile.githubUrl}/top-portfolio`,
      },
    ],
  },
  experience: {
    title: 'Experience',
    items: [
      {
        period: '2024 — Present',
        role: 'Ssr Software Engineer',
        company: 'Geti Solutions',
        description:
          'Working on web scraping and large-scale data extraction projects using Node.js, Puppeteer and more.',
      },
      {
        period: '2023 — 2024',
        role: 'Front End Developer',
        company: 'Axionline',
        description:
          'Developed responsive web and mobile applications using React, React Native, Tailwind CSS, Astro and Next.js.',
      },
      {
        period: '2022 — 2024',
        role: 'Full Stack Developer',
        company: 'Freelance',
        description:
          'Built scalable web applications using JavaScript, TypeScript, Node.js and various databases and frameworks.',
      },
    ],
  },
  education: {
    title: 'Education',
    studiesTitle: 'Education & certifications',
    items: [
      {
        title: 'Full Stack Web Developer',
        institution: 'Henry Bootcamp',
        period: '2022',
        detail: '700 hours of theory and hands-on practice.',
      },
      {
        title: 'Front End Developer & Front End Specialist',
        institution: 'LinkedIn Learning',
        period: '2023',
        detail: 'Learning paths · 26 hours of content.',
      },
      {
        title: "Bachelor's degree in Psychology",
        institution: 'Universidad de la Cuenca del Plata',
        period: 'On hold',
      },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2 · Upper intermediate', note: 'EF SET' },
    ],
  },
  contact: {
    sectionTitle: 'Contact',
    kicker: "Let's talk?",
    title: "Let's talk about your next project",
    text: "I'm open to new opportunities and collaborations.",
  },
};
