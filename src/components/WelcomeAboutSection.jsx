import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, CalendarDays, CheckSquare, UsersRound } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { COLLEGE_INFO } from '../data/collegeInfo';

const STATISTIC_ICONS = {
  'Alumni Network': UsersRound,
  'Established Since': CalendarDays,
  'Years of Excellence': Award,
};

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Our Vision & Mission',
    description:
      'Committed to nurturing an inclusive, academically vibrant learning community that expands higher education access across Padne and Kasaragod.',
  },
  {
    title: 'Academic Excellence',
    description:
      'Kannur University affiliated programmes supported by Microbiology and Computer Applications laboratories alongside attentive faculty mentorship.',
  },
  {
    title: 'Campus Life',
    description:
      'Supporting well-rounded student growth through departmental seminars, library study, cultural programmes, and campus sports.',
  },
];

export default function WelcomeAboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home-welcome"
      aria-label="About Sharaf Arts & Science College"
      className="rounded-t-[24px] sm:rounded-t-[32px] border-t border-b border-surface-border bg-white py-14 sm:py-16 lg:py-20 overflow-x-clip"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-center md:gap-8 lg:gap-14">
          {/* Left Side: Overlapping Image Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 relative mx-auto w-full max-w-[540px] pb-4 pt-3"
          >
            {/* Minimal Decorative Plus Signs (bottom-left) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-2 sm:left-4 z-0 text-[#2E7D50]/55"
            >
              <svg width="86" height="58" viewBox="0 0 86 58" fill="none">
                <path d="M16 4V16M10 10H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M68 18V30M62 24H74" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M28 40V52M22 46H34" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>

            {/* Subtle Top-Left Architectural Outline Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-[44%] w-[46%] rounded-2xl border-2 border-[#2E7D50]/30"
            />

            {/* Main Landscape Image (Upper-Left) */}
            <div className="relative z-10 ml-3 mt-3 w-[78%] sm:w-[75%] aspect-[4/3] overflow-hidden rounded-2xl border border-surface-border bg-primary-light shadow-soft">
              <img
                src="/images/college.jpeg"
                alt="Sharaf Arts & Science College campus building and courtyard in Padne, Kasaragod"
                width={1600}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_38%]"
              />
            </div>

            {/* Subtle Verified Establishment Year Seal */}
            <div
              aria-label={`Established in ${COLLEGE_INFO.established}`}
              className="absolute right-2 top-3 sm:right-6 sm:top-4 z-30 flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-4 border-white bg-[#174B35] text-center text-white shadow-card"
            >
              <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5EBDD]">
                Est.
              </span>
              <span className="font-heading text-lg sm:text-xl font-bold leading-tight text-white">
                {COLLEGE_INFO.established}
              </span>
              <span className="text-[8px] sm:text-[9px] font-medium uppercase tracking-wider text-[#E8F5E9]">
                Padne
              </span>
            </div>

            {/* Minimal Dotted Pattern (bottom-right behind/beside secondary image) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 z-0 text-[#2E7D50]/45"
            >
              <svg width="88" height="88" viewBox="0 0 88 88" fill="currentColor">
                {[0, 14, 28, 42, 56, 70].map((y) =>
                  [0, 14, 28, 42, 56, 70].map((x) => (
                    <circle key={`${x}-${y}`} cx={x + 6} cy={y + 6} r="2.2" />
                  ))
                )}
              </svg>
            </div>

            {/* Secondary Portrait Image Overlapping Bottom-Right (~30% overlap) */}
            <div className="relative z-20 ml-auto -mt-[28%] mr-4 sm:mr-8 w-[52%] sm:w-[48%] aspect-[3/4] overflow-hidden rounded-2xl border-4 border-white bg-primary-light shadow-card">
              <img
                src="/images/sharaf-welcome-students.webp"
                alt="Academic library study environment at Sharaf Arts & Science College"
                width={540}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Right Side: About Us Content */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#2E7D50]">
              ABOUT US
            </span>

            <h2 className="mt-2.5 font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.2] text-[#174B35]">
              Welcome to {COLLEGE_INFO.name}
            </h2>

            <p className="mt-4 border-l-4 border-[#2E7D50] pl-4 text-sm sm:text-[15px] leading-[1.7] text-[#202A26]">
              Sharaf Arts &amp; Science College is a premier self-financing institution{' '}
              <span className="font-semibold text-[#174B35]">
                affiliated with Kannur University
              </span>
              , serving the educational needs of Northern Kerala{' '}
              <span className="font-semibold text-[#174B35]">since 2003</span>. With{' '}
              <span className="font-semibold text-[#174B35]">
                over 23 years of academic experience
              </span>
              , the institution is committed to delivering{' '}
              <span className="font-semibold text-[#174B35]">
                rigorous, relevant and value-based education
              </span>
              .
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#68756D]">
              Guided by well-qualified faculty and a dedicated administration, the college strives to
              provide quality higher education and shape responsible future professionals.
            </p>

            {/* Three Highlight Points */}
            <ul className="mt-6 space-y-4">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E8F5E9] text-[#2E7D50]">
                    <CheckSquare className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-sm sm:text-[15px] font-bold text-[#174B35]">
                      {item.title}:
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#68756D]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Link to="/about" className="btn-primary">
                <span>Read More</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Institutional Statistics Highlights */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Institutional Milestones"
          className="mx-auto mt-8 sm:mt-10 max-w-2xl border-t border-[#E4EBE5] pt-6 sm:pt-8"
        >
          <div className="flex flex-wrap items-start justify-center gap-x-5 gap-y-5 sm:grid sm:grid-cols-3 sm:justify-items-center sm:gap-6">
            {COLLEGE_INFO.statistics.map((stat, idx) => {
              const Icon = STATISTIC_ICONS[stat.label] || Award;
              const ringRadius = 47;
              const ringCircumference = 2 * Math.PI * ringRadius;

              return (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col items-center text-center"
                >
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    duration={1200}
                  >
                    {({ progress, formatted }) => (
                      <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 lg:h-[120px] lg:w-[120px] flex-col items-center justify-center rounded-full bg-[#E8F5E9] shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-card">
                        {/* Synchronized Circular Progress Ring */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 100 100"
                          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r={ringRadius}
                            fill="none"
                            stroke="#C8E4CE"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r={ringRadius}
                            fill="none"
                            stroke="#2E7D50"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeDasharray={ringCircumference}
                            strokeDashoffset={ringCircumference * (1 - progress)}
                          />
                        </svg>

                        {/* Inner Content Synced with Count Progress */}
                        <div
                          style={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  transform: `scale(${0.92 + 0.08 * progress})`,
                                }
                          }
                          className="relative z-10 flex flex-col items-center justify-center"
                        >
                          <Icon
                            className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-[#2E7D50] transition-transform duration-300 group-hover:scale-110"
                            aria-hidden="true"
                          />
                          <div className="mt-1 font-heading text-lg sm:text-xl lg:text-2xl font-bold leading-none tracking-tight text-[#174B35]">
                            {formatted}
                          </div>
                        </div>
                      </div>
                    )}
                  </AnimatedCounter>
                  <p className="mt-2.5 font-heading text-xs sm:text-[13px] font-semibold text-[#174B35]">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
