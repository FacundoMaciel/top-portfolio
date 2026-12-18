import { Section } from './ui/Section';
import { usePreferences } from '../i18n/preferences';

const SUBTITLE = 'font-mono text-xs uppercase tracking-widest text-dim';

export function Education() {
  const { t } = usePreferences();
  const { education } = t;

  return (
    <Section id="education" index="05" title={education.title}>
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="border border-line bg-surface p-5 sm:p-6">
          <h3 className={SUBTITLE}>// {education.studiesTitle}</h3>
          <ul className="mt-5 divide-y divide-line">
            {education.items.map((study) => (
              <li
                key={study.title}
                className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-6"
              >
                <div>
                  <p className="font-semibold">{study.title}</p>
                  <p className="text-sm text-accent">{study.institution}</p>
                  {study.detail && <p className="mt-1 text-sm text-muted">{study.detail}</p>}
                </div>
                <p className="shrink-0 font-mono text-xs text-dim sm:pt-1">{study.period}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="self-start border border-line bg-surface p-5 sm:p-6">
          <h3 className={SUBTITLE}>// {education.languagesTitle}</h3>
          <ul className="mt-5 space-y-4">
            {education.languages.map((lang) => (
              <li key={lang.name} className="flex items-baseline justify-between gap-4">
                <span className="font-semibold">{lang.name}</span>
                <span className="text-right font-mono text-xs text-muted">
                  {lang.level}
                  {lang.note && <span className="ml-2 text-accent">{lang.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
