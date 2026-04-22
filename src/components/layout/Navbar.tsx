import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const SECTION_IDS = NAV_ITEMS.map((n) => n.href.replace('#', ''));

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090b]/90 backdrop-blur-md border-b border-[#27272a]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-[60px] flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="font-bold text-[#fafafa] text-base tracking-tight hover:text-[#818cf8] transition-colors"
        >
          {PROFILE.name.split(' ')[0]}
          <span className="text-[#6366f1]">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href.replace('#', '');
            return (
              <li key={item.href}>
                <button
                  onClick={() => handleNav(item.href)}
                  className={`px-3.5 py-1.5 rounded-md text-sm transition-colors duration-150 ${
                    isActive
                      ? 'text-[#fafafa]'
                      : 'text-[#71717a] hover:text-[#a1a1aa]'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <a
          href={`mailto:${PROFILE.email}`}
          className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium bg-[#18181b] border border-[#3f3f46] text-[#d4d4d8] hover:border-[#6366f1] hover:text-white transition-all duration-150"
        >
          Get in touch
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-[#71717a] hover:text-[#fafafa] transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#09090b] border-t border-[#27272a]">
          <ul className="flex flex-col px-6 py-3 gap-0.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => handleNav(item.href)}
                  className="w-full text-left px-3 py-2.5 rounded-md text-sm text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#18181b] transition-all"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-center px-4 py-2 rounded-lg text-sm font-medium bg-[#6366f1] text-white hover:bg-[#4f46e5] transition-colors"
              >
                Get in touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
