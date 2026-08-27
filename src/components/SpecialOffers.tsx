'use client';

import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Gift, Flame } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface SpecialOffersProps {
  onOpenQuote: () => void;
}

export default function SpecialOffers({ onOpenQuote }: SpecialOffersProps) {
  const offers = [
    {
      capacity: '2 KW Solar System',
      badge: 'Popular for Small Homes',
      effectivePrice: siteConfig.offers.twoKw.price,
      originalNote: `After ${siteConfig.offers.twoKw.subsidy} Govt Subsidy`,
      subsidy: siteConfig.offers.twoKw.subsidy,
      monthlySavings: '₹2,000',
      yearlySavings: '₹24,000',
      thirtyYearSavings: '₹7,20,000',
      popular: false,
      color: 'border-slate-800',
    },
    {
      capacity: '3 KW Solar System',
      badge: '🔥 Most Popular Offer',
      effectivePrice: siteConfig.offers.threeKw.price,
      originalNote: `After ${siteConfig.offers.threeKw.subsidy} Govt Subsidy`,
      subsidy: siteConfig.offers.threeKw.subsidy,
      monthlySavings: '₹3,000',
      yearlySavings: '₹36,000',
      thirtyYearSavings: '₹10,80,000',
      popular: true,
      color: 'border-amber-500/60 shadow-2xl shadow-amber-500/20 glow-edge',
    },
    {
      capacity: '5 KW Solar System',
      badge: 'Ideal for Large Villas & Offices',
      effectivePrice: siteConfig.offers.fiveKw.price,
      originalNote: `After ${siteConfig.offers.fiveKw.subsidy} Govt Subsidy`,
      subsidy: siteConfig.offers.fiveKw.subsidy,
      monthlySavings: '₹5,000',
      yearlySavings: '₹60,000',
      thirtyYearSavings: '₹18,00,000',
      popular: false,
      color: 'border-slate-800',
    },
  ];

  return (
    <section id="offers" className="py-24 bg-[#060913] relative overflow-hidden solar-grid-pattern">
      {/* Sun glow background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Gift className="w-4 h-4 text-amber-400" />
            Official {siteConfig.name} Government Subsidy Packages
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Special Subsidy Offers &</span>{' '}
            <span className="gradient-solar-text">Guaranteed Savings</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            Avail government subsidies up to <strong className="text-amber-400 font-bold">{siteConfig.offers.threeKw.subsidy}</strong> on top-quality solar rooftop installations. Limited period packages!
          </p>
        </div>

        {/* Highlighted Banner: GET 3KW SOLAR FREE */}
        <div className="mb-16 glass-panel-accent rounded-3xl p-6 sm:p-10 pt-10 sm:pt-10 border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-slate-900 to-amber-500/10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 px-4 sm:px-6 py-1 bg-amber-500 text-slate-950 font-black text-[10px] sm:text-xs uppercase tracking-widest rounded-bl-2xl shadow-md">
            Zero Upfront Down Payment Offer
          </div>

          <div className="space-y-3 text-center md:text-left pt-3 sm:pt-0">
            <div className="flex items-center justify-center md:justify-start gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Flame className="w-4 h-4" />
              Limited Period Offer
            </div>

            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              GET 3KW SOLAR <span className="text-amber-400 underline decoration-amber-500">FREE*</span>
            </h3>

            <p className="text-sm sm:text-xl font-bold text-slate-200">
              Just Pay EMI Instead Of Electricity Bill For 2 Years!*
            </p>

            <p className="text-[11px] sm:text-xs text-slate-400">
              *Your monthly electricity bill savings offset the 2-year EMI. Enjoy 28+ years of 100% free green electricity afterward.
            </p>
          </div>

          <button
            onClick={onOpenQuote}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-amber-500/30 hover:scale-[1.03] active:scale-95 transition-all shrink-0 flex items-center justify-center gap-2"
          >
            <span>Claim 3KW EMI Deal</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Main Subsidy Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 bg-slate-900/90 border ${offer.color} flex flex-col justify-between relative transition-all hover:-translate-y-1 shadow-xl`}
            >
              {offer.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md">
                  BEST SELLER
                </div>
              )}

              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest block mb-1">
                    {offer.badge}
                  </span>
                  <h4 className="text-2xl font-black text-white">{offer.capacity}</h4>
                </div>

                {/* Price block */}
                <div className="space-y-1">
                  <div className="text-xs text-slate-400 font-semibold uppercase">Net Effective Price</div>
                  <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                    {offer.effectivePrice}
                  </div>
                  <div className="inline-block text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20 mt-1">
                    ✓ {offer.originalNote}
                  </div>
                </div>

                {/* Savings Matrix */}
                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    अनुमानित बचत (Estimated Savings):
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-white/10">
                      <div className="text-[10px] text-slate-400">प्रति माह (Monthly)</div>
                      <div className="text-sm font-black text-amber-400 font-mono mt-0.5">{offer.monthlySavings}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-white/10">
                      <div className="text-[10px] text-slate-400">प्रति साल (Yearly)</div>
                      <div className="text-sm font-black text-amber-400 font-mono mt-0.5">{offer.yearlySavings}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                      <div className="text-[10px] text-amber-300 font-bold">30 साल (30 Yrs)</div>
                      <div className="text-sm font-black text-amber-400 font-mono mt-0.5">{offer.thirtyYearSavings}</div>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 pt-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>MNRE Approved Solar Panels & Inverter</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Complete DISCOM Net Metering Support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>25-Year Performance Warranty Included</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={onOpenQuote}
                  className={`w-full py-3.5 rounded-xl font-black text-sm transition-all flex items-center justify-center gap-2 ${
                    offer.popular
                      ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-lg shadow-amber-500/25 hover:scale-[1.02]'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-white/15'
                  }`}
                >
                  <span>Book {offer.capacity}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
