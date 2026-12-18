import { WeatherCard } from './WeatherCard';
import { experienceYears, profile } from '../data/profile';
import { usePreferences } from '../i18n/preferences';

export function Hero() {
  const { t } = usePreferences();

  return (
    <section
      id="home"
      className="grid min-h-[100svh] items-center gap-12 pt-24 pb-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
    >
      <div>
        <p className="font-mono text-sm text-accent">
          &gt; {t.hero.greeting}
          <span className="animate-blink">_</span>
        </p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl font-medium text-muted sm:text-2xl">{t.hero.role}</p>
        <p className="mt-6 max-w-xl leading-relaxed text-muted text-pretty">{t.hero.tagline}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 bg-accent px-6 py-3 font-mono text-sm font-medium text-on-accent transition hover:shadow-[0_0_24px_-4px_var(--color-accent)]"
          >
            {t.hero.ctaProjects}
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-line px-6 py-3 font-mono text-sm transition hover:border-accent hover:text-accent"
          >
            {t.hero.ctaContact}
          </a>
        </div>
      </div>

      <PlayerCard />
    </section>
  );
}

// "Ficha de jugador" con datos rápidos + clima
function PlayerCard() {
  const { t } = usePreferences();
  const rows = [
    { k: t.player.classLabel, v: t.player.classValue },
    { k: t.player.levelLabel, v: t.player.levelValue(experienceYears.career) },
    { k: t.player.baseLabel, v: profile.base.label },
  ];

  return (
    <aside className="hud w-full max-w-md border border-line bg-surface p-5 sm:p-6 lg:justify-self-end">
      <div className="flex items-center gap-4">
        <div className="grid size-14 shrink-0 place-items-center border border-accent/40 bg-accent/5 font-mono text-lg font-semibold text-accent">
          {profile.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold">{profile.name}</p>
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="relative flex size-1.5 shrink-0">
              {profile.available && (
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
              )}
              <span
                className={`relative size-1.5 rounded-full ${profile.available ? 'bg-accent' : 'bg-dim'}`}
              />
            </span>
            {profile.available ? t.player.available : t.player.unavailable}
          </p>
        </div>
      </div>

      <dl className="mt-6 divide-y divide-line border-y border-line font-mono text-xs">
        {rows.map((r) => (
          <div key={r.k} className="flex justify-between gap-4 py-2.5">
            <dt className="uppercase tracking-widest text-dim">{r.k}</dt>
            <dd className="text-right text-fg">{r.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5">
        <WeatherCard />
      </div>
    </aside>
  );
}
