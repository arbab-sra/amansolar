'use client';

import React from 'react';
import { Sun, Mail, PhoneCall, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenQuote: () => void;
}

export default function Footer({ onOpenQuote }: FooterProps) {
  return (
    <footer className="bg-[#020308] border-t border-white/10 text-slate-400 relative overflow-hidden">
      {/* Top Banner CTA */}
      <div className="border-b border-white/10 bg-slate-950/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Ready to Turn Your Roof into a <span className="text-amber-400">Power Plant?</span>
            </h3>
            <p className="text-sm text-slate-300">
              Get a free 3D solar design audit & official government subsidy evaluation today.
            </p>
          </div>

          <button
            onClick={onOpenQuote}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-base shadow-xl shadow-amber-500/20 hover:scale-[1.02] transition-all flex items-center gap-2 shrink-0"
          >
            <span>Get Free Site Inspection</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Col 1: Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <a href="#" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500 shadow-md">
              <Sun className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-2xl font-black text-white tracking-tight">
                AMAN<span className="text-amber-400">SOLAR</span>
              </span>
              <span className="ml-2 px-2 py-0.5 text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 rounded border border-amber-500/30">
                ENERGY
              </span>
            </div>
          </a>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Aman Solar Energy is India’s premier manufacturer and installer of integrated solar roofs (BIPV), commercial industrial rooftop solar power plants, and residential PM Surya Ghar solar solutions.
          </p>

          <div className="pt-2 text-xs space-y-2">
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Corporate HQ: Visaka Solar Tower, SP Road, Secunderabad, TS 500003</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Helpline: +91 7011709118 / 1800-425-AMAN</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Email: info@amansolar.in / sales@amansolar.in</span>
            </div>
          </div>
        </div>

        {/* Col 2: Products */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Solutions</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#products" className="hover:text-amber-400 transition-colors">Aman Solar Roof (BIPV)</a></li>
            <li><a href="#products" className="hover:text-amber-400 transition-colors">Factory Roof Replacement</a></li>
            <li><a href="#products" className="hover:text-amber-400 transition-colors">Industrial Power Plants</a></li>
            <li><a href="#products" className="hover:text-amber-400 transition-colors">PM Surya Ghar Home Solar</a></li>
            <li><a href="#products" className="hover:text-amber-400 transition-colors">Hybrid Battery Storage</a></li>
          </ul>
        </div>

        {/* Col 3: Quick Links */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#features" className="hover:text-amber-400 transition-colors">Why Aman Solar</a></li>
            <li><a href="#comparison" className="hover:text-amber-400 transition-colors">Conventional vs Integrated</a></li>
            <li><a href="#calculator" className="hover:text-amber-400 transition-colors">Solar ROI Calculator</a></li>
            <li><a href="#portfolio" className="hover:text-amber-400 transition-colors">Project Portfolio</a></li>
            <li><a href="#press" className="hover:text-amber-400 transition-colors">Press & Media</a></li>
          </ul>
        </div>

        {/* Col 4: Regional Hubs */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Regional Offices</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><strong className="text-slate-200">Delhi NCR:</strong> Connaught Place</li>
            <li><strong className="text-slate-200">Mumbai:</strong> BKC Complex</li>
            <li><strong className="text-slate-200">Bengaluru:</strong> Indiranagar Tech Hub</li>
            <li><strong className="text-slate-200">Ahmedabad:</strong> SG Highway</li>
            <li><strong className="text-slate-200">Hyderabad:</strong> HITEC City</li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Compliance */}
      <div className="border-t border-white/5 py-6 bg-slate-950 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Aman Solar Energy Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <a href="#" className="hover:text-amber-400">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400">Terms of Service</a>
            <a href="#" className="hover:text-amber-400">MNRE Policy Guidelines</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
