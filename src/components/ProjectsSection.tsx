import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowUpRight, FolderGit2, GitBranch, Github, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {ProjectEntry} from '../data/portfolioData';
import {PROJECTS} from '../data/portfolioData';
import {MagneticButton} from './MagneticButton';
import {TiltCard} from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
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
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-t border-white/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#FF1E38] uppercase">
            <FolderGit2 className="h-4 w-4" />
            <span>04. Selected Projects</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Featured Software Builds
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Focused web platforms combining clean user interfaces, practical workflows, and direct Git repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <TiltCard key={project.id} className="project-card-reveal flex flex-col">
              <div className="flex h-full flex-col justify-between p-6 md:p-8">
                <div>
                  {/* Editorial header row without image */}
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-400">
                      <span className="font-bold text-[#FF1E38]">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.tags.join(' · ')}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Open details for ${project.title}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors hover:text-[#FF1E38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38] rounded"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-red-200">{project.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {project.highlights.slice(0, 2).map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 text-xs text-zinc-400">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1E38]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Row: Git repository + Project Details */}
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <MagneticButton
                    as="a"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    <GitBranch className="h-4 w-4" />
                    <span>Git</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#FF1E38]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38]"
                  >
                    <span>Project Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#FF1E38]" />
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Expandable Project Preview Modal (No Image) */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#FF1E38]/40 bg-[#0b0b0e] p-6 shadow-[0_0_70px_rgba(220,20,60,0.3)] md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project preview"
              onClick={() => setActiveProject(null)}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#050505] text-zinc-300 transition-colors hover:border-[#FF1E38] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <p className="font-mono text-xs text-zinc-400">
                {activeProject.tags.join(' · ')}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl"
              >
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#FF1E38]">{activeProject.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {activeProject.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  Key Highlights
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1E38]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <MagneticButton
                  as="a"
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <Github className="h-4 w-4" />
                  <span>Open Git Repository</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
