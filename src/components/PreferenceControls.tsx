import { usePreferences } from '../i18n/preferences';
import type { Lang } from '../i18n/types';

const LANGS: Lang[] = ['es', 'en'];

export function PreferenceControls() {
  const { lang, setLang, theme, toggleTheme, t } = usePreferences();
  const isDark = theme === 'dark';

  return (
    <div className="flex items-center gap-2">
      <div
        role="group"
        aria-label={t.nav.language}
        className="flex h-8 items-center border border-line font-mono text-[11px]"
      >
        {LANGS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`h-full px-2.5 uppercase transition-colors ${
              lang === l ? 'bg-accent text-on-accent' : 'text-muted hover:text-fg'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? t.nav.toLight : t.nav.toDark}
        title={isDark ? t.nav.toLight : t.nav.toDark}
        className="grid size-8 place-items-center border border-line text-muted transition-colors hover:border-accent hover:text-accent"
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
}

const iconProps = {
  width: 15,
  height: 15,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

function SunIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
