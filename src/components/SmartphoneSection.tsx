import React from 'react';
import { CheckCircle2, Clock, Laptop, Smartphone, Wifi } from 'lucide-react';

const PHONE_TASKS = [
  'Saare courses aur live trainings dekhna',
  'Short videos, Reels aur Canva designs banana',
  'Social media accounts grow aur manage karna',
  'WhatsApp par leads se baat aur follow-up karna',
  'Apna iDigitalPreneur dashboard aur activity track karna',
];

const LAPTOP_TASKS = [
  'Advanced Premiere Pro / After Effects video editing',
  'Full-stack Web Development aur Python coding',
  'Heavy multi-tab ads manager ya client dashboards',
];

export const SmartphoneSection: React.FC = () => {
  return (
    <section className="section-pastel-aurora py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
            Zero Extra Hardware Needed
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Laptop Nahi Hai? Koi Baat Nahi.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            90% shuruati kaam aapke smartphone se aasani se ho jata hai. Baad me jab zaroorat lage tab laptop le sakte ho.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Column 1: Phone */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Smartphone className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-extrabold text-ink">
                Phone Se Kya-Kya Ho Sakta Hai
              </h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {PHONE_TASKS.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Laptop */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Laptop className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-extrabold text-ink">
                Kab Laptop Help Karega
              </h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {LAPTOP_TASKS.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-2xl bg-slate-50 p-3.5 text-xs text-slate-600">
              <strong>Honest Note:</strong> Agar aapka goal coding ya heavy desktop editing hai toh aage chalkar laptop helpful rahega — par shuruaat bina laptop ke rukti nahi.
            </p>
          </div>
        </div>

        {/* Requirement Chips */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {[
            { label: 'Android Smartphone', icon: Smartphone },
            { label: 'Internet Connection', icon: Wifi },
            { label: 'Roz 1-2 Ghante', icon: Clock },
          ].map((req) => {
            const Icon = req.icon;
            return (
              <span
                key={req.label}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-ink shadow-sm"
              >
                <Icon className="h-4 w-4 text-indigo-600" />
                {req.label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};
