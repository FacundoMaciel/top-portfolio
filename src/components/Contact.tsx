import { Section } from './ui/Section';
import { profile } from '../data/profile';
import { usePreferences } from '../i18n/preferences';

export function Contact() {
  const { t } = usePreferences();

  return (
    <Section id="contact" index="06" title={t.contact.sectionTitle}>
      <div className="hud border border-line bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {t.contact.kicker}
        </p>
        <h3 className="mx-auto mt-4 max-w-xl text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t.contact.title}
        </h3>
        <p className="mx-auto mt-4 max-w-md text-muted text-pretty">{t.contact.text}</p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex max-w-full items-center justify-center bg-accent px-6 py-3 font-mono text-sm font-medium break-all text-on-accent transition hover:shadow-[0_0_24px_-4px_var(--color-accent)]"
        >
          {profile.email}
        </a>

        <ul className="mt-8 flex justify-center gap-6 font-mono text-sm">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-muted transition-colors hover:text-accent"
              >
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
