import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  MapPin,
  Microscope,
  ShieldCheck,
  Users,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import FacilityCard from '../components/FacilityCard';
import HomeGallerySection from '../components/HomeGallerySection';
import HomeAcademicsSection from '../components/HomeAcademicsSection';
import HomeFaqSection from '../components/HomeFaqSection';
import WelcomeAboutSection from '../components/WelcomeAboutSection';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema, buildCollegeSchema, buildWebSiteSchema } from '../utils/structuredData';
import { COLLEGE_INFO } from '../data/collegeInfo';
import { FACILITIES } from '../data/facilities';

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Kannur University Affiliation',
    description:
      'Degree programmes structured and examined under Kannur University academic standards.',
  },
  {
    icon: Microscope,
    title: 'Dedicated Science & IT Labs',
    description:
      'Focused practical laboratories for Microbiology and Computer Applications.',
  },
  {
    icon: Users,
    title: 'Student-Centred Mentorship',
    description:
      'Supportive faculty guidance dedicated to empowering learners from Padne and Kasaragod.',
  },
  {
    icon: Building2,
    title: 'Peaceful Academic Campus',
    description:
      'Green, accessible campus at Kolangattumala, Kaithakkadu P.O., near Cheruvathur.',
  },
];

const RECOGNITION_ICONS = [Award, ShieldCheck, GraduationCap, CheckCircle2];

export default function Home() {
  const [visibleFacilitiesCount, setVisibleFacilitiesCount] = useState(3);
  const visibleFacilities = FACILITIES.slice(0, visibleFacilitiesCount);
  const hasMoreFacilities = visibleFacilitiesCount < FACILITIES.length;
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 460], [1, 0.96]);
  const heroDimOpacity = useTransform(scrollY, [0, 460], [0, 0.45]);
  const heroContentY = useTransform(scrollY, [0, 460], [0, 28]);
  const heroContentOpacity = useTransform(scrollY, [0, 400], [1, 0.25]);

  return (
    <>
      <SEO
        title={PAGE_SEO.home.title}
        description={PAGE_SEO.home.description}
        path={PAGE_SEO.home.path}
        keywords={PAGE_SEO.home.keywords}
        structuredData={[buildCollegeSchema(), buildWebSiteSchema(), buildBreadcrumbSchema([])]}
      />

      <div className="relative">
        {/* 1. Hero Banner (Sticky Stage Behind Welcome Overlay) */}
        <section className="sticky top-16 lg:top-[72px] z-0 flex min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] items-center overflow-hidden bg-[#174B35] text-white">
          <motion.img
            src="/images/college.jpeg"
            alt="Sharaf Arts & Science College campus building and courtyard in Padne, Kasaragod"
            width={1600}
            height={900}
            loading="eager"
            fetchpriority="high"
            style={prefersReducedMotion ? undefined : { scale: heroScale }}
            className="absolute inset-0 h-full w-full object-cover object-[50%_38%] will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#174B35]/80 via-[#174B35]/48 to-[#174B35]/15"
          />
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { opacity: heroDimOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#174B35]"
          />

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: heroContentY, opacity: heroContentOpacity }
            }
            className="container-page relative z-10 w-full py-9 sm:py-14 lg:py-16 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl"
            >
              <span className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-full border border-white/25 bg-white/10 px-3 sm:px-4 py-1.5 text-[11px] sm:text-sm font-medium text-[#E8F5E9] backdrop-blur-sm">
                <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#D5EBDD]" aria-hidden="true" />
                <span>Affiliated to {COLLEGE_INFO.affiliation} • Established {COLLEGE_INFO.established}</span>
              </span>

              <h1 className="mt-5 font-heading text-[26px] sm:text-4xl lg:text-[46px] font-bold tracking-tight text-white leading-[1.15]">
                Sharaf Arts &amp; Science College, Padne, Kasaragod
              </h1>

              <p className="mt-2.5 font-heading text-base sm:text-xl font-semibold text-[#E8F5E9]">
                {COLLEGE_INFO.tagline}
              </p>

              <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-lg leading-relaxed text-white/95">
                Welcome to {COLLEGE_INFO.name}, {COLLEGE_INFO.location.short}. Empowering students
                across Northern Kerala with quality undergraduate and postgraduate education in
                Microbiology, Commerce, Management, and Computer Applications.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-semibold text-[#174B35] shadow-md transition-colors hover:bg-[#E8F5E9]"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-transparent px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </motion.div>

            {/* Compact Recognition & Accreditation Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              aria-label="Accreditations and Recognition"
              className="mt-7 sm:mt-9 border-t border-white/20 pt-4 sm:pt-5"
            >
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-6 lg:flex lg:flex-nowrap lg:items-center lg:justify-between lg:gap-4">
                {COLLEGE_INFO.accreditations.map((label, index) => {
                  const Icon = RECOGNITION_ICONS[index] || CheckCircle2;
                  return (
                    <li
                      key={label}
                      className={`flex items-center gap-2 min-w-0 text-[11px] sm:text-xs lg:text-[13px] font-medium text-[#E8F5E9]/95 leading-snug ${
                        index > 0 ? 'lg:border-l lg:border-white/20 lg:pl-6' : ''
                      }`}
                    >
                      <Icon
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#D5EBDD]"
                        aria-hidden="true"
                      />
                      <span className="break-words">{label}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </motion.div>
        </section>

        {/* Overlay Curtain Wrapper Starting from Section 2 (Welcome Section) */}
        <div className="relative z-10 rounded-t-[24px] sm:rounded-t-[32px] bg-white shadow-[0_-18px_48px_-12px_rgba(23,75,53,0.24)]">
          {/* 2. Welcome / About the College — Overlapping Image Composition */}
          <WelcomeAboutSection />

          {/* 3. About the Institution (Retained Separately) */}
          <section className="border-b border-surface-border bg-white py-12 sm:py-14">
            <div className="container-page">
              <div className="rounded-panel border border-surface-border bg-[#E8F5E9] p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#174B35]">
                      About the Institution
                    </span>
                    <h2 className="mt-3 font-heading text-2xl font-bold text-[#174B35]">
                      Serving Padne &amp; Kasaragod Since 2003
                    </h2>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
                      {COLLEGE_INFO.management.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                    <ul className="space-y-2.5 text-sm text-ink">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                        <span>{COLLEGE_INFO.status}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                        <div>
                          <span>
                            {COLLEGE_INFO.location.addressLine1}, {COLLEGE_INFO.location.addressLine2},{' '}
                            {COLLEGE_INFO.location.district}
                          </span>
                          <span className="mt-1 block text-xs text-ink-muted">
                            Nearest NH Bus Stand: {COLLEGE_INFO.location.nearestBusStand} • Nearest
                            Railway Station: {COLLEGE_INFO.location.nearestRailway}
                          </span>
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                        <span>Undergraduate &amp; Postgraduate Degree Programmes</span>
                      </li>
                    </ul>

                    <Link to="/about" className="btn-primary w-full sm:w-auto self-start">
                      <span>Institutional History &amp; Vision</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Academic Programs */}
          <HomeAcademicsSection />

          {/* 5. Why Choose Sharaf College */}
          <section className="border-y border-surface-border bg-[#E8F5E9] section-padding">
            <div className="container-page">
              <SectionTitle
                eyebrow="Why Choose Sharaf College"
                title="Focused Academics in a Supportive Environment"
                description="Designed to support academic progress, laboratory readiness, and personal growth in Kasaragod district."
                align="center"
              />

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {WHY_CHOOSE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-card border border-surface-border bg-white p-6 shadow-soft"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-heading text-base font-bold text-[#174B35]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. Campus Facilities */}
          <section className="bg-white section-padding">
            <div className="container-page">
              <SectionTitle
                eyebrow="Campus Facilities"
                title="Infrastructure for Practical & Scholarly Learning"
                description="Libraries, science and computer laboratories, seminar halls, and open grounds supporting everyday campus life."
                align="center"
              />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleFacilities.map((facility, idx) => (
              <motion.div
                key={facility.id}
                initial={
                  idx >= 3 && !prefersReducedMotion ? { opacity: 0, y: 14 } : false
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
                className="flex h-full"
              >
                <FacilityCard facility={facility} compact />
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {hasMoreFacilities && (
              <button
                type="button"
                onClick={() =>
                  setVisibleFacilitiesCount((prev) => Math.min(prev + 3, FACILITIES.length))
                }
                className="btn-secondary"
              >
                <span>Check More</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {visibleFacilitiesCount > 3 && (
              <button
                type="button"
                onClick={() => setVisibleFacilitiesCount(3)}
                className="btn-secondary"
              >
                <span>Show Less</span>
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

          {/* 7. Campus Life Gallery */}
          <HomeGallerySection />

          {/* 8B. Frequently Asked Questions (Homepage Only) */}
          <HomeFaqSection />

          {/* 9. Admission Call to Action */}
          <section className="border-t border-surface-border bg-white py-14 sm:py-16">
            <div className="container-page">
              <div className="rounded-panel border border-surface-border bg-[#F6F9F6] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-soft">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#174B35]">
                    Admissions &amp; Enquiries
                  </span>
                  <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-[#174B35]">
                    Begin Your Degree Journey at Sharaf College, Padne
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-ink-muted">
                    Review course eligibility, Kannur University CAP guidelines, required documents, or
                    submit an admission enquiry to our office.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                  <Link
                    to="/courses"
                    className="btn-primary px-6 py-3.5"
                  >
                    <span>Explore Courses</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="btn-secondary px-6 py-3.5"
                  >
                    <span>Contact Us</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
