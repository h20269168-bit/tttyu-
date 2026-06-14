import { useEffect, useRef } from 'react';

export default function PlanetCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  
  // Real-time raw coordinates
  const mouseCoords = useRef({ x: -100, y: -100 });
  const isTouchDevice = useRef(false);

  useEffect(() => {
    // Detect mobile touch devices immediately to avoid breaking native touch workflows
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    isTouchDevice.current = isTouch;
    if (isTouch) {
      if (cursorRef.current) {
        cursorRef.current.style.display = 'none';
      }
      return;
    }

    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    // Start as hidden until mouse moves
    cursorEl.style.opacity = '0';
    cursorEl.style.transition = 'opacity 0.15s ease';

    const handleMouseMove = (e: MouseEvent) => {
      mouseCoords.current.x = e.clientX;
      mouseCoords.current.y = e.clientY;
      if (cursorEl.style.opacity === '0') {
        cursorEl.style.opacity = '1';
      }
    };

    const handleMouseDown = () => {
      cursorEl.classList.add('is-clicked');
    };
    
    const handleMouseUp = () => {
      cursorEl.classList.remove('is-clicked');
    };
    
    // Auto detection of hover states over clickable triggers for orbital scale feedback
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      
      const isClickable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('cursor-pointer') ||
        window.getComputedStyle(target).cursor === 'pointer';

      if (isClickable) {
        cursorEl.classList.add('is-hovered');
      } else {
        cursorEl.classList.remove('is-hovered');
      }
    };

    const handleMouseLeaveWindow = () => {
      cursorEl.style.opacity = '0';
    };
    
    const handleMouseEnterWindow = () => {
      cursorEl.style.opacity = '1';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnterWindow, { passive: true });

    // Highly optimized rAF animation loop running on GPU thread for 120FPS+ direct tracking
    let animationFrameId: number;
    const updatePosition = () => {
      // Snaps to the mouse position with absolutely no latency / lag
      cursorEl.style.transform = `translate3d(${mouseCoords.current.x}px, ${mouseCoords.current.y}px, 0) translate3d(-50%, -50%, 0)`;
      animationFrameId = requestAnimationFrame(updatePosition);
    };
    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Localized extremely lightweight CSS style sheet to drive 100% GPU-backed animations */}
      <style>{`
        @keyframes pc-orbit-spin {
          0% { transform: rotateX(75deg) rotateY(-18deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateY(-18deg) rotateZ(360deg); }
        }

        @keyframes pc-moon-orbit-normal {
          0% { transform: translate3d(0, 4px, 0) scale(1); z-index: 10; }
          25% { transform: translate3d(9px, 0, 0) scale(0.85); z-index: -10; }
          50% { transform: translate3d(0, -4px, 0) scale(0.8); z-index: -10; }
          75% { transform: translate3d(-9px, 0, 0) scale(1.1); z-index: 10; }
          100% { transform: translate3d(0, 4px, 0) scale(1); z-index: 10; }
        }

        @keyframes pc-moon-orbit-hover {
          0% { transform: translate3d(0, 5px, 0) scale(1); z-index: 10; }
          25% { transform: translate3d(11px, 0, 0) scale(0.75); z-index: -10; }
          50% { transform: translate3d(0, -5px, 0) scale(0.7); z-index: -10; }
          75% { transform: translate3d(-11px, 0, 0) scale(1.2); z-index: 10; }
          100% { transform: translate3d(0, 5px, 0) scale(1); z-index: 10; }
        }

        .pc-glow {
          transition: opacity 0.3s ease, transform 0.3s ease;
          opacity: 0.4;
          transform: scale(1);
        }
        .is-hovered .pc-glow {
          opacity: 0.9;
          transform: scale(1.25);
        }

        .pc-orbit {
          transition: all 0.3s ease;
          animation: pc-orbit-spin 4.5s linear infinite;
          border-width: 1.2px;
        }
        .is-hovered .pc-orbit {
          animation: pc-orbit-spin 2.5s linear infinite;
          box-shadow: 0 0 8px rgba(14, 165, 233, 0.4);
        }

        .pc-moon {
          animation: pc-moon-orbit-normal 2.8s ease-in-out infinite;
        }
        .is-hovered .pc-moon {
          animation: pc-moon-orbit-hover 1.8s ease-in-out infinite;
        }

        .pc-planet-body {
          transition: all 0.3s ease;
          background-size: 180% 180%;
        }
        .is-hovered .pc-planet-body {
          box-shadow: 0 0 12px rgba(14, 165, 233, 0.55);
        }

        .pc-inner {
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          transform: scale(1);
        }
        .is-clicked .pc-inner {
          transform: scale(0.75);
        }
        .is-hovered .pc-inner {
          transform: scale(1.45);
        }
        .is-clicked.is-hovered .pc-inner {
          transform: scale(1.1);
        }
      `}</style>

      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
        }}
        className="hidden md:block" // Double-guarantees containment strictly to desktop
      >
        <div className="pc-inner">
          <div className="relative flex items-center justify-center w-8 h-8">
            
            {/* Atmosphere glow aura surrounding the outer orbit */}
            <div className="pc-glow absolute inset-0 rounded-full bg-sky-400/10 blur-[6px]" />

            {/* Dynamic revolving orbit rings - 3D skewed Saturn-style structure */}
            <div 
              className="pc-orbit absolute w-7 h-2 rounded-full border border-sky-400/40"
              style={{
                transform: 'rotateX(75deg) rotateY(-18deg) rotateZ(0deg)',
              }}
            />

            {/* Miniature companion moon satellite orbiting the core planet */}
            <div className="pc-moon absolute w-1.5 h-1.5 rounded-full bg-amber-200/90 shadow-[0_0_4px_rgba(253,230,138,0.6)]" />

            {/* Spherical gaseous main planet body displaying realistic 3D shadow and light peak highlights */}
            <div 
              className="pc-planet-body w-3.5 h-3.5 rounded-full relative overflow-hidden z-10 bg-gradient-to-br from-sky-300 via-sky-500 to-sky-950 shadow-[0_0_5px_rgba(14,165,233,0.25)]"
              style={{
                backgroundSize: '180% 180%',
              }}
            />

            {/* Small atmospheric glare overlay for physical luster */}
            <div className="absolute top-2 left-2.5 w-1 h-1 bg-white/40 rounded-full blur-[0.2px] z-20 pointer-events-none" />

          </div>
        </div>
      </div>
    </>
  );
}
