import { Link } from 'react-router-dom';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';

export default function CourseCard({ course }) {
  return (
    <article className="academic-card flex flex-col overflow-hidden">
      <div className="aspect-[16/9] w-full overflow-hidden bg-primary-light">
        <img
          src={course.image}
          alt={course.imageAlt}
          loading="lazy"
          width={1600}
          height={900}
          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-primary">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{course.stream}</span>
          </span>
          <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
            {course.level === 'PG' ? 'Postgraduate' : 'Undergraduate'}
          </span>
        </div>

        <h3 className="mt-2 font-heading text-lg font-bold text-primary-dark leading-snug">
          <Link to={`/courses/${course.slug}`} className="hover:text-primary transition-colors">
            {course.name}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">
          {course.summary}
        </p>

        <div className="mt-4 flex items-center gap-1.5 border-t border-surface-border pt-4 text-xs text-ink-muted">
          <Clock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span className="truncate">{course.duration.split('/')[0].trim()}</span>
        </div>

        <Link
          to={`/courses/${course.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
        >
          <span>View Course Details</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
