import { Course, LOGO_ASSET_PATH } from '../data/courses';

interface FooterProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onOpenEnroll: () => void;
}

export function Footer({ courses, onSelectCourse, onOpenEnroll }: FooterProps) {
  return (
    <footer className="bg-[#001126] border-t border-[#0B465A] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#0B465A]/70">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="w-44">
              <img
                src={LOGO_ASSET_PATH}
                alt="SKILLNIVA — From Learning to Innovation"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain mix-blend-lighten logo-blend-mask"
              />
            </div>
            <p className="text-sm text-[#83B8CA] leading-relaxed max-w-sm">
              Practical technical education focused on enduring computer science foundations and applied artificial intelligence.
            </p>
          </div>

          {/* Programs Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-sm font-semibold text-[#EAF8F9]">Programs</p>
            <ul className="space-y-2.5 text-sm text-[#83B8CA]">
              {courses.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="hover:text-[#8BFBF8] transition-colors cursor-pointer text-left"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation & Contact */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-sm font-semibold text-[#EAF8F9]">Academy</p>
            <ul className="space-y-2.5 text-sm text-[#83B8CA]">
              <li>
                <a href="#programs" className="hover:text-[#8BFBF8] transition-colors">
                  All Programs
                </a>
              </li>
              <li>
                <a href="#curriculum" className="hover:text-[#8BFBF8] transition-colors">
                  Curriculum Method
                </a>
              </li>
              <li>
                <a href="#leadership" className="hover:text-[#8BFBF8] transition-colors">
                  Leadership Team
                </a>
              </li>
              <li>
                <a href="#outcomes" className="hover:text-[#8BFBF8] transition-colors">
                  Graduate Outcomes
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenEnroll}
                  className="hover:text-[#8BFBF8] transition-colors cursor-pointer"
                >
                  Apply for Cohort
                </button>
              </li>
            </ul>
            <p className="text-sm text-[#B2D3DF] pt-2">
              <a
                href="mailto:admissions@skillniva.com"
                className="hover:text-[#8BFBF8] transition-colors"
              >
                admissions@skillniva.com
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#83B8CA]">
          <p>© {new Date().getFullYear()} SKILLNIVA. All rights reserved.</p>
          <p>From Learning to Innovation</p>
        </div>
      </div>
    </footer>
  );
}
