import type { Dictionary } from './types';
import { experienceYears as xp, profile } from '../data/profile';

const years = (n: number) => (n === 1 ? 'un año' : `${n} años`);

export const es: Dictionary = {
  meta: {
    title: `${profile.name} · Desarrollador Full Stack`,
    description: `${profile.name} — Desarrollador Full Stack. Portfolio, proyectos y contacto.`,
  },
  nav: {
    links: [
      { id: 'about', label: 'Sobre mí' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Proyectos' },
      { id: 'experience', label: 'Experiencia' },
      { id: 'education', label: 'Formación' },
      { id: 'contact', label: 'Contacto' },
    ],
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    toLight: 'Cambiar a modo claro',
    toDark: 'Cambiar a modo oscuro',
    language: 'Idioma',
  },
  hero: {
    greeting: 'hola, mundo',
    role: 'Desarrollador Full Stack',
    tagline:
      'Construyo aplicaciones web rápidas y escalables, del frontend a la base de datos, con atención al detalle.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contactar',
  },
  player: {
    classLabel: 'Clase',
    classValue: 'Full Stack',
    levelLabel: 'Nivel',
    levelValue: (n) => `${years(n)} XP`,
    baseLabel: 'Base',
    available: 'Disponible para proyectos',
    unavailable: 'No disponible',
  },
  weather: {
    title: '// clima',
    locating: 'Obteniendo ubicación...',
    loading: 'Cargando clima...',
    error: 'No se pudo cargar el clima',
    noData: 'Sin datos',
    wind: 'VIENTO',
    useMyLocation: 'Usar mi ubicación',
    locatingMe: 'Ubicando...',
    unknown: 'Condición desconocida',
    conditions: {
      0: 'Despejado',
      1: 'Mayormente despejado',
      2: 'Parcialmente nublado',
      3: 'Nublado',
      45: 'Niebla',
      48: 'Niebla con escarcha',
      51: 'Llovizna ligera',
      53: 'Llovizna',
      55: 'Llovizna intensa',
      56: 'Llovizna helada',
      57: 'Llovizna helada intensa',
      61: 'Lluvia ligera',
      63: 'Lluvia',
      65: 'Lluvia intensa',
      66: 'Lluvia helada',
      67: 'Lluvia helada intensa',
      71: 'Nevada ligera',
      73: 'Nevada',
      75: 'Nevada intensa',
      77: 'Granizo fino',
      80: 'Chubascos ligeros',
      81: 'Chubascos',
      82: 'Chubascos fuertes',
      85: 'Chubascos de nieve',
      86: 'Chubascos de nieve fuertes',
      95: 'Tormenta',
      96: 'Tormenta con granizo',
      99: 'Tormenta con granizo fuerte',
    },
  },
  about: {
    title: 'Sobre mí',
    bio: [
      `Soy desarrollador full stack con ${years(xp.career)} de experiencia en JavaScript y TypeScript, construyendo interfaces modernas con React y servicios con Node.js. Hoy trabajo en proyectos de scraping y extracción masiva de datos.`,
      `Llevo ${years(xp.databases)} trabajando con bases de datos relacionales como PostgreSQL, MySQL y SQLite, y hace ${years(xp.python)} sumé Python y nuevos frameworks, lo que me permite acompañar un producto de punta a punta.`,
      'Hoy estoy enfocado en mi trabajo actual, donde me caracterizo por ser responsable, dedicado y detallista en cada entrega. Aun así, siempre estoy dispuesto a escuchar nuevas oportunidades.',
    ],
    stats: [
      { label: 'Años de XP', value: `${xp.career}+` },
      { label: 'Proyectos', value: '10+' },
    ],
    stackLabel: 'Stack principal',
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
        items: ['Node.js', 'Puppeteer', 'APIs REST', 'Python', 'Git'],
      },
      {
        title: 'Bases de datos',
        items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB'],
      },
    ],
  },
  projects: {
    title: 'Proyectos',
    code: 'código',
    demo: 'sitio',
    items: [
      {
        title: 'SabumFit',
        description:
          'Landing page para un gimnasio: presentación de disciplinas (CrossFit, fuerza, funcional, powerlifting y weightlifting), instructores y galería de fotos, con navegación por scroll suave y diseño responsive.',
        tags: ['React', 'JavaScript', 'Vite', 'Bootstrap'],
        repo: 'https://github.com/FacundoMaciel/gym_sabumFit',
        demo: 'https://gym-sabum-fit.vercel.app/',
      },
      {
        title: 'Axionline Reclamos App',
        description:
          'Aplicación web y mobile para que los vecinos reporten problemas en la vía pública (basura, cables sueltos, etc.) y el personal municipal los gestione: alta y seguimiento de reclamos, login, recuperación de cuenta e integración con Google Maps.',
        tags: ['React', 'React Native', 'TypeScript', 'Google Maps'],
        demo: 'https://reclamos.ciudaddecorrientes.gov.ar/',
      },
      {
        title: 'Dorados on the Fly',
        description:
          'Landing page freelance para una empresa de pesca con mosca: ofertas, galería de imágenes y contacto, con un diseño elegante y responsive.',
        tags: ['Astro', 'React', 'Tailwind CSS'],
        demo: 'https://www.doradosonthefly.com/',
      },
      {
        title: 'Portfolio',
        description:
          'Este sitio: diseño minimalista con estética HUD, modo claro/oscuro, español/inglés y widget de clima en tiempo real.',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
        repo: `${profile.githubUrl}/top-portfolio`,
      },
    ],
  },
  experience: {
    title: 'Experiencia',
    items: [
      {
        period: '2024 — Actualidad',
        role: 'Ssr Software Engineer',
        company: 'Geti Solutions',
        description:
          'Desarrollo de proyectos de scraping y extracción masiva de datos con Node.js, Puppeteer y otras herramientas.',
      },
      {
        period: '2023 — 2024',
        role: 'Front End Developer',
        company: 'Axionline',
        description:
          'Desarrollo de aplicaciones web responsive y mobile con React, React Native, Tailwind CSS, Astro y Next.js.',
      },
      {
        period: '2022 — 2024',
        role: 'Full Stack Developer',
        company: 'Freelance',
        description:
          'Construcción de aplicaciones web escalables con JavaScript, TypeScript, Node.js y distintas bases de datos y frameworks.',
      },
    ],
  },
  education: {
    title: 'Formación',
    studiesTitle: 'Educación y certificaciones',
    items: [
      {
        title: 'Full Stack Web Developer',
        institution: 'Henry Bootcamp',
        period: '2022',
        detail: '700 horas de cursado teórico-práctico.',
      },
      {
        title: 'Desarrollador Front End y Especialista Front End',
        institution: 'LinkedIn Learning',
        period: '2023',
        detail: 'Itinerarios de aprendizaje · 26 horas de contenido.',
      },
      {
        title: 'Licenciatura en Psicología',
        institution: 'Universidad de la Cuenca del Plata',
        period: 'En pausa',
      },
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'B2 · Intermedio/Avanzado', note: 'EF SET' },
    ],
  },
  contact: {
    sectionTitle: 'Contacto',
    kicker: '¿Hablamos?',
    title: 'Hablemos de tu próximo proyecto',
    text: 'Estoy abierto a nuevas oportunidades y colaboraciones.',
  },
};
