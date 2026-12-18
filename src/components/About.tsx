import { Section } from './ui/Section';
import { TechIcons } from './ui/TechIcons';
import { usePreferences } from '../i18n/preferences';

const LABEL = 'mt-1 font-mono text-[11px] uppercase tracking-widest text-dim';

export function About() {
  const { t } = usePreferences();

  return (
    <Section id="about" index="01" title={t.about.title}>
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <div className="space-y-4 leading-relaxed text-muted text-pretty">
          {t.about.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <dl className="grid grid-cols-2 gap-px self-start border border-line bg-line md:grid-cols-1">
          {t.about.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-surface p-4 sm:p-5">
              <dt className={LABEL}>{s.label}</dt>
              <dd className="text-2xl font-semibold text-fg tabular-nums sm:text-3xl">{s.value}</dd>
            </div>
          ))}
          <div className="col-span-2 flex flex-col-reverse bg-surface p-4 sm:p-5 md:col-span-1">
            <dt className={`${LABEL} mt-3`}>{t.about.stackLabel}</dt>
            <dd>
              <TechIcons />
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
