import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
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

  return (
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
        <div className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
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
            className="inline-flex xl:hidden items-center justify-center rounded-xl border border-surface-border bg-white p-2.5 text-primary-dark hover:bg-primary-light"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden overflow-hidden border-t border-surface-border bg-white"
          >
            <div className="container-page py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${isActive
                        ? 'bg-primary-light text-primary-dark font-semibold'
                        : 'text-ink hover:bg-surface-bg hover:text-primary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-2">
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire Now</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
