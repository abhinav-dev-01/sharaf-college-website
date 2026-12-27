import { CheckCircle2 } from 'lucide-react';

export default function FacilityCard({ facility, compact = false }) {
  return (
    <article className="academic-card flex flex-col overflow-hidden">
      <div className="aspect-[16/10] w-full overflow-hidden bg-primary-light">
        <img
          src={facility.image}
          alt={facility.imageAlt}
          loading="lazy"
          width={640}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="mb-2 inline-block self-start rounded-full bg-primary-light px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
          {facility.category}
        </span>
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
