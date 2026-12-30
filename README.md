# Dibya Business Consultancy — Lead Generation Website & Admin Panel

Mobile-first, transparent Hinglish lead generation website for **Dibya Business Consultancy** (iDigitalPreneur partner), built with **React + TypeScript + Tailwind CSS + Supabase**.

## Quick Setup

### 1. Create Supabase Project & Run Schema
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the entire contents of `supabase/migrations/001_init.sql`.
   - This creates `leads`, `packages`, `testimonials`, `faqs`, `site_settings`, the `media` storage bucket, Row Level Security (RLS) policies, and seeds all 5 iDigitalPreneur packages + default FAQs + settings.
3. In **Authentication → Users**, create the admin user with email `dibyajibanmohanty033@gmail.com` and a strong password. (Disable public sign-ups in Authentication settings.)

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Install & Run Locally
Requires Node.js 18+:
```bash
npm install
npm run dev
```

### 4. Deploy
Deploy directly to **Vercel** or **Netlify** (`vercel.json` and `netlify.toml` are pre-configured for SPA routing). Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your hosting dashboard's Environment Variables.

## Admin Routes
- `/admin/login` — Email + password login (restricted to `dibyajibanmohanty033@gmail.com`)
- `/admin` — Dashboard KPIs, 14-day chart, UTM & interest breakdown
- `/admin/leads` — Search, filter, status pipeline, notes, follow-up date, WhatsApp chat launcher, CSV export
- `/admin/content` — Edit Hero, About, Video URL, Packages, Testimonials, FAQs, Dashboard Screenshots
- `/admin/settings` — WhatsApp number, Instagram URL, Email, Meta Pixel ID, Google Analytics ID, Legal details
