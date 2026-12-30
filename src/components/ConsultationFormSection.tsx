import React, { useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import type { LeadInterest, PreferredTime } from '../types';
import { submitLead } from '../lib/api';
import { captureUtmParams } from '../lib/utm';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';
import { trackEvent } from '../lib/pixel';

interface ConsultationFormSectionProps {
  whatsappNumber: string;
}

const INTEREST_OPTIONS: LeadInterest[] = [
  'Affiliate Marketing',
  'Freelancing & Digital Skills',
  'Package ki jaankari',
  'Not Sure',
];

const TIME_OPTIONS: PreferredTime[] = ['Morning', 'Afternoon', 'Evening'];

export const ConsultationFormSection: React.FC<ConsultationFormSectionProps> = ({
  whatsappNumber,
}) => {
  const [name, setName] = useState('');
  const [whatsappInput, setWhatsappInput] = useState('');
  const [city, setCity] = useState('');
  const [interest, setInterest] = useState<LeadInterest>('Package ki jaankari');
  const [preferredTime, setPreferredTime] = useState<PreferredTime>('Evening');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    city: string;
    interest: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Silent honeypot check
    if (honeypot.trim() !== '') {
      setSubmittedData({ name: name || 'Friend', city: city || 'India', interest });
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = whatsappInput.replace(/\D/g, '');
    const cleanCity = city.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Kripya apna poora naam likhein.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone) && !/^[0-9]{10}$/.test(cleanPhone)) {
      setErrorMsg('Kripya 10-digit ka valid WhatsApp number daalein.');
      return;
    }
    if (cleanCity.length < 2) {
      setErrorMsg('Kripya apne shehar (city) ka naam likhein.');
      return;
    }
    if (!consent) {
      setErrorMsg('Aage badhne ke liye consent checkbox par tick karein.');
      return;
    }

    setSubmitting(true);
    const utm = captureUtmParams();
    const res = await submitLead({
      name: cleanName,
      whatsapp_number: cleanPhone,
      city: cleanCity,
      interest,
      preferred_time: preferredTime,
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
      referrer: utm.referrer,
    });
    setSubmitting(false);

    if (res.error) {
      setErrorMsg(res.error);
      return;
    }

    trackEvent('Lead', { content_name: interest });
    setSubmittedData({ name: cleanName, city: cleanCity, interest });
  };

  return (
    <section id="consultation-form" className="bg-slate-50/80 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-glass">
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              Free 1-on-1 Consultation
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Book Free Consultation
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600">
              2 minute lagega. Koi spam nahi, sirf consultation ke liye contact karenge.
            </p>
          </div>

          {submittedData ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="mt-3 text-xl font-bold text-ink">
                Thank you, {submittedData.name}!
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Aapki details save ho gayi hain. Ab neeche diye button par click karke WhatsApp par seedha Dibya se chat shuru karein.
              </p>

              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    whatsappNumber,
                    WHATSAPP_MESSAGES.afterForm(
                      submittedData.name,
                      submittedData.city,
                      submittedData.interest
                    ),
                    'after_form_whatsapp'
                  )
                }
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-6 py-4 text-base font-bold text-white shadow-lg shadow-green-500/20 transition hover:bg-green-600"
              >
                <MessageCircle className="h-5 w-5" />
                Ab WhatsApp Par Chat Shuru Karo
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website</label>
                <input
                  id="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="lead-name" className="block text-xs sm:text-sm font-semibold text-ink">
                  Full Name *
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  placeholder="Apna poora naam likhein"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base sm:text-sm text-ink outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-phone" className="block text-xs sm:text-sm font-semibold text-ink">
                    WhatsApp Number (10 digits) *
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    placeholder="e.g. 9876543210"
                    value={whatsappInput}
                    onChange={(e) => setWhatsappInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base sm:text-sm text-ink outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                  />
                </div>

                <div>
                  <label htmlFor="lead-city" className="block text-xs sm:text-sm font-semibold text-ink">
                    City *
                  </label>
                  <input
                    id="lead-city"
                    type="text"
                    required
                    placeholder="e.g. Bhubaneswar, Jaipur"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base sm:text-sm text-ink outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-interest" className="block text-xs sm:text-sm font-semibold text-ink">
                    Aapko Kis Cheez Me Interest Hai? *
                  </label>
                  <select
                    id="lead-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value as LeadInterest)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base sm:text-sm text-ink outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-time" className="block text-xs sm:text-sm font-semibold text-ink">
                    Baat Karne Ka Sahi Time *
                  </label>
                  <select
                    id="lead-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value as PreferredTime)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base sm:text-sm text-ink outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="flex min-h-[44px] items-start gap-3 py-1 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span>
                  Main agree karta/karti hoon ki Dibya Business Consultancy mujhe WhatsApp/call par consultation ke liye contact kar sakti hai.
                </span>
              </label>

              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="brand-gradient-bg inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-95 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Submit ho raha hai...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Free Consultation Book Karein
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
