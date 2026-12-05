import {Award} from 'lucide-react';
import type {InternshipEntry} from '../data/portfolioData';
import {PORTFOLIO_OWNER} from '../data/portfolioData';

interface CertificatePreviewProps {
  internship: InternshipEntry;
  expanded?: boolean;
}

export function CertificatePreview({internship, expanded = false}: CertificatePreviewProps) {
  if (internship.customCertificateImage) {
    return (
      <div className="relative w-full overflow-hidden rounded-xl border border-[#FF1E38]/30 bg-[#08080b] p-2">
        <img
          src={internship.customCertificateImage}
          alt={`${internship.company} certificate for ${PORTFOLIO_OWNER.fullName}`}
          referrerPolicy="no-referrer"
          className={`w-full rounded-lg object-contain ${expanded ? 'max-h-[62vh]' : 'aspect-[4/3]'}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#FF1E38]/30 bg-gradient-to-br from-[#0e0e12] via-[#070709] to-[#12070a] select-none ${
        expanded ? 'p-6 md:p-10' : 'p-4'
      }`}
    >
      {/* Architectural double crimson border */}
      <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#DC143C]/40" />
      <div className="pointer-events-none absolute inset-3.5 rounded-md border border-white/10" />

      {/* Corner geometric accents */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 border-t-2 border-l-2 border-[#FF1E38]" />
      <div className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 border-t-2 border-r-2 border-[#FF1E38]" />
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-[#FF1E38]" />
      <div className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b-2 border-r-2 border-[#FF1E38]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-between text-center">
        {/* Top crest */}
        <div className="flex flex-col items-center gap-1 pt-1">
          <div
            className={`flex items-center justify-center rounded-full border border-[#FF1E38]/50 bg-[#DC143C]/15 text-[#FF1E38] ${
              expanded ? 'h-12 w-12' : 'h-8 w-8'
            }`}
          >
            <Award className={expanded ? 'h-6 w-6' : 'h-4 w-4'} />
          </div>
          <span
            className={`font-mono tracking-[0.22em] text-zinc-400 uppercase ${
              expanded ? 'text-xs mt-1' : 'text-[9px]'
            }`}
          >
            Internship Certificate
          </span>
        </div>

        {/* Center recipient & company */}
        <div className="space-y-1 px-2">
          <p className={`text-zinc-400 ${expanded ? 'text-xs' : 'text-[10px]'}`}>
            Presented to
          </p>
          <p
            className={`font-display font-extrabold tracking-tight text-white ${
              expanded ? 'text-2xl md:text-3xl' : 'text-sm md:text-base'
            }`}
          >
            {PORTFOLIO_OWNER.fullName}
          </p>
          <p
            className={`font-medium text-[#FF1E38] ${
              expanded ? 'text-base md:text-lg pt-1' : 'text-xs'
            }`}
          >
            {internship.role}
          </p>
          <p className={`text-zinc-300 font-medium ${expanded ? 'text-sm' : 'text-[11px]'}`}>
            {internship.company}
          </p>
        </div>

        {/* Footer metadata */}
        <div
          className={`flex w-full items-center justify-between border-t border-white/10 pt-2 px-3 font-mono text-zinc-400 ${
            expanded ? 'text-xs' : 'text-[9px]'
          }`}
        >
          <span>{internship.certificateId}</span>
          <span>{internship.status ?? internship.period}</span>
        </div>
      </div>
    </div>
  );
}
