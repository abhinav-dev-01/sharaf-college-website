import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronRight, Phone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { COLLEGE_INFO } from '../data/collegeInfo';
import logoSvg from '../assets/logo/sharaf-logo.svg';

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        aria-label="Primary Navigation"
        className="sticky top-0 z-40 border-b border-surface-border bg-white/95 backdrop-blur-md shadow-sm"
      >
        <div className="container-page flex h-16 lg:h-[72px] items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 focus-visible:outline-primary"
            aria-label="Sharaf Arts & Science College Home"
          >
            <img
              src={logoSvg}
              alt="Sharaf Arts & Science College Emblem"
              width={42}
              height={42}
              className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl"
            />
            <div className="min-w-0">
              <span className="block truncate font-heading text-sm sm:text-base font-bold text-primary-dark leading-tight">
                {COLLEGE_INFO.name}
              </span>
              <span className="block truncate text-[11px] sm:text-xs font-medium text-ink-muted">
                {COLLEGE_INFO.location.short} • {COLLEGE_INFO.affiliation}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-light/70 text-primary-dark font-semibold'
                      : 'text-ink hover:bg-surface-bg hover:text-primary after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary/60 after:transition-transform after:duration-200 hover:after:scale-x-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/enquiry"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Enquire Now</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-surface-border bg-white p-2.5 text-primary-dark hover:bg-primary-light"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-glass-drawer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Light Glass Left-to-Right Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Soft Frosted Backdrop */}
            <motion.div
              key="mobile-nav-backdrop"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#174B35]/20 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />

            {/* Sliding Left-to-Right Light Glass Menu Panel */}
            <motion.aside
              id="mobile-glass-drawer"
              key="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? false : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: '-100%' } : { x: '-100%' }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="fixed inset-y-0 left-0 z-50 flex w-[82vw] max-w-[320px] flex-col justify-between border-r border-white/70 bg-white/82 backdrop-blur-xl shadow-[8px_0_32px_-8px_rgba(23,75,53,0.18)] lg:hidden"
            >
              {/* Top Brand Bar inside Glass Drawer */}
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#E4EBE5]/80 px-4 py-4">
                  <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 min-w-0"
                  >
                    <img
                      src={logoSvg}
                      alt="Sharaf Arts & Science College Emblem"
                      width={36}
                      height={36}
                      className="h-9 w-9 shrink-0 rounded-xl"
                    />
                    <div className="min-w-0">
                      <span className="block truncate font-heading text-sm font-bold text-[#174B35] leading-tight">
                        {COLLEGE_INFO.shortName}
                      </span>
                      <span className="block truncate text-[11px] font-medium text-[#68756D]">
                        {COLLEGE_INFO.affiliation}
                      </span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E4EBE5] bg-white/80 text-[#174B35] transition-colors hover:bg-[#E8F5E9]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Drawer Links */}
                <div className="px-3.5 py-4 space-y-1.5 overflow-y-auto">
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-all ${
                          isActive
                            ? 'border border-[#D5EBDD] bg-[#E8F5E9]/90 font-semibold text-[#174B35] shadow-sm'
                            : 'font-medium text-[#202A26] hover:bg-white/75 hover:text-[#2E7D50]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <ChevronRight
                            className={`h-4 w-4 transition-colors ${
                              isActive ? 'text-[#2E7D50]' : 'text-[#68756D]/60'
                            }`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* Bottom CTA & Quick Office Strip */}
              <div className="border-t border-[#E4EBE5]/80 bg-white/55 p-4 space-y-3">
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire Now</span>
                </Link>

                <a
                  href={`tel:${COLLEGE_INFO.contact.primaryPhone.replace(/-/g, '')}`}
                  className="flex items-center justify-between rounded-xl border border-[#D5EBDD]/80 bg-[#E8F5E9]/70 px-3.5 py-2.5 text-xs font-medium text-[#174B35] transition-colors hover:bg-[#E8F5E9]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#2E7D50]" aria-hidden="true" />
                    <span>Office: {COLLEGE_INFO.contact.primaryPhone}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#2E7D50]">Call</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
