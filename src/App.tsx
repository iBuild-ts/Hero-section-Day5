/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { LUXURY_PROPERTIES } from "./data";
import { Property, TimeOfDay } from "./types";
import Navbar from "./components/Navbar";
import SkyHero from "./components/SkyHero";
import ConsultationForm from "./components/ConsultationForm";

export default function App() {
  const [activeProperty] = useState<Property>(LUXURY_PROPERTIES[0]);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("goldenHour");
  const [consultationOpen, setConsultationOpen] = useState(false);

  const handleOpenConsultation = () => {
    setConsultationOpen(true);
  };

  return (
    <div className="bg-slate-950 min-h-screen text-white selection:bg-amber-400 selection:text-black font-sans antialiased overflow-hidden w-full h-[100vh] h-[100dvh] relative">
      
      {/* Floating Header Navbar styled exactly according to the inspiration */}
      <Navbar 
        onOpenConsultation={handleOpenConsultation} 
        activeTimeOfDay={timeOfDay} 
        onTimeOfDayChange={setTimeOfDay} 
      />

      {/* Immersive 100vh Sky-Fall Hero Banner and interactive cockpit */}
      <SkyHero 
        timeOfDay={timeOfDay} 
        setTimeOfDay={setTimeOfDay}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Private secure registration modal ticket pass */}
      <ConsultationForm 
        isOpen={consultationOpen} 
        onClose={() => setConsultationOpen(false)} 
        propertyName="FIND Sanctuary"
      />

    </div>
  );
}
