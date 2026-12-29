import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { COLLEGE_INFO } from '../data/collegeInfo';
import collegeLogo from '../assets/logo/sharaf-logo.png';

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Courses', to: '/courses' },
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
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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
              src={collegeLogo}
              alt="Sharaf Arts & Science College Emblem"
              width={44}
              height={44}
              className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <span className="block truncate font-heading text-[13px] sm:text-[15px] xl:text-base font-bold text-primary-dark leading-tight">
                {COLLEGE_INFO.name} Padne
              </span>
              <span className="block truncate text-[11px] sm:text-xs font-semibold text-ink-muted">
                {COLLEGE_INFO.location.state ? `Kasaragod, ${COLLEGE_INFO.location.state}` : 'Kasaragod, Kerala'} • {COLLEGE_INFO.affiliation}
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
                  `relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${isActive
                      ? 'bg-primary-light/70 text-primary-dark'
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
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Right-to-Left Half-Height Light Glass Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Soft Glass Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#174B35]/15 backdrop-blur-[2px]"
            />

            {/* Floating Right-to-Left Light Glass Half-Height Menu */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? false : { x: '100%', opacity: 0.9 }}
              animate={{ x: 0, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%', opacity: 0.9 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-x-0 top-16 flex max-h-[55vh] w-full flex-col overflow-hidden rounded-b-2xl border-b border-white/80 bg-white/80 backdrop-blur-xl ring-1 ring-[#D5EBDD]/80 shadow-[0_18px_45px_-12px_rgba(23,75,53,0.24)]"
            >
              <div className="flex items-center justify-between border-b border-[#E4EBE5]/70 px-4 py-2.5">
                <span className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#2E7D50]">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/70 text-[#174B35] transition-colors hover:bg-[#E8F5E9]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto px-3 py-2.5 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${isActive
                          ? 'bg-[#E8F5E9]/90 text-[#174B35] border border-[#D5EBDD]/70'
                          : 'text-[#202A26] hover:bg-white/70 hover:text-[#2E7D50]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-3.5 w-3.5 opacity-55" aria-hidden="true" />
                  </NavLink>
                ))}
              </div>

              <div className="border-t border-[#E4EBE5]/70 bg-white/50 p-3">
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center py-2.5 text-xs sm:text-sm"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire Now</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
