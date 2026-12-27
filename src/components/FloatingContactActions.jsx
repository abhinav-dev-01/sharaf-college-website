import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { COLLEGE_INFO } from '../data/collegeInfo';

export default function FloatingContactActions() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const isHome = pathname === '/';
  const [showOnHome, setShowOnHome] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setShowOnHome(true);
      return undefined;
    }

    const updateVisibility = () => {
      const welcomeEl = document.getElementById('home-welcome');
      if (!welcomeEl) {
        setShowOnHome(window.scrollY > 240);
        return;
      }

      const rect = welcomeEl.getBoundingClientRect();
      // Remain hidden on the top hero banner; reveal once scrolling brings section 2 into the center area
      const hasReachedSecondSection =
        window.scrollY > 140 && rect.top <= window.innerHeight * 0.52;
      setShowOnHome(hasReachedSecondSection);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [isHome]);

  const isVisible = !isHome || showOnHome;

  const whatsappUrl = `https://wa.me/${COLLEGE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    'Hello, I would like to enquire about admissions at Sharaf Arts & Science College, Padanna.'
  )}`;
  const telUrl = `tel:${COLLEGE_INFO.contact.primaryPhone.replace(/-/g, '')}`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="floating-contact-actions"
          aria-label="Quick contact actions"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2.5 sm:gap-3"
        >
          {/* WhatsApp Button with Authentic WhatsApp Logo SVG */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white transition-all duration-200 hover:scale-110 hover:bg-[#1EBE5D] focus-visible:outline-[#2E7D50]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              fill="currentColor"
              className="h-5 w-5 sm:h-6 sm:w-6"
              aria-hidden="true"
            >
              <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.458 1.71 6.4L3.2 28.8l6.564-1.694a12.74 12.74 0 0 0 6.24 1.694h.006c7.058 0 12.794-5.742 12.794-12.8 0-3.418-1.332-6.632-3.75-9.05A12.715 12.715 0 0 0 16.004 3.2Zm0 23.43h-.004a10.59 10.59 0 0 1-5.402-1.478l-.388-.23-3.894 1.004 1.04-3.796-.252-.402A10.567 10.567 0 0 1 5.388 16c0-5.854 4.762-10.616 10.616-10.616 2.834 0 5.498 1.104 7.502 3.11a10.54 10.54 0 0 1 3.106 7.506c0 5.854-4.762 10.63-10.608 10.63Zm5.822-7.954c-.318-.16-1.884-.93-2.176-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.584-1.886-1.77-2.204-.186-.318-.02-.49.14-.648.144-.144.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.622-.52-.538-.716-.548-.186-.01-.398-.012-.61-.012a1.17 1.17 0 0 0-.848.398c-.292.318-1.114 1.088-1.114 2.652 0 1.564 1.14 3.076 1.298 3.288.16.212 2.242 3.424 5.432 4.802.758.328 1.35.524 1.812.67.762.242 1.454.208 2.002.126.61-.09 1.884-.77 2.15-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372Z" />
            </svg>
          </a>

          {/* Call Button with Real Telephone Handset SVG */}
          <a
            href={telUrl}
            aria-label={`Call College Office (${COLLEGE_INFO.contact.primaryPhone})`}
            title={`Call ${COLLEGE_INFO.contact.primaryPhone}`}
            className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#2E7D50] text-white shadow-lg ring-2 ring-white transition-all duration-200 hover:scale-110 hover:bg-[#174B35] focus-visible:outline-[#2E7D50]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-[18px] w-[18px] sm:h-[22px] sm:w-[22px]"
              aria-hidden="true"
            >
              <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
