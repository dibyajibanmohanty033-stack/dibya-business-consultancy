import { trackEvent } from './pixel';

export function cleanPhone(num: string): string {
  const digits = (num || '').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits || '917849075268';
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const phone = cleanPhone(whatsappNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Hi Dibya, mujhe iDigitalPreneur ke baare me details chahiye. Kripya guide kijiye.',
  affiliate:
    'Hi Dibya, mujhe Affiliate Marketing pathway ki details chahiye.',
  freelancing:
    'Hi Dibya, mujhe Freelancing & Digital Skills pathway ki details chahiye.',
  package: (pkgName: string) =>
    `Hi Dibya, mujhe ${pkgName} Package ki details chahiye.`,
  afterForm: (name: string, city: string, interest: string) =>
    `Hi Dibya, mera naam ${name} hai, main ${city} se hoon. Mujhe ${interest} me interest hai. Consultation ke liye guide kijiye.`,
  videoQuestion:
    'Hi Dibya, maine presentation video dekha, mujhe kuch sawaal poochhne hain.',
};

export function openWhatsApp(
  whatsappNumber: string,
  message: string,
  sourceLabel = 'whatsapp_button'
): void {
  trackEvent('Contact', { content_name: sourceLabel });
  const url = buildWhatsAppUrl(whatsappNumber, message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
