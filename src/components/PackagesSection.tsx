import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronUp, MessageCircle, Sparkles } from 'lucide-react';
import type { PackageItem } from '../types';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';
import { trackEvent } from '../lib/pixel';

interface PackagesSectionProps {
  packages: PackageItem[];
  whatsappNumber: string;
}

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  packages,
  whatsappNumber,
}) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || trackedRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackEvent('ViewContent', { content_name: 'packages_section' });
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleCourses = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="overflow-x-hidden bg-slate-50/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            100% Clear Pricing
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            iDigitalPreneur Course Packages
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Original price, promo price, convenience fee aur total payable — sab kuch pehle se saaf likha hai.
          </p>
        </div>

        {/* Mobile swipe hint */}
        <p className="mt-4 text-center text-xs font-medium text-indigo-600 md:hidden">
          ← Swipe karke saare 5 packages dekhein →
        </p>

        {/* Horizontal swipe on mobile, grid on md+ */}
        <div className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {packages.map((pkg) => {
            const isPro = pkg.name.toLowerCase() === 'pro';
            const totalPayable = pkg.promo_price + pkg.convenience_fee;
            const isOpen = Boolean(expandedIds[pkg.id]);

            return (
              <div
                key={pkg.id}
                className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none ${
                  isPro
                    ? 'rounded-[26px] bg-gradient-to-br from-indigo-500 via-violet-500 to-emerald-400 p-[2px] shadow-xl shadow-indigo-500/15'
                    : ''
                }`}
              >
                <div
                  className={`flex h-full flex-col justify-between rounded-3xl bg-white p-6 ${
                    isPro ? '' : 'border border-slate-200 shadow-card'
                  }`}
                >
                  <div>
                    {/* Header + Badge */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-extrabold text-ink">{pkg.name}</h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600">{pkg.tagline}</p>
                      </div>
                      {pkg.badge && (
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            isPro
                              ? 'brand-gradient-bg text-white'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    {/* Pricing Breakdown */}
                    <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50/90 p-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-sm font-medium text-slate-400 line-through">
                          {formatINR(pkg.original_price)}
                        </span>
                        <span className="text-3xl font-extrabold tracking-tight text-ink">
                          {formatINR(pkg.promo_price)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-indigo-600">
                        Dibya ke promo code ke saath
                      </p>

                      <div className="mt-3 space-y-1 border-t border-slate-200/80 pt-2.5 text-xs text-slate-600">
                        <div className="flex justify-between">
                          <span>Convenience fee</span>
                          <span className="font-medium text-slate-700">
                            {formatINR(pkg.convenience_fee)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-1 text-sm font-bold text-ink">
                          <span>Total payable</span>
                          <span className="rounded-full bg-emerald-100/90 px-3 py-0.5 text-emerald-800">
                            {formatINR(totalPayable)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Includes note for Premium Plus */}
                    {pkg.includes && (
                      <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-800">
                        {pkg.includes}
                      </div>
                    )}

                    {/* Expandable Courses Accordion */}
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => toggleCourses(pkg.id)}
                        className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <span className="inline-flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-indigo-600" />
                          Courses dekho ({pkg.courses.length})
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-slate-500" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-500" />
                        )}
                      </button>

                      {isOpen && (
                        <ul className="mt-2.5 max-h-52 space-y-1.5 overflow-y-auto rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-xs text-slate-700">
                          {pkg.courses.map((course, idx) => (
                            <li key={`${pkg.id}-c-${idx}`} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                              <span>{course}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* WhatsApp CTA */}
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        whatsappNumber,
                        WHATSAPP_MESSAGES.package(pkg.name),
                        `package_${pkg.name}`
                      )
                    }
                    className="btn-shine mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-600 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Is Package Ki Details Lo
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Package Comparison Table */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
            <h3 className="text-base sm:text-lg font-extrabold text-ink">
              Quick Package Comparison
            </h3>
            <p className="text-xs text-slate-500">
              Mobile par side-scroll karke saare 5 packages compare karein
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-xs font-bold text-slate-600">
                <tr>
                  <th className="sticky left-0 z-10 bg-slate-50 px-4 py-3.5 border-r border-slate-200">
                    Feature
                  </th>
                  {packages.map((p) => {
                    const isPro = p.name.toLowerCase() === 'pro';
                    return (
                      <th
                        key={p.id}
                        className={`px-4 py-3.5 ${
                          isPro ? 'bg-indigo-50/80 text-indigo-700' : ''
                        }`}
                      >
                        {p.name}
                        {isPro && (
                          <span className="ml-1.5 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                            Popular
                          </span>
                        )}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="sticky left-0 z-10 bg-white px-4 py-3 font-semibold text-ink border-r border-slate-200">
                    Promo Price
                  </td>
                  {packages.map((p) => (
                    <td
                      key={p.id}
                      className={`px-4 py-3 font-bold ${
                        p.name.toLowerCase() === 'pro' ? 'bg-indigo-50/40 text-indigo-700' : 'text-ink'
                      }`}
                    >
                      {formatINR(p.promo_price)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="sticky left-0 z-10 bg-white px-4 py-3 font-semibold text-ink border-r border-slate-200">
                    Total Payable (incl. ₹354 fee)
                  </td>
                  {packages.map((p) => (
                    <td
                      key={p.id}
                      className={`px-4 py-3 font-extrabold text-emerald-700 ${
                        p.name.toLowerCase() === 'pro' ? 'bg-indigo-50/40' : ''
                      }`}
                    >
                      {formatINR(p.promo_price + p.convenience_fee)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="sticky left-0 z-10 bg-white px-4 py-3 font-semibold text-ink border-r border-slate-200">
                    Courses
                  </td>
                  {packages.map((p) => (
                    <td
                      key={p.id}
                      className={`px-4 py-3 text-slate-600 ${
                        p.name.toLowerCase() === 'pro' ? 'bg-indigo-50/40' : ''
                      }`}
                    >
                      {p.courses.length} Courses
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="sticky left-0 z-10 bg-white px-4 py-3 font-semibold text-ink border-r border-slate-200">
                    Best For Whom
                  </td>
                  {packages.map((p) => (
                    <td
                      key={p.id}
                      className={`px-4 py-3 text-xs text-slate-600 ${
                        p.name.toLowerCase() === 'pro' ? 'bg-indigo-50/40' : ''
                      }`}
                    >
                      {p.tagline}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="sticky left-0 z-10 bg-white px-4 py-3 font-semibold text-ink border-r border-slate-200">
                    Lower Packages Included
                  </td>
                  {packages.map((p) => {
                    const hasAll = Boolean(p.includes);
                    return (
                      <td
                        key={p.id}
                        className={`px-4 py-3 ${
                          p.name.toLowerCase() === 'pro' ? 'bg-indigo-50/40' : ''
                        }`}
                      >
                        {hasAll ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                            <Check className="h-3 w-3" /> All 4 Included
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-8 text-center text-xs sm:text-sm font-medium text-slate-600">
          Promo code aur enrollment process consultation me step-by-step samjhaya jayega. Koi hidden charge nahi — total payable upar clear likha hai.
        </p>
      </div>
    </section>
  );
};
