export function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-sm border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}
