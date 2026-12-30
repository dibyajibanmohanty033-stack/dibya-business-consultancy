-- Dibya Business Consultancy — Supabase Schema, RLS & Seed Data
-- Run this in your Supabase SQL Editor to initialize tables, security policies, storage, and seed data.

-- Enable pgcrypto for gen_random_uuid()
create extension if not exists pgcrypto;

-- Helper function: strictly restricts admin privileges to Dibya's email
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select coalesce((auth.jwt() ->> 'email') = 'dibyajibanmohanty033@gmail.com', false);
$$;

-- 1. LEADS TABLE
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  whatsapp_number text not null check (whatsapp_number ~ '^[0-9]{10,15}$'),
  city text not null check (char_length(trim(city)) between 2 and 100),
  interest text not null check (interest in (
    'Affiliate Marketing',
    'Freelancing & Digital Skills',
    'Package ki jaankari',
    'Not Sure'
  )),
  preferred_time text not null check (preferred_time in ('Morning', 'Afternoon', 'Evening')),
  message text default '',
  status text not null default 'New' check (status in (
    'New',
    'Contacted',
    'Qualified',
    'Presentation Sent',
    'Hot',
    'Enrolled',
    'Lost'
  )),
  notes text default '',
  follow_up_date date,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_leads_created_at on public.leads (created_at desc);
create index if not exists idx_leads_status on public.leads (status);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_leads_updated_at on public.leads;
create trigger trg_leads_updated_at
  before update on public.leads
  for each row
  execute function public.set_updated_at();

alter table public.leads enable row level security;

-- Public visitors can ONLY insert a new lead with status = 'New'
create policy "Public can insert leads"
  on public.leads
  for insert
  to anon, authenticated
  with check (status = 'New');

-- Only authenticated admin can read, update, or delete leads
create policy "Admin can select leads"
  on public.leads
  for select
  to authenticated
  using (public.is_admin());

create policy "Admin can update leads"
  on public.leads
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin can delete leads"
  on public.leads
  for delete
  to authenticated
  using (public.is_admin());

-- 2. PACKAGES TABLE
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text not null,
  badge text,
  original_price integer not null check (original_price >= 0),
  promo_price integer not null check (promo_price >= 0),
  convenience_fee integer not null default 354 check (convenience_fee >= 0),
  includes text,
  courses jsonb not null default '[]'::jsonb,
  is_visible boolean not null default true,
  sort_order integer not null default 0
);

alter table public.packages enable row level security;

create policy "Public can read visible packages"
  on public.packages
  for select
  to anon, authenticated
  using (is_visible = true or public.is_admin());

create policy "Admin can manage packages"
  on public.packages
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 3. TESTIMONIALS TABLE
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  photo_url text,
  text text not null,
  is_visible boolean not null default true,
  sort_order integer not null default 0
);

alter table public.testimonials enable row level security;

create policy "Public can read visible testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (is_visible = true or public.is_admin());

create policy "Admin can manage testimonials"
  on public.testimonials
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4. FAQS TABLE
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_visible boolean not null default true,
  sort_order integer not null default 0
);

alter table public.faqs enable row level security;

create policy "Public can read visible faqs"
  on public.faqs
  for select
  to anon, authenticated
  using (is_visible = true or public.is_admin());

create policy "Admin can manage faqs"
  on public.faqs
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 5. SITE SETTINGS TABLE
create table if not exists public.site_settings (
  key text primary key,
  value text not null default ''
);

alter table public.site_settings enable row level security;

create policy "Public can read site settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

create policy "Admin can manage site settings"
  on public.site_settings
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 6. STORAGE BUCKET FOR ADMIN UPLOADS (screenshots, about photo, testimonials)
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public can view media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'media');

create policy "Admin can upload media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

create policy "Admin can update media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin());

create policy "Admin can delete media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());

-- =====================================================================
-- SEED DATA: PACKAGES (5 official iDigitalPreneur packages)
-- =====================================================================
insert into public.packages (name, tagline, badge, original_price, promo_price, convenience_fee, includes, courses, is_visible, sort_order)
select * from (
  values
    (
      'Elite',
      'Shuruaat ke liye perfect — communication, AI aur career skills',
      null,
      5999,
      3999,
      354,
      null,
      '["AI Prompt Engineering","FL Studio","Fat to Fit","Ace The Interview","Mastering Facebook Ads","Complete English Grammar","Advanced Public Speaking","LinkedIn Growth Guide","CommCraft","Advanced Excel Mastery","The Art of Smart Copywriting","Mastering Professional Email","Expert Resume Writing"]'::jsonb,
      true,
      1
    ),
    (
      'Pro',
      'Content creation, editing aur freelancing seekhne walon ke liye',
      'Beginners ke liye best start',
      11800,
      7999,
      354,
      null,
      '["Mobile Video Editing","Short VideoPreneur","Wondershare Filmora","Premiere Pro Unlocked","Creative Suite Mastery","Design Smarter with Canva","Ultimate Instagram Growth","Content Marketing","Freelancing Course","Complete Guide to Freelancing","Marketing Mindset","Meta Ads — Beginner to Advanced","The Complete Prompt Engineering"]'::jsonb,
      true,
      2
    ),
    (
      'Supreme',
      'Stock market, mutual funds aur crypto seekhne walon ke liye',
      null,
      17700,
      13999,
      354,
      null,
      '["Mastery of Stock Market","Ultimate Guide to Stock Research","Share Market Complete Guide","Guide to Value Investing","Mutual Fund Guide","Crypto Mastermind","Crypto Live Trading Course","Forex"]'::jsonb,
      true,
      3
    ),
    (
      'Premium',
      'E-commerce, ads aur advanced digital marketing ke liye',
      null,
      22999,
      18999,
      354,
      null,
      '["Dropshipping Course","Cloud Kitchen Startup Guide","Print on Demand","Meta Ads That Sell","Google Ads Course","Performance Marketing Unlocked","Master Class in Digital Marketing","Web Development Advanced","Python Decoded","Design Smarter with Canva","Content Marketing","Ultimate Instagram Growth","Smart Automation — Instagram + WhatsApp","Sales Pro"]'::jsonb,
      true,
      4
    ),
    (
      'Premium Plus',
      'Sab kuch ek saath — Elite, Pro, Supreme aur Premium package iske saath included',
      'Best value — all packages included',
      29999,
      26999,
      354,
      'Elite + Pro + Supreme + Premium packages included free with Premium Plus',
      '["Mobile Video Editing","Short VideoPreneur","Wondershare Filmora","Premiere Pro Reloaded","GoPro with After Effects","Creative Suite Mastery","Advanced Instagram 2.0","UGC Course","Podcasting Pro","The Complete Prompt Engineering","Ultimate Instagram Growth","Instagram Growth Course","YouTube Domination","Content Marketing","Sales Pro","Marketing Mindset","Instagram Marketing Automation","Smart Automation — Instagram + WhatsApp"]'::jsonb,
      true,
      5
    )
) as v(name, tagline, badge, original_price, promo_price, convenience_fee, includes, courses, is_visible, sort_order)
where not exists (select 1 from public.packages);

-- =====================================================================
-- SEED DATA: DEFAULT FAQS
-- =====================================================================
insert into public.faqs (question, answer, is_visible, sort_order)
select * from (
  values
    (
      'Sabse sasta package kaunsa hai?',
      'Elite package sabse affordable hai — Dibya ke promo code ke saath ₹3,999 + ₹354 convenience fee = total ₹4,353.',
      true,
      1
    ),
    (
      'Promo code kaise milega?',
      'Consultation me Dibya khud promo code share karega aur enrollment step-by-step karwayega.',
      true,
      2
    ),
    (
      'Kya laptop zaroori hai?',
      'Nahi, aap apne smartphone se shuru kar sakte ho. Baad me zaroorat padne par laptop le sakte ho.',
      true,
      3
    ),
    (
      'Kya income guarantee hai?',
      'Nahi, koi fixed ya guaranteed income nahi hai. Result aapke effort, learning aur consistency par depend karta hai.',
      true,
      4
    ),
    (
      'Main student/homemaker hoon, kya kar sakta/sakti hoon?',
      'Haan, roz 1-2 ghante nikal kar apni pace par seekh aur kaam shuru kar sakte ho.',
      true,
      5
    ),
    (
      'Premium Plus me kya extra hai?',
      'Premium Plus ke saath Elite, Pro, Supreme aur Premium — chaaron packages included milte hain.',
      true,
      6
    ),
    (
      'Refund policy kya hai?',
      'iDigitalPreneur ki official policy ke mutabik purchase ke 72 hours ke andar refund request kar sakte ho, uske baad nahi. Refund me 2% payment gateway + 5% processing fee kategi. Token amount non-refundable hai. Refund email: refunds@idigitalpreneur.com. Poori details Refund Policy page par hain.',
      true,
      7
    )
) as f(question, answer, is_visible, sort_order)
where not exists (select 1 from public.faqs);

-- =====================================================================
-- SEED DATA: SITE SETTINGS
-- =====================================================================
insert into public.site_settings (key, value) values
  ('whatsapp_number', '917849075268'),
  ('instagram_url', 'https://www.instagram.com/dibyajibanmohanty/'),
  ('contact_email', 'dibyajibanmohanty033@gmail.com'),
  ('presentation_video_url', 'https://youtu.be/DGsCXNs_Ohw'),
  ('hero_headline', 'Phone Se Digital Business Seekho, Sahi Guidance Ke Saath.'),
  ('hero_subheadline', 'Affiliate Marketing aur Freelancing skills seekho — smartphone se shuru karo, laptop baad me. Packages sirf ₹3,999 se shuru. Pehle poori jaankari lo, phir bina pressure ke decide karo.'),
  ('about_text', 'Main khud iDigitalPreneur platform se digital skills aur online business seekh kar Dibya Business Consultancy ke through students, homemakers aur working professionals ko guide karta hoon — sahi package chunne se lekar pehle steps tak personal support.'),
  ('about_photo_url', '/images/dibya-profile.jpg'),
  ('promo_code_note', 'Promo code consultation ke dauran WhatsApp par share kiya jata hai.'),
  ('meta_pixel_id', ''),
  ('ga_id', ''),
  ('announcement_enabled', 'false'),
  ('announcement_text', ''),
  ('legal_company_name', 'IDIGITALPRENEUR PRIVATE LIMITED'),
  ('legal_cin', 'Registered in India since 2020 (Verify on MCA)'),
  ('legal_gstin', ''),
  ('legal_address', 'India'),
  ('dashboard_screenshots', '[]')
on conflict (key) do nothing;
