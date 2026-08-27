'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Rajesh Agarwal',
      role: 'Managing Director, Shree Steel Works',
      location: 'Sanand Industrial Park, Gujarat',
      system: '450 kW Integrated Factory Roof',
      savings: '₹5.2 Lakhs / month saved',
      image: '/images/client-rajesh.jpg',
      comment:
        'We replaced our old leaky asbestos factory roof with Aman Integrated Solar Roof. Not only is the factory completely leak-free and cooler inside, but our monthly power bills dropped by 85%. Payback achieved in under 3 years!',
      rating: 5,
    },
    {
      name: 'Dr. Sunita & Vikram Reddy',
      role: 'Homeowners',
      location: 'Jubilee Hills, Hyderabad',
      system: '20 kW BIPV Solar Villa Roof',
      savings: '₹28,000 / month saved',
      image: '/images/client-sunita.jpg',
      comment:
        'We didn’t want ugly elevated solar panel frames ruining the sleek modern look of our new villa. Aman Solar’s flush glass roof tiles look stunning, withstand heavy rains, and fully run our central ACs and EV charger for free.',
      rating: 5,
    },
    {
      name: 'Amitabh Sen',
      role: 'Director of Infrastructure, Apex Logistics',
      location: 'Bhiwandi, Maharashtra',
      system: '1.2 MW Rooftop Microgrid',
      savings: '₹14.5 Lakhs / month saved',
      image: '/images/client-amitabh.jpg',
      comment:
        'During the last severe cyclone in Maharashtra, nearby metal roofs suffered panel tear-offs. Aman Solar Roof stayed 100% intact due to its 250 km/h wind rating. Superb engineering and flawless execution.',
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            Client Success Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Trusted by India&apos;s</span>{' '}
            <span className="gradient-solar-text">Leading Business Leaders</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Hear how Aman Solar Energy transformed roofs into revenue-generating assets for factories and homes.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel-accent rounded-3xl p-8 border border-white/10 flex flex-col justify-between hover:border-amber-500/50 transition-all duration-300 shadow-xl relative group"
            >
              <Quote className="w-10 h-10 text-amber-500/20 absolute top-6 right-6 pointer-events-none" />

              <div className="space-y-4">
                {/* Client Avatar & Rating */}
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-md shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white leading-tight">{item.name}</h4>
                    <div className="flex items-center gap-1 text-amber-400 mt-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed italic">
                  &ldquo;{item.comment}&rdquo;
                </p>

                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-300 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Verified Savings
                  </span>
                  <span className="font-mono text-amber-400">{item.savings}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 space-y-1">
                <p className="text-xs font-bold text-amber-400">{item.role}</p>
                <p className="text-[11px] text-slate-400">{item.location} • {item.system}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
