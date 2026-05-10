export default function Story() {
  return (
    <div className="bg-[#151312] text-[#e8e1df] min-h-screen">
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-sans uppercase tracking-[0.35em] text-[#dcc1b3] text-sm mb-4 reveal">Our Heritage</p>
          <h1 className="font-serif text-5xl leading-tight mb-6 reveal">Where Every Sip Tells a Story</h1>
          <p className="text-[#c9c1b3] text-lg leading-relaxed mx-auto max-w-2xl reveal">
            A cinematic journey through fire, flavor, and rituals—handcrafted to make every moment feel intentional.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#100e0d]">
        <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
          {[
            {
              title: 'Craft',
              icon: 'auto_awesome',
              text: 'Precision roasting and meticulous brewing that honors every bean.',
            },
            {
              title: 'Community',
              icon: 'groups',
              text: 'A curated sanctuary designed to bring people together over coffee.',
            },
            {
              title: 'Sustainability',
              icon: 'nature',
              text: 'Direct-trade partnerships that respect farmers and the earth.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-[32px] border border-[#4f4540] bg-[#1b1816] p-10 reveal">
              <div className="text-[#dcc1b3] mb-6 inline-flex items-center justify-center rounded-full bg-[#dcc1b3]/10 w-16 h-16 text-3xl">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <h2 className="font-serif text-3xl text-[#e8e1df] mb-4">{item.title}</h2>
              <p className="text-[#c9c1b3] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {[
            {
              year: '2012',
              title: 'The Spark of Ember',
              text: 'In a small garage, the first ember of our roastery took life with a hand-built kiln.',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvEVP7vx4XbpahLrSggHtd-VeFoM8-6DrAvL390aWhkUp91BYqIARQN8_wlPAJPXv0SB9Y_KYuAPPUYXp2oMIakYiJOq3Jqqla1SGgLFne3HtzZVi2KWsDl1uo1zCp8tHvskUNINJxJZ7EEcARGTgOhF_np7pzNLryXG3jGfvfPFeyrQw7IrF5yZ8ZTgSk8oA1RArH14hIZX1RV-2iirgJM_ZHJFpV6wjiDTLbyXzWJoIbsYN95ydRGDaK9XiuqJiN_IFK0EN1j2A',
            },
            {
              year: '2014',
              title: 'First Award',
              text: 'Recognition arrived with a golden seal for our charred oak blend.',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvQ2M_gxERc4TFxJVgFXtksVakqWLsds0q8iVm3uRYZis4dEc8TpTCdWSQ9ZfbEorWZIQpeJYNhH1Ra4bgy4wrdL29oN9yCKg8OAhNFlM47WKVhZx7KuxQCVXwmuNFkT1eWULhQnCL-O2Wqfx20YKNOwoVh1qFTd9Gl57kY9PnGEDrjK63OIJe7-0d0NYwOPIEw2MQ2CLMXWF3SGwcLYv-EeXVKwO-1QbFPMXPOC5Z45Kwe1tnEzWkoRFsyq_ZNb0HFZjupGq3wjM',
            },
            {
              year: '2017',
              title: 'The Great Roastery',
              text: 'A new warehouse home gave us scale without sacrificing the soul of our roast.',
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO-HnDXTaH21Wfm3__6l-Bz98X8CAjvQ7LPZHy3laAttjQ8VKOC0rEqH7RcntFuvuUDyqE9IPO-ahWgwj4qH4_euPosGoUydTiN1GRq91AkkfwgDvLSJvntQCz3BlVUo9THgfDRlMqclzM-KVxLemczte7E92cTCjL1AAOhARfYPsaQdbIteg-QX1m4lpvFyfoyNi68w53CoZcvpblaNmSFqJuq8BFxcnGUNrJ5reHmOUHO59cmT_HEBjTUI-kQ4ZVqTO6dFm-pVQ',
            },
          ].map((item, index) => (
            <div key={item.year} className={`grid gap-8 items-center ${index % 2 === 0 ? 'md:grid-cols-[1fr_1.2fr]' : 'md:grid-cols-[1.2fr_1fr]'} reveal`}>
              <div className="space-y-6">
                <span className="text-[#dcc1b3] uppercase tracking-[0.35em] text-sm">{item.year}</span>
                <h2 className="font-serif text-4xl text-[#e8e1df]">{item.title}</h2>
                <p className="text-[#c9c1b3] leading-relaxed">{item.text}</p>
              </div>
              <div className="rounded-[32px] overflow-hidden shadow-[0_0_70px_rgba(0,0,0,0.35)]">
                <img src={item.image} alt={item.title} className="w-full h-[420px] object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
