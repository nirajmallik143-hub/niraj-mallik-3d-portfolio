import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#practice', label: 'Practice' },
  { href: '#redmi-studio', label: 'Studio' },
  { href: '#projects', label: 'Projects' },
  { href: '#ecosystem', label: 'Ecosystem' },
  { href: '#gallery', label: 'Gallery' },
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070A]/92">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 md:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-base font-semibold tracking-tight text-[#F4F4F6] whitespace-nowrap shrink-0"
        >
          Niraj Mallik
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A4A4B2] transition-colors hover:text-[#F4F4F6] whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden rounded-full bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Collaborate
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F4F4F6] transition-colors hover:bg-white/10 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0B0B10] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-white/5 text-base font-medium text-[#E4E4EA] transition-colors hover:text-[#60A5FA]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#3B82F6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              Collaborate
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
