import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building,
  Bus,
  Compass,
  MapPin,
  TrainFront,
} from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import SectionTitle from '../components/SectionTitle';
import PrincipalMessageSection from '../components/PrincipalMessageSection';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema, buildCollegeSchema } from '../utils/structuredData';
import { COLLEGE_INFO } from '../data/collegeInfo';

export default function About() {
  const breadcrumbs = [{ name: 'About Us', path: '/about' }];

  return (
    <>
      <SEO
        title={PAGE_SEO.about.title}
        description={PAGE_SEO.about.description}
        path={PAGE_SEO.about.path}
        keywords={PAGE_SEO.about.keywords}
        structuredData={[buildCollegeSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <Breadcrumb items={breadcrumbs} />

      {/* Compact Institutional Banner */}
      <section className="relative overflow-hidden bg-[#174B35] text-white">
        <img
          src="/images/college.jpeg"
          alt="Sharaf Arts & Science College campus courtyard in Padne, Kasaragod"
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#174B35]/90 via-[#174B35]/78 to-[#174B35]/65"
        />

        <div className="container-page relative z-10 py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E8F5E9] backdrop-blur-sm">
                About the Institution
              </span>
              <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
                About {COLLEGE_INFO.name}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E8F5E9]/95">
                Established in {COLLEGE_INFO.established} at Padne in Kasaragod district,{' '}
                {COLLEGE_INFO.name} is a self-financing institution approved by the Government of
                Kerala and affiliated with {COLLEGE_INFO.affiliation}.
              </p>
            </div>

            <div className="lg:col-span-4">
              <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#D5EBDD]">
                    Established
                  </dt>
                  <dd className="mt-0.5 font-heading text-base font-bold text-white">
                    {COLLEGE_INFO.established}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#D5EBDD]">
                    Affiliation
                  </dt>
                  <dd className="mt-0.5 font-heading text-sm font-semibold text-white">
                    {COLLEGE_INFO.affiliation}
                  </dd>
                </div>
                <div className="col-span-2 border-t border-white/15 pt-2.5">
                  <dt className="text-[11px] uppercase tracking-wider text-[#D5EBDD]">
                    Owned &amp; Run By
                  </dt>
                  <dd className="mt-0.5 font-heading text-sm font-semibold text-white">
                    {COLLEGE_INFO.management.name}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* About & Management */}
      <section className="border-b border-[#E4EBE5] bg-white py-10 sm:py-12">
        <div className="container-page grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6 space-y-4">
            <SectionTitle
              eyebrow="Management & Governance"
              title={`Owned and Run by ${COLLEGE_INFO.management.name}`}
            />
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#68756D]">
              {COLLEGE_INFO.management.description}
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#68756D]">
              Since its inception in {COLLEGE_INFO.established}, the college has focused on bridging
              higher education access gaps in coastal Padne and adjoining regions, creating a
              safe, disciplined, and academically focused environment supportive of young women and
              regional learners pursuing undergraduate and postgraduate degrees.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="flex items-start gap-3 rounded-xl border border-[#E4EBE5] bg-[#F6F9F6] p-3.5">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-bold text-[#174B35]">
                    {COLLEGE_INFO.affiliation}
                  </p>
                  <p className="text-xs text-[#68756D]">Recognised University Affiliation</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#E4EBE5] bg-[#F6F9F6] p-3.5">
                <Building className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-bold text-[#174B35]">
                    Established {COLLEGE_INFO.established}
                  </p>
                  <p className="text-xs text-[#68756D]">Govt. Approved Self-Financing</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E4EBE5] bg-[#E8F5E9] shadow-card">
              <img
                src="/images/college.jpeg"
                alt="Sharaf Arts & Science College academic building and courtyard in Padne, Kasaragod"
                width={1600}
                height={900}
                className="aspect-[16/9] w-full object-cover object-[50%_38%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message (Same as Homepage Section, Placed Above Vision & Mission) */}
      <PrincipalMessageSection />

      {/* Vision & Mission */}
      <section className="border-b border-[#E4EBE5] bg-white py-10 sm:py-12">
        <div className="container-page">
          <SectionTitle
            eyebrow="Guiding Principles"
            title="Vision & Mission"
            description="Our core educational purpose and commitments in serving students across Padne and Kasaragod."
            align="center"
          />

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Vision Card — Featured Deep Green Editorial Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#174B35] p-6 sm:p-7 text-white shadow-card">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#D5EBDD] border border-white/15">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5EBDD]">
                    Institutional Vision
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold text-white">
                  Our Vision
                </h3>

                <blockquote className="mt-4 border-l-2 border-[#4EA776] pl-4 text-sm sm:text-base leading-relaxed text-[#E8F5E9]">
                  {COLLEGE_INFO.vision}
                </blockquote>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5EBDD]/80">
                  Core Values
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-white/90">
                  <span>Academic Discipline</span>
                  <span aria-hidden="true" className="text-[#4EA776]">•</span>
                  <span>Scientific Temper</span>
                  <span aria-hidden="true" className="text-[#4EA776]">•</span>
                  <span>Inclusive Access</span>
                </div>
              </div>
            </div>

            {/* Mission Card — Structured White Card with Top Accent */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#E4EBE5] border-t-4 border-t-[#2E7D50] bg-white p-6 sm:p-7 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D50]">
                      Our Commitment
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#174B35] leading-tight">
                      Our Mission
                    </h3>
                  </div>
                </div>
              </div>

              <ol className="mt-5 space-y-3">
                {COLLEGE_INFO.mission.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E4EBE5] bg-[#F6F9F6] p-3.5 sm:p-4"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E8F5E9] font-heading text-xs font-bold text-[#174B35]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#202A26]">{point}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional History */}
      <section className="border-b border-[#E4EBE5] bg-[#F6F9F6] py-10 sm:py-12">
        <div className="container-page">
          <SectionTitle
            eyebrow="Institutional History"
            title="Milestones in Educational Service"
            description="Key chapters in the growth of Sharaf Arts & Science College, Padne."
            align="center"
          />

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {COLLEGE_INFO.history.map((milestone) => (
              <div
                key={milestone.year}
                className="rounded-2xl border border-[#E4EBE5] bg-white p-5 sm:p-6 shadow-soft transition-colors hover:border-[#D5EBDD]"
              >
                <span className="inline-block rounded-lg bg-[#E8F5E9] px-3 py-1 font-heading text-xs font-bold text-[#174B35]">
                  {milestone.year}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#174B35]">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68756D]">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Philosophy & College Location */}
      <section className="bg-white py-10 sm:py-12">
        <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center rounded-2xl border border-[#E4EBE5] bg-[#F6F9F6] p-6 shadow-soft">
            <h2 className="font-heading text-xl font-bold text-[#174B35]">
              Academic Philosophy
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#68756D]">
              {COLLEGE_INFO.academicPhilosophy}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#D5EBDD] bg-[#E8F5E9]/60 p-6 shadow-soft">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#174B35]">
                College Location &amp; Next Steps
              </h2>
              <p className="mt-2.5 flex items-start gap-2 text-sm text-[#202A26]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                <span>{COLLEGE_INFO.location.fullAddress}</span>
              </p>
              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#202A26]">
                <li className="flex items-center gap-2">
                  <Bus className="h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#174B35]">
                      Nearest NH Bus Stand:
                    </strong>{' '}
                    {COLLEGE_INFO.location.nearestBusStand}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <TrainFront className="h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#174B35]">
                      Nearest Railway Station:
                    </strong>{' '}
                    {COLLEGE_INFO.location.nearestRailway}
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link to="/courses" className="btn-primary text-xs sm:text-sm py-2.5 px-4">
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn-secondary text-xs sm:text-sm py-2.5 px-4">
                <span>Directions &amp; Map</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
