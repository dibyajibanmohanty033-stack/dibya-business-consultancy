import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  MessageCircle,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import type { Lead, LeadStatus } from '../../types';

const STATUS_OPTIONS: LeadStatus[] = [
  'New',
  'Contacted',
  'Qualified',
  'Presentation Sent',
  'Hot',
  'Enrolled',
  'Lost',
];

const STATUS_COLORS: Record<LeadStatus, string> = {
  New: 'bg-blue-50 text-blue-700 border-blue-200',
  Contacted: 'bg-slate-100 text-slate-700 border-slate-200',
  Qualified: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Presentation Sent': 'bg-violet-50 text-violet-700 border-violet-200',
  Hot: 'bg-amber-50 text-amber-700 border-amber-200',
  Enrolled: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Lost: 'bg-red-50 text-red-700 border-red-200',
};

export const AdminLeadsPage: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [interestFilter, setInterestFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [savingDetail, setSavingDetail] = useState(false);

  const loadLeads = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });
    setLeads((data as Lead[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const uniqueSources = useMemo(() => {
    const set = new Set<string>();
    leads.forEach((l) => set.add(l.utm_source || 'Direct'));
    return Array.from(set);
  }, [leads]);

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const q = search.trim().toLowerCase();
      if (q) {
        const match =
          l.name.toLowerCase().includes(q) ||
          l.whatsapp_number.includes(q) ||
          l.city.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (statusFilter !== 'All' && l.status !== statusFilter) return false;
      if (interestFilter !== 'All' && l.interest !== interestFilter) return false;
      const src = l.utm_source || 'Direct';
      if (sourceFilter !== 'All' && src !== sourceFilter) return false;
      const day = l.created_at.slice(0, 10);
      if (dateFrom && day < dateFrom) return false;
      if (dateTo && day > dateTo) return false;
      return true;
    });
  }, [leads, search, statusFilter, interestFilter, sourceFilter, dateFrom, dateTo]);

  const handleUpdateLead = async (updates: Partial<Lead>) => {
    if (!supabase || !selectedLead) return;
    setSavingDetail(true);
    const { data, error } = await supabase
      .from('leads')
      .update(updates)
      .eq('id', selectedLead.id)
      .select()
      .single();
    setSavingDetail(false);
    if (!error && data) {
      const updated = data as Lead;
      setSelectedLead(updated);
      setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!supabase) return;
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    const { error } = await supabase.from('leads').delete().eq('id', id);
    if (!error) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Name',
      'WhatsApp',
      'City',
      'Interest',
      'Preferred Time',
      'Status',
      'UTM Source',
      'UTM Medium',
      'UTM Campaign',
      'Follow Up Date',
      'Notes',
      'Created At',
    ];
    const rows = filtered.map((l) => [
      l.name,
      l.whatsapp_number,
      l.city,
      l.interest,
      l.preferred_time,
      l.status,
      l.utm_source || '',
      l.utm_medium || '',
      l.utm_campaign || '',
      l.follow_up_date || '',
      (l.notes || '').replace(/\r?\n/g, ' '),
      l.created_at,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dibya-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">Leads Management</h1>
          <p className="text-sm text-slate-500">
            Showing {filtered.length} of {leads.length} total leads
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="brand-gradient-bg inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search name, phone, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 focus:bg-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none"
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={interestFilter}
          onChange={(e) => setInterestFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none"
        >
          <option value="All">All Interests</option>
          <option value="Affiliate Marketing">Affiliate Marketing</option>
          <option value="Freelancing & Digital Skills">Freelancing & Digital Skills</option>
          <option value="Package ki jaankari">Package ki jaankari</option>
          <option value="Not Sure">Not Sure</option>
        </select>

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none"
        >
          <option value="All">All Sources</option>
          {uniqueSources.map((src) => (
            <option key={src} value={src}>
              {src}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            title="From date"
            className="w-1/2 rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-xs outline-none"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            title="To date"
            className="w-1/2 rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-xs outline-none"
          />
        </div>
      </div>

      {/* Leads Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">WhatsApp</th>
                <th className="px-4 py-3.5">City</th>
                <th className="px-4 py-3.5">Interest</th>
                <th className="px-4 py-3.5">Time</th>
                <th className="px-4 py-3.5">Source</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-slate-500">
                    Loading leads...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-slate-500">
                    No matching leads found.
                  </td>
                </tr>
              ) : (
                filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="cursor-pointer transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 font-semibold text-ink">{lead.name}</td>
                    <td className="px-4 py-3 text-slate-700">{lead.whatsapp_number}</td>
                    <td className="px-4 py-3 text-slate-600">{lead.city}</td>
                    <td className="px-4 py-3 text-slate-600">{lead.interest}</td>
                    <td className="px-4 py-3 text-slate-600">{lead.preferred_time}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {lead.utm_source || 'Direct'}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {new Date(lead.created_at).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                      })}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          STATUS_COLORS[lead.status]
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td
                      className="px-4 py-3 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => handleDeleteLead(lead.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="Delete lead"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-ink">{selectedLead.name}</h2>
                <p className="text-sm text-slate-500">
                  {selectedLead.city} • {selectedLead.whatsapp_number}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 text-xs">
              <div>
                <span className="text-slate-400">Interest</span>
                <p className="font-semibold text-ink">{selectedLead.interest}</p>
              </div>
              <div>
                <span className="text-slate-400">Preferred Time</span>
                <p className="font-semibold text-ink">{selectedLead.preferred_time}</p>
              </div>
              <div>
                <span className="text-slate-400">UTM Source / Medium</span>
                <p className="font-semibold text-ink">
                  {selectedLead.utm_source || 'Direct'} / {selectedLead.utm_medium || '-'}
                </p>
              </div>
              <div>
                <span className="text-slate-400">UTM Campaign</span>
                <p className="font-semibold text-ink">{selectedLead.utm_campaign || '-'}</p>
              </div>
            </div>

            {/* Direct WhatsApp Button */}
            <a
              href={buildWhatsAppUrl(
                selectedLead.whatsapp_number,
                `Hi ${selectedLead.name}, main Dibya bol raha hoon Dibya Business Consultancy se. Aapne ${selectedLead.interest} ke liye consultation request bheji thi. Kya abhi baat kar sakte hain?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Karo ({selectedLead.whatsapp_number})
            </a>

            {/* Status & Follow-up */}
            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink">Status</label>
                <select
                  value={selectedLead.status}
                  onChange={(e) => handleUpdateLead({ status: e.target.value as LeadStatus })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink">Follow-up Date</label>
                <input
                  type="date"
                  value={selectedLead.follow_up_date || ''}
                  onChange={(e) =>
                    handleUpdateLead({ follow_up_date: e.target.value || null })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink">Notes</label>
                <textarea
                  rows={3}
                  value={selectedLead.notes || ''}
                  onChange={(e) =>
                    setSelectedLead({ ...selectedLead, notes: e.target.value })
                  }
                  placeholder="Call notes, package interest, follow-up details..."
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  disabled={savingDetail}
                  onClick={() => handleUpdateLead({ notes: selectedLead.notes || '' })}
                  className="brand-gradient-bg mt-2 rounded-xl px-4 py-2 text-xs font-bold text-white"
                >
                  {savingDetail ? 'Saving...' : 'Save Notes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
