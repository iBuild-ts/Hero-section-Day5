/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Menu, X, ChevronDown, Sparkles, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenConsultation: () => void;
  activeTimeOfDay: string;
  onTimeOfDayChange: (time: any) => void;
}

function NavLink({ children, href = "#" }: { children: React.ReactNode; href?: string }) {
  const [isHovered, setIsHovered] = useState(false);
  const [splashes, setSplashes] = useState<{ id: number; x: number; y: number; scale: number }[]>([]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    // Generate 5 dynamic puffy cloud splash bubbles drifting around the hovered link
    const newSplashes = Array.from({ length: 5 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 85,
      y: (Math.random() - 0.5) * 45 - 6,
      scale: Math.random() * 0.45 + 0.3,
    }));
    setSplashes(newSplashes);
  };

  return (
    <a
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
      className="relative text-xs sm:text-[13px] font-sans font-semibold text-slate-800 hover:text-black transition-all py-1.5 px-3 flex items-center gap-1.5 select-none"
    >
      <span className="relative z-10">{children}</span>

      <AnimatePresence>
        {isHovered && splashes.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0, scale: 0.1, x: 0, y: 0 }}
            animate={{ 
              opacity: [0, 0.95, 0.5, 0], 
              x: particle.x, 
              y: particle.y, 
              scale: particle.scale,
              filter: "blur(5px)"
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: "easeOut" }}
            className="absolute pointer-events-none w-8 h-8 rounded-full bg-white/95"
            style={{
              boxShadow: "0 0 16px 8px rgba(255, 255, 255, 0.9)",
              mixBlendMode: "normal",
            }}
          />
        ))}
        {isHovered && (
          <motion.div
            layoutId="activeCloudLinkHalo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.7, scale: 1.15 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 -z-10 bg-white/55 rounded-full blur-[6px] pointer-events-none shadow-sm"
          />
        )}
      </AnimatePresence>
    </a>
  );
}

export default function Navbar({ onOpenConsultation, activeTimeOfDay, onTimeOfDayChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSkySettings, setShowSkySettings] = useState(false);

  const times = [
    { id: "dawn", label: "Dawn Sky", emoji: "🌅" },
    { id: "day", label: "Noon Blue", emoji: "☀️" },
    { id: "goldenHour", label: "Golden Sun", emoji: "✨" },
    { id: "dusk", label: "Sunset Glow", emoji: "🌇" },
    { id: "night", label: "Cosmic Cosmic", emoji: "🌌" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-500">
      {/* Sleek light background overlay at the very top for subtle contrast */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/35 via-white/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6 sm:py-7 flex items-center justify-between relative z-10">
        
        {/* Left Side: Exact Logo "FIND" (Charcoal bold display font) */}
        <a href="#" className="flex items-center gap-1.5 select-none group">
          <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.04em] text-slate-900 transition-all duration-300 group-hover:opacity-90">
            FIND
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 animate-ping" />
        </a>

        {/* Center: Exact Insp Links representing "Expert agents. Real guidance." with cloud splash follow */}
        <div className="hidden md:flex items-center gap-2 lg:gap-4">
          <NavLink href="#">Search</NavLink>
          <NavLink href="#">Agents</NavLink>
          <NavLink href="#">Join</NavLink>
          
          <div className="flex items-center">
            <NavLink href="#">
              <span className="flex items-center gap-0.5">
                Paperwork
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </span>
            </NavLink>
          </div>

          <div className="flex items-center">
            <NavLink href="#">
              <span className="flex items-center gap-0.5">
                Resources
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </span>
            </NavLink>
          </div>

          <div className="flex items-center">
            <NavLink href="#">
              <span className="flex items-center gap-0.5">
                About
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </span>
            </NavLink>
          </div>
        </div>

        {/* Right Side: Exact pill-shaped "Sign In" button + Sky Controller config button */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Sky settings dropdown trigger */}
          <div className="relative">
            <button
              onClick={() => setShowSkySettings(!showSkySettings)}
              className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                showSkySettings 
                  ? "bg-amber-400 text-slate-950 border-amber-400 shadow-md" 
                  : "bg-white/85 text-slate-800 border-slate-200/55 hover:border-slate-400 shadow-sm"
              }`}
              title="Time filter cockpit"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>

            {showSkySettings && (
              <div className="absolute right-0 top-12 w-48 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-xl p-2 shadow-2xl flex flex-col gap-1 z-50">
                <span className="text-[9px] font-mono tracking-widest text-slate-500 p-2 block border-b border-slate-100 uppercase">SKY ATMOSPHERE</span>
                {times.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onTimeOfDayChange(t.id);
                      setShowSkySettings(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-mono rounded-lg transition-colors flex items-center gap-2 cursor-pointer ${
                      activeTimeOfDay === t.id ? "bg-slate-900 text-white font-bold" : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span>{t.emoji}</span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Authentic Inspo Pill Button: Sign In */}
          <button
            onClick={onOpenConsultation}
            className="px-6 py-2.5 rounded-full text-xs font-sans font-bold text-white bg-slate-950 hover:bg-slate-800 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.12)] cursor-pointer"
          >
            Sign In
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setShowSkySettings(!showSkySettings)}
            className="p-2 rounded-full bg-black/40 text-white border border-white/10"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 text-white hover:text-white/80 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6.5 h-6.5" /> : <Menu className="w-6.5 h-6.5" />}
          </button>
        </div>

      </div>

      {/* Floating sky controller specifically on MOBILE as a subbar if open */}
      {showSkySettings && (
        <div className="md:hidden absolute top-20 right-6 w-48 bg-slate-950/95 border border-white/10 rounded-xl p-2 shadow-2xl flex flex-col gap-1 z-50">
          <span className="text-[9px] font-mono tracking-widest text-slate-400 p-2 block border-b border-white/5 uppercase">SKY ATMOSPHERE</span>
          {times.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                onTimeOfDayChange(t.id);
                setShowSkySettings(false);
              }}
              className={`w-full text-left px-3 py-2 text-xs font-mono rounded-lg transition-colors flex items-center gap-2 ${
                activeTimeOfDay === t.id ? "bg-white text-slate-950 font-bold" : "text-white/80"
              }`}
            >
              <span>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/95 z-50 flex flex-col justify-between px-8 py-12 transition-all duration-300">
          <div className="flex justify-between items-center">
            <span className="font-display text-2xl font-extrabold tracking-tight text-white">FIND</span>
            <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-white">
              <X className="w-6.5 h-6.5" />
            </button>
          </div>

          <div className="flex flex-col gap-8 my-auto text-center">
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-xl font-sans font-medium text-white/90 hover:text-white">
              Search
            </a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-xl font-sans font-medium text-white/90 hover:text-white">
              Agents
            </a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-xl font-sans font-medium text-white/90 hover:text-white">
              Join
            </a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-xl font-sans font-medium text-white/90 hover:text-white">
              Paperwork
            </a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-xl font-sans font-medium text-white/90 hover:text-white">
              Resources
            </a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-xl font-sans font-medium text-white/90 hover:text-white">
              About
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-4 text-center rounded-full bg-white text-slate-950 font-sans font-bold tracking-wider text-sm transition-transform duration-300 active:scale-95 shadow-md"
            >
              Sign In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
