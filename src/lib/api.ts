import { DEFAULT_SETTINGS, SEED_FAQS, SEED_PACKAGES } from '../data/seed';
import type { FaqItem, Lead, PackageItem, SiteSettings, Testimonial } from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

export interface PublicSiteData {
  settings: SiteSettings;
  packages: PackageItem[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
}

export async function fetchPublicSiteData(): Promise<PublicSiteData> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      settings: DEFAULT_SETTINGS,
      packages: SEED_PACKAGES,
      testimonials: [],
      faqs: SEED_FAQS,
    };
  }

  const [settingsRes, packagesRes, testimonialsRes, faqsRes] = await Promise.all([
    supabase.from('site_settings').select('key, value'),
    supabase
      .from('packages')
      .select('*')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true }),
    supabase
      .from('testimonials')
      .select('*')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true }),
    supabase
      .from('faqs')
      .select('*')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true }),
  ]);

  const settings: SiteSettings = { ...DEFAULT_SETTINGS };
  if (settingsRes.data) {
    for (const row of settingsRes.data) {
      if (row.key in settings) {
        (settings as unknown as Record<string, string>)[row.key] = row.value;
      }
    }
  }

  return {
    settings,
    packages:
      packagesRes.data && packagesRes.data.length > 0
        ? (packagesRes.data as PackageItem[])
        : SEED_PACKAGES,
    testimonials: (testimonialsRes.data as Testimonial[]) || [],
    faqs:
      faqsRes.data && faqsRes.data.length > 0
        ? (faqsRes.data as FaqItem[])
        : SEED_FAQS,
  };
}

export interface LeadSubmission {
  name: string;
  whatsapp_number: string;
  city: string;
  interest: Lead['interest'];
  preferred_time: Lead['preferred_time'];
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer: string | null;
}

const RATE_LIMIT_KEY = 'dbc_last_lead_submit';

export async function submitLead(payload: LeadSubmission): Promise<{ error?: string }> {
  // Client-side rate limit: 45 seconds between submissions
  try {
    const last = Number(localStorage.getItem(RATE_LIMIT_KEY) || '0');
    if (Date.now() - last < 45_000) {
      return { error: 'Kripya thoda intezaar karein aur dubara try karein.' };
    }
  } catch {
    // ignore storage errors
  }

  if (!isSupabaseConfigured || !supabase) {
    // Demo/local fallback when Supabase env vars are not set yet
    try {
      const existing = JSON.parse(localStorage.getItem('dbc_demo_leads') || '[]') as Lead[];
      const newLead: Lead = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        ...payload,
        status: 'New',
        notes: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      localStorage.setItem('dbc_demo_leads', JSON.stringify([newLead, ...existing]));
      localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    return {};
  }

  const { error } = await supabase.from('leads').insert([
    {
      name: payload.name.trim(),
      whatsapp_number: payload.whatsapp_number.replace(/\D/g, ''),
      city: payload.city.trim(),
      interest: payload.interest,
      preferred_time: payload.preferred_time,
      status: 'New',
      utm_source: payload.utm_source,
      utm_medium: payload.utm_medium,
      utm_campaign: payload.utm_campaign,
      referrer: payload.referrer,
    },
  ]);

  if (error) {
    return { error: 'Form submit karne me dikkat aayi. Kripya dubara try karein ya seedha WhatsApp karein.' };
  }

  try {
    localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {
    // ignore
  }
  return {};
}
