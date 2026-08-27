'use client';

import React, { useState } from 'react';
import { Calculator, IndianRupee, Zap, TrendingUp, Sparkles, CheckCircle2, Leaf, ArrowRight } from 'lucide-react';

interface SolarCalculatorProps {
  onOpenQuote: () => void;
}

export default function SolarCalculator({ onOpenQuote }: SolarCalculatorProps) {
  const [monthlyBill, setMonthlyBill] = useState<number>(15000);
  const [roofArea, setRoofArea] = useState<number>(1500);
  const [sector, setSector] = useState<'residential' | 'commercial' | 'industrial'>('residential');

  // Calculation Math
  const estimatedKw = Math.max(1, Math.round(monthlyBill / 1150));
  const baseCost = estimatedKw * 52000;
  
  // PM Surya Ghar Subsidy calculation for residential
  let subsidy = 0;
  if (sector === 'residential') {
    if (estimatedKw === 1) subsidy = 30000;
    else if (estimatedKw === 2) subsidy = 60000;
    else subsidy = 78000;
  }

  const netCost = Math.max(10000, baseCost - subsidy);
  const monthlySavings = Math.round(monthlyBill * 0.88);
  const annualSavings = monthlySavings * 12;
  const twentyFiveYearSavings = annualSavings * 25;
  const paybackYears = (netCost / annualSavings).toFixed(1);
  const treesPlanted = Math.round(estimatedKw * 42);
  const co2OffsetTons = (estimatedKw * 1.35).toFixed(1);

  return (
    <section id="calculator" className="py-24 bg-[#04060f] relative solar-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            Interactive ROI Calculator
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Calculate Your</span>{' '}
            <span className="gradient-solar-text">Solar Power Returns</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            See how much you can save every month and calculate your government subsidy eligibility.
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Column */}
          <div className="lg:col-span-6 glass-panel-accent rounded-3xl p-6 sm:p-8 space-y-8 flex flex-col justify-between">
            {/* Sector Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                1. Select Sector Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['residential', 'commercial', 'industrial'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSector(type)}
                    className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all border ${
                      sector === type
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                        : 'bg-slate-900/80 text-slate-300 border-white/10 hover:border-amber-500/30'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 1: Monthly Bill */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  2. Average Monthly Electric Bill
                </label>
                <span className="text-lg font-black text-amber-400 font-mono">
                  ₹{monthlyBill.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="2000"
                max="200000"
                step="1000"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>₹2,000</span>
                <span>₹50,000</span>
                <span>₹2,00,000</span>
              </div>
            </div>

            {/* Slider 2: Roof Area */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  3. Available Roof Area
                </label>
                <span className="text-lg font-black text-amber-400 font-mono">
                  {roofArea.toLocaleString('en-IN')} sq.ft
                </span>
              </div>
              <input
                type="range"
                min="300"
                max="20000"
                step="100"
                value={roofArea}
                onChange={(e) => setRoofArea(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>300 sq.ft</span>
                <span>5,000 sq.ft</span>
                <span>20,000 sq.ft</span>
              </div>
            </div>

            {/* Government Subsidy Callout */}
            {sector === 'residential' && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-extrabold text-amber-300 uppercase tracking-wider block">
                    PM Surya Ghar Subsidy Eligible
                  </span>
                  <p className="text-slate-300">
                    Get up to <strong className="text-white">₹78,000 direct bank subsidy</strong> under the Central Government Solar Scheme.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Output Results Column */}
          <div className="lg:col-span-6 rounded-3xl bg-slate-900 border border-amber-500/30 p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-2xl glow-edge">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Recommended System Specs
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-extrabold border border-emerald-500/30">
                  {estimatedKw} kW Plant Size
                </span>
              </div>

              {/* Main Output Numbers Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-slate-950 border border-white/10">
                  <div className="text-xs text-slate-400 font-medium mb-1">Estimated Investment</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-mono">
                    ₹{baseCost.toLocaleString('en-IN')}
                  </div>
                  {subsidy > 0 && (
                    <div className="text-[10px] text-emerald-400 font-semibold mt-1">
                      - ₹{subsidy.toLocaleString('en-IN')} Subsidy
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                  <div className="text-xs text-amber-300 font-bold mb-1">Monthly Savings</div>
                  <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono">
                    ₹{monthlySavings.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">~88% Bill Reduction</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-white/10">
                  <div className="text-xs text-slate-400 font-medium mb-1">Payback Timeline</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-mono">
                    {paybackYears} Years
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Pure Profit Afterward</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-white/10">
                  <div className="text-xs text-slate-400 font-medium mb-1">25-Year Net Returns</div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
                    ₹{twentyFiveYearSavings.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Lifetime Free Electricity</div>
                </div>
              </div>

              {/* Environmental Impact */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-slate-300 gap-2">
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Trees Planted: <strong className="text-white">{treesPlanted}</strong></span>
                </div>
                <div className="text-slate-400">
                  CO2 Offset: <strong className="text-white">{co2OffsetTons} Tons/yr</strong>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={onOpenQuote}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-base shadow-xl shadow-amber-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
            >
              <span>Get Customized Official Estimate</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
