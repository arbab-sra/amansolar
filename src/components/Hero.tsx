'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Sun, Wind, Zap, ShieldCheck, ArrowRight, Calculator, Play, Activity } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const [livePower, setLivePower] = useState(14850.5);

  // Real-time counter simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLivePower((prev) => +(prev + Math.random() * 0.4).toFixed(1));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden solar-grid-pattern">
      {/* Background Solar Sun Glow */}
      <div className="solar-sun-glow -top-20 -right-20 sm:top-10 sm:right-10 opacity-70" />

      {/* Floating Animated Photons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="photon-particle left-[10%]" style={{ animationDelay: '0s' }} />
        <div className="photon-particle left-[25%]" style={{ animationDelay: '1.5s' }} />
        <div className="photon-particle left-[45%]" style={{ animationDelay: '3s' }} />
        <div className="photon-particle left-[70%]" style={{ animationDelay: '0.8s' }} />
        <div className="photon-particle left-[88%]" style={{ animationDelay: '2.2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-amber-300">
                India&apos;s #1 Integrated Solar Roofing System
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] tracking-tight">
              <span className="gradient-white-text">Stop Paying for</span>
              <br />
              <span className="gradient-solar-text">Your Roof.</span>
              <br />
              <span className="gradient-white-text">Start Earning From It.</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              Aman Solar Roof is India&apos;s smartest integrated roofing solution — replacing conventional roofs while generating <strong className="text-amber-400 font-semibold">30–40% more electricity</strong> per sq. ft. One roof. Dual purpose. Lifetime returns.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#calculator"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group"
              >
                <Calculator className="w-5 h-5" />
                <span>Calculate Your Savings</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenQuote}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-bold text-base border border-white/15 hover:border-amber-500/40 backdrop-blur-md transition-all flex items-center justify-center gap-2 group"
              >
                <Zap className="w-5 h-5 text-amber-400" />
                <span>Get Free Solar Quote</span>
              </button>
            </div>

            {/* Real-time Generation Ticker Badge */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-slate-950/80 border border-amber-500/30 shadow-inner">
                <Activity className="w-5 h-5 text-amber-400 animate-pulse" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">
                  Live Power Output:
                </span>
                <span className="text-sm sm:text-base font-black text-amber-400 font-mono tracking-wider">
                  {livePower.toLocaleString()} kWh
                </span>
                <span className="text-[10px] text-slate-400 hidden sm:inline border-l border-white/10 pl-2">
                  across 50+ MW deployed
                </span>
              </div>
            </div>

            {/* Quick Stat Badges */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 max-w-xl mx-auto lg:mx-0">
              <div className="glass-panel-accent rounded-2xl p-3.5 text-center animate-float" style={{ animationDelay: '0s' }}>
                <div className="flex justify-center mb-1 text-amber-400">
                  <Wind className="w-5 h-5" />
                </div>
                <div className="text-lg sm:text-2xl font-black text-white">250 km/h</div>
                <div className="text-[10px] sm:text-xs text-slate-400 font-medium">Wind Resistance</div>
              </div>

              <div className="glass-panel-accent rounded-2xl p-3.5 text-center animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="flex justify-center mb-1 text-amber-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-lg sm:text-2xl font-black text-amber-400">30% More</div>
                <div className="text-[10px] sm:text-xs text-slate-400 font-medium">Power Per Sq.Ft</div>
              </div>

              <div className="glass-panel-accent rounded-2xl p-3.5 text-center animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex justify-center mb-1 text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-lg sm:text-2xl font-black text-white">25 Years</div>
                <div className="text-[10px] sm:text-xs text-slate-400 font-medium">Product Warranty</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl shadow-amber-500/10 group">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/hero-roof.jpg"
                  alt="Aman Solar Energy Integrated Solar Roof System"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              </div>

              {/* Overlay Spec Card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-500/30">
                    BIPV Solar Roof Technology
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Active Generation
                  </span>
                </div>
                <p className="text-xs text-slate-200 font-medium leading-snug">
                  Integrated solar tiles replace traditional asbestos, metal, or concrete roof sheets completely.
                </p>
              </div>
            </div>

            {/* Glowing Backdrop Blob */}
            <div className="absolute -bottom-10 -right-10 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl -z-10 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
