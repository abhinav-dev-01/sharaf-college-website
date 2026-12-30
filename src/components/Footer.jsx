import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeInfo';
import { COURSES } from '../data/courses';
import collegeLogo from '../assets/logo/sharaf-logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-page py-8 lg:py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand & Institution Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src={collegeLogo}
                alt="Sharaf Arts & Science College Logo"
                width={42}
                height={42}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <div>
                <h2 className="font-heading text-sm sm:text-base font-bold text-white leading-snug">
                  {COLLEGE_INFO.name}
                </h2>
                <p className="text-[11px] text-primary-soft">
                  {COLLEGE_INFO.location.short}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-white/80">
              Established in {COLLEGE_INFO.established}. Owned and run by {COLLEGE_INFO.management.name}.
              Affiliated to {COLLEGE_INFO.affiliation} and approved by the Government of Kerala.
            </p>
            <div className="inline-flex items-center rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-primary-light">
              <span>{COLLEGE_INFO.tagline}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-soft">
              Navigation
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[13px]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Courses', to: '/courses' },
                { label: 'Campus Facilities', to: '/facilities' },
                { label: 'Photo Gallery', to: '/gallery' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/80 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-soft">
              Academic Programs
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[13px]">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="text-white/80 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-primary-soft">
              Campus Contact
            </h3>
            <ul className="mt-2.5 space-y-2 text-[13px] text-white/85">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-soft" aria-hidden="true" />
                <div className="text-xs leading-relaxed">
                  <span>
                    {COLLEGE_INFO.location.addressLine1}, {COLLEGE_INFO.location.addressLine2},{' '}
                    {COLLEGE_INFO.location.district}, {COLLEGE_INFO.location.state} –{' '}
                    {COLLEGE_INFO.location.pinCode}
                  </span>
                  <span className="mt-1 block text-[11px] text-white/75">
                    Nearest NH Bus Stand: {COLLEGE_INFO.location.nearestBusStand}
                  </span>
                  <span className="block text-[11px] text-white/75">
                    Nearest Railway Station: {COLLEGE_INFO.location.nearestRailway}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-soft" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-xs">
                  {COLLEGE_INFO.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/-/g, '')}`}
                      className="hover:text-white"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-soft" aria-hidden="true" />
                <div className="space-y-0.5 text-xs">
                  {COLLEGE_INFO.contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block hover:text-white break-all"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-soft" aria-hidden="true" />
                <span className="text-[11px] leading-relaxed text-white/75">
                  Mon–Sat: 9:30 AM – 4:30 PM (Closed on 2nd Sat, Sun &amp; Public Holidays)
                </span>
              </li>
            </ul>

            <a
              href={COLLEGE_INFO.location.googleMapsQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary-soft hover:text-white"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/15">
        <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-2 py-3.5 text-[11px] sm:text-xs text-white/75">
          <p>
            © {currentYear} {COLLEGE_INFO.name}, Padne. Owned and run by {COLLEGE_INFO.management.name}.
          </p>
          <p>Affiliated to {COLLEGE_INFO.affiliation}, Kerala</p>
        </div>
      </div>
    </footer>
  );
}
