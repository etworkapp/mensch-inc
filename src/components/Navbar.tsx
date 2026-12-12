import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#stack', label: 'Stack' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#engagement', label: 'Engagement' },
  { href: '#governance', label: 'Trust' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  const handleMobileAction = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070709]/85 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#about"
          className="font-display text-lg font-bold tracking-tight text-[#F4F4F5] hover:text-[#EF4444] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          Mensch <span className="text-[#EF4444]">Inc</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-white/75 hover:text-[#EF4444] border-b border-transparent hover:border-[#EF4444] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA (desktop) + mobile menu toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact Studio
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F4F5] hover:text-[#EF4444] rounded-md transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compositor-only Crimson Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] w-full bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#EF4444] origin-left"
      />

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B0B0E]/98 border-t border-white/[0.08] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-[#E4E4E7] hover:text-[#EF4444] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={handleMobileAction}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Contact Studio
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
