'use client';

import React, { useState, useEffect } from 'react';
import { Sun, Calculator, Menu, X, Moon, Sparkles, PhoneCall, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface NavbarProps {
  onOpenQuote: () => void;
}

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/95 dark:bg-[#04060f]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-2.5'
          : 'bg-transparent py-3 sm:py-4'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Brand Name */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-slate-950" />
              <div className="absolute inset-0 rounded-xl bg-amber-400/30 blur-md -z-10 group-hover:blur-lg transition-all" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-xl font-black tracking-tight text-white whitespace-nowrap">
                  AMAN<span className="text-amber-400">SOLAR</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-md whitespace-nowrap">
                  ENERGY
                </span>
              </div>
              <p className="text-[9px] text-slate-400 tracking-wider uppercase font-medium whitespace-nowrap">
                Integrated Solar Roofing
              </p>
            </div>
          </a>

          {/* Desktop Nav Links (Visible on XL screens and above: >= 1280px) */}
          <div className="hidden xl:flex items-center gap-3 2xl:gap-5 shrink-0">
            <a
              href="#offers"
              className="text-xs 2xl:text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/30 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Special Offers
            </a>
            <a
              href="#features"
              className="text-xs 2xl:text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap"
            >
              Why Aman Solar
            </a>
            <a
              href="#comparison"
              className="text-xs 2xl:text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap"
            >
              Roof Comparison
            </a>
            <a
              href="#calculator"
              className="text-xs 2xl:text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1 whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              ROI Calculator
            </a>
            <a
              href="#products"
              className="text-xs 2xl:text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap"
            >
              Products
            </a>
            <a
              href="#portfolio"
              className="text-xs 2xl:text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap"
            >
              Projects
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-xl bg-slate-900/80 border border-white/10 text-amber-400 hover:text-amber-300 hover:border-amber-500/40 transition-all shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Call Action & Get Quote Button */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`tel:+91${siteConfig.phone}`}
                className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 bg-slate-900/90 border border-amber-500/30 px-3 py-2 rounded-xl transition-all whitespace-nowrap"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>

              <button
                onClick={onOpenQuote}
                className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 p-[1px] font-semibold transition-all hover:scale-[1.02] shadow-lg shadow-amber-500/20 active:scale-95 shrink-0"
              >
                <div className="flex items-center gap-1.5 rounded-[11px] bg-slate-950 px-3.5 py-2 text-xs 2xl:text-sm text-amber-400 group-hover:bg-transparent group-hover:text-slate-950 font-bold transition-all whitespace-nowrap">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Get Instant Quote</span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Control Buttons (Visible on screens < 1280px) */}
          <div className="flex items-center gap-2 xl:hidden shrink-0">
            <a
              href={`tel:+91${siteConfig.phone}`}
              className="p-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-400 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{siteConfig.phone}</span>
            </a>

            <button
              onClick={onOpenQuote}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-xs whitespace-nowrap shadow-md"
            >
              Get Quote
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-amber-400 shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-200 hover:text-amber-400 shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-950/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-4 pb-6 space-y-4 animate-in slide-in-from-top duration-300 shadow-2xl">
          <div className="flex flex-col space-y-2">
            <a
              href="#offers"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-amber-400 bg-amber-500/10 px-3 py-2 rounded-xl border border-amber-500/30 flex items-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              Special Subsidy Offers
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-amber-400 py-1.5 px-2 whitespace-nowrap"
            >
              Why Aman Solar
            </a>
            <a
              href="#comparison"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-amber-400 py-1.5 px-2 whitespace-nowrap"
            >
              Roof Comparison
            </a>
            <a
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-amber-400 py-1.5 px-2 flex items-center gap-2 whitespace-nowrap"
            >
              <Calculator className="w-4 h-4 text-amber-400 shrink-0" />
              ROI Savings Calculator
            </a>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-amber-400 py-1.5 px-2 whitespace-nowrap"
            >
              Product Range
            </a>
            <a
              href="#portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-amber-400 py-1.5 px-2 whitespace-nowrap"
            >
              Recent Installations
            </a>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:+917011709118"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 text-amber-400 text-xs font-bold border border-amber-500/30 whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Call: 7011709118</span>
              </a>

              <a
                href="https://wa.me/917011709118?text=Hi%20Aman%20Solar,%20I%20want%20to%20know%20more%20about%20your%20solar%20subsidy%20offers."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600/90 text-white text-xs font-bold whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 whitespace-nowrap"
            >
              Get Instant Solar Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
