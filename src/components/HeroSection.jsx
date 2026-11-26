import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  ArrowDownRight,
  MessageSquareText,
  Zap,
  Waves,
  Radio,
} from 'lucide-react';
import SeverityBadge from './SeverityBadge';

/**
 * Hero section featuring animated storm-glow & rain background,
 * primary CTAs, floating glass Location Status card, and animated stat pills.
 */
export default function HeroSection({ t, lang, userLocation, activeAlertsCount }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-soft pt-12 pb-16 sm:pt-18 sm:pb-24"
    >
      {/* Animated Atmospheric Gradient Mesh + Storm Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-indigo-600/20 blur-[110px]" />
        <div className="absolute top-16 right-1/6 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute -bottom-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-500/10 blur-[100px]" />

        {/* Subtle animated rain streaks */}
        {[12, 26, 41, 58, 72, 86].map((leftPct, i) => (
          <span
            key={leftPct}
            style={{ left: `${leftPct}%`, animationDelay: `${i * 0.35}s` }}
            className="hero-rain-streak absolute top-8 h-14 w-px bg-gradient-to-b from-transparent via-cyan-400/45 to-transparent"
          />
        ))}

        {/* Occasional subtle lightning flash pulse */}
        <motion.div
          animate={{ opacity: [0, 0.08, 0, 0.14, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, times: [0, 0.04, 0.08, 0.11, 0.2] }}
          className="absolute inset-0 bg-indigo-400"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Subheading, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
              <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" aria-hidden="true" />
              <span className="font-mono-tech">{t.hero.eyebrow}</span>
            </div>

            <h1 className="text-main text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {t.hero.headline}
            </h1>

            <p className="text-sub mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
              {t.hero.subheadline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/alerts"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(56,189,248,0.28)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaAlerts}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/assistant"
                className="glass-card text-main inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold transition hover:border-sky-400/50 hover:bg-sky-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <MessageSquareText className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>{t.hero.ctaAssistant}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Floating Glass "Your Location Status" Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden p-6 shadow-2xl">
              {/* Decorative water ripple & lightning accent */}
              <div className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full border border-cyan-400/20 bg-cyan-500/5" aria-hidden="true" />
              <div className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full border border-indigo-400/20" aria-hidden="true" />

              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs font-semibold tracking-wider text-sky-400 uppercase">
                  {t.hero.locationCard.title}
                </span>
                <span className="font-mono-tech text-dim text-[11px]">
                  {userLocation.coordsLabel || t.hero.locationCard.coordsLabel}
                </span>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-main text-lg font-bold">
                    {userLocation.city[lang]}
                  </h2>
                  <p className="text-dim text-xs">{userLocation.zone[lang]}</p>
                </div>
              </div>

              <div className="surface-elevated mt-5 space-y-3 rounded-2xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-dim text-xs font-medium">
                    {t.hero.locationCard.riskLabel}
                  </span>
                  <SeverityBadge severity="RED" lang={lang} />
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-soft pt-3 text-xs">
                  <span className="text-dim flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    {t.hero.locationCard.updatedLabel}
                  </span>
                  <span className="text-main font-medium">
                    {t.hero.locationCard.updatedValue}
                  </span>
                </div>
              </div>

              {/* Quick hazard telemetry indicators */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="surface-elevated flex items-center gap-2.5 rounded-xl px-3 py-2.5">
                  <Zap className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-main truncate text-xs font-semibold">
                      {lang === 'hi' ? '3 बिजली क्षेत्र' : '3 Lightning Zones'}
                    </p>
                    <p className="text-dim text-[11px]">
                      {lang === 'hi' ? 'अधिकतम: रेड' : 'Peak: RED'}
                    </p>
                  </div>
                </div>

                <div className="surface-elevated flex items-center gap-2.5 rounded-xl px-3 py-2.5">
                  <Waves className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-main truncate text-xs font-semibold">
                      {lang === 'hi' ? '3 बाढ़ क्षेत्र' : '3 Flood Zones'}
                    </p>
                    <p className="text-dim text-[11px]">
                      {lang === 'hi' ? `${activeAlertsCount} सक्रिय` : `${activeAlertsCount} active total`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {t.hero.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="glass-card flex flex-col justify-between px-5 py-4 transition hover:-translate-y-0.5 hover:border-sky-400/35"
            >
              <span className="font-mono-tech text-xs text-sky-400">0{idx + 1}</span>
              <div className="mt-2">
                <p className="text-main text-xl font-bold sm:text-2xl">{stat.value}</p>
                <p className="text-dim mt-0.5 text-xs sm:text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
