import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { profile } from './data/profile';
import { usePreferences } from './i18n/preferences';

function App() {
  const { t } = usePreferences();

  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[100svh]">
        <div className="bg-grid absolute inset-0" />
        <div className="bg-glow absolute inset-0" />
      </div>

      <Navbar />

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 font-mono text-xs text-dim sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            {t.footer.builtWith} <span className="text-accent">▲</span>
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
