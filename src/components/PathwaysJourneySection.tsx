import React from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  FolderGit2,
  Megaphone,
  Package,
  Search,
  Share2,
  Users,
  Wallet,
} from 'lucide-react';

const AFFILIATE_STEPS = [
  { step: '1', title: 'Seekho', desc: 'Social media, content aur communication basics seekho', icon: BookOpen },
  { step: '2', title: 'Products Samjho', desc: 'IDP packages aur unki real value samjho', icon: Package },
  { step: '3', title: 'Promote Karo', desc: 'Reels, posts aur personal brand se share karo', icon: Megaphone },
  { step: '4', title: 'Leads Lao', desc: 'Interested logon ko consultation tak laao', icon: Users },
  { step: '5', title: 'Commission Earn Karo', desc: 'Valid enrollments par commission pao', icon: Wallet },
];

const FREELANCING_STEPS = [
  { step: '1', title: 'Skills Seekho', desc: 'Editing, Canva, Ads ya AI tools seekho', icon: BookOpen },
  { step: '2', title: 'Expertise Banao', desc: 'Practice karke apni speed aur quality sudharo', icon: Award },
  { step: '3', title: 'Portfolio Banao', desc: 'Apne best sample works ready rakho', icon: FolderGit2 },
  { step: '4', title: 'Clients Dhundho', desc: 'Instagram, LinkedIn aur freelance platforms par reach karo', icon: Search },
  { step: '5', title: 'Services Do', desc: 'Clients ke projects complete karke charge karo', icon: Briefcase },
];

export const PathwaysJourneySection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            5-Step Roadmap
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Dono Pathways Ki 5-Step Journey
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Clear step-by-step process — shuru karne ke baad aapko kya karna hota hai.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Affiliate Journey */}
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-b from-indigo-50/50 to-white p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="brand-gradient-bg inline-flex h-10 w-10 items-center justify-center rounded-2xl text-white">
                <Share2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-ink">Affiliate Marketing Journey</h3>
                <p className="text-xs text-slate-500">Digital product promotion & consultation</p>
              </div>
            </div>

            <div className="relative mt-6 space-y-4 pl-4 before:absolute before:bottom-3 before:left-[23px] before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-indigo-400 before:to-emerald-400">
              {AFFILIATE_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="relative flex items-start gap-4">
                    <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-indigo-500 bg-white text-indigo-600 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
                      <p className="text-sm font-bold text-ink">
                        <span className="text-indigo-600">Step {item.step}:</span> {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Freelancing Journey */}
          <div className="rounded-3xl border border-emerald-100 bg-gradient-to-b from-emerald-50/40 to-white p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-ink">Freelancing Journey</h3>
                <p className="text-xs text-slate-500">Skill mastery & client services</p>
              </div>
            </div>

            <div className="relative mt-6 space-y-4 pl-4 before:absolute before:bottom-3 before:left-[23px] before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-emerald-400 before:to-indigo-400">
              {FREELANCING_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="relative flex items-start gap-4">
                    <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-emerald-500 bg-white text-emerald-600 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
                      <p className="text-sm font-bold text-ink">
                        <span className="text-emerald-600">Step {item.step}:</span> {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
