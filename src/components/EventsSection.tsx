import React, { useMemo, useState } from 'react';
import { Award, Mic2, Network, Sparkles, Users } from 'lucide-react';
import type { EventCategory, EventMediaItem } from '../types';

interface EventsSectionProps {
  eventsJson: string;
}

const ALL_TABS: EventCategory[] = [
  'National Trips',
  'International Trips',
  'Conclaves',
  'Leadership Events',
  'Achievement Events',
];

const CONCLAVE_HIGHLIGHTS = [
  { label: 'Speeches', icon: Mic2 },
  { label: 'Training Sessions', icon: Users },
  { label: 'Recognition', icon: Award },
  { label: 'Networking', icon: Network },
];

export const EventsSection: React.FC<EventsSectionProps> = ({ eventsJson }) => {
  const items = useMemo<EventMediaItem[]>(() => {
    try {
      const parsed = JSON.parse(eventsJson || '[]');
      return Array.isArray(parsed)
        ? parsed.filter((x) => x && typeof x.url === 'string' && x.url.trim())
        : [];
    } catch {
      return [];
    }
  }, [eventsJson]);

  const activeTabs = useMemo(
    () => ALL_TABS.filter((tab) => items.some((i) => i.category === tab)),
    [items]
  );

  const [selectedTab, setSelectedTab] = useState<EventCategory | null>(null);

  if (activeTabs.length === 0) return null;

  const currentTab =
    selectedTab && activeTabs.includes(selectedTab) ? selectedTab : activeTabs[0];
  const visibleItems = items.filter((i) => i.category === currentTab);

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            Community & Events
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Events, Conclaves & Community
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {activeTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedTab(tab)}
              className={`min-h-[44px] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                currentTab === tab
                  ? 'brand-gradient-bg text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Conclave Highlights when Conclaves tab is active */}
        {currentTab === 'Conclaves' && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {CONCLAVE_HIGHLIGHTS.map((h) => {
              const Icon = h.icon;
              return (
                <span
                  key={h.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-3.5 py-1.5 text-xs font-semibold text-indigo-700"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {h.label}
                </span>
              );
            })}
          </div>
        )}

        {/* Media Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-card"
            >
              {item.media_type === 'video' ? (
                <video
                  src={item.url}
                  controls
                  preload="metadata"
                  className="h-56 w-full rounded-2xl bg-slate-900 object-cover"
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.caption || currentTab}
                  className="h-56 w-full rounded-2xl object-cover"
                  loading="lazy"
                />
              )}
              {item.caption && (
                <figcaption className="px-2 py-2.5 text-xs sm:text-sm text-slate-600">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
