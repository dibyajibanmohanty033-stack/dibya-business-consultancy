import React, { useEffect, useState } from 'react';
import { Plus, Save, Trash2, Upload } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../../data/seed';
import { supabase } from '../../lib/supabase';
import type {
  CertificateItem,
  CollaborationItem,
  DashboardScreenshot,
  EventCategory,
  EventMediaItem,
  FaqItem,
  PackageItem,
  SiteSettings,
  Testimonial,
} from '../../types';

type Tab =
  | 'hero'
  | 'packages'
  | 'testimonials'
  | 'faqs'
  | 'screenshots'
  | 'events'
  | 'collaborations'
  | 'certificates';

const EVENT_CATEGORIES: EventCategory[] = [
  'National Trips',
  'International Trips',
  'Conclaves',
  'Leadership Events',
  'Achievement Events',
];

export const AdminContentPage: React.FC = () => {
  const [tab, setTab] = useState<Tab>('hero');
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [proofTitle, setProofTitle] = useState('');
  const [eventCategory, setEventCategory] = useState<EventCategory>('National Trips');
  const [eventCaption, setEventCaption] = useState('');
  const [collabName, setCollabName] = useState('');
  const [certTitle, setCertTitle] = useState('');

  const loadAll = async () => {
    if (!supabase) return;
    const [sRes, pRes, tRes, fRes] = await Promise.all([
      supabase.from('site_settings').select('key, value'),
      supabase.from('packages').select('*').order('sort_order', { ascending: true }),
      supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
      supabase.from('faqs').select('*').order('sort_order', { ascending: true }),
    ]);

    const nextSettings = { ...DEFAULT_SETTINGS };
    sRes.data?.forEach((r) => {
      if (r.key in nextSettings) {
        (nextSettings as unknown as Record<string, string>)[r.key] = r.value;
      }
    });
    setSettings(nextSettings);
    setPackages((pRes.data as PackageItem[]) || []);
    setTestimonials((tRes.data as Testimonial[]) || []);
    setFaqs((fRes.data as FaqItem[]) || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const upsertSettings = async (keys: (keyof SiteSettings)[]) => {
    if (!supabase) return;
    const rows = keys.map((k) => ({ key: k, value: settings[k] || '' }));
    const { error } = await supabase.from('site_settings').upsert(rows);
    flash(error ? 'Error saving settings.' : 'Saved successfully!');
  };

  const uploadImageToMedia = async (file: File): Promise<string | null> => {
    if (!supabase) return null;
    const ext = file.name.split('.').pop() || 'jpg';
    const path = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error } = await supabase.storage.from('media').upload(path, file);
    if (error) {
      flash(`Upload failed: ${error.message}`);
      return null;
    }
    const { data } = supabase.storage.from('media').getPublicUrl(path);
    return data.publicUrl;
  };

  // JSON gallery helpers
  let screenshots: DashboardScreenshot[] = [];
  let eventsGallery: EventMediaItem[] = [];
  let collaborations: CollaborationItem[] = [];
  let certificates: CertificateItem[] = [];
  try {
    screenshots = JSON.parse(settings.dashboard_screenshots || '[]');
  } catch {
    screenshots = [];
  }
  try {
    eventsGallery = JSON.parse(settings.events_gallery || '[]');
  } catch {
    eventsGallery = [];
  }
  try {
    collaborations = JSON.parse(settings.collaborations || '[]');
  } catch {
    collaborations = [];
  }
  try {
    certificates = JSON.parse(settings.certificates || '[]');
  } catch {
    certificates = [];
  }

  const saveJsonSetting = async (key: keyof SiteSettings, list: unknown[], msg: string) => {
    if (!supabase) return;
    const json = JSON.stringify(list);
    setSettings({ ...settings, [key]: json });
    await supabase.from('site_settings').upsert([{ key, value: json }]);
    flash(msg);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">Content & Packages</h1>
          <p className="text-sm text-slate-500">Edit landing page text, packages, FAQs & media</p>
        </div>
        {statusMsg && (
          <span className="rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
            {statusMsg}
          </span>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {(
          [
            ['hero', 'Hero, About & Video'],
            ['packages', 'Packages'],
            ['testimonials', 'Testimonials'],
            ['faqs', 'FAQs'],
            ['screenshots', 'Proof Gallery'],
            ['events', 'Events Gallery'],
            ['collaborations', 'Collaborations'],
            ['certificates', 'Certificates'],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
              tab === id
                ? 'brand-gradient-bg text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: Hero, About & Video */}
      {tab === 'hero' && (
        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <label className="block text-xs font-semibold text-ink">Hero Headline</label>
            <input
              type="text"
              value={settings.hero_headline}
              onChange={(e) => setSettings({ ...settings, hero_headline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">Hero Sub-headline</label>
            <textarea
              rows={3}
              value={settings.hero_subheadline}
              onChange={(e) => setSettings({ ...settings, hero_subheadline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">
              Presentation Video URL (YouTube watch, shorts, live, youtu.be)
            </label>
            <input
              type="url"
              value={settings.presentation_video_url}
              onChange={(e) =>
                setSettings({ ...settings, presentation_video_url: e.target.value })
              }
              placeholder="Leave empty to hide video section"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">About Dibya Text</label>
            <textarea
              rows={3}
              value={settings.about_text}
              onChange={(e) => setSettings({ ...settings, about_text: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink">About Photo URL</label>
              <input
                type="text"
                value={settings.about_photo_url}
                onChange={(e) => setSettings({ ...settings, about_photo_url: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Or Upload New Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = await uploadImageToMedia(file);
                  if (url) setSettings({ ...settings, about_photo_url: url });
                }}
                className="mt-1 block w-full text-xs text-slate-600"
              />
            </div>
          </div>

          <div className="grid gap-4 rounded-2xl bg-slate-50 p-4 sm:grid-cols-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-ink">
              <input
                type="checkbox"
                checked={settings.announcement_enabled === 'true'}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    announcement_enabled: e.target.checked ? 'true' : 'false',
                  })
                }
              />
              Show Announcement Bar
            </label>
            <input
              type="text"
              placeholder="Announcement bar text..."
              value={settings.announcement_text}
              onChange={(e) => setSettings({ ...settings, announcement_text: e.target.value })}
              className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              upsertSettings([
                'hero_headline',
                'hero_subheadline',
                'presentation_video_url',
                'about_text',
                'about_photo_url',
                'announcement_enabled',
                'announcement_text',
              ])
            }
            className="brand-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
          >
            <Save className="h-4 w-4" />
            Save Content
          </button>
        </div>
      )}

      {/* TAB 2: Packages */}
      {tab === 'packages' && (
        <div className="space-y-4">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
            >
              <div className="grid gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  value={pkg.name}
                  onChange={(e) => {
                    const copy = [...packages];
                    copy[idx] = { ...pkg, name: e.target.value };
                    setPackages(copy);
                  }}
                  placeholder="Package Name"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
                />
                <input
                  type="text"
                  value={pkg.badge || ''}
                  onChange={(e) => {
                    const copy = [...packages];
                    copy[idx] = { ...pkg, badge: e.target.value || null };
                    setPackages(copy);
                  }}
                  placeholder="Badge (optional)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  value={pkg.sort_order}
                  onChange={(e) => {
                    const copy = [...packages];
                    copy[idx] = { ...pkg, sort_order: Number(e.target.value) };
                    setPackages(copy);
                  }}
                  placeholder="Order"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={pkg.is_visible}
                    onChange={(e) => {
                      const copy = [...packages];
                      copy[idx] = { ...pkg, is_visible: e.target.checked };
                      setPackages(copy);
                    }}
                  />
                  Visible on Site
                </label>
              </div>

              <input
                type="text"
                value={pkg.tagline}
                onChange={(e) => {
                  const copy = [...packages];
                  copy[idx] = { ...pkg, tagline: e.target.value };
                  setPackages(copy);
                }}
                placeholder="Tagline"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Original Price (₹)</label>
                  <input
                    type="number"
                    value={pkg.original_price}
                    onChange={(e) => {
                      const copy = [...packages];
                      copy[idx] = { ...pkg, original_price: Number(e.target.value) };
                      setPackages(copy);
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Promo Price (₹)</label>
                  <input
                    type="number"
                    value={pkg.promo_price}
                    onChange={(e) => {
                      const copy = [...packages];
                      copy[idx] = { ...pkg, promo_price: Number(e.target.value) };
                      setPackages(copy);
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Convenience Fee (₹)</label>
                  <input
                    type="number"
                    value={pkg.convenience_fee}
                    onChange={(e) => {
                      const copy = [...packages];
                      copy[idx] = { ...pkg, convenience_fee: Number(e.target.value) };
                      setPackages(copy);
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-500">
                  Courses (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={pkg.courses.join(', ')}
                  onChange={(e) => {
                    const copy = [...packages];
                    copy[idx] = {
                      ...pkg,
                      courses: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    setPackages(copy);
                  }}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={async () => {
                    if (!supabase) return;
                    const { error } = await supabase
                      .from('packages')
                      .update({
                        name: pkg.name,
                        tagline: pkg.tagline,
                        badge: pkg.badge,
                        original_price: pkg.original_price,
                        promo_price: pkg.promo_price,
                        convenience_fee: pkg.convenience_fee,
                        courses: pkg.courses,
                        is_visible: pkg.is_visible,
                        sort_order: pkg.sort_order,
                      })
                      .eq('id', pkg.id);
                    flash(error ? 'Failed to save package' : `${pkg.name} updated!`);
                  }}
                  className="brand-gradient-bg inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save {pkg.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Testimonials */}
      {tab === 'testimonials' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={async () => {
              if (!supabase) return;
              const { data } = await supabase
                .from('testimonials')
                .insert([
                  {
                    name: 'Student Name',
                    city: 'City',
                    text: 'Share real experience...',
                    is_visible: true,
                    sort_order: testimonials.length + 1,
                  },
                ])
                .select()
                .single();
              if (data) setTestimonials([...testimonials, data as Testimonial]);
            }}
            className="brand-gradient-bg inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            Add Testimonial
          </button>

          {testimonials.map((t, idx) => (
            <div key={t.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={t.name}
                  onChange={(e) => {
                    const copy = [...testimonials];
                    copy[idx] = { ...t, name: e.target.value };
                    setTestimonials(copy);
                  }}
                  placeholder="Name"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={t.city}
                  onChange={(e) => {
                    const copy = [...testimonials];
                    copy[idx] = { ...t, city: e.target.value };
                    setTestimonials(copy);
                  }}
                  placeholder="City"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={t.is_visible}
                    onChange={(e) => {
                      const copy = [...testimonials];
                      copy[idx] = { ...t, is_visible: e.target.checked };
                      setTestimonials(copy);
                    }}
                  />
                  Visible
                </label>
              </div>
              <textarea
                rows={2}
                value={t.text}
                onChange={(e) => {
                  const copy = [...testimonials];
                  copy[idx] = { ...t, text: e.target.value };
                  setTestimonials(copy);
                }}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={async () => {
                    if (!supabase) return;
                    await supabase.from('testimonials').delete().eq('id', t.id);
                    setTestimonials(testimonials.filter((x) => x.id !== t.id));
                  }}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!supabase) return;
                    await supabase.from('testimonials').update(t).eq('id', t.id);
                    flash('Testimonial saved!');
                  }}
                  className="brand-gradient-bg inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-white"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: FAQs */}
      {tab === 'faqs' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={async () => {
              if (!supabase) return;
              const { data } = await supabase
                .from('faqs')
                .insert([
                  {
                    question: 'New Question?',
                    answer: 'Answer here...',
                    is_visible: true,
                    sort_order: faqs.length + 1,
                  },
                ])
                .select()
                .single();
              if (data) setFaqs([...faqs, data as FaqItem]);
            }}
            className="brand-gradient-bg inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            Add FAQ
          </button>

          {faqs.map((faq, idx) => (
            <div key={faq.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => {
                    const copy = [...faqs];
                    copy[idx] = { ...faq, question: e.target.value };
                    setFaqs(copy);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
                />
                <label className="flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={faq.is_visible}
                    onChange={(e) => {
                      const copy = [...faqs];
                      copy[idx] = { ...faq, is_visible: e.target.checked };
                      setFaqs(copy);
                    }}
                  />
                  Visible
                </label>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => {
                  const copy = [...faqs];
                  copy[idx] = { ...faq, answer: e.target.value };
                  setFaqs(copy);
                }}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={async () => {
                    if (!supabase) return;
                    await supabase.from('faqs').delete().eq('id', faq.id);
                    setFaqs(faqs.filter((x) => x.id !== faq.id));
                  }}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!supabase) return;
                    await supabase.from('faqs').update(faq).eq('id', faq.id);
                    flash('FAQ saved!');
                  }}
                  className="brand-gradient-bg inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-white"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: Proof Gallery */}
      {tab === 'screenshots' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              Upload real dashboard walkthrough videos, RazorpayX confirmations, or payout screenshots (account numbers blurred).
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Title (e.g. Weekly Payout)"
                value={proofTitle}
                onChange={(e) => setProofTitle(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <label className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white">
                <Upload className="h-4 w-4" />
                Upload Photo / Video
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file || !supabase) return;
                    const url = await uploadImageToMedia(file);
                    if (!url) return;
                    const media_type = file.type.startsWith('video/') ? 'video' : 'image';
                    await saveJsonSetting(
                      'dashboard_screenshots',
                      [...screenshots, { id: String(Date.now()), url, title: proofTitle.trim(), media_type }],
                      'Proof media uploaded!'
                    );
                    setProofTitle('');
                  }}
                />
              </label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {screenshots.map((shot) => (
              <div key={shot.id} className="rounded-2xl border border-slate-200 p-2">
                {shot.media_type === 'video' ? (
                  <video src={shot.url} controls className="h-44 w-full rounded-xl bg-black object-cover" />
                ) : (
                  <img src={shot.url} alt={shot.title || 'Proof'} className="h-44 w-full rounded-xl object-cover" />
                )}
                {shot.title && <p className="mt-1.5 px-1 text-xs font-bold text-ink">{shot.title}</p>}
                <button
                  type="button"
                  onClick={() =>
                    saveJsonSetting(
                      'dashboard_screenshots',
                      screenshots.filter((s) => s.id !== shot.id),
                      'Removed proof item'
                    )
                  }
                  className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-xl py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: Events Gallery */}
      {tab === 'events' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={eventCategory}
              onChange={(e) => setEventCategory(e.target.value as EventCategory)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
            >
              {EVENT_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Caption (optional)"
              value={eventCaption}
              onChange={(e) => setEventCaption(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <label className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white">
              <Upload className="h-4 w-4" />
              Upload Event Media
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file || !supabase) return;
                  const url = await uploadImageToMedia(file);
                  if (!url) return;
                  const media_type = file.type.startsWith('video/') ? 'video' : 'image';
                  await saveJsonSetting(
                    'events_gallery',
                    [...eventsGallery, { id: String(Date.now()), category: eventCategory, url, caption: eventCaption.trim(), media_type }],
                    'Event media uploaded!'
                  );
                  setEventCaption('');
                }}
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {eventsGallery.map((ev) => (
              <div key={ev.id} className="rounded-2xl border border-slate-200 p-2">
                {ev.media_type === 'video' ? (
                  <video src={ev.url} controls className="h-44 w-full rounded-xl bg-black object-cover" />
                ) : (
                  <img src={ev.url} alt={ev.caption || ev.category} className="h-44 w-full rounded-xl object-cover" />
                )}
                <p className="mt-1.5 px-1 text-[11px] font-bold text-indigo-600">{ev.category}</p>
                {ev.caption && <p className="px-1 text-xs text-slate-600">{ev.caption}</p>}
                <button
                  type="button"
                  onClick={() =>
                    saveJsonSetting(
                      'events_gallery',
                      eventsGallery.filter((x) => x.id !== ev.id),
                      'Removed event media'
                    )
                  }
                  className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-xl py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: Collaborations */}
      {tab === 'collaborations' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Brand / Partner Name"
              value={collabName}
              onChange={(e) => setCollabName(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <label className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white">
              <Upload className="h-4 w-4" />
              Upload Logo / Video
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file || !supabase) return;
                  const url = await uploadImageToMedia(file);
                  if (!url) return;
                  const media_type = file.type.startsWith('video/') ? 'video' : 'image';
                  await saveJsonSetting(
                    'collaborations',
                    [...collaborations, { id: String(Date.now()), name: collabName.trim() || 'Partner', url, media_type }],
                    'Collaboration added!'
                  );
                  setCollabName('');
                }}
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {collaborations.map((col) => (
              <div key={col.id} className="rounded-2xl border border-slate-200 p-3 text-center">
                {col.media_type === 'video' ? (
                  <video src={col.url} controls className="h-28 w-full rounded-xl bg-black object-cover" />
                ) : (
                  <img src={col.url} alt={col.name} className="mx-auto h-16 object-contain" />
                )}
                <p className="mt-2 text-xs font-semibold text-ink">{col.name}</p>
                <button
                  type="button"
                  onClick={() =>
                    saveJsonSetting(
                      'collaborations',
                      collaborations.filter((x) => x.id !== col.id),
                      'Removed collaboration'
                    )
                  }
                  className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-xl py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: Certificates */}
      {tab === 'certificates' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Document Title (e.g. Incorporation Certificate)"
              value={certTitle}
              onChange={(e) => setCertTitle(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <label className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white">
              <Upload className="h-4 w-4" />
              Upload Certificate
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file || !supabase) return;
                  const url = await uploadImageToMedia(file);
                  if (!url) return;
                  await saveJsonSetting(
                    'certificates',
                    [...certificates, { id: String(Date.now()), title: certTitle.trim() || 'Official Document', url }],
                    'Certificate uploaded!'
                  );
                  setCertTitle('');
                }}
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((doc) => (
              <div key={doc.id} className="rounded-2xl border border-slate-200 p-2">
                <img src={doc.url} alt={doc.title} className="h-44 w-full rounded-xl object-cover" />
                <p className="mt-1.5 px-1 text-xs font-bold text-ink">{doc.title}</p>
                <button
                  type="button"
                  onClick={() =>
                    saveJsonSetting(
                      'certificates',
                      certificates.filter((x) => x.id !== doc.id),
                      'Removed certificate'
                    )
                  }
                  className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-xl py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
