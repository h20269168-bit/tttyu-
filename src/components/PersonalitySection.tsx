import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PersonalityTrait } from '../types';
import { Sparkles, Trophy, Flame, Eye, Compass, BookOpen } from 'lucide-react';

export default function PersonalitySection() {
  const [selectedTrait, setSelectedTrait] = useState<string>('responsibility');
  const [burstKey, setBurstKey] = useState<number>(0);

  useEffect(() => {
    setBurstKey(prev => prev + 1);
  }, [selectedTrait]);

  const traits: PersonalityTrait[] = [
    {
      id: 'responsibility',
      title: '책임감 (Responsibility)',
      concept: '맡은 일은 끝까지',
      description: '예기치 못한 상황에 가로막히더라도,\n\n나에게 부여된 일만큼은 끝까지 마무리합니다.',
      starPosition: { x: 50, y: 12 } // Apex/Crown Star
    },
    {
      id: 'challenge',
      title: '도전 (Challenge)',
      concept: '내가 직접 경험합니다',
      description: '새로운 것에 자주 도전하며\n\n나만의 영역을 키워나갑니다.',
      starPosition: { x: 88, y: 38 } // East wing star
    },
    {
      id: 'curiosity',
      title: '호기심 (Curiosity)',
      concept: '모든 것은 내 두 눈으로',
      description: '새로운 것을 보면 그냥 지나치지 못합니다.\n\n직접 보고, 해보고, 경험하면서 스스로 답을 찾아가는 것을 좋아합니다.',
      starPosition: { x: 12, y: 38 } // West wing star
    },
    {
      id: 'thought',
      title: '생각 (Contemplation)',
      concept: '끊임없는 사고 회로',
      description: '가볍게 판단하기보다 내면의 수많은 고민 끝에 결론을 내리며,\n\n생각이 깊은 만큼 더 나은 방향을 고민합니다.',
      starPosition: { x: 26, y: 82 } // Southwest tail star
    },
    {
      id: 'persistence',
      title: '끈기 (Persistence)',
      concept: '포기하지 않는 마음',
      description: '결과가 바로 보이지 않더라도\n\n꾸준히 이어가며 끝을 봅니다.',
      starPosition: { x: 74, y: 82 } // Southeast tail star
    }
  ];

  const activeTrait = traits.find((t) => t.id === selectedTrait) || traits[0];

  const getTraitIcon = (id: string, sizeClass = "w-5 h-5") => {
    switch (id) {
      case 'responsibility': return <Trophy className={`${sizeClass} text-amber-400`} />;
      case 'challenge': return <Flame className={`${sizeClass} text-rose-500`} />;
      case 'curiosity': return <Compass className={`${sizeClass} text-earth-blue`} />;
      case 'thought': return <BookOpen className={`${sizeClass} text-sky-400`} />;
      case 'persistence': return <Sparkles className={`${sizeClass} text-sky-400`} />;
      default: return <Sparkles className={`${sizeClass} text-zinc-400`} />;
    }
  };

  return (
    <section
      id="personality"
      className="relative min-h-screen flex flex-col justify-center py-24 px-6 border-b border-zinc-900/60"
    >
      {/* 2-layer background star map with enhanced density and nebulas */}
      <div className="absolute inset-0 bg-transparent pointer-events-none z-0">
        <div className="absolute inset-0 star-field-bg-1 opacity-75"></div>
        <div className="absolute inset-0 star-field-bg-2 opacity-50"></div>
        
        {/* Deep space nebula matching Intro */}
        <div className="absolute top-[20%] left-[10%] w-[550px] h-[550px] bg-gradient-to-tr from-sky-950/10 via-zinc-950/15 to-transparent rounded-full blur-[140px]" />
        
        {/* Organic twinkling stardust layer */}
        <div className="absolute top-[8%] left-[8%] w-1.5 h-1.5 rounded-full bg-white opacity-70 twinkle-sparkle filter blur-[0.1px]" />
        <div className="absolute top-[18%] right-[12%] w-1 h-1 rounded-full bg-sky-200 opacity-60 twinkle-sparkle-fast" />
        <div className="absolute top-[38%] left-[75%] w-1.5 h-1.5 rounded-full bg-white opacity-[0.65] twinkle-shimmer filter blur-[0.2px]" />
        <div className="absolute top-[62%] right-[28%] w-1.2 h-1.2 rounded-full bg-white opacity-60 twinkle-sparkle" />
        <div className="absolute top-[85%] left-[24%] w-1 h-1 rounded-full bg-white opacity-55 twinkle-sparkle-fast" />
        <div className="absolute bottom-[28%] right-[5%] w-1.5 h-1.5 rounded-full bg-sky-100 opacity-70 twinkle-shimmer filter blur-[0.15px]" />
        <div className="absolute bottom-[6%] left-[10%] w-1 h-1 rounded-full bg-white opacity-50 twinkle-sparkle" />
        <div className="absolute bottom-[35%] left-[72%] w-1 h-1 rounded-full bg-white opacity-60 twinkle-sparkle-fast" />
        <div className="absolute top-[14%] left-[45%] w-1 h-1 rounded-full bg-white opacity-45 twinkle-shimmer" />
        <div className="absolute bottom-[52%] left-[3%] w-1.5 h-1.5 rounded-full bg-sky-100 opacity-[0.65] twinkle-sparkle filter blur-[0.1px]" />
        <div className="absolute top-[75%] right-[15%] w-1 h-1 rounded-full bg-white opacity-65 twinkle-sparkle-fast" />
        <div className="absolute top-[48%] left-[82%] w-1 h-1 rounded-full bg-sky-200 opacity-55 twinkle-shimmer" />
        <div className="absolute bottom-[16%] right-[42%] w-1.5 h-1.5 rounded-full bg-white opacity-75 twinkle-sparkle filter blur-[0.15px]" />
        <div className="absolute top-[28%] right-[48%] w-1 h-1 rounded-full bg-white opacity-50 twinkle-sparkle-fast" />
        <div className="absolute bottom-[10%] left-[58%] w-1 h-1 rounded-full bg-white opacity-65 twinkle-shimmer" />

        {/* Subtle radial space grids */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-zinc-900/15 pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-zinc-900/10 pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Header Title */}
        <div className="flex flex-col mb-12">
          <span className="font-display font-bold text-xs tracking-[0.3em] text-earth-blue uppercase mb-2">CHAPTER 03</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-none">
            나의 다섯 가지 특성 <span className="text-zinc-650 font-semibold font-satoshi text-2xl sm:text-3xl lg:text-4xl">| PERSONALITY</span>
          </h2>
          <div className="mt-3 text-zinc-300 font-display font-semibold text-base sm:text-lg tracking-wide">
            고뇌하고 결심하고 끊임없이 도전하는{' '}
            <span className="text-zinc-550 font-sans italic text-xs ml-2 font-normal">— 장수빈이라는 존재를 표현하는 다섯 가지 기질의 별자리.</span>
          </div>
        </div>

        {/* Constellation Dashboard layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Interactive Celestial Vector Constellation Graphic */}
          <div className="lg:col-span-6 flex flex-col justify-center items-center bg-zinc-950/35 border border-zinc-900/50 rounded-2xl p-8 backdrop-blur-md min-h-[400px] relative overflow-hidden">
            
            {/* Constellation Canvas using SVG for high-end fidelity and precision responsive lines */}
            <div className="relative w-full max-w-[360px] aspect-square">
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full p-6 text-zinc-750"
              >
                <defs>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <radialGradient id="starHaloGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="30%" stopColor="#fef3c7" stopOpacity="0.65" />
                    <stop offset="70%" stopColor="#fef3c7" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="activeNodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.60" />
                    <stop offset="42%" stopColor="#fef3c7" stopOpacity="0.30" />
                    <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Constellation Links connecting stars in astronomical orbits */}
                <line x1="50" y1="12" x2="88" y2="38" stroke="rgba(14, 165, 233, 0.25)" strokeWidth="0.5" />
                <line x1="50" y1="12" x2="12" y2="38" stroke="rgba(14, 165, 233, 0.25)" strokeWidth="0.5" />
                
                <line x1="12" y1="38" x2="26" y2="82" stroke="rgba(14, 165, 233, 0.25)" strokeWidth="0.5" />
                <line x1="88" y1="38" x2="74" y2="82" stroke="rgba(14, 165, 233, 0.25)" strokeWidth="0.5" />
                
                <line x1="26" y1="82" x2="74" y2="82" stroke="rgba(139, 92, 246, 0.25)" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
                
                <line x1="50" y1="12" x2="26" y2="82" stroke="rgba(113, 113, 122, 0.15)" strokeWidth="0.3" />
                <line x1="50" y1="12" x2="74" y2="82" stroke="rgba(113, 113, 122, 0.15)" strokeWidth="0.3" />
                <line x1="12" y1="38" x2="88" y2="38" stroke="rgba(113, 113, 122, 0.15)" strokeWidth="0.3" />

                {/* Highlight active vector routing line with residual quiet warm celestial glow */}
                {traits.map((t, idx) => {
                  if (t.id === selectedTrait) {
                    return (
                      <g key={'active-line-' + idx}>
                        <circle cx={t.starPosition.x} cy={t.starPosition.y} r="11" fill="url(#activeNodeGlow)" className="animate-pulse" style={{ animationDuration: '3.6s' }} />
                        <circle cx={t.starPosition.x} cy={t.starPosition.y} r="5.5" fill="none" stroke="rgba(254, 243, 199, 0.35)" strokeWidth="0.45" />
                      </g>
                    );
                  }
                  return null;
                })}

                {/* Constellation Star Burst Particles */}
                {traits.map((t) => {
                  if (t.id !== selectedTrait) return null;
                  return (
                    <g key={`burst-${t.id}-${burstKey}`} transform={`translate(${t.starPosition.x}, ${t.starPosition.y})`} className="pointer-events-none">
                      <circle 
                        cx="0" 
                        cy="0" 
                        r="0" 
                        fill="url(#starHaloGrad)" 
                        className="animate-star-flash"
                      />
                      {Array.from({ length: 18 }).map((_, i) => {
                        const angle = (i * 20) * (Math.PI / 180);
                        const randomDist = 14 + (i % 4) * 5;
                        const dx = Math.cos(angle) * randomDist;
                        const dy = Math.sin(angle) * randomDist;
                        const particleSize = 0.45 + (i % 3) * 0.35;
                        const delay = (i % 5) * 0.03;
                        const dur = 0.75 + (i % 3) * 0.15;
                        return (
                          <circle
                            key={i}
                            cx="0"
                            cy="0"
                            r={particleSize}
                            fill={i % 3 === 0 ? "#ffffff" : i % 3 === 1 ? "#fef3c7" : "#fde047"}
                            className="animate-star-dust"
                            style={{
                              ['--dx' as any]: `${dx}px`,
                              ['--dy' as any]: `${dy}px`,
                              animationDelay: `${delay}s`,
                              animationDuration: `${dur}s`,
                            }}
                          />
                        );
                      })}
                    </g>
                  );
                })}

                {/* Draw Individual interactive stars */}
                {traits.map((trait) => {
                  const isCurrent = trait.id === selectedTrait;
                  return (
                    <g 
                      key={trait.id}
                      className="cursor-pointer group"
                      onClick={() => setSelectedTrait(trait.id)}
                    >
                      <circle cx={trait.starPosition.x} cy={trait.starPosition.y} r="7" fill="transparent" />
                      
                      <circle 
                        cx={trait.starPosition.x} 
                        cy={trait.starPosition.y} 
                        r={isCurrent ? 2.5 : 1.5} 
                        fill={isCurrent ? "#f4f4f5" : "rgba(244, 244, 245, 0.6)"}
                        className="transition-all duration-300"
                      />
                      <circle 
                        cx={trait.starPosition.x} 
                        cy={trait.starPosition.y} 
                        r={isCurrent ? 5.5 : 3.5} 
                        fill="none" 
                        stroke={isCurrent ? '#0ea5e9' : 'rgba(113, 113, 122, 0.35)'}
                        strokeWidth={isCurrent ? 1 : 0.5}
                        className="transition-all duration-300 group-hover:stroke-earth-blue"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Float-labeled names right inside the stellar vector box */}
              {traits.map((trait) => {
                const isSelected = trait.id === selectedTrait;
                return (
                  <div
                    key={'label-' + trait.id}
                    onClick={() => setSelectedTrait(trait.id)}
                    className="absolute cursor-pointer transition-colors duration-300"
                    style={{
                      left: `${trait.starPosition.x}%`,
                      top: `${trait.starPosition.y}%`,
                      transform: 'translate(-50%, -170%)',
                    }}
                  >
                    <span className={`font-display text-[12.5px] sm:text-[13px] font-black tracking-widest whitespace-nowrap px-3 py-1 rounded border ${
                      isSelected 
                        ? 'bg-zinc-900 border-zinc-800 text-white shadow-md' 
                        : 'bg-zinc-950/60 border-transparent text-zinc-400 group-hover:text-zinc-200'
                    }`}>
                      {trait.title.split(' (')[0]}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Quick list selectors of traits for immediate scanning */}
            <div className="flex flex-wrap gap-2.5 justify-center mt-6">
              {traits.map((t) => {
                const isSelected = t.id === selectedTrait;
                return (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTrait(t.id)}
                    className={`px-4 py-2 rounded-lg border font-display text-[12.5px] sm:text-[13px] font-black tracking-widest transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-zinc-900 border-zinc-700 text-white shadow-xl scale-[1.03]' 
                        : 'bg-zinc-950/25 border-zinc-900/50 text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {t.title.split(' (')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Block: Selected Trait explanation holographic panel */}
          <div className="lg:col-span-6 flex flex-col justify-center min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTrait}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="bg-zinc-950/35 border border-zinc-900/50 rounded-2xl p-8 backdrop-blur-md relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-earth-blue/40 to-transparent"></div>

                <div>
                  <div className="flex items-center gap-3.5 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center justify-center shadow-lg">
                      {getTraitIcon(activeTrait.id, "w-5 h-5")}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-black text-white tracking-wide">
                        {activeTrait.title}
                      </h3>
                    </div>
                  </div>

                  {/* Poetic Core statement */}
                  <div className="font-display text-sm font-semibold text-earth-blue/90 mb-6 bg-earth-blue/4 border border-earth-blue/10 px-4 py-2 rounded-lg inline-block">
                    "{activeTrait.concept}"
                  </div>

                  {/* Body description */}
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-lg whitespace-pre-line">
                    {activeTrait.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
