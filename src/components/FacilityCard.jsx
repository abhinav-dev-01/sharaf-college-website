import { CheckCircle2 } from 'lucide-react';

export default function FacilityCard({ facility, compact = false }) {
  return (
    <article className="academic-card flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-light">
        <img
          src={facility.image}
          alt={facility.imageAlt}
          loading="lazy"
          width={640}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-primary-dark shadow-sm">
          {facility.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-lg font-bold text-primary-dark">{facility.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{facility.shortDescription}</p>

        {!compact && facility.details && (
          <ul className="mt-4 space-y-2 border-t border-surface-border pt-4">
            {facility.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-ink-muted">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
