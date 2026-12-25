import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import { PAGE_SEO } from '../utils/seoConfig';
import { buildBreadcrumbSchema } from '../utils/structuredData';
import { ACADEMIC_PROGRAMS } from '../data/courses';
import { COLLEGE_INFO } from '../data/collegeInfo';

const PROGRAM_TYPE_FILTERS = ['UG Programs', 'PG Programs'];
const DEPARTMENT_FILTERS = [
  'Management',
  'Commerce',
  'Computer Applications',
  'Microbiology',
];
const PROGRAM_FILTERS = [
  'BBA Travel & Tourism',
  'B.Com Computer Application',
  'BCA',
  'B.Sc. Microbiology',
  'M.Sc. Microbiology',
];

const HORIZONTAL_NAV_ITEMS = [
  { id: 'all', label: 'All Programs' },
  { id: 'ug', label: 'UG Programs' },
  { id: 'pg', label: 'PG Programs' },
  { id: 'departments', label: 'Departments' },
  { id: 'admissions', label: 'Admissions' },
];

const LISTING_LEVEL_TABS = [
  { id: 'all', label: 'All Programs' },
  { id: 'ug', label: 'UG Programs' },
  { id: 'pg', label: 'PG Programs' },
];

export default function Academics() {
  const [activeNav, setActiveNav] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [selectedPrograms, setSelectedPrograms] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const breadcrumbs = [
    { name: 'Academics', path: '/academics' },
    { name: 'Programs and Degrees' },
  ];

  const toggleFilter = (value, list, setter) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const toggleTypeFilter = (value) => {
    const next = selectedTypes.includes(value)
      ? selectedTypes.filter((item) => item !== value)
      : [...selectedTypes, value];
    setSelectedTypes(next);
    if (next.length === 1 && next[0] === 'UG Programs') {
      setActiveNav('ug');
    } else if (next.length === 1 && next[0] === 'PG Programs') {
      setActiveNav('pg');
    } else {
      setActiveNav('all');
    }
  };

  const applyLevelTab = (levelId) => {
    setActiveNav(levelId);
    if (levelId === 'ug') {
      setSelectedTypes(['UG Programs']);
    } else if (levelId === 'pg') {
      setSelectedTypes(['PG Programs']);
    } else {
      setSelectedTypes([]);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedTypes([]);
    setSelectedDepartments([]);
    setSelectedPrograms([]);
    setActiveNav('all');
  };

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    selectedTypes.length +
    selectedDepartments.length +
    selectedPrograms.length;

  const filteredPrograms = useMemo(() => {
    return ACADEMIC_PROGRAMS.filter((program) => {
      const matchesSearch =
        !searchQuery.trim() ||
        program.name.toLowerCase().includes(searchQuery.trim().toLowerCase());

      const matchesType =
        selectedTypes.length === 0 ||
        selectedTypes.some(
          (t) =>
            (t === 'UG Programs' && program.level === 'UG') ||
            (t === 'PG Programs' && program.level === 'PG')
        );

      const matchesDepartment =
        selectedDepartments.length === 0 ||
        selectedDepartments.includes(program.department);

      const matchesProgram =
        selectedPrograms.length === 0 ||
        selectedPrograms.includes(program.programKey);

      return matchesSearch && matchesType && matchesDepartment && matchesProgram;
    });
  }, [searchQuery, selectedTypes, selectedDepartments, selectedPrograms]);

  const handleHorizontalNavClick = (id) => {
    setActiveNav(id);

    if (id === 'all') {
      clearAllFilters();
      return;
    }

    if (id === 'ug') {
      setSelectedTypes(['UG Programs']);
      document.getElementById('programs-listing')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (id === 'pg') {
      setSelectedTypes(['PG Programs']);
      document.getElementById('programs-listing')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (id === 'departments') {
      setMobileFiltersOpen(true);
      document.getElementById('department-filters')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (id === 'admissions') {
      document.getElementById('admissions-info')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEO
        title={PAGE_SEO.academics.title}
        description={PAGE_SEO.academics.description}
        path={PAGE_SEO.academics.path}
        keywords={PAGE_SEO.academics.keywords}
        structuredData={[
          buildBreadcrumbSchema([
            { name: 'Academics', path: '/academics' },
            { name: 'Programs and Degrees', path: '/academics' },
          ]),
        ]}
      />

      {/* 1. Top Breadcrumb */}
      <Breadcrumb items={breadcrumbs} />

      {/* 2. Full-Width Hero Banner */}
      <section className="relative overflow-hidden bg-[#174B35] text-white">
        <img
          src="/images/sharaf-college-campus-padanna.webp"
          alt="Sharaf Arts & Science College academic building in Padanna, Kasaragod"
          width={1600}
          height={600}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#174B35]/75"
        />

        <div className="container-page relative z-10 py-12 sm:py-14 lg:py-16">
          <div className="max-w-2xl">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-tight">
              Academic Programs
            </h1>
            <p className="mt-3 text-sm sm:text-base lg:text-lg leading-relaxed text-[#E8F5E9]">
              Explore our four undergraduate and one postgraduate academic programs affiliated with
              Kannur University.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Horizontal Academic Navigation */}
      <nav
        aria-label="Academic Sections Navigation"
        className="border-b border-[#174B35]/15 bg-[#174B35] text-white"
      >
        <div className="container-page">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {HORIZONTAL_NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleHorizontalNavClick(item.id)}
                  className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#2E7D50] text-white shadow-sm'
                      : 'text-[#E8F5E9]/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 4. Main Content – Two-Column Layout */}
      <section id="programs-listing" className="bg-white py-10 sm:py-14">
        <div className="container-page">
          {/* Mobile / Tablet Collapsible Filter Trigger */}
          <div className="mb-5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="flex w-full items-center justify-between rounded-xl border border-[#E4EBE5] bg-[#F6F9F6] px-4 py-3 text-sm font-semibold text-[#174B35]"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#2E7D50]" aria-hidden="true" />
                <span>Program Search &amp; Filters</span>
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-[#2E7D50] px-2 py-0.5 text-[11px] font-semibold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileFiltersOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(250px,24%)_minmax(0,1fr)] lg:items-start">
            {/* LEFT SIDEBAR – Program Search & Filters */}
            <aside
              aria-label="Program Search and Filters"
              className={`${
                mobileFiltersOpen ? 'block' : 'hidden'
              } lg:block rounded-2xl border border-[#E4EBE5] bg-[#F6F9F6] p-5 sm:p-6`}
            >
              <div className="flex items-center justify-between border-b border-[#E4EBE5] pb-3.5">
                <h2 className="font-heading text-base font-bold text-[#174B35]">
                  Filter Programs
                </h2>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E7D50] hover:text-[#174B35]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear All</span>
                  </button>
                )}
              </div>

              {/* A. Program Search */}
              <div className="mt-5">
                <label
                  htmlFor="program-search"
                  className="block font-heading text-xs font-bold uppercase tracking-wider text-[#174B35]"
                >
                  Program Search
                </label>
                <div className="relative mt-2">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68756D]"
                    aria-hidden="true"
                  />
                  <input
                    id="program-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find your program"
                    className="w-full rounded-xl border border-[#E4EBE5] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202A26] placeholder:text-[#68756D] focus:border-[#2E7D50] focus:outline-none"
                  />
                </div>
              </div>

              {/* B. By Program Type */}
              <div className="mt-6 border-t border-[#E4EBE5] pt-5">
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  By Program Type
                </h3>
                <div className="mt-3 space-y-2.5">
                  {PROGRAM_TYPE_FILTERS.map((type) => (
                    <label
                      key={type}
                      className="flex cursor-pointer items-center gap-2.5 text-sm text-[#202A26]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={() => toggleTypeFilter(type)}
                        className="h-4 w-4 rounded border-[#E4EBE5] text-[#2E7D50] accent-[#2E7D50]"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* C. By Department */}
              <div
                id="department-filters"
                className="mt-6 border-t border-[#E4EBE5] pt-5"
              >
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  By Department
                </h3>
                <div className="mt-3 space-y-2.5">
                  {DEPARTMENT_FILTERS.map((dept) => (
                    <label
                      key={dept}
                      className="flex cursor-pointer items-center gap-2.5 text-sm text-[#202A26]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedDepartments.includes(dept)}
                        onChange={() =>
                          toggleFilter(
                            dept,
                            selectedDepartments,
                            setSelectedDepartments
                          )
                        }
                        className="h-4 w-4 rounded border-[#E4EBE5] text-[#2E7D50] accent-[#2E7D50]"
                      />
                      <span>{dept}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* D. By Program */}
              <div className="mt-6 border-t border-[#E4EBE5] pt-5">
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  By Program
                </h3>
                <div className="mt-3 space-y-2.5">
                  {PROGRAM_FILTERS.map((prog) => (
                    <label
                      key={prog}
                      className="flex cursor-pointer items-center gap-2.5 text-sm text-[#202A26]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedPrograms.includes(prog)}
                        onChange={() =>
                          toggleFilter(prog, selectedPrograms, setSelectedPrograms)
                        }
                        className="h-4 w-4 rounded border-[#E4EBE5] text-[#2E7D50] accent-[#2E7D50]"
                      />
                      <span>{prog}</span>
                    </label>
                  ))}
                </div>
              </div>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 w-full rounded-xl border border-[#2E7D50]/30 bg-white py-2.5 text-xs font-semibold text-[#174B35] transition-colors hover:bg-[#E8F5E9]"
                >
                  Clear All Filters
                </button>
              )}
            </aside>

            {/* RIGHT CONTENT – Program Listing */}
            <div className="min-w-0">
              {/* Listing Top Bar: Dynamic Count + Level Filter + Grid/List Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4EBE5] pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-heading text-base sm:text-lg font-bold text-[#174B35]">
                    {filteredPrograms.length}{' '}
                    {filteredPrograms.length === 1 ? 'Program' : 'Programs'}
                  </p>

                  <div
                    role="tablist"
                    aria-label="Filter programs by All, UG, or PG"
                    className="inline-flex flex-wrap items-center gap-1.5"
                  >
                    {LISTING_LEVEL_TABS.map((tab) => {
                      const isTabActive =
                        (tab.id === 'all' && selectedTypes.length === 0) ||
                        (tab.id === 'ug' &&
                          selectedTypes.length === 1 &&
                          selectedTypes[0] === 'UG Programs') ||
                        (tab.id === 'pg' &&
                          selectedTypes.length === 1 &&
                          selectedTypes[0] === 'PG Programs');

                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isTabActive}
                          onClick={() => applyLevelTab(tab.id)}
                          className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                            isTabActive
                              ? 'bg-[#2E7D50] text-white shadow-sm'
                              : 'border border-[#E4EBE5] bg-[#F6F9F6] text-[#202A26] hover:bg-[#E8F5E9] hover:text-[#174B35]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="Program listing view toggle"
                  className="inline-flex items-center gap-2"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-[#2E7D50] text-white shadow-sm'
                        : 'border border-[#E4EBE5] bg-white text-[#202A26] hover:bg-[#E8F5E9] hover:text-[#174B35]'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                    <span>Grid</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={viewMode === 'list'}
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      viewMode === 'list'
                        ? 'bg-[#2E7D50] text-white shadow-sm'
                        : 'border border-[#E4EBE5] bg-white text-[#202A26] hover:bg-[#E8F5E9] hover:text-[#174B35]'
                    }`}
                  >
                    <List className="h-4 w-4" aria-hidden="true" />
                    <span>List</span>
                  </button>
                </div>
              </div>

              {/* Programs Display */}
              {filteredPrograms.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-[#E4EBE5] bg-[#F6F9F6] p-10 text-center">
                  <p className="font-heading text-lg font-bold text-[#174B35]">
                    No matching programs found
                  </p>
                  <p className="mt-2 text-sm text-[#68756D]">
                    Try adjusting your search keyword or clearing active filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="btn-primary mt-5"
                  >
                    Clear All
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                /* Grid View (3 columns on desktop, 2 on tablet, 1 on mobile) */
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredPrograms.map((program) => (
                    <article
                      key={program.slug}
                      className="flex flex-col overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#E8F5E9]">
                        <img
                          src={program.image}
                          alt={program.imageAlt}
                          loading="lazy"
                          width={1600}
                          height={900}
                          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-block rounded-full bg-[#174B35] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                            {program.level}
                          </span>
                          <span className="inline-block rounded-full bg-[#E8F5E9] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2E7D50]">
                            {program.department}
                          </span>
                        </div>

                        <h3 className="mt-3 font-heading text-lg font-bold text-[#174B35] leading-snug">
                          <Link
                            to={`/courses/${program.slug}`}
                            className="hover:text-[#2E7D50] transition-colors"
                          >
                            {program.name}
                          </Link>
                        </h3>

                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#68756D] line-clamp-3">
                          {program.summary}
                        </p>

                        <Link
                          to={`/courses/${program.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 border-t border-[#E4EBE5] pt-4 text-sm font-semibold text-[#2E7D50] hover:text-[#174B35] transition-colors"
                        >
                          <span>View Program</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                /* List View (Horizontal course cards) */
                <div className="mt-6 space-y-5">
                  {filteredPrograms.map((program) => (
                    <article
                      key={program.slug}
                      className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4EBE5] bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card md:grid-cols-12"
                    >
                      <div className="md:col-span-4 aspect-[16/9] md:aspect-auto md:h-full md:min-h-[180px] overflow-hidden bg-[#E8F5E9]">
                        <img
                          src={program.image}
                          alt={program.imageAlt}
                          loading="lazy"
                          width={1600}
                          height={900}
                          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 hover:scale-105"
                        />
                      </div>

                      <div className="md:col-span-8 flex flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-block rounded-full bg-[#174B35] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                              {program.level === 'PG' ? 'Postgraduate (PG)' : 'Undergraduate (UG)'}
                            </span>
                            <span className="inline-block rounded-full bg-[#E8F5E9] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2E7D50]">
                              {program.department}
                            </span>
                          </div>

                          <h3 className="mt-2.5 font-heading text-lg sm:text-xl font-bold text-[#174B35]">
                            <Link
                              to={`/courses/${program.slug}`}
                              className="hover:text-[#2E7D50] transition-colors"
                            >
                              {program.name}
                            </Link>
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#68756D]">
                            {program.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#E4EBE5] pt-4">
                          <span className="text-xs text-[#68756D]">
                            {program.verifiedStatus}
                          </span>
                          <Link
                            to={`/courses/${program.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D50] hover:text-[#174B35] transition-colors"
                          >
                            <span>View Program</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Admissions & Office Guidance CTA */}
      <section
        id="admissions-info"
        className="border-t border-surface-border bg-primary-light py-12 sm:py-14 text-primary-dark"
      >
        <div className="container-page flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary-dark">
              Need Guidance on Course Selection or Admissions?
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Contact our College Office ({COLLEGE_INFO.contact.primaryPhone}) for Kannur
              University CAP allotment details, eligibility verification, and current-session intake.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-primary px-6 py-3.5 shrink-0 self-start md:self-auto"
          >
            <span>Contact College Office</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
