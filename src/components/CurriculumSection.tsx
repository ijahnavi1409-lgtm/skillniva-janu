import { useMemo, useState } from 'react';
import { ArrowUpDown, ArrowUpRight } from 'lucide-react';
import { Course, METHODOLOGY_STAGES } from '../data/courses';

interface CurriculumSectionProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

type SortKey = 'title' | 'durationWeeks' | 'hoursPerWeek';

export function CurriculumSection({ courses, onSelectCourse }: CurriculumSectionProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [sortKey, setSortKey] = useState<SortKey>('durationWeeks');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const activeStage = METHODOLOGY_STAGES[activeStageIdx];
  const linkedCourse = courses.find((c) => c.id === activeStage.linkedCourseId);

  const sortedCourses = useMemo(() => {
    return [...courses].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string' && typeof bv === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === 'asc'
        ? (av as number) - (bv as number)
        : (bv as number) - (av as number);
    });
  }, [courses, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'title' ? 'asc' : 'desc');
    }
  };

  return (
    <section
      id="curriculum"
      className="py-20 md:py-28 bg-[#001126] border-y border-[#0B465A]/70"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24">
        {/* Part 1: Two-Zone Interactive Methodology Explorer */}
        <div className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#4DE0E2]">
              How You Learn
            </p>
            <h2
              className="font-display text-3xl md:text-5xl font-semibold text-[#EAF8F9] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              From Learning to Innovation in Four Stages
            </h2>
            <p className="text-base text-[#9CC4D2] leading-relaxed">
              Every SKILLNIVA program follows the same structured cadence so knowledge translates directly into working, reviewed engineering systems.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Stage Selector */}
            <div className="lg:col-span-5 divide-y divide-[#0B465A] border-y border-[#0B465A]">
              {METHODOLOGY_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    aria-pressed={isActive}
                    className={`w-full text-left py-6 px-4 transition-colors duration-150 cursor-pointer flex items-baseline gap-4 ${
                      isActive
                        ? 'bg-[#042142] text-[#EAF8F9]'
                        : 'bg-transparent text-[#83B8CA] hover:text-[#EAF8F9] hover:bg-[#042142]/50'
                    }`}
                  >
                    <span
                      className={`font-mono text-sm tabular-nums shrink-0 ${
                        isActive ? 'text-[#8BFBF8]' : 'text-[#277887]'
                      }`}
                    >
                      {stage.index}.
                    </span>
                    <div className="space-y-1 min-w-0">
                      <p className="text-lg font-semibold leading-snug">
                        {stage.title}
                      </p>
                      <p className="text-sm text-[#83B8CA]">
                        {stage.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Preview Deck */}
            <div className="lg:col-span-7 bg-[#042142] border border-[#0B465A] rounded-lg p-7 md:p-9 space-y-7">
              <div className="space-y-3">
                <p className="font-mono text-xs text-[#4DE0E2] tabular-nums">
                  Stage {activeStage.index} of 04
                </p>
                <h3 className="text-2xl font-semibold text-[#EAF8F9]">
                  {activeStage.title}
                </h3>
                <p className="text-base text-[#B2D3DF] leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#0B465A]">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#83B8CA]">Weekly Rhythm</p>
                  <p className="text-sm text-[#EAF8F9] leading-relaxed">
                    {activeStage.weeklyRhythm}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#83B8CA]">Key Deliverable</p>
                  <p className="text-sm text-[#EAF8F9] leading-relaxed">
                    {activeStage.deliverable}
                  </p>
                </div>
              </div>

              {/* Syntax-Clean Sample Artifact */}
              <div className="rounded-md bg-[#001126] border border-[#0B465A] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#0B465A] flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#83B8CA]">
                    {activeStage.sampleLabel}
                  </span>
                  {linkedCourse && (
                    <button
                      type="button"
                      onClick={() => onSelectCourse(linkedCourse)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#8BFBF8] hover:text-[#EAF8F9] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      See {linkedCourse.shortTitle}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <pre className="p-4 text-xs md:text-sm font-mono text-[#EAF8F9] leading-relaxed overflow-x-auto">
                  <code>{activeStage.sampleCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Sortable Program Comparison Table */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#EAF8F9]">
                Compare Upcoming Cohorts
              </h3>
              <p className="text-sm text-[#83B8CA]">
                Click any column heading to sort, or select a row to inspect its syllabus.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#0B465A] rounded-lg bg-[#042142]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#0B465A] text-xs font-medium text-[#83B8CA]">
                  <th className="py-4 px-5">
                    <button
                      type="button"
                      onClick={() => handleSort('title')}
                      className="inline-flex items-center gap-1.5 hover:text-[#EAF8F9] transition-colors cursor-pointer"
                    >
                      Program
                      <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-4 px-4">Level</th>
                  <th className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort('durationWeeks')}
                      className="inline-flex items-center gap-1.5 hover:text-[#EAF8F9] transition-colors cursor-pointer"
                    >
                      Duration
                      <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort('hoursPerWeek')}
                      className="inline-flex items-center gap-1.5 hover:text-[#EAF8F9] transition-colors cursor-pointer"
                    >
                      Weekly Pace
                      <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-4 px-4">Next Cohort</th>
                  <th className="py-4 px-5 text-right">Format</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B465A]/70 text-sm">
                {sortedCourses.map((course) => (
                  <tr
                    key={course.id}
                    onClick={() => onSelectCourse(course)}
                    className="hover:bg-[#072C54]/70 transition-colors cursor-pointer"
                  >
                    <td className="py-4 px-5 font-medium text-[#EAF8F9]">
                      <div className="flex flex-col">
                        <span>{course.title}</span>
                        <span className="text-xs font-mono text-[#83B8CA]">{course.code}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[#B2D3DF]">{course.level}</td>
                    <td className="py-4 px-4 text-[#EAF8F9] font-mono tabular-nums">
                      {course.durationWeeks} weeks
                    </td>
                    <td className="py-4 px-4 text-[#B2D3DF] font-mono tabular-nums">
                      {course.hoursPerWeek} hrs/wk
                    </td>
                    <td className="py-4 px-4 text-[#B2D3DF] tabular-nums">
                      {course.nextCohort}
                    </td>
                    <td className="py-4 px-5 text-right text-sm font-medium text-[#8BFBF8] whitespace-nowrap">
                      {course.format}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
