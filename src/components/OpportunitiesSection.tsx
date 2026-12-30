import React from 'react';
import { Briefcase, Check, MessageCircle, Share2 } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface OpportunitiesSectionProps {
  whatsappNumber: string;
}

export const OpportunitiesSection: React.FC<OpportunitiesSectionProps> = ({
  whatsappNumber,
}) => {
  return (
    <section id="opportunities" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            2 Practical Ways to Start
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Apne Goal Ke Hisaab Se Sahi Raasta Chuno
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Aap skills seekh kar clients ke liye kaam kar sakte ho, ya digital products ko promote karke commission model samajh sakte ho.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Card A: Affiliate Marketing */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card transition hover:border-indigo-200">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Share2 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">Affiliate Marketing</h3>
              <p className="mt-2 text-sm text-slate-600">
                iDigitalPreneur ke digital course packages ko sahi tareeke se promote karna aur commission-based model samajhna.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  'Digital products ko social media ke through promote karo',
                  'Organic lead generation aur WhatsApp consultation flow seekho',
                  'Personal branding aur content creation ki basics',
                  'Transparent commission-based model ko step-by-step samjho',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl bg-slate-50 p-3.5 text-xs sm:text-sm text-slate-700">
                <strong className="text-ink">Yeh mere liye hai</strong> agar mujhe phone se social media aur communication skills use karke kaam karna pasand hai.
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.affiliate, 'opportunity_affiliate')
              }
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              Affiliate Details WhatsApp Par Lo
            </button>
          </div>

          {/* Card B: Freelancing & Digital Skills */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card transition hover:border-violet-200">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">Freelancing & Digital Skills</h3>
              <p className="mt-2 text-sm text-slate-600">
                In-demand digital skills seekho, apna portfolio banao aur businesses ya clients ke liye kaam karna shuru karo.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  'Video editing, Reels editing aur graphic design (Canva)',
                  'Digital marketing, Meta Ads aur content creation',
                  'AI tools aur smart prompt engineering',
                  'Apna portfolio bana kar freelancing clients ke liye kaam karo',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl bg-slate-50 p-3.5 text-xs sm:text-sm text-slate-700">
                <strong className="text-ink">Yeh mere liye hai</strong> agar mujhe koi solid skill seekh kar freelance projects ya career growth chahiye.
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.freelancing, 'opportunity_freelancing')
              }
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              Freelancing Details WhatsApp Par Lo
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs sm:text-sm font-medium text-slate-500">
          Seekhna, client/lead lana aur earning — ye teen alag stages hain. Result effort par depend karta hai.
        </p>
      </div>
    </section>
  );
};
