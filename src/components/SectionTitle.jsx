export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <span className="inline-block rounded-full bg-primary-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-dark">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-primary-dark leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}
