export default function Visit() {
  return (
    <div className="bg-[#151312] text-[#e8e1df] min-h-screen">
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6 reveal">
            <span className="font-sans uppercase tracking-[0.35em] text-[#dcc1b3] text-sm">Location</span>
            <h1 className="font-serif text-5xl leading-tight">Our Sanctuary in The Café District.</h1>
            <p className="text-[#c9c1b3] text-lg leading-relaxed">
              Nestled within the historic heart of Jaipur, our flagship space is designed as a quiet reprieve from the vibrant city pulse.
            </p>
          </div>

          <div className="lg:col-span-6 relative rounded-[32px] overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.35)] reveal h-[520px]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZAOTCsiNeN99cIlqSbJ9lHXwzSC0vNZRPy8VIQqpB8eHlaHjhlZg-5w_8MyOkBoWHX1QburCSfsah4ksgy4eGKazzBev17CZDV1-xhz55weDOOvM44nlKsstv7xQR2vnN9PcxI5PgpLRswPDJZtHArw_w0sC0iyPYSVL41hpGdeCQthd6YNyiFRV9jbmsej8x4rSV05wrpWrUhWa85_s4srgDQobNuY5qjTwgkAbEW3V3yvQGmmRslS0SIpchSDzNhr0y-jqvX-._K72or2jWo"
              alt="Café District map"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 right-6 flex gap-3">
              <button className="w-12 h-12 rounded-full bg-[#1b1816]/80 border border-[#4f4540] flex items-center justify-center text-[#dcc1b3]">+</button>
              <button className="w-12 h-12 rounded-full bg-[#1b1816]/80 border border-[#4f4540] flex items-center justify-center text-[#dcc1b3]">−</button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#100e0d]">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2">
          <div className="rounded-[32px] border border-[#4f4540] bg-[#1b1816] p-10 reveal">
            <h2 className="font-serif text-3xl text-[#e8e1df] mb-8">Operating Hours</h2>
            <div className="space-y-5 text-[#c9c1b3]">
              {[
                ['Monday — Friday', '08:00 — 20:00'],
                ['Saturday', '09:00 — 21:00'],
                ['Sunday', '09:00 — 18:00'],
              ].map(([day, hours]) => (
                <div key={day} className="flex justify-between border-b border-[#4f4540]/50 pb-4">
                  <span>{day}</span>
                  <span>{hours}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[#999080] text-sm uppercase tracking-[0.25em]">Kitchen closes one hour before final closing.</p>
          </div>

          <div className="space-y-6">
            {[
              {
                label: 'Best Time',
                icon: 'schedule',
                body: 'For a meditative experience, we recommend the golden hour between 16:00 and 18:00 when the light hits our interiors perfectly.',
              },
              {
                label: 'Parking',
                icon: 'local_parking',
                body: 'Complimentary valet service is available at the North Entrance. Street parking is limited within the district.',
              },
              {
                label: 'Public Transport',
                icon: 'directions_bus',
                body: 'We are a 5-minute walk from Heritage Plaza station. Follow the scent of roasting beans down Oak Avenue.',
              },
            ].map((item) => (
              <div key={item.label} className="rounded-[32px] border border-[#4f4540] bg-[#1b1816] p-8 reveal">
                <div className="flex gap-4 items-start mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#dcc1b3]/10 text-[#dcc1b3]">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-[#e8e1df] mb-2">{item.label}</h3>
                    <p className="text-[#c9c1b3] leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto rounded-[32px] border border-[#4f4540] bg-[#1b1816] p-14 text-center reveal">
          <h2 className="font-serif text-4xl text-[#e8e1df] mb-6">Need directions?</h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center mt-10">
            <button className="rounded-full bg-[#dcc1b3] px-10 py-4 text-[#151312] uppercase tracking-[0.25em] hover:bg-[#f0d9b8] transition">
              Open in Google Maps
            </button>
            <button className="rounded-full border border-[#9b8e88] px-10 py-4 text-[#e8e1df] uppercase tracking-[0.25em] hover:bg-[#dcc1b3]/10 transition">
              Get Uber Directions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
