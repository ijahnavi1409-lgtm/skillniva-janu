import { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Search, X } from 'lucide-react';
import { Course, CourseCategory } from '../data/courses';
import { CourseImage } from './CourseImage';

interface CourseCatalogProps {
  courses: Course[];
  savedIds: string[];
  onToggleSave: (courseId: string) => void;
  onSelectCourse: (course: Course) => void;
  onEnrollCourse: (course: Course) => void;
}

const CATEGORIES: CourseCategory[] = [
  'All Programs',
  'AI & Security',
  'Core Languages',
  'Data & Systems'
];

export function CourseCatalog({
  courses,
  savedIds,
  onToggleSave,
  onSelectCourse,
  onEnrollCourse
}: CourseCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('All Programs');
  const [query, setQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === 'All Programs' || course.category === activeCategory;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        course.title.toLowerCase().includes(trimmed) ||
        course.summary.toLowerCase().includes(trimmed) ||
        course.category.toLowerCase().includes(trimmed) ||
        course.tools.some((tool) => tool.toLowerCase().includes(trimmed))
      );
    });
  }, [courses, activeCategory, query]);

  return (
    <section id="programs" className="py-20 md:py-28 bg-[#001834]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0B465A]">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#4DE0E2]">
              100% Online Course Catalog
            </p>
            <h2
              className="font-display text-3xl md:text-5xl font-semibold text-[#EAF8F9] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Six Programs Built for Engineering Rigor
            </h2>
            <p className="text-base text-[#9CC4D2] leading-relaxed">
              Every course is delivered completely online with live workshops, recordings, and reviewed capstones. Select any program to inspect the complete week-by-week syllabus.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-72 relative shrink-0">
            <Search
              className="w-4 h-4 text-[#83B8CA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses or tools..."
              aria-label="Search courses or tools"
              className="w-full h-11 pl-10 pr-9 text-sm text-[#EAF8F9] placeholder-[#83B8CA]/75 bg-[#042142] border border-[#0B465A] rounded-md focus:border-[#4DE0E2] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#83B8CA] hover:text-[#EAF8F9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Filter Bar (functional buttons) */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-7">
          <div
            role="tablist"
            aria-label="Filter programs by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#042142] border border-[#0B465A] rounded-lg"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#4DE0E2] text-[#001834] font-semibold'
                      : 'text-[#B2D3DF] hover:text-[#EAF8F9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#83B8CA] tabular-nums">
            Showing {filteredCourses.length} of {courses.length} programs
          </p>
        </div>

        {/* Course Grid */}
        {filteredCourses.length === 0 ? (
          <div className="py-20 text-center bg-[#042142] border border-[#0B465A] rounded-lg px-6">
            <p className="text-lg font-medium text-[#EAF8F9]">
              No programs match your current filter.
            </p>
            <p className="text-sm text-[#83B8CA] mt-2">
              Try clearing your search term or switching to All Programs.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('All Programs');
              }}
              className="mt-6 px-5 py-2.5 text-sm font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {filteredCourses.map((course) => {
              const isSaved = savedIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="group flex flex-col bg-[#042142] border border-[#0B465A] hover:border-[#277887] rounded-lg overflow-hidden transition-colors duration-200"
                >
                  {/* Image Header */}
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#001126] text-left cursor-pointer focus-visible:outline-offset-[-2px]"
                  >
                    <CourseImage
                      src={course.imageUrl}
                      alt={course.imageAlt}
                      title={course.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#042142] via-[#042142]/45 to-transparent"
                    />
                  </button>

                  {/* Card Content */}
                  <div className="flex flex-col flex-1 p-6 gap-4">
                    {/* Clean unboxed metadata line */}
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs text-[#83B8CA] tabular-nums truncate">
                        <span>{course.category}</span>
                        <span aria-hidden="true" className="mx-2 text-[#277887]">·</span>
                        <span>{course.durationWeeks} Weeks</span>
                        <span aria-hidden="true" className="mx-2 text-[#277887]">·</span>
                        <span>{course.level}</span>
                      </p>

                      <button
                        type="button"
                        onClick={() => onToggleSave(course.id)}
                        aria-label={
                          isSaved ? `Remove ${course.title} from saved list` : `Save ${course.title}`
                        }
                        aria-pressed={isSaved}
                        className={`p-2 -mr-2 rounded-md transition-colors shrink-0 cursor-pointer ${
                          isSaved
                            ? 'text-[#8BFBF8] bg-[#0B465A]/60'
                            : 'text-[#83B8CA] hover:text-[#EAF8F9] hover:bg-[#0B465A]/30'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <div className="space-y-2.5 flex-1">
                      <h3 className="text-xl font-semibold text-[#EAF8F9] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectCourse(course)}
                          className="text-left hover:text-[#8BFBF8] transition-colors cursor-pointer"
                        >
                          {course.title}
                        </button>
                      </h3>

                      <p className="text-sm text-[#B2D3DF] leading-relaxed">
                        {course.summary}
                      </p>
                    </div>

                    {/* Key Tools as quiet inline text */}
                    <p className="text-xs font-mono text-[#83B8CA] leading-relaxed pt-1">
                      {course.tools.slice(0, 4).join(' / ')}
                    </p>

                    {/* Footer Action Row */}
                    <div className="pt-4 mt-1 border-t border-[#0B465A] flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#EAF8F9]">
                          {course.format}
                        </p>
                        <p className="text-xs text-[#83B8CA] tabular-nums">
                          Starts {course.nextCohort}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectCourse(course)}
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#8BFBF8] hover:text-[#EAF8F9] transition-colors whitespace-nowrap cursor-pointer py-2"
                        >
                          Syllabus
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEnrollCourse(course)}
                          className="px-4 py-2 text-xs font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
