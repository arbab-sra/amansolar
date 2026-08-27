'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Building, MapPin, Zap, ExternalLink, Filter, CheckCircle2 } from 'lucide-react';

export default function PortfolioSection() {
  const [filter, setFilter] = useState<'all' | 'industrial' | 'residential' | 'commercial'>('all');

  const projects = [
    {
      id: 1,
      title: '500 kW Integrated Factory Roof',
      category: 'industrial',
      location: 'Sanand Industrial Estate, Gujarat',
      type: 'Aman Integrated BIPV Roof',
      capacity: '500 kW Peak',
      annualGen: '7,50,000 kWh',
      image: '/images/industrial-shed.jpg',
      highlights: 'Replaced deteriorating asbestos roof sheet completely. Pays back in 2.8 years with 40% tax depreciation benefit.',
    },
    {
      id: 2,
      title: 'Luxury Eco-Villa Rooftop Solar',
      category: 'residential',
      location: 'Jubilee Hills, Hyderabad',
      type: '25 kW Integrated Solar Roof',
      capacity: '25 kW Peak',
      annualGen: '38,000 kWh',
      image: '/images/roof-bipv.jpg',
      highlights: 'Zero visible aluminum frames. Flush glass tiles compliment modern architecture, powering EV charging and AC units.',
    },
    {
      id: 3,
      title: '1.2 MW Commercial Warehouse Complex',
      category: 'commercial',
      location: 'Bhiwandi Logistics Park, Mumbai',
      type: 'Industrial Solar Shed',
      capacity: '1,200 kW Peak',
      annualGen: '18,20,000 kWh',
      image: '/images/industrial.jpg',
      highlights: 'Withstood Severe Cyclone Tauktae with 220 km/h wind gusts with zero structural damage.',
    },
    {
      id: 4,
      title: 'Government Administrative Building',
      category: 'commercial',
      location: 'New Delhi Administrative Hub',
      type: 'BIPV Roofing & Net Metering',
      capacity: '150 kW Peak',
      annualGen: '2,25,000 kWh',
      image: '/images/residential.jpg',
      highlights: 'Reduced monthly government electricity bill from ₹4.5 Lakhs down to net zero grid exports.',
    },
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-[#04060f] relative solar-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            Deployments Across India
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Featured Solar</span>{' '}
            <span className="gradient-solar-text">Installations</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Explore how Indian factories, luxury residences, and commercial hubs power their operations with Aman Solar Energy.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 border-white/10 hover:border-amber-500/30'
            }`}
          >
            All Projects ({projects.length})
          </button>
          <button
            onClick={() => setFilter('industrial')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'industrial'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 border-white/10 hover:border-amber-500/30'
            }`}
          >
            Industrial Factories
          </button>
          <button
            onClick={() => setFilter('residential')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'residential'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 border-white/10 hover:border-amber-500/30'
            }`}
          >
            Residential Villas
          </button>
          <button
            onClick={() => setFilter('commercial')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
              filter === 'commercial'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 border-white/10 hover:border-amber-500/30'
            }`}
          >
            Commercial Hubs
          </button>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="glass-panel-accent rounded-3xl overflow-hidden border border-white/10 group hover:border-amber-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-75" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{proj.capacity}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{proj.location}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {proj.highlights}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">System Type</div>
                      <div className="text-xs font-bold text-slate-200 mt-0.5">{proj.type}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-white/5">
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Est. Annual Gen</div>
                      <div className="text-xs font-bold text-amber-400 font-mono mt-0.5">{proj.annualGen}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-950/80 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Commissioned & Grid Connected
                </span>
                <span className="text-amber-400 font-bold hover:underline cursor-pointer flex items-center gap-1">
                  View Case Study <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
