import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import type { SiteSettings } from '../types';
import { BrandLogo } from './BrandLogo';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface FooterProps {
  settings: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#111827] pb-24 pt-12 text-slate-300 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandLogo darkText={false} />
            <p className="mt-3 max-w-sm text-xs sm:text-sm leading-relaxed text-slate-400">
              iDigitalPreneur (IDP) ke digital skill courses aur work-from-home opportunities ke liye honest guidance aur personal consultation.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-3.5 py-2 text-xs font-medium text-white transition hover:border-indigo-500"
                >
                  <Instagram className="h-4 w-4 text-pink-400" />
                  Instagram
                </a>
              )}

              <button
                type="button"
                onClick={() =>
                  openWhatsApp(settings.whatsapp_number, WHATSAPP_MESSAGES.general, 'footer_whatsapp')
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-3.5 py-2 text-xs font-medium text-white transition hover:border-emerald-500"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp
              </button>

              {settings.contact_email && (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="inline-flex min-h-[44px] max-w-full items-center gap-1.5 break-all rounded-xl border border-slate-700 bg-slate-800/70 px-3.5 py-2 text-xs font-medium text-white transition hover:border-indigo-500"
                >
                  <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
                  {settings.contact_email}
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <a href="/#opportunities" className="hover:text-white transition">
                  Opportunities
                </a>
              </li>
              <li>
                <a href="/#packages" className="hover:text-white transition">
                  Packages
                </a>
              </li>
              <li>
                <a href="/#presentation" className="hover:text-white transition">
                  Presentation
                </a>
              </li>
              <li>
                <a href="/#about" className="hover:text-white transition">
                  About Dibya
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-white transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Policies & Legal
            </h4>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-white transition">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/earnings-disclaimer" className="hover:text-white transition">
                  Earnings Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Partner Company Details
            </h4>
            <div className="mt-3 space-y-1.5 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">{settings.legal_company_name}</p>
              {settings.legal_cin && <p>CIN: {settings.legal_cin}</p>}
              {settings.legal_gstin && <p>GSTIN: {settings.legal_gstin}</p>}
              {settings.legal_pan && <p>PAN: {settings.legal_pan}</p>}
              {settings.legal_address && <p>Address: {settings.legal_address}</p>}
            </div>
          </div>
        </div>

        {/* Disclaimers */}
        <div className="mt-10 space-y-2 border-t border-slate-800 pt-6 text-[11px] sm:text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-300">Affiliate Disclosure:</strong> Dibya (Dibya Business Consultancy) iDigitalPreneur ka ek independent affiliate/partner hai aur referrals ke through commission earn kar sakta hai.
          </p>
          <p>
            <strong className="text-slate-300">Earnings Disclaimer:</strong> Yahan koi guaranteed ya fixed income claim nahi ki jati. Results har individual ke effort, skill application aur consistency par depend karte hain.
          </p>
          <p className="pt-2 text-slate-500">
            © {year} Dibya Business Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
