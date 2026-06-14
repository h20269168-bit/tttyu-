import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SchoolChapter } from '../types';
import { GraduationCap, Award, Compass, Sparkles, Footprints, Flame, Layers } from 'lucide-react';

export default function SchoolSection() {
  const [activeTab, setActiveTab] = useState<string>('elementary');

  const chapters: SchoolChapter[] = [
    {
      id: 'elementary',
      type: 'Primary School',
      name: '월문초등학교',
      period: '2014~2019',
      title: '초등학교 입학 (2014)',
      description: '운동장은 끝없이 넓어 보였고,\n친구들과 뛰어다니는 것만으로도 행복했다.',
      accentColor: 'from-sky-600/10 via-zinc-900/10 to-transparent',
      details: [
        {
          title: '🏜️ 모래성 만들기',
          description: '모래를 손으로 만지고 뭉치며 이것저것 만드는 것을 좋아했다.\n해가 질 때까지 모래를 만지며 놀다 집에 돌아가곤 했다.',
          tag: 'MEMORIES'
        },
        {
          title: '🦖 공룡들과 함께',
          description: '공룡 책을 몇 번이고 펼쳐 보며 이름과 특징을 외우곤 했다.\n정말 공룡이 살았던 세상은 어땠을지 상상하는 것을 좋아했다.',
          tag: 'CURIOSITY'
        }
      ]
    },
    {
      id: 'middle',
      type: 'Middle School',
      name: '와부중학교',
      period: '2020~2023',
      title: '중학교 입학 (2020)',
      description: '새로운 경험을 통해 좋아하는 것과 잘하는 것을 찾아갔다.',
      accentColor: 'from-sky-700/10 via-zinc-900/10 to-transparent',
      details: [
        {
          title: '💃 예체능을 향한 관심',
          description: '댄스 동아리로 활동하며 차장과 부장을 도맡아 리더십을 키워가며 새로운 분야에 흥미를 가졌다.',
          tag: 'LEADERSHIP'
        },
        {
          title: '📚 진로에 대한 고민',
          description: '당시 예술고등학교 진학을 희망했지만, 많은 방황과 고심 끝에 예고 입시를 포기하고 다른 고등 진학을 선택했다.',
          tag: 'DECISION'
        }
      ]
    },
    {
      id: 'high',
      type: 'High School',
      name: '양업고등학교',
      period: '2024~2026',
      title: '고등학교 입학 (2024)',
      description: '넓은 세상을 바라보며 나아갔던 날들.',
      accentColor: 'from-sky-600/10 via-slate-800/10 to-transparent',
      details: [
        {
          title: '🗳️ 학생회 도전',
          description: '전교 학생들의 복지와 목소리를 대변하기 위해 처음으로 학생회에 도전,\n부장으로서 다양한 학내 구성원들과 의견을 조율하며 리더십을 넓혀갔다.',
          tag: 'CHALLENGE'
        },
        {
          title: '🎸 동아리 활동',
          description: '중학교 시절 발견한 관심사를 바탕으로 다양한 활동에 도전했다.\n\n밴드부와 댄스부, 방송부 활동을 하며\n음악과 공연, 영상 제작까지 여러 경험을 쌓아 나갔다.',
          tag: 'CREATIVE'
        },
        {
          title: '🎓 3년의 마무리',
          description: '새로운 도전과 다양한 경험이 쌓이며 한층 더 성장할 수 있었다.\n많은 사람들과 함께한 시간 속에서 나만의 방향을 조금씩 만들어 갔다.',
          tag: 'EPILOGUE'
        }
      ]
    },
    {
      id: 'university',
      type: 'University',
      name: '한림대학교',
      period: '2026~',
      title: '대학교 입학 (2026)',
      description: '기나긴 학창 시절을 마무리 하고 들어온 대학,\n나의 우주는 이전보다 더 넓어졌다.',
      accentColor: 'from-sky-600/10 via-zinc-900/10 to-transparent',
      details: [
        {
          title: '🎓 자유전공학부 1기 입학',
          description: '자유전공학부에서 다양한 분야를 탐색하며 나만의 방향을 찾아가고 있다.',
          tag: 'INITIATIVE'
        },
        {
          title: '🚀 새로운 도전',
          description: '● 전공 PBL 수업을 통한 심층적인 진로 탐색\n● 처음 배우는 디지털인문예술입문 수업\n● 실전 팀 프로젝트 속 아이디어 토론과 협업 경험\n● 다양한 수업을 통한 진로 탐색 기회',
          tag: 'FRONTIER'
        }
      ]
    }
  ];

  const activeData = chapters.find((c) => c.id === activeTab) || chapters[0];

  return (
    <section
      id="school"
      className="relative min-h-screen flex flex-col justify-center py-24 px-6 border-b border-zinc-900/60"
    >
      <div className="absolute inset-0 bg-transparent pointer-events-none z-0">
        <div className="absolute inset-0 star-field-bg-2 opacity-30"></div>
        {/* Ambient atmospheric nebula dust in blue tint */}
        <div className="absolute bottom-5 right-10 w-[450px] h-[450px] rounded-full bg-sky-500/5 blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Section Intro */}
        <div className="flex flex-col mb-12">
          <span className="font-display font-bold text-xs tracking-[0.3em] text-earth-blue uppercase mb-2">CHAPTER 02</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-none">
            우주에서의 확장 <span className="text-zinc-650 font-semibold font-satoshi text-2xl sm:text-3xl lg:text-4xl">| SCHOOL</span>
          </h2>
        </div>

        {/* School Chapter Tabs (Apple inspired dock style) */}
        <div className="flex flex-wrap gap-2.5 mb-10 p-1.5 bg-zinc-950/45 border border-zinc-910 rounded-2xl max-w-2xl">
          {chapters.map((chap) => {
            const isActive = activeTab === chap.id;
            return (
              <button
                key={chap.id}
                onClick={() => setActiveTab(chap.id)}
                className={`flex-1 min-w-[120px] px-4 py-3 rounded-xl transition-all duration-300 text-center flex flex-col items-center justify-center cursor-pointer ${
                  isActive 
                    ? 'bg-zinc-900 border border-zinc-800 text-white shadow-xl' 
                    : 'hover:bg-zinc-900/40 text-zinc-400 hover:text-zinc-250 border border-transparent'
                }`}
              >
                <span className="font-mono text-[9px] tracking-wider text-zinc-500 mb-0.5">{chap.period}</span>
                <span className="font-display font-semibold text-xs tracking-wider">{chap.name}</span>
              </button>
            );
          })}
        </div>

        {/* Chapter Visualization Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: General Chapter Overview */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 bg-zinc-950/40 border border-zinc-900/60 rounded-2xl backdrop-blur-md relative overflow-hidden">
            {/* Thematic Ambient background inside card */}
            <div className={`absolute inset-0 bg-gradient-to-br ${activeData.accentColor} opacity-15 transition-all duration-500 pointer-events-none`}></div>
            
            <div className="relative z-10 flex flex-col">
              <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-zinc-400" />
                {activeData.type}
              </span>
              <h3 className="text-3xl font-display font-bold text-white tracking-tight mt-3 mb-1">
                {activeData.name}
              </h3>
              <span className="font-mono text-xs text-zinc-405 font-medium tracking-widest">
                {activeData.period}
              </span>
              
              <div className="w-8 h-[1px] bg-zinc-800 my-6"></div>
              
              <span className="font-display text-sm font-medium text-white leading-snug tracking-wide text-glow-subtle whitespace-pre-line">
                "{activeData.title}"
              </span>
              <p className={`font-sans text-xs text-zinc-400 leading-relaxed mt-4 break-keep ${activeData.id === 'middle' ? 'whitespace-nowrap' : 'whitespace-pre-line'}`}>
                {activeData.description}
              </p>
            </div>
          </div>

          {/* Right panel: Deep Timeline cards */}
          <div className="lg:col-span-8 flex flex-col gap-5 justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col gap-4"
              >
                {activeData.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-zinc-950/20 border border-zinc-900/40 rounded-xl hover:border-zinc-800/70 transition-all duration-300 relative overflow-hidden group"
                  >
                    {/* Glowing highlight indicator */}
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-sky-400 via-sky-600 to-sky-950 opacity-40 group-hover:opacity-100 transition-opacity"></div>
                    
                    <div className="flex items-center justify-between mb-3 pl-2">
                      <h4 className="font-display font-semibold text-sm text-zinc-100 tracking-wide flex items-center gap-2">
                        {detail.title}
                      </h4>
                      <span className="font-mono text-[9px] text-zinc-600 bg-zinc-900/40 px-2.5 py-1 rounded-full tracking-widest uppercase">
                        {detail.tag || 'CHAPTER_NOTE'}
                      </span>
                    </div>

                    <p className="font-sans text-[13px] font-medium text-zinc-300 leading-relaxed pl-2 whitespace-pre-line">
                      {detail.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
