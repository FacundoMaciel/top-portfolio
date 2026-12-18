import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { dictionaries, PreferencesContext } from './preferences';
import type { Lang, Theme } from './types';

// El script inline de index.html ya aplicó tema e idioma antes del primer render
const root = document.documentElement;
const initialTheme = (): Theme => (root.dataset.theme === 'light' ? 'light' : 'dark');
const initialLang = (): Lang => (root.lang === 'en' ? 'en' : 'es');

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // almacenamiento no disponible (modo privado, etc.)
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    root.dataset.theme = theme;
    // El color de la barra del navegador sale del CSS (única fuente de la paleta)
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.append(meta);
    }
    meta.content = getComputedStyle(root).getPropertyValue('--color-bg').trim();
  }, [theme]);

  useEffect(() => {
    const t = dictionaries[lang];
    root.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang]);

  // Solo se persiste cuando el usuario elige; si no, se sigue la preferencia del sistema
  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    save('theme', next);
    setTheme(next);
  }, [theme]);

  const setLang = useCallback((next: Lang) => {
    save('lang', next);
    setLangState(next);
  }, []);

  const value = useMemo(
    () => ({ lang, theme, t: dictionaries[lang], setLang, toggleTheme }),
    [lang, theme, setLang, toggleTheme]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
