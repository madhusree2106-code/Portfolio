import {useEffect, useRef} from 'react';

export function MouseSpotlight() {
  const spotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let targetX = -500;
    let targetY = -500;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (spotRef.current) {
            spotRef.current.style.transform = `translate3d(${targetX - 280}px, ${targetY - 280}px, 0)`;
          }
          rafId = 0;
        });
      }
    };

    window.addEventListener('mousemove', handleMove, {passive: true});
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[1] hidden h-[560px] w-[560px] rounded-full opacity-65 md:block"
      style={{
        transform: 'translate3d(-999px, -999px, 0)',
        background:
          'radial-gradient(circle, rgba(255, 30, 56, 0.14) 0%, rgba(220, 20, 60, 0.05) 38%, rgba(5, 5, 5, 0) 70%)',
      }}
    />
  );
}
