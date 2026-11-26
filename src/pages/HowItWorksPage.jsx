import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Waves,
  LocateFixed,
  BellRing,
  Map,
  BookOpenCheck,
  Bot,
  Mic,
  Languages,
  Cpu,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import HowItWorksSection from '../components/HowItWorksSection';
import SectionHeader from '../components/SectionHeader';

const FEATURE_ICONS = {
  Zap,
  Waves,
  LocateFixed,
  BellRing,
  Map,
  BookOpenCheck,
  Bot,
  Mic,
  Languages,
};

/**
 * /how-it-works page containing the animated workflow,
 * interactive 4-layer architecture diagram, and Features & Tech stack grid.
 */
export default function HowItWorksPage({ t }) {
  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.howItWorks}
        eyebrow={t.pages.howItWorks.eyebrow}
        title={t.pages.howItWorks.title}
        subtitle={t.pages.howItWorks.subtitle}
      />

      <HowItWorksSection t={t} hideSectionHeader />

      {/* Features & Planned Technology Stack */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t.featuresTech.eyebrow}
            title={t.featuresTech.title}
            subtitle={t.featuresTech.subtitle}
          />

          <h2 className="text-main mb-4 text-sm font-bold tracking-wider uppercase">
            {t.featuresTech.featuresTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.featuresTech.features.map((feat, i) => {
              const Icon = FEATURE_ICONS[feat.icon] || Zap;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: (i % 3) * 0.05 }}
                  className="glass-card p-5 transition hover:-translate-y-1 hover:border-sky-400/45"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-main mt-3.5 text-base font-bold">{feat.title}</h3>
                  <p className="text-dim mt-1.5 text-sm leading-relaxed">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <h2 className="text-main mt-12 mb-4 flex items-center gap-2 text-sm font-bold tracking-wider uppercase">
            <Cpu className="h-4 w-4 text-indigo-400" aria-hidden="true" />
            <span>{t.featuresTech.techTitle}</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.featuresTech.techStack.map((tech) => (
              <div key={tech.name} className="glass-card p-4">
                <span className="font-mono-tech text-[11px] font-semibold text-indigo-400">
                  {tech.role}
                </span>
                <h3 className="text-main mt-1 text-sm font-bold">{tech.name}</h3>
                <p className="text-dim mt-1.5 text-xs leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
