import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Columns3,
  GraduationCap,
  LayoutGrid,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import SectionTitle from '../components/SectionTitle';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema } from '../utils/structuredData';
import {
  ACHIEVER_DEPARTMENTS,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  TOP_ACHIEVERS,
} from '../data/gallery';
import { COLLEGE_INFO } from '../data/collegeInfo';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewLayout, setViewLayout] = useState('editorial');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [selectedAchieverDept, setSelectedAchieverDept] = useState('All Departments');

  const breadcrumbs = [{ name: 'Gallery', path: '/gallery' }];

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const filteredAchievers =
    selectedAchieverDept === 'All Departments'
      ? TOP_ACHIEVERS
      : TOP_ACHIEVERS.filter((item) => item.department === selectedAchieverDept);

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
  const featuredItem = viewLayout === 'editorial' && filteredItems.length > 2 ? filteredItems[0] : null;
  const gridItems = featuredItem ? filteredItems.slice(1) : filteredItems;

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

      {/* Compact Campus Banner */}
      <section className="relative overflow-hidden bg-[#174B35] text-white">
        <img
          src="/images/college.jpeg"
          alt="Sharaf Arts & Science College campus courtyard in Padanna, Kasaragod"
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#174B35]/90 via-[#174B35]/78 to-[#174B35]/62"
        />

        <div className="container-page relative z-10 py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E8F5E9] backdrop-blur-sm">
                Campus Life &amp; Honours
              </span>
              <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Campus Gallery &amp; Top Achievers
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E8F5E9]/95">
                Explore campus spaces, science and computing laboratories, library study halls, and
                student distinction across {COLLEGE_INFO.name}, Padanna.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="flex flex-col gap-2.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#D5EBDD]">Photo Showcase</span>
                  <span className="font-heading font-semibold text-white">
                    {GALLERY_ITEMS.length} Campus Highlights
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-2.5">
                  <span className="text-[#D5EBDD]">Student Recognition</span>
                  <a
                    href="#top-achievers"
                    className="inline-flex items-center gap-1 font-heading font-semibold text-white hover:underline"
                  >
                    <span>Jump to Top Achievers</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Campus Photo Gallery Section */}
      <section className="bg-white py-10 sm:py-12">
        <div className="container-page">
          {/* Header & Filter Bar */}
          <div className="flex flex-col gap-5 border-b border-[#E4EBE5] pb-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E7D50]">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Visual Archive</span>
                </span>
                <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-[#174B35]">
                  Campus Spaces &amp; Academic Facilities
                </h2>
              </div>

              {/* Layout Switcher */}
              <div
                role="group"
                aria-label="Gallery layout view"
                className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[#E4EBE5] bg-[#F6F9F6] p-1"
              >
                <button
                  type="button"
                  aria-pressed={viewLayout === 'editorial'}
                  onClick={() => setViewLayout('editorial')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${viewLayout === 'editorial'
                    ? 'bg-[#2E7D50] text-white shadow-sm'
                    : 'text-[#202A26] hover:text-[#174B35]'
                    }`}
                >
                  <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Spotlight</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewLayout === 'grid'}
                  onClick={() => setViewLayout('grid')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${viewLayout === 'grid'
                    ? 'bg-[#2E7D50] text-white shadow-sm'
                    : 'text-[#202A26] hover:text-[#174B35]'
                    }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Grid</span>
                </button>
              </div>
            </div>

            {/* Category Filters with Counts */}
            <div
              role="tablist"
              aria-label="Gallery Categories"
              className="flex flex-wrap items-center gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                const count =
                  category === 'All'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((i) => i.category === category).length;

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
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${isSelected
                      ? 'bg-[#2E7D50] text-white shadow-sm'
                      : 'border border-[#E4EBE5] bg-[#F6F9F6] text-[#202A26] hover:bg-[#E8F5E9] hover:text-[#174B35]'
                      }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-[#68756D]'
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spotlight Featured Card (when Editorial view is active) */}
          {featuredItem && (
            <div className="mt-7">
              <figure className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4EBE5] bg-[#F6F9F6] shadow-soft lg:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`Open full preview of ${featuredItem.title}`}
                  className="relative lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[320px] w-full overflow-hidden bg-[#E8F5E9] text-left"
                >
                  <img
                    src={featuredItem.image}
                    alt={featuredItem.alt}
                    width={1600}
                    height={900}
                    className="h-full w-full object-cover object-[50%_38%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-xl bg-[#174B35]/90 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </button>

                <figcaption className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className="inline-block rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2E7D50]">
                      Featured • {featuredItem.category}
                    </span>
                    <h3 className="mt-3 font-heading text-xl sm:text-2xl font-bold text-[#174B35]">
                      {featuredItem.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#68756D]">
                      {featuredItem.caption}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E4EBE5] pt-4 text-xs text-[#68756D]">
                    <span>Padanna, Kasaragod Campus</span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(0)}
                      className="inline-flex items-center gap-1 font-semibold text-[#2E7D50] hover:text-[#174B35]"
                    >
                      <span>Open Lightbox</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </figcaption>
              </figure>
            </div>
          )}

          {/* Structured Photo Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridItems.map((item) => {
              const actualIndex = filteredItems.findIndex((x) => x.id === item.id);
              return (
                <figure
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#D5EBDD] hover:shadow-card"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(actualIndex)}
                    className="relative block w-full text-left focus-visible:outline-[#2E7D50]"
                    aria-label={`View larger image of ${item.title}`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E8F5E9]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        width={800}
                        height={450}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#174B35]/85 text-white opacity-90 transition-opacity group-hover:opacity-100 backdrop-blur-sm">
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                  <figcaption className="flex flex-1 flex-col p-5">
                    <span className="inline-block self-start rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#2E7D50]">
                      {item.category}
                    </span>
                    <h3 className="mt-2.5 font-heading text-base sm:text-lg font-bold text-[#174B35]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs sm:text-sm leading-relaxed text-[#68756D]">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Top Achievers & Academic Distinction Showcase */}
      <section
        id="top-achievers"
        aria-labelledby="top-achievers-heading"
        className="border-t border-[#E4EBE5] bg-[#F6F9F6] py-12 sm:py-16"
      >
        <div className="container-page">
          <SectionTitle
            eyebrow="Roll of Honour"
            title="Top Achievers & Academic Distinction"
            description="Honouring university rank holders, semester toppers, and co-curricular achievers across our Kannur University affiliated programmes."
            align="center"
          />

          {/* Creative Spotlight Honours Banner */}
          <div className="mt-8 rounded-2xl bg-[#174B35] p-6 sm:p-8 text-white shadow-card">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#D5EBDD]">
                  <Trophy className="h-3.5 w-3.5 text-[#E8F5E9]" aria-hidden="true" />
                  <span>Academic Excellence &amp; Co-Curricular Roll of Honour</span>
                </div>
                <h3
                  id="top-achievers-heading"
                  className="mt-3 font-heading text-xl sm:text-2xl font-bold text-white"
                >
                  Celebrating Student Dedication &amp; University Distinction
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E8F5E9]/90">
                  Sharaf Arts &amp; Science College recognises outstanding student achievements in
                  Kannur University undergraduate and postgraduate examinations, laboratory
                  research, sports, and cultural events. Verified student names, rank positions, and
                  portraits are updated directly by the Academic Office upon result publication.
                </p>
              </div>

              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                  <Award className="h-5 w-5 text-[#D5EBDD]" aria-hidden="true" />
                  <p className="mt-2 font-heading text-sm font-bold text-white">UG &amp; PG</p>
                  <p className="text-[11px] text-[#D5EBDD]">Departmental Merit</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                  <Sparkles className="h-5 w-5 text-[#D5EBDD]" aria-hidden="true" />
                  <p className="mt-2 font-heading text-sm font-bold text-white">Arts &amp; Sports</p>
                  <p className="text-[11px] text-[#D5EBDD]">University Participation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Department Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter top achievers by department"
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {ACHIEVER_DEPARTMENTS.map((dept) => {
              const isSelected = selectedAchieverDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedAchieverDept(dept)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${isSelected
                    ? 'bg-[#2E7D50] text-white shadow-sm'
                    : 'border border-[#E4EBE5] bg-white text-[#202A26] hover:bg-[#E8F5E9] hover:text-[#174B35]'
                    }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          {/* Achiever Honours Plaque Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAchievers.map((achiever) => (
              <article
                key={achiever.id}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E8F5E9]">
                    <img
                      src={achiever.image}
                      alt={achiever.imageAlt}
                      loading="lazy"
                      width={640}
                      height={360}
                      className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#174B35]/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      <GraduationCap className="h-3.5 w-3.5 text-[#D5EBDD]" aria-hidden="true" />
                      <span>{achiever.badge}</span>
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 pb-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2E7D50]">
                      {achiever.programme}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#174B35]">
                      {achiever.studentName}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#202A26]">
                      {achiever.achievement}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#68756D]">
                      {achiever.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-5 sm:mx-6 mt-5 mb-5 sm:mb-6 flex items-center justify-between gap-2 border-t border-[#E4EBE5] pt-4 text-xs">
                  <span className="text-[#68756D]">{achiever.session}</span>
                  {achiever.courseSlug ? (
                    <Link
                      to={`/courses/${achiever.courseSlug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#2E7D50] hover:text-[#174B35]"
                    >
                      <span>View Programme</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 font-semibold text-[#2E7D50] hover:text-[#174B35]"
                    >
                      <span>Office Verification</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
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
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4EBE5] px-5 py-3.5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2E7D50]">
                    {activeItem.category}
                  </span>
                  <span className="text-xs text-[#68756D]">
                    • {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <h2 className="font-heading text-base sm:text-lg font-bold text-[#174B35]">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="rounded-lg border border-[#E4EBE5] p-2 text-[#202A26] hover:bg-[#F6F9F6]"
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#174B35] shadow hover:bg-white"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#174B35] shadow hover:bg-white"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 text-sm text-[#68756D]">{activeItem.caption}</div>
          </div>
        </div>
      )}
    </>
  );
}
