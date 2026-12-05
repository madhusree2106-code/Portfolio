import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code,
  ExternalLink,
  Flame,
  PencilLine,
  Trophy,
  X,
} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {InternshipEntry} from '../data/portfolioData';
import {INTERNSHIPS, LEETCODE_DATA} from '../data/portfolioData';
import {CertificatePreview} from './CertificatePreview';
import {MagneticButton} from './MagneticButton';
import {TiltCard} from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const LEETCODE_URL_STORAGE = 'madhusree_leetcode_url_v1';

export function LeetCodeAndInternshipsSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedCert, setSelectedCert] = useState<InternshipEntry | null>(null);

  const [leetcodeUrl, setLeetcodeUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(LEETCODE_URL_STORAGE) || LEETCODE_DATA.profileUrl;
    } catch {
      return LEETCODE_DATA.profileUrl;
    }
  });
  const [editingLeetcode, setEditingLeetcode] = useState(false);
  const [draftUrl, setDraftUrl] = useState(leetcodeUrl);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.leetcode-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#leetcode',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.internship-timeline-line',
        {scaleY: 0},
        {
          scaleY: 1,
          duration: 1.2,
          ease: 'power2.out',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '#internships',
            start: 'top 78%',
            once: true,
          },
        },
      );

      gsap.from('.internship-card-item', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#internships',
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const handleSaveLeetcodeUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftUrl.trim();
    if (!trimmed) return;
    const normalized =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://leetcode.com/u/${trimmed.replace(/^@/, '')}/`;
    setLeetcodeUrl(normalized);
    setDraftUrl(normalized);
    try {
      localStorage.setItem(LEETCODE_URL_STORAGE, normalized);
    } catch {
      // Ignore storage error
    }
    setEditingLeetcode(false);
  };

  return (
    <div ref={containerRef}>
      {/* LEETCODE ACHIEVEMENTS SECTION */}
      <section id="leetcode" className="relative border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="leetcode-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#FF1E38] uppercase">
                <Trophy className="h-4 w-4" />
                <span>05. LeetCode Achievements</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Algorithmic Consistency &amp; Problem Solving
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Verified coding milestones practiced primarily in Core Java. Profile URL and verified statistics remain directly editable in source code.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setDraftUrl(leetcodeUrl);
                  setEditingLeetcode((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b0b0e] px-3.5 py-2 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:border-[#FF1E38]/60 hover:text-white"
              >
                <PencilLine className="h-3.5 w-3.5" />
                <span>{editingLeetcode ? 'Cancel Edit' : 'Edit Profile URL'}</span>
              </button>

              <MagneticButton
                as="a"
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <span>View LeetCode Profile</span>
                <ExternalLink className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {editingLeetcode && (
            <form
              onSubmit={handleSaveLeetcodeUrl}
              className="mt-6 flex flex-col gap-3 rounded-xl border border-[#FF1E38]/35 bg-[#0b0b0e]/90 p-4 sm:flex-row sm:items-center"
            >
              <label htmlFor="leetcode-url-input" className="text-xs font-medium text-zinc-300 shrink-0">
                LeetCode Profile URL or Username:
              </label>
              <input
                id="leetcode-url-input"
                type="text"
                value={draftUrl}
                onChange={(e) => setDraftUrl(e.target.value)}
                placeholder="https://leetcode.com/u/your_username/"
                className="flex-1 rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E38] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#DC143C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#FF1E38]"
              >
                Save URL
              </button>
            </form>
          )}

          {/* Verified Stat Showcase Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <TiltCard className="leetcode-reveal p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF1E38]/35 bg-[#DC143C]/15 text-[#FF1E38]">
                <Flame className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Verified Milestone
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                {LEETCODE_DATA.verifiedStats.badgeTitle}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Earned through sustained daily problem-solving consistency across algorithms and data structures.
              </p>
            </TiltCard>

            <TiltCard className="leetcode-reveal p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF1E38]/35 bg-[#DC143C]/15 text-[#FF1E38]">
                <Code className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Problem Count
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tabular-nums text-white">
                {LEETCODE_DATA.verifiedStats.problemsSolved}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Practiced in {LEETCODE_DATA.verifiedStats.primaryLanguage}, focusing on clarity and complexity discipline.
              </p>
            </TiltCard>

            <TiltCard className="leetcode-reveal p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF1E38]/35 bg-[#DC143C]/15 text-[#FF1E38]">
                <Award className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Coding Achievements
              </p>
              <ul className="mt-3 space-y-2">
                {LEETCODE_DATA.verifiedStats.codingAchievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1E38]" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* INTERNSHIPS TIMELINE SECTION (Touch-and-Open Format, No Card Certificate Images) */}
      <section id="internships" className="relative border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#FF1E38] uppercase">
              <Briefcase className="h-4 w-4" />
              <span>06. Internships</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Industry Experience &amp; Verified Credentials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Tap or click any internship card below to open its official certificate view.
            </p>
          </div>

          <div className="relative pl-8 md:pl-12">
            {/* Animated Vertical Crimson Timeline Line */}
            <div
              aria-hidden="true"
              className="internship-timeline-line absolute top-3 bottom-3 left-3 w-[2px] bg-gradient-to-b from-[#FF1E38] via-[#DC143C] to-transparent shadow-[0_0_14px_rgba(255,30,56,0.5)] md:left-4"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {INTERNSHIPS.map((internship, idx) => (
                <div key={internship.id} className="internship-card-item relative">
                  {/* Timeline dot marker */}
                  <div
                    aria-hidden="true"
                    className="absolute top-7 -left-[27px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#FF1E38] bg-[#050505] shadow-[0_0_14px_#FF1E38] lg:hidden"
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedCert(internship)}
                    aria-label={`Open certificate for ${internship.company} — ${internship.role}`}
                    className="block h-full w-full cursor-pointer text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38]"
                  >
                    <TiltCard className="flex h-full flex-col justify-between p-6 md:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4 font-mono text-xs">
                          <span className="text-zinc-400">
                            0{idx + 1} · {internship.period}
                          </span>
                          {internship.status ? (
                            <span className="font-semibold text-[#FF1E38]">
                              {internship.status}
                            </span>
                          ) : (
                            <span className="text-zinc-500">{internship.certificateId}</span>
                          )}
                        </div>

                        <div className="mt-5 flex items-start justify-between gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF1E38]/35 bg-[#DC143C]/15 text-[#FF1E38] transition-transform duration-200 group-hover:scale-105">
                            <Award className="h-5 w-5" />
                          </div>
                          <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF1E38]" />
                        </div>

                        <h3 className="mt-5 font-display text-2xl font-extrabold text-white">
                          {internship.company}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-red-200">
                          {internship.role}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                          {internship.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-[#FF1E38]">
                        <span>Tap to Open Certificate</span>
                        <span className="font-mono text-[11px] text-zinc-500">
                          {internship.certificateId}
                        </span>
                      </div>
                    </TiltCard>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Preview Pop-up Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[#FF1E38]/45 bg-[#0b0b0e] p-6 shadow-[0_0_80px_rgba(220,20,60,0.34)] md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close certificate preview"
              onClick={() => setSelectedCert(null)}
              className="absolute top-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#050505] text-zinc-300 transition-colors hover:border-[#FF1E38] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 pr-10">
              <p className="font-mono text-xs tracking-wider text-[#FF1E38] uppercase">
                Internship Credential
              </p>
              <h3
                id="certificate-modal-title"
                className="mt-1 font-display text-2xl font-extrabold text-white"
              >
                {selectedCert.company}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                {selectedCert.role}
                {selectedCert.status ? ` · ${selectedCert.status}` : ''}
              </p>
            </div>

            <CertificatePreview internship={selectedCert} expanded />

            <p className="mt-4 text-xs text-zinc-400">
              {selectedCert.summary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
