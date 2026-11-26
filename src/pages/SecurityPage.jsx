import React from 'react';
import { Lock, EyeOff, ShieldCheck, CheckCircle2, Rocket } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionHeader from '../components/SectionHeader';

const SECURITY_ICONS = {
  Lock,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
};

/**
 * /security page combining Security & Reliability with Future Enhancements.
 */
export default function SecurityPage({ t }) {
  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.security}
        eyebrow={t.pages.security.eyebrow}
        title={t.pages.security.title}
        subtitle={t.pages.security.subtitle}
      />

      {/* Security & Reliability */}
      <section className="border-b border-soft py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t.security.eyebrow}
            title={t.security.title}
            subtitle={t.security.subtitle}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.security.cards.map((card) => {
              const Icon = SECURITY_ICONS[card.icon] || ShieldCheck;
              return (
                <div
                  key={card.title}
                  className="glass-card p-5 transition hover:border-emerald-400/45"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-main mt-4 text-base font-bold">{card.title}</h3>
                  <p className="text-dim mt-2 text-sm leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Enhancements */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t.future.eyebrow}
            title={t.future.title}
            subtitle={t.future.subtitle}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.future.items.map((item) => (
              <div
                key={item.phase}
                className="glass-card p-5 transition hover:-translate-y-1 hover:border-sky-400/45"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-400">
                    {item.phase}
                  </span>
                  <Rocket className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                </div>
                <h3 className="text-main mt-3 text-sm font-bold">{item.title}</h3>
                <p className="text-dim mt-1.5 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
