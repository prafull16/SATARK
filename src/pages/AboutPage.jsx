import React from 'react';
import { Users, ShieldCheck, AlertCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';

/**
 * /about page presenting SATARK's EPICS project overview, problem/solution,
 * team cards, and prototype disclaimer.
 */
export default function AboutPage({ t }) {
  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.about}
        eyebrow={t.pages.about.eyebrow}
        title={t.pages.about.title}
        subtitle={t.about.summary}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Problem & Solution Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-card p-6">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 text-orange-400" aria-hidden="true" />
                <h2 className="text-main text-lg font-bold">{t.about.problemTitle}</h2>
              </div>
              <p className="text-sub mt-3 text-sm leading-relaxed">{t.about.problemDesc}</p>
            </div>

            <div className="glass-card border-sky-400/35 p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <h2 className="text-main text-lg font-bold">{t.about.solutionTitle}</h2>
              </div>
              <p className="text-sub mt-3 text-sm leading-relaxed">{t.about.solutionDesc}</p>
            </div>
          </div>

          {/* EPICS Team Cards */}
          <h2 className="text-main mt-12 mb-4 flex items-center gap-2 text-sm font-bold tracking-wider uppercase">
            <Users className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{t.about.teamTitle}</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.team.map((member) => (
              <div key={member.name} className="glass-card p-5">
                <p className="text-main text-base font-bold">{member.name}</p>
                <p className="mt-1 text-xs font-semibold text-sky-400">{member.role}</p>
                <p className="text-dim mt-2 text-xs leading-relaxed">{member.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
