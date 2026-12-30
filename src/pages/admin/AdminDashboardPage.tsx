import React, { useEffect, useMemo, useState } from 'react';
import { Flame, TrendingUp, UserCheck, Users, Calendar } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Lead } from '../../types';

export const AdminDashboardPage: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setLeads((data as Lead[]) || []);
        setLoading(false);
      });
  }, []);

  const stats = useMemo(() => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const sevenDaysAgo = startOfToday - 6 * 24 * 60 * 60 * 1000;

    let today = 0;
    let week = 0;
    let hot = 0;
    let enrolled = 0;

    const bySource: Record<string, number> = {};
    const byInterest: Record<string, number> = {};

    for (const l of leads) {
      const ts = new Date(l.created_at).getTime();
      if (ts >= startOfToday) today += 1;
      if (ts >= sevenDaysAgo) week += 1;
      if (l.status === 'Hot') hot += 1;
      if (l.status === 'Enrolled') enrolled += 1;

      const src = l.utm_source || 'Direct / Organic';
      bySource[src] = (bySource[src] || 0) + 1;

      byInterest[l.interest] = (byInterest[l.interest] || 0) + 1;
    }

    // Last 14 days bar data
    const days: { label: string; count: number }[] = [];
    for (let i = 13; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const dayKey = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      const count = leads.filter((l) => l.created_at.slice(0, 10) === dayKey).length;
      days.push({ label, count });
    }

    return { total: leads.length, today, week, hot, enrolled, bySource, byInterest, days };
  }, [leads]);

  const maxBar = Math.max(1, ...stats.days.map((d) => d.count));

  if (loading) {
    return <div className="py-12 text-center text-sm text-slate-500">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">Dashboard</h1>
        <p className="text-sm text-slate-500">Lead overview & Meta Ads performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: 'Total Leads', value: stats.total, icon: Users, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Aaj Ke Leads', value: stats.today, icon: Calendar, color: 'text-violet-600 bg-violet-50' },
          { label: 'Is Hafte Ke Leads', value: stats.week, icon: TrendingUp, color: 'text-blue-600 bg-blue-50' },
          { label: 'Hot Leads', value: stats.hot, icon: Flame, color: 'text-amber-600 bg-amber-50' },
          { label: 'Enrolled', value: stats.enrolled, icon: UserCheck, color: 'text-emerald-600 bg-emerald-50' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{card.label}</span>
                <span className={`rounded-xl p-2 ${card.color}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-ink">{card.value}</p>
            </div>
          );
        })}
      </div>

      {/* 14-Day Chart */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-ink">Last 14 Days — Leads Per Day</h2>
        <div className="mt-6 flex h-48 items-end gap-2">
          {stats.days.map((d) => {
            const pct = Math.round((d.count / maxBar) * 100);
            return (
              <div key={d.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-700">{d.count}</span>
                <div className="flex h-32 w-full items-end rounded-lg bg-slate-100 p-0.5">
                  <div
                    className="brand-gradient-bg w-full rounded-md transition-all"
                    style={{ height: `${Math.max(pct, d.count > 0 ? 10 : 0)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 whitespace-nowrap">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Breakdown Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-ink">Leads by Source (UTM)</h2>
          <div className="mt-4 space-y-2.5">
            {Object.entries(stats.bySource).length === 0 ? (
              <p className="text-sm text-slate-500">No leads yet.</p>
            ) : (
              Object.entries(stats.bySource).map(([source, count]) => (
                <div
                  key={source}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm"
                >
                  <span className="font-medium text-slate-700">{source}</span>
                  <span className="font-bold text-indigo-600">{count}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-ink">Leads by Interest</h2>
          <div className="mt-4 space-y-2.5">
            {Object.entries(stats.byInterest).length === 0 ? (
              <p className="text-sm text-slate-500">No leads yet.</p>
            ) : (
              Object.entries(stats.byInterest).map(([interest, count]) => (
                <div
                  key={interest}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm"
                >
                  <span className="font-medium text-slate-700">{interest}</span>
                  <span className="font-bold text-emerald-600">{count}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
