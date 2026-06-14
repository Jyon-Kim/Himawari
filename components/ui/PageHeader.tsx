interface PageHeaderProps {
  label: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function PageHeader({
  label,
  title,
  description,
  action,
}: PageHeaderProps) {
  return (
    <header className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] font-medium tracking-[0.28em] text-muted uppercase">
          {label}
        </p>
        <h1 className="font-display mt-2 text-[36px] font-light tracking-[-0.02em] text-foreground sm:text-[48px]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-lg text-[15px] font-light leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
