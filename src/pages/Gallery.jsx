import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema } from '../utils/structuredData';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const breadcrumbs = [{ name: 'Gallery', path: '/gallery' }];

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <SEO
        title={PAGE_SEO.gallery.title}
        description={PAGE_SEO.gallery.description}
        path={PAGE_SEO.gallery.path}
        keywords={PAGE_SEO.gallery.keywords}
        structuredData={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <Breadcrumb items={breadcrumbs} />

      <section className="border-b border-surface-border bg-primary-light py-12 sm:py-16">
        <div className="container-page">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-dark shadow-sm">
            Campus Life &amp; Spaces
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-primary-dark">
            Campus Gallery
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
            Browse campus buildings, library spaces, laboratories, seminar venues, and grounds.
            Representative visual assets are currently displayed and can be replaced directly with
            official campus photography in <code className="text-xs bg-white px-1.5 py-0.5 rounded">public/images/</code>.
          </p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-page">
          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Gallery Categories"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-surface-border bg-surface-bg text-ink hover:bg-primary-light'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Photo Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="academic-card overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block w-full text-left focus-visible:outline-primary"
                  aria-label={`View larger image of ${item.title}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-light">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      width={640}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/90 text-white opacity-90 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
                <figcaption className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {item.category}
                  </span>
                  <h2 className="mt-1 font-heading text-base font-bold text-primary-dark">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-ink-muted">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-panel bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-surface-border px-5 py-3.5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeItem.category}
                </span>
                <h2 className="font-heading text-base sm:text-lg font-bold text-primary-dark">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="rounded-lg border border-surface-border p-2 text-ink hover:bg-surface-bg"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[70vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-primary-dark shadow hover:bg-white"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-primary-dark shadow hover:bg-white"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 text-sm text-ink-muted">{activeItem.caption}</div>
          </div>
        </div>
      )}
    </>
  );
}
