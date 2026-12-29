import { useState } from 'react';
import {
  AlertCircle,
  Bus,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
  TrainFront,
} from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema, buildCollegeSchema } from '../utils/structuredData';
import { COLLEGE_INFO } from '../data/collegeInfo';
import { submitFormPayload, validateEnquiryForm } from '../utils/formHandler';

export default function Contact() {
  const breadcrumbs = [{ name: 'Contact Us', path: '/contact' }];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitResult(null);
    const validationErrors = validateEnquiryForm(formData, 'contact');
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await submitFormPayload(formData, 'contact');
    setIsSubmitting(false);
    setSubmitResult(result);

    if (result.status === 'success') {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }
  };

  return (
    <>
      <SEO
        title={PAGE_SEO.contact.title}
        description={PAGE_SEO.contact.description}
        path={PAGE_SEO.contact.path}
        keywords={PAGE_SEO.contact.keywords}
        structuredData={[buildCollegeSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <Breadcrumb items={breadcrumbs} />

      {/* Top Banner with College Campus Photograph */}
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
          className="absolute inset-0 bg-gradient-to-r from-[#174B35]/90 via-[#174B35]/78 to-[#174B35]/62"
        />

        <div className="container-page relative z-10 py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E8F5E9] backdrop-blur-sm">
                Get in Touch
              </span>
              <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Contact {COLLEGE_INFO.name}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E8F5E9]/95">
                Reach the College Office in Padne, Kasaragod for admission queries, academic
                verification, or campus directions.
              </p>
            </div>

            <div className="lg:col-span-4">
              <dl className="space-y-2.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#D5EBDD]">Office Phone</dt>
                  <dd className="font-heading font-semibold text-white">
                    <a
                      href={`tel:${COLLEGE_INFO.contact.primaryPhone.replace(/-/g, '')}`}
                      className="hover:underline"
                    >
                      {COLLEGE_INFO.contact.primaryPhone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-2.5">
                  <dt className="text-[#D5EBDD]">Email</dt>
                  <dd className="font-medium text-white truncate">
                    <a
                      href={`mailto:${COLLEGE_INFO.contact.primaryEmail}`}
                      className="hover:underline"
                    >
                      {COLLEGE_INFO.contact.primaryEmail}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-2.5">
                  <dt className="text-[#D5EBDD]">Office Hours</dt>
                  <dd className="font-medium text-white">Mon–Fri, 9:30 AM – 4:30 PM</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Contact Details + Enquiry Form + Full-Width Map */}
      <section className="bg-white py-10 sm:py-12">
        <div className="container-page space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Unified Institutional Contact Directory + Directions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="flex-1 rounded-2xl border border-[#E4EBE5] bg-[#F6F9F6] p-5 sm:p-6 shadow-soft divide-y divide-[#E4EBE5]">
                {/* Address */}
                <div className="flex items-start gap-3.5 pb-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm sm:text-base font-bold text-[#174B35]">
                      College Address
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#68756D]">
                      {COLLEGE_INFO.name}, {COLLEGE_INFO.location.addressLine1},{' '}
                      {COLLEGE_INFO.location.addressLine2}, {COLLEGE_INFO.location.district},{' '}
                      {COLLEGE_INFO.location.state} – {COLLEGE_INFO.location.pinCode}
                    </p>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="flex items-start gap-3.5 py-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm sm:text-base font-bold text-[#174B35]">
                      Phone &amp; WhatsApp
                    </h2>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm">
                      {COLLEGE_INFO.contact.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/-/g, '')}`}
                          className="font-medium text-[#2E7D50] hover:text-[#174B35]"
                        >
                          Call: {phone}
                        </a>
                      ))}
                      <a
                        href={`https://wa.me/${COLLEGE_INFO.contact.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#2E7D50] hover:text-[#174B35]"
                      >
                        WhatsApp: {COLLEGE_INFO.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Addresses */}
                <div className="flex items-start gap-3.5 py-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-heading text-sm sm:text-base font-bold text-[#174B35]">
                      Email Addresses
                    </h2>
                    <div className="mt-1 space-y-0.5 text-xs sm:text-sm">
                      {COLLEGE_INFO.contact.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="block font-medium text-[#2E7D50] hover:text-[#174B35] break-all"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex items-start gap-3.5 pt-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm sm:text-base font-bold text-[#174B35]">
                      Office Hours
                    </h2>
                    <ul className="mt-1 space-y-1 text-xs sm:text-sm text-[#68756D]">
                      {COLLEGE_INFO.contact.officeHours.map((row) => (
                        <li key={row.days}>
                          <span className="font-medium text-[#202A26]">{row.days}:</span> {row.time}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Campus Directions */}
              <div className="rounded-2xl border border-[#D5EBDD] bg-[#E8F5E9]/70 p-5 sm:p-6 shadow-soft">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2E7D50] text-white">
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm sm:text-base font-bold text-[#174B35]">
                      Campus Directions
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#202A26]/85">
                      Located at Kolangattumala, Kaithakkadu P.O. in Padne, accessible via
                      Cheruvathur along NH-66.
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#202A26]">
                      <li className="flex items-center gap-2">
                        <Bus className="h-3.5 w-3.5 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-[#174B35]">
                            Nearest NH Bus Stand:
                          </strong>{' '}
                          {COLLEGE_INFO.location.nearestBusStand}
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <TrainFront className="h-3.5 w-3.5 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-[#174B35]">
                            Nearest Railway Station:
                          </strong>{' '}
                          {COLLEGE_INFO.location.nearestRailway}
                        </span>
                      </li>
                    </ul>
                    <a
                      href={COLLEGE_INFO.location.googleMapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#174B35] hover:text-[#2E7D50]"
                    >
                      <span>Get Directions on Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Elevated Contact Form */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#E4EBE5] border-t-4 border-t-[#2E7D50] bg-white p-6 sm:p-7 shadow-soft">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D50]">
                  Enquiry Desk
                </span>
                <h2 className="mt-1 font-heading text-2xl font-bold text-[#174B35]">
                  Send a Message
                </h2>
                <p className="mt-1.5 text-sm text-[#68756D]">
                  Use this form to send admission or general academic enquiries to the College Office.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-[#174B35]">
                        Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs sm:text-sm font-medium text-[#174B35]">
                        Phone <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit phone number"
                        className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-[#174B35]">
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-xs sm:text-sm font-medium text-[#174B35]">
                        Subject <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g., Course / Admission Query"
                        className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-[#174B35]">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here"
                      className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full sm:w-auto disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {submitResult && (
                <div
                  role="status"
                  className={`mt-5 rounded-xl border p-4 text-sm ${submitResult.status === 'success'
                    ? 'border-[#2E7D50]/40 bg-[#E8F5E9] text-[#174B35]'
                    : submitResult.status === 'unconfigured'
                      ? 'border-amber-200 bg-amber-50 text-amber-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                >
                  <div className="flex items-start gap-2.5">
                    {submitResult.status === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7D50]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    )}
                    <div className="space-y-3">
                      <p className="leading-relaxed">{submitResult.message}</p>
                      {submitResult.mailtoUrl && (
                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href={submitResult.mailtoUrl}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#174B35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2E7D50]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open in Email App</span>
                          </a>
                          <a
                            href={`tel:${COLLEGE_INFO.contact.primaryPhone.replace(/-/g, '')}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4EBE5] bg-white px-4 py-2 text-xs font-semibold text-[#174B35] hover:bg-[#F6F9F6]"
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Call {COLLEGE_INFO.contact.primaryPhone}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Full-Width Campus Map */}
          <div className="overflow-hidden rounded-2xl border border-[#E4EBE5] bg-[#F6F9F6] shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4EBE5] px-5 py-3.5">
              <div>
                <h2 className="font-heading text-base font-bold text-[#174B35]">
                  Campus Location Map (Padne, Kasaragod)
                </h2>
                <p className="text-xs text-[#68756D]">
                  {COLLEGE_INFO.location.addressLine1}, {COLLEGE_INFO.location.addressLine2},{' '}
                  {COLLEGE_INFO.location.district}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#174B35]">
                  Nearest NH Bus Stand: {COLLEGE_INFO.location.nearestBusStand} • Nearest Railway
                  Station: {COLLEGE_INFO.location.nearestRailway}
                </p>
              </div>
              <a
                href={COLLEGE_INFO.location.googleMapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5EBDD] bg-white px-3 py-1.5 text-xs font-semibold text-[#174B35] transition-colors hover:bg-[#E8F5E9]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Sharaf Arts & Science College Padne Map"
              src={COLLEGE_INFO.location.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 sm:h-72 w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
