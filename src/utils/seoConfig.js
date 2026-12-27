/**
 * SEO Configuration & Placeholders
 * Replace placeholder values before production deployment or set VITE_* environment variables.
 */
export const SEO_CONFIG = {
  siteName: 'Sharaf Arts & Science College',
  shortName: 'Sharaf College Padanna',
  // Placeholder: OFFICIAL_DOMAIN — Set VITE_SITE_URL in .env or replace default below
  siteUrl: (import.meta.env?.VITE_SITE_URL || 'https://www.sharafcollege.com').replace(/\/$/, ''),
  // Placeholder: GOOGLE_SEARCH_CONSOLE_VERIFICATION
  googleSiteVerification:
    import.meta.env?.VITE_GSC_VERIFICATION || 'GOOGLE_SEARCH_CONSOLE_VERIFICATION',
  // Placeholder: GA4_MEASUREMENT_ID
  ga4MeasurementId: import.meta.env?.VITE_GA4_MEASUREMENT_ID || 'GA4_MEASUREMENT_ID',
  defaultImage: '/images/sharaf-college-campus-padanna.webp',
  locale: 'en_IN',
  twitterCard: 'summary_large_image',
};

export const PAGE_SEO = {
  home: {
    title: 'Sharaf Arts & Science College, Padanna, Kasaragod',
    description:
      'Sharaf Arts & Science College, Padanna, Kasaragod, affiliated with Kannur University. Explore academic programs, college facilities, campus activities and admission information.',
    path: '/',
    keywords: [
      'Sharaf Arts and Science College',
      'Sharaf College Padanna',
      'Arts and Science College in Kasaragod',
      'College in Padanna',
      'Degree College in Kasaragod',
      'Kannur University Affiliated College in Kasaragod',
    ],
  },
  about: {
    title: 'About Us | Sharaf Arts & Science College, Padanna',
    description:
      'Learn about Sharaf Arts & Science College, established in 2003 by Khidmath Organisation of Padne (KOP) in Kasaragod and affiliated with Kannur University.',
    path: '/about',
    keywords: [
      'About Sharaf Arts and Science College',
      'Khidmath Organisation of Padne',
      'Kannur University Affiliated College',
      'Higher Education in Padanna Kasaragod',
    ],
  },
  academics: {
    title: 'Academic Programs & Courses | Sharaf Arts & Science College',
    description:
      'Explore undergraduate and postgraduate degree programs at Sharaf Arts & Science College, Padanna, affiliated with Kannur University: BBA Travel and Tourism Management, B.Com Computer Application, BCA, B.Sc. Microbiology, and M.Sc. Microbiology.',
    path: '/academics',
    keywords: [
      'BBA Travel and Tourism Kasaragod',
      'B.Com Computer Application Kasaragod',
      'BCA College in Kasaragod',
      'B.Sc Microbiology M.Sc Microbiology Padanna',
      'Kannur University Degree Courses',
    ],
  },
  facilities: {
    title: 'Campus Facilities | Sharaf Arts & Science College, Padanna',
    description:
      'Discover the library, microbiology laboratory, computer lab, classrooms, seminar hall, sports grounds, and campus facilities at Sharaf College, Padanna.',
    path: '/facilities',
    keywords: [
      'Sharaf College Facilities',
      'College Library Padanna',
      'Microbiology Lab Kasaragod',
      'Computer Lab Degree College Padanna',
    ],
  },
  gallery: {
    title: 'Campus Gallery | Sharaf Arts & Science College, Padanna',
    description:
      'Browse photos of campus buildings, laboratories, library, academic events, cultural activities, and student life at Sharaf Arts & Science College, Padanna.',
    path: '/gallery',
    keywords: [
      'Sharaf College Gallery',
      'Sharaf Arts and Science College Campus Photos',
      'College Events Padanna Kasaragod',
    ],
  },
  contact: {
    title: 'Contact Us & Campus Location | Sharaf Arts & Science College',
    description:
      'Contact Sharaf Arts & Science College, Kolangattumala, Kaithakkadu P.O., Padanna, Kasaragod, Kerala. View phone numbers, email, office hours, and campus directions.',
    path: '/contact',
    keywords: [
      'Sharaf College Contact Number',
      'Sharaf Arts and Science College Address Padanna',
      'College in Kaithakkadu Padanna Kasaragod',
    ],
  },
  enquiry: {
    title: 'Academic & Admission Enquiry | Sharaf Arts & Science College',
    description:
      'Enquire about UG and PG degree programmes (BBA Travel & Tourism Management, B.Com Computer Application, BCA, B.Sc. Microbiology, M.Sc. Microbiology) at Sharaf Arts & Science College, Padanna.',
    path: '/enquiry',
    keywords: [
      'Sharaf College Admission Enquiry',
      'Degree Admission Padanna Kasaragod',
      'Kannur University CAP Enquiry Sharaf College',
    ],
  },
  notFound: {
    title: 'Page Not Found | Sharaf Arts & Science College',
    description:
      'The requested page could not be found on the Sharaf Arts & Science College, Padanna website.',
    path: '/404',
    noindex: true,
  },
};
