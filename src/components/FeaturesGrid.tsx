'use client';

import React from 'react';
import { Wind, Zap, ShieldAlert, Wrench, ShieldCheck, TrendingUp, Sparkles } from 'lucide-react';

export default function FeaturesGrid() {
  const features = [
    {
      icon: Wind,
      title: 'Wind Warrior',
      highlight: '250 km/h',
      subtitle: 'Cyclone Wind Uplift Resistance',
      description:
        'Engineered specifically to withstand severe cyclonic wind speeds that rip off conventional rack-mounted solar panels. Certified for India’s highest coastal wind zones.',
      vsText: 'vs < 100 km/h for standard racked panels',
    },
    {
      icon: Zap,
      title: 'Power Dense Efficiency',
      highlight: '13W / sq.ft',
      subtitle: '30% Higher Power Generation',
      description:
        'Aman Integrated Solar Roof generates 13 watts per square foot — yielding 30% more power in the exact same footprint than standard 10W/sq.ft panels.',
      vsText: '30% more power in same roof area',
    },
    {
      icon: ShieldAlert,
      title: 'Zero Micro-Cracks',
      highlight: 'Monolithic',
      subtitle: 'Structural Toughened Glass',
      description:
        'Eliminates hidden micro-cracks caused by roof vibrations and thermal expansion that degrade conventional solar modules over time.',
      vsText: 'Maintains peak output for 25+ years',
    },
    {
      icon: Wrench,
      title: 'Rapid 1-Step Deploy',
      highlight: '1-Step',
      subtitle: 'Roof + Solar Installed Together',
      description:
        'A single integrated deployment process instead of paying for a metal roof first, then hiring a second contractor to drill solar mounts on top.',
      vsText: 'vs 2-step costly conventional process',
    },
    {
      icon: ShieldCheck,
      title: 'Leak-Proof Seal',
      highlight: '100% Sealed',
      subtitle: 'Zero Roof Punctures',
      description:
        'Flush interlock joints mean zero mounting bolts through the roof membrane. Complete water protection during heavy Indian monsoons.',
      vsText: 'Zero leak points or corrosion risk',
    },
    {
      icon: TrendingUp,
      title: 'Fast Financial Return',
      highlight: '2.5 Years',
      subtitle: 'Accelerated ROI & Payback',
      description:
        'Pays for itself in as little as 2.5 to 3.5 years through electricity bill elimination and accelerated tax depreciation benefits.',
      vsText: 'Turns a roof expense into net profit',
    },
  ];

  return (
    <section id="features" className="py-24 relative bg-[#04060f] solar-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            Engineering Excellence
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Technology That</span>
            <br />
            <span className="gradient-solar-text">Outperforms Conventional Solar</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Engineered for India’s harshest climates. Built to protect your structure while generating continuous clean revenue for decades.
          </p>
        </div>

        {/* Feature Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-panel-accent rounded-3xl p-8 hover:border-amber-500/60 transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1 shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black text-amber-400 tracking-tight">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-amber-400/90 mb-4">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-medium text-amber-300/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
                  <span>{item.vsText}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
