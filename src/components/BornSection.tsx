import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BornStage } from '../types';
import { Telescope, Globe, MapPin, Compass, Eye } from 'lucide-react';

export default function BornSection() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);

  const stages: BornStage[] = [
    {
      id: 1,
      title: '깊은 우주 (Deep Space)',
      subtitle: '공간과 시간이 정의되지 않은 흑색평면',
      description: '우주의 최초 상태인 정의되지 않고 경계가 없는 암흑 속',
      coordinates: '',
      depth: '탄생의 첫 단계',
      visualSnippet: 'EMPTY_VOID'
    },
    {
      id: 2,
      title: '은하와 태양계 (Galaxies & Solar Sys)',
      subtitle: '푸르고 고요한 천체의 집합',
      description: '수십억 개의 수소 가스와 먼지, 무한한 행성들',
      coordinates: '',
      depth: '탄생의 두 번째 단계',
      visualSnippet: 'MILKY_WAY'
    },
    {
      id: 3,
      title: '행성 지구 (Planet Earth)',
      subtitle: '생명들이 존재하는 행성',
      description: '끊임없는 지구 표면 위에 수많은 생명이 탄생',
      coordinates: '',
      depth: '탄생의 세 번째 단계',
      visualSnippet: 'BLUE_ORB'
    },
    {
      id: 4,
      title: '대한민국 (South Korea)',
      subtitle: '동아시아, 찬란한 불빛이 반짝이는 나라',
      description: '탄생이 시작된 지점이자 살아가는 땅',
      coordinates: '',
      depth: '탄생이 시작되는 단계',
      visualSnippet: 'PENINSULA'
    },
    {
      id: 5,
      title: '경기도 남양주시 덕소 (Deokso, Namyangju)',
      subtitle: '남양주시의 작은 동네에서 탄생하다',
      description: '우주의 끝에서 뻗어 나온 여정의 종착점.\n작은 마을에서 한 사람의 찬란한 우주가 시작됩니다.',
      coordinates: '',
      depth: '내가 태어난 순간',
      visualSnippet: 'DEOKSO_SYS'
    }
  ];

  // Helper icons for navigational telemetry
  const getStageIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Telescope className="w-5 h-5 text-zinc-500" />;
      case 1: return <Compass className="w-5 h-5 text-zinc-400" />;
      case 2: return <Globe className="w-5 h-5 text-earth-blue" />;
      case 3: return <Compass className="w-5 h-5 text-zinc-300" />;
      case 4: return <MapPin className="w-5 h-5 text-earth-blue animate-bounce" />;
      default: return <Eye className="w-5 h-5 text-zinc-400" />;
    }
  };

  // Canvas Vector Telemetry Renderer - simulating high-end aviation vector screen
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let angle = 0;
    
    const renderVectorScope = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      // Dark space sweep background
      ctx.fillStyle = '#010103';
      ctx.fillRect(0, 0, w, h);

      // Fine oscilloscope background grid lines
      if (activeStage !== 0) {
        ctx.strokeStyle = 'rgba(63, 63, 70, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 20; i < w; i += 20) {
          ctx.moveTo(i, 0); ctx.lineTo(i, h);
          ctx.moveTo(0, i); ctx.lineTo(w, i);
        }
        ctx.stroke();

        // Outer targeting frame
        ctx.strokeStyle = 'rgba(113, 113, 122, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
      }

      // Rotating radar line
      angle += 0.015;

      switch (activeStage) {
        case 0: // Deep Space void setup
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          for (let i = 0; i < 18; i++) {
            const starAngle = angle * 0.1 + (i * 1.35);
            const dist = 25 + (i * 4.8);
            if (dist < 90) {
              const px = cx + Math.cos(starAngle) * dist;
              const py = cy + Math.sin(starAngle) * dist;
              ctx.beginPath();
              ctx.arc(px, py, i % 3 === 0 ? 1 : 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          break;

        case 1: // Spiral Galaxy layout
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle * 0.4);
          ctx.fillStyle = 'rgba(139, 92, 246, 0.6)';
          for (let i = 0; i < 180; i++) {
            const rotAngle = i * 0.12;
            const dist = i * 0.65;
            const px = Math.cos(rotAngle) * dist;
            const py = Math.sin(rotAngle) * dist;
            ctx.fillRect(px, py, 1.5, 1.5);
            ctx.fillRect(-px, -py, 1.5, 1.5);
          }
          ctx.beginPath();
          ctx.arc(0, 0, 6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.fill();
          ctx.restore();
          break;

        case 2: // Planet Earth Wireframe Globe
          // Primary large planet
          ctx.strokeStyle = 'rgba(14, 165, 233, 0.7)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(cx - 18, cy + 12, 32, 0, Math.PI * 2);
          ctx.stroke();
          
          // Outer atmospheric ring
          ctx.strokeStyle = 'rgba(14, 165, 233, 0.3)';
          ctx.beginPath();
          ctx.ellipse(cx - 18, cy + 12, 45, 8, -Math.PI / 6, 0, Math.PI * 2);
          ctx.stroke();

          // Secondary orbiting planet
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.6)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx + 34, cy - 22, 16, 0, Math.PI * 2);
          ctx.stroke();
          
          // Third tiny satellite planet
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(cx + 10, cy - 42, 6, 0, Math.PI * 2);
          ctx.stroke();

          // Faint orbits links
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.beginPath();
          ctx.arc(cx, cy, 70, 0, Math.PI * 2);
          ctx.stroke();
          break;

        case 3: // Korea peninsula map simulation
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.strokeRect(cx - 50, cy - 60, 100, 120);

          ctx.fillStyle = 'rgba(14, 165, 233, 0.15)';
          ctx.strokeStyle = 'rgba(14, 165, 233, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx - 10, cy - 45);
          ctx.lineTo(cx + 25, cy - 40);
          ctx.lineTo(cx + 20, cy - 10);
          ctx.lineTo(cx + 15, cy + 25);
          ctx.lineTo(cx - 5, cy + 30);
          ctx.lineTo(cx - 15, cy + 5);
          ctx.lineTo(cx - 12, cy - 25);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx - 8, cy - 10, 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
          ctx.fill();
          break;

        case 4: // Deokso river loop local topographic radar
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.35)';
          const rRadarMax = 70;
          
          for (let rFactor = 1; rFactor <= 3; rFactor++) {
            ctx.beginPath();
            ctx.arc(cx, cy, (rRadarMax / 3) * rFactor, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.strokeStyle = 'rgba(139, 92, 246, 0.6)';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(angle) * rRadarMax, cy + Math.sin(angle) * rRadarMax);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(14, 165, 233, 0.5)';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(cx - 60, cy + 25);
          ctx.bezierCurveTo(cx - 20, cy + 25, cx - 10, cy - 15, cx + 15, cy - 5);
          ctx.bezierCurveTo(cx + 35, cy + 5, cx + 50, cy - 20, cx + 60, cy - 30);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx + 10, cy - 8, 4 + Math.sin(angle * 4) * 2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(139, 92, 246, 0.8)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = '#fff';
          ctx.stroke();
          break;
      }

      animationFrameId.current = requestAnimationFrame(renderVectorScope);
    };

    renderVectorScope();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [activeStage]);

  return (
    <section
      id="born"
      className="relative min-h-screen flex flex-col justify-center py-24 px-6 border-b border-zinc-900/60"
    >
      <div className="absolute inset-0 bg-transparent pointer-events-none z-0">
        <div className="absolute inset-0 star-field-bg-1 opacity-70"></div>
        <div className="absolute inset-0 star-field-bg-2 opacity-50"></div>
        
        {/* Swirling deep space nebulas matching Intro */}
        <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-gradient-to-tr from-sky-950/10 via-zinc-950/20 to-transparent rounded-full blur-[140px]" />
        
        {/* Organic sparkling star layer */}
        <div className="absolute top-[5%] left-[15%] w-1 h-1 rounded-full bg-white opacity-60 twinkle-sparkle" />
        <div className="absolute top-[12%] right-[25%] w-1.5 h-1.5 rounded-full bg-white opacity-70 twinkle-shimmer filter blur-[0.2px]" />
        <div className="absolute top-[35%] left-[8%] w-1 h-1 rounded-full bg-sky-100 opacity-55 twinkle-sparkle-fast" />
        <div className="absolute top-[48%] right-[15%] w-1.5 h-1.5 rounded-full bg-white opacity-[0.65] twinkle-sparkle filter blur-[0.1px]" />
        <div className="absolute top-[65%] left-[32%] w-1.2 h-1.2 rounded-full bg-white opacity-60 twinkle-shimmer" />
        <div className="absolute bottom-[20%] right-[38%] w-1 h-1 rounded-full bg-white opacity-50 twinkle-sparkle-fast" />
        <div className="absolute bottom-[8%] left-[25%] w-1.5 h-1.5 rounded-full bg-sky-200 opacity-[0.70] twinkle-sparkle filter blur-[0.15px]" />
        <div className="absolute bottom-[32%] left-[85%] w-1 h-1 rounded-full bg-white opacity-45 twinkle-shimmer" />
        <div className="absolute top-[85%] right-[12%] w-1 h-1 rounded-full bg-white opacity-60 twinkle-sparkle-fast" />
        <div className="absolute top-[22%] left-[62%] w-1.5 h-1.5 rounded-full bg-white opacity-[0.65] twinkle-sparkle filter blur-[0.1px]" />
        <div className="absolute bottom-[45%] right-[8%] w-1 h-1 rounded-full bg-sky-100 opacity-[0.55] twinkle-shimmer" />
        <div className="absolute top-[55%] left-[48%] w-1 h-1 rounded-full bg-white opacity-50 twinkle-sparkle-fast" />
        <div className="absolute bottom-[15%] left-[5%] w-1.5 h-1.5 rounded-full bg-white opacity-[0.75] twinkle-sparkle filter blur-[0.2px]" />
        
        <div className="absolute top-1/2 left-10 w-[450px] h-[450px] rounded-full bg-earth-blue/5 blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Section Title Header */}
        <div className="flex flex-col mb-12">
          <span className="font-display font-bold text-xs tracking-[0.3em] text-earth-blue uppercase mb-2">CHAPTER 01</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-none">
            탄생 <span className="text-zinc-650 font-semibold font-satoshi text-2xl sm:text-3xl lg:text-4xl">| BORN</span>
          </h2>
          <div className="mt-3 text-zinc-300 font-display font-semibold text-base sm:text-lg tracking-wide">
            모든 별에게는 시작이 있다. <span className="text-zinc-550 font-sans italic text-xs ml-2 font-normal">— Every star has a beginning.</span>
          </div>
        </div>

        {/* Big Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
          
          {/* Left Side: Telescope vector coordinate monitor */}
          <div className="lg:col-span-5 flex flex-col justify-center bg-zinc-950/40 border border-zinc-900/65 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
            <div className="flex justify-center items-center my-6">
              <canvas
                ref={canvasRef}
                width={200}
                height={200}
                className="rounded-xl border border-zinc-900/80 bg-zinc-950/80 shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
              />
            </div>

            {/* Stage Selector Grid Tabs */}
            <div className="flex flex-col gap-2.5 mt-4">
              {stages.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(idx)}
                    className={`flex items-center justify-between text-left p-2.5 rounded-lg border transition-all duration-300 ${
                      isActive 
                        ? 'bg-zinc-900/60 border-zinc-800 text-white shadow-lg space-glow-blue' 
                        : 'bg-zinc-950/10 border-transparent hover:bg-zinc-900/20 text-zinc-500 hover:text-zinc-350'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-zinc-600">0{stage.id}</span>
                      <span className="font-display font-medium text-xs tracking-wide">{stage.title.split(' (')[0]}</span>
                    </div>
                    <div>{getStageIcon(idx)}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Rich Text Storyteller */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-zinc-950/20 border border-zinc-900/50 rounded-2xl p-8 relative overflow-hidden">
            {/* Main Stage Text Card with transition */}
            <div className="my-auto">
              <div className="h-44">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col"
                  >
                    {stages[activeStage].depth && (
                      <span className="font-mono text-xs text-earth-blue tracking-widest uppercase mb-1">
                        {stages[activeStage].depth}
                      </span>
                    )}
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                      {stages[activeStage].title}
                    </h3>
                    <h4 className="text-sm font-semibold text-zinc-400 mt-1 mb-4 italic">
                      "{stages[activeStage].subtitle}"
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed font-sans max-w-xl whitespace-pre-line">
                      {stages[activeStage].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Progress Stepper Bar HUD */}
              <div className="grid grid-cols-5 gap-2.5 mt-12 pt-6 border-t border-zinc-900/60">
                {stages.map((_, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    <div 
                      onClick={() => setActiveStage(idx)}
                      className={`h-1 cursor-pointer transition-all duration-300 rounded-full ${
                        idx <= activeStage 
                          ? 'bg-earth-blue shadow-[0_0_10px_rgba(14,165,233,0.6)]' 
                          : 'bg-zinc-900'
                      }`}
                    />
                    <span className={`font-display font-black text-xs text-center transition-all ${
                      idx === activeStage 
                        ? 'text-earth-blue drop-shadow-[0_0_8px_rgba(14,165,233,0.45)] scale-105 font-black' 
                        : 'text-zinc-600 hover:text-zinc-400'
                    }`}>
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
