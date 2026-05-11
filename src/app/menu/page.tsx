'use client';

import { useState } from 'react';
import { useReservation } from '@/context/ReservationContext';

const menuData = {
  'Espresso Drinks': [
    { title: 'Cortado', price: '₹260', tag: 'Signature', description: 'An equal balance of rich double espresso and silky steamed milk. Served in a 4.5oz glass to highlight the texture.' },
    { title: 'Flat White', price: '₹280', tag: 'Balanced', description: 'Velvety microfoam poured over a double shot for a delicate sweetness with a heavy body.' },
    { title: 'Long Black', price: '₹220', tag: 'Intense', description: 'Hot water topped with double espresso, preserving the coffee\'s intense aromatic oils.' },
    { title: 'Piccolo', price: '₹240', tag: 'Small & Intense', description: 'A concentrated short latte with a punch of crema — for those who know their espresso.' },
    { title: 'Cappuccino', price: '₹280', tag: 'Classic', description: 'A timeless preparation with velvety foam and a dusting of single-origin cacao.' },
  ],
  'Filter Coffee': [
    { title: 'Pour Over', price: '₹300', tag: 'Clarity', description: 'A meditative single-origin pourover through a Hario V60. Clean, bright, and deeply expressive.' },
    { title: 'Aeropress', price: '₹280', tag: 'Full Body', description: 'Pressure-brewed for a syrupy, bold cup with minimal bitterness and full mouthfeel.' },
    { title: 'Cold Brew', price: '₹320', tag: 'Smooth', description: 'Steeped for 18 hours at low temperature. Silken texture, low acidity, naturally sweet.' },
  ],
  'Pastries & Food': [
    { title: 'Almond Croissant', price: '₹180', tag: 'Baked Daily', description: 'Twice-baked with house-made frangipane and flaked almonds. Pairs perfectly with a cortado.' },
    { title: 'Smoked Salmon Tartine', price: '₹320', tag: 'Savoury', description: 'House sourdough, whipped crème fraîche, house-cured salmon, capers, dill oil.' },
    { title: 'Dark Chocolate Tart', price: '₹260', tag: 'Dessert', description: 'Salted single-origin Valrhona ganache in a buttery pâte sucrée shell — rich and refined.' },
  ],
  'Specialty': [
    { title: 'Smoked Oak Latte', price: '₹420', tag: 'Seasonal', description: 'Oak-smoked oat milk, artisanal amber honey, signature dark roast with a torch-singed cinnamon bark.' },
    { title: 'Oat Milk Latte', price: '₹340', tag: 'Vegan', description: 'Small-batch organic oat milk steamed to the perfect velvety consistency over our house espresso.' },
    { title: 'Saffron Cardamom Latte', price: '₹380', tag: 'Exclusive', description: 'A heritage-inspired creation — slow-steeped saffron and freshly cracked cardamom in steamed oat milk.' },
  ],
};

type TabKey = keyof typeof menuData;

export default function Menu() {
  const [activeTab, setActiveTab] = useState<TabKey>('Espresso Drinks');
  const tabs = Object.keys(menuData) as TabKey[];
  const { openReservation } = useReservation();

  return (
    <div className="bg-[#0e0c0b] text-[#e8e1df] min-h-screen">

      {/* ─── Header ─── */}
      <section className="relative py-28 px-6 bg-[#100e0d] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#dcc1b3]/20 to-transparent" />
        <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#d4a853]/6 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center reveal relative z-10">
          <span className="font-sans uppercase tracking-[0.42em] text-[#dcc1b3] text-xs inline-flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
            The Selection
            <span className="w-8 h-px bg-[#dcc1b3]/60" />
          </span>
          <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl leading-[1.05] mb-6">
            Seasonal <span className="text-shimmer">Favorites</span>
          </h1>
          <p className="text-[#9b8e88] leading-relaxed mx-auto max-w-2xl text-lg">
            From the sun-drenched hills of Sidamo to the rich volcanic soils of Antigua, each bean is roasted in small batches to preserve the tactile richness of its origin.
          </p>
        </div>
      </section>

      {/* ─── Main Menu ─── */}
      <section className="py-20 px-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-16 relative z-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-6 py-3 text-xs uppercase tracking-[0.25em] transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-[#dcc1b3] border-[#dcc1b3] text-[#0e0c0b] font-semibold shadow-[0_0_20px_rgba(220,193,179,0.3)]'
                  : 'border-[#4f4540] bg-[#1b1816]/80 text-[#9b8e88] hover:bg-[#dcc1b3]/10 hover:text-[#dcc1b3] hover:border-[#dcc1b3]/40'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-24">
          {menuData[activeTab].map((item, i) => (
            <div
              key={item.title}
              className="glow-card reveal rounded-[28px] border border-[#4f4540] bg-[#1b1816] p-8"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="flex justify-between items-start gap-4 mb-3 relative z-10">
                <h2 className="font-serif text-2xl text-[#e8e1df] leading-tight">{item.title}</h2>
                <span className="text-[#dcc1b3] font-semibold text-lg shrink-0">{item.price}</span>
              </div>
              <div className="inline-block rounded-full border border-[#4f4540] bg-[#dcc1b3]/8 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#dcc1b3] mb-4 relative z-10">
                {item.tag}
              </div>
              <p className="text-[#9b8e88] leading-relaxed text-sm relative z-10">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Featured special */}
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2 items-center">
          <div className="img-zoom-wrap rounded-[32px] overflow-hidden shadow-[0_0_70px_rgba(0,0,0,0.4)] reveal-left">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnlybwokBm2K7LqMpXsISZk8B3MtQQ8QcR_PnMl6aRWds4Vlb8pYvFZxiSNfZutkO4fb_mxo_fDLEBsXCuMXDxt5GtLz8S7gIywVijyp_qLrp12L4-1Zu0SXHsEXnXKXpzyY9UAD8l0tILZ_jxAIIqgvQXgB6lve0KAv702WcGQAnq3RRW9BVGRY09Oh9lV7Lq0JrOKiBTkKafQkcrstlnVESP6ftzRWfiHH32OcHOt85wQBMeRg80N0hOLf2vcy4ZwTfD1Oj0Mls"
              alt="Smoked Oak Latte"
              className="w-full h-[420px] object-cover"
            />
          </div>
          <div className="rounded-[32px] border border-[#4f4540] bg-[#191715] p-10 reveal-right relative overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-[#dcc1b3]/5 blur-[70px]" />
            <span className="font-sans uppercase tracking-[0.38em] text-[#dcc1b3] text-xs mb-5 inline-flex items-center gap-2 relative z-10">
              <span className="w-5 h-px bg-[#dcc1b3]/60" />
              Seasonal Special
            </span>
            <h3 className="font-serif text-4xl text-[#e8e1df] mb-5 relative z-10">The Smoked Oak Latte</h3>
            <p className="text-[#9b8e88] leading-relaxed mb-8 relative z-10">
              A cinematic experience involving oak-smoked oat milk, artisanal amber honey, and our signature dark roast. Finished with a torch-singed cinnamon bark and a dusting of cocoa. Available through the season.
            </p>
            <div className="flex items-center justify-between relative z-10">
              <span className="font-semibold text-[#dcc1b3] text-2xl">₹420</span>
              <button
                onClick={openReservation}
                className="btn-primary rounded-full bg-[#dcc1b3]/10 border border-[#dcc1b3]/40 px-7 py-3 text-[#dcc1b3] text-xs uppercase tracking-[0.2em] hover:bg-[#dcc1b3] hover:text-[#0e0c0b] transition-all duration-300"
              >
                Reserve
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Allergen Note ─── */}
      <section className="py-12 px-6 bg-[#100e0d]">
        <div className="max-w-7xl mx-auto text-center reveal">
          <p className="text-[#6b5e57] text-xs uppercase tracking-[0.28em]">
            Our menu contains items with gluten, dairy, nuts, and eggs. Please notify our team of any dietary requirements.
          </p>
        </div>
      </section>

    </div>
  );
}
