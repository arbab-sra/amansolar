'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SpecialOffers from '@/components/SpecialOffers';
import LiveStatsTicker from '@/components/LiveStatsTicker';
import FeaturesGrid from '@/components/FeaturesGrid';
import ComparisonSection from '@/components/ComparisonSection';
import SolarCalculator from '@/components/SolarCalculator';
import ProductsSection from '@/components/ProductsSection';
import PortfolioSection from '@/components/PortfolioSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqSection from '@/components/FaqSection';
import LeadQuoteModal from '@/components/LeadQuoteModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const handleOpenQuoteModal = () => setIsQuoteModalOpen(true);
  const handleCloseQuoteModal = () => setIsQuoteModalOpen(false);

  return (
    <main className="min-h-screen bg-[#04060f] text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar onOpenQuote={handleOpenQuoteModal} />

      {/* Hero Section */}
      <Hero onOpenQuote={handleOpenQuoteModal} />

      {/* Special Government Subsidy Offers Section */}
      <SpecialOffers onOpenQuote={handleOpenQuoteModal} />

      {/* Live Key Metrics Ticker */}
      <LiveStatsTicker />

      {/* Engineering Innovations Features Bento Grid */}
      <FeaturesGrid />

      {/* Conventional Roof vs Aman Solar Roof Comparison */}
      <ComparisonSection />

      {/* Interactive ROI Savings Calculator */}
      <SolarCalculator onOpenQuote={handleOpenQuoteModal} />

      {/* Solutions & Product Range */}
      <ProductsSection onOpenQuote={handleOpenQuoteModal} />

      {/* Portfolio Showcase Gallery */}
      <PortfolioSection />

      {/* Client Testimonials */}
      <TestimonialsSection />

      {/* FAQ Accordion Section */}
      <FaqSection />

      {/* Footer */}
      <Footer onOpenQuote={handleOpenQuoteModal} />

      {/* Interactive Lead Quote Modal */}
      <LeadQuoteModal isOpen={isQuoteModalOpen} onClose={handleCloseQuoteModal} />
    </main>
  );
}
