interface SectionHeaderProps {
  label: string;
  title: string;
}

export function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <header className="mb-10">
      <p className="text-[11px] font-medium tracking-[0.28em] text-muted uppercase">
        {label}
      </p>
      <h2 className="font-display mt-2 text-[32px] font-light tracking-[-0.02em] text-foreground sm:text-[40px]">
        {title}
      </h2>
    </header>
  );
}
