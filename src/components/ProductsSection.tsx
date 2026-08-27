'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sun, Building, Home, BatteryCharging, CheckCircle, ArrowRight, Download, Sparkles } from 'lucide-react';

interface ProductsSectionProps {
  onOpenQuote: () => void;
}

export default function ProductsSection({ onOpenQuote }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const products = [
    {
      id: 'bipv',
      category: 'BIPV Roofing Technology',
      title: 'Aman Integrated Solar Roof System',
      subtitle: 'Replaces conventional roofs completely while generating revenue',
      description:
        'India’s premium integrated solar roofing tile system designed to replace metal, asbestos, or RCC roof sheets. Engineered for high wind resistance, zero water leakage, and maximum solar energy yield.',
      image: '/images/hero-roof.jpg',
      specs: [
        { label: 'Wind Resistance', value: '250 km/h' },
        { label: 'Power Output', value: '13 Watts / sq.ft' },
        { label: 'Fire Rating', value: 'Class A Fire Rated' },
        { label: 'Product Warranty', value: '25-Year Performance Guarantee' },
      ],
      features: [
        'Integrated solar cells inside toughened glass roof sheets',
        'Zero mounting holes — 100% monsoon leak-proof interlocks',
        '30% higher electricity output per sq.ft vs standard panels',
        'Accelerated tax depreciation benefit of 40% for businesses',
      ],
    },
    {
      id: 'industrial',
      category: 'Industrial Clean Power',
      title: 'Commercial & Factory Rooftop Solar Plants',
      subtitle: 'Turn unused industrial roof space into captive clean power plants',
      description:
        'Turn your factory roof or warehouse shed into a high-yield power station. Custom engineered for high-capacity industrial power loads with seamless net metering integration.',
      image: '/images/industrial.jpg',
      specs: [
        { label: 'Target Load', value: '50 kW to 5 MW+' },
        { label: 'Bill Reduction', value: 'Up to 90% Savings' },
        { label: 'Tax Depreciation', value: '40% Year 1 Benefit' },
        { label: 'Maintenance', value: 'Automated Cleaning Systems' },
      ],
      features: [
        'Robust zero-penetration mounting structure for metal sheds',
        'Real-time IoT cloud monitoring & string inverter diagnostics',
        'Turnkey EPC execution from DISCOM approval to commissioning',
        'Guaranteed annual solar energy generation SLAs',
      ],
    },
    {
      id: 'residential',
      category: 'Home Clean Energy',
      title: 'PM Surya Ghar Residential Rooftop Systems',
      subtitle: 'Slash home electricity bills to zero with government subsidies',
      description:
        'Customized solar rooftop installations for homes, duplexes, and luxury villas. Certified under the PM Surya Ghar Muft Bijli Yojana scheme with instant government subsidy processing.',
      image: '/images/residential.jpg',
      specs: [
        { label: 'Capacity Range', value: '3 kW to 15 kW' },
        { label: 'Govt Subsidy', value: 'Up to ₹78,000 Direct Credit' },
        { label: 'Net Metering', value: 'Bi-directional DISCOM Sync' },
        { label: 'App Monitoring', value: 'Live Smartphone Energy Dashboard' },
      ],
      features: [
        'High-efficiency Mono PERC / N-Type TOPCon solar panels',
        'Lightning protection arrester & dedicated copper grounding',
        'Free 5-year comprehensive annual maintenance contract (AMC)',
        'Zero-upfront-cost EMI financing options available',
      ],
    },
    {
      id: 'hybrid',
      category: 'Storage & Independence',
      title: 'Aman Hybrid Solar & Lithium Storage Systems',
      subtitle: 'Continuous 24/7 power backup with smart battery storage',
      description:
        'Combine high-efficiency solar generation with next-generation LiFePO4 (Lithium Iron Phosphate) battery storage for 100% power independence during grid power outages.',
      image: '/images/hero-roof.jpg',
      specs: [
        { label: 'Battery Tech', value: 'LiFePO4 Long Life' },
        { label: 'Battery Lifespan', value: '6,000+ Cycles (15+ Years)' },
        { label: 'Switchover Time', value: '< 10 ms (Zero Interruption)' },
        { label: 'Grid Feed', value: 'Smart Solar-First Priority' },
      ],
      features: [
        'Zero sound & zero pollution alternative to diesel generators',
        'Modular expandable battery racks from 5 kWh to 100 kWh+',
        'Automated peak-shaving to minimize high tariff peak hour charges',
        'Remote wireless cloud diagnostics & battery health telemetry',
      ],
    },
  ];

  const currentProduct = products[activeTab];

  return (
    <section id="products" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            Product Portfolio
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Solar Solutions Built for</span>
            <br />
            <span className="gradient-solar-text">Every Building Type</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            From integrated solar roofs for modern factories to subsidized home systems and battery microgrids.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {products.map((prod, idx) => (
            <button
              key={prod.id}
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all border ${
                activeTab === idx
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 border-white/10 hover:border-amber-500/30'
              }`}
            >
              {prod.category}
            </button>
          ))}
        </div>

        {/* Active Product Content Card */}
        <div className="glass-panel-accent rounded-3xl p-6 sm:p-10 border border-amber-500/30 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl">
          {/* Image Side */}
          <div className="lg:col-span-6 relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl group">
            <Image
              src={currentProduct.image}
              alt={currentProduct.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
            <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-black uppercase">
              {currentProduct.category}
            </div>
          </div>

          {/* Details Side */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest block mb-1">
                {currentProduct.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                {currentProduct.title}
              </h3>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {currentProduct.description}
            </p>

            {/* Specifications Matrix */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {currentProduct.specs.map((spec, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">{spec.label}</div>
                  <div className="text-sm font-bold text-amber-300 mt-0.5">{spec.value}</div>
                </div>
              ))}
            </div>

            {/* Key Features Bullet List */}
            <div className="space-y-2 pt-2">
              {currentProduct.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
              <button
                onClick={onOpenQuote}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <span>Request Custom Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
