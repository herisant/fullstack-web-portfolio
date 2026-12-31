import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#pengalaman', label: 'Pengalaman' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b-2 border-[#111111] ${
        scrolled ? 'bg-[#F4F4F0]/95 backdrop-blur-sm' : 'bg-[#F4F4F0]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        <a
          href="#beranda"
          className="font-display text-[17px] sm:text-lg font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          {DEVELOPER_PROFILE.name}
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="brutal-link text-sm font-semibold text-[#111111] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#111111] bg-[#CCFF00] border-2 border-[#111111] brutal-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-white border-2 border-[#111111] brutal-shadow-sm text-[#111111] active:translate-x-[2px] active:translate-y-[2px] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t-2 border-[#111111] bg-white">
          <nav aria-label="Navigasi seluler" className="mx-auto max-w-[1280px] px-5 py-4 flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-bold text-[#111111] border-b border-[#111111]/15 last:border-b-0 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center w-full py-3 px-4 text-sm font-bold text-[#111111] bg-[#CCFF00] border-2 border-[#111111] brutal-shadow-sm"
            >
              Hubungi Saya
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
