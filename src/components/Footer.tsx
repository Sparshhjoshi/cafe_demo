'use client';

import Link from 'next/link';

const links = {
  explore: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/heritage', label: 'Heritage' },
  ],
  connect: [
    { href: '/menu', label: 'Menu' },
    { href: '/contact', label: 'Contact' },
    { href: '/#visit', label: 'Visit' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0908] text-[#e8e1df] border-t border-[#4f4540]/20 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#dcc1b3]/20 to-transparent" />
      <div className="absolute -top-40 left-1/4 w-64 h-64 rounded-full bg-[#dcc1b3]/4 blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-block font-serif text-2xl text-[#dcc1b3] tracking-[0.3em] uppercase hover:text-[#f0d9b8] transition-colors">
              Ember &amp; Oak
            </Link>
            <p className="text-sm leading-relaxed text-[#9b8e88] max-w-xs">
              An artisanal sanctuary dedicated to the ritual of the morning brew and the warm embrace of community.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              {[
                { icon: 'camera_alt', href: '#', label: 'Instagram' },
                { icon: 'public', href: '#', label: 'Website' },
                { icon: 'share', href: '#', label: 'Share' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-[#4f4540] bg-[#1b1816] flex items-center justify-center text-[#9b8e88] hover:text-[#dcc1b3] hover:border-[#dcc1b3]/50 hover:bg-[#dcc1b3]/8 transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-[18px]">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h4 className="uppercase tracking-[0.28em] text-[11px] text-[#dcc1b3] mb-6 font-semibold">Explore</h4>
            <ul className="space-y-3.5">
              {links.explore.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[#9b8e88] hover:text-[#dcc1b3] hover:translate-x-1 inline-block transition-all duration-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <h4 className="uppercase tracking-[0.28em] text-[11px] text-[#dcc1b3] mb-6 font-semibold">Connect</h4>
            <ul className="space-y-3.5">
              {links.connect.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[#9b8e88] hover:text-[#dcc1b3] hover:translate-x-1 inline-block transition-all duration-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quote + CTA */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="uppercase tracking-[0.28em] text-[11px] text-[#dcc1b3] font-semibold">The Ritual</h4>
            <blockquote className="text-sm text-[#9b8e88] italic leading-relaxed border-l-2 border-[#dcc1b3]/30 pl-4">
              "Good coffee is a pleasure, but great coffee is a story told in silence."
            </blockquote>
            <Link
              href="/contact"
              className="btn-primary inline-block rounded-full bg-[#dcc1b3]/10 border border-[#dcc1b3]/40 px-7 py-3 text-[#dcc1b3] text-xs uppercase tracking-[0.25em] hover:bg-[#dcc1b3] hover:text-[#0e0c0b] font-semibold transition-all duration-300"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#4f4540]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6b5e57]">
          <span>&copy; {year} Ember &amp; Oak. Crafted for the senses.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#dcc1b3] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#dcc1b3] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#dcc1b3] transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
