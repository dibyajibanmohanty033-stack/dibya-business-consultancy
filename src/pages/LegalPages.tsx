import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/seed';
import { fetchPublicSiteData } from '../lib/api';
import { BrandLogo } from '../components/BrandLogo';
import { Footer } from '../components/Footer';
import type { SiteSettings } from '../types';

interface LegalLayoutProps {
  title: string;
  children: (settings: SiteSettings) => React.ReactNode;
}

const LegalLayout: React.FC<LegalLayoutProps> = ({ title, children }) => {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPublicSiteData().then((res) => setSettings(res.settings));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-ink flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/">
            <BrandLogo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-card">
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {title}
          </h1>
          <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
            {children(settings)}
          </div>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <LegalLayout title="Privacy Policy">
    {(settings) => (
      <>
        <p>
          <strong>Dibya Business Consultancy</strong> aapki privacy ka poora samman karta hai. Jab aap hamara consultation form bharte hain, toh hum sirf aapka Naam, WhatsApp number, City, Interest aur Preferred Call Time collect karte hain.
        </p>
        <h2 className="text-lg font-bold text-ink">1. Aapka Data Kaise Use Hota Hai</h2>
        <p>
          Aapka data sirf aapse WhatsApp ya phone par consultation aur iDigitalPreneur course packages ki jaankari dene ke liye use hota hai. Hum aapka number kisi third-party marketer ko nahi bechte aur koi spam calls nahi karte.
        </p>
        <h2 className="text-lg font-bold text-ink">2. Analytics & Cookies</h2>
        <p>
          Website performance aur ad campaigns (jaise Meta Ads) samajhne ke liye basic UTM parameters aur standard analytics tools use ho sakte hain.
        </p>
        <h2 className="text-lg font-bold text-ink">3. Data Removal / Contact</h2>
        <p>
          Agar aap chahte hain ki aapki details hamare database se hata di jayein, toh humein email karein:{' '}
          <a href={`mailto:${settings.contact_email}`} className="font-semibold text-indigo-600 underline">
            {settings.contact_email}
          </a>.
        </p>
      </>
    )}
  </LegalLayout>
);

export const TermsPage: React.FC = () => (
  <LegalLayout title="Terms & Conditions">
    {(settings) => (
      <>
        <p>
          Is website (<strong>Dibya Business Consultancy</strong>) ko use karke aap neeche diye gaye simple terms se agree karte hain:
        </p>
        <h2 className="text-lg font-bold text-ink">1. Consultancy Role & Affiliate Disclosure</h2>
        <p>
          Dibya Business Consultancy iDigitalPreneur (IDIGITALPRENEUR PRIVATE LIMITED) ka ek independent affiliate/partner hai. Courses aur platform access official iDigitalPreneur portal ke through milte hain.
        </p>
        <h2 className="text-lg font-bold text-ink">2. Official Platform Terms</h2>
        <p>
          Course enrollment, payments, aur platform usage par iDigitalPreneur ke official terms and conditions bhi lagu hote hain:{' '}
          <a
            href="https://idigitalpreneur.com/terms-and-condition"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-indigo-600 underline"
          >
            idigitalpreneur.com/terms-and-condition
            <ExternalLink className="h-3.5 w-3.5" />
          </a>.
        </p>
        <h2 className="text-lg font-bold text-ink">3. Contact</h2>
        <p>
          Kisi bhi sawaal ke liye sampark karein:{' '}
          <a href={`mailto:${settings.contact_email}`} className="font-semibold text-indigo-600 underline">
            {settings.contact_email}
          </a>.
        </p>
      </>
    )}
  </LegalLayout>
);

export const RefundPolicyPage: React.FC = () => (
  <LegalLayout title="Refund Policy">
    {(settings) => (
      <>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 text-sm text-indigo-950">
          Course packages iDigitalPreneur ke official platform par purchase kiye jate hain, isliye <strong>iDigitalPreneur ki official refund policy</strong> hi lagu hoti hai.
        </div>

        <h2 className="text-lg font-bold text-ink">Official iDigitalPreneur Refund Terms</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>72-Hour Window:</strong> Purchase ke <strong>72 hours</strong> ke andar hi refund request submit ki ja sakti hai. 72 hours ke baad koi refund request accept nahi ki jati.
          </li>
          <li>
            <strong>Deductions:</strong> Approved refund me se <strong>2% payment gateway fee + 5% processing fee</strong> deduct ki jati hai.
          </li>
          <li>
            <strong>Token Amount:</strong> Agar koi token amount pay kiya gaya hai, toh woh <strong>strictly non-refundable</strong> hota hai.
          </li>
          <li>
            <strong>Official Refund Email:</strong> Refund request seedha{' '}
            <a href="mailto:refunds@idigitalpreneur.com" className="font-semibold text-indigo-600 underline">
              refunds@idigitalpreneur.com
            </a>{' '}
            par bhejni hoti hai.
          </li>
        </ul>

        <p>
          Official policy page:{' '}
          <a
            href="https://idigitalpreneur.com/terms-and-condition"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-indigo-600 underline"
          >
            https://idigitalpreneur.com/terms-and-condition
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </p>

        <p>
          Guidance ke liye aap humein bhi email kar sakte hain:{' '}
          <a href={`mailto:${settings.contact_email}`} className="font-semibold text-indigo-600 underline">
            {settings.contact_email}
          </a>.
        </p>
      </>
    )}
  </LegalLayout>
);

export const EarningsDisclaimerPage: React.FC = () => (
  <LegalLayout title="Earnings Disclaimer">
    {(settings) => (
      <>
        <p>
          <strong>Dibya Business Consultancy</strong> aur <strong>iDigitalPreneur</strong> par di gayi saari jaankari educational aur skill-development purpose ke liye hai.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>No Guaranteed Income:</strong> Hum kisi bhi tarah ki fixed, automatic ya guaranteed earning ka wada nahi karte.
          </li>
          <li>
            <strong>Effort & Consistency:</strong> Koi bhi digital business, freelancing ya affiliate marketing aapke personal effort, seekhne ki dedication, time management aur market conditions par depend karta hai.
          </li>
          <li>
            <strong>Not Typical Results:</strong> Agar consultation ke dauran koi dashboard ya activity dikhayi jati hai, toh woh sirf ek example hai — woh har user ke liye typical ya guaranteed result nahi hai.
          </li>
        </ul>
        <p>
          Sawaal ke liye email karein:{' '}
          <a href={`mailto:${settings.contact_email}`} className="font-semibold text-indigo-600 underline">
            {settings.contact_email}
          </a>.
        </p>
      </>
    )}
  </LegalLayout>
);
