export function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span className="font-serif text-ember">{index}</span>
      <span className="h-px w-10 bg-border" />
      <span>{children}</span>
    </div>
  );
}
