/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface SplittingHouseProps {
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  hoverPosition: { x: number; y: number };
}

export const HOUSES = [
  {
    id: "house-1",
    name: "Aethera Sky-Villa",
    url: "https://www.image2url.com/r2/default/images/1779319486483-087086af-2275-4f90-9d86-a4eeea9e2b3f.png",
    isTransparent: true,
  },
  {
    id: "house-2",
    name: "Malibu Horizon Sanctuary",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    isTransparent: false,
  },
  {
    id: "house-3",
    name: "Obsidian Basalt Monolith",
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    isTransparent: false,
  },
  {
    id: "house-4",
    name: "Zenith Glass Pavilion",
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    isTransparent: false,
  },
  {
    id: "house-5",
    name: "Alpine Crystal Residence",
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    isTransparent: false,
  },
];

export default function SplittingHouse({
  currentIndex,
  onSelectIndex,
  hoverPosition,
}: SplittingHouseProps) {
  const [splittingData, setSplittingData] = useState<{
    id: number;
    houseIndex: number;
  } | null>(null);
  const [prevIndex, setPrevIndex] = useState(currentIndex);

  // Automatically trigger vertical split when index changes
  useEffect(() => {
    if (currentIndex !== prevIndex) {
      setSplittingData({
        id: Date.now(),
        houseIndex: prevIndex,
      });
      const timer = setTimeout(() => {
        setSplittingData(null);
      }, 1200);
      setPrevIndex(currentIndex);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, prevIndex]);

  const handleHouseClick = () => {
    onSelectIndex((currentIndex + 1) % HOUSES.length);
  };

  // 3D Perspective rotation constants for dynamic tilting depth feel
  const tiltX = hoverPosition.y * -12;
  const tiltY = hoverPosition.x * 12;
  const transX = hoverPosition.x * 8;
  const transY = hoverPosition.y * 8;

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      
      {/* Background Solar Halo backing whichever house is currently core (soft sunlight blend) */}
      <div className="absolute w-[75%] h-[80%] rounded-full bg-amber-200/25 blur-[120px] pointer-events-none z-0" />

      {/* The static Base House underneath that represents the target next layers during split */}
      <div className="absolute inset-0 flex items-center justify-center z-10 p-1 sm:p-2">
        <motion.div
          key={`underlying-house-${currentIndex}`}
          initial={{ opacity: 0.82, scale: 0.96, filter: "brightness(0.95) blur(1px)" }}
          animate={{ opacity: 1, scale: 1.0, filter: "brightness(1) blur(0px)" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full flex items-center justify-center relative cursor-pointer animate-luxury-breathe ${
            currentIndex === 0 
              ? "max-w-7xl h-full" 
              : "max-w-[95vw] lg:max-w-[94vw] xl:max-w-[96vw] h-full"
          }`}
          onClick={handleHouseClick}
          title="Click to split and reveal next architectural masterpiece"
        >
          {HOUSES[currentIndex].isTransparent ? (
            <img
              src={HOUSES[currentIndex].url}
              referrerPolicy="no-referrer"
              alt={HOUSES[currentIndex].name}
              // This first transparent image is massive to reach all the way up to where the button was
              className="w-full max-h-[76vh] sm:max-h-[84vh] md:max-h-[88vh] lg:max-h-[94vh] object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.32)] hover:scale-[1.012] transition-transform duration-350 responsive-house-transparent"
              style={{
                transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateX(${transX}px) translateY(${transY}px) scale(2.0)`,
                transformStyle: "preserve-3d",
              }}
            />
          ) : (
            // Next slides are even bigger, filling practically the entire screen width and depth
            <div 
              className="w-full h-[71vh] sm:h-[78vh] md:h-[82vh] lg:h-[88vh] xl:h-[91vh] rounded-[2.2rem] md:rounded-[2.8rem] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.3)] border border-white/20 relative group/frame transition-all duration-300 hover:scale-[1.01] responsive-house-height"
              style={{
                transform: `perspective(1200px) rotateX(${tiltX * 0.7}deg) rotateY(${tiltY * 0.7}deg) translateX(${transX * 0.6}px) translateY(${transY * 0.6}px)`,
                transformStyle: "preserve-3d",
              }}
            >
              <img
                src={HOUSES[currentIndex].url}
                referrerPolicy="no-referrer"
                alt={HOUSES[currentIndex].name}
                className="w-full h-full object-cover rounded-[2.5rem] md:rounded-[3.2rem] scale-100 group-hover/frame:scale-[1.04] transition-transform duration-[6000ms] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none rounded-[2.5rem] md:rounded-[3.2rem]" />
              <div className="absolute bottom-8 left-10 right-10 flex justify-between items-end z-10">
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-sans font-extrabold tracking-[0.2em] text-amber-400 uppercase">PRESTIGIOUS RETREAT</span>
                  <span className="text-xl sm:text-3xl font-sans font-bold text-white tracking-tight leading-none mt-1.5">{HOUSES[currentIndex].name}</span>
                </div>
                <div className="text-white text-xs sm:text-[13px] font-mono bg-black/55 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/25">
                  {currentIndex + 1} / {HOUSES.length}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Splitting curtain layer running on AnimatePresence when undressing is triggered */}
      <AnimatePresence>
        {splittingData && (
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none p-1 sm:p-2">
            
            {/* Split Left Panel (0% to 50%) */}
            <motion.div
              key={`split-left-${splittingData.id}`}
              initial={{ x: 0, rotate: 0, opacity: 1 }}
              animate={{
                x: "-140%",
                rotate: -12,
                opacity: 0,
              }}
              transition={{ duration: 1.15, ease: [0.19, 1, 0.22, 1] }}
              className="absolute left-0 w-1/2 h-full overflow-hidden flex items-center justify-end"
            >
              <div className="w-[200%] h-full flex items-center justify-center pr-[50%] select-none">
                {HOUSES[splittingData.houseIndex].isTransparent ? (
                  <img
                    src={HOUSES[splittingData.houseIndex].url}
                    referrerPolicy="no-referrer"
                    alt="splitting left"
                    className="w-full max-h-[76vh] sm:max-h-[84vh] md:max-h-[88vh] lg:max-h-[94vh] object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.32)] responsive-house-transparent"
                    style={{
                      transform: `translateX(25%) scale(2.0)`
                    }}
                  />
                ) : (
                  <div className="w-[50%] h-[71vh] sm:h-[78vh] md:h-[82vh] lg:h-[88vh] xl:h-[91vh] rounded-[2.2rem] md:rounded-[2.8rem] overflow-hidden translate-x-[25%] relative shadow-2xl responsive-house-height">
                    <img
                      src={HOUSES[splittingData.houseIndex].url}
                      referrerPolicy="no-referrer"
                      alt="splitting left rect"
                      className="w-full h-full object-cover rounded-[2.5rem] md:rounded-[3.2rem]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none rounded-[2.5rem] md:rounded-[3.2rem]" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Split Right Panel (50% to 100%) */}
            <motion.div
              key={`split-right-${splittingData.id}`}
              initial={{ x: 0, rotate: 0, opacity: 1 }}
              animate={{
                x: "140%",
                rotate: 12,
                opacity: 0,
              }}
              transition={{ duration: 1.15, ease: [0.19, 1, 0.22, 1] }}
              className="absolute right-0 w-1/2 h-full overflow-hidden flex items-center justify-start"
            >
              <div className="w-[200%] h-full flex items-center justify-center pl-[50%] select-none">
                {HOUSES[splittingData.houseIndex].isTransparent ? (
                  <img
                    src={HOUSES[splittingData.houseIndex].url}
                    referrerPolicy="no-referrer"
                    alt="splitting right"
                    className="w-full max-h-[76vh] sm:max-h-[84vh] md:max-h-[88vh] lg:max-h-[94vh] object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.32)] responsive-house-transparent"
                    style={{
                      transform: `translateX(-25%) scale(2.0)`
                    }}
                  />
                ) : (
                  <div className="w-[50%] h-[71vh] sm:h-[78vh] md:h-[82vh] lg:h-[88vh] xl:h-[91vh] rounded-[2.2rem] md:rounded-[2.8rem] overflow-hidden -translate-x-[25%] relative shadow-2xl responsive-house-height">
                    <img
                      src={HOUSES[splittingData.houseIndex].url}
                      referrerPolicy="no-referrer"
                      alt="splitting right rect"
                      className="w-full h-full object-cover rounded-[2.5rem] md:rounded-[3.2rem]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none rounded-[2.5rem] md:rounded-[3.2rem]" />
                  </div>
                )}
              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
