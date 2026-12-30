import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Presentation dekho aur packages samjho',
    desc: 'Video dekh kar aur packages compare karke basic clarity lo — bina kisi jaldi ke.',
  },
  {
    num: '02',
    title: 'WhatsApp par free personal consultation',
    desc: 'Apne sawaal seedha Dibya se poochho. Jo doubt ho woh call ya WhatsApp par clear karo.',
  },
  {
    num: '03',
    title: 'Apne budget aur goal ke hisaab se package chuno',
    desc: 'Sirf wahi package chuno jo aapke budget aur learning goal me fit baithe. Zero pressure.',
  },
  {
    num: '04',
    title: 'Training + mentorship ke saath shuru karo',
    desc: 'Enrollment ke baad step-by-step training, community support aur personal guidance ke saath start karo.',
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="bg-slate-50/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
            Simple 4-Step Process
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Kaise Shuru Karein?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Decision hamesha aapka hota hai — zero pressure, poori clarity ke saath.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card"
            >
              <span className="brand-gradient-bg inline-flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-extrabold text-white">
                {step.num}
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
