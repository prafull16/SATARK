import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Waves, MapPin, Clock, Timer, ChevronRight } from 'lucide-react';
import SeverityBadge from './SeverityBadge';
import {
  SEVERITY_META,
  formatDistance,
  formatTimeAgo,
  formatExpiryCountdown,
} from '../utils/formatters';

/**
 * Reusable alert card showing hazard type accent, severity badge,
 * distance from user, timing metadata, and immediate action directive.
 */
export default function AlertCard({ alert, lang, t, distanceKm, onSelect, index = 0 }) {
  const isLightning = alert.alertType === 'lightning';
  const isRed = alert.severity === 'RED';
  const sevMeta = SEVERITY_META[alert.severity] || SEVERITY_META.YELLOW;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -4 }}
      className={`glass-card flex flex-col justify-between p-5 transition-colors hover:border-sky-400/45 ${
        isRed ? 'pulse-red-alert border-red-500/45' : sevMeta.glowClass
      }`}
    >
      <div>
        {/* Top Row: Type Icon + Severity Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                isLightning
                  ? 'border-indigo-400/35 bg-indigo-500/15 text-indigo-400'
                  : 'border-cyan-400/35 bg-cyan-500/15 text-cyan-400'
              }`}
              aria-hidden="true"
            >
              {isLightning ? <Zap className="h-4 w-4" /> : <Waves className="h-4 w-4" />}
            </span>
            <span className="font-mono-tech text-dim text-xs font-semibold uppercase">
              {isLightning ? t.alerts.card.lightningType : t.alerts.card.floodType}
            </span>
          </div>

          <SeverityBadge severity={alert.severity} lang={lang} compact />
        </div>

        {/* Title & Area */}
        <h3 className="text-main mt-4 text-lg font-bold leading-snug">
          {alert.title[lang]}
        </h3>
        <p className="text-sub mt-1.5 flex items-center gap-1.5 text-xs font-medium">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
          <span>{alert.affectedArea[lang]}</span>
        </p>

        {/* Description */}
        <p className="text-dim mt-3 text-sm leading-relaxed">
          {alert.description[lang]}
        </p>
      </div>

      {/* Metadata & Action Directive */}
      <div className="mt-5 space-y-3">
        <div className="surface-elevated grid grid-cols-3 gap-2 rounded-xl px-3 py-2 text-[11px]">
          <div>
            <span className="text-dim block">{lang === 'hi' ? 'दूरी' : 'Distance'}</span>
            <span className="text-main font-mono-tech font-semibold">
              {formatDistance(distanceKm, lang)}
            </span>
          </div>
          <div>
            <span className="text-dim flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {t.alerts.card.issued}
            </span>
            <span className="text-main font-mono-tech font-semibold">
              {formatTimeAgo(alert.startTime, lang)}
            </span>
          </div>
          <div>
            <span className="text-dim flex items-center gap-1">
              <Timer className="h-3 w-3" aria-hidden="true" />
              {t.alerts.card.expires}
            </span>
            <span className="text-main font-mono-tech font-semibold">
              {formatExpiryCountdown(alert.expiryTime, lang)}
            </span>
          </div>
        </div>

        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            isRed
              ? 'border-red-500/35 bg-red-500/10 text-red-300'
              : 'border-sky-400/25 bg-sky-500/10 text-sky-300'
          }`}
        >
          <span className="font-bold">{t.alerts.card.actionPrefix} </span>
          <span>{alert.action[lang]}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(alert)}
          className="surface-elevated text-main flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:border-sky-400/50 hover:bg-sky-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
        >
          <span>{t.alerts.card.viewDetails}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}
