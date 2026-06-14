import { motion } from 'motion/react';
import EarthGlobe3D from './EarthGlobe3D';
import { ArrowDown } from 'lucide-react';

interface IntroSectionProps {
  onEnterClicked: () => void;
}

export default function IntroSection({ onEnterClicked }: IntroSectionProps) {
  return (
    <section
      id="intro"
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-24 pb-12 px-6"
    >
      {/* 2-layer subtle starry parallax backdrop */}
      <div className="absolute inset-0 bg-[#000002] pointer-events-none z-0">
        <div className="absolute inset-0 star-field-bg-1 opacity-90"></div>
        <div className="absolute inset-0 star-field-bg-2 opacity-70"></div>
        
        {/* Swirling deep space nebulas and cosmic dust fields in elegant, clean slate blues (No purple/indigo) */}
        <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[80%] bg-gradient-to-tr from-sky-950/15 via-zinc-950/20 to-transparent rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-[10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-bl from-sky-900/10 via-zinc-950/10 to-transparent rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        <div className="absolute top-[30%] left-[25%] w-[500px] h-[500px] bg-sky-950/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-sky-950/10 rounded-full blur-[130px] pointer-events-none mix-blend-screen" />
        
        {/* Realistic Shooting stars with enhanced natural trajectories */}
        <div className="absolute top-10 right-20 w-16 h-[2.2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-shooting-1 pointer-events-none"></div>
        <div className="absolute top-44 right-1/3 w-20 h-[2.2px] bg-gradient-to-r from-transparent via-sky-200 to-transparent opacity-0 animate-shooting-2 pointer-events-none"></div>
        <div className="absolute top-1/3 right-12 w-24 h-[2.2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-shooting-3 pointer-events-none"></div>
        <div className="absolute bottom-1/4 left-1/4 w-28 h-[2.2px] bg-gradient-to-r from-transparent via-sky-100 to-transparent opacity-0 animate-shooting-4 pointer-events-none"></div>
        <div className="absolute top-24 left-1/3 w-22 h-[2.2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-shooting-5 pointer-events-none"></div>
        <div className="absolute bottom-1/3 right-1/4 w-26 h-[2.2px] bg-gradient-to-r from-transparent via-sky-150 to-transparent opacity-0 animate-shooting-6 pointer-events-none"></div>
        
        {/* Rich organic multi-layer twinkling stars */}
        <div className="absolute top-12 left-24 w-1.5 h-1.5 rounded-full bg-white opacity-65 twinkle-slow pointer-events-none filter blur-[0.2px]"></div>
        <div className="absolute top-[8%] left-[45%] w-1 h-1 rounded-full bg-white opacity-45 twinkle-mid pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/3 w-1 h-1 rounded-full bg-sky-100 opacity-55 twinkle-mid pointer-events-none"></div>
        <div className="absolute top-[28%] right-[15%] w-1.5 h-1.5 rounded-full bg-white opacity-60 twinkle-slow pointer-events-none filter blur-[0.2px]"></div>
        <div className="absolute bottom-40 right-1/4 w-1.5 h-1.5 rounded-full bg-white opacity-60 twinkle-fast pointer-events-none"></div>
        <div className="absolute bottom-[15%] right-[10%] w-1 h-1 rounded-full bg-sky-100 opacity-40 twinkle-mid pointer-events-none"></div>
        <div className="absolute top-1/2 right-20 w-1 h-1 rounded-full bg-white opacity-80 twinkle-slow pointer-events-none"></div>
        <div className="absolute top-[65%] left-[8%] w-1.5 h-1.5 rounded-full bg-white opacity-55 twinkle-fast pointer-events-none filter blur-[0.1px]"></div>
        <div className="absolute top-24 right-1/4 w-1.5 h-1.5 rounded-full bg-sky-200 opacity-50 twinkle-mid pointer-events-none"></div>
        <div className="absolute bottom-20 left-1/5 w-1 h-1 rounded-full bg-white opacity-70 twinkle-fast pointer-events-none"></div>
        <div className="absolute bottom-[35%] left-[40%] w-1 h-1 rounded-full bg-white opacity-45 twinkle-slow pointer-events-none"></div>
        <div className="absolute top-[18%] left-[75%] w-1 h-1 rounded-full bg-white opacity-55 twinkle-mid pointer-events-none"></div>
        <div className="absolute bottom-[48%] right-[48%] w-1.5 h-1.5 rounded-full bg-white opacity-50 twinkle-fast pointer-events-none"></div>
        
        {/* Additional luxurious realistic twinkling starry layers */}
        <div className="absolute top-[5%] left-[85%] w-1.5 h-1.5 rounded-full bg-white opacity-80 twinkle-sparkle pointer-events-none filter blur-[0.2px]"></div>
        <div className="absolute top-[22%] left-[18%] w-1 h-1 rounded-full bg-sky-200 opacity-60 twinkle-sparkle-fast pointer-events-none"></div>
        <div className="absolute top-[45%] left-[65%] w-1.5 h-1.5 rounded-full bg-white opacity-[0.75] twinkle-shimmer pointer-events-none filter blur-[0.1px]"></div>
        <div className="absolute top-[60%] right-[32%] w-1.2 h-1.2 rounded-full bg-white opacity-65 twinkle-sparkle pointer-events-none"></div>
        <div className="absolute top-[75%] left-[22%] w-1 h-1 rounded-full bg-white opacity-55 twinkle-sparkle-fast pointer-events-none"></div>
        <div className="absolute bottom-[28%] right-[8%] w-1.5 h-1.5 rounded-full bg-sky-100 opacity-70 twinkle-shimmer pointer-events-none filter blur-[0.2px]"></div>
        <div className="absolute bottom-[5%] left-[12%] w-1 h-1 rounded-full bg-white opacity-50 twinkle-sparkle pointer-events-none"></div>
        <div className="absolute bottom-[38%] left-[75%] w-1 h-1 rounded-full bg-white opacity-60 twinkle-sparkle-fast pointer-events-none"></div>
        <div className="absolute top-[15%] left-[3%] w-1 h-1 rounded-full bg-white opacity-45 twinkle-shimmer pointer-events-none"></div>
        <div className="absolute bottom-[48%] left-[5%] w-1.5 h-1.5 rounded-full bg-sky-100 opacity-[0.65] twinkle-sparkle pointer-events-none filter blur-[0.1px]"></div>
        <div className="absolute top-[82%] right-[18%] w-1 h-1 rounded-full bg-white opacity-65 twinkle-sparkle-fast pointer-events-none"></div>
        <div className="absolute top-[52%] left-[88%] w-1 h-1 rounded-full bg-sky-200 opacity-55 twinkle-shimmer pointer-events-none"></div>
        <div className="absolute bottom-[18%] right-[45%] w-1.5 h-1.5 rounded-full bg-white opacity-75 twinkle-sparkle pointer-events-none filter blur-[0.15px]"></div>
        <div className="absolute top-[38%] right-[22%] w-1 h-1 rounded-full bg-white opacity-50 twinkle-sparkle-fast pointer-events-none"></div>
        <div className="absolute bottom-[10%] left-[62%] w-1 h-1 rounded-full bg-white opacity-60 twinkle-shimmer pointer-events-none"></div>
        
        {/* Very soft realistic space back reflection (no neon glare) */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-sky-950/10 blur-[140px] pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-5xl w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 mt-4">
        
        {/* Left Side: Dramatic Typography */}
        <motion.div 
          className="flex flex-col items-center lg:items-start text-center lg:text-left flex-1"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* Monumentally large 3D premium heading 'MY STORY' with elegant back reflection */}
          <div className="relative mb-6 select-none group flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Elegant back-light reflex (Subtle pale yellow-white atmospheric halo - 8% opacity) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-yellow-100/[0.08] rounded-full blur-[110px] pointer-events-none mix-blend-screen" />
            
            {/* Clean space dust layers in elegant blues */}
            <div className="absolute -inset-40 pointer-events-none mix-blend-screen opacity-55 z-0 overflow-hidden">
              <div className="absolute top-[10%] right-[15%] w-[450px] h-[450px] rounded-full bg-sky-955/20 blur-[100px]" />
              <div className="absolute bottom-[13%] left-[10%] w-[500px] h-[500px] rounded-full bg-zinc-950/20 blur-[120px]" />
              <div className="absolute top-[40%] right-[35%] w-[320px] h-[320px] rounded-full bg-sky-950/15 blur-[90px]" />
            </div>

            {/* Very light, readable cosmic particle stream floating near text */}
            <div className="absolute inset-0 pointer-events-none mix-blend-screen overflow-hidden">
              <span className="absolute top-1/4 left-1/4 w-[1.5px] h-[1.5px] rounded-full bg-white/90 animate-pulse" />
              <span className="absolute bottom-1/3 right-1/4 w-[2px] h-[2px] rounded-full bg-sky-300/40 animate-pulse [animation-delay:1.8s]" />
              <span className="absolute top-2/3 left-1/3 w-[1.5px] h-[1.5px] rounded-full bg-sky-200/50 animate-pulse [animation-delay:0.9s]" />
              <span className="absolute top-6 right-1/4 w-[2px] h-[2px] rounded-full bg-white/40 animate-pulse [animation-delay:2.5s]" />
            </div>

            <div className="relative flex flex-col items-center lg:items-start leading-[0.78] tracking-[-0.06em] sm:tracking-[-0.07em] lg:tracking-[-0.09em] xl:tracking-[-0.11em] select-none text-center lg:text-left">
              {/* Line 1: MY */}
              <div className="relative">
                {/* Thin Elegant Outer Outline Line Behind */}
                <span 
                  className="absolute inset-0 z-0 text-[4.2rem] sm:text-[5.4rem] md:text-[6.8rem] lg:text-[7.6rem] xl:text-[8.5rem] font-supersized font-black text-transparent select-none uppercase pointer-events-none"
                  style={{
                    WebkitTextStroke: '1px rgba(255, 255, 255, 0.12)',
                    paintOrder: 'stroke fill'
                  }}
                >
                  MY
                </span>
                
                {/* Main Premium Pure White Title */}
                <h1 
                  className="relative z-10 text-[4.2rem] sm:text-[5.4rem] md:text-[6.8rem] lg:text-[7.6rem] xl:text-[8.5rem] font-supersized font-black text-white uppercase"
                  style={{
                    WebkitTextStroke: '0.4px rgba(0, 0, 0, 0.35)',
                    paintOrder: 'stroke fill',
                    textShadow: `
                      0.5px 0.5px 0px rgba(255, 255, 255, 0.25),
                      1px 1px 0px rgba(0, 0, 0, 0.75),
                      2.5px 2.5px 0px rgba(0, 0, 0, 0.85),
                      4px 6px 14px rgba(0, 0, 0, 0.95),
                      0 0 20px rgba(254, 240, 138, 0.22),
                      0 0 35px rgba(254, 240, 138, 0.12),
                      0 0 50px rgba(255, 255, 255, 0.08)
                    `
                  }}
                >
                  MY
                </h1>
              </div>

              {/* Line 2: STORY */}
              <div className="relative -mt-1 sm:-mt-2 lg:-mt-3">
                {/* Thin Elegant Outer Outline Line Behind */}
                <span 
                  className="absolute inset-0 z-0 text-[4.2rem] sm:text-[5.4rem] md:text-[6.8rem] lg:text-[7.6rem] xl:text-[8.5rem] font-supersized font-black text-transparent select-none uppercase pointer-events-none"
                  style={{
                    WebkitTextStroke: '1px rgba(255, 255, 255, 0.12)',
                    paintOrder: 'stroke fill'
                  }}
                >
                  STORY
                </span>
                
                {/* Main Premium Pure White Title */}
                <h1 
                  className="relative z-10 text-[4.2rem] sm:text-[5.4rem] md:text-[6.8rem] lg:text-[7.6rem] xl:text-[8.5rem] font-supersized font-black text-white uppercase"
                  style={{
                    WebkitTextStroke: '0.4px rgba(0, 0, 0, 0.35)',
                    paintOrder: 'stroke fill',
                    textShadow: `
                      0.5px 0.5px 0px rgba(255, 255, 255, 0.25),
                      1px 1px 0px rgba(0, 0, 0, 0.75),
                      2.5px 2.5px 0px rgba(0, 0, 0, 0.85),
                      4px 6px 14px rgba(0, 0, 0, 0.95),
                      0 0 20px rgba(254, 240, 138, 0.22),
                      0 0 35px rgba(254, 240, 138, 0.12),
                      0 0 50px rgba(255, 255, 255, 0.08)
                    `
                  }}
                >
                  STORY
                </h1>
              </div>
            </div>
          </div>

          {/* Subtitle with highly refined geometric font and brightened visibility */}
          <span 
            className="mt-6 font-display text-base sm:text-lg font-semibold text-zinc-100 tracking-[0.06em] leading-relaxed max-w-sm"
            style={{
              textShadow: '0 0 10px rgba(255,255,255,0.1)'
            }}
          >
            무한한 세계 안에
            <br />
            나라는 존재가 탄생하다.
          </span>

          {/* Obsidian interactive trigger button */}
          <div className="mt-8">
            <button
              onClick={onEnterClicked}
              className="group relative px-9 py-4 bg-zinc-950 border border-zinc-800 hover:border-zinc-500 text-white font-display font-black text-xs tracking-[0.3em] uppercase rounded-lg overflow-hidden transition-all duration-300 shadow-2xl hover:shadow-[0_0_25px_rgba(14,165,233,0.22)] cursor-pointer"
            >
              {/* Button atmospheric background glow */}
              <span className="absolute -inset-x-12 -top-12 h-6 w-[200px] bg-gradient-to-r from-transparent via-earth-blue/20 to-transparent rotate-45 transform group-hover:translate-x-[400px] transition-transform duration-1000 ease-out"></span>
              
              <span className="relative z-10 flex items-center justify-center gap-3 text-white font-extrabold">
                TAB THIS
                <ArrowDown className="w-4 h-4 text-zinc-300 group-hover:translate-y-1 transition-transform group-hover:text-earth-blue" />
              </span>
            </button>
          </div>
        </motion.div>

        {/* Right Side: High Fidelity 3D Interactive Planet */}
        <motion.div
          className="flex-1 flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
        >
          <div className="relative">
            {/* Fine circular orbital coordinates rings */}
            <div className="absolute inset-0 rounded-full border border-zinc-900/40 scale-110 pointer-events-none border-dashed animate-[spin_200s_linear_infinite]"></div>
            <div className="absolute inset-0 rounded-full border border-zinc-900/20 scale-125 pointer-events-none border-dotted"></div>
            
            {/* Solid Earth Component */}
            <EarthGlobe3D size={340} interactive={true} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
