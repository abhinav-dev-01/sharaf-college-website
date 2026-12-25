import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Columns3, LayoutGrid, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';

const CATEGORY_FILTERS = [
  'All Photos',
  'Campus',
  'Classrooms',
  'Academics',
  'Events',
  'Cultural',
  'Sports',
];

const ITEM_CATEGORY_MAP = {
  'campus-main-building': ['Campus', 'Classrooms'],
  'central-library-hall': ['Academics', 'Classrooms'],
  'microbiology-laboratory': ['Academics', 'Classrooms'],
  'computer-science-lab': ['Classrooms', 'Academics'],
  'seminar-auditorium-hall': ['Events', 'Cultural'],
  'campus-sports-ground': ['Sports', 'Campus', 'Cultural'],
};

const MASONRY_HEIGHT_CLASSES = [
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[3/4]',
  'aspect-[16/10]',
  'aspect-[4/5]',
  'aspect-[5/4]',
];

export default function HomeGallerySection() {
  const [viewMode, setViewMode] = useState('bento');
  const [activeCategory, setActiveCategory] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos =
    activeCategory === 'All Photos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) =>
        (ITEM_CATEGORY_MAP[item.id] || [item.category]).includes(activeCategory)
      );

  const bentoPhotos = filteredPhotos.slice(0, 5);
  const featuredPhoto = bentoPhotos[0];
  const secondaryPhotos = bentoPhotos.slice(1, 5);

  const activeGalleryList = viewMode === 'bento' ? bentoPhotos : filteredPhotos;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % activeGalleryList.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + activeGalleryList.length) % activeGalleryList.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, activeGalleryList.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? activeGalleryList[lightboxIndex] : null;

  return (
    <section
      aria-label="Campus Photo Gallery"
      className="border-y border-[#E4EBE5] bg-[#E8F5E9] py-12 sm:py-16"
    >
      <div className="container-page">
        {/* Section Heading & Short Description */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E7D50] font-heading">
            Campus Life
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#174B35] sm:text-4xl">
            Campus Photo Gallery
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#68756D]">
            Glimpses of our classrooms, laboratories, library, seminar hall, and campus life in Padanna.
          </p>
        </div>

        {/* Top Bar: Category Filters & View Controls */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Gallery category filters"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTERS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 ${isActive
                    ? 'bg-[#2E7D50] text-white shadow-sm'
                    : 'border border-[#E4EBE5] bg-white text-[#202A26] hover:border-[#2E7D50]/40 hover:text-[#2E7D50]'
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* View Controls */}
          <div
            role="group"
            aria-label="Gallery view controls"
            className="inline-flex items-center gap-2 self-start lg:self-auto"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'bento'}
              onClick={() => {
                setViewMode('bento');
                setLightboxIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${viewMode === 'bento'
                ? 'bg-[#2E7D50] text-white shadow-sm'
                : 'border border-[#E4EBE5] bg-white text-[#202A26] hover:border-[#2E7D50]/40 hover:text-[#2E7D50]'
                }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span>Bento Grid</span>
            </button>

            <button
              type="button"
              aria-pressed={viewMode === 'masonry'}
              onClick={() => {
                setViewMode('masonry');
                setLightboxIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${viewMode === 'masonry'
                ? 'bg-[#2E7D50] text-white shadow-sm'
                : 'border border-[#E4EBE5] bg-white text-[#202A26] hover:border-[#2E7D50]/40 hover:text-[#2E7D50]'
                }`}
            >
              <Columns3 className="h-4 w-4" aria-hidden="true" />
              <span>Masonry Grid</span>
            </button>
          </div>
        </div>

        {/* Gallery Arrangement */}
        {viewMode === 'bento' ? (
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left Side: One Large Featured Rectangular Photograph */}
            {featuredPhoto && (
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                aria-label={`Open ${featuredPhoto.title} in lightbox`}
                className={`group relative overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft focus-visible:outline-[#2E7D50] ${secondaryPhotos.length === 0 ? 'lg:col-span-12' : 'lg:col-span-6'
                  } h-[260px] sm:h-[340px] lg:h-[436px]`}
              >
                <img
                  src={featuredPhoto.image}
                  alt={featuredPhoto.alt}
                  loading="lazy"
                  width={900}
                  height={640}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            )}

            {/* Right Side: Four Smaller Rectangular Photographs in 2 x 2 Grid */}
            {secondaryPhotos.length > 0 && (
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {secondaryPhotos.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx + 1)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className={`group relative overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft focus-visible:outline-[#2E7D50] ${secondaryPhotos.length === 1
                      ? 'sm:col-span-2 h-[220px] sm:h-[340px] lg:h-[436px]'
                      : secondaryPhotos.length === 2
                        ? 'sm:col-span-2 h-[180px] sm:h-[210px]'
                        : 'h-[170px] sm:h-[210px]'
                      }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      width={480}
                      height={360}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Masonry Grid View */
          <div className="mt-6 columns-2 gap-4 md:columns-3">
            {filteredPhotos.map((item, idx) => {
              const aspectClass =
                MASONRY_HEIGHT_CLASSES[idx % MASONRY_HEIGHT_CLASSES.length];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className={`group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft transition-all duration-300 hover:border-[#2E7D50]/40 hover:shadow-card focus-visible:outline-[#2E7D50] ${aspectClass}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    width={600}
                    height={700}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Preview */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4EBE5] px-5 py-3.5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2E7D50]">
                  {activeLightboxItem.category}
                </span>
                <p className="font-heading text-base sm:text-lg font-bold text-[#174B35]">
                  {activeLightboxItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="rounded-lg border border-[#E4EBE5] p-2 text-[#202A26] hover:bg-[#E8F5E9]"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="max-h-[72vh] w-full object-contain"
              />

              {activeGalleryList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + activeGalleryList.length) % activeGalleryList.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#174B35] shadow hover:bg-[#E8F5E9]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % activeGalleryList.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#174B35] shadow hover:bg-[#E8F5E9]"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3 text-sm text-[#68756D]">{activeLightboxItem.caption}</div>
          </div>
        </div>
      )}
    </section>
  );
}
