import React, { useState } from 'react';
import { ExternalLink, MessageCircle, Play } from 'lucide-react';
import { parseYouTubeUrl } from '../lib/youtube';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface PresentationSectionProps {
  videoUrl: string;
  whatsappNumber: string;
}

export const PresentationSection: React.FC<PresentationSectionProps> = ({
  videoUrl,
  whatsappNumber,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const parsed = parseYouTubeUrl(videoUrl);

  if (!parsed) return null;

  return (
    <section id="presentation" className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            Video Presentation
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Pehle Presentation Dekho, Phir Decide Karo
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Is video me poora business model, courses aur earning process aasaan bhasha me samjhaya gaya hai.
          </p>
        </div>

        {/* Lazy-loaded Video Player */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl">
          <div className="relative aspect-video w-full">
            {isPlaying ? (
              <iframe
                src={parsed.embedUrl}
                title="iDigitalPreneur Presentation Video"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="group relative flex h-full w-full items-center justify-center focus:outline-none"
                aria-label="Play presentation video"
              >
                <img
                  src={parsed.thumbnailUrl}
                  alt="Presentation Video Thumbnail"
                  className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-900/35 transition group-hover:bg-slate-900/25" />
                <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white/95 text-indigo-600 shadow-2xl transition group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-indigo-600" />
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Mandatory Fallback & Follow-up Buttons */}
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={parsed.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-gradient-bg inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 sm:w-auto"
          >
            <ExternalLink className="h-4 w-4" />
            YouTube Par Dekho
          </a>

          <button
            type="button"
            onClick={() =>
              openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.videoQuestion, 'video_question')
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-green-600 sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Video Ke Baad Sawaal Poochho
          </button>
        </div>
      </div>
    </section>
  );
};
