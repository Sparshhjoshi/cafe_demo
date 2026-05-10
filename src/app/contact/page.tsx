'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', guests: '2', message: '', occasion: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production this would send to an API
    setSubmitted(true);
  };

  return (
    <div className="bg-[#0e0c0b] text-[#e8e1df] min-h-screen">

      {/* ─── Header ─── */}
      <section className="relative py-28 px-6 bg-[#100e0d] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#dcc1b3]/20 to-transparent" />
        <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#dcc1b3]/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 reveal">
          <span className="font-sans uppercase tracking-[0.42em] text-[#dcc1b3] text-xs inline-flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
            Contact &amp; Reservations
          </span>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight max-w-xl">
            Connect <span className="text-shimmer">With Us</span>
          </h1>
          <p className="text-[#9b8e88] text-lg leading-relaxed max-w-lg mt-5">
            Whether you're planning a private event or simply want to reserve your ritual moment — we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* ─── Main Content ─── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-12 items-start">

          {/* ─ Form ─ */}
          <div className="lg:col-span-7 reveal-left">
            <div className="rounded-[32px] border border-[#4f4540] bg-[#1b1816] p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#dcc1b3]/4 blur-[80px]" />

              {submitted ? (
                <div className="relative z-10 text-center py-12 space-y-5">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#dcc1b3]/15 text-[#dcc1b3] mx-auto">
                    <span className="material-symbols-outlined text-3xl">check_circle</span>
                  </div>
                  <h2 className="font-serif text-3xl text-[#e8e1df]">Reservation Received</h2>
                  <p className="text-[#9b8e88] max-w-sm mx-auto">We'll confirm your booking within 24 hours. Looking forward to welcoming you.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary mt-4 rounded-full border border-[#4f4540] bg-[#dcc1b3]/8 px-8 py-3 text-[#dcc1b3] text-xs uppercase tracking-[0.25em] hover:bg-[#dcc1b3] hover:text-[#0e0c0b] transition-all duration-300"
                  >
                    New Enquiry
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-3xl text-[#e8e1df] mb-8 relative z-10">Make a Reservation</h2>
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <label className="block">
                        <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3]">Full Name</span>
                        <input
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                          className="mt-3 w-full rounded-2xl border border-[#4f4540] bg-[#151312] px-5 py-4 text-[#e8e1df] placeholder-[#4f4540] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors text-sm"
                          placeholder="Your full name"
                        />
                      </label>
                      <label className="block">
                        <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3]">Email Address</span>
                        <input
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          type="email"
                          required
                          className="mt-3 w-full rounded-2xl border border-[#4f4540] bg-[#151312] px-5 py-4 text-[#e8e1df] placeholder-[#4f4540] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors text-sm"
                          placeholder="you@example.com"
                        />
                      </label>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <label className="block">
                        <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3]">Phone</span>
                        <input
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          type="tel"
                          className="mt-3 w-full rounded-2xl border border-[#4f4540] bg-[#151312] px-5 py-4 text-[#e8e1df] placeholder-[#4f4540] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors text-sm"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </label>
                      <label className="block">
                        <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3]">Number of Guests</span>
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          className="mt-3 w-full rounded-2xl border border-[#4f4540] bg-[#151312] px-5 py-4 text-[#e8e1df] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors text-sm appearance-none"
                        >
                          {[1,2,3,4,5,6,'7+'].map((n) => (
                            <option key={n} value={n}>{n} Guest{n !== 1 && n !== '7+' ? 's' : n === '7+' ? 's (Private Event)' : ''}</option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3]">Occasion (Optional)</span>
                      <input
                        name="occasion"
                        value={formData.occasion}
                        onChange={handleChange}
                        className="mt-3 w-full rounded-2xl border border-[#4f4540] bg-[#151312] px-5 py-4 text-[#e8e1df] placeholder-[#4f4540] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors text-sm"
                        placeholder="e.g. Birthday, Anniversary, Business..."
                      />
                    </label>

                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3]">Your Message</span>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="mt-3 w-full rounded-2xl border border-[#4f4540] bg-[#151312] px-5 py-4 text-[#e8e1df] placeholder-[#4f4540] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors text-sm resize-none"
                        placeholder="Any special requests, dietary requirements, or notes..."
                      />
                    </label>

                    <button
                      type="submit"
                      className="btn-primary w-full rounded-full bg-[#dcc1b3] px-10 py-4 uppercase tracking-[0.25em] text-[#0e0c0b] font-semibold text-sm shadow-[0_0_25px_rgba(220,193,179,0.25)] hover:bg-[#f0d9b8]"
                    >
                      Reserve My Table
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* ─ Info Panel ─ */}
          <div className="lg:col-span-5 space-y-5 reveal-right">
            {/* Hours */}
            <div className="rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-[#dcc1b3]">schedule</span>
                <h2 className="font-serif text-2xl text-[#e8e1df]">Our Hours</h2>
              </div>
              <div className="space-y-4 text-[#9b8e88]">
                {[
                  ['Mon — Fri', '07:00 — 19:00'],
                  ['Saturday', '08:00 — 21:00'],
                  ['Sunday', '09:00 — 17:00'],
                ].map(([day, hours]) => (
                  <div key={day} className="flex justify-between border-b border-[#4f4540]/40 pb-4 text-sm">
                    <span>{day}</span>
                    <span className="text-[#dcc1b3]">{hours}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[#6b5e57] text-xs uppercase tracking-[0.22em]">Kitchen closes one hour before final closing.</p>
            </div>

            {/* Contact details */}
            {[
              { label: 'Phone', icon: 'phone', value: '+91 141 234 5678', href: 'tel:+911412345678' },
              { label: 'Email', icon: 'mail', value: 'hello@emberoak.in', href: 'mailto:hello@emberoak.in' },
              { label: 'Address', icon: 'location_on', value: 'Heritage Plaza, MG Road, Jaipur 302001', href: '#' },
            ].map(({ label, icon, value, href }) => (
              <div key={label} className="glow-card rounded-[24px] border border-[#4f4540] bg-[#1b1816] p-6">
                <div className="flex gap-4 items-center relative z-10">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dcc1b3]/10 text-[#dcc1b3]">
                    <span className="material-symbols-outlined text-xl">{icon}</span>
                  </div>
                  <div>
                    <p className="text-[#dcc1b3] uppercase tracking-[0.3em] text-[10px] mb-1">{label}</p>
                    <a href={href} className="text-[#e8e1df] text-sm hover:text-[#dcc1b3] transition-colors">{value}</a>
                  </div>
                </div>
              </div>
            ))}

            {/* Private Events */}
            <div className="rounded-[24px] border border-[#dcc1b3]/20 bg-[#dcc1b3]/5 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#dcc1b3]/8 blur-[40px]" />
              <div className="flex items-center gap-3 mb-3 relative z-10">
                <span className="material-symbols-outlined text-[#dcc1b3]">celebration</span>
                <h3 className="font-serif text-xl text-[#e8e1df]">Private Events</h3>
              </div>
              <p className="text-[#9b8e88] text-sm leading-relaxed relative z-10">
                Available for exclusive buyouts, corporate tastings, and intimate celebrations. Select "7+ Guests" in the reservation form or email us directly.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
