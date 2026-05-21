/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Volume2, 
  VolumeX, 
  RotateCcw,
  Sparkles,
  RefreshCw,
  Sun,
  Moon
} from "lucide-react";
import SplittingHouse, { HOUSES } from "./SplittingHouse";

interface SkyHeroProps {
  timeOfDay: string;
  setTimeOfDay?: (time: any) => void;
  onOpenConsultation: () => void;
}

export default function SkyHero({ timeOfDay, setTimeOfDay, onOpenConsultation }: SkyHeroProps) {
  const [houseIndex, setHouseIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });
  const [hasEntered, setHasEntered] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Pure Cinematic Clouds Meet & Part Preloader sequence state
  const [preloaderState, setPreloaderState] = useState<"moving" | "met" | "parting" | "done">("moving");

  const containerRef = useRef<HTMLDivElement>(null);

  // Play luxury custom sonic atmospheric drop hum & glass chimes
  const playSplitSound = () => {
    if (isMuted) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Low sub bass morphing hum for physical weight
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(45, ctx.currentTime);
      subOsc.connect(subGain);
      subGain.connect(ctx.destination);
      subGain.gain.setValueAtTime(0.001, ctx.currentTime);
      subGain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.15);
      subGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
      subOsc.start();
      subOsc.stop(ctx.currentTime + 2.7);

      // Celestial high glass bell ring
      const chimeOsc = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chimeOsc.type = "sine";
      chimeOsc.frequency.setValueAtTime(880, ctx.currentTime); // A5 chime
      chimeOsc.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chimeGain.gain.setValueAtTime(0.001, ctx.currentTime);
      chimeGain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.08);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);
      chimeOsc.start();
      chimeOsc.stop(ctx.currentTime + 2.0);
    } catch (e) {
      console.log("AudioContext blocked or uninitiated", e);
    }
  };

  // Synthesize custom rich gusty wind whoosh & resonance chords during website refresh!
  const playRefreshSound = () => {
    if (isMuted) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Wind gust sweep using filtered noise
      const bufferSize = ctx.sampleRate * 2.5; // 2.5 seconds
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(150, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 1.2);
      filter.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 2.5);
      filter.Q.setValueAtTime(2.5, ctx.currentTime);
      
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.24, ctx.currentTime + 0.4);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.4);
      
      noiseNode.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      noiseNode.start();
      
      // Grand celestial scale harmony (C-Major 7 Pentatonic)
      const freqs = [261.63, 329.63, 392.00, 493.88, 523.25]; // C4, E4, G4, B4, C5
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.connect(g);
        g.connect(ctx.destination);
        
        g.gain.setValueAtTime(0.001, ctx.currentTime);
        // Stagger note triggers for gorgeous harp reflection drop effect
        g.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 0.1 + (idx * 0.08));
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8 + (idx * 0.15));
        
        osc.start();
        osc.stop(ctx.currentTime + 2.8);
      });
    } catch (e) {
      console.log("Interactive sound error: ", e);
    }
  };

  // Parallax tracking physics on mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth - 0.5) * 2;
      const y = (clientY / innerHeight - 0.5) * 2;
      
      setHoverPosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Automated premium cloud preloader: meet and part
  useEffect(() => {
    // 1. Clouds glide in from edges to meet at center
    const metTimer = setTimeout(() => {
      setPreloaderState("met");
    }, 1400);

    // 2. They meet at center fully, then start parting, letting the site pop in beautifully
    const partTimer = setTimeout(() => {
      setPreloaderState("parting");
      setHasEntered(true);
      playRefreshSound();
    }, 2000);

    // 3. Mark preloader done entirely
    const doneTimer = setTimeout(() => {
      setPreloaderState("done");
    }, 3500);

    return () => {
      clearTimeout(metTimer);
      clearTimeout(partTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const handleEnterSanctuary = () => {
    setHasEntered(true);
    setIsMuted(false);
    setTimeout(() => {
      playRefreshSound();
    }, 150);
  };

  // Handle layer undressing/splitting with dynamic webpage refresh detection
  const triggerNextHouse = () => {
    if (houseIndex === HOUSES.length - 1) {
      // Simulate gorgeous deep webpage soft refresh!
      setIsRefreshing(true);
      playRefreshSound();
      
      setTimeout(() => {
        setHouseIndex(0);
        setIsRefreshing(false);
      }, 1500); // 1.5 seconds immersive wipe
    } else {
      setHouseIndex((prev) => prev + 1);
      playSplitSound();
    }
  };

  const handleReset = () => {
    setHouseIndex(0);
    playSplitSound();
  };

  const handleToggleDayNight = () => {
    if (setTimeOfDay) {
      if (timeOfDay === "night") {
        setTimeOfDay("day");
      } else {
        setTimeOfDay("night");
      }
      playSplitSound();
    }
  };

  // Celestial backdrops relative to times of day
  const getTimeSkyFilter = () => {
    switch (timeOfDay) {
      case "dawn":
        return "hue-rotate-[320deg] saturate-[1.65] contrast-[1.05] brightness-[0.85]";
      case "goldenHour":
        return "sepia-[0.35] hue-rotate-[18deg] saturate-[1.75] brightness-[1.1] contrast-[1.12]";
      case "dusk":
        return "hue-rotate-[295deg] saturate-[1.5] brightness-[0.65] contrast-[1.18]";
      case "night":
        return "brightness-[0.38] contrast-[1.3] saturate-[0.62] hue-rotate-[210deg]";
      case "day":
      default:
        return "brightness-[1.05] contrast-[1.0] saturate-[1.12]";
    }
  };

  const skyBackgroundUrl = "https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?auto=format&fit=crop&w=1920&q=80";
  const cloudImageUrl = "https://www.image2url.com/r2/default/images/1779319479989-a550fde0-130e-4fe5-af79-0c73ebed5fb6.png";

  const headingWords = "Find What Moves You".split(" ");

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[100vh] h-[100dvh] overflow-hidden flex flex-col justify-between select-none bg-sky-100"
    >
      
      {/* 0. Two Giant Clouds Meeting and Parting Preloader */}
      <AnimatePresence>
        {preloaderState !== "done" && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
            }}
            className="absolute inset-0 z-[95] bg-sky-50 flex items-center justify-center overflow-hidden pointer-events-none"
          >
            {/* Soft background blue gradient to make meeting feel seamless */}
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-100/90 via-white/80 to-indigo-100/70 z-0" />

            {/* Micro Aetheria signature floating in the center of meeting clouds */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={preloaderState === "moving" ? { opacity: 0.45, scale: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute z-30 text-center flex flex-col items-center select-none"
            >
              <h2 className="text-xl sm:text-2xl font-sans font-extrabold tracking-[0.35em] text-slate-900 uppercase">
                AETHERIA
              </h2>
              <span className="text-[9px] font-mono tracking-[0.2em] text-slate-500 uppercase mt-1">
                Horizon Manifesting...
              </span>
            </motion.div>

            {/* Left Cloud Meeting Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={
                preloaderState === "moving"
                  ? { x: "-15%", transition: { duration: 1.4, ease: [0.19, 1, 0.22, 1] } }
                  : preloaderState === "met"
                  ? { x: "-15%" }
                  : { x: "-120%", transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }
              }
              className="absolute left-0 top-0 w-[75%] h-full pointer-events-none z-10 flex items-center justify-end"
            >
              <img 
                src={cloudImageUrl} 
                referrerPolicy="no-referrer"
                className="w-auto h-[130vh] max-w-none object-cover rotate-6 scale-[1.3] brightness-[1.15] saturate-[0.8] contrast-[1.02]"
                alt="Left Gate Cloud"
              />
            </motion.div>

            {/* Right Cloud Meeting Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={
                preloaderState === "moving"
                  ? { x: "15%", transition: { duration: 1.4, ease: [0.19, 1, 0.22, 1] } }
                  : preloaderState === "met"
                  ? { x: "15%" }
                  : { x: "120%", transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }
              }
              className="absolute right-0 top-0 w-[75%] h-full pointer-events-none z-10 flex items-center justify-start"
            >
              <img 
                src={cloudImageUrl} 
                referrerPolicy="no-referrer"
                className="w-auto h-[130vh] max-w-none object-cover -rotate-6 scale-[1.3] brightness-[1.15] saturate-[0.8] contrast-[1.02]"
                alt="Right Gate Cloud"
              />
            </motion.div>

            {/* Soft fog filler in the middle */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={preloaderState === "moving" ? { opacity: 0.9 } : { opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute inset-0 bg-white/30 backdrop-blur-[2px] z-5 pointer-events-none"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Backdrop Day/Night Sky representing a clear path to the horizon */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={skyBackgroundUrl}
          referrerPolicy="no-referrer"
          alt="Celestial backdrop"
          className={`w-full h-full object-cover transition-all duration-[2400ms] ease-out ${getTimeSkyFilter()} scale-[1.015]`}
        />

        {/* --- MOON & STARFIELD (Night Sky Celestial Bodies) --- */}
        {timeOfDay === "night" && (
          <>
            {/* Real-time twinkling star-cloud clusters (with slow coordinates drifting) */}
            <div className="absolute inset-0 z-0">
              {[...Array(24)].map((_, i) => {
                const size = Math.random() * 2 + 1;
                const left = Math.random() * 100;
                const top = Math.random() * 70;
                const duration = 2.5 + Math.random() * 4.5;
                const delay = Math.random() * 2;
                return (
                  <motion.div
                    key={`star-${i}`}
                    animate={{
                      opacity: [0.15, 0.95, 0.15],
                      scale: [0.6, 1.3, 0.6],
                      x: [0, (Math.random() - 0.5) * 15],
                      y: [0, (Math.random() - 0.5) * 12],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: duration,
                      delay: delay,
                      ease: "easeInOut",
                    }}
                    className="absolute bg-white rounded-full shadow-[0_0_6px_2px_rgba(255,255,255,0.85)] z-0"
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      left: `${left}%`,
                      top: `${top}%`,
                    }}
                  />
                );
              })}
            </div>

            {/* Glowing Luminous Celestial Moon in active floating motion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 40 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                x: hoverPosition.x * -15,
                y: hoverPosition.y * -10
              }}
              transition={{
                opacity: { duration: 1.2 },
                scale: { duration: 1.2 },
                y: { type: "spring", stiffness: 35 }
              }}
              className="absolute top-[14%] right-[16%] w-28 h-28 md:w-36 md:h-36 rounded-full flex items-center justify-center select-none z-[1]"
            >
              {/* Blueish moon aura light scattering */}
              <div 
                className="absolute inset-0 rounded-full bg-indigo-350/25 blur-[30px]"
                style={{
                  boxShadow: "0 0 90px 25px rgba(224, 231, 255, 0.55)",
                }}
              />
              {/* Crescent representation */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-50 to-white shadow-inner" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
                {/* Overlay circle dynamically positioned to carve out a beautiful crescent */}
                <div className="absolute top-[6%] left-[22%] w-[88%] h-[88%] rounded-full bg-[#1c223a]" />
              </div>
            </motion.div>
          </>
        )}

        {/* --- SUN (Daytime Radiant Star in active floating motion) --- */}
        {timeOfDay !== "night" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: -40 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: 360,
              x: hoverPosition.x * -20,
              y: hoverPosition.y * -12
            }}
            transition={{
              rotate: {
                repeat: Infinity,
                duration: 45,
                ease: "linear",
              },
              opacity: { duration: 1 },
              y: { type: "spring", stiffness: 35 }
            }}
            className="absolute top-[12%] right-[18%] w-32 h-32 md:w-44 md:h-44 rounded-full flex items-center justify-center select-none z-[1]"
          >
            {/* Highly customized atmospheric sunlight rays and corona glowing scatter */}
            <div 
              className="absolute inset-0 rounded-full bg-amber-400/30 blur-[40px]"
              style={{
                boxShadow: "0 0 100px 30px rgba(251, 191, 36, 0.7), 0 0 160px 60px rgba(253, 224, 71, 0.4)",
              }}
            />
            {/* Core golden radiant orb */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-300 via-yellow-100 to-white shadow-lg shadow-yellow-200/50" />
            <div className="absolute inset-[-10%] rounded-full border border-yellow-200/20 animate-spin" style={{ animationDuration: '20s' }} />
          </motion.div>
        )}

        {/* Soft daylight base gradient */}
        <div className="absolute inset-x-0 bottom-0 h-[38vh] bg-gradient-to-t from-white via-white/80 to-transparent z-10" />
      </div>

      {/* 2. Top-level windward floating mist layer + Slow drifting atmospheric back clouds (Continuously moving) */}
      <div className="absolute inset-x-0 top-0 h-full z-5 pointer-events-none overflow-hidden">
        {/* Continuous horizontal mist streaming */}
        <motion.img
          src={cloudImageUrl}
          referrerPolicy="no-referrer"
          alt="Atmospheric Mist Stream"
          style={{ 
            opacity: timeOfDay === "night" ? 0.35 : 0.22,
            x: hoverPosition.x * -18
          }}
          className={`absolute -top-16 left-[-15%] w-[130%] h-[60%] object-cover mix-blend-normal filter blur-[1px] animate-cloud-drift-slow transition-all duration-1000 ${
            timeOfDay === "night" ? "brightness-[0.4] saturate-[0.6] hue-rotate-[220deg]" : "brightness-[1.15] saturate-[0.8]"
          }`}
        />

        {/* Counter active medium-depth drifting cloud overlay */}
        <motion.img
          src={cloudImageUrl}
          referrerPolicy="no-referrer"
          alt="Stratum Stream"
          style={{ 
            opacity: timeOfDay === "night" ? 0.25 : 0.12,
            x: hoverPosition.x * 20,
            y: hoverPosition.y * 10
          }}
          className={`absolute top-24 right-[-10%] w-[110%] h-[45%] object-cover mix-blend-color-burn filter blur-[2px] animate-cloud-drift-reverse transition-all duration-1000 ${
            timeOfDay === "night" ? "brightness-[0.3] saturate-[0.5] hue-rotate-[220deg]" : "brightness-[1.1] saturate-[0.8]"
          }`}
        />

        {/* Extra continuous cinematic horizontally flowing back clouds (dynamic wind speed vectors) */}
        <motion.img
          src={cloudImageUrl}
          referrerPolicy="no-referrer"
          alt="Constant Wind Flow Left"
          className={`absolute top-[16%] left-[-25%] w-[65%] filter blur-[4px] animate-wind-left transition-all duration-1000 ${
            timeOfDay === "night" ? "opacity-35 brightness-[0.35] saturate-[0.6] hue-rotate-[220deg]" : "opacity-20"
          }`}
        />
        <motion.img
          src={cloudImageUrl}
          referrerPolicy="no-referrer"
          alt="Constant Wind Flow Right"
          className={`absolute top-[38%] right-[-25%] w-[65%] filter blur-[3px] animate-wind-right transition-all duration-1000 ${
            timeOfDay === "night" ? "opacity-30 brightness-[0.35] saturate-[0.6] hue-rotate-[220deg]" : "opacity-15"
          }`}
        />

        {/* Floating cinematic ambient light particles that simulate 3D solar/lunar reflections */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`mote-${i}`}
              initial={{ 
                x: Math.random() * 1000 + 100, 
                y: Math.random() * 800 + 100,
                opacity: 0.15,
                scale: Math.random() * 0.5 + 0.5 
              }}
              animate={{ 
                y: [null, Math.random() * -120 - 40],
                x: [null, Math.random() * 30 - 15],
                opacity: [0.15, 0.4, 0.15]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 8 + Math.random() * 12, 
                ease: "easeInOut" 
              }}
              className={`absolute w-2.5 h-2.5 rounded-full blur-[1.5px] transition-colors duration-1000 ${
                timeOfDay === "night" ? "bg-indigo-200/30" : "bg-amber-200/40"
              }`}
              style={{
                boxShadow: timeOfDay === "night" 
                  ? "0 0 10px 4px rgba(165, 180, 252, 0.2)" 
                  : "0 0 10px 4px rgba(251, 191, 36, 0.2)"
              }}
            />
          ))}
        </div>
      </div>

      {/* 3. Small discrete controllers at the right corner */}
      <div className="absolute right-6 sm:right-10 top-24 sm:top-28 z-40 flex flex-col gap-2.5">
        {/* Dynamic Day / Night Quick Action Controller */}
        <button
          onClick={handleToggleDayNight}
          className={`p-2.5 rounded-full border transition-all duration-300 shadow-xl cursor-pointer ${
            timeOfDay === "night" 
              ? "bg-slate-900 border-indigo-500 text-amber-300 hover:text-amber-200 hover:scale-105" 
              : "bg-white border-amber-300 text-amber-500 hover:bg-amber-50 hover:scale-105"
          }`}
          title={timeOfDay === "night" ? "Switch back to radiant Golden Day Style" : "Switch to starry Midnight Style"}
        >
          {timeOfDay === "night" ? <Sun className="w-3.5 h-3.5 animate-pulse" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`p-2.5 rounded-full border transition-all duration-300 shadow-xl cursor-pointer ${
            isMuted 
              ? "bg-white/85 border-slate-200/50 text-slate-500 hover:text-slate-800" 
              : "bg-amber-400 border-amber-400 text-slate-950 hover:bg-amber-300"
          }`}
          title={isMuted ? "Enable continuous atmospheric acoustic cues" : "Mute atmospheric audio module"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 animate-pulse" />}
        </button>

        {houseIndex > 0 && (
          <button
            onClick={handleReset}
            className="p-2.5 rounded-full bg-white/85 border border-slate-200/50 text-slate-600 hover:text-slate-900 transition-all duration-300 shadow-xl cursor-pointer"
            title="Reset layer sequence back to initial masterpiece"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 4. Elegant Bold Display Typography Header: ONLY "Find What Moves You" with staggered cascade entry */}
      <div className="relative w-full z-35 pt-24 sm:pt-28 md:pt-32 lg:pt-36 xl:pt-40 pb-2 px-4 sm:px-6 flex flex-col items-center select-none">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          <motion.h1 
            className="text-3xl sm:text-5xl md:text-[3.8rem] lg:text-[4.6rem] xl:text-[5.2rem] font-sans font-bold text-center leading-[1.08] text-[#111111] tracking-tight select-none flex flex-wrap justify-center gap-x-2 sm:gap-x-4 gap-y-0.5 sm:gap-y-1"
          >
            {headingWords.map((word, wIdx) => (
              <motion.span
                key={`word-${wIdx}`}
                initial={{ opacity: 0, y: -260, rotate: wIdx % 2 === 0 ? -6 : 6, scale: 0.85, filter: "blur(15px)" }}
                animate={hasEntered ? { opacity: 1, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" } : {}}
                transition={{ 
                  type: "spring",
                  stiffness: 105,
                  damping: 12,
                  mass: 1.15,
                  delay: 0.18 + wIdx * 0.12 
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={hasEntered ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1.2, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm md:text-[15px] xl:text-[16px] font-sans font-medium text-slate-600/90 text-center tracking-normal mt-2.5 max-w-2xl select-none leading-relaxed"
          >
            Expert agents. Real guidance. <span className="text-slate-400">A clear path to find what’s next.</span>
          </motion.p>
        </div>
      </div>

      {/* Dramatic Descending Cloud Mist that drops down, sweeps the house, and fades into bottom fog */}
      <motion.img
        initial={{ y: "-65%", opacity: 0, scale: 1.25, filter: "blur(4px)" }}
        animate={hasEntered ? { y: "115%", opacity: [0, 0.85, 0.45, 0], scale: 1.0 } : {}}
        transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        src={cloudImageUrl}
        referrerPolicy="no-referrer"
        className="absolute inset-x-0 top-0 w-full h-full object-cover z-30 pointer-events-none brightness-110 select-none opacity-0"
        alt="Atmospheric Sweeping Cloud Drop"
      />

      {/* 5. Central Dynamic Splitting House Canvas with soft immersive entrance transition */}
      {/* Container spacing and height adapt dynamically using negative margin constraints */}
      <div className="relative w-full flex-1 flex items-center justify-center z-20 min-h-[360px] sm:min-h-[460px] md:min-h-[500px] lg:min-h-[540px] -mt-10 sm:-mt-14 md:-mt-16 xl:-mt-20 responsive-container-spacing">
        <motion.div
          initial={{ opacity: 0, y: 180, scale: 0.94, filter: "blur(15px)" }}
          animate={hasEntered ? { opacity: 1, y: 0, scale: 1.0, filter: "blur(0px)" } : {}}
          transition={{ 
            type: "spring", 
            stiffness: 38, 
            damping: 17, 
            mass: 1.25,
            delay: 0.28
          }}
          className="w-full h-full max-w-7xl mx-auto absolute inset-0 flex items-center justify-center p-2 sm:p-4"
        >
          <SplittingHouse 
            currentIndex={houseIndex}
            onSelectIndex={setHouseIndex}
            hoverPosition={hoverPosition}
          />
        </motion.div>

        {/* 6. Realistic Fluffy White Cloud Overlays flanking Left, Right, and bottom wrapping the house beautifully */}
        {/* We have added active bounce classes (animate-cloud-left, animate-cloud-right) for premium tactile depth! */}
        <div className="absolute inset-x-0 bottom-[-15%] h-[90%] z-25 overflow-hidden pointer-events-none flex items-end">
          
          {/* Bottom Left Frame Cloud (continuous floating animation + cursor offset tracking) */}
          <motion.img
            src={cloudImageUrl}
            referrerPolicy="no-referrer"
            alt="Foreground Left Cloud"
            animate={{
              x: hoverPosition.x * -20,
              y: hoverPosition.y * -8
            }}
            className={`absolute left-[-22%] bottom-[-5%] w-[68%] sm:w-[50%] max-h-[35vh] object-contain mix-blend-normal opacity-[0.94] blur-[1px] animate-cloud-left transition-all duration-1000 ${
              timeOfDay === "night"
                ? "filter brightness-[0.45] saturate-[0.65] hue-rotate-[220deg] contrast-[1.1]"
                : "filter brightness-135 saturate-50"
            }`}
          />

          {/* Bottom Right Frame Cloud (contrary continuous float + cursor offset tracking) */}
          <motion.img
            src={cloudImageUrl}
            referrerPolicy="no-referrer"
            alt="Foreground Right Cloud"
            animate={{
              x: hoverPosition.x * 20,
              y: hoverPosition.y * -8
            }}
            className={`absolute right-[-22%] bottom-[-5%] w-[68%] sm:w-[50%] max-h-[35vh] object-contain mix-blend-normal opacity-[0.94] blur-[1px] animate-cloud-right transition-all duration-1000 ${
              timeOfDay === "night"
                ? "filter brightness-[0.45] saturate-[0.65] hue-rotate-[220deg] contrast-[1.1]"
                : "filter brightness-135 saturate-50"
            }`}
          />

          {/* Bottom Transition fog overlay blending sky with layout container */}
          <motion.img
            src={cloudImageUrl}
            referrerPolicy="no-referrer"
            alt="Foreground Bottom Cloud border"
            animate={{
              x: hoverPosition.x * 4,
              y: hoverPosition.y * 4
            }}
            className={`absolute bottom-[-18%] left-[-10%] w-[120%] max-h-[22vh] object-cover mix-blend-normal opacity-95 blur-[2px] transition-all duration-1000 ${
              timeOfDay === "night"
                ? "filter brightness-[0.5] saturate-[0.65] hue-rotate-[220deg]"
                : "filter brightness-140 saturate-50"
            }`}
          />

          {/* Light sunlight scattering reflection overlay at the center bottom to merge clouds natively */}
          <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-white via-white/40 to-transparent mix-blend-normal opacity-95 pointer-events-none" />
        </div>
      </div>

      {/* 7. Under-cloud Layer Indicators, Dynamic Splitting Button and Sub-anchors */}
      {/* The Find Properties CTA is nestled beautifully here in the active clouds */}
      <div className="w-full relative z-35 pb-8 sm:pb-12 flex flex-col items-center justify-end">
        <div className="flex flex-col items-center gap-4">
          
          {/* High Contrast Cinematic Split Controller */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={hasEntered ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col items-center"
          >
            <button
              onClick={triggerNextHouse}
              className="group px-8 py-4 bg-[#111111] hover:bg-black text-white text-[13px] font-sans font-bold tracking-wider rounded-full active:scale-[0.97] transition-all duration-300 flex items-center gap-2.5 cursor-pointer shadow-[0_15px_35px_rgba(0,0,0,0.18)] hover:scale-[1.05] border border-white/20 hover:border-amber-400"
              title={houseIndex === HOUSES.length - 1 ? "Complete your journey and start afresh" : "Reveal next architectural luxury sanctuary"}
            >
              {houseIndex === HOUSES.length - 1 ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-180 transition-transform duration-700" />
                  <span>Begin Journey Anew</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 group-hover:animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Find Properties</span>
                  <span className="text-amber-400 transition-transform duration-300 group-hover:translate-x-1 font-bold">→</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Tidy layer indicators of splitting sequence status */}
          <div className="flex gap-1.5 items-center mt-1">
            {HOUSES.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setHouseIndex(i);
                  playSplitSound();
                }}
                className={`h-1 cursor-pointer transition-all duration-300 rounded-full ${
                  houseIndex === i 
                    ? "w-6 bg-slate-900" 
                    : "w-1.5 bg-slate-900/25 hover:bg-slate-900/50"
                }`}
                aria-label={`Select sanctuary layer ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={onOpenConsultation}
            className="text-[10px] font-mono tracking-widest text-slate-800/50 hover:text-slate-900 transition-colors uppercase border-b border-slate-200 hover:border-slate-400 pb-0.5 mt-1.5 cursor-pointer"
          >
            Acquire Passing Ticket
          </button>
        </div>
      </div>

      {/* Cinematic wipes/cloud-refresh overlay when starting anew */}
      <AnimatePresence>
        {isRefreshing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-[100] bg-white pointer-events-auto flex flex-col items-center justify-center"
          >
            {/* Soft floating mist image overlay zooming up */}
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1.1, opacity: 0.95 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              src={cloudImageUrl}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay filter blur-[4px] saturate-50"
            />
            
            <div className="relative z-10 flex flex-col items-center gap-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-10 h-10 border-2 border-slate-900 border-t-amber-400 rounded-full shadow-md"
              />
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs font-mono tracking-[0.25em] text-slate-800 uppercase font-semibold"
              >
                Refreshing Architectural Horizon
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
