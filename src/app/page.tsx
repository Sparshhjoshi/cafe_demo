'use client';

import { useReservation } from '@/context/ReservationContext';

export default function Home() {
  const { openReservation } = useReservation();
  return (
    <div className="bg-[#0e0c0b] text-[#e8e1df] min-h-screen">

      {/* ─── Hero ─── */}
      <section id="home" className="relative h-[calc(100vh-0px)] overflow-hidden">
        {/* Parallax background */}
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEc-hasrxIZa_UPDXhuDY7vIop0JgbqNHSmIE-gprvtQ4Z2gECpoA_IAoTPXl9ubbR0JL7BxhdCeXBl1byt_6-LtyuhyGC9ERd1g4y2YXwyXVl_oQr8mW-jyvuUY8PvYBFkuqtzmfLRPPApS7_gMC5YdFV75Ol5kCVVwShWUuoWPbyVOTfLu3kfsXvzxC2KYTeEOnN0e_INEHbDTEVBwLAda9zMW59m2MiUCSbVYkhcTll4SccAbOOwbnHyS1pXgS_C9GXZGFuWh8"
          alt="Cinematic café interior"
          className="hero-parallax-img absolute inset-0 w-full h-full object-cover scale-[1.08] object-center"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0b] via-[#0e0c0b]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0b]/70 via-transparent to-transparent" />

        {/* Ambient warm glow */}
        <div className="ambient-glow absolute bottom-[-80px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#d4915a]/20 blur-[120px]" />

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <span className="hero-badge font-sans uppercase tracking-[0.42em] text-[#dcc1b3] text-xs mb-6 inline-flex items-center gap-3">
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
              The Philosophy
            </span>
            <h1 className="hero-title font-serif text-5xl md:text-6xl xl:text-7xl leading-[1.05] text-[#e8e1df] mb-7">
              Where Every Sip <br />
              <span className="text-shimmer">Tells a Story</span>
            </h1>
            <p className="hero-sub text-[#b8ae9f] text-lg leading-relaxed mb-10 max-w-lg">
              Experience the quiet luxury of slow-brewed moments in the heart of the city. Artisanal beans meet cinematic atmosphere, warmth, and intention.
            </p>

            <div className="hero-cta flex flex-col sm:flex-row gap-4">
              <a
                href="#menu"
                className="btn-primary rounded-full bg-[#dcc1b3] px-10 py-4 text-[#0e0c0b] font-semibold uppercase tracking-[0.2em] text-sm shadow-[0_0_30px_rgba(220,193,179,0.3)]"
              >
                Explore the Menu
              </a>
              <a
                href="#story"
                className="rounded-full border border-[#9b8e88]/70 px-10 py-4 text-[#e8e1df] uppercase tracking-[0.2em] text-sm hover:border-[#dcc1b3] hover:text-[#dcc1b3] transition-all duration-400"
              >
                Our Story
              </a>
            </div>
          </div>

          {/* Corner badge */}
          <div className="absolute bottom-12 right-8 hidden lg:flex flex-col items-center gap-2 opacity-60">
            <div className="w-px h-16 bg-gradient-to-b from-transparent to-[#dcc1b3]" />
            <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-[#dcc1b3] writing-mode-vertical">Scroll</span>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="bg-[#151312] border-y border-[#4f4540]/30 py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '12+', label: 'Years of Craft' },
            { num: '18', label: 'Origin Countries' },
            { num: '3', label: 'Industry Awards' },
            { num: '50K+', label: 'Happy Guests' },
          ].map((stat, i) => (
            <div key={i} className="reveal space-y-1" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="font-serif text-4xl md:text-5xl stat-number">{stat.num}</div>
              <div className="text-[#9b8e88] uppercase tracking-[0.25em] text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── About ─── */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid gap-14 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-7 reveal-left">
            <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs inline-flex items-center gap-3">
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
              About Ember &amp; Oak
            </span>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Quiet luxury through <em>craft</em> coffee.
            </h2>
            <p className="text-[#b8ae9f] text-lg leading-relaxed">
              Ember &amp; Oak is more than a café — it is a ritual space where every cup is made with intention, reverence, and the quiet confidence of true craft.
            </p>
            <p className="text-[#b8ae9f] leading-relaxed">
              We source beans from direct-trade farms, roast them slowly with wood-fired heat, and present each drink with a cinematic sense of care.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Direct Trade', 'Wood-Fire Roasted', 'Small Batch'].map((tag) => (
                <span key={tag} className="rounded-full border border-[#4f4540] bg-[#1b1816] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#9b8e88]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 rounded-[32px] img-zoom-wrap overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)] reveal-right">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFIBVYT1FGnc5NMZDycNyIbDb58lcCxd2Kg5xYb9PDaXrTs6PqrP8n9y49xCcoMuq4VaFN_UByq8u3TWQcx5N-k7SivV4NPISzW74ZoC7Aeg548sqLZgdKXUOONf62kpsfgW9esfvl9ZwJLyIEvq-7pMEp2Dl5kjROW-I_oQA67C2mgHYxrjS9zcZTHavrRZJpzqAtvpd6-ixTJmYGXb7RRdWQq6B5C_YzrUW2jcAh5L6lkEm7Ao224KE-xrzxT3i_xmrhgAygACo"
              alt="Ember &amp; Oak experience"
              className="w-full h-[480px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* ─── Story ─── */}
      <section id="story" className="py-28 px-6 bg-[#100e0d] relative overflow-hidden">
        {/* Ambient */}
        <div className="ambient-glow absolute top-1/4 right-0 w-72 h-72 bg-[#dcc1b3]/6 blur-[100px]" />

        <div className="max-w-7xl mx-auto text-center mb-16 reveal relative z-10">
          <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs inline-flex items-center gap-3">
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
            Our Story
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
          </span>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-5">
            Cultivating the Art of the Slow Sip
          </h2>
        </div>

        <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-3 mb-24 relative z-10">
          {[
            {
              title: 'Craft',
              icon: 'auto_awesome',
              text: 'Precision roasting and meticulous brewing that honors every bean from origin to cup.',
            },
            {
              title: 'Community',
              icon: 'groups',
              text: 'A curated sanctuary designed to bring people together over the shared language of coffee.',
            },
            {
              title: 'Sustainability',
              icon: 'nature',
              text: 'Direct-trade sourcing that respects farmers, ecosystems, and the future of great coffee.',
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="glow-card reveal rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-10"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#dcc1b3]/10 text-[#dcc1b3] relative z-10">
                <span className="material-symbols-outlined text-3xl">{item.icon}</span>
              </div>
              <h3 className="font-serif text-3xl text-[#e8e1df] mb-3 relative z-10">{item.title}</h3>
              <p className="text-[#9b8e88] leading-relaxed relative z-10">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-7xl mx-auto space-y-24 relative z-10">
          {[
            {
              year: '2012',
              title: 'The Spark of Ember',
              text: 'In a small garage, the first ember of our roastery took life with a hand-built kiln and a relentless passion for the bean.',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvEVP7vx4XbpahLrSggHtd-VeFoM8-6DrAvL390aWhkUp91BYqIARQN8_wlPAJPXv0SB9Y_KYuAPPUYXp2oMIakYiJOq3Jqqla1SGgLFne3HtzZVi2KWsDl1uo1zCp8tHvskUNINJxJZ7EEcARGTgOhF_np7pzNLryXG3jGfvfPFeyrQw7IrF5yZ8ZTgSk8oA1RArH14hIZX1RV-2iirgJM_ZHJFpV6wjiDTLbyXzWJoIbsYN95ydRGDaK9XiuqJiN_IFK0EN1j2A',
            },
            {
              year: '2014',
              title: 'First Award',
              text: 'Recognition arrived with a golden seal for our charred oak blend — the industry acknowledged what our guests had always known.',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvQ2M_gxERc4TFxJVgFXtksVakqWLsds0q8iVm3uRYZis4dEc8TpTCdWSQ9ZfbEorWZIQpeJYNhH1Ra4bgy4wrdL29oN9yCKg8OAhNFlM47WKVhZx7KuxQCVXwmuNFkT1eWULhQnCL-O2Wqfx20YKNOwoVh1qFTd9Gl57kY9PnGEDrjK63OIJe7-0d0NYwOPIEw2MQ2CLMXWF3SGwcLYv-EeXVKwO-1QbFPMXPOC5Z45Kwe1tnEzWkoRFsyq_ZNb0HFZjupGq3wjM',
            },
            {
              year: '2017',
              title: 'The Great Roastery',
              text: 'A new warehouse home gave us scale without sacrificing the soul of our roast — craft met architecture.',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO-HnDXTaH21Wfm3__6l-Bz98X8CAjvQ7LPZHy3laAttjQ8VKOC0rEqH7RcntFuvuUDyqE9IPO-ahWgwj4qH4_euPosGoUydTiN1GRq91AkkfwgDvLSJvntQCz3BlVUo9THgfDRlMqclzM-KVxLemczte7E92cTCjL1AAOhARfYPsaQdbIteg-QX1m4lpvFyfoyNi68w53CoZcvpblaNmSFqJuq8BFxcnGUNrJ5reHmOUHO59cmT_HEBjTUI-kQ4ZVqTO6dFm-pVQ',
            },
          ].map((item, index) => (
            <div
              key={item.year}
              className={`grid gap-12 items-center reveal ${
                index % 2 === 0 ? 'md:grid-cols-[1fr_1.2fr]' : 'md:grid-cols-[1.2fr_1fr]'
              }`}
            >
              <div className={index % 2 !== 0 ? 'md:order-2' : ''}>
                <span className="font-sans text-[#dcc1b3] uppercase tracking-[0.38em] text-xs inline-flex items-center gap-2">
                  <span className="w-6 h-px bg-[#dcc1b3]/60" />
                  {item.year}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-[#e8e1df] mt-4 mb-5">{item.title}</h3>
                <p className="text-[#9b8e88] leading-relaxed">{item.text}</p>
              </div>
              <div className={`img-zoom-wrap rounded-[32px] overflow-hidden shadow-[0_0_70px_rgba(0,0,0,0.45)] ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                <img src={item.image} alt={item.title} className="w-full h-[420px] object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Menu ─── */}
      <section id="menu" className="py-28 px-6 relative overflow-hidden">
        <div className="ambient-glow absolute -top-20 left-1/3 w-96 h-96 bg-[#d4a853]/5 blur-[120px]" />

        <div className="max-w-7xl mx-auto text-center mb-14 reveal relative z-10">
          <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs inline-flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
            The Selection
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
          </span>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-5">
            Seasonal Favorites
          </h2>
          <p className="text-[#9b8e88] leading-relaxed mx-auto max-w-2xl mt-5 text-base">
            From the sun-drenched hills of Sidamo to the rich volcanic soils of Antigua, each bean is roasted in small batches to preserve its origin.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-16 relative z-10">
          {['Espresso Drinks', 'Filter Coffee', 'Pastries & Food', 'Specialty'].map((tab) => (
            <button
              key={tab}
              className="rounded-full border border-[#4f4540] bg-[#1b1816]/80 px-6 py-3 text-xs uppercase tracking-[0.25em] text-[#9b8e88] hover:bg-[#dcc1b3]/10 hover:text-[#dcc1b3] hover:border-[#dcc1b3]/40 transition-all duration-300"
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3 mb-20 relative z-10">
          {[
            { title: 'Cortado', price: '₹260', description: 'An equal balance of rich double espresso and silky steamed milk.' },
            { title: 'Flat White', price: '₹280', description: 'Velvety microfoam poured over a double shot for a delicate sweetness.' },
            { title: 'Long Black', price: '₹220', description: 'Hot water topped with double espresso to preserve the crema.' },
          ].map((item, i) => (
            <div
              key={item.title}
              className="glow-card reveal rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-8"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="flex justify-between items-start gap-4 mb-4 relative z-10">
                <h3 className="font-serif text-2xl text-[#e8e1df]">{item.title}</h3>
                <span className="text-[#dcc1b3] font-semibold text-lg">{item.price}</span>
              </div>
              <p className="text-[#9b8e88] leading-relaxed relative z-10">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Featured */}
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2 items-center mb-10 relative z-10">
          <div className="img-zoom-wrap rounded-[32px] overflow-hidden shadow-[0_0_70px_rgba(0,0,0,0.4)] reveal-left">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnlybwokBm2K7LqMpXsISZk8B3MtQQ8QcR_PnMl6aRWds4Vlb8pYvFZxiSNfZutkO4fb_mxo_fDLEBsXCuMXDxt5GtLz8S7gIywVijyp_qLrp12L4-1Zu0SXHsEXnXKXpzyY9UAD8l0tILZ_jxAIIqgvQXgB6lve0KAv702WcGQAnq3RRW9BVGRY09Oh9lV7Lq0JrOKiBTkKafQkcrstlnVESP6ftzRWfiHH32OcHOt85wQBMeRg80N0hOLf2vcy4ZwTfD1Oj0Mls"
              alt="Smoked Oak Latte"
              className="w-full h-[420px] object-cover"
            />
          </div>
          <div className="rounded-[32px] border border-[#4f4540] bg-[#191715] p-10 reveal-right relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#dcc1b3]/5 blur-[60px]" />
            <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs mb-5 inline-flex items-center gap-2">
              <span className="w-5 h-px bg-[#dcc1b3]/60" />
              Seasonal Special
            </span>
            <h3 className="font-serif text-4xl text-[#e8e1df] mb-5">The Smoked Oak Latte</h3>
            <p className="text-[#9b8e88] leading-relaxed mb-8">
              A cinematic experience involving oak-smoked oat milk, artisanal amber honey, and our signature dark roast. Finished with a torch-singed cinnamon bark.
            </p>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#dcc1b3] text-2xl">₹420</span>
              <a href="/menu" className="btn-primary rounded-full bg-[#dcc1b3]/10 border border-[#dcc1b3]/40 px-6 py-3 text-[#dcc1b3] text-xs uppercase tracking-[0.2em] hover:bg-[#dcc1b3] hover:text-[#0e0c0b] transition-all duration-300">
                Full Menu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-24 px-6 bg-[#100e0d] relative overflow-hidden">
        <div className="ambient-glow absolute bottom-0 right-1/4 w-64 h-64 bg-[#dcc1b3]/5 blur-[80px]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14 reveal">
            <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs inline-flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
              Guest Voices
              <span className="w-8 h-px bg-[#dcc1b3]/60" />
            </span>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-5">What Our Guests Say</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                quote: "Walking into Ember & Oak is like stepping into a different dimension of time. The Smoked Oak Latte alone is worth the trip.",
                name: 'Priya Sharma',
                role: 'Food & Travel Writer',
              },
              {
                quote: "Nothing I've experienced in coffee culture comes close to the ritualised care that every cup receives here. Transcendent.",
                name: 'Arjun Mehta',
                role: 'Architect & Coffee Enthusiast',
              },
              {
                quote: "The atmosphere IS the menu. Staying for two hours felt like ten minutes. An extraordinary place.",
                name: 'Kavya Reddy',
                role: 'Artist & Regular Guest',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="glow-card reveal rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-8 space-y-5"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="text-[#dcc1b3] text-3xl font-serif leading-none relative z-10">&ldquo;</div>
                <p className="text-[#b8ae9f] leading-relaxed italic text-sm relative z-10">{t.quote}</p>
                <div className="border-t border-[#4f4540]/50 pt-4 relative z-10">
                  <div className="font-serif text-[#e8e1df] text-base">{t.name}</div>
                  <div className="text-[#9b8e88] text-xs uppercase tracking-[0.2em] mt-1">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Visit / Hours ─── */}
      <section id="visit" className="py-28 px-6 relative overflow-hidden">
        <div className="ambient-glow absolute top-1/3 left-0 w-64 h-64 bg-[#dcc1b3]/5 blur-[80px]" />
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-12 items-start relative z-10">
          <div className="lg:col-span-7 img-zoom-wrap rounded-[32px] overflow-hidden shadow-[0_0_70px_rgba(0,0,0,0.4)] reveal-left h-[520px] relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZAOTCsiNeN99cIlqSbJ9lHXwzSC0vNZRPy8VIQqpB8eHlaHjhlZg-5w_8MyOkBoWHX1QburCSfsah4ksgy4eGKazzBev17CZDV1-xhz55weDOOvM44nlKsstv7xQR2vnN9PcxI5PgpLRswPDJZtHArw_w0sC0iyPYSVL41hpGdeCQthd6YNyiFRV9jbmsej8x4rSV05wrpWrUhWa85_s4srgDQobNuY5qjTwgkAbEW3V3yvQGmmRslS0SIpchSDzNhr0y-jqvX-._K72or2jWo"
              alt="Café District area"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0b]/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="rounded-2xl bg-[#0e0c0b]/80 backdrop-blur-xl border border-[#4f4540]/50 px-6 py-4 flex items-center gap-4">
                <span className="material-symbols-outlined text-[#dcc1b3] text-2xl">location_on</span>
                <div>
                  <div className="text-[#e8e1df] text-sm font-semibold">Heritage Plaza, MG Road</div>
                  <div className="text-[#9b8e88] text-xs">5 min from Heritage Plaza Station</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 reveal-right">
            {/* Hours */}
            <div className="rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-[#dcc1b3]">schedule</span>
                <h3 className="font-serif text-2xl text-[#e8e1df]">Operating Hours</h3>
              </div>
              <div className="space-y-4 text-[#9b8e88]">
                {[
                  ['Monday — Friday', '08:00 — 20:00'],
                  ['Saturday', '09:00 — 21:00'],
                  ['Sunday', '09:00 — 18:00'],
                ].map(([day, hours]) => (
                  <div key={day} className="flex justify-between border-b border-[#4f4540]/40 pb-4">
                    <span className="text-sm">{day}</span>
                    <span className="text-sm text-[#dcc1b3] font-medium">{hours}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[#6b5e57] text-xs uppercase tracking-[0.25em]">Kitchen closes one hour before final closing.</p>
            </div>

            {/* Info cards */}
            {[
              { title: 'Best Time', icon: 'wb_sunny', text: 'For a meditative experience, we recommend the golden hour between 16:00 and 18:00.' },
              { title: 'Parking', icon: 'local_parking', text: 'Complimentary valet service available at the North Entrance.' },
              { title: 'Public Transport', icon: 'directions_bus', text: 'A 5-minute walk from Heritage Plaza station.' },
            ].map((item) => (
              <div key={item.title} className="glow-card rounded-[24px] border border-[#4f4540] bg-[#1b1816] p-6">
                <div className="flex gap-4 items-start relative z-10">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dcc1b3]/10 text-[#dcc1b3]">
                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-[#e8e1df] mb-1">{item.title}</h4>
                    <p className="text-[#9b8e88] text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Reservation CTA Banner ─── */}
      <section className="py-24 px-6 bg-[#100e0d] relative overflow-hidden">
        <div className="ambient-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#dcc1b3]/8 blur-[100px]" />
        <div className="max-w-3xl mx-auto text-center reveal relative z-10 space-y-7">
          <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs inline-flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
            Plan Your Visit
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
          </span>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Reserve Your<br />
            <span className="text-shimmer">Ritual Moment</span>
          </h2>
          <p className="text-[#9b8e88] text-lg leading-relaxed max-w-xl mx-auto">
            Whether it's a morning alone or an evening with others, your table awaits — crafted with the same care as every cup we brew.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <button
              onClick={openReservation}
              className="btn-primary rounded-full bg-[#dcc1b3] px-10 py-4 text-[#0e0c0b] font-semibold uppercase tracking-[0.2em] text-sm shadow-[0_0_30px_rgba(220,193,179,0.25)]"
            >
              Reserve Now
            </button>
            <a
              href="/menu"
              className="rounded-full border border-[#4f4540] px-10 py-4 text-[#c9c1b3] uppercase tracking-[0.2em] text-sm hover:border-[#dcc1b3] hover:text-[#dcc1b3] transition-all duration-300"
            >
              View Full Menu
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
