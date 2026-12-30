import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../../data/seed';
import { supabase } from '../../lib/supabase';
import type { SiteSettings } from '../../types';

const SETTING_FIELDS: { key: keyof SiteSettings; label: string; placeholder?: string }[] = [
  { key: 'whatsapp_number', label: 'WhatsApp Number (with country code, e.g. 917849075268)' },
  { key: 'instagram_url', label: 'Instagram Profile URL' },
  { key: 'contact_email', label: 'Contact Email' },
  { key: 'promo_code_note', label: 'Promo Code Note' },
  { key: 'meta_pixel_id', label: 'Meta Pixel ID (leave empty to disable)', placeholder: 'e.g. 123456789012345' },
  { key: 'ga_id', label: 'Google Analytics ID (leave empty to disable)', placeholder: 'e.g. G-XXXXXXXXXX' },
  { key: 'legal_company_name', label: 'Partner Company Legal Name' },
  { key: 'legal_cin', label: 'Company CIN' },
  { key: 'legal_gstin', label: 'Company GSTIN' },
  { key: 'legal_pan', label: 'Company PAN' },
  { key: 'legal_gst_date', label: 'GST Registration Date' },
  { key: 'legal_address', label: 'Company Registered Address' },
  { key: 'announcement_text', label: 'Announcement Bar Text' },
];

export const AdminSettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('site_settings')
      .select('key, value')
      .then(({ data }) => {
        const next = { ...DEFAULT_SETTINGS };
        data?.forEach((r) => {
          if (r.key in next) {
            (next as unknown as Record<string, string>)[r.key] = r.value;
          }
        });
        setSettings(next);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    const rows = [
      ...SETTING_FIELDS.map((f) => ({
        key: f.key,
        value: settings[f.key] || '',
      })),
      { key: 'announcement_enabled', value: settings.announcement_enabled || 'false' },
    ];
    const { error } = await supabase.from('site_settings').upsert(rows);
    setSaving(false);
    setSavedMsg(error ? 'Error saving settings.' : 'All settings saved!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">Site Settings</h1>
        <p className="text-sm text-slate-500">
          Every WhatsApp button, tracking pixel, and footer legal detail reads from here.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {SETTING_FIELDS.map((f) => (
            <div key={f.key}>
              <label className="block text-xs font-semibold text-ink">{f.label}</label>
              <input
                type="text"
                value={settings[f.key]}
                placeholder={f.placeholder || ''}
                onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>
          ))}
        </div>

        <label className="flex items-center gap-2.5 pt-2 text-sm font-semibold text-ink cursor-pointer">
          <input
            type="checkbox"
            checked={settings.announcement_enabled === 'true'}
            onChange={(e) =>
              setSettings({
                ...settings,
                announcement_enabled: e.target.checked ? 'true' : 'false',
              })
            }
            className="h-4 w-4 rounded border-slate-300 text-indigo-600"
          />
          Show Announcement Bar above Header
        </label>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="brand-gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
          {savedMsg && <span className="text-xs font-bold text-emerald-600">{savedMsg}</span>}
        </div>
      </form>
    </div>
  );
};
