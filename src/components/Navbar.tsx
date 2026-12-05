import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {PORTFOLIO_OWNER} from '../data/portfolioData';

const NAV_ITEMS = [
  {label: 'About', href: '#about'},
  {label: 'Education', href: '#education'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'Internships', href: '#internships'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#FF1E38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38] rounded"
        >
          {PORTFOLIO_OWNER.fullName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38] rounded"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-[#FF1E38] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + Mobile Drawer Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-[#FF1E38]/70 bg-[#DC143C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(255,30,56,0.28)] transition-all duration-200 hover:bg-[#FF1E38] hover:shadow-[0_0_28px_rgba(255,30,56,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38]"
          >
            Contact Me
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 md:hidden hover:border-[#FF1E38]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#08080b]/95 px-6 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-[#DC143C]/15 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#leetcode"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-[#DC143C]/15 hover:text-white"
            >
              LeetCode
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#DC143C] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Contact Me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
