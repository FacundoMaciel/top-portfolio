export type Lang = 'es' | 'en';
export type Theme = 'dark' | 'light';

export type SectionId = 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'contact';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
}

export interface Quest {
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface Study {
  title: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    links: { id: SectionId; label: string }[];
    openMenu: string;
    closeMenu: string;
    toLight: string;
    toDark: string;
    language: string;
  };
  hero: {
    greeting: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
  };
  player: {
    classLabel: string;
    classValue: string;
    levelLabel: string;
    levelValue: (years: number) => string;
    baseLabel: string;
    available: string;
    unavailable: string;
  };
  weather: {
    title: string;
    locating: string;
    loading: string;
    error: string;
    noData: string;
    wind: string;
    useMyLocation: string;
    locatingMe: string;
    unknown: string;
    conditions: Record<number, string>;
  };
  about: {
    title: string;
    bio: string[];
    stats: { label: string; value: string }[];
    stackLabel: string;
  };
  skills: {
    title: string;
    groups: { title: string; items: string[] }[];
  };
  projects: { title: string; code: string; demo: string; items: Project[] };
  experience: { title: string; items: Quest[] };
  education: {
    title: string;
    studiesTitle: string;
    items: Study[];
    languagesTitle: string;
    languages: { name: string; level: string; note?: string }[];
  };
  contact: { sectionTitle: string; kicker: string; title: string; text: string };
}
