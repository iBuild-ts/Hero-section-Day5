/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Sparkles, 
  Map, 
  Check, 
  ShieldCheck, 
  Sliders, 
  CalendarDays, 
  Download,
  Gem
} from "lucide-react";
import { ConsultationRequest } from "../types";

interface ConsultationFormProps {
  isOpen: boolean;
  onClose: () => void;
  propertyName?: string;
}

export default function ConsultationForm({ isOpen, onClose, propertyName }: ConsultationFormProps) {
  const [formData, setFormData] = useState<ConsultationRequest>({
    fullName: "",
    email: "",
    phone: "",
    preferredProperty: propertyName || "Aethera Sky-Villa",
    investmentTier: "$30,000,000 - $50,000,000",
    specialRequests: "",
    newsletterOptIn: true
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const investmentTiers = [
    "$15,000,000 - $30,000,000",
    "$30,000,000 - $50,000,000",
    "$50,000,000 - $90,000,000",
    "$90,000,000+"
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    setIsSubmitting(true);
    // Simulate luxury processing lag
    setTimeout(() => {
      setTicketId(`ATH-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-4)}`);
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      preferredProperty: propertyName || "Aethera Sky-Villa",
      investmentTier: "$30,000,000 - $50,000,000",
      specialRequests: "",
      newsletterOptIn: true
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
          />

          {/* Core Content Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden relative shadow-2xl z-10 max-h-[90vh] flex flex-col no-scrollbar"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-slate-950/40">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-amber-400/10 text-amber-300 rounded">
                  <Gem className="w-4 h-4 animate-pulse" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-display text-xs tracking-[0.2em] font-bold uppercase">ARCHITECTURAL ALLOCATION</span>
                  <span className="text-[10px] font-mono text-slate-400">PRIVATE SECURE PLACEMENT</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrolling Body */}
            <div className="p-6 sm:p-8 overflow-y-auto no-scrollbar flex-1">
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  
                  <div className="text-center text-slate-300 text-xs font-light leading-relaxed pb-4 border-b border-white/5">
                    Our partner program reserves a finite cohort of raw topography per year. Enter your registration variables below to coordinate active site scouting.
                  </div>

                  {/* Input 1: Full name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-white/55 tracking-wider uppercase">PATRON FULL NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Octavia Thorne-Pemberton"
                      className="bg-black/30 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  {/* Dual Grid Input (Email & Phone) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-mono text-white/55 tracking-wider uppercase">COMMUNICATION ENVELOPE (EMAIL)</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="octavia@thorne.com"
                        className="bg-black/30 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-mono text-white/55 tracking-wider uppercase">TELEMETRY MOBILE (PHONE)</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (415) 880-4411"
                        className="bg-black/30 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Selector: Active Selection */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-white/55 tracking-wider uppercase">TARGET SIGNATURE SPECIFICATION</label>
                    <select
                      value={formData.preferredProperty}
                      onChange={(e) => setFormData({ ...formData, preferredProperty: e.target.value })}
                      className="bg-black/30 border border-white/15 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors appearance-none cursor-pointer"
                    >
                      <option className="bg-slate-900" value="Aethera Sky-Villa">Aethera Sky-Villa — Vancouver Coast ($48.5M)</option>
                      <option className="bg-slate-900" value="The Obsidian Monolith">The Obsidian Monolith — Iceland Tectonics ($34.2M)</option>
                      <option className="bg-slate-900" value="Zenith Sky-Pavilion">Zenith Sky-Pavilion — Malibu ($62.0M)</option>
                    </select>
                  </div>

                  {/* Slider Matrix: Investment Scale */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-mono text-white/55 tracking-wider uppercase flex justify-between">
                      <span>PROJECT INVESTMENT TIER</span>
                      <span className="text-amber-300 font-semibold">{formData.investmentTier}</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {investmentTiers.map((tier) => (
                        <button
                          type="button"
                          key={tier}
                          onClick={() => setFormData({ ...formData, investmentTier: tier })}
                          className={`py-2 px-1 text-[9px] font-mono rounded border transition-all duration-300 ${
                            formData.investmentTier === tier
                              ? "bg-amber-400/10 border-amber-400 text-amber-300"
                              : "bg-black/20 border-white/5 hover:border-white/20 text-slate-400"
                          }`}
                        >
                          {tier.split(" - ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input: Special requests / geography parameters */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-white/55 tracking-wider uppercase">TERRITORIAL DECREES & CLIMATE SPECICS</label>
                    <textarea
                      rows={2}
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      placeholder="e.g. Extreme windshear profiles, high salinity ocean air protective facades, active magma-shaft vents."
                      className="bg-black/30 border border-white/15 rounded-lg px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    />
                  </div>

                  {/* Cryptographic Signature Verification */}
                  <div className="flex items-start gap-3 bg-black/20 p-4 rounded-xl border border-white/5">
                    <input
                      type="checkbox"
                      id="optin"
                      checked={formData.newsletterOptIn}
                      onChange={(e) => setFormData({ ...formData, newsletterOptIn: e.target.checked })}
                      className="w-4.5 h-4.5 text-amber-400 bg-slate-900 border-white/10 rounded focus:ring-amber-400 mt-0.5"
                    />
                    <label htmlFor="optin" className="text-[10px] sm:text-[11px] font-sans font-light text-slate-400 leading-normal select-none">
                      I authorize Aetheria Security to carry out discrete financial coordinate validations and coordinate with global private aviation structures on my behalf.
                    </label>
                  </div>

                  {/* Submit Trigger Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-xl text-xs sm:text-sm tracking-widest font-sans font-semibold text-center flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-2xl ${
                      isSubmitting 
                        ? "bg-amber-300/30 text-white/60 cursor-wait" 
                        : "bg-white hover:bg-neutral-100 text-black active:scale-[0.98]"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-slate-900 border-t-white rounded-full animate-spin" />
                        CRYPTO VALIDATING SECURITY MATRIX...
                      </>
                    ) : (
                      <>
                        SECURE ALLOCATION VOW
                        <Sparkles className="w-4 h-4 text-amber-600" />
                      </>
                    )}
                  </button>

                </form>
              ) : (
                /* Dynamic Custom Styled Placement Boarding Ticket Boarding Pass Display */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col gap-6"
                >
                  
                  {/* Outer Pass container with dash separators */}
                  <div className="border border-amber-400/25 bg-slate-950/80 rounded-2xl p-6 relative overflow-hidden flex flex-col gap-4 text-white">
                    <div className="absolute top-0 right-0 p-3 bg-emerald-400/10 text-emerald-300 border-l border-b border-white/5 rounded-bl-xl flex items-center gap-1.5 font-mono text-[9px] tracking-widest">
                      <Check className="w-3 h-3" /> SECURE PLACEMENT ACTIVE
                    </div>

                    <div className="pt-4 border-b border-dashed border-white/10 pb-4">
                      <span className="text-[8px] font-mono text-amber-300/80 tracking-widest uppercase block mb-1">COORDINATOR REGISTRATION PASS</span>
                      <h4 className="font-display font-semibold text-lg sm:text-xl tracking-wide text-white">
                        {formData.fullName}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400 mt-1 block">TICKET ID: {ticketId}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-mono py-2">
                      <div className="flex flex-col">
                        <span className="text-white/40 text-[8px] tracking-widest uppercase mb-0.5">TARGET HORIZON</span>
                        <span className="text-white truncate">{formData.preferredProperty}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white/40 text-[8px] tracking-widest uppercase mb-0.5">VALIDATION REGIME</span>
                        <span className="text-amber-200">{formData.investmentTier}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white/40 text-[8px] tracking-widest uppercase mb-0.5">TELEMETRY DECRYPT</span>
                        <span className="text-white truncate">{formData.email}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white/40 text-[8px] tracking-widest uppercase mb-0.5">LAUNCH SEQUENCE</span>
                        <span className="text-white">COGNITIVE SENSORY SETTLED</span>
                      </div>
                    </div>

                    <div className="border-t border-dashed border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 font-mono text-[9px] leading-relaxed">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>DISCRETE HIGH END ANCHORAGE GUARANTEED</span>
                      </div>
                      <span className="text-amber-300">SECURE SHUNT LEVEL 04</span>
                    </div>
                  </div>

                  <div className="text-slate-400 text-center font-sans font-light text-xs leading-relaxed px-4">
                    Your coordinating agent will contact you shortly via encrypted routing to validate custom flight details into Vancouver or Malibu.
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleReset}
                      className="flex-1 py-3 border border-white/10 bg-slate-950/40 hover:bg-slate-950 hover:border-white/30 text-white rounded-xl text-xs font-mono tracking-widest cursor-pointer text-center"
                    >
                      REGISTER ANOTHER SLOT
                    </button>
                    <button
                      onClick={onClose}
                      className="flex-1 py-3 bg-amber-400 text-slate-950 hover:bg-amber-300 rounded-xl text-xs font-sans font-bold tracking-widest cursor-pointer text-center"
                    >
                      EXIT AIR-VALLEY
                    </button>
                  </div>

                </motion.div>
              )}

            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
