export type LeadStatus =
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Presentation Sent'
  | 'Hot'
  | 'Enrolled'
  | 'Lost';

export type LeadInterest =
  | 'Affiliate Marketing'
  | 'Freelancing & Digital Skills'
  | 'Package ki jaankari'
  | 'Not Sure';

export type PreferredTime = 'Morning' | 'Afternoon' | 'Evening';

export interface Lead {
  id: string;
  name: string;
  whatsapp_number: string;
  city: string;
  interest: LeadInterest;
  preferred_time: PreferredTime;
  message?: string;
  status: LeadStatus;
  notes?: string;
  follow_up_date?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  referrer?: string | null;
  created_at: string;
  updated_at: string;
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  badge?: string | null;
  original_price: number;
  promo_price: number;
  convenience_fee: number;
  includes?: string | null;
  courses: string[];
  is_visible: boolean;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  photo_url?: string | null;
  text: string;
  is_visible: boolean;
  sort_order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  is_visible: boolean;
  sort_order: number;
}

export interface DashboardScreenshot {
  id: string;
  url: string;
  title?: string;
  caption?: string;
  media_type?: 'image' | 'video';
}

export type EventCategory =
  | 'National Trips'
  | 'International Trips'
  | 'Conclaves'
  | 'Leadership Events'
  | 'Achievement Events';

export interface EventMediaItem {
  id: string;
  category: EventCategory;
  url: string;
  caption?: string;
  media_type?: 'image' | 'video';
}

export interface CollaborationItem {
  id: string;
  name: string;
  url: string;
  media_type?: 'image' | 'video';
}

export interface CertificateItem {
  id: string;
  title: string;
  url: string;
}

export interface SiteSettings {
  whatsapp_number: string;
  instagram_url: string;
  contact_email: string;
  presentation_video_url: string;
  hero_headline: string;
  hero_subheadline: string;
  about_text: string;
  about_photo_url: string;
  promo_code_note: string;
  meta_pixel_id: string;
  ga_id: string;
  announcement_enabled: string;
  announcement_text: string;
  legal_company_name: string;
  legal_cin: string;
  legal_gstin: string;
  legal_pan: string;
  legal_gst_date: string;
  legal_address: string;
  dashboard_screenshots: string; // JSON stringified DashboardScreenshot[]
  events_gallery: string; // JSON stringified EventMediaItem[]
  collaborations: string; // JSON stringified CollaborationItem[]
  certificates: string; // JSON stringified CertificateItem[]
}
