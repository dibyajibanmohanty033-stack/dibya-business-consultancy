export interface UtmData {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer: string | null;
}

const STORAGE_KEY = 'dbc_utm_data';

export function captureUtmParams(): UtmData {
  if (typeof window === 'undefined') {
    return { utm_source: null, utm_medium: null, utm_campaign: null, referrer: null };
  }

  const params = new URLSearchParams(window.location.search);
  const utm_source = params.get('utm_source');
  const utm_medium = params.get('utm_medium');
  const utm_campaign = params.get('utm_campaign');
  const referrer = document.referrer || null;

  if (utm_source || utm_medium || utm_campaign) {
    const data: UtmData = { utm_source, utm_medium, utm_campaign, referrer };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
    return data;
  }

  try {
    const existing = sessionStorage.getItem(STORAGE_KEY);
    if (existing) {
      return JSON.parse(existing) as UtmData;
    }
  } catch {
    // ignore parse errors
  }

  const fallback: UtmData = {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    referrer,
  };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
  } catch {
    // ignore
  }
  return fallback;
}
