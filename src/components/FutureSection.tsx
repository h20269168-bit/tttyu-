import { useMemo } from 'react';
import { motion } from 'motion/react';
import { FutureCareer } from '../types';
import { AreaChart, Brain, Shirt, Tv, Compass, ArrowUpRight } from 'lucide-react';

export default function FutureSection() {
  const careers: FutureCareer[] = [
    {
      id: 'marketing',
      title: '마케팅 기획자 (Marketing Planner)',
      description: '마케팅 이론과 실무 역량을 종합적으로 공부하여\n미래의 혁신 기업을 주도적으로 경영하기.',
      vision: '',
      iconName: 'marketing'
    },
    {
      id: 'analyst',
      title: '행동 분석가 (Behavior Analyst)',
      description: '인간의 사회적 심리와 행동을 탐구해\n사람들을 깊이 탐색하기.',
      vision: '',
      iconName: 'analyst'
    },
    {
      id: 'fashion',
      title: '패션 산업 기획 (Fashion Director)',
      description: '나만의 철학과 브랜딩을 바탕으로 패션 콘텐츠를 널리 소개하며,\n세련된 오프라인 가게를 주도적으로 기획하고 운영하기.',
      vision: '',
      iconName: 'fashion'
    },
    {
      id: 'media',
      title: '미디어 콘텐츠 제작 (Media Content Creator)',
      description: '미디어 전공을 공부하며\n가상과 실재가 통합된 완전히 새롭고 가치 있는 콘텐츠 문화를 창조해 나가기.',
      vision: '',
      iconName: 'media'
    }
  ];

  // Map career ids to elegant vector icons
  const getCareerIcon = (id: string) => {
    switch (id) {
      case 'marketing': return <AreaChart className="w-6 h-6 text-earth-blue" />;
      case 'analyst': return <Brain className="w-6 h-6 text-earth-blue" />;
      case 'fashion': return <Shirt className="w-6 h-6 text-emerald-400" />;
      case 'media': return <Tv className="w-6 h-6 text-rose-400" />;
      default: return <Compass className="w-6 h-6 text-zinc-400" />;
    }
  };

  const bgStars = useMemo(() => {
    const list = [];
    const styles = [
      'twinkle-slow',
      'twinkle-mid',
      'twinkle-fast',
      'twinkle-sparkle',
      'twinkle-sparkle-fast',
      'twinkle-shimmer'
    ];
    for (let i = 0; i < 220; i++) {
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      
      const randomType = Math.random();
      let sizeClass = 'w-[1px] h-[1px]';
      let glowClass = '';
      let opacity = 0.35 + Math.random() * 0.45;
      
      if (randomType > 0.88) {
        // Bright stars
        sizeClass = 'w-2 h-2 sm:w-[2.2px] sm:h-[2.2px]';
        glowClass = 'filter blur-[0.1px] shadow-[0_0_5px_rgba(255,255,255,0.85)]';
        opacity = 0.75 + Math.random() * 0.2;
      } else if (randomType > 0.65) {
        // Medium stars
        sizeClass = 'w-[1.5px] h-[1.5px]';
        opacity = 0.5 + Math.random() * 0.35;
      }
      
      const colorRoll = Math.random();
      let bgClass = 'bg-white';
      if (colorRoll > 0.85) {
        bgClass = 'bg-sky-200';
      } else if (colorRoll > 0.70) {
        bgClass = 'bg-amber-100';
      }
      
      const styleIndex = Math.floor(Math.random() * styles.length);
      const animClass = styles[styleIndex];
      const delay = (Math.random() * 8).toFixed(2) + 's';
      const duration = (3.5 + Math.random() * 5).toFixed(2) + 's';
      
      list.push({
        id: i,
        top: `${top.toFixed(2)}%`,
        left: `${left.toFixed(2)}%`,
        sizeClass,
        bgClass,
        glowClass,
        opacity,
        animClass,
        delay,
        duration
      });
    }
    return list;
  }, []);

  const bgShootingStars = useMemo(() => {
    return [
      { id: 1, top: '5%', left: '25%', delay: '0.4s', duration: '3.8s', className: 'animate-shooting-1' },
      { id: 2, top: '22%', left: '70%', delay: '1.8s', duration: '5.2s', className: 'animate-shooting-2' },
      { id: 3, top: '42%', left: '10%', delay: '3.1s', duration: '6.5s', className: 'animate-shooting-3' },
      { id: 4, top: '68%', left: '55%', delay: '0.9s', duration: '4.8s', className: 'animate-shooting-4' },
      { id: 5, top: '12%', left: '40%', delay: '2.2s', duration: '4.2s', className: 'animate-shooting-5' },
      { id: 6, top: '50%', left: '78%', delay: '4.5s', duration: '5.9s', className: 'animate-shooting-6' },
      { id: 7, top: '8%', left: '8%', delay: '2.7s', duration: '4.5s', className: 'animate-shooting-1' },
      { id: 8, top: '35%', left: '82%', delay: '1.2s', duration: '5.6s', className: 'animate-shooting-2' },
      { id: 9, top: '75%', left: '15%', delay: '3.9s', duration: '4.9s', className: 'animate-shooting-5' },
      { id: 10, top: '28%', left: '35%', delay: '0.1s', duration: '5.8s', className: 'animate-shooting-3' },
      { id: 11, top: '60%', left: '2%', delay: '1.5s', duration: '4.7s', className: 'animate-shooting-4' },
      { id: 12, top: '48%', left: '90%', delay: '3.3s', duration: '6.1s', className: 'animate-shooting-6' },
    ];
  }, []);

  return (
    <section
      id="future"
      className="relative min-h-[140vh] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-space-bg to-zinc-950 pb-16"
    >
      <div className="absolute inset-0 bg-[#000002] pointer-events-none z-0">
        <div className="absolute inset-0 star-field-bg-1 opacity-80"></div>
        <div className="absolute inset-0 star-field-bg-2 opacity-60"></div>
        
        {/* Swirling deep space nebulas and cosmic dust fields matching Intro */}
        <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[80%] bg-gradient-to-tr from-sky-950/10 via-zinc-950/15 to-transparent rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-[10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-bl from-sky-900/10 via-zinc-950/10 to-transparent rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        
        {/* Enhanced dynamic meteor shower shooting stars */}
        {bgShootingStars.map((ss) => (
          <div
            key={ss.id}
            style={{
              top: ss.top,
              left: ss.left,
              animationDelay: ss.delay,
              animationDuration: ss.duration
            }}
            className={`absolute w-24 h-[2.2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 pointer-events-none ${ss.className}`}
          />
        ))}
        
        {/* Highly dense celestial star field */}
        {bgStars.map((star) => (
          <div
            key={star.id}
            style={{
              top: star.top,
              left: star.left,
              opacity: star.opacity,
              animationDelay: star.delay,
              animationDuration: star.duration
            }}
            className={`absolute rounded-full pointer-events-none ${star.sizeClass} ${star.bgClass} ${star.glowClass} ${star.animClass}`}
          />
        ))}

        {/* Subtle bottom space glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-t from-earth-blue/5 via-sky-900/5 to-transparent blur-[150px] pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col justify-start pt-32 px-6 flex-grow pb-12">
        
        {/* Intro Header */}
        <div className="flex flex-col mb-16">
          <span className="font-display font-bold text-xs tracking-[0.3em] text-earth-blue uppercase mb-2">CHAPTER 04</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-none">
            팽창하는 미래 <span className="text-zinc-650 font-semibold font-satoshi text-2xl sm:text-3xl lg:text-4xl">| FUTURE</span>
          </h2>
          <div className="mt-3 text-zinc-350 font-display font-semibold text-base sm:text-lg tracking-wide">
            미래는 아직 만들어지는 중이다. <span className="text-zinc-550 font-sans italic text-xs ml-2 font-normal">— 현재 꿈꾸는 나의 네 가지 진로</span>
          </div>
        </div>

        {/* Career grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-32">
          {careers.map((career) => (
            <div
              key={career.id}
              className="p-6 bg-[#030305]/75 rounded-2xl flex flex-col justify-between group relative overflow-hidden future-card-glow"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/3 to-transparent rounded-bl-full pointer-events-none"></div>
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-md">
                    {getCareerIcon(career.id)}
                  </div>
                </div>

                <h3 className="text-lg font-display font-bold text-white tracking-wide mb-1 flex items-center gap-1.5 group-hover:text-glow-subtle transition-colors">
                  {career.title}
                </h3>

                <p className="font-sans text-xs text-zinc-400 leading-relaxed whitespace-pre-line">
                  {career.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Majestic Cinematic Epilogue - Using generous negative space & platinum borders */}
        <div className="border border-zinc-900/65 bg-zinc-950/20 rounded-2xl p-10 sm:p-16 md:p-20 backdrop-blur-md relative overflow-hidden w-full flex flex-col items-center">
          {/* Subtle horizontal grid lines */}
          <div className="absolute inset-0 cosmic-grain opacity-5 pointer-events-none"></div>

          <div className="relative z-10 w-full text-center flex flex-col items-center">
            
            {/* Holographic Compass element */}
            <div className="w-10 h-10 rounded-full border border-zinc-800/80 bg-zinc-900 flex items-center justify-center mb-8 rotate-12">
              <Compass className="w-5 h-5 text-earth-blue" />
            </div>

            {/* Ending Quote 1 */}
            <p className="font-display text-base sm:text-lg md:text-xl font-medium tracking-wide text-zinc-200 leading-relaxed mb-6">
              끊임없이 뻗어 나가는 우주와 은하처럼,
              <br />
              나의 미래 또한 계속 확장되고 있다.
            </p>

            {/* Expansive title with glow-subtle and twinkling styling */}
            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-display font-black tracking-widest text-glow-blue uppercase text-white animate-pulse">
              나의 우주는 아직도 팽창하고 확장한다
            </h3>

            {/* Dividing Line */}
            <div className="w-12 h-[1px] bg-zinc-800 my-8"></div>

            {/* Philosophical Refocus quote with strictly maintained 4-line layout and size protection */}
            <div className="font-sans text-xs sm:text-sm text-zinc-400 leading-loose max-w-4xl text-center flex flex-col items-center select-none">
              <p className="whitespace-nowrap text-[10px] min-[360px]:text-xs sm:text-sm md:text-base font-normal tracking-wide text-zinc-400">
                탄생한지 20년, 지금까지 꿋꿋이 버텨낸 배움과 도전의 길
              </p>
              <p className="whitespace-nowrap text-[10px] min-[360px]:text-xs sm:text-sm md:text-base font-normal tracking-wide text-zinc-400 mt-2">
                지금이 인생 전체의 <span className="text-[#f4f4f5] font-extrabold tracking-wide mx-0.5">3분의 1</span>인지,{' '}
                <span className="text-[#f4f4f5] font-extrabold tracking-wide mx-0.5">5분의 1</span>인지, 혹은{' '}
                <span className="text-[#f4f4f5] font-extrabold tracking-wide mx-0.5">10분의 1</span>인지 아직 알지 못하지만,
              </p>
              
              <div className="h-6 sm:h-8"></div> {/* Explicitly maintains 1 empty line gap */}
              
              <p className="whitespace-nowrap text-[10px] min-[360px]:text-xs sm:text-sm md:text-base font-medium tracking-wide text-zinc-300">
                한 가지 확실한 것은, 남아있는 무궁무진한 삶만큼은 마지막 날인 것처럼
              </p>
              <p className="whitespace-nowrap text-[10px] min-[360px]:text-xs sm:text-sm md:text-base font-medium tracking-wide text-zinc-300 mt-2">
                <span className="text-[#f4f4f5] font-extrabold tracking-wide mx-0.5">단 한 점의 후회도 없이 살아가는 것</span>이 나의 인생 목표이다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Website Full-width Premium Footer (Sufficient vertical margin, clean thin divider) */}
      <footer className="w-full mt-64 border-t border-zinc-900/60 bg-[#020204]/90 py-16 px-6 sm:px-8 relative z-20">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 items-start text-left">
          
          {/* PROJECT GROUP [좌측 정렬] */}
          <div className="flex flex-col items-start text-left">
            <span className="block text-[11px] sm:text-[11.5px] font-sans font-bold tracking-[0.22em] text-white uppercase mb-3">
              PROJECT
            </span>
            <span className="block text-[10.5px] sm:text-[11px] font-sans font-medium text-white/65 tracking-wide leading-relaxed">
              디지털인문예술입문 기말고사 포트폴리오 웹사이트
            </span>
          </div>

          {/* CONTACT GROUP [좌측 정렬] */}
          <div className="flex flex-col items-start text-left">
            <span className="block text-[11px] sm:text-[11.5px] font-sans font-bold tracking-[0.22em] text-white uppercase mb-3">
              CONTACT
            </span>
            <span className="block text-[10.5px] sm:text-[11px] font-sans font-medium text-white/65 tracking-wide leading-relaxed">
              Email Address -{' '}
              <a 
                href="mailto:h20269168@glab.hallym.ac.kr" 
                className="hover:text-sky-400 underline underline-offset-4 decoration-zinc-800 hover:decoration-sky-400 transition-colors duration-300"
              >
                h20269168@glab.hallym.ac.kr
              </a>
            </span>
          </div>
          
          {/* CREATOR GROUP [좌측 정렬] */}
          <div className="flex flex-col items-start text-left">
            <span className="block text-[11px] sm:text-[11.5px] font-sans font-bold tracking-[0.22em] text-white uppercase mb-3">
              CREATOR
            </span>
            <span className="block text-[10.5px] sm:text-[11px] font-sans font-medium text-white/65 tracking-wide leading-relaxed">
              장수빈 JANG SU BIN
            </span>
          </div>
          
        </div>
      </footer>
    </section>
  );
}
