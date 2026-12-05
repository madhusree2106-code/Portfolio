import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {useEffect, useState} from 'react';
import {AboutAndEducationSection} from './components/AboutAndEducationSection';
import {ContactSection} from './components/ContactSection';
import {HeroSection} from './components/HeroSection';
import {IntroLoader} from './components/IntroLoader';
import {LeetCodeAndInternshipsSection} from './components/LeetCodeAndInternshipsSection';
import {MouseSpotlight} from './components/MouseSpotlight';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsSection} from './components/SkillsSection';
import {TechBackground} from './components/TechBackground';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor link handling with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const section = document.querySelector(hash);
      if (section) {
        e.preventDefault();
        lenis.scrollTo(section as HTMLElement, {offset: -68});
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-zinc-100">
      {/* Intro Loader */}
      {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}

      {/* Futuristic Multi-Layered Animated Tech Background */}
      <TechBackground />

      {/* Interactive Mouse Crimson Spotlight */}
      <MouseSpotlight />

      {/* Foreground Portfolio Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection introFinished={introDone} />
          <AboutAndEducationSection />
          <SkillsSection />
          <ProjectsSection />
          <LeetCodeAndInternshipsSection />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
