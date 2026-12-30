/**
 * SEO Configuration & Placeholders
 * Replace placeholder values before production deployment or set VITE_* environment variables.
 */
export const SEO_CONFIG = {
  siteName: 'Sharaf Arts & Science College, Padne',
  shortName: 'Sharaf College Padne',
  // Official production domain (non-www canonical)
  siteUrl: (import.meta.env?.VITE_SITE_URL || 'https://sharafcollegepadne.com').replace(/\/$/, ''),
  // Placeholder: GOOGLE_SEARCH_CONSOLE_VERIFICATION
  googleSiteVerification:
    import.meta.env?.VITE_GSC_VERIFICATION || 'GOOGLE_SEARCH_CONSOLE_VERIFICATION',
  // Placeholder: GA4_MEASUREMENT_ID
  ga4MeasurementId: import.meta.env?.VITE_GA4_MEASUREMENT_ID || 'GA4_MEASUREMENT_ID',
  defaultImage: '/images/sharaf-college-campus-padne.webp',
  locale: 'en_IN',
  twitterCard: 'summary_large_image',
};

export const PAGE_SEO = {
  home: {
    title: 'Sharaf Arts & Science College, Padne | Kasaragod',
    description:
      'Official website of Sharaf Arts & Science College, Padne, Kasaragod, affiliated to Kannur University. Explore academic programmes, admissions, campus facilities and college activities.',
    path: '/',
    keywords: [
      'Sharaf College',
      'Sharaf Arts and Science College',
      'Sharaf College Padne',
      'Sharaf College Kasaragod',
      'Sharaf Arts & Science College Padne',
      'Sharaf College Kannur University',
      'Arts and Science College in Kasaragod',
    ],
  },
  about: {
    title: 'About Sharaf Arts & Science College, Padne | Kasaragod',
    description:
      'Learn about Sharaf Arts & Science College, Padne, established in 2003, owned and run by Sharaf Arts & Science College Committee, Padne, and committed to higher education in Kasaragod.',
    path: '/about',
    keywords: [
      'About Sharaf Arts and Science College',
      'Sharaf College Padne History',
      'Sharaf Arts and Science College Committee Padne',
      'Kannur University Affiliated College Kasaragod',
      'Higher Education in Northern Kerala',
    ],
  },
  courses: {
    title: 'Courses at Sharaf Arts & Science College, Padne | Kasaragod',
    description:
      'Explore undergraduate and postgraduate programmes at Sharaf Arts & Science College, Padne, including BBA Travel & Tourism, B.Com with Computer Application, BCA, B.Sc. Microbiology and M.Sc. Microbiology.',
    path: '/courses',
    keywords: [
      'Courses at Sharaf College Padne',
      'BBA Travel and Tourism Kasaragod',
      'B.Com with Computer Application Kasaragod',
      'Bachelor of Computer Application BCA College in Kasaragod',
      'B.Sc Microbiology M.Sc Microbiology Padne',
      'Kannur University Degree Courses',
    ],
  },
  facilities: {
    title: 'Campus Facilities | Sharaf Arts & Science College, Padne',
    description:
      'Discover the library, microbiology laboratory, computer lab, classrooms, seminar hall, sports grounds, and campus facilities at Sharaf Arts & Science College, Padne.',
    path: '/facilities',
    keywords: [
      'Sharaf College Facilities',
      'College Library Padne',
      'Microbiology Lab Kasaragod',
      'Computer Lab Degree College Padne',
    ],
  },
  gallery: {
    title: 'College Gallery | Sharaf Arts & Science College, Padne',
    description:
      'Explore campus life, college events, academic activities and student achievements at Sharaf Arts & Science College, Padne, Kasaragod.',
    path: '/gallery',
    keywords: [
      'Sharaf College Gallery',
      'Sharaf Arts and Science College Campus Photos',
      'College Events Padne Kasaragod',
    ],
  },
  contact: {
    title: 'Contact Sharaf Arts & Science College, Padne | Kasaragod',
    description:
      'Contact Sharaf Arts & Science College, Padne, Kasaragod for admission enquiries, course information, office hours and campus directions.',
    path: '/contact',
    keywords: [
      'Sharaf College Contact Number',
      'Sharaf Arts and Science College Address Padne',
      'College in Kaithakkadu Padne Kasaragod',
    ],
  },
  enquiry: {
    title: 'Admission Enquiry | Sharaf Arts & Science College, Padne',
    description:
      'Enquire about UG and PG degree programmes (BBA Travel & Tourism Management, B.Com with Computer Application, BCA, B.Sc. Microbiology, M.Sc. Microbiology) at Sharaf Arts & Science College, Padne.',
    path: '/enquiry',
    keywords: [
      'Sharaf College Admission Enquiry',
      'Degree Admission Padne Kasaragod',
      'Kannur University CAP Enquiry Sharaf College',
    ],
  },
  notFound: {
    title: 'Page Not Found | Sharaf Arts & Science College, Padne',
    description:
      'The requested page could not be found on the Sharaf Arts & Science College, Padne website.',
    path: '/404',
    noindex: true,
  },
};
