import React, { useMemo } from 'react';
import { ExternalLink, FileCheck2, ShieldCheck } from 'lucide-react';
import type { CertificateItem, SiteSettings } from '../types';

interface LegalVerificationSectionProps {
  settings: SiteSettings;
}

export const LegalVerificationSection: React.FC<LegalVerificationSectionProps> = ({
  settings,
}) => {
  const certificates = useMemo<CertificateItem[]>(() => {
    try {
      const parsed = JSON.parse(settings.certificates || '[]');
      return Array.isArray(parsed)
        ? parsed.filter((c) => c && typeof c.url === 'string' && c.url.trim())
        : [];
    } catch {
      return [];
    }
  }, [settings.certificates]);

  return (
    <section className="section-pastel-aurora py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-card">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Company Verification Details
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {settings.legal_company_name}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Official Government-Registered Partner Platform Details
              </p>
            </div>

            <a
              href="https://www.mca.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="brand-gradient-bg btn-shine inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
            >
              MCA Par Verify Karo
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                CIN Number
              </span>
              <p className="mt-1 text-sm font-bold text-ink break-all">
                {settings.legal_cin || 'U74999DL2020PTC370297'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                GSTIN
              </span>
              <p className="mt-1 text-sm font-bold text-ink break-all">
                {settings.legal_gstin || '07AAFCI8169N1ZU'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                PAN
              </span>
              <p className="mt-1 text-sm font-bold text-ink break-all">
                {settings.legal_pan || 'AAFCI8169N'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                GST Registered
              </span>
              <p className="mt-1 text-sm font-bold text-ink">
                {settings.legal_gst_date || '06 March 2021'}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Registered Address
            </span>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-700">
              {settings.legal_address}
            </p>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-500">
            <strong>Honest Note:</strong> MCA registration sirf ye prove karta hai ki company legally exist karti hai — ye income ki guarantee nahi hai.
          </p>

          {/* Admin-managed Certificates / Documents */}
          {certificates.length > 0 && (
            <div className="mt-6 border-t border-slate-200/80 pt-6">
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                <FileCheck2 className="h-4 w-4 text-emerald-600" />
                Official Certificates & Documents
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm transition hover:border-indigo-300"
                  >
                    <img
                      src={doc.url}
                      alt={doc.title}
                      className="h-44 w-full rounded-xl object-cover"
                      loading="lazy"
                    />
                    <p className="mt-2 px-1 text-xs font-semibold text-slate-700 group-hover:text-indigo-600">
                      {doc.title}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
