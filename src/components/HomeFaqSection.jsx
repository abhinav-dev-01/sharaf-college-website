import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const FAQ_ITEMS = [
  {
    question: 'Which university is Sharaf Arts & Science College affiliated to?',
    answer:
      'Sharaf Arts & Science College, Padne is affiliated with Kannur University and approved by the Government of Kerala as a self-financing college established in 2003, owned and run by Sharaf Arts & Science College Committee, Padne.',
  },
  {
    question: 'What undergraduate and postgraduate programmes are offered?',
    answer:
      'The college offers four undergraduate programmes (BBA - Travel and Tourism Management, B.Com with Computer Application, Bachelor of Computer Application (BCA), and B.Sc. Microbiology) and one postgraduate programme (M.Sc. Microbiology).',
  },
  {
    question: 'How are admissions conducted for UG and PG programmes?',
    answer:
      'Admissions are conducted through the Kannur University Centralized Allotment Process (CAP) and College Management Quota guidelines as per prevailing university eligibility regulations.',
  },
  {
    question: 'What academic facilities are available on campus?',
    answer:
      'The campus features a Central Academic Library, dedicated Microbiology Laboratories, a Computer Laboratory, well-ventilated classrooms, a seminar hall, and campus sports grounds.',
  },
  {
    question: 'Where is the college located and how can visitors reach the campus?',
    answer:
      'The campus is located at Kolangattumala, Kaithakkadu P.O., via Cheruvathur, Padne in Kasaragod district, Kerala (PIN 671313) along NH-66. Nearest NH Bus Stand: Cheruvathur 3 KM. Nearest Railway Station: Cheruvathur 2.5 KM.',
  },
  {
    question: 'What are the College Office hours for enquiries?',
    answer:
      'The College Office is open Monday to Saturday from 9:30 AM to 4:30 PM, and closed on Second Saturdays, Sundays, and Public Holidays. Confirm office timings before visiting on 04672080800.',
  },
];

export default function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="border-t border-[#E4EBE5] bg-[#F6F9F6] py-12 sm:py-16"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8F5E9] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E7D50] font-heading">
            FAQ
          </span>
          <h2
            id="home-faq-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#174B35] sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#68756D]">
            Common questions about programmes, affiliation, campus facilities, and office timings.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `home-faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-200 ${
                  isOpen ? 'border-[#2E7D50]/35 shadow-soft' : 'border-[#E4EBE5]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F6F9F6]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D50]"
                >
                  <span className="font-heading text-sm sm:text-base font-semibold text-[#174B35]">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isOpen ? 'bg-[#E8F5E9] text-[#2E7D50]' : 'bg-[#F6F9F6] text-[#68756D]'
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E4EBE5]/80 px-5 pt-3 pb-4 text-xs sm:text-sm leading-relaxed text-[#68756D]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
