import {useEffect, useRef, useState} from 'react';
import {PORTFOLIO_OWNER} from '../data/portfolioData';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({onComplete}: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const completedRef = useRef(false);

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 520);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setProgress(100);
      const t = window.setTimeout(triggerExit, 250);
      return () => window.clearTimeout(t);
    }

    const startTime = performance.now();
    const duration = 1450;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Ease-out cubic for cinematic deceleration near 100%
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(triggerExit, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({length: 90}, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.4 + Math.random() * 1.4;
      const radius = 50 + Math.random() * Math.min(width, height) * 0.35;
      return {
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: Math.cos(angle) * speed * 0.4,
        vy: Math.sin(angle) * speed * 0.4,
        size: 1 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.65,
      };
    });

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 30, 56, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? 'pointer-events-none opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />

      {/* Center crimson radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#DC143C]/20 blur-[100px]"
      />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        {/* Animated MS initials emblem */}
        <div className="relative flex h-28 w-28 items-center justify-center">
          <div className="animate-orbit-cw absolute inset-0 rounded-full border border-[#FF1E38]/40 border-t-[#FF1E38]" />
          <div className="animate-orbit-ccw absolute inset-2.5 rounded-full border border-white/10 border-b-[#DC143C]" />
          <span className="font-display text-4xl font-black tracking-tight text-white drop-shadow-[0_0_24px_rgba(255,30,56,0.65)]">
            {PORTFOLIO_OWNER.initials}
          </span>
        </div>

        {/* Name & counter */}
        <div className="space-y-3">
          <p className="font-display text-sm font-semibold tracking-[0.28em] text-zinc-300 uppercase">
            {PORTFOLIO_OWNER.fullName}
          </p>
          <div className="mx-auto h-[2px] w-52 overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full bg-gradient-to-r from-[#991B1B] via-[#DC143C] to-[#FF1E38] shadow-[0_0_12px_#FF1E38] transition-[width] duration-75"
              style={{width: `${progress}%`}}
            />
          </div>
          <p className="font-mono text-2xl font-bold tabular-nums text-[#FF1E38]">
            {String(progress).padStart(2, '0')}%
          </p>
        </div>

        <button
          type="button"
          onClick={triggerExit}
          className="mt-2 rounded-lg border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#FF1E38]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38]"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
