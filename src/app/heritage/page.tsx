import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Heritage | Ember & Oak",
  description: "The story of Ember & Oak — from a small garage roastery to an award-winning craft coffee sanctuary.",
};

const heritage = [
  {
    year: '2012',
    title: 'The Spark of Ember',
    image: '/images/heritage-fire.svg',
    description:
      'In a small garage in Jaipur, we ignite a passion for precision roasting. The first spark emerges from a commitment to understanding coffee\'s true essence — bean by bean.',
  },
  {
    year: '2014',
    title: 'First Award',
    image: '/images/heritage-award.svg',
    description:
      'Recognition through various cups and competitions, but the true reward was seeing the faces of those experiencing our craft light up with understanding and delight.',
  },
  {
    year: '2017',
    title: 'The Great Roastery',
    image: '/images/heritage-roastery.svg',
    description:
      'An expansion into a larger architectural space, celebrating the roasting process itself — making visible what was previously hidden, scaling craft without losing soul.',
  },
  {
    year: '2021',
    title: 'A Shared Table',
    image: '/images/heritage-community.svg',
    description:
      'Opening our heart to the neighbourhood with a communal space where strangers become friends over the universal language of a shared cup.',
  },
  {
    year: '2023',
    title: 'Roots & Responsibility',
    image: '/images/heritage-farming.svg',
    description:
      'Our sustainability impact deepens, touching the lives of farmers across 18 countries. We carry their legacy with every roast, every brew, every sip.',
  },
];

export default function Heritage() {
  return (
    <div className="bg-[#0e0c0b] text-[#e8e1df] min-h-screen">

      {/* ─── Hero Banner ─── */}
      <section className="relative py-28 px-6 bg-[#100e0d] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#dcc1b3]/20 to-transparent" />
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-[#dcc1b3]/5 blur-[100px] -translate-y-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 text-center reveal">
          <span className="font-sans uppercase tracking-[0.42em] text-[#dcc1b3] text-xs inline-flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
            Our Heritage
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
          </span>
          <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl leading-[1.05] mb-6">
            The Alchemy of<br />
            <span className="text-shimmer">Wood &amp; Bean</span>
          </h1>
          <p className="text-[#9b8e88] text-lg leading-relaxed max-w-xl mx-auto">
            Over a decade of refining the craft — from a garage roastery to one of the city's most beloved coffee destinations.
          </p>
        </div>
      </section>

      {/* ─── Timeline ─── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">

          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#4f4540]/60 to-transparent pointer-events-none" />

          <div className="space-y-28 relative z-10">
            {heritage.map((item, index) => (
              <div
                key={item.year}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 0 ? '' : 'md:[&>*:first-child]:order-2'
                }`}
              >
                {/* Text */}
                <div className={`space-y-5 reveal${index % 2 === 0 ? '-left' : '-right'}`}>
                  {/* Year pill */}
                  <div className="inline-flex items-center gap-3 rounded-full border border-[#4f4540] bg-[#1b1816] px-5 py-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#dcc1b3]" />
                    <span className="font-sans text-[#dcc1b3] uppercase tracking-[0.38em] text-xs">{item.year}</span>
                  </div>
                  <h2 className="font-serif text-4xl md:text-5xl text-[#e8e1df] leading-tight">{item.title}</h2>
                  <p className="text-[#9b8e88] leading-relaxed text-base">{item.description}</p>
                </div>

                {/* Image */}
                <div
                  className={`img-zoom-wrap rounded-[32px] overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.5)] border border-[#4f4540]/50 relative reveal${index % 2 === 0 ? '-right' : '-left'}`}
                >
                  <div className="relative h-80 md:h-96 bg-[#1b1816] flex items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain p-10 opacity-90"
                    />
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0b]/30 to-transparent" />
                  </div>
                  {/* Corner accent */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-[#dcc1b3]/30 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#dcc1b3]/60" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Quote + CTA ─── */}
      <section className="py-24 px-6 bg-[#100e0d] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#dcc1b3]/6 blur-[100px] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center reveal relative z-10 space-y-8">
          <div className="ornament-divider text-[#4f4540]/60 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#dcc1b3]/40 mx-4" />
          </div>
          <blockquote className="font-serif text-3xl md:text-4xl italic text-[#e8e1df] leading-snug">
            &ldquo;Taste the Story.&rdquo;
          </blockquote>
          <p className="text-[#9b8e88] text-lg leading-relaxed max-w-lg mx-auto">
            Our collection represents the world's most exceptional origins, each carrying the heritage of true craft behind it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="/menu"
              className="btn-primary rounded-full bg-[#dcc1b3] px-10 py-4 text-[#0e0c0b] font-semibold uppercase tracking-[0.2em] text-sm shadow-[0_0_30px_rgba(220,193,179,0.25)]"
            >
              Explore the Menu
            </a>
            <a
              href="/contact"
              className="rounded-full border border-[#4f4540] px-10 py-4 text-[#c9c1b3] uppercase tracking-[0.2em] text-sm hover:border-[#dcc1b3] hover:text-[#dcc1b3] transition-all duration-300"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
