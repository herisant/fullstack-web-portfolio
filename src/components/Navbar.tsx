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
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#E6E8EC]/94 dark:bg-[#16171A]/94 backdrop-blur-md border-[#C2C8D2] dark:border-[#30343D]'
          : 'bg-[#E6E8EC] dark:bg-[#16171A] border-[#D0D5DE] dark:border-[#252830]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        <a
          href="#beranda"
          className="font-display text-[17px] sm:text-lg font-bold tracking-tight text-[#14161B] dark:text-[#F1F2F4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5E1A] rounded-sm"
        >
          {DEVELOPER_PROFILE.name}
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="deck-nav-link text-sm font-medium text-[#434854] dark:text-[#B0B5C0] hover:text-[#14161B] dark:hover:text-[#F1F2F4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5E1A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-bold rounded-[6px] synth-key-orange whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] synth-key focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#C5CBD4] dark:border-[#2E323B] bg-[#F2F3F6] dark:bg-[#1A1C21]">
          <nav aria-label="Navigasi seluler" className="mx-auto max-w-[1280px] px-5 py-4 flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-semibold text-[#14161B] dark:text-[#F1F2F4] border-b border-[#D5DAE2] dark:border-[#2A2D35] last:border-b-0 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center w-full py-3 px-4 text-sm font-bold rounded-[6px] synth-key-orange"
            >
              Hubungi Saya
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
