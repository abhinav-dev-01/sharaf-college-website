import { COLLEGE_INFO } from '../data/collegeInfo';

export const COLLEGE_WHATSAPP_NUMBER = COLLEGE_INFO.contact.whatsapp;

export const COURSE_WHATSAPP_MESSAGES = {
  'msc-microbiology':
    'Hello Sharaf Arts & Science College, I am interested in the M.Sc. Microbiology programme. I would like to know more about the course, eligibility, admission process and fees.',
  'bsc-microbiology':
    'Hello Sharaf Arts & Science College, I am interested in the B.Sc. Microbiology programme. Please share more details about the course and admission.',
  'bba-travel-and-tourism':
    'Hello Sharaf Arts & Science College, I am interested in the BBA Travel and Tourism programme. Please share the course details and admission information.',
  'bcom-computer-application':
    'Hello Sharaf Arts & Science College, I am interested in the B.Com with Computer Application programme. Please share more details about the course and admission.',
  bca:
    'Hello Sharaf Arts & Science College, I am interested in the Bachelor of Computer Application (BCA) programme. Please share the course details and admission information.',
};

/**
 * Returns the pre-filled WhatsApp enquiry message for a specific course object or slug.
 */
export function getCourseWhatsappMessage(course) {
  if (!course) {
    return 'Hello Sharaf Arts & Science College, I would like to enquire about admissions and programmes.';
  }

  const slug = typeof course === 'string' ? course : course.slug;
  if (slug && COURSE_WHATSAPP_MESSAGES[slug]) {
    return COURSE_WHATSAPP_MESSAGES[slug];
  }

  const label = typeof course === 'string' ? course : course.name || course.shortName;
  return `Hello Sharaf Arts & Science College, I am interested in the ${label} programme. Please share more details about the course and admission.`;
}

/**
 * Builds a properly encoded https://wa.me/ URL for any custom text message.
 */
export function buildWhatsappUrl(message) {
  return `https://wa.me/${COLLEGE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a course-specific https://wa.me/ enquiry URL for all college course pages.
 */
export function buildCourseWhatsappUrl(course) {
  return buildWhatsappUrl(getCourseWhatsappMessage(course));
}
