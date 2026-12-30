import React from 'react';
import { Eye, MessageCircle } from 'lucide-react';
import type { DashboardScreenshot } from '../types';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface TransparencySectionProps {
  screenshotsJson: string;
  whatsappNumber: string;
}

export const TransparencySection: React.FC<TransparencySectionProps> = ({
  screenshotsJson,
  whatsappNumber,
}) => {
  let screenshots: DashboardScreenshot[] = [];
  try {
    const parsed = JSON.parse(screenshotsJson || '[]');
    if (Array.isArray(parsed)) {
      screenshots = parsed.filter((s) => s && typeof s.url === 'string' && s.url.trim());
    }
  } catch {
    screenshots = [];
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-6 sm:p-10 shadow-card">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
                <Eye className="h-3.5 w-3.5" />
                Live Proof on Consultation
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Real Dashboard Aur Activity Live Dekhein
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Hum website par koi fake screenshots ya exaggerated numbers nahi lagate. Real dashboard, course portal, activity aur payout process consultation ke dauran WhatsApp / live call par seedha dikhaya jata hai.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.general, 'transparency_whatsapp')
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              Live Dashboard Dekho
            </button>
          </div>

          {screenshots.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {screenshots.map((shot) => (
                <figure
                  key={shot.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
                >
                  <img
                    src={shot.url}
                    alt={shot.caption || 'Dashboard activity screenshot'}
                    className="h-52 w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                  {shot.caption && (
                    <figcaption className="px-2 py-2 text-xs text-slate-600">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          <p className="mt-6 border-t border-slate-200/80 pt-4 text-xs text-slate-500">
            <strong>Earnings Disclaimer:</strong> Results har vyakti ke liye alag hote hain aur aapki mehnat, seekhne ki speed aur consistency par depend karte hain. Koi fixed ya guaranteed income promise nahi ki jati.
          </p>
        </div>
      </div>
    </section>
  );
};
