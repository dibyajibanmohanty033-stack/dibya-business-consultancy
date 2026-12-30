import React from 'react';
import {
  Compass,
  GraduationCap,
  Layers,
  MessageSquareHeart,
  PackageCheck,
  Video,
} from 'lucide-react';

export const EcosystemSection: React.FC = () => {
  return (
    <section className="section-pastel-aurora py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="brand-gradient-bg inline-block rounded-full px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
            Complete Support System
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
            iDigitalPreneur — Sirf Course Nahi, Poora Support System
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Sirf recorded videos dekh kar chhodna nahi — seekhne se lekar apply karne tak structured support.
          </p>
        </div>

        {/* 6 Bento-style Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {/* Card 1: Featured Gradient Card (spans 3 cols on lg) */}
          <div className="brand-gradient-bg rounded-3xl p-6 sm:p-7 text-white shadow-lg shadow-indigo-500/20 lg:col-span-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <Compass className="h-6 w-6 text-white" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold">
              Two Pathways (Affiliate + Freelancing)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-indigo-50">
              Ek hi platform par dono practical options — ya toh freelancing skills se clients ke liye kaam karo, ya digital products ko promote karke commission model samjho.
            </p>
          </div>

          {/* Card 2 (spans 3 cols on lg) */}
          <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 shadow-card lg:col-span-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <PackageCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-ink">
              Digital Products & Services
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              5 clear course packages (Elite se Premium Plus tak) — har skill level aur budget ke hisaab se structured digital products.
            </p>
          </div>

          {/* Card 3 (spans 2 cols) */}
          <div className="glass-card glass-card-hover rounded-3xl p-6 shadow-card lg:col-span-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-ink">Skill Development Training</h3>
            <p className="mt-2 text-sm text-slate-600">
              Video editing, Canva, Meta Ads, AI tools, communication aur freelancing step-by-step Hindi/Hinglish me.
            </p>
          </div>

          {/* Card 4 (spans 2 cols) */}
          <div className="glass-card glass-card-hover rounded-3xl p-6 shadow-card lg:col-span-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Video className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-ink">Live Training & Resources</h3>
            <p className="mt-2 text-sm text-slate-600">
              Regular live sessions, Q&A webinars aur updated practical resources jisse aap stuck na hon.
            </p>
          </div>

          {/* Card 5 (spans 2 cols) */}
          <div className="glass-card glass-card-hover rounded-3xl p-6 shadow-card lg:col-span-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <MessageSquareHeart className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-ink">Mentorship & Community Support</h3>
            <p className="mt-2 text-sm text-slate-600">
              Dibya ki 1-on-1 personal guidance aur active learners community jahan aap apne doubts poochh sakte ho.
            </p>
          </div>

          {/* Card 6 (full width accent strip on lg) */}
          <div className="glass-card glass-card-hover flex flex-col justify-between gap-4 rounded-3xl p-6 shadow-card sm:col-span-2 lg:col-span-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Layers className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">
                  Sahi Tarike Se Shuru Karna (Consultation Ke Baad Informed Decision)
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Pehle presentation dekho, saare charges aur syllabus samjho, phir WhatsApp consultation par clarity le kar hi enroll karo.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs sm:text-sm font-semibold text-slate-600">
          Ye koi shortcut nahi hai — seekhna padega, lekin akele nahi, guidance ke saath.
        </p>
      </div>
    </section>
  );
};
