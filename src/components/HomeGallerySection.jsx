import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Columns3,
  LayoutGrid,
  Pause,
  Play,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import { GALLERY_ITEMS, TOP_ACHIEVERS } from '../data/gallery';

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
  'campus-courtyard': ['Campus', 'Classrooms'],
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

function AchieverScrollCard({
  achiever,
  onSelect,
  isDuplicate = false,
  className = '',
}) {
  return (
    <button
      type="button"
      aria-hidden={isDuplicate || undefined}
      tabIndex={isDuplicate ? -1 : 0}
      onClick={onSelect}
      aria-label={`Open ${achiever.studentName} achiever poster preview`}
      className={`group relative block aspect-square w-[156px] sm:w-[178px] shrink-0 overflow-hidden rounded-2xl border border-[#D5EBDD] bg-white p-1.5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#2E7D50]/60 hover:shadow-card focus-visible:outline-[#2E7D50] ${className}`}
    >
      <div className="h-full w-full overflow-hidden rounded-xl bg-[#F6F9F6]">
        <img
          src={achiever.image}
          alt={achiever.imageAlt}
          loading="lazy"
          width={356}
          height={356}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <span className="absolute right-2.5 bottom-2.5 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/95 text-[#174B35] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}

export default function HomeGallerySection() {
  const [viewMode, setViewMode] = useState('bento');
  const [activeCategory, setActiveCategory] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const prefersReducedMotion = useReducedMotion();
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [selectedAchieverIndex, setSelectedAchieverIndex] = useState(null);
  const achieversTrackRef = useRef(null);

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
    if (lightboxIndex === null && selectedAchieverIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setSelectedAchieverIndex(null);
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev + 1) % activeGalleryList.length);
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex(
            (prev) => (prev - 1 + activeGalleryList.length) % activeGalleryList.length
          );
        }
      } else if (selectedAchieverIndex !== null) {
        if (e.key === 'ArrowRight') {
          setSelectedAchieverIndex((prev) => (prev + 1) % TOP_ACHIEVERS.length);
        }
        if (e.key === 'ArrowLeft') {
          setSelectedAchieverIndex(
            (prev) => (prev - 1 + TOP_ACHIEVERS.length) % TOP_ACHIEVERS.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, selectedAchieverIndex, activeGalleryList.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? activeGalleryList[lightboxIndex] : null;
  const activeAchieverItem =
    selectedAchieverIndex !== null ? TOP_ACHIEVERS[selectedAchieverIndex] : null;

  const shouldMarqueeRun = isAutoScrolling && !prefersReducedMotion;

  const stepAchieversTrack = (direction) => {
    if (shouldMarqueeRun) {
      setIsAutoScrolling(false);
    }
    requestAnimationFrame(() => {
      const container = achieversTrackRef.current;
      if (container) {
        container.scrollBy({
          left: direction * 194,
          behavior: 'smooth',
        });
      }
    });
  };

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
            Glimpses of our classrooms, laboratories, library, seminar hall, and campus life in Padne.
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
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    isActive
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
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                viewMode === 'bento'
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
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                viewMode === 'masonry'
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
                className={`group relative overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft focus-visible:outline-[#2E7D50] ${
                  secondaryPhotos.length === 0 ? 'lg:col-span-12' : 'lg:col-span-6'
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
                    className={`group relative overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft focus-visible:outline-[#2E7D50] ${
                      secondaryPhotos.length === 1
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
          <div className="mt-6 columns-2 gap-3 sm:gap-4 md:columns-3">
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

        {/* Top Achievers Auto-Scrolling Photo Showcase */}
        <div className="mt-12 border-t border-[#D5EBDD] pt-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#2E7D50]">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Roll of Honour</span>
            </span>
            <h3 className="mt-2 font-heading text-2xl sm:text-[26px] font-bold text-[#174B35]">
              Top Achievers Spotlight
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#68756D]">
              Hover any card to pause or click to inspect departmental rank and merit milestones.
            </p>

            {/* Interactive Controls */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsAutoScrolling((prev) => !prev)}
                  aria-label={
                    isAutoScrolling
                      ? 'Pause top achievers scrolling'
                      : 'Play top achievers scrolling'
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D5EBDD] bg-white px-3 py-2 text-xs font-semibold text-[#174B35] shadow-sm transition-colors hover:bg-[#F6F9F6]"
                >
                  {isAutoScrolling ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#2E7D50]" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#2E7D50]" aria-hidden="true" />
                      <span>Auto Scroll</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => stepAchieversTrack(-1)}
                aria-label="Scroll previous achievers"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D5EBDD] bg-white text-[#174B35] shadow-sm transition-colors hover:bg-[#2E7D50] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepAchieversTrack(1)}
                aria-label="Scroll next achievers"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D5EBDD] bg-white text-[#174B35] shadow-sm transition-colors hover:bg-[#2E7D50] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrolling Photo Ribbon */}
          <div className="relative mt-6">
            {/* Soft Left & Right Edge Fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 hidden sm:block w-8 bg-gradient-to-r from-[#E8F5E9] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 hidden sm:block w-8 bg-gradient-to-l from-[#E8F5E9] to-transparent"
            />

            {shouldMarqueeRun ? (
              <div className="overflow-hidden py-1">
                <div className="animate-achievers-marquee flex w-max gap-4">
                  {[...TOP_ACHIEVERS, ...TOP_ACHIEVERS].map((achiever, idx) => {
                    const realIndex = idx % TOP_ACHIEVERS.length;
                    const isDuplicate = idx >= TOP_ACHIEVERS.length;
                    return (
                      <AchieverScrollCard
                        key={`${achiever.id}-${idx}`}
                        achiever={achiever}
                        isDuplicate={isDuplicate}
                        onSelect={() => setSelectedAchieverIndex(realIndex)}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              <div
                ref={achieversTrackRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth py-1 pb-3 no-scrollbar"
              >
                {TOP_ACHIEVERS.map((achiever, idx) => (
                  <AchieverScrollCard
                    key={achiever.id}
                    achiever={achiever}
                    className="snap-start"
                    onSelect={() => setSelectedAchieverIndex(idx)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Links to Full Gallery & Top Achievers */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/gallery" className="btn-primary">
            <span>View Full Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/gallery#top-achievers" className="btn-secondary">
            <Trophy className="h-4 w-4 text-[#2E7D50]" aria-hidden="true" />
            <span>Explore Roll of Honour</span>
          </Link>
        </div>
      </div>

      {/* Campus Gallery Lightbox Preview */}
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

      {/* Top Achiever Spotlight Lightbox Preview */}
      {activeAchieverItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeAchieverItem.programme}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedAchieverIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4EBE5] px-5 py-3.5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2E7D50]">
                  {activeAchieverItem.badge} • {selectedAchieverIndex + 1} / {TOP_ACHIEVERS.length}
                </span>
                <p className="font-heading text-base sm:text-lg font-bold text-[#174B35]">
                  {activeAchieverItem.programme}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAchieverIndex(null)}
                className="rounded-lg border border-[#E4EBE5] p-2 text-[#202A26] hover:bg-[#E8F5E9]"
                aria-label="Close achiever preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-[#F6F9F6] p-3 sm:p-4">
              <img
                src={activeAchieverItem.image}
                alt={activeAchieverItem.imageAlt}
                className="mx-auto max-h-[58vh] w-full rounded-xl object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setSelectedAchieverIndex(
                    (selectedAchieverIndex - 1 + TOP_ACHIEVERS.length) % TOP_ACHIEVERS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#174B35] shadow hover:bg-[#E8F5E9]"
                aria-label="Previous achiever"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedAchieverIndex((selectedAchieverIndex + 1) % TOP_ACHIEVERS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#174B35] shadow hover:bg-[#E8F5E9]"
                aria-label="Next achiever"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <h4 className="font-heading text-lg font-bold text-[#174B35]">
                {activeAchieverItem.studentName}
              </h4>
              <p className="mt-1 text-xs font-semibold text-[#2E7D50]">
                {activeAchieverItem.achievement}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#68756D]">
                {activeAchieverItem.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EBE5] pt-4 text-xs">
                <span className="text-[#68756D]">{activeAchieverItem.session}</span>
                {activeAchieverItem.courseSlug ? (
                  <Link
                    to={`/courses/${activeAchieverItem.courseSlug}`}
                    onClick={() => setSelectedAchieverIndex(null)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2E7D50] hover:text-[#174B35]"
                  >
                    <span>Explore {activeAchieverItem.programme}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    to="/gallery#top-achievers"
                    onClick={() => setSelectedAchieverIndex(null)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2E7D50] hover:text-[#174B35]"
                  >
                    <span>View Roll of Honour</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
