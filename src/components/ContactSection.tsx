import { FormEvent, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Course, FAQS } from '../data/courses';

interface ContactSectionProps {
  courses: Course[];
  onInquirySubmitted: (entry: {
    id: string;
    name: string;
    email: string;
    courseTitle: string;
    message: string;
    submittedAt: string;
  }) => void;
}

export function ContactSection({ courses, onInquirySubmitted }: ContactSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [courseId, setCourseId] = useState(courses[0]?.id ?? '');
  const [goal, setGoal] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (goal.trim().length < 10) {
      nextErrors.goal = 'Share at least a short sentence about your learning goal.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const selectedCourse = courses.find((c) => c.id === courseId);
    const refId = `INQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    onInquirySubmitted({
      id: refId,
      name: name.trim(),
      email: email.trim(),
      courseTitle: selectedCourse?.title ?? 'General Inquiry',
      message: goal.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    });

    setSubmittedRef(refId);
    setName('');
    setEmail('');
    setGoal('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#001126] border-t border-[#0B465A]/70"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left: FAQ Accordion */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#4DE0E2]">
              Admissions FAQ
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold text-[#EAF8F9] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Common Questions Before You Apply
            </h2>
          </div>

          <div className="divide-y divide-[#0B465A] border-y border-[#0B465A]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left text-base font-medium text-[#EAF8F9] hover:text-[#8BFBF8] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4DE0E2] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#B2D3DF] leading-relaxed pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Validated Admissions Inquiry Form */}
        <div className="lg:col-span-6 bg-[#042142] border border-[#0B465A] rounded-lg p-7 md:p-9 space-y-6">
          <div className="space-y-2">
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#EAF8F9]">
              Request a Syllabus Consultation
            </h3>
            <p className="text-sm text-[#B2D3DF]">
              Unsure which program matches your current background? Share your goals and our academic advisor will reply with a tailored roadmap.
            </p>
          </div>

          {submittedRef ? (
            <div className="py-8 px-6 rounded-md bg-[#001834] border border-[#277887] space-y-4">
              <div className="inline-flex items-center gap-2 text-[#8BFBF8] font-medium text-sm">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Consultation request received</span>
              </div>
              <p className="text-sm text-[#B2D3DF] leading-relaxed">
                Reference <span className="font-mono text-[#EAF8F9]">{submittedRef}</span> has been saved. Our admissions team responds within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="text-sm font-medium text-[#8BFBF8] hover:text-[#EAF8F9] underline underline-offset-4 cursor-pointer"
              >
                Send another question
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="inq-name" className="block text-sm font-medium text-[#EAF8F9]">
                    Full Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="w-full h-11 px-3.5 text-sm text-[#EAF8F9] placeholder-[#83B8CA]/60 bg-[#001834] border border-[#0B465A] rounded-md focus:border-[#4DE0E2] transition-colors"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#F5B7B1]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inq-email" className="block text-sm font-medium text-[#EAF8F9]">
                    Email Address
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 text-sm text-[#EAF8F9] placeholder-[#83B8CA]/60 bg-[#001834] border border-[#0B465A] rounded-md focus:border-[#4DE0E2] transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#F5B7B1]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-course" className="block text-sm font-medium text-[#EAF8F9]">
                  Program of Interest
                </label>
                <select
                  id="inq-course"
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm text-[#EAF8F9] bg-[#001834] border border-[#0B465A] rounded-md focus:border-[#4DE0E2] transition-colors"
                >
                  {courses.map((course) => (
                    <option key={course.id} value={course.id} className="bg-[#001834]">
                      {course.title} ({course.durationWeeks} weeks)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inq-goal" className="block text-sm font-medium text-[#EAF8F9]">
                  Learning Goal
                </label>
                <textarea
                  id="inq-goal"
                  rows={4}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Tell us your current experience level and the role or project you are working toward."
                  className="w-full p-3.5 text-sm text-[#EAF8F9] placeholder-[#83B8CA]/60 bg-[#001834] border border-[#0B465A] rounded-md focus:border-[#4DE0E2] transition-colors resize-none"
                />
                {errors.goal && (
                  <p className="text-xs text-[#F5B7B1]" role="alert">
                    {errors.goal}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors duration-150 cursor-pointer"
              >
                Request Consultation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
