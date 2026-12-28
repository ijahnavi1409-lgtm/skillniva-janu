import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Trash2, X } from 'lucide-react';
import { Course } from '../data/courses';

export interface SavedSubmission {
  id: string;
  type: 'enrollment' | 'inquiry';
  name: string;
  email: string;
  courseTitle: string;
  detail: string;
  submittedAt: string;
}

interface EnrollmentDrawerProps {
  open: boolean;
  initialCourseId?: string | null;
  courses: Course[];
  savedIds: string[];
  submissions: SavedSubmission[];
  onClose: () => void;
  onToggleSave: (courseId: string) => void;
  onInspectCourse: (course: Course) => void;
  onSubmitEnrollment: (entry: SavedSubmission) => void;
}

type DrawerTab = 'apply' | 'saved' | 'submissions';

export function EnrollmentDrawer({
  open,
  initialCourseId,
  courses,
  savedIds,
  submissions,
  onClose,
  onToggleSave,
  onInspectCourse,
  onSubmitEnrollment
}: EnrollmentDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('apply');
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourseId ?? courses[0]?.id ?? '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('Beginner');
  const [schedule, setSchedule] = useState<'live' | 'recorded'>('live');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTab('apply');
      setConfirmedRef(null);
      if (initialCourseId) {
        setSelectedCourseId(initialCourseId);
      }
    }
  }, [open, initialCourseId]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) ?? courses[0];
  const savedCourses = courses.filter((c) => savedIds.includes(c.id));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone number or leave blank.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const refId = `SN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const scheduleLabel =
      schedule === 'live' ? 'Live online workshops' : 'Flexible recorded pace';

    onSubmitEnrollment({
      id: refId,
      type: 'enrollment',
      name: fullName.trim(),
      email: email.trim(),
      courseTitle: selectedCourse.title,
      detail: `${experience} · 100% Online · ${scheduleLabel} · Starts ${selectedCourse.nextCohort}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    });

    setConfirmedRef(refId);
    setFullName('');
    setEmail('');
    setPhone('');
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cohort enrollment and saved programs"
      className="fixed inset-0 z-50 flex justify-end bg-[#000C1C]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#001834] border-l border-[#0B465A] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#0B465A] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#EAF8F9]">
              Admissions Portal
            </h2>
            <p className="text-xs text-[#83B8CA]">Reserve your seat or review shortlisted tracks.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enrollment drawer"
            className="w-10 h-10 rounded-md text-[#EAF8F9] hover:bg-[#042142] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tab Bar */}
        <div className="px-6 py-4 border-b border-[#0B465A]/70 shrink-0">
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#042142] border border-[#0B465A] rounded-lg">
            <button
              type="button"
              onClick={() => setTab('apply')}
              className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                tab === 'apply'
                  ? 'bg-[#4DE0E2] text-[#001834] font-semibold'
                  : 'text-[#B2D3DF] hover:text-[#EAF8F9]'
              }`}
            >
              Apply
            </button>
            <button
              type="button"
              onClick={() => setTab('saved')}
              className={`py-2 text-xs font-medium rounded-md transition-colors tabular-nums cursor-pointer ${
                tab === 'saved'
                  ? 'bg-[#4DE0E2] text-[#001834] font-semibold'
                  : 'text-[#B2D3DF] hover:text-[#EAF8F9]'
              }`}
            >
              Saved ({savedCourses.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('submissions')}
              className={`py-2 text-xs font-medium rounded-md transition-colors tabular-nums cursor-pointer ${
                tab === 'submissions'
                  ? 'bg-[#4DE0E2] text-[#001834] font-semibold'
                  : 'text-[#B2D3DF] hover:text-[#EAF8F9]'
              }`}
            >
              History ({submissions.length})
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {tab === 'apply' && (
            confirmedRef ? (
              <div className="p-6 rounded-lg bg-[#042142] border border-[#277887] space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#8BFBF8]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Application submitted</span>
                </div>
                <p className="text-sm text-[#EAF8F9] leading-relaxed">
                  Your seat request for <strong>{selectedCourse.title}</strong> is recorded under reference{' '}
                  <span className="font-mono text-[#8BFBF8]">{confirmedRef}</span>.
                </p>
                <p className="text-xs text-[#83B8CA] leading-relaxed">
                  An admissions advisor will follow up with onboarding details and your cohort schedule prior to {selectedCourse.nextCohort}.
                </p>
                <div className="pt-2 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setTab('submissions')}
                    className="px-4 py-2 text-xs font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors cursor-pointer"
                  >
                    View History
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmedRef(null)}
                    className="text-xs font-medium text-[#B2D3DF] hover:text-[#EAF8F9] underline underline-offset-4 cursor-pointer"
                  >
                    Apply to another course
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1.5">
                  <label htmlFor="enr-course" className="block text-sm font-medium text-[#EAF8F9]">
                    Select Program
                  </label>
                  <select
                    id="enr-course"
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm text-[#EAF8F9] bg-[#042142] border border-[#0B465A] rounded-md focus:border-[#4DE0E2]"
                  >
                    {courses.map((course) => (
                      <option key={course.id} value={course.id} className="bg-[#001834]">
                        {course.title} ({course.durationWeeks} weeks)
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-[#83B8CA] tabular-nums">
                    {selectedCourse.format} · Starts {selectedCourse.nextCohort} · {selectedCourse.hoursPerWeek} hrs/week
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enr-name" className="block text-sm font-medium text-[#EAF8F9]">
                    Full Name
                  </label>
                  <input
                    id="enr-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-3.5 text-sm text-[#EAF8F9] placeholder-[#83B8CA]/60 bg-[#042142] border border-[#0B465A] rounded-md focus:border-[#4DE0E2]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#F5B7B1]" role="alert">{errors.fullName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enr-email" className="block text-sm font-medium text-[#EAF8F9]">
                    Email Address
                  </label>
                  <input
                    id="enr-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 text-sm text-[#EAF8F9] placeholder-[#83B8CA]/60 bg-[#042142] border border-[#0B465A] rounded-md focus:border-[#4DE0E2]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#F5B7B1]" role="alert">{errors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="enr-phone" className="block text-sm font-medium text-[#EAF8F9]">
                      Phone (Optional)
                    </label>
                    <input
                      id="enr-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 555 0100"
                      className="w-full h-11 px-3.5 text-sm text-[#EAF8F9] placeholder-[#83B8CA]/60 bg-[#042142] border border-[#0B465A] rounded-md focus:border-[#4DE0E2]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#F5B7B1]" role="alert">{errors.phone}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="enr-exp" className="block text-sm font-medium text-[#EAF8F9]">
                      Experience
                    </label>
                    <select
                      id="enr-exp"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full h-11 px-3 text-sm text-[#EAF8F9] bg-[#042142] border border-[#0B465A] rounded-md focus:border-[#4DE0E2]"
                    >
                      <option value="Beginner" className="bg-[#001834]">Beginner</option>
                      <option value="Intermediate" className="bg-[#001834]">Intermediate</option>
                      <option value="Working Engineer" className="bg-[#001834]">Working Engineer</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Online Format */}
                <fieldset className="space-y-2.5 pt-2">
                  <legend className="text-sm font-medium text-[#EAF8F9]">
                    Preferred Online Schedule
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSchedule('live')}
                      aria-pressed={schedule === 'live'}
                      className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer ${
                        schedule === 'live'
                          ? 'bg-[#042142] border-[#4DE0E2]'
                          : 'bg-[#001126] border-[#0B465A] hover:border-[#277887]'
                      }`}
                    >
                      <p className="text-sm font-medium text-[#EAF8F9]">Live Online Workshops</p>
                      <p className="text-xs text-[#83B8CA] mt-0.5">
                        Join evening remote sessions with real-time Q&amp;A and recordings included
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSchedule('recorded')}
                      aria-pressed={schedule === 'recorded'}
                      className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer ${
                        schedule === 'recorded'
                          ? 'bg-[#042142] border-[#4DE0E2]'
                          : 'bg-[#001126] border-[#0B465A] hover:border-[#277887]'
                      }`}
                    >
                      <p className="text-sm font-medium text-[#EAF8F9]">Flexible Recorded Pace</p>
                      <p className="text-xs text-[#83B8CA] mt-0.5">
                        Watch high-resolution session replays on your own schedule with async review
                      </p>
                    </button>
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors cursor-pointer mt-2"
                >
                  Submit Online Application
                </button>

                <p className="text-xs text-[#83B8CA] leading-relaxed">
                  All courses are delivered 100% online. An advisor will email your onboarding link and syllabus calendar.
                </p>
              </form>
            )
          )}

          {tab === 'saved' && (
            savedCourses.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-medium text-[#EAF8F9]">No saved programs yet.</p>
                <p className="text-xs text-[#83B8CA]">
                  Bookmark any course card to compare tracks here later.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedCourses.map((course) => (
                  <div
                    key={course.id}
                    className="p-4 rounded-lg bg-[#042142] border border-[#0B465A] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#83B8CA] tabular-nums">
                          {course.category} · {course.durationWeeks} weeks
                        </p>
                        <h3 className="text-base font-semibold text-[#EAF8F9] mt-0.5">
                          {course.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSave(course.id)}
                        aria-label={`Remove ${course.title} from saved`}
                        className="p-1.5 text-[#83B8CA] hover:text-[#F5B7B1] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#0B465A]">
                      <span className="text-xs font-medium text-[#8BFBF8]">
                        {course.format}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onInspectCourse(course);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#B2D3DF] hover:text-[#EAF8F9] cursor-pointer"
                        >
                          Syllabus
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            setTab('apply');
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === 'submissions' && (
            submissions.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-medium text-[#EAF8F9]">No submissions yet.</p>
                <p className="text-xs text-[#83B8CA]">
                  Your cohort applications and syllabus inquiries will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {submissions.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg bg-[#042142] border border-[#0B465A] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[#8BFBF8]">{item.id}</span>
                      <span className="text-xs text-[#83B8CA] tabular-nums">{item.submittedAt}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#EAF8F9]">{item.courseTitle}</p>
                    <p className="text-xs text-[#B2D3DF]">
                      {item.type === 'enrollment' ? 'Cohort Application' : 'Consultation Request'} · {item.name}
                    </p>
                    <p className="text-xs text-[#83B8CA] leading-relaxed pt-1">{item.detail}</p>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </aside>
    </div>
  );
}
