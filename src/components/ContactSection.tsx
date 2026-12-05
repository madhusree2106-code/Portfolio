import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {CONTACT_LINKS, PORTFOLIO_OWNER} from '../data/portfolioData';
import {MagneticButton} from './MagneticButton';
import {TiltCard} from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [sentNotice, setSentNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cards = [
    {
      id: 'linkedin',
      title: 'LinkedIn',
      actionLabel: 'View My Profile',
      description: 'Connect professionally, view academic milestones, and follow engineering updates.',
      href: CONTACT_LINKS.linkedinUrl,
      external: true,
      icon: <Linkedin className="h-6 w-6 text-[#FF1E38]" />,
      note: CONTACT_LINKS.linkedinPlaceholderNote,
    },
    {
      id: 'github',
      title: 'GitHub',
      actionLabel: 'Explore My Code',
      description: 'Browse repositories, InternVerse AI, Feelio, and ongoing Java & web builds.',
      href: CONTACT_LINKS.githubUrl,
      external: true,
      icon: <Github className="h-6 w-6 text-[#FF1E38]" />,
      note: 'github.com/madhusree2106-code',
    },
    {
      id: 'email',
      title: 'Email',
      actionLabel: 'Send Me a Message',
      description: 'Reach out directly for internship roles, collaborative projects, or inquiries.',
      href: `mailto:${CONTACT_LINKS.emailAddress}`,
      external: false,
      icon: <Mail className="h-6 w-6 text-[#FF1E38]" />,
      note: CONTACT_LINKS.emailAddress,
    },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim() || `Portfolio Inquiry from ${trimmedName || 'Visitor'}`;
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    const emailBody = `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${CONTACT_LINKS.emailAddress}?subject=${encodeURIComponent(trimmedSubject)}&body=${encodeURIComponent(emailBody)}`;

    setSentNotice(true);
    window.location.href = mailtoHref;
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${CONTACT_LINKS.emailAddress}\nFrom: ${senderName || 'Visitor'} (${senderEmail || 'no-reply'})\nSubject: ${subject || 'Portfolio Inquiry'}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      <section
        id="contact"
        ref={sectionRef}
        className="relative border-t border-white/10 py-24 md:py-32"
      >
        {/* Subtle bottom crimson atmospheric glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#DC143C]/12 via-transparent to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-6">
          <div className="contact-reveal max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#FF1E38] uppercase">
              <MessageSquare className="h-4 w-4" />
              <span>07. Contact</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              {CONTACT_LINKS.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
              {CONTACT_LINKS.subheading}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {cards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="contact-reveal block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38]"
              >
                <TiltCard className="h-full p-6 md:p-7">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF1E38]/35 bg-[#DC143C]/15">
                          {card.icon}
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF1E38]" />
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-extrabold text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#FF1E38]">
                        {card.actionLabel}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {card.description}
                      </p>
                    </div>

                    <p className="border-t border-white/10 pt-4 font-mono text-xs text-zinc-500">
                      {card.note}
                    </p>
                  </div>
                </TiltCard>
              </a>
            ))}
          </div>

          {/* Direct Message Send Format */}
          <div className="contact-reveal mt-10 rounded-2xl border border-white/10 bg-[#0b0b0e]/85 p-6 backdrop-blur-md md:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tracking-[0.2em] text-[#FF1E38] uppercase">
                  Direct Message
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  Send a Message
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Compose your message directly below. Submitting opens your email client pre-addressed to{' '}
                  <span className="text-zinc-200">{CONTACT_LINKS.emailAddress}</span>, or you can copy the formatted message with one click.
                </p>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-4 lg:col-span-8" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FF1E38] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FF1E38] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship opportunity, project collaboration, or inquiry"
                    className="w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FF1E38] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full resize-y rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#FF1E38] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#FF1E38]">
                    {formError}
                  </p>
                )}

                {sentNotice && (
                  <p role="status" className="text-xs font-medium text-red-200">
                    Your email draft has been opened. If your browser didn&apos;t launch an email app, use &ldquo;Copy Formatted Message&rdquo; below.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticButton type="submit" variant="primary">
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#FF1E38]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E38]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF1E38]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-zinc-400" />
                        <span>Copy Formatted Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-[#050505]/90 py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_OWNER.fullName} · {PORTFOLIO_OWNER.role}
          </p>
          <a
            href="#home"
            className="font-medium text-zinc-300 transition-colors hover:text-[#FF1E38]"
          >
            Back to Top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
