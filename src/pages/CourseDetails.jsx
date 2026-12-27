import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Info,
} from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import CourseCard from '../components/CourseCard';
import { ALL_COURSES, COURSES } from '../data/courses';
import { COLLEGE_INFO } from '../data/collegeInfo';
import { buildBreadcrumbSchema, buildCourseSchema } from '../utils/structuredData';
import { buildCourseWhatsappUrl } from '../utils/whatsapp';
import NotFound from './NotFound';

export default function CourseDetails() {
  const { slug } = useParams();
  const course = ALL_COURSES.find((c) => c.slug === slug);

  if (!course) {
    return <NotFound />;
  }

  const relatedCourses = COURSES.filter((c) => c.slug !== course.slug).slice(0, 3);
  const courseWhatsappUrl = buildCourseWhatsappUrl(course);
  const breadcrumbs = [
    { name: 'Academics', path: '/academics' },
    { name: course.shortName, path: `/courses/${course.slug}` },
  ];

  return (
    <>
      <SEO
        title={`${course.name} | ${COLLEGE_INFO.name}, Padanna`}
        description={`${course.name} at ${COLLEGE_INFO.name}, Padanna, Kasaragod (Affiliated to ${COLLEGE_INFO.affiliation}). Review duration, eligibility, highlights, and career opportunities.`}
        path={`/courses/${course.slug}`}
        image={course.image}
        keywords={[
          course.name,
          `${course.shortName} Kasaragod`,
          `${course.shortName} Kannur University`,
          'Sharaf Arts and Science College Padanna',
        ]}
        structuredData={[buildCourseSchema(course), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <Breadcrumb items={breadcrumbs} />

      {/* Course Overview Banner */}
      <section className="border-b border-surface-border bg-primary-light py-12 sm:py-16">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Link
              to="/academics"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Programs</span>
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                {course.level === 'PG' ? 'Postgraduate (PG)' : 'Undergraduate (UG)'}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary-dark border border-surface-border">
                {course.stream}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink-muted border border-surface-border">
                {course.affiliation}
              </span>
            </div>

            <h1 className="mt-4 font-heading text-3xl sm:text-4xl font-bold text-primary-dark">
              {course.name}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-ink-muted">{course.summary}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={courseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link to="/academics" className="btn-secondary">
                <span>All Programmes</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-panel border border-surface-border bg-white shadow-card">
              <img
                src={course.image}
                alt={course.imageAlt}
                width={1600}
                height={900}
                className="aspect-[16/9] w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="bg-white section-padding">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            {/* Description */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-primary-dark">
                Course Description
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {course.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="rounded-panel border border-surface-border bg-surface-bg p-6 sm:p-7">
              <h2 className="font-heading text-xl font-bold text-primary-dark">
                Course Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {course.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-ink">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Opportunities */}
            <div>
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-primary-dark">
                <Briefcase className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>Career Opportunities &amp; Higher Studies</span>
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {course.careers.map((career) => (
                  <div
                    key={career}
                    className="rounded-card border border-surface-border bg-white p-4 shadow-soft"
                  >
                    <p className="text-sm font-medium text-primary-dark">{career}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-panel border border-surface-border bg-surface-bg p-6">
              <h2 className="font-heading text-lg font-bold text-primary-dark">Key Information</h2>

              <dl className="mt-4 space-y-4 text-sm">
                <div className="border-b border-surface-border pb-3">
                  <dt className="flex items-center gap-1.5 font-semibold text-primary-dark">
                    <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Duration</span>
                  </dt>
                  <dd className="mt-1 text-ink-muted">{course.duration}</dd>
                </div>

                <div className="border-b border-surface-border pb-3">
                  <dt className="flex items-center gap-1.5 font-semibold text-primary-dark">
                    <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Eligibility</span>
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">{course.eligibility}</dd>
                </div>

                <div className="border-b border-surface-border pb-3">
                  <dt className="flex items-center gap-1.5 font-semibold text-primary-dark">
                    <Award className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Affiliation</span>
                  </dt>
                  <dd className="mt-1 text-ink-muted">{course.affiliation}</dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 font-semibold text-primary-dark">
                    <Info className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Sanctioned Intake</span>
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {course.intakePlaceholder}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-panel border border-primary/20 bg-primary-light/60 p-6">
              <h2 className="font-heading text-lg font-bold text-primary-dark">
                Admission Information
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{course.admissionNote}</p>
              <a
                href={courseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5 w-full justify-center"
              >
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Courses */}
      <section className="border-t border-surface-border bg-surface-bg section-padding">
        <div className="container-page">
          <h2 className="font-heading text-2xl font-bold text-primary-dark">Related Programmes</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCourses.map((rel) => (
              <CourseCard key={rel.slug} course={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
