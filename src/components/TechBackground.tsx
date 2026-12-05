import {useEffect, useRef, useState} from 'react';

interface FloatingElement {
  id: number;
  label: string;
  x: number;
  y: number;
  depth: number;
  duration: number;
  delay: number;
  size: 'sm' | 'md' | 'lg';
}

interface PopHighlight {
  id: number;
  snippet: string;
  x: number;
  y: number;
  delay: number;
}

const FLOATING_SYMBOLS: FloatingElement[] = [
  {id: 1, label: '</>', x: 8, y: 18, depth: 0.9, duration: 18, delay: 0, size: 'lg'},
  {id: 2, label: '{ }', x: 86, y: 14, depth: 0.7, duration: 22, delay: -4, size: 'lg'},
  {id: 3, label: 'Java', x: 14, y: 58, depth: 0.5, duration: 24, delay: -8, size: 'md'},
  {id: 4, label: 'AI', x: 91, y: 46, depth: 0.8, duration: 19, delay: -3, size: 'md'},
  {id: 5, label: '01101', x: 24, y: 82, depth: 0.4, duration: 26, delay: -11, size: 'sm'},
  {id: 6, label: '=>', x: 76, y: 74, depth: 0.65, duration: 21, delay: -6, size: 'md'},
  {id: 7, label: 'class Main', x: 52, y: 12, depth: 0.35, duration: 28, delay: -14, size: 'sm'},
  {id: 8, label: '10110', x: 64, y: 86, depth: 0.45, duration: 23, delay: -9, size: 'sm'},
  {id: 9, label: 'public static', x: 6, y: 38, depth: 0.3, duration: 27, delay: -5, size: 'sm'},
  {id: 10, label: '<React />', x: 82, y: 30, depth: 0.55, duration: 20, delay: -12, size: 'md'},
];

const TECH_POPUPS: PopHighlight[] = [
  {id: 1, snippet: 'ArrayList<Node> nodes = new ArrayList<>();', x: 11, y: 27, delay: 0},
  {id: 2, snippet: 'SELECT role FROM internships ORDER BY id;', x: 69, y: 22, delay: 3.2},
  {id: 3, snippet: 'O(log n) · Binary Search Tree', x: 16, y: 70, delay: 6.4},
  {id: 4, snippet: 'HTTP/1.1 200 OK · REST JSON', x: 72, y: 63, delay: 9.6},
  {id: 5, snippet: 'interface Developer { build(): void; }', x: 42, y: 84, delay: 12.8},
];

export function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({x: -9999, y: -9999, normX: 0, normY: 0});
  const scrollRef = useRef(0);
  const [parallax, setParallax] = useState({x: 0, y: 0, scrollY: 0});
  const [activePopupIndex, setActivePopupIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setActivePopupIndex((prev) => (prev + 1) % TECH_POPUPS.length);
    }, 3400);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafParallax = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseRef.current = {x: e.clientX, y: e.clientY, normX, normY};

      if (!prefersReducedMotion && !rafParallax) {
        rafParallax = requestAnimationFrame(() => {
          setParallax({x: normX, y: normY, scrollY: scrollRef.current});
          rafParallax = 0;
        });
      }
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
      if (!prefersReducedMotion && !rafParallax) {
        rafParallax = requestAnimationFrame(() => {
          setParallax((prev) => ({...prev, scrollY: scrollRef.current}));
          rafParallax = 0;
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('scroll', handleScroll, {passive: true});

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      if (rafParallax) cancelAnimationFrame(rafParallax);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      crimson: boolean;
    }

    interface LightTrail {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      alpha: number;
    }

    const particleCount = Math.min(900, Math.max(420, Math.floor((width * height) / 2100)));
    const particles: Particle[] = Array.from({length: particleCount}, () => {
      const z = 0.25 + Math.random() * 0.95;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.28 * z,
        vy: (-0.08 - Math.random() * 0.24) * z,
        radius: (0.45 + Math.random() * 1.45) * z,
        alpha: 0.14 + Math.random() * 0.65,
        crimson: Math.random() > 0.32,
      };
    });

    const trails: LightTrail[] = Array.from({length: 7}, (_, i) => ({
      x: Math.random() * width,
      y: ((i + 1) / 8) * height,
      length: 120 + Math.random() * 220,
      speed: 1.4 + Math.random() * 2.2,
      angle: i % 2 === 0 ? 0 : -0.14,
      alpha: 0.18 + Math.random() * 0.26,
    }));

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Render light trails
      for (const trail of trails) {
        if (!prefersReducedMotion) {
          trail.x += trail.speed;
          trail.y += Math.tan(trail.angle) * trail.speed;
          if (trail.x - trail.length > width + 100) {
            trail.x = -trail.length - Math.random() * 240;
            trail.y = 80 + Math.random() * (height - 160);
          }
        }

        const endX = trail.x + Math.cos(trail.angle) * trail.length;
        const endY = trail.y + Math.sin(trail.angle) * trail.length;
        const grad = ctx.createLinearGradient(trail.x, trail.y, endX, endY);
        grad.addColorStop(0, 'rgba(255, 30, 56, 0)');
        grad.addColorStop(0.75, `rgba(220, 20, 60, ${trail.alpha * 0.7})`);
        grad.addColorStop(1, `rgba(255, 42, 75, ${trail.alpha})`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.moveTo(trail.x, trail.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 70, 95, ${trail.alpha * 1.4})`;
        ctx.arc(endX, endY, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render multi-depth neon red particle field
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Subtle mouse proximity interaction
        let drawX = p.x;
        let drawY = p.y;
        const dx = drawX - mx;
        const dy = drawY - my;
        const distSq = dx * dx + dy * dy;
        let boostAlpha = p.alpha;

        if (distSq < 28000 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 167) * 14 * p.z;
          drawX += (dx / dist) * force;
          drawY += (dy / dist) * force;
          boostAlpha = Math.min(0.95, p.alpha + (1 - dist / 167) * 0.45);
        }

        ctx.beginPath();
        ctx.fillStyle = p.crimson
          ? `rgba(255, 30, 56, ${boostAlpha})`
          : `rgba(185, 28, 28, ${boostAlpha * 0.85})`;
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Interactive neural connections near mouse cursor (subset for performance)
      if (mx > 0 && my > 0) {
        const nearby: {x: number; y: number}[] = [];
        for (let i = 0; i < particles.length; i += 3) {
          const p = particles[i];
          const dx = p.x - mx;
          const dy = p.y - my;
          if (dx * dx + dy * dy < 24000) {
            nearby.push({x: p.x, y: p.y});
            if (nearby.length >= 16) break;
          }
        }
        ctx.lineWidth = 0.65;
        for (let i = 0; i < nearby.length; i++) {
          for (let j = i + 1; j < nearby.length; j++) {
            const dx = nearby[i].x - nearby[j].x;
            const dy = nearby[i].y - nearby[j].y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 11000) {
              ctx.strokeStyle = `rgba(255, 30, 56, ${(1 - d2 / 11000) * 0.26})`;
              ctx.beginPath();
              ctx.moveTo(nearby[i].x, nearby[i].y);
              ctx.lineTo(nearby[j].x, nearby[j].y);
              ctx.stroke();
            }
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
    >
      {/* Layer 1: Ambient Crimson Energy Orbs with Depth Parallax */}
      <div
        className="absolute -top-32 -left-32 h-[540px] w-[540px] rounded-full bg-[#DC143C]/14 blur-[140px] animate-pulse-crimson transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${parallax.x * -24}px, ${parallax.y * -24 - parallax.scrollY * 0.03}px, 0)`,
        }}
      />
      <div
        className="absolute top-[38%] -right-40 h-[620px] w-[620px] rounded-full bg-[#FF1E38]/12 blur-[160px] animate-pulse-crimson transition-transform duration-500 ease-out"
        style={{
          animationDelay: '2.5s',
          transform: `translate3d(${parallax.x * 28}px, ${parallax.y * 20 - parallax.scrollY * 0.04}px, 0)`,
        }}
      />
      <div
        className="absolute -bottom-44 left-[28%] h-[480px] w-[480px] rounded-full bg-[#991B1B]/18 blur-[150px] animate-pulse-crimson transition-transform duration-500 ease-out"
        style={{
          animationDelay: '4s',
          transform: `translate3d(${parallax.x * 16}px, ${parallax.y * -18}px, 0)`,
        }}
      />

      {/* Layer 2: Interactive 3D Perspective Digital Grid */}
      <div className="absolute inset-x-0 bottom-0 h-[44vh] overflow-hidden opacity-45 [mask-image:linear-gradient(to_top,black_18%,transparent_100%)]">
        <div className="perspective-grid-floor h-full w-full" />
      </div>

      {/* Subtle architectural upper grid */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(220,20,60,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,20,60,0.2) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black 15%, transparent 100%)',
        }}
      />

      {/* Layer 3: Animated SVG Circuit Board Pathways */}
      <svg
        className="absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF1E38" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF1E38" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#DC143C" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left circuit branch */}
        <path
          d="M0 160 H180 L230 210 H380 L420 250 H520"
          stroke="rgba(220,20,60,0.22)"
          strokeWidth="1"
        />
        <path
          d="M0 160 H180 L230 210 H380 L420 250 H520"
          stroke="url(#circuitGrad)"
          strokeWidth="1.6"
          strokeDasharray="110 600"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="710"
            to="-710"
            dur="7.5s"
            repeatCount="indefinite"
          />
        </path>

        {/* Right circuit branch */}
        <path
          d="M1440 280 H1240 L1185 335 H1020 L970 385 H860"
          stroke="rgba(220,20,60,0.2)"
          strokeWidth="1"
        />
        <path
          d="M1440 280 H1240 L1185 335 H1020 L970 385 H860"
          stroke="url(#circuitGrad)"
          strokeWidth="1.6"
          strokeDasharray="130 620"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="-750"
            to="750"
            dur="9s"
            repeatCount="indefinite"
          />
        </path>

        {/* Lower diagonal circuit bus */}
        <path
          d="M90 780 H290 L345 725 H590 L640 675 H760"
          stroke="rgba(220,20,60,0.18)"
          strokeWidth="1"
        />
        <path
          d="M90 780 H290 L345 725 H590 L640 675 H760"
          stroke="url(#circuitGrad)"
          strokeWidth="1.5"
          strokeDasharray="100 580"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="680"
            to="-680"
            dur="8.2s"
            repeatCount="indefinite"
          />
        </path>

        {/* Circuit nodes */}
        <circle cx="520" cy="250" r="3" fill="#FF1E38" fillOpacity="0.6" />
        <circle cx="860" cy="385" r="3" fill="#FF1E38" fillOpacity="0.55" />
        <circle cx="760" cy="675" r="3" fill="#FF1E38" fillOpacity="0.5" />
      </svg>

      {/* Layer 4: High-Density Neon Red Particle & Light Trail Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 5: Floating 3D Holographic Coding Symbols */}
      <div className="absolute inset-0">
        {FLOATING_SYMBOLS.map((item) => {
          const sizeClass =
            item.size === 'lg'
              ? 'text-2xl md:text-3xl font-bold'
              : item.size === 'md'
                ? 'text-base md:text-lg font-semibold'
                : 'text-xs md:text-sm font-medium';

          return (
            <div
              key={item.id}
              className={`absolute font-mono tracking-wider text-[#FF1E38]/22 select-none transition-transform duration-500 ease-out ${sizeClass}`}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                textShadow: '0 0 18px rgba(255, 30, 56, 0.22)',
                transform: `translate3d(${parallax.x * item.depth * 32}px, ${parallax.y * item.depth * 26 - (parallax.scrollY * item.depth * 0.06) % 140}px, 0)`,
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>

      {/* Layer 6: Subtle Tech Pop-up Micro-Highlights */}
      <div className="hidden md:block">
        {TECH_POPUPS.map((popup, index) => {
          const isActive = index === activePopupIndex;
          return (
            <div
              key={popup.id}
              className={`absolute rounded-lg border border-[#FF1E38]/25 bg-[#0a0a0d]/70 px-3 py-1.5 font-mono text-[11px] text-red-200/75 backdrop-blur-sm transition-all duration-1000 ${
                isActive ? 'opacity-70 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'
              }`}
              style={{
                left: `${popup.x}%`,
                top: `${popup.y}%`,
                boxShadow: isActive ? '0 0 24px rgba(255, 30, 56, 0.14)' : 'none',
              }}
            >
              {popup.snippet}
            </div>
          );
        })}
      </div>

      {/* Subtle vignette to preserve crisp typography contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(5,5,5,0.82)_100%)]" />
    </div>
  );
}
