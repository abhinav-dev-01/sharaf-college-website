export const COLLEGE_INFO = {
  name: 'Sharaf Arts & Science College',
  shortName: 'Sharaf College',
  tagline: 'Building Knowledge. Shaping Futures.',
  established: '2003',
  affiliation: 'Kannur University',
  status: 'Self-Financing Arts & Science College (Approved by the Government of Kerala)',
  accreditations: [
    'ISO 9001:2015 Certified',
    'AICTE Approved',
    'Affiliated to Kannur University',
    'Recognised by Government of Kerala',
  ],
  statistics: [
    { value: 3000, suffix: '+', label: 'Alumni Network' },
    { value: 2003, suffix: '', label: 'Established Since' },
    { value: 23, suffix: '+', label: 'Years of Excellence' },
  ],
  management: {
    name: 'Sharaf Arts & Science College Committee, Padne',
    shortName: 'College Committee',
    description:
      'Owned and run by Sharaf Arts & Science College Committee, Padne, dedicated to expanding accessible higher education in Padne and neighbouring regions of Kasaragod.',
  },
  location: {
    short: 'Padne, Kasaragod, Kerala',
    addressLine1: 'Kolangattumala, Kaithakkadu P.O.',
    addressLine2: 'Via Cheruvathur, Padne',
    district: 'Kasaragod District',
    state: 'Kerala',
    country: 'India',
    pinCode: '671313',
    fullAddress:
      'Sharaf Arts & Science College, Kolangattumala, Kaithakkadu P.O., Via Cheruvathur, Padne, Kasaragod District, Kerala, India – 671313',
    // Approximate coordinates for Padne / Kaithakkadu area; verify exact campus pin on Google Business Profile
    coordinates: {
      latitude: 12.1765,
      longitude: 75.1458,
    },
    googleMapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Sharaf+College+Kaithakkad,+Kolangattumala,+Kasaragod,+Kerala',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Sharaf+College+Kaithakkad,+Kolangattumala,+Kasaragod,+Kerala&z=16&output=embed',
    nearestTown: 'Cheruvathur (3 KM)',
    nearestBusStand: 'Cheruvathur 3 KM',
    nearestRailway: 'Cheruvathur 2.5 KM',
  },
  contact: {
    phones: ['04672080800'],
    primaryPhone: '04672080800',
    whatsapp: import.meta.env?.VITE_WHATSAPP_NUMBER || '919048485252',
    whatsappDisplay: '9048485252',
    emails: ['sascpadne@gmail.com'],
    primaryEmail: 'sascpadne@gmail.com',
    officeHours: [
      { days: 'Monday – Saturday', time: '9:30 AM – 4:30 PM' },
      { days: 'Second Saturday, Sunday & Public Holidays', time: 'Closed' },
    ],
  },
  vision:
    'To nurture an inclusive, academically vibrant learning community in Kasaragod that empowers students with knowledge, scientific temper, ethical integrity, and professional competence.',
  mission: [
    'Expand access to quality undergraduate and postgraduate education in Padne and surrounding regions, with special encouragement for first-generation and women learners.',
    'Deliver Kannur University curricula supported by well-equipped laboratories, library resources, and attentive faculty mentorship.',
    'Promote holistic development through co-curricular seminars, community engagement, sports, and cultural activities.',
  ],
  academicPhilosophy:
    'Guided by Kannur University’s academic framework, Sharaf Arts & Science College emphasises conceptual clarity, hands-on laboratory practice in life sciences and commerce computing, continuous internal mentoring, and a disciplined, welcoming campus culture.',
  history: [
    {
      year: '2003',
      title: 'Foundation of the Institution',
      description:
        'Sharaf Arts & Science College was established in 2003, owned and run by Sharaf Arts & Science College Committee, Padne to address higher education access in Padne and nearby coastal communities, particularly encouraging higher education opportunities for young women.',
    },
    {
      year: 'Affiliation',
      title: 'Kannur University Recognition',
      description:
        'Approved by the Government of Kerala as a self-financing institution and affiliated with Kannur University, offering undergraduate and postgraduate programmes across Management, Commerce, Computer Applications, and Microbiology.',
    },
    {
      year: 'Present',
      title: 'Growing Regional Hub',
      description:
        'Serving students from Padne, Cheruvathur, Trikaripur, and wider Kasaragod district with dedicated science laboratories, computer facilities, and academic support.',
    },
  ],
};
