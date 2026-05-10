import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Ember & Oak",
  description: "Learn the story, mission, and values behind Ember & Oak — an artisanal craft coffee sanctuary.",
};

const values = [
  { title: 'Honesty', icon: 'verified', text: 'In flavour, sourcing, and craft — transparency in every decision we make.' },
  { title: 'Intentionality', icon: 'psychology', text: 'Every element of our experience, from the roast to the room, is considered with absolute care.' },
  { title: 'Sustainability', icon: 'nature', text: 'Respect for farmers, ecosystems, and the future coffee generations who will need them.' },
];

const team = [
  {
    name: 'Elena Vasquez',
    role: 'Head Roastmaster',
    image: '/images/team-elena.svg',
    bio: 'A 15-year veteran of the specialty coffee scene, Elena spent years sourcing beans across Ethiopia, Colombia and Indonesia.',
  },
  {
    name: 'Marcus Theil',
    role: 'Café Director',
    image: '/images/team-marcus.svg',
    bio: 'With a background in architecture and hospitality, Marcus shapes every aspect of how guests experience the space.',
  },
  {
    name: 'Julian Osei',
    role: 'Head Barista',
    image: '/images/team-julian.svg',
    bio: 'Two-time regional barista champion, Julian brings scientific precision and artistic flair to every cup he creates.',
  },
];

export default function About() {
  return (
    <div className="bg-[#0e0c0b] text-[#e8e1df] min-h-screen">

      {/* ─── Hero ─── */}
      <section className="relative py-28 px-6 bg-[#100e0d] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#dcc1b3]/20 to-transparent" />
        <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#dcc1b3]/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-7 reveal-left">
            <span className="font-sans uppercase tracking-[0.42em] text-[#dcc1b3] text-xs inline-flex items-center gap-3">
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
              About Ember &amp; Oak
            </span>
            <h1 className="font-serif text-5xl md:text-6xl leading-tight">
              Quiet luxury through <em className="not-italic text-shimmer">craft</em> coffee.
            </h1>
            <p className="text-[#b8ae9f] text-lg leading-relaxed">
              Ember &amp; Oak is more than a café — it is a ritual space where every cup is made with intention, reverence, and the quiet confidence of true craft.
            </p>
            <p className="text-[#9b8e88] leading-relaxed">
              We source beans from direct-trade farms, roast them slowly over wood-fired heat, and present each drink with a cinematic sense of care that honours both the bean and its grower.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Direct Trade', 'Wood-Fire Roasted', 'Small Batch', 'Award Winning'].map((tag) => (
                <span key={tag} className="rounded-full border border-[#4f4540] bg-[#1b1816] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#9b8e88]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="img-zoom-wrap relative rounded-[32px] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)] reveal-right">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFIBVYT1FGnc5NMZDycNyIbDb58lcCxd2Kg5xYb9PDaXrTs6PqrP8n9y49xCcoMuq4VaFN_UByq8u3TWQcx5N-k7SivV4NPISzW74ZoC7Aeg548sqLZgdKXUOONf62kpsfgW9esfvl9ZwJLyIEvq-7pMEp2Dl5kjROW-I_oQA67C2mgHYxrjS9zcZTHavrRZJpzqAtvpd6-ixTJmYGXb7RRdWQq6B5C_YzrUW2jcAh5L6lkEm7Ao224KE-xrzxT3i_xmrhgAygACo"
              alt="Ember &amp; Oak interior"
              className="w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section className="py-24 px-6 bg-[#0e0c0b] relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-[#dcc1b3]/5 blur-[100px] -translate-y-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14 reveal">
            <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs inline-flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
              Our Principles
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
            </span>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-5">What We Stand For</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((item, i) => (
              <div
                key={item.title}
                className="glow-card reveal rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-10"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#dcc1b3]/10 text-[#dcc1b3] relative z-10">
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <h3 className="font-serif text-3xl text-[#e8e1df] mb-3 relative z-10">{item.title}</h3>
                <p className="text-[#9b8e88] leading-relaxed relative z-10">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Mission & Values ─── */}
      <section className="py-24 px-6 bg-[#100e0d] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2">
          <div className="glow-card rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-10 reveal-left">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[#dcc1b3]">flag</span>
              <h2 className="font-serif text-3xl text-[#e8e1df]">Our Mission</h2>
            </div>
            <p className="text-[#9b8e88] leading-relaxed relative z-10">
              To elevate the daily ritual through artisanal roasting, sustainable sourcing, and architectural spaces that inspire a cinematic pause. Every cup is a vehicle for connection — between the bean and the barista, the guest and the moment.
            </p>
          </div>
          <div className="glow-card rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-10 reveal-right">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[#dcc1b3]">format_list_bulleted</span>
              <h2 className="font-serif text-3xl text-[#e8e1df]">Our Values</h2>
            </div>
            <ul className="space-y-4 text-[#9b8e88] leading-relaxed relative z-10">
              {[
                'Honesty in flavour, sourcing, and craft.',
                'Intentionality in every detail.',
                'Sustainability in every decision.',
                'Community through thoughtful design.',
              ].map((v) => (
                <li key={v} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#dcc1b3]/60 shrink-0" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Team ─── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="ambient-glow absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#dcc1b3]/5 blur-[100px]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14 reveal">
            <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs inline-flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
              The Artisans
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
            </span>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-5">Meet the Makers</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member, i) => (
              <div
                key={member.name}
                className="glow-card reveal group rounded-[28px] border border-[#4f4540] bg-[#1b1816] overflow-hidden"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="img-zoom-wrap h-56 bg-[#211f1e] relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-contain p-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b1816] to-transparent" />
                </div>
                <div className="p-8 relative z-10">
                  <h3 className="font-serif text-2xl text-[#e8e1df]">{member.name}</h3>
                  <div className="text-[#dcc1b3] text-xs uppercase tracking-[0.25em] mt-1 mb-4">{member.role}</div>
                  <p className="text-[#9b8e88] text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
