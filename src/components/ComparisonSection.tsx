'use client';

import React from 'react';
import Image from 'next/image';
import { XCircle, CheckCircle, Flame, ShieldAlert, Zap, Wind, DollarSign, Clock, ShieldCheck } from 'lucide-react';

export default function ComparisonSection() {
  const tableRows = [
    {
      criterion: 'Wind Resistance Rating',
      icon: Wind,
      conventional: '< 100 km/h (High cyclone failure risk)',
      conventionalOk: false,
      aman: '250 km/h (Cyclone-grade certified)',
      amanOk: true,
    },
    {
      criterion: 'Energy Output Efficiency',
      icon: Zap,
      conventional: '10W / sq.ft (Standard module output)',
      conventionalOk: false,
      aman: '13W / sq.ft (30% more power output)',
      amanOk: true,
    },
    {
      criterion: 'Roof Membrane Integrity',
      icon: ShieldAlert,
      conventional: 'Multiple drill holes (Leakage & rust risks)',
      conventionalOk: false,
      aman: 'Flush interlock (Zero roof punctures)',
      amanOk: true,
    },
    {
      criterion: 'Installation Complexity',
      icon: Clock,
      conventional: '2 Steps (Pay roof contractor + solar team)',
      conventionalOk: false,
      aman: '1 Step (Single integrated deployment)',
      amanOk: true,
    },
    {
      criterion: 'Thermal Performance',
      icon: Flame,
      conventional: 'Heat-trap air gap reduces output by 15%',
      conventionalOk: false,
      aman: 'Ventilated flush cooling maintains peak output',
      amanOk: true,
    },
    {
      criterion: 'Financial Classification',
      icon: DollarSign,
      conventional: 'Sunk Cost (Roof sheet expense + solar cost)',
      conventionalOk: false,
      aman: 'Revenue Generating (Pays back in ~2.5 yrs)',
      amanOk: true,
    },
    {
      criterion: 'Warranty Coverage',
      icon: ShieldCheck,
      conventional: 'Split warranties (Roof vs Panel disputes)',
      conventionalOk: false,
      aman: 'Single 25-Year Unified Performance Warranty',
      amanOk: true,
    },
  ];

  return (
    <section id="comparison" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            Head To Head Comparison
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Conventional Metal Roof</span>
            <br />
            <span className="text-slate-400 font-light text-2xl sm:text-4xl">vs </span>
            <span className="gradient-solar-text">Aman Integrated Solar Roof</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Two separate systems bolted together vs one purpose-built roof that generates electricity from day one.
          </p>
        </div>

        {/* Visual Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Card 1: Conventional Roof */}
          <div className="rounded-3xl border border-red-500/30 bg-slate-900/50 p-6 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-400">
                  Metal Roof + Bolted Solar Panels
                </h3>
                <p className="text-xs text-slate-400">The old way — two separate contractors, high risk</p>
              </div>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden border border-red-500/20">
              <Image
                src="/images/conventional.jpg"
                alt="Conventional Solar Panels Mounted On Metal Roof"
                fill
                className="object-cover"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-red-600/90 text-white text-xs font-extrabold uppercase">
                2 SEPARATE SYSTEMS
              </div>
            </div>

            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>Mounting brackets puncture roof, causing water leaks over time.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>Raised panels act like wind sails — high risk in &gt; 90 km/h cyclones.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>Air gap heat trap degrades solar power output by 10–20%.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>Double expense: Pay for metal shed roof + pay again for solar install.</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Aman Solar Roof */}
          <div className="rounded-3xl border border-amber-500/40 bg-slate-900/80 p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl shadow-amber-500/10 glow-edge">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-400">
                  Aman Integrated Solar Roof System
                </h3>
                <p className="text-xs text-slate-300">The modern way — one roof, dual purpose, revenue generating</p>
              </div>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden border border-amber-500/30">
              <Image
                src="/images/hero-roof.jpg"
                alt="Aman Integrated Solar Roof"
                fill
                className="object-cover"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-amber-500 text-slate-950 text-xs font-black uppercase">
                ONE INTEGRATED SYSTEM
              </div>
            </div>

            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="font-medium">Flush solar tile interlocks ensure 100% leak-proof waterproofing.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="font-medium">Withstands 250 km/h wind uplift speeds — cyclone certified.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="font-medium">Generates 13W/sq.ft — 30% more power than conventional systems.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="font-medium">Single 1-step installation with 25-Year Unified Warranty.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Detailed Comparison Table */}
        <div className="glass-panel-accent rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="px-6 py-5 bg-slate-900 border-b border-white/10">
            <h4 className="text-lg font-bold text-white">
              Feature-by-Feature Specification Comparison
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-sm text-left">
              <thead className="bg-slate-950/60 text-slate-400 uppercase text-[11px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="px-6 py-4">Specification</th>
                  <th className="px-6 py-4 text-red-400 font-bold">Conventional Roof + Solar</th>
                  <th className="px-6 py-4 text-amber-400 font-bold">Aman Solar Roof</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {tableRows.map((row, idx) => {
                  const Icon = row.icon;
                  return (
                    <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-200 flex items-center gap-2">
                        <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                        {row.criterion}
                      </td>
                      <td className="px-6 py-4 text-slate-400">
                        <div className="flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                          <span>{row.conventional}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-white font-medium">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                          <span className="text-amber-300">{row.aman}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
