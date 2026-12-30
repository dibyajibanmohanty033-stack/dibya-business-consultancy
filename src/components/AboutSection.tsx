import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface AboutSectionProps {
  photoUrl: string;
  aboutText: string;
  instagramUrl: string;
  whatsappNumber: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  photoUrl,
  aboutText,
  instagramUrl,
  whatsappNumber,
}) => {
  return (
    <section id="about" className="bg-slate-50/70 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-card md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
              <img
                src={photoUrl || '/images/dibya-profile.jpg'}
                alt="Dibya — Founder of Dibya Business Consultancy"
                className="h-auto w-full rounded-2xl object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
              Meet Your Mentor
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Dibya
            </h2>
            <p className="text-sm font-semibold text-indigo-600">
              Dibya Business Consultancy
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              {aboutText}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-gradient-bg inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <Instagram className="h-4 w-4" />
                  @dibyajibanmohanty
                </a>
              )}

              <button
                type="button"
                onClick={() =>
                  openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.general, 'about_whatsapp')
                }
                className="inline-flex items-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-600"
              >
                <MessageCircle className="h-4 w-4" />
                Dibya Se Baat Karein
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
