import { useEffect } from 'react';
import CosmicNavbar from './components/CosmicNavbar';
import IntroSection from './components/IntroSection';
import BornSection from './components/BornSection';
import SchoolSection from './components/SchoolSection';
import PersonalitySection from './components/PersonalitySection';
import FutureSection from './components/FutureSection';
import PlanetCursor from './components/PlanetCursor';

export default function App() {
  // Trigger general page visual telemetry logs on load for NASA/Apple premium immersion
  useEffect(() => {
    console.log("%cSUBIN.ORBIT SYSTEM INITIALIZED", "color: #0ea5e9; font-weight: bold; font-size: 14px;");
    console.log("%cSYSTEM: All trajectory paths secured. Frame rate synchronized.", "color: #8b5cf6;");
  }, []);

  const handleEnterLaunch = () => {
    const el = document.getElementById('born');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="subin-cosmos-applet" className="relative min-h-screen bg-space-bg overflow-x-hidden text-zinc-100 selection:bg-earth-blue/30 selection:text-white">
      {/* Dynamic Planet Cursor */}
      <PlanetCursor />

      {/* Top Fixed Cosmic Navigation */}
      <CosmicNavbar />

      {/* Narrative Section Sequence */}
      <main id="orbit-main-content">
        {/* Intro Hero Gate */}
        <IntroSection onEnterClicked={handleEnterLaunch} />

        {/* 1. Born Cosmic Zoom Stages */}
        <BornSection />

        {/* 2. Educational Orbit Chapters */}
        <SchoolSection />

        {/* 3. Five-starred Personality Constellation */}
        <PersonalitySection />

        {/* 4. Future Horisont Spheres & Philosophical Ending */}
        <FutureSection />
      </main>

      {/* Fixed Ambient Noise/Grain overlay so it looks highly premium & physical texture */}
      <div className="fixed inset-0 cosmic-grain pointer-events-none z-[99] opacity-[0.035]" />
    </div>
  );
}
