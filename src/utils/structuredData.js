import { COLLEGE_INFO } from '../data/collegeInfo';
import { SEO_CONFIG } from './seoConfig';

export function buildCollegeSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: COLLEGE_INFO.name,
    alternateName: [
      COLLEGE_INFO.shortName,
      'Sharaf College Padne',
      'Sharaf Arts & Science College, Padne',
    ],
    url: `${SEO_CONFIG.siteUrl}/`,
    logo: `${SEO_CONFIG.siteUrl}/images/sharaf-college-logo.png`,
    image: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.defaultImage}`,
    foundingDate: COLLEGE_INFO.established,
    description:
      'Sharaf Arts & Science College, Padne, Kasaragod is a self-financing institution established in 2003, owned and run by Sharaf Arts & Science College Committee, Padne and affiliated with Kannur University.',
    telephone: `+91-${COLLEGE_INFO.contact.primaryPhone.replace(/-/g, '')}`,
    email: COLLEGE_INFO.contact.primaryEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${COLLEGE_INFO.location.addressLine1}, ${COLLEGE_INFO.location.addressLine2}`,
      addressLocality: 'Padne',
      addressRegion: 'Kerala',
      postalCode: COLLEGE_INFO.location.pinCode,
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Kasaragod' },
      { '@type': 'State', name: 'Kerala' },
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COLLEGE_INFO.location.coordinates.latitude,
      longitude: COLLEGE_INFO.location.coordinates.longitude,
    },
    parentOrganization: {
      '@type': 'Organization',
      name: COLLEGE_INFO.management.name,
    },
    memberOf: {
      '@type': 'CollegeOrUniversity',
      name: COLLEGE_INFO.affiliation,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SEO_CONFIG.siteName,
    alternateName: [COLLEGE_INFO.shortName, 'Sharaf College Padne'],
    url: `${SEO_CONFIG.siteUrl}/`,
  };
}

export function buildBreadcrumbSchema(items = []) {
  const hasHome = items.length > 0 && items[0]?.path === '/';
  const normalizedItems = hasHome ? items : [{ name: 'Home', path: '/' }, ...items];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: normalizedItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SEO_CONFIG.siteUrl}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildCourseSchema(course) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    provider: {
      '@type': 'CollegeOrUniversity',
      name: COLLEGE_INFO.name,
      sameAs: `${SEO_CONFIG.siteUrl}/`,
    },
    educationalCredentialAwarded: course.level === 'PG' ? 'Postgraduate Degree' : 'Undergraduate Degree',
    timeRequired: course.duration,
    inLanguage: 'en',
    url: `${SEO_CONFIG.siteUrl}/courses/${course.slug}`,
  };
}
