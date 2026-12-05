import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {GraduationCap, User} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {EDUCATION_TIMELINE, PORTFOLIO_OWNER} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function AboutAndEducationSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-animate', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.edu-timeline-line',
        {scaleY: 0},
        {
          scaleY: 1,
          duration: 1.1,
          ease: 'power2.out',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '#education',
            start: 'top 78%',
            once: true,
          },
        },
      );

      gsap.from('.edu-card', {
        x: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#education',
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* ABOUT ME SECTION */}
      <section id="about" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="about-animate lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#FF1E38] uppercase">
                <User className="h-3.5 w-3.5" />
                <span>01. About Me</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Driven by clean Java architecture &amp; interactive web craft.
              </h2>
            </div>

            <div className="about-animate space-y-5 lg:col-span-7">
              {PORTFOLIO_OWNER.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-zinc-300 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#0b0b0e]/80 p-5 backdrop-blur-md">
                  <p className="font-mono text-xs tracking-wider text-[#FF1E38] uppercase">
                    Core Focus
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    Java &amp; OOP Foundations
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    Building strong problem-solving habits through Core Java, Data Structures, and Algorithms.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0b0b0e]/80 p-5 backdrop-blur-md">
                  <p className="font-mono text-xs tracking-wider text-[#FF1E38] uppercase">
                    Web Engineering
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    Responsive Frontend Craft
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    Designing responsive, accessible web platforms with HTML5, CSS3, JavaScript, and React.js.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION TIMELINE SECTION */}
      <section id="education" className="relative border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#FF1E38] uppercase">
              <GraduationCap className="h-4 w-4" />
              <span>02. Education</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Academic Foundation
            </h2>
          </div>

          <div className="relative pl-8 md:pl-12">
            {/* Animated Vertical Glowing Crimson Line */}
            <div
              aria-hidden="true"
              className="edu-timeline-line absolute top-2 bottom-2 left-3 w-[2px] bg-gradient-to-b from-[#FF1E38] via-[#DC143C] to-transparent shadow-[0_0_14px_rgba(255,30,56,0.55)] md:left-4"
            />

            <div className="space-y-8">
              {EDUCATION_TIMELINE.map((item) => (
                <article
                  key={item.id}
                  className="edu-card relative rounded-2xl border border-white/10 bg-[#0b0b0e]/85 p-6 backdrop-blur-md transition-colors duration-200 hover:border-[#FF1E38]/50 md:p-8"
                >
                  {/* Timeline Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute top-8 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FF1E38] bg-[#050505] shadow-[0_0_16px_#FF1E38] md:-left-[39px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF1E38]" />
                  </div>

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <span className="font-mono text-xs font-medium tracking-wider text-[#FF1E38] uppercase">
                      {item.period}
                    </span>
                    <span className="text-xs text-zinc-400">Computer Science &amp; Engineering</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-red-200">{item.degree}</p>

                  <p className="mt-4 text-xs font-medium text-zinc-400">{item.focus}</p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-3 text-sm text-zinc-300">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1E38]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
