'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useReservation } from '@/context/ReservationContext';

const navLinks = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#story', label: 'Story' },
  { href: '/menu', label: 'Menu' },
  { href: '/heritage', label: 'Heritage' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { openReservation } = useReservation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <nav
      className={`main-nav fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0e0c0b]/97 backdrop-blur-2xl border-b border-[#4f4540]/50 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.5)]'
          : 'bg-[#0e0c0b]/80 backdrop-blur-xl border-b border-[#4f4540]/25 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-lg uppercase tracking-[0.38em] text-[#dcc1b3] hover:text-[#f0d9b8] transition-colors duration-300 relative group"
        >
          <span className="relative z-10">Ember &amp; Oak</span>
          <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#dcc1b3]/50 group-hover:w-full transition-all duration-500" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map(({ href, label }) => {
            const isActive = href === pathname || (pathname === '/' && href === '/#home');
            return (
              <Link
                key={href}
                href={href}
                className={`nav-link uppercase tracking-[0.3em] text-xs transition-colors duration-300 ${
                  isActive ? 'text-[#dcc1b3] active' : 'text-[#c9c1b3] hover:text-[#dcc1b3]'
                }`}
              >
                {label}
              </Link>
            );
          })}

          {/* Reserve CTA */}
          <button
            onClick={openReservation}
            className="btn-primary ml-2 rounded-full border border-[#dcc1b3]/60 bg-[#dcc1b3]/8 px-7 py-2.5 text-[#dcc1b3] uppercase tracking-[0.25em] text-xs hover:bg-[#dcc1b3] hover:text-[#0e0c0b] font-semibold transition-all duration-300"
          >
            Reserve
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-8 h-6 flex flex-col justify-between text-[#dcc1b3] focus:outline-none"
          aria-label="Toggle mobile menu"
          aria-expanded={isOpen}
        >
          <span className={`block w-full h-px bg-[#dcc1b3] transition-all duration-300 origin-left ${isOpen ? 'rotate-45 translate-y-0' : ''}`} />
          <span className={`block w-full h-px bg-[#dcc1b3] transition-all duration-300 ${isOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-full h-px bg-[#dcc1b3] transition-all duration-300 origin-left ${isOpen ? '-rotate-45 translate-y-0' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-[#4f4540]/40 bg-[#0e0c0b]/98 backdrop-blur-2xl px-6 py-6 space-y-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="block py-3.5 text-[#c9c1b3] uppercase tracking-[0.35em] text-sm hover:text-[#dcc1b3] hover:pl-3 transition-all duration-300 border-b border-[#4f4540]/30 last:border-0"
            >
              {label}
            </Link>
          ))}
          <div className="pt-4">
            <button
              onClick={() => { setIsOpen(false); openReservation(); }}
              className="block w-full text-center rounded-full bg-[#dcc1b3] px-8 py-3.5 text-[#0e0c0b] uppercase tracking-[0.25em] text-sm font-semibold hover:bg-[#f0d9b8] transition"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
