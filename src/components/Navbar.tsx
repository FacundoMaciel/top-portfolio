import { useEffect, useState } from 'react';
import { PreferenceControls } from './PreferenceControls';
import { profile } from '../data/profile';
import { usePreferences } from '../i18n/preferences';

export function Navbar() {
  const { t } = usePreferences();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bloquea el scroll del body mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open ? 'border-line bg-bg/80 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" onClick={close} className="font-mono text-sm font-medium tracking-wider">
          <span className="text-accent">&gt;</span> {profile.initials.toLowerCase()}
          <span className="animate-blink text-accent">_</span>
        </a>

        <div className="flex items-center gap-6 lg:gap-8">
          <ul className="hidden items-center gap-6 md:flex lg:gap-8">
            {t.nav.links.map((link, i) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="font-mono text-xs text-muted transition-colors hover:text-fg"
                >
                  <span className="text-accent">0{i + 1}.</span> {link.label}
                </a>
              </li>
            ))}
          </ul>

          <PreferenceControls />

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="relative -mr-2 -ml-2 grid size-10 place-items-center md:hidden"
          >
            <span
              className={`absolute h-px w-5 bg-fg transition-transform ${open ? 'rotate-45' : '-translate-y-1.5'}`}
            />
            <span
              className={`absolute h-px w-5 bg-fg transition-opacity ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`absolute h-px w-5 bg-fg transition-transform ${open ? '-rotate-45' : 'translate-y-1.5'}`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] border-t border-line md:hidden">
          <ul className="flex flex-col gap-1 px-5 py-6">
            {t.nav.links.map((link, i) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={close}
                  className="flex items-baseline gap-3 py-3 text-2xl font-medium"
                >
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
