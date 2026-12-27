import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import FacilityCard from '../components/FacilityCard';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema } from '../utils/structuredData';
import { FACILITIES } from '../data/facilities';

export default function Facilities() {
  const breadcrumbs = [{ name: 'Facilities', path: '/facilities' }];

  return (
    <>
      <SEO
        title={PAGE_SEO.facilities.title}
        description={PAGE_SEO.facilities.description}
        path={PAGE_SEO.facilities.path}
        keywords={PAGE_SEO.facilities.keywords}
        structuredData={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <Breadcrumb items={breadcrumbs} />

      <section className="border-b border-surface-border bg-primary-light py-12 sm:py-16">
        <div className="container-page">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-dark shadow-sm">
            Campus Infrastructure
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-primary-dark">
            Campus Facilities
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
            Practical laboratories, library collections, classrooms, seminar spaces, and accessible
            campus grounds supporting undergraduate and postgraduate learning in Padanna.
          </p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-page grid grid-cols-1 gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((facility) => (
            <FacilityCard key={facility.id} facility={facility} />
          ))}
        </div>

        <div className="container-page mt-14">
          <div className="rounded-panel border border-surface-border bg-surface-bg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-bold text-primary-dark">
                Schedule a Campus Visit
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Prospective students and parents are welcome to visit our Padanna campus during
                office hours to view classrooms and laboratory facilities.
              </p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0 self-start sm:self-auto">
              <span>Contact Campus Office</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
