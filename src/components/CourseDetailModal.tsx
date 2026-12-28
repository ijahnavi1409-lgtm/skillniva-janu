import { useEffect, useState } from 'react';
import { Bookmark, ChevronDown, X } from 'lucide-react';
import { Course } from '../data/courses';
import { CourseImage } from './CourseImage';

interface CourseDetailModalProps {
  course: Course | null;
  isSaved: boolean;
  onToggleSave: (courseId: string) => void;
  onClose: () => void;
  onEnroll: (course: Course) => void;
}

export function CourseDetailModal({
  course,
  isSaved,
  onToggleSave,
  onClose,
  onEnroll
}: CourseDetailModalProps) {
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);

  useEffect(() => {
    setOpenModuleIdx(0);
  }, [course?.id]);

  useEffect(() => {
    if (!course) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000C1C]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#042142] border border-[#0B465A] rounded-lg overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Hero Image */}
        <div className="relative h-52 sm:h-60 shrink-0 bg-[#001126] overflow-hidden">
          <CourseImage
            src={course.imageUrl}
            alt={course.imageAlt}
            title={course.title}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#042142] via-[#001834]/65 to-[#001834]/25"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close syllabus"
            className="absolute top-4 right-4 w-10 h-10 rounded-md bg-[#001834]/85 text-[#EAF8F9] hover:text-[#8BFBF8] border border-[#0B465A] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:px-8 space-y-2">
            <p className="text-xs font-mono text-[#8BFBF8] tabular-nums">
              {course.code}
              <span aria-hidden="true" className="mx-2 text-[#277887]">·</span>
              {course.category}
              <span aria-hidden="true" className="mx-2 text-[#277887]">·</span>
              {course.level}
            </p>
            <h2
              id="syllabus-modal-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#EAF8F9] leading-tight"
            >
              {course.title}
            </h2>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 px-6 sm:px-8 py-6 space-y-8">
          {/* Quick Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pb-6 border-b border-[#0B465A]">
            <div>
              <p className="text-xs text-[#83B8CA]">Duration</p>
              <p className="font-mono text-base font-medium text-[#EAF8F9] tabular-nums mt-1">
                {course.durationWeeks} weeks
              </p>
            </div>
            <div>
              <p className="text-xs text-[#83B8CA]">Weekly Pace</p>
              <p className="font-mono text-base font-medium text-[#EAF8F9] tabular-nums mt-1">
                {course.hoursPerWeek} hrs/week
              </p>
            </div>
            <div>
              <p className="text-xs text-[#83B8CA]">Next Cohort</p>
              <p className="text-sm font-medium text-[#EAF8F9] tabular-nums mt-1.5">
                {course.nextCohort}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#83B8CA]">Format</p>
              <p className="text-sm font-medium text-[#8BFBF8] mt-1.5">
                {course.format}
              </p>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-2.5">
            <h3 className="text-base font-semibold text-[#EAF8F9]">Program Overview</h3>
            <p className="text-sm text-[#B2D3DF] leading-relaxed">{course.overview}</p>
            <p className="text-xs font-mono text-[#83B8CA] pt-2">
              Stack: {course.tools.join(' · ')}
            </p>
          </div>

          {/* Week-by-Week Syllabus Accordion */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#EAF8F9]">Curriculum Outline</h3>
            <div className="divide-y divide-[#0B465A] border-y border-[#0B465A]">
              {course.modules.map((mod, idx) => {
                const isOpen = openModuleIdx === idx;
                return (
                  <div key={mod.weekRange}>
                    <button
                      type="button"
                      onClick={() => setOpenModuleIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:text-[#8BFBF8] transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                        <span className="font-mono text-xs text-[#4DE0E2] tabular-nums whitespace-nowrap shrink-0">
                          {mod.weekRange}
                        </span>
                        <span className="text-sm font-semibold text-[#EAF8F9]">
                          {mod.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#83B8CA] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 sm:pl-24 space-y-2">
                        <p className="text-sm text-[#B2D3DF] leading-relaxed">{mod.summary}</p>
                        <ul className="space-y-1 text-xs text-[#83B8CA] list-disc pl-4">
                          {mod.topics.map((topic) => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Capstones & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2.5">
              <h3 className="text-base font-semibold text-[#EAF8F9]">Capstone Projects</h3>
              <ul className="space-y-2 text-sm text-[#B2D3DF] list-disc pl-4 leading-relaxed">
                {course.capstones.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-base font-semibold text-[#EAF8F9]">Learning Outcomes</h3>
              <ul className="space-y-2 text-sm text-[#B2D3DF] list-disc pl-4 leading-relaxed">
                {course.outcomes.map((out) => (
                  <li key={out}>{out}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lead Instructor */}
          <div className="pt-6 border-t border-[#0B465A] space-y-1">
            <p className="text-xs text-[#83B8CA]">Lead Instructor</p>
            <p className="text-base font-semibold text-[#EAF8F9]">
              {course.instructor.name}
              <span className="font-normal text-sm text-[#B2D3DF]">
                {' '}· {course.instructor.role}
              </span>
            </p>
            <p className="text-sm text-[#83B8CA]">{course.instructor.background}</p>
          </div>
        </div>

        {/* Sticky Footer Bar */}
        <div className="px-6 sm:px-8 py-4 bg-[#001834] border-t border-[#0B465A] flex flex-wrap items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onToggleSave(course.id)}
            aria-pressed={isSaved}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B2D3DF] hover:text-[#8BFBF8] transition-colors cursor-pointer py-2"
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            <span>{isSaved ? 'Saved to Shortlist' : 'Save Program'}</span>
          </button>

          <button
            type="button"
            onClick={() => onEnroll(course)}
            className="px-6 py-2.5 text-sm font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Enroll in This Cohort
          </button>
        </div>
      </div>
    </div>
  );
}
