import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COLLEGE_INFO } from '../data/collegeInfo';

const PRINCIPAL_SLIDES = [
  {
    id: 'welcome',
    heading: 'Message from the Principal',
    paragraphs: [
      COLLEGE_INFO.principal.message[0],
      COLLEGE_INFO.principal.message[1],
    ],
  },
  {
    id: 'vision',
    heading: 'Academic Vision & Commitment',
    paragraphs: [COLLEGE_INFO.vision, COLLEGE_INFO.principal.message[2]],
  },
  {
    id: 'philosophy',
    heading: 'Academic Philosophy',
    paragraphs: [COLLEGE_INFO.academicPhilosophy],
  },
];

export default function PrincipalMessageSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = PRINCIPAL_SLIDES[activeSlide];

  return (
    <section
      aria-label="A Message from the Principal"
      className="border-b border-[#E4EBE5] bg-[#E8F5E9] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Heading */}
        <h2 className="text-center font-heading text-2xl sm:text-3xl font-bold text-[#174B35]">
          A Message from the Principal
        </h2>

        {/* Overlapping Portrait + Wide Horizontal Rectangular Message Card */}
        <div className="relative mt-10 sm:mt-12">
          {/* Square / Slightly Rectangular Rounded Portrait Overlapping Left Edge */}
          <div className="relative z-10 mx-auto -mb-12 h-44 w-40 overflow-hidden rounded-2xl border-4 border-white bg-[#E8F5E9] shadow-card ring-1 ring-[#E4EBE5] md:absolute md:left-0 md:top-1/2 md:mb-0 md:h-52 md:w-44 md:-translate-y-1/2 lg:h-56 lg:w-48">
            <img
              src="/images/princi%20image.jpg"
              alt="Principal of Sharaf Arts & Science College, Padanna"
              width={200}
              height={224}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Wide Horizontal Rectangular Message Card */}
          <div className="rounded-2xl bg-[#174B35] px-6 pt-16 pb-8 text-white shadow-card sm:px-8 sm:pt-16 sm:pb-9 md:ml-[96px] md:py-9 md:pl-[112px] md:pr-9 lg:ml-[112px] lg:py-11 lg:pl-[128px] lg:pr-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                  {currentSlide.heading}
                </h3>

                <div className="mt-3.5 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-[#E8F5E9]/95">
                  {currentSlide.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 border-t border-white/15 pt-4">
              <p className="font-heading text-sm sm:text-base font-bold text-white">
                {COLLEGE_INFO.principal.name}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#D5EBDD]">Principal</p>
            </div>
          </div>
        </div>

        {/* Three Centered Pagination Indicators */}
        <div
          role="tablist"
          aria-label="Principal message slides"
          className="mt-6 flex items-center justify-center gap-2.5 md:pl-[96px] lg:pl-[112px]"
        >
          {PRINCIPAL_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${slide.heading}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#2E7D50]'
                    : 'w-5 bg-[#2E7D50]/25 hover:bg-[#2E7D50]/55'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
