import gsap from 'gsap';
import {ArrowDownRight, Braces, Code2, Cpu, Terminal} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {PORTFOLIO_OWNER} from '../data/portfolioData';
import {MagneticButton} from './MagneticButton';

interface HeroSectionProps {
  introFinished: boolean;
}

const MARQUEE_ITEMS = [
  'Java Development',
  'Web Engineering',
  'Object-Oriented Design',
  'Data Structures & Algorithms',
  'Relational Databases',
  'Responsive Interfaces',
];

export function HeroSection({introFinished}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!introFinished || !heroRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-letter', {
        y: 64,
        opacity: 0,
        duration: 0.85,
        stagger: 0.045,
        ease: 'power4.out',
      });

      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        delay: 0.18,
        ease: 'power3.out',
      });

      gsap.from('.hero-portrait-wrap', {
        scale: 0.92,
        opacity: 0,
        duration: 0.95,
        delay: 0.22,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [introFinished]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden pt-12 pb-10 md:pt-20 md:pb-14"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Massive Animated MADHUSREE Crimson Typography Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mb-4 flex w-full items-center justify-center overflow-hidden select-none"
        >
          <div className="flex flex-wrap justify-center font-display text-[13vw] leading-[0.86] font-black tracking-[-0.04em] text-[#DC143C]/22 sm:text-[12vw] lg:text-[138px]">
            {PORTFOLIO_OWNER.firstName.split('').map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="hero-letter inline-block drop-shadow-[0_0_32px_rgba(255,30,56,0.28)]"
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* Hero 2-Column Split */}
        <div className="relative z-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="hero-reveal mb-4 font-mono text-xs font-medium tracking-[0.2em] text-[#FF1E38] uppercase">
              {PORTFOLIO_OWNER.role}
            </p>

            <h1 className="hero-reveal max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-6xl">
              Engineering clean Java systems &amp;{' '}
              <span className="bg-gradient-to-r from-[#FF1E38] via-[#DC143C] to-red-300 bg-clip-text text-transparent">
                expressive web experiences.
              </span>
            </h1>

            <p className="hero-reveal mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PORTFOLIO_OWNER.headlineSummary}
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton as="a" href="#projects" variant="primary">
                <span>Explore Selected Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton as="a" href="#contact" variant="secondary">
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </div>

            {/* Clean unboxed editorial metadata strip */}
            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs text-zinc-400">
              <span>V.S.B. College of Engineering Technical Campus</span>
              <span aria-hidden="true" className="text-[#FF1E38]">
                ·
              </span>
              <span>B.E. Computer Science &amp; Engineering</span>
              <span aria-hidden="true" className="text-[#FF1E38]">
                ·
              </span>
              <span>Web Development Intern at Codomax Digital Solutions</span>
            </div>
          </div>

          {/* Right Visual Column: Portrait + Crimson Orbit Rings + Floating 3D Code Tokens */}
          <div className="hero-portrait-wrap flex items-center justify-center lg:col-span-5">
            <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[400px] sm:w-[400px]">
              {/* Ambient crimson core halo */}
              <div
                aria-hidden="true"
                className="animate-pulse-crimson absolute inset-6 rounded-full bg-[#DC143C]/22 blur-[60px]"
              />

              {/* Outer rotating crimson orbit ring */}
              <div
                aria-hidden="true"
                className="animate-orbit-cw absolute inset-0 rounded-full border border-[#FF1E38]/30 border-t-[#FF1E38] shadow-[0_0_24px_rgba(255,30,56,0.18)]"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#FF1E38] shadow-[0_0_14px_#FF1E38]" />
              </div>

              {/* Inner counter-rotating orbit ring */}
              <div
                aria-hidden="true"
                className="animate-orbit-ccw absolute inset-5 rounded-full border border-dashed border-[#DC143C]/45"
              />

              {/* Floating 3D programming anchors around orbit */}
              <div
                aria-hidden="true"
                className="absolute -top-2 right-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF1E38]/40 bg-[#0b0b0e]/90 text-[#FF1E38] shadow-[0_8px_24px_rgba(220,20,60,0.28)] backdrop-blur-md"
              >
                <Code2 className="h-5 w-5" />
              </div>
              <div
                aria-hidden="true"
                className="absolute bottom-6 -left-2 flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF1E38]/40 bg-[#0b0b0e]/90 text-[#FF1E38] shadow-[0_8px_24px_rgba(220,20,60,0.28)] backdrop-blur-md"
              >
                <Braces className="h-5 w-5" />
              </div>
              <div
                aria-hidden="true"
                className="absolute top-1/2 -right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-[#0b0b0e]/90 text-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md"
              >
                <Terminal className="h-4 w-4 text-[#FF1E38]" />
              </div>
              <div
                aria-hidden="true"
                className="absolute bottom-2 right-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0b0b0e]/90 text-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md"
              >
                <Cpu className="h-4 w-4 text-[#FF1E38]" />
              </div>

              {/* Portrait Frame with Fallback */}
              <div className="relative h-[250px] w-[250px] overflow-hidden rounded-full border-2 border-[#FF1E38]/60 bg-gradient-to-b from-[#17090d] to-[#050505] shadow-[0_0_50px_rgba(220,20,60,0.3)] sm:h-[296px] sm:w-[296px]">
                {!imageError ? (
                  <img
                    src={PORTFOLIO_OWNER.portraitSrc}
                    alt={`${PORTFOLIO_OWNER.fullName} — ${PORTFOLIO_OWNER.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f090e] to-[#050505] p-6 text-center">
                    <span className="font-display text-5xl font-black text-[#FF1E38]">
                      {PORTFOLIO_OWNER.initials}
                    </span>
                    <span className="mt-2 text-xs font-medium text-zinc-300">
                      {PORTFOLIO_OWNER.fullName}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#050505]/65 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Marquee Section Divider */}
      <div className="mt-14 border-y border-white/10 bg-[#08080b]/70 py-3.5 backdrop-blur-sm">
        <div className="flex w-max animate-marquee items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-mono text-xs tracking-[0.18em] text-zinc-300 uppercase">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#FF1E38]">
                ◆
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
