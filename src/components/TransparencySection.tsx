import React, { useMemo, useState } from 'react';
import { Eye, Maximize2, MessageCircle, ShieldAlert, X } from 'lucide-react';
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
  const [selected, setSelected] = useState<DashboardScreenshot | null>(null);

  const screenshots = useMemo<DashboardScreenshot[]>(() => {
    try {
      const parsed = JSON.parse(screenshotsJson || '[]');
      return Array.isArray(parsed)
        ? parsed.filter((s) => s && typeof s.url === 'string' && s.url.trim())
        : [];
    } catch {
      return [];
    }
  }, [screenshotsJson]);

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="glass-card rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-6 sm:p-10 shadow-card">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
                <Eye className="h-3.5 w-3.5" />
                Dashboard & Payout Transparency
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Real Dashboard Aur Payout Process Live Dekhein
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Hum website par koi fake screenshots ya exaggerated numbers nahi lagate. Live dashboard, RazorpayX payout confirmation aur real activity consultation ke dauran dikhaya jata hai.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.general, 'transparency_whatsapp')
              }
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              Live dashboard consultation me dikhaya jayega
            </button>
          </div>

          {screenshots.length > 0 && (
            <>
              <div className="mt-6 flex items-center gap-2 rounded-xl border border-amber-200/70 bg-amber-50/60 px-3.5 py-2 text-xs text-amber-900">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  Privacy ke liye personal account numbers / sensitive details blur ya hide ki gayi hain.
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {screenshots.map((shot) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setSelected(shot)}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 text-left shadow-sm transition hover:border-indigo-300"
                  >
                    <div className="relative overflow-hidden rounded-xl bg-slate-100">
                      {shot.media_type === 'video' ? (
                        <video
                          src={shot.url}
                          preload="metadata"
                          className="h-48 w-full object-cover"
                        />
                      ) : (
                        <img
                          src={shot.url}
                          alt={shot.title || shot.caption || 'Dashboard proof'}
                          className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      )}
                      <span className="absolute bottom-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/70 text-white backdrop-blur">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    {(shot.title || shot.caption) && (
                      <div className="px-2 py-2">
                        {shot.title && (
                          <p className="text-xs font-bold text-ink">{shot.title}</p>
                        )}
                        {shot.caption && (
                          <p className="mt-0.5 text-[11px] text-slate-500">{shot.caption}</p>
                        )}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}

          <p className="mt-6 border-t border-slate-200/80 pt-4 text-xs text-slate-500">
            <strong>Earnings Disclaimer:</strong> Results har vyakti ke liye alag hote hain aur aapki mehnat, seekhne ki speed aur consistency par depend karte hain. Koi fixed ya guaranteed income promise nahi ki jati.
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-slate-900"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" />
            </button>
            {selected.media_type === 'video' ? (
              <video
                src={selected.url}
                controls
                autoPlay
                className="max-h-[75vh] w-full rounded-2xl bg-black"
              />
            ) : (
              <img
                src={selected.url}
                alt={selected.title || 'Proof'}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />
            )}
            {(selected.title || selected.caption) && (
              <div className="px-3 py-2.5">
                {selected.title && <p className="text-sm font-bold text-ink">{selected.title}</p>}
                {selected.caption && (
                  <p className="text-xs text-slate-600">{selected.caption}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
