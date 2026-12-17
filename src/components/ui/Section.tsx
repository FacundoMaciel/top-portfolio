import type { ReactNode } from 'react';

interface Props {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, index, title, children }: Props) {
  return (
    <section id={id} className="py-20 sm:py-28">
      <header className="mb-10 flex items-center gap-4 sm:mb-14">
        <span className="font-mono text-sm text-accent">{index}</span>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <span aria-hidden className="h-px flex-1 bg-line" />
      </header>
      {children}
    </section>
  );
}
