import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Map, ShieldCheck, Bot, ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import SectionHeader from '../components/SectionHeader';
import AlertCard from '../components/AlertCard';
import { calculateDistanceKm } from '../utils/formatters';

const HIGHLIGHT_ICONS = {
  Zap,
  Map,
  ShieldCheck,
  Bot,
};

/**
 * Concise, impactful Home page:
 * 1) Hero with animated backdrop, floating Location Status card & stats
 * 2) 4-card Platform Highlights linking via "Learn more" to dedicated pages
 * 3) Latest 3 Active Alerts preview with "View all alerts" CTA
 */
export default function HomePage({ t, lang, alerts, userLocation, onSelectAlert }) {
  const latestThree = alerts.slice(0, 3);

  return (
    <div>
      <HeroSection
        t={t}
        lang={lang}
        userLocation={userLocation}
        activeAlertsCount={alerts.length}
      />

      {/* 4 Key Features Summary */}
      <section className="border-b border-soft py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t.homeSummary.highlightsEyebrow}
            title={t.homeSummary.highlightsTitle}
            subtitle={t.homeSummary.highlightsSubtitle}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.homeSummary.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || Zap;
              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="glass-card flex flex-col justify-between p-5 transition hover:-translate-y-1 hover:border-sky-400/45"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-main mt-4 text-base font-bold">{item.title}</h3>
                    <p className="text-dim mt-2 text-sm leading-relaxed">{item.desc}</p>
                  </div>

                  <Link
                    to={item.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                  >
                    <span>{t.homeSummary.learnMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest 3 Alerts Preview */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow={t.homeSummary.latestAlertsEyebrow}
              title={t.homeSummary.latestAlertsTitle}
            />

            <Link
              to="/alerts"
              className="mb-10 inline-flex items-center gap-2 self-start rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:self-auto"
            >
              <span>{t.homeSummary.viewAllAlerts}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestThree.map((alert, index) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                lang={lang}
                t={t}
                distanceKm={calculateDistanceKm(
                  userLocation.latitude,
                  userLocation.longitude,
                  alert.latitude,
                  alert.longitude
                )}
                onSelect={onSelectAlert}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
