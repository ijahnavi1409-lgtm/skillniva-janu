import { TESTIMONIALS } from '../data/courses';

const OUTCOME_STATS = [
  { value: '4.9 / 5', label: 'Average learner satisfaction across 2025–2026 cohorts' },
  { value: '91%', label: 'Capstone completion rate within cohort schedule' },
  { value: '14 Weeks', label: 'Median time from kickoff to public engineering portfolio' }
];

export function OutcomesSection() {
  return (
    <section id="outcomes" className="py-20 md:py-28 bg-[#001834] border-t border-[#0B465A]/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12 border-b border-[#0B465A]">
          <div className="lg:col-span-6 space-y-3">
            <p className="text-sm font-medium text-[#4DE0E2]">
              Graduate Outcomes
            </p>
            <h2
              className="font-display text-3xl md:text-5xl font-semibold text-[#EAF8F9] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Work That Speaks in Technical Interviews
            </h2>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {OUTCOME_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <p className="font-mono text-2xl font-medium text-[#8BFBF8] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-[#83B8CA] leading-relaxed">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Three Attributable Graduate Stories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between bg-[#042142] border border-[#0B465A] rounded-lg p-7 gap-6"
            >
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#4DE0E2]">
                  {item.program} Alumni
                </p>
                <p className="text-sm text-[#83B8CA] leading-relaxed">
                  {item.before}
                </p>
                <blockquote className="text-base text-[#EAF8F9] leading-relaxed">
                  &ldquo;{item.outcome}&rdquo;
                </blockquote>
              </div>

              <figcaption className="pt-5 border-t border-[#0B465A] space-y-1">
                <p className="text-sm font-semibold text-[#EAF8F9]">{item.name}</p>
                <p className="text-xs text-[#B2D3DF]">
                  {item.role}, {item.company}
                </p>
                <p className="text-xs font-mono text-[#8BFBF8] pt-1">
                  {item.metric}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
