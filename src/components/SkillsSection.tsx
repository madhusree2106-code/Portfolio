import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  BookOpen,
  CheckCircle2,
  Code2,
  Coffee,
  Database,
  Layers,
  Server,
  Wrench,
  X,
} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {SkillCategory, SkillItem} from '../data/portfolioData';
import {SKILL_CATEGORIES} from '../data/portfolioData';
import {TiltCard} from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

function CategoryIcon({iconKey}: {iconKey: SkillCategory['iconKey']}) {
  switch (iconKey) {
    case 'frontend':
      return <Code2 className="h-5 w-5 text-[#FF1E38]" />;
    case 'java':
      return <Coffee className="h-5 w-5 text-[#FF1E38]" />;
    case 'backend':
      return <Server className="h-5 w-5 text-[#FF1E38]" />;
    case 'database':
      return <Database className="h-5 w-5 text-[#FF1E38]" />;
    case 'tools':
      return <Wrench className="h-5 w-5 text-[#FF1E38]" />;
  }
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<{
    categoryTitle: string;
    skill: SkillItem;
  } | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-category-block', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedSkill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSkill]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative border-t border-white/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#FF1E38] uppercase">
            <Layers className="h-4 w-4" />
            <span>03. Technical Skills</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Core Competencies &amp; Active Learning Stack
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Honest breakdown of skills I can confidently apply today versus foundational technologies I am actively deepening — with zero arbitrary percentages.
          </p>
        </div>

        {/* Skills Category Grid */}
        <div className="mt-12 space-y-10">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.id} className="skill-category-block">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF1E38]/30 bg-[#DC143C]/10">
                  <CategoryIcon iconKey={category.iconKey} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{category.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => {
                  const isConfident = skill.confidence === 'confident';

                  return (
                    <TiltCard key={skill.id} className="p-5">
                      <div className="flex h-full flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="font-display text-lg font-bold text-white">
                              {skill.name}
                            </h4>
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                                isConfident ? 'text-[#FF1E38]' : 'text-zinc-300'
                              }`}
                            >
                              {isConfident ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#FF1E38]" />
                              ) : (
                                <BookOpen className="h-3.5 w-3.5 text-red-300" />
                              )}
                              <span>{isConfident ? 'Confident' : 'Learning'}</span>
                            </span>
                          </div>

                          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                            {skill.summary}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                          <span className="text-xs text-zinc-500">
                            {skill.focusAreas.slice(0, 2).join(' · ')}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedSkill({categoryTitle: category.title, skill})
                            }
                            className="text-xs font-semibold text-[#FF1E38] whitespace-nowrap shrink-0 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38] rounded"
                          >
                            Inspect Details →
                          </button>
                        </div>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Detail Pop-up Modal */}
      {selectedSkill && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#FF1E38]/40 bg-[#0b0b0e] p-6 shadow-[0_0_60px_rgba(220,20,60,0.28)] md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close skill details"
              onClick={() => setSelectedSkill(null)}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-[#FF1E38] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs tracking-wider text-[#FF1E38] uppercase">
              {selectedSkill.categoryTitle}
            </p>
            <h3
              id="skill-modal-title"
              className="mt-2 font-display text-2xl font-extrabold text-white"
            >
              {selectedSkill.skill.name}
            </h3>

            <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium">
              {selectedSkill.skill.confidence === 'confident' ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#FF1E38]" />
                  <span className="text-white">Confident Working Knowledge</span>
                </>
              ) : (
                <>
                  <BookOpen className="h-4 w-4 text-red-300" />
                  <span className="text-zinc-200">Currently Learning &amp; Practicing</span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedSkill.skill.summary}
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Key Focus Areas
              </p>
              <ul className="mt-3 space-y-2">
                {selectedSkill.skill.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5 text-sm text-zinc-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF1E38]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
