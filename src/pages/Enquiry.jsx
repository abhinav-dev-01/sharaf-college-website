import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Phone,
} from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema, buildCollegeSchema } from '../utils/structuredData';
import { COLLEGE_INFO } from '../data/collegeInfo';
import { COURSES } from '../data/courses';
import { validateEnquiryForm } from '../utils/formHandler';
import { buildWhatsappUrl as buildCollegeWhatsappUrl } from '../utils/whatsapp';

function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.458 1.71 6.4L3.2 28.8l6.564-1.694a12.74 12.74 0 0 0 6.24 1.694h.006c7.058 0 12.794-5.742 12.794-12.8 0-3.418-1.332-6.632-3.75-9.05A12.715 12.715 0 0 0 16.004 3.2Zm0 23.43h-.004a10.59 10.59 0 0 1-5.402-1.478l-.388-.23-3.894 1.004 1.04-3.796-.252-.402A10.567 10.567 0 0 1 5.388 16c0-5.854 4.762-10.616 10.616-10.616 2.834 0 5.498 1.104 7.502 3.11a10.54 10.54 0 0 1 3.106 7.506c0 5.854-4.762 10.63-10.608 10.63Zm5.822-7.954c-.318-.16-1.884-.93-2.176-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.584-1.886-1.77-2.204-.186-.318-.02-.49.14-.648.144-.144.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.622-.52-.538-.716-.548-.186-.01-.398-.012-.61-.012a1.17 1.17 0 0 0-.848.398c-.292.318-1.114 1.088-1.114 2.652 0 1.564 1.14 3.076 1.298 3.288.16.212 2.242 3.424 5.432 4.802.758.328 1.35.524 1.812.67.762.242 1.454.208 2.002.126.61-.09 1.884-.77 2.15-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372Z" />
    </svg>
  );
}

export default function Enquiry() {
  const [searchParams] = useSearchParams();
  const initialCourseParam = searchParams.get('course') || '';

  const matchedInitialCourse =
    COURSES.find(
      (c) =>
        c.name.toLowerCase() === initialCourseParam.toLowerCase() ||
        c.slug.toLowerCase() === initialCourseParam.toLowerCase()
    )?.name || '';

  const breadcrumbs = [{ name: 'Enquire Now', path: '/enquiry' }];

  const [formData, setFormData] = useState({
    studentName: '',
    phone: '',
    email: '',
    course: matchedInitialCourse,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState('');

  useEffect(() => {
    if (matchedInitialCourse) {
      setFormData((prev) => ({ ...prev, course: matchedInitialCourse }));
    }
  }, [matchedInitialCourse]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (preparedWhatsappUrl) {
      setPreparedWhatsappUrl('');
    }
  };

  const buildWhatsappUrl = (fields) => {
    const lines = [
      'Hello Sharaf Arts & Science College, Padne,',
      'I would like to make an admission enquiry.',
      '',
      `Student Name: ${fields.studentName.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      `Email: ${fields.email.trim()}`,
      `Programme: ${fields.course}`,
      `Message: ${fields.message.trim()}`,
    ];
    return buildCollegeWhatsappUrl(lines.join('\n'));
  };

  const handleWhatsappEnquiry = (e) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(formData, 'admission');
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedWhatsappUrl('');
      return;
    }

    const url = buildWhatsappUrl(formData);
    setPreparedWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SEO
        title={PAGE_SEO.enquiry.title}
        description={PAGE_SEO.enquiry.description}
        path={PAGE_SEO.enquiry.path}
        keywords={PAGE_SEO.enquiry.keywords}
        structuredData={[buildCollegeSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <Breadcrumb items={breadcrumbs} />

      {/* Compact Campus Banner */}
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
                Academic &amp; Admission Enquiry
              </span>
              <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Enquire Now
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E8F5E9]/95">
                Reach out to the Admissions Desk at {COLLEGE_INFO.name}, Padne for programme
                eligibility, Kannur University CAP guidelines, and seat availability across our UG
                and PG courses.
              </p>
            </div>

            <div className="lg:col-span-4">
              <dl className="space-y-2.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#D5EBDD]">Affiliation</dt>
                  <dd className="font-heading font-semibold text-white">
                    {COLLEGE_INFO.affiliation}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-2.5">
                  <dt className="text-[#D5EBDD]">Programmes</dt>
                  <dd className="font-heading font-semibold text-white">
                    4 UG &amp; 1 PG Courses
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-2.5">
                  <dt className="text-[#D5EBDD]">Admission Desk</dt>
                  <dd className="font-semibold text-white">
                    <a
                      href={`tel:${COLLEGE_INFO.contact.primaryPhone.replace(/-/g, '')}`}
                      className="hover:underline"
                    >
                      {COLLEGE_INFO.contact.primaryPhone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Main Enquiry Form + Programme Info */}
      <section className="bg-white py-10 sm:py-12">
        <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Enquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E4EBE5] border-t-4 border-t-[#2E7D50] bg-white p-6 sm:p-7 shadow-soft">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D50]">
              Student Enquiry Form
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold text-[#174B35]">
              Request Programme &amp; Admission Information
            </h2>
            <p className="mt-1.5 text-sm text-[#68756D]">
              Fill in your details below and connect directly with our Admissions Desk on WhatsApp.
            </p>

            <form onSubmit={handleWhatsappEnquiry} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-xs sm:text-sm font-medium text-[#174B35]"
                  >
                    Student Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Applicant full name"
                    className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                  />
                  {errors.studentName && (
                    <p className="mt-1 text-xs text-red-600">{errors.studentName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs sm:text-sm font-medium text-[#174B35]"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs sm:text-sm font-medium text-[#174B35]"
                  >
                    Email Address <span className="text-red-600">*</span>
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
                  <label
                    htmlFor="course"
                    className="block text-xs sm:text-sm font-medium text-[#174B35]"
                  >
                    Programme Interested In <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select a programme</option>
                    {COURSES.map((course) => (
                      <option key={course.slug} value={course.name}>
                        {course.name} ({course.level})
                      </option>
                    ))}
                  </select>
                  {errors.course && <p className="mt-1 text-xs text-red-600">{errors.course}</p>}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-medium text-[#174B35]"
                >
                  Message / Query <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ask about eligibility, Kannur University CAP registration, or campus visit timings..."
                  className="mt-1.5 w-full rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]/60 px-3.5 py-2.5 text-sm text-[#202A26] focus:border-[#2E7D50] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#1FA855] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#178E45] focus-visible:outline-[#2E7D50]"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </form>

            {preparedWhatsappUrl && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#D5EBDD] bg-[#E8F5E9] p-4 text-xs sm:text-sm text-[#174B35]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                <p className="leading-relaxed">
                  WhatsApp has been prepared with your enquiry details. If the chat window did not
                  open automatically,{' '}
                  <a
                    href={preparedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline hover:text-[#2E7D50]"
                  >
                    open WhatsApp here
                  </a>
                  .
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4EBE5] pt-4 text-xs text-[#68756D]">
              <span>Direct Admissions WhatsApp Helpdesk</span>
              <span>Mon–Sat: 9:30 AM – 4:30 PM (Closed 2nd Sat, Sun &amp; Holidays)</span>
            </div>
          </div>

          {/* Right Column: Programmes Offered & Admission Guidance */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Offered Programmes Summary */}
            <div className="rounded-2xl border border-[#E4EBE5] bg-[#F6F9F6] p-5 sm:p-6 shadow-soft">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-base font-bold text-[#174B35]">
                    Programmes Offered
                  </h2>
                  <p className="text-xs text-[#68756D]">Affiliated to {COLLEGE_INFO.affiliation}</p>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-[#E4EBE5]">
                {COURSES.map((course) => (
                  <li key={course.slug} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="group flex items-center justify-between gap-3 text-sm font-medium text-[#174B35] hover:text-[#2E7D50]"
                    >
                      <span className="truncate">{course.name}</span>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="rounded-md bg-[#E8F5E9] px-2 py-0.5 text-[11px] font-semibold text-[#174B35]">
                          {course.level}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#68756D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#2E7D50]"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admission Channels & Documents */}
            <div className="rounded-2xl border border-[#D5EBDD] bg-[#E8F5E9]/70 p-5 sm:p-6 shadow-soft">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2E7D50] text-white">
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-base font-bold text-[#174B35]">
                  Admission Process &amp; Checklist
                </h2>
              </div>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#202A26]/85">
                Admissions follow Kannur University Centralized Allotment Process (CAP) and college
                Management Quota norms. Keep these ready when visiting the office:
              </p>
              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#174B35]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                  <span>Qualifying Marklist (Plus Two / UG Degree for PG)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                  <span>Transfer Certificate (TC) &amp; Conduct Certificate</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E7D50]" aria-hidden="true" />
                  <span>Kannur University CAP Registration Printout (if applicable)</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#D5EBDD] pt-4">
                <a
                  href={`tel:${COLLEGE_INFO.contact.primaryPhone.replace(/-/g, '')}`}
                  className="btn-primary py-2 px-3.5 text-xs"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {COLLEGE_INFO.contact.primaryPhone}</span>
                </a>
                <Link to="/contact" className="btn-secondary py-2 px-3.5 text-xs">
                  <span>Campus Directions</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
