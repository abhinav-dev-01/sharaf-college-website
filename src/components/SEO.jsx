import { Helmet } from 'react-helmet-async';
import { SEO_CONFIG } from '../utils/seoConfig';

export default function SEO({
  title,
  description,
  path = '/',
  keywords = [],
  image = SEO_CONFIG.defaultImage,
  imageAlt,
  type = 'website',
  noindex = false,
  structuredData = [],
}) {
  const canonicalUrl = `${SEO_CONFIG.siteUrl}${path === '/' ? '/' : path}`;
  const fullImageUrl = image.startsWith('http') ? image : `${SEO_CONFIG.siteUrl}${image}`;
  const schemas = Array.isArray(structuredData) ? structuredData : [structuredData];

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SEO_CONFIG.siteName} />
      <meta property="og:locale" content={SEO_CONFIG.locale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:image:alt" content={imageAlt || title} />

      {/* Twitter Card */}
      <meta name="twitter:card" content={SEO_CONFIG.twitterCard} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />

      {schemas.filter(Boolean).map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
