// Datos que no dependen del idioma.
// Los textos traducibles están en src/i18n/es.ts y src/i18n/en.ts

export const profile = {
  name: 'Facundo Maciel',
  initials: 'FM',
  siteUrl: 'https://portfoliofcm.vercel.app',
  /** Ciudad base: se muestra en la ficha y es la ubicación por defecto del clima */
  base: { label: 'Corrientes, AR', lat: -27.48, lon: -58.83 },
  /** Años de inicio: la experiencia se calcula sola cada año */
  startYears: { career: 2022, databases: 2023, python: 2025 },
  available: true,
  email: 'facundomaciel12@hotmail.com',
  githubUrl: 'https://github.com/FacundoMaciel',
  socials: [
    { label: 'GitHub', href: 'https://github.com/FacundoMaciel' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/facundo-maciel-desarrollador-fullstack/',
    },
  ],
} as const;

const yearsSince = (year: number) => Math.max(1, new Date().getFullYear() - year);

export const experienceYears = {
  career: yearsSince(profile.startYears.career),
  databases: yearsSince(profile.startYears.databases),
  python: yearsSince(profile.startYears.python),
};
