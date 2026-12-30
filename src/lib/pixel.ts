declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

let loadedPixelId = '';
let loadedGaId = '';

export function initTracking(metaPixelId?: string, gaId?: string): void {
  if (typeof window === 'undefined') return;

  const cleanPixel = (metaPixelId || '').trim();
  if (cleanPixel && cleanPixel !== loadedPixelId && /^[0-9]{10,20}$/.test(cleanPixel)) {
    loadedPixelId = cleanPixel;
    if (!window.fbq) {
      const f = window as unknown as Record<string, unknown>;
      const n: ((...args: unknown[]) => void) & {
        callMethod?: (...args: unknown[]) => void;
        queue?: unknown[];
        push?: unknown;
        loaded?: boolean;
        version?: string;
      } = function (...args: unknown[]) {
        if (n.callMethod) {
          n.callMethod(...args);
        } else {
          n.queue?.push(args);
        }
      };
      n.queue = [];
      n.loaded = true;
      n.version = '2.0';
      n.push = n;
      f.fbq = n;
      f._fbq = n;

      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
    }
    window.fbq?.('init', cleanPixel);
    window.fbq?.('track', 'PageView');
  }

  const cleanGa = (gaId || '').trim();
  if (cleanGa && cleanGa !== loadedGaId && /^G-[A-Z0-9]+$/i.test(cleanGa)) {
    loadedGaId = cleanGa;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${cleanGa}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', cleanGa);
  }
}

export function trackEvent(
  eventName: 'PageView' | 'ViewContent' | 'Lead' | 'Contact',
  params?: Record<string, unknown>
): void {
  if (typeof window === 'undefined') return;
  if (window.fbq && loadedPixelId) {
    window.fbq('track', eventName, params || {});
  }
  if (window.gtag && loadedGaId) {
    window.gtag('event', eventName, params || {});
  }
}
