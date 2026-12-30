-- Run this in Supabase SQL Editor if you already ran 001_init.sql
-- Adds full legal details and new admin-managed gallery keys without overwriting existing values.

insert into public.site_settings (key, value) values
  ('legal_pan', 'AAFCI8169N'),
  ('legal_gst_date', '06 March 2021'),
  ('events_gallery', '[]'),
  ('collaborations', '[]'),
  ('certificates', '[]')
on conflict (key) do nothing;

update public.site_settings set value = 'U74999DL2020PTC370297'
where key = 'legal_cin' and (value = '' or value like 'Registered in India%');

update public.site_settings set value = '07AAFCI8169N1ZU'
where key = 'legal_gstin' and value = '';

update public.site_settings set value = 'First Floor, Plot No-4, Jai Bharat Enclave, Dwarka More, Uttam Nagar, New Delhi 110059'
where key = 'legal_address' and (value = '' or value = 'India');
