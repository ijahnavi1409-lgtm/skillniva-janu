import { ArrowRight } from 'lucide-react';
import { LOGO_ASSET_PATH } from '../data/courses';

interface HeroProps {
  onOpenInquiry: () => void;
}

const KEY_FACTS = [
  { value: '100% Online', label: 'Learn Live or Recorded Anywhere' },
  { value: '6', label: 'Core Engineering Tracks' },
  { value: '10–14 Weeks', label: 'Guided Online Duration' },
  { value: '18+', label: 'Reviewed Capstone Projects' }
];

export function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section
      id="top"
      className="relative bg-[#001834] pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-[#0B465A]/60"
    >
      {/* Subtle architectural gradient glow drawn strictly from the logo palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[640px] h-[540px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle at center, #0B465A 0%, rgba(0,24,52,0) 70%)'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-7">
            <p className="text-sm font-medium text-[#83B8CA] tracking-wide">
              SKILLNIVA Online Academy <span aria-hidden="true" className="mx-2 text-[#277887]">·</span> 100% Online Courses
            </p>

            <h1
              className="font-display font-semibold text-[#EAF8F9] tracking-[-0.015em] leading-[1.06]"
              style={{
                fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)',
                textWrap: 'balance'
              }}
            >
              From foundational code to intelligent systems.
            </h1>

            <p className="text-base md:text-lg text-[#B2D3DF] leading-relaxed max-w-xl">
              Master six industry-essential disciplines completely online through live remote workshops, weekly code reviews, and deployed portfolio capstones—Generative AI, C &amp; C++, Java, Python, SQL &amp; Database Management, and Cybersecurity Using AI.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Six Programs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="text-sm font-medium text-[#EAF8F9] hover:text-[#8BFBF8] underline underline-offset-8 decoration-[#277887] hover:decoration-[#8BFBF8] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Talk to Admissions
              </button>
            </div>
          </div>

          {/* Right Brand Emblem Column — official uploaded SKILLNIVA logo blended seamlessly */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] lg:max-w-[500px] aspect-[16/9] flex items-center justify-center">
              <img
                src={LOGO_ASSET_PATH}
                alt="SKILLNIVA — From Learning to Innovation official logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain mix-blend-lighten logo-blend-mask select-none"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Key Facts Strip below the split */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-[#0B465A] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1.5">
              <p className="font-mono text-2xl md:text-3xl font-medium text-[#8BFBF8] tabular-nums tracking-tight">
                {fact.value}
              </p>
              <p className="text-sm text-[#83B8CA]">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
