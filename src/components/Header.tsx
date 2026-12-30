import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface HeaderProps {
  whatsappNumber: string;
  announcementEnabled?: boolean;
  announcementText?: string;
}

const NAV_LINKS = [
  { label: 'Opportunities', href: '#opportunities' },
  { label: 'Packages', href: '#packages' },
  { label: 'Presentation', href: '#presentation' },
  { label: 'About Dibya', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export const Header: React.FC<HeaderProps> = ({
  whatsappNumber,
  announcementEnabled,
  announcementText,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {announcementEnabled && announcementText && (
        <div className="brand-gradient-bg px-4 py-2 text-center text-xs sm:text-sm font-medium text-white">
          {announcementText}
        </div>
      )}
      <div className="border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="focus:outline-none">
            <BrandLogo />
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.general, 'header_whatsapp')
              }
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#22C55E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-green-600 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sm:hidden">Chat</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200/80 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
