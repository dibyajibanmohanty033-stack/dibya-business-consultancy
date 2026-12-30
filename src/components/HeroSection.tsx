import React from 'react';
import { ArrowDown, CheckCircle2, MessageCircle, Smartphone } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  photoUrl: string;
  whatsappNumber: string;
}

const TRUST_CHIPS = [
  'Smartphone se shuru',
  'Personal guidance',
  'Price pehle se clear',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  headline,
  subheadline,
  photoUrl,
  whatsappNumber,
}) => {
  return (
    <section id="top" className="hero-pastel-mesh relative overflow-hidden pt-5 pb-12 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="animate-fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/80 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-indigo-700 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Work From Home with iDigitalPreneur
            </div>

            <h1 className="mt-3.5 text-[26px] font-extrabold leading-[1.18] tracking-tight text-ink sm:mt-5 sm:text-4xl lg:text-[46px]">
              {headline}
            </h1>

            {/* Mobile-only compact glassy mentor card so photo + WhatsApp CTA are both visible above the fold at 375px */}
            <div className="mt-4 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-emerald-400 p-[1.5px] shadow-glass lg:hidden">
              <div className="flex items-center gap-3.5 rounded-[14px] bg-white/95 p-2.5 backdrop-blur">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white border border-slate-100">
                  <img
                    src={photoUrl || '/images/dibya-profile.jpg'}
                    alt="Dibya — Digital Business Guide"
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                    <Smartphone className="h-3 w-3" />
                    Your smartphone is your office
                  </span>
                  <p className="mt-1 text-sm font-bold text-ink truncate">Dibya — Your Guide</p>
                  <p className="text-[11px] text-slate-500">1-on-1 Personal Support</p>
                </div>
              </div>
            </div>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-lg">
              {subheadline}
            </p>

            {/* CTAs */}
            <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.general, 'hero_whatsapp')
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-green-500/20 transition hover:bg-green-600 active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Par Baat Karo
              </button>

              <a
                href="#packages"
                className="brand-gradient-bg inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-95 active:scale-[0.98]"
              >
                Packages Dekho
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            {/* Trust Chips */}
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-2.5">
              {TRUST_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 shadow-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Desktop Photo Card */}
          <div className="animate-fade-up hidden lg:col-span-5 lg:block" style={{ animationDelay: '0.1s' }}>
            <div className="relative mx-auto max-w-[360px] lg:max-w-none">
              {/* Soft gradient glow */}
              <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-emerald-400/25 blur-xl" />

              <div className="relative rounded-[24px] bg-gradient-to-br from-indigo-500 via-violet-500 to-emerald-400 p-[2px] shadow-glass">
                <div className="glass-card overflow-hidden rounded-[22px] bg-white p-3 sm:p-4">
                  {/* Top floating pill */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                      <Smartphone className="h-3.5 w-3.5 text-indigo-600" />
                      Your smartphone is your office
                    </span>
                  </div>

                  {/* Uploaded photo exactly as uploaded */}
                  <div className="overflow-hidden rounded-2xl bg-white">
                    <img
                      src={photoUrl || '/images/dibya-profile.jpg'}
                      alt="Dibya — Digital Business Guide at Dibya Business Consultancy"
                      className="h-auto w-full object-cover object-top"
                      loading="eager"
                    />
                  </div>

                  {/* Name plate */}
                  <div className="mt-3 flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/90 px-4 py-3">
                    <div>
                      <p className="text-sm font-bold text-ink">Dibya — Your Guide</p>
                      <p className="text-xs text-slate-500">Dibya Business Consultancy</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      1-on-1 Support
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
