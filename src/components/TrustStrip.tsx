import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  return (
    <section className="border-y border-slate-200/80 bg-slate-50/70 py-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            iDigitalPreneur — <strong className="font-semibold text-ink">IDIGITALPRENEUR PRIVATE LIMITED</strong>, registered in India since 2020
          </span>
        </div>

        <a
          href="https://www.mca.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50"
        >
          Verify on MCA
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
};
