import React from 'react';

const KEYWORDS = [
  'Affiliate Marketing',
  'Digital Skills',
  'Smartphone Se Shuru',
  'Personal Mentorship',
  'Freelancing',
  'AI Tools',
  'Work From Home',
  'Transparent Pricing',
];

export const KeywordMarquee: React.FC = () => {
  const items = [...KEYWORDS, ...KEYWORDS];

  return (
    <div className="marquee-wrapper overflow-hidden border-y border-slate-200/80 bg-white py-3.5 select-none">
      <div className="marquee-track items-center gap-6">
        {items.map((word, idx) => (
          <div key={`${word}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span className="brand-gradient-text text-sm sm:text-base font-extrabold tracking-tight">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
};
