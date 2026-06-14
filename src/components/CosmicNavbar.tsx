import { useEffect, useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavItem {
  id: string;
  label: string;
  engLabel: string;
}

export default function CosmicNavbar() {
  const [activeTab, setActiveTab] = useState<string>('intro');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const menuItems: NavItem[] = [
    { id: 'intro', label: 'INTRO', engLabel: 'LAUNCH' },
    { id: 'born', label: 'BORN', engLabel: '탄생' },
    { id: 'school', label: 'SCHOOL', engLabel: '학장' },
    { id: 'personality', label: 'PERSONALITY', engLabel: '기질' },
    { id: 'future', label: 'FUTURE', engLabel: '미래' },
  ];

  // Track scroll position to change background transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // IntersectionObserver to set active menu tabs based on target visibility
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the center fold
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    menuItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveTab(id);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 ${
          scrolled 
            ? 'bg-zinc-950/70 backdrop-blur-md border-b border-zinc-900/40 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Subin Space Identity Logo */}
          <div 
            onClick={() => scrollToSection('intro')} 
            className="flex items-center gap-3 cursor-pointer group z-50"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-zinc-800 bg-zinc-955/60 transition-transform group-hover:rotate-45">
              <Compass className="w-4 h-4 text-earth-blue" />
              <span className="absolute inset-0 rounded-full border border-earth-blue/20 animate-ping opacity-60"></span>
            </div>
          </div>

          {/* NASA Style Hamburger Menu Button */}
          <div className="flex items-center z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-zinc-300 focus:outline-none transition-colors cursor-pointer p-2 flex items-center justify-center"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <X className="w-7 h-7 stroke-[2.5]" />
              ) : (
                <Menu className="w-7 h-7 stroke-[2.5]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in Hamburger Menu Drawer panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            
            {/* Full Screen menu panel */}
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 w-screen h-screen bg-[#010103]/98 z-40 p-8 sm:p-12 flex flex-col justify-center items-center overflow-hidden"
            >
              {/* Starry bg */}
              <div className="absolute inset-0 star-field-bg-1 opacity-40 pointer-events-none" />
              
              {/* Nebula space dust behind */}
              <div className="absolute inset-0 bg-transparent pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-950/15 blur-[160px]" />
                <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-950/10 blur-[130px]" />
                <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] rounded-full bg-violet-950/10 blur-[140px]" />
              </div>
              
              {/* Clean Menu content list - Centered Vertically */}
              <nav className="flex flex-col gap-2 sm:gap-3 items-center justify-center max-w-sm w-full relative z-10">
                {menuItems.map((item, idx) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        scrollToSection(item.id);
                        setIsOpen(false);
                      }}
                      className="group relative text-center py-2 px-6 rounded-full transition-all duration-300 w-full overflow-hidden flex flex-col items-center justify-center cursor-pointer select-none"
                    >
                      {/* Active Aurora effect: Subtle desaturated deep navy/indigo aurora glow background */}
                      {isActive && (
                        <span className="absolute inset-x-8 inset-y-0.5 bg-gradient-to-r from-transparent via-blue-955/40 to-transparent border-y border-indigo-950/20 rounded-full blur-[3px]" />
                      )}
                      
                      {/* Accent glow line inside */}
                      {isActive && (
                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-12 h-[1px] bg-gradient-to-r from-transparent via-sky-450 to-transparent opacity-50" />
                      )}

                      <span className={`font-display font-black text-[10px] tracking-[0.2em] mb-1 ${
                        isActive ? 'text-sky-400' : 'text-zinc-600 group-hover:text-zinc-400'
                      } transition-all`}>
                        0{idx + 1}
                      </span>
                      
                      <span className={`font-supersized font-black text-2xl sm:text-3xl md:text-4xl tracking-[-0.04em] sm:tracking-[-0.05em] uppercase transition-all duration-300 relative z-10 ${
                        isActive 
                          ? 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]' 
                          : 'text-zinc-500 group-hover:text-white group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.45)]'
                      }`}>
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
