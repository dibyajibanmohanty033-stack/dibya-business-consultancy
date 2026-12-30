import React, { useMemo } from 'react';
import type { CollaborationItem } from '../types';

interface CollaborationsSectionProps {
  collaborationsJson: string;
}

export const CollaborationsSection: React.FC<CollaborationsSectionProps> = ({
  collaborationsJson,
}) => {
  const items = useMemo<CollaborationItem[]>(() => {
    try {
      const parsed = JSON.parse(collaborationsJson || '[]');
      return Array.isArray(parsed)
        ? parsed.filter((x) => x && typeof x.url === 'string' && x.url.trim())
        : [];
    } catch {
      return [];
    }
  }, [collaborationsJson]);

  if (items.length === 0) return null;

  return (
    <section className="border-y border-slate-200/80 bg-slate-50/60 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            Verified Collaborations
          </span>
          <h2 className="mt-3 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            Brand Collaborations
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              {item.media_type === 'video' ? (
                <video
                  src={item.url}
                  controls
                  preload="metadata"
                  className="h-32 w-full rounded-xl bg-slate-900 object-cover"
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.name}
                  className="max-h-16 w-auto object-contain"
                  loading="lazy"
                />
              )}
              {item.name && (
                <p className="mt-2 text-xs font-semibold text-slate-600">{item.name}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
