import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverEntryPath = path.join(rootDir, 'dist-server', 'entry-server.js');

const COURSES_SLUGS = [
  'bba-travel-and-tourism',
  'bcom-computer-application',
  'bca',
  'bsc-microbiology',
  'msc-microbiology',
];

const STATIC_ROUTES = [
  '/',
  '/about',
  '/academics',
  '/facilities',
  '/gallery',
  '/contact',
  '/enquiry',
  ...COURSES_SLUGS.map((slug) => `/courses/${slug}`),
];

const ALL_ROUTES = [...STATIC_ROUTES, '/404'];

async function prerender() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  for (const route of ALL_ROUTES) {
    const { html, helmet } = await render(route);

    const headTags = [
      helmet?.title?.toString() || '',
      helmet?.meta?.toString() || '',
      helmet?.link?.toString() || '',
      helmet?.script?.toString() || '',
    ]
      .filter(Boolean)
      .join('\n    ');

    let finalHtml = template;
    // Replace default fallback <title> when Helmet supplies a page-specific <title>
    if (helmet?.title?.toString()) {
      finalHtml = finalHtml.replace(/<title>.*?<\/title>/i, '');
    }
    finalHtml = finalHtml
      .replace('<!--app-head-->', headTags)
      .replace('<!--app-html-->', html);

    let outFile;
    if (route === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const routeDir = path.join(distDir, route.replace(/^\//, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      outFile = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(outFile, finalHtml, 'utf8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outFile)}`);
  }

  // Generate sitemap.xml in dist/ and public/
  const siteUrl = (process.env.VITE_SITE_URL || 'https://www.sharafcollege.com').replace(/\/$/, '');
  const lastMod = new Date().toISOString().split('T')[0];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${STATIC_ROUTES.map((route) => {
  const loc = `${siteUrl}${route === '/' ? '/' : route}`;
  const priority = route === '/' ? '1.0' : route.startsWith('/courses/') ? '0.8' : '0.9';
  const changefreq = 'monthly';
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}).join('\n')}
</urlset>
`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
  console.log('Generated sitemap.xml in public/ and dist/');

  // Update robots.txt with matching siteUrl
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'robots.txt'), robotsTxt, 'utf8');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
