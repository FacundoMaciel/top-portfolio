import { createContext, useContext } from 'react';
import { en } from './en';
import { es } from './es';
import type { Dictionary, Lang, Theme } from './types';

export const dictionaries: Record<Lang, Dictionary> = { es, en };

export interface Preferences {
  lang: Lang;
  theme: Theme;
  t: Dictionary;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
}

export const PreferencesContext = createContext<Preferences | null>(null);

export function usePreferences(): Preferences {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences debe usarse dentro de <PreferencesProvider>');
  return ctx;
}
