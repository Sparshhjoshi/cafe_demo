'use client';

import { useState, useEffect } from 'react';
import { useReservation } from '@/context/ReservationContext';

export default function ReservationModal() {
  const { isOpen, closeReservation } = useReservation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ date: '', time: '', guests: '2', name: '', email: '', phone: '' });
  const [isMounted, setIsMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { setIsMounted(true); }, []);

  // Lock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      if(submitted) {
         setTimeout(() => {
            setStep(1);
            setSubmitted(false);
         }, 500);
      }
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen, submitted]);

  if (!isMounted) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => 
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-[100] transition-all duration-500 backdrop-blur-md bg-[#0e0c0b]/70 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={closeReservation}
      />
      
      {/* Side Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-[480px] z-[101] bg-[#100e0d] border-l border-[#4f4540]/40 shadow-[-20px_0_80px_rgba(0,0,0,0.8)] transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#dcc1b3]/4 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#dcc1b3]/2 blur-[100px] pointer-events-none" />

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-7 bg-[#100e0d]/90 backdrop-blur-xl border-b border-[#4f4540]/30">
          <h2 className="font-serif text-2xl text-[#e8e1df]">Reservations</h2>
          <button 
            onClick={closeReservation}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#4f4540]/50 bg-[#1b1816] text-[#dcc1b3] hover:text-[#f0d9b8] hover:bg-[#2c2928] transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 relative z-10">
          {submitted ? (
            <div className="text-center py-20 space-y-6">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#dcc1b3]/15 text-[#dcc1b3] mx-auto shadow-[0_0_30px_rgba(220,193,179,0.2)]">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h3 className="font-serif text-3xl text-[#e8e1df]">Booking Confirmed</h3>
              <p className="text-[#9b8e88] leading-relaxed">
                Thank you, {formData.name}. We've received your reservation for {formData.guests} guests on {formData.date}. A confirmation email has been sent.
              </p>
              <button
                onClick={closeReservation}
                className="mt-6 rounded-full bg-[#dcc1b3]/10 border border-[#dcc1b3]/30 px-8 py-3 text-[#dcc1b3] uppercase tracking-[0.2em] text-xs hover:bg-[#dcc1b3] hover:text-[#0e0c0b] transition-all"
              >
                Close Window
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Progress Steps */}
              <div className="flex gap-2">
                <div className={`h-1 flex-1 rounded-full transition-colors duration-500 ${step >= 1 ? 'bg-[#dcc1b3]' : 'bg-[#4f4540]/40'}`} />
                <div className={`h-1 flex-1 rounded-full transition-colors duration-500 ${step >= 2 ? 'bg-[#dcc1b3]' : 'bg-[#4f4540]/40'}`} />
              </div>

              {step === 1 && (
                <form onSubmit={handleNext} className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl text-[#e8e1df]">When will you join us?</h3>
                    <p className="text-[#9b8e88] text-sm">Select your preferred date, time, and party size.</p>
                  </div>

                  <div className="space-y-5">
                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3] mb-3 block">Date</span>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-[#4f4540] bg-[#1a1816] px-5 py-4 text-[#e8e1df] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </label>

                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3] mb-3 block">Time</span>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-[#4f4540] bg-[#1a1816] px-5 py-4 text-[#e8e1df] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors appearance-none"
                      >
                        <option value="" disabled>Select a time</option>
                        {Array.from({ length: 11 }).map((_, i) => {
                          const hour = i + 9; // 9 AM to 7 PM
                          return <option key={hour} value={`${hour}:00`}>{hour}:00 {hour < 12 ? 'AM' : 'PM'}</option>
                        })}
                      </select>
                    </label>

                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3] mb-3 block">Party Size</span>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-[#4f4540] bg-[#1a1816] px-5 py-4 text-[#e8e1df] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map(n => (
                          <option key={n} value={n}>{n} Guest{n !== 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#dcc1b3] px-8 py-4 uppercase tracking-[0.25em] text-[#0e0c0b] font-semibold text-sm shadow-[0_0_25px_rgba(220,193,179,0.25)] hover:bg-[#f0d9b8] transition-all"
                  >
                    Continue to Details
                  </button>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-2">
                    <button 
                      type="button" 
                      onClick={() => setStep(1)}
                      className="text-[#9b8e88] text-sm hover:text-[#dcc1b3] flex items-center gap-1 mb-4 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">arrow_back</span>
                      Back
                    </button>
                    <h3 className="font-serif text-3xl text-[#e8e1df]">Final Details</h3>
                    <p className="text-[#9b8e88] text-sm">Whom should we make the reservation for?</p>
                  </div>

                  <div className="space-y-5">
                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3] mb-3 block">Full Name</span>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-[#4f4540] bg-[#1a1816] px-5 py-4 text-[#e8e1df] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors"
                      />
                    </label>

                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3] mb-3 block">Email Address</span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-[#4f4540] bg-[#1a1816] px-5 py-4 text-[#e8e1df] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors"
                      />
                    </label>

                    <label className="block">
                      <span className="font-sans text-[10px] uppercase tracking-[0.38em] text-[#dcc1b3] mb-3 block">Phone Number</span>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-[#4f4540] bg-[#1a1816] px-5 py-4 text-[#e8e1df] focus:outline-none focus:border-[#dcc1b3]/60 transition-colors"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#dcc1b3] px-8 py-4 uppercase tracking-[0.25em] text-[#0e0c0b] font-semibold text-sm shadow-[0_0_25px_rgba(220,193,179,0.25)] hover:bg-[#f0d9b8] transition-all"
                  >
                    Confirm Booking
                  </button>
                  <p className="text-center text-[#6b5e57] text-xs px-4">
                    By confirming, you agree to our booking terms. We kindly hold tables for 15 minutes.
                  </p>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
