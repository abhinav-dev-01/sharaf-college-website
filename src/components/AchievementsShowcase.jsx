import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import SectionTitle from './SectionTitle';
import { ACHIEVER_DEPARTMENTS, TOP_ACHIEVERS } from '../data/gallery';

const RANK_HOLDERS = TOP_ACHIEVERS.filter((item) => item.isRankHolder);
const OTHER_ACHIEVEMENTS = TOP_ACHIEVERS.filter((item) => !item.isRankHolder);

export default function AchievementsShowcase() {
  const prefersReducedMotion = useReducedMotion();

  // Left Carousel State (University Rank Holders)
  const [rankIndex, setRankIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const touchStartXRef = useRef(null);
  const didSwipeRef = useRef(false);

  // Right Bento Gallery Filter State (Other Achievements)
  const [selectedDept, setSelectedDept] = useState('All Departments');

  // Shared Lightbox Modal State (across Rank Holders or Filtered Achievements)
  const [lightboxState, setLightboxState] = useState(null); // { items, index }

  const filteredAchievements =
    selectedDept === 'All Departments'
      ? OTHER_ACHIEVEMENTS
      : OTHER_ACHIEVEMENTS.filter((item) =>
          (item.departments || [item.department]).includes(selectedDept)
        );

  const isAllBento = selectedDept === 'All Departments' && filteredAchievements.length === 13;

  // Auto-slide Rank Holders Carousel every 4.2s unless paused, reduced-motion, or lightbox open
  useEffect(() => {
    if (
      prefersReducedMotion ||
      isCarouselPaused ||
      lightboxState !== null ||
      RANK_HOLDERS.length <= 1
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setRankIndex((prev) => (prev + 1) % RANK_HOLDERS.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isCarouselPaused, lightboxState]);

  // Accessible Lightbox Keyboard Controls
  useEffect(() => {
    if (!lightboxState) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState]);

  const goToRankSlide = (nextIdx, dir) => {
    setSlideDirection(dir);
    setRankIndex((nextIdx + RANK_HOLDERS.length) % RANK_HOLDERS.length);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    didSwipeRef.current = false;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) >= 40) {
      didSwipeRef.current = true;
      if (deltaX < 0) {
        goToRankSlide(rankIndex + 1, 1);
      } else {
        goToRankSlide(rankIndex - 1, -1);
      }
    }
  };

  const currentRankHolder = RANK_HOLDERS[rankIndex];
  const activeModalItem = lightboxState
    ? lightboxState.items[lightboxState.index]
    : null;

  return (
    <section
      id="top-achievers"
      aria-labelledby="top-achievers-heading"
      className="border-t border-[#E4EBE5] bg-[#F6F9F6] py-12 sm:py-16"
    >
      <div className="container-page">
        <div className="text-center">
          <SectionTitle
            eyebrow="Roll of Honour"
            title="Academic Achievements & Rank Holders"
            align="center"
          />
        </div>

        {/* 40% Left (Rank Carousel) / 60% Right (Achievements Bento Grid) */}
        <div
          id="top-achievers-heading"
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[40fr_60fr] lg:gap-8 lg:items-start"
        >
          {/* LEFT SIDE (40%): University Rank Holders Carousel */}
          <div
            className="min-w-0 lg:sticky lg:top-24"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onFocus={() => setIsCarouselPaused(true)}
            onBlur={() => setIsCarouselPaused(false)}
          >
            <div className="rounded-2xl border border-[#D5EBDD] bg-white p-4 sm:p-5 shadow-soft">
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E4EBE5] pb-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E7D50]">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="truncate font-heading text-base sm:text-lg font-bold text-[#174B35]">
                    University Rank Holders
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#174B35] tabular-nums">
                  {rankIndex + 1} / {RANK_HOLDERS.length}
                </span>
              </div>

              {/* Sliding Poster Stage */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative mt-4 aspect-square w-full overflow-hidden rounded-xl border border-[#E4EBE5] bg-[#F6F9F6]"
              >
                <AnimatePresence initial={false} mode="wait" custom={slideDirection}>
                  <motion.button
                    key={currentRankHolder.id}
                    type="button"
                    custom={slideDirection}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, x: slideDirection * 32 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: slideDirection * -32 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => {
                      if (didSwipeRef.current) {
                        didSwipeRef.current = false;
                        return;
                      }
                      setLightboxState({ items: RANK_HOLDERS, index: rankIndex });
                    }}
                    aria-label={`Inspect ${currentRankHolder.displayName} rank certificate`}
                    className="group relative flex h-full w-full items-center justify-center p-2 focus-visible:outline-[#2E7D50]"
                  >
                    <img
                      src={currentRankHolder.image}
                      alt={currentRankHolder.imageAlt}
                      className="h-full w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-[#174B35] opacity-90 shadow-sm transition-all group-hover:bg-[#2E7D50] group-hover:text-white"
                      aria-hidden="true"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </motion.button>
                </AnimatePresence>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToRankSlide(rankIndex - 1, -1);
                  }}
                  aria-label="Previous rank holder"
                  className="absolute left-2.5 top-1/2 z-10 -translate-y-1/2 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#E4EBE5] bg-white/95 text-[#174B35] shadow-sm transition-colors hover:bg-[#2E7D50] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToRankSlide(rankIndex + 1, 1);
                  }}
                  aria-label="Next rank holder"
                  className="absolute right-2.5 top-1/2 z-10 -translate-y-1/2 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#E4EBE5] bg-white/95 text-[#174B35] shadow-sm transition-colors hover:bg-[#2E7D50] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Verified Rank Holder Metadata */}
              <div className="mt-4 rounded-xl border border-[#E4EBE5] bg-[#F6F9F6] p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#174B35] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-white">
                    {currentRankHolder.rankTitle}
                  </span>
                  {currentRankHolder.academicYear && (
                    <span className="text-[11px] font-semibold text-[#2E7D50]">
                      {currentRankHolder.academicYear}
                    </span>
                  )}
                </div>

                <h4 className="mt-2 font-heading text-base sm:text-lg font-bold text-[#174B35]">
                  {currentRankHolder.displayName}
                </h4>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#202A26]">
                  {currentRankHolder.programme}
                  {currentRankHolder.scoreHighlight
                    ? ` • ${currentRankHolder.scoreHighlight}`
                    : ''}
                </p>
              </div>

              {/* Pagination Dots */}
              <div
                role="tablist"
                aria-label="Select University Rank Holder slide"
                className="mt-4 flex items-center justify-center gap-1.5"
              >
                {RANK_HOLDERS.map((holder, idx) => {
                  const isActive = idx === rankIndex;
                  return (
                    <button
                      key={holder.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View ${holder.displayName}`}
                      onClick={() => goToRankSlide(idx, idx >= rankIndex ? 1 : -1)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-6 bg-[#2E7D50]'
                          : 'w-2 bg-[#D5EBDD] hover:bg-[#2E7D50]/50'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (60%): Other Achievements Bento & Masonry Showcase */}
          <div className="min-w-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E4EBE5] pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white border border-[#D5EBDD] text-[#2E7D50]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#174B35]">
                  Academic Achievements &amp; Class Toppers
                </h3>
              </div>

              {/* Compact Department Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter academic achievements by department"
                className="flex flex-wrap items-center gap-1.5"
              >
                {ACHIEVER_DEPARTMENTS.map((dept) => {
                  const isSelected = selectedDept === dept;
                  const shortLabel =
                    dept === 'All Departments'
                      ? 'All'
                      : dept === 'Computer Applications'
                      ? 'BCA'
                      : dept;

                  return (
                    <button
                      key={dept}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDept(dept)}
                      className={`rounded-full px-3 py-1 text-[11px] sm:text-xs font-medium transition-colors ${
                        isSelected
                          ? 'bg-[#2E7D50] text-white shadow-sm'
                          : 'border border-[#E4EBE5] bg-white text-[#202A26] hover:bg-[#E8F5E9] hover:text-[#174B35]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Balanced Bento Grid (4-col 1x2x2 + 12 compact cards when showing All) */}
            <div
              className={`mt-4 grid gap-3 sm:gap-3.5 ${
                isAllBento
                  ? 'grid-cols-2 sm:grid-cols-4'
                  : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {filteredAchievements.map((achiever, idx) => {
                const isFeaturedBento = isAllBento && idx === 0;
                return (
                  <button
                    key={achiever.id}
                    type="button"
                    onClick={() =>
                      setLightboxState({ items: filteredAchievements, index: idx })
                    }
                    aria-label={`Open ${achiever.studentName} poster`}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2E7D50]/50 hover:shadow-card focus-visible:outline-[#2E7D50] ${
                      isFeaturedBento
                        ? 'col-span-2 sm:row-span-2'
                        : ''
                    }`}
                  >
                    <div
                      className={`flex flex-1 w-full items-center justify-center bg-[#F6F9F6] ${
                        isFeaturedBento ? 'aspect-square p-2 sm:p-2.5' : 'aspect-square p-1.5'
                      }`}
                    >
                      <div className="h-full w-full overflow-hidden rounded-xl bg-white">
                        <img
                          src={achiever.image}
                          alt={achiever.imageAlt}
                          loading="lazy"
                          width={isFeaturedBento ? 540 : 320}
                          height={isFeaturedBento ? 540 : 320}
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#E4EBE5] bg-white px-2.5 py-2 sm:px-3">
                      <div className="min-w-0">
                        <span className="block truncate text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#2E7D50]">
                          {achiever.department}
                        </span>
                        <p className="truncate font-heading text-[11px] sm:text-xs font-bold text-[#174B35]">
                          {achiever.studentName}
                        </p>
                      </div>
                      <span
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E8F5E9] text-[#174B35] transition-colors group-hover:bg-[#2E7D50] group-hover:text-white"
                        aria-hidden="true"
                      >
                        <ZoomIn className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Shared Accessible Lightbox Modal */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModalItem.studentName}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4EBE5] px-5 py-3.5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2E7D50]">
                    {activeModalItem.badge}
                  </span>
                  <span className="text-xs text-[#68756D]">
                    • {lightboxState.index + 1} / {lightboxState.items.length}
                  </span>
                </div>
                <h2 className="font-heading text-base sm:text-lg font-bold text-[#174B35]">
                  {activeModalItem.studentName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                className="rounded-lg border border-[#E4EBE5] p-2 text-[#202A26] hover:bg-[#F6F9F6]"
                aria-label="Close achievement preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-[#F6F9F6] p-3 sm:p-4">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.imageAlt}
                className="mx-auto max-h-[62vh] w-full rounded-xl object-contain"
              />

              {lightboxState.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index:
                          (prev.index - 1 + prev.items.length) % prev.items.length,
                      }))
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#174B35] shadow hover:bg-[#E8F5E9]"
                    aria-label="Previous achievement"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.items.length,
                      }))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#174B35] shadow hover:bg-[#E8F5E9]"
                    aria-label="Next achievement"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EBE5] px-5 py-4 text-xs sm:text-sm">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#174B35]">
                  {activeModalItem.achievement}
                </p>
                <p className="mt-0.5 text-xs text-[#68756D]">
                  {activeModalItem.programme}
                </p>
              </div>
              {activeModalItem.courseSlug && (
                <Link
                  to={`/courses/${activeModalItem.courseSlug}`}
                  onClick={() => setLightboxState(null)}
                  className="btn-primary py-2 text-xs"
                >
                  <span>View Programme</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
