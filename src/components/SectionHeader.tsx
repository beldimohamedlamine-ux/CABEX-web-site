interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-accent)]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
          {description}
        </p>
      )}
    </div>
  );
}
