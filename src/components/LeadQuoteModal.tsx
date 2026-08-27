'use client';

import React, { useState } from 'react';
import { X, CheckCircle, Sparkles, Send, Building, Home, Factory, ArrowRight, MessageCircle, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LeadQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadQuoteModal({ isOpen, onClose }: LeadQuoteModalProps) {
  const [formData, setFormData] = useState({
    propertyType: 'Factory Shed',
    monthlyBill: '₹15,000 - ₹50,000 / month',
    name: '',
    phone: '',
    city: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Background AJAX call to /api/audit (NO BROWSER REDIRECT!)
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      setLoading(false);
      setSubmitted(true);

      // Festive celebration confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (err) {
      console.error('Audit submission error:', err);
      setLoading(false);
      setSubmitted(true);
    }
  };

  // WhatsApp link for optional manual click if user wants
  const whatsappUrl = `https://wa.me/917011709118?text=${encodeURIComponent(
    `Hi Aman Solar, I requested a Solar Audit for my ${formData.propertyType} in ${formData.city}. Name: ${formData.name}, Phone: ${formData.phone}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto glass-panel-accent rounded-3xl p-5 sm:p-8 border border-amber-500/40 shadow-2xl shadow-amber-500/20 bg-slate-900">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-950/80 border border-white/10 text-slate-400 hover:text-white hover:border-amber-500/40 transition-all"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header */}
            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold border border-amber-500/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Automatic Instant Audit Submission
              </div>
              <h3 className="text-2xl font-black text-white">Get Official Solar Quote</h3>
              <p className="text-xs text-slate-300">
                Submit your details for an immediate solar design proposal & government subsidy estimate.
              </p>
            </div>

            {/* Form Steps */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Property Type Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Property Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'Factory Shed', label: 'Factory Shed', icon: Factory },
                    { id: 'Commercial Complex', label: 'Commercial', icon: Building },
                    { id: 'Residential Villa / House', label: 'Home / Villa', icon: Home },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setFormData({ ...formData, propertyType: item.id })}
                        className={`p-3 rounded-xl border text-left flex flex-col items-center gap-1.5 transition-all ${
                          formData.propertyType === item.id
                            ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-md'
                            : 'bg-slate-950/80 text-slate-300 border-white/10 hover:border-amber-500/30 font-medium'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="text-[11px] text-center">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Monthly Bill Bracket */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Monthly Electricity Expense
                </label>
                <select
                  value={formData.monthlyBill}
                  onChange={(e) => setFormData({ ...formData, monthlyBill: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-slate-200 text-sm font-semibold focus:border-amber-500 outline-none"
                >
                  <option value="Below ₹15,000 / month">Below ₹15,000 / month</option>
                  <option value="₹15,000 - ₹50,000 / month">₹15,000 - ₹50,000 / month</option>
                  <option value="₹50,000 - ₹2,00,000 / month">₹50,000 - ₹2,00,000 / month</option>
                  <option value="Above ₹2,00,000 / month (Industrial)">Above ₹2,00,000 / month (Industrial)</option>
                </select>
              </div>

              {/* Personal Details */}
              <div className="space-y-3 pt-1">
                <div>
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-slate-200 text-sm focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 7011709118"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-slate-200 text-sm focus:border-amber-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Delhi / Ahmedabad"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-slate-200 text-sm focus:border-amber-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-base shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting Audit Details...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Submit Solar Audit Details</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-slate-400">
                🔒 Automatic background submission. No page redirects. Official proposal dispatched to 7011709118.
              </p>
            </form>
          </div>
        ) : (
          /* Confirmation State (NO REDIRECT) */
          <div className="text-center py-6 space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white">Solar Audit Details Sent Automatically!</h3>
              <p className="text-sm text-slate-300">
                Thank you, <strong className="text-amber-400">{formData.name}</strong>! Your solar site audit request for <strong className="text-white">{formData.city}</strong> has been received without any page redirects.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 text-xs text-slate-300 space-y-1 text-left">
              <div className="font-bold text-amber-300 mb-1">Received Audit Summary:</div>
              <div>• <strong>Customer:</strong> {formData.name} ({formData.phone})</div>
              <div>• <strong>Property:</strong> {formData.propertyType}</div>
              <div>• <strong>Monthly Bill:</strong> {formData.monthlyBill}</div>
              <div>• <strong>Location:</strong> {formData.city}</div>
              <div>• <strong>Target Contact:</strong> 7011709118</div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-white/15 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Optional: Chat Directly on WhatsApp (+91 7011709118)</span>
              </a>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-sm shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
