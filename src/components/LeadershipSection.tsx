import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { LEADERSHIP_TEAM, LeaderProfile } from '../data/team';

export function LeadershipSection() {
  const [expandedLeader, setExpandedLeader] = useState<LeaderProfile | null>(null);

  useEffect(() => {
    if (!expandedLeader) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedLeader(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expandedLeader]);

  return (
    <section id="leadership" className="py-20 md:py-28 bg-[#001834]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#0B465A]">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#4DE0E2]">
              Leadership Team
            </p>
            <h2
              className="font-display text-3xl md:text-5xl font-semibold text-[#EAF8F9] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Meet the People Behind SKILLNIVA
            </h2>
          </div>
          <p className="text-base text-[#9CC4D2] leading-relaxed max-w-md">
            Our leadership and lead trainer guide strategy, instruction, and mentorship across all six 100% online programs.
          </p>
        </div>

        {/* Three-Column Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {LEADERSHIP_TEAM.map((leader) => (
            <article
              key={leader.id}
              className="group flex flex-col bg-[#042142] border border-[#0B465A] hover:border-[#277887] rounded-lg overflow-hidden transition-colors duration-200"
            >
              {/* Full Uncropped Poster Stage */}
              <button
                type="button"
                onClick={() => setExpandedLeader(leader)}
                aria-label={`View full profile poster for ${leader.name}`}
                className="relative w-full aspect-[6/5] bg-[#001126] overflow-hidden cursor-pointer flex items-center justify-center focus-visible:outline-offset-[-2px]"
              >
                <img
                  src={leader.imageUrl}
                  alt={leader.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-8 h-8 rounded-md bg-[#001834]/85 border border-[#0B465A] text-[#EAF8F9] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 flex items-center justify-center"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>

              {/* Editorial Profile Copy */}
              <div className="flex flex-col flex-1 p-6 gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#4DE0E2]">
                    {leader.role}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#EAF8F9] leading-snug">
                    {leader.name}
                  </h3>
                </div>

                <p className="text-sm text-[#B2D3DF] leading-relaxed flex-1">
                  {leader.bio}
                </p>

                <blockquote className="text-sm italic text-[#EAF8F9]/90 pt-4 border-t border-[#0B465A]">
                  &ldquo;{leader.quote}&rdquo;
                </blockquote>

                <p className="text-xs text-[#83B8CA]">
                  {leader.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Poster Lightbox */}
      {expandedLeader && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedLeader.name} full profile poster`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#000C1C]/88 backdrop-blur-sm"
          onClick={() => setExpandedLeader(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#001834] border border-[#0B465A] rounded-lg overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#0B465A] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-base font-semibold text-[#EAF8F9] truncate">
                  {expandedLeader.name}
                </p>
                <p className="text-xs text-[#4DE0E2]">{expandedLeader.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setExpandedLeader(null)}
                aria-label="Close profile poster"
                className="w-10 h-10 rounded-md text-[#EAF8F9] hover:bg-[#042142] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-[#001126] p-3 sm:p-4 flex items-center justify-center">
              <img
                src={expandedLeader.imageUrl}
                alt={expandedLeader.imageAlt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] w-auto h-auto object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
