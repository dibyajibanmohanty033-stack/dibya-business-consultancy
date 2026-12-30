import React from 'react';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../lib/whatsapp';

interface MobileStickyBarProps {
  whatsappNumber: string;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ whatsappNumber }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <button
          type="button"
          onClick={() =>
            openWhatsApp(whatsappNumber, WHATSAPP_MESSAGES.general, 'mobile_sticky_whatsapp')
          }
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#22C55E] px-3 py-3 text-xs font-bold text-white shadow-sm active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Chat
        </button>

        <a
          href="#consultation-form"
          className="brand-gradient-bg inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-xs font-bold text-white shadow-sm active:scale-[0.98]"
        >
          <CalendarCheck className="h-4 w-4" />
          Book Consultation
        </a>
      </div>
    </div>
  );
};
