import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenEnroll: () => void;
}

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'Contact', href: '#contact' }
];

export function Navbar({ onOpenEnroll }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#001834]/95 backdrop-blur-md border-b border-[#0B465A]'
          : 'bg-[#001834] border-b border-[#0B465A]/45'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-wordmark text-xl md:text-2xl font-semibold tracking-[0.14em] text-[#8BFBF8] whitespace-nowrap shrink-0 hover:text-[#EAF8F9] transition-colors"
        >
          SKILLNIVA
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#B2D3DF] hover:text-[#8BFBF8] underline-offset-8 hover:underline decoration-[#4DE0E2] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnroll}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enroll Now
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#EAF8F9] hover:bg-[#042142] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#001126] border-t border-[#0B465A] px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-base font-medium text-[#EAF8F9] hover:text-[#8BFBF8] border-b border-[#0B465A]/40 last:border-b-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenEnroll();
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-[#001834] bg-[#4DE0E2] hover:bg-[#8BFBF8] rounded-md transition-colors cursor-pointer"
            >
              Enroll Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
