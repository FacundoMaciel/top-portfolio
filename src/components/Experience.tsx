import { Section } from './ui/Section';
import { usePreferences } from '../i18n/preferences';

// Experiencia como "registro de misiones"
export function Experience() {
  const { t } = usePreferences();

  return (
    <Section id="experience" index="04" title={t.experience.title}>
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
        {t.experience.items.map((quest, i) => (
          <li key={`${quest.company}-${quest.period}`} className="relative">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[29px] size-2.5 rotate-45 border sm:-left-[37px] ${
                i === 0 ? 'border-accent bg-accent' : 'border-dim bg-bg'
              }`}
            />
            <p className="font-mono text-xs text-dim">{quest.period}</p>
            <h3 className="mt-1 text-lg font-semibold">
              {quest.role} <span className="text-accent">@ {quest.company}</span>
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{quest.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
