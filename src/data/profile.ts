// Datos que no dependen del idioma.
// Los textos traducibles están en src/i18n/es.ts y src/i18n/en.ts

export const profile = {
  name: 'Facundo Maciel',
  initials: 'FM',
  location: 'Corrientes, AR',
  yearsOfExperience: 4,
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
