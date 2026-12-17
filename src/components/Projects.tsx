import { Section } from './ui/Section';
import { Tag } from './ui/Tag';
import { usePreferences } from '../i18n/preferences';

export function Projects() {
  const { t } = usePreferences();

  return (
    <Section id="projects" index="03" title={t.projects.title}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.projects.items.map((project, i) => (
          <li
            key={project.title}
            className="hud group flex flex-col border border-line bg-surface p-5 transition-[border-color,transform] duration-200 [--hud-color:transparent] hover:-translate-y-1 hover:border-accent/30 hover:[--hud-color:var(--color-accent)] sm:p-6"
          >
            <div className="flex items-center justify-between font-mono text-xs text-dim">
              <span>#{String(i + 1).padStart(3, '0')}</span>
              <div className="flex gap-4">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {t.projects.code} ↗
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {t.projects.demo} ↗
                  </a>
                )}
              </div>
            </div>

            <h3 className="mt-6 text-lg font-semibold transition-colors group-hover:text-accent">
              {project.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
