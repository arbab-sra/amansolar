'use client';

import React from 'react';
import { Building2, Zap, Leaf, IndianRupee, Award, CheckCircle2 } from 'lucide-react';

export default function LiveStatsTicker() {
  const stats = [
    {
      icon: Building2,
      value: '1,250+',
      label: 'Rooftops Installed',
      subText: 'Residential & Industrial',
    },
    {
      icon: Zap,
      value: '50+ MW',
      label: 'Clean Solar Capacity',
      subText: 'Deployed Across India',
    },
    {
      icon: Leaf,
      value: '85,000 Tons',
      label: 'CO2 Footprint Reduced',
      subText: 'Equivalent to 4M trees',
    },
    {
      icon: IndianRupee,
      value: '₹45+ Crore',
      label: 'Electricity Bill Savings',
      subText: 'Returned to Clients',
    },
  ];

  return (
    <section className="py-10 bg-slate-950/80 border-y border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-3 group-hover:scale-110 group-hover:border-amber-500/50 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  {item.value}
                </div>
                <div className="text-sm font-bold text-amber-300 mt-1">
                  {item.label}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {item.subText}
                </div>
              </div>
            );
          })}
        </div>

        {/* Corporate Trust Badges */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-amber-400" /> MNRE Approved Channel Partner
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-amber-400" /> ISO 9001 & 14001 Certified
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-amber-400" /> Class A Fire Rated & Cyclone Certified
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-4 h-4 text-amber-400" /> BIS Approved Solar Modules
          </span>
        </div>
      </div>
    </section>
  );
}
