import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data/courses';

const PROGRAM_LEVEL_TABS = [
  { id: 'all', label: 'All Programs' },
  { id: 'UG', label: 'UG Programs' },
  { id: 'PG', label: 'PG Programs' },
];

/**
 * Simplified Academic Programs showcase for the homepage with
 * centered header, compact All / UG / PG filter pills, 3-column
 * image course cards, and a link to the full Academics page.
 */
export default function HomeAcademicsSection() {
  const [activeLevel, setActiveLevel] = useState('all');

  const visiblePrograms =
    activeLevel === 'all'
      ? ACADEMIC_PROGRAMS
      : ACADEMIC_PROGRAMS.filter((program) => program.level === activeLevel);

  return (
    <section
      id="academic-programs"
      aria-labelledby="home-academics-heading"
      className="bg-white section-padding border-y border-[#E4EBE5]/70"
    >
      <div className="container-page">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center rounded-full bg-[#E8F5E9] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E7D50] font-heading">
            OUR ACADEMICS
          </p>
          <h2
            id="home-academics-heading"
            className="mt-3.5 font-heading text-3xl font-bold tracking-tight text-[#174B35] sm:text-4xl"
          >
            Explore Our Academic Programs
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#68756D]">
            Discover our four undergraduate and one postgraduate degree programmes in Management, Commerce, Computer Applications, and Microbiology affiliated with Kannur University.
          </p>
        </div>

        {/* Compact Horizontal Program Level Filter */}
        <div
          role="tablist"
          aria-label="Filter academic programs by level"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PROGRAM_LEVEL_TABS.map((tab) => {
            const isActive = activeLevel === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveLevel(tab.id)}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D50] focus-visible:ring-offset-2 ${isActive
                  ? 'bg-[#2E7D50] text-white shadow-sm'
                  : 'bg-[#F6F9F6] text-[#202A26] border border-[#E4EBE5] hover:bg-[#E8F5E9] hover:text-[#174B35] hover:border-[#D5EBDD]'
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 3-Column Program Grid (3 desktop / 2 tablet / 1 mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePrograms.map((program) => (
            <article
              key={program.slug}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#D5EBDD] hover:shadow-card"
            >
              <Link
                to={`/courses/${program.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden bg-[#F6F9F6]"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={program.image}
                  alt={program.imageAlt || program.name}
                  loading="lazy"
                  width={1600}
                  height={900}
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-lg bg-[#174B35]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {program.level === 'PG' ? 'Postgraduate' : 'Undergraduate'}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-medium text-[#174B35]">
                    {program.department}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-semibold text-[#174B35] transition-colors group-hover:text-[#2E7D50]">
                  <Link to={`/courses/${program.slug}`} className="focus:outline-none hover:underline">
                    {program.name}
                  </Link>
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#68756D]">
                  {program.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-[#E4EBE5]/80">
                  <Link
                    to={`/courses/${program.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E7D50] transition-colors hover:text-[#174B35]"
                  >
                    <span>Explore Programme</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Centered Explore All CTA */}
        <div className="mt-10 flex justify-center">
          <Link to="/academics" className="btn-primary">
            <span>Explore All Academic Programs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
