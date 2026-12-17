import { Section } from './ui/Section';
import { usePreferences } from '../i18n/preferences';

export function Skills() {
  const { t } = usePreferences();

  return (
    <Section id="skills" index="02" title={t.skills.title}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {t.skills.groups.map((group) => (
          <div key={group.title} className="hud border border-line bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-dim">
              // {group.title}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="border border-line bg-bg px-3 py-1.5 font-mono text-xs transition-colors hover:border-accent hover:text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
