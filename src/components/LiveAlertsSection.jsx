import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LocateFixed,
  BellRing,
  AlertOctagon,
  Zap,
  Waves,
  CheckCircle2,
  ShieldAlert,
  Loader2,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import AlertCard from './AlertCard';
import { calculateDistanceKm } from '../utils/formatters';

/**
 * Live Alerts Dashboard with GPS location permission mock,
 * hazard & severity filters, empty state, loading skeletons,
 * and emergency push-notification + full-screen overlay demo triggers.
 */
export default function LiveAlertsSection({
  t,
  lang,
  alerts,
  userLocation,
  onLocationUpdate,
  onSelectAlert,
  onTriggerToast,
  onTriggerOverlay,
  hideSectionHeader = false,
}) {
  const [typeFilter, setTypeFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [showPermPrompt, setShowPermPrompt] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [locationSynced, setLocationSynced] = useState(false);

  const filteredAlerts = useMemo(() => {
    return alerts.filter((item) => {
      const matchType = typeFilter === 'all' || item.alertType === typeFilter;
      const matchSev = severityFilter === 'all' || item.severity === severityFilter;
      return matchType && matchSev;
    });
  }, [alerts, typeFilter, severityFilter]);

  const handleConfirmLocation = (grant) => {
    setShowPermPrompt(false);
    setIsDetecting(true);

    setTimeout(() => {
      if (grant) {
        onLocationUpdate({
          latitude: 23.2495,
          longitude: 77.4088,
          city: {
            en: 'Bhopal (GPS Locked — Arera / TT Nagar)',
            hi: 'भोपाल (GPS लॉक — अरेरा / टी.टी. नगर)',
          },
          zone: {
            en: 'Live Browser Coordinate Sync · Accuracy ±18m',
            hi: 'लाइव ब्राउज़र निर्देशांक सिंक · सटीकता ±18 मी.',
          },
          coordsLabel: '23.2495° N, 77.4088° E',
        });
      }
      setIsDetecting(false);
      setLocationSynced(true);
    }, 850);
  };

  return (
    <section id="alerts" className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          {!hideSectionHeader && (
            <SectionHeader
              eyebrow={t.alerts.eyebrow}
              title={t.alerts.title}
              subtitle={t.alerts.subtitle}
            />
          )}

          {/* Action Demo Toolbar */}
          <div className={`${hideSectionHeader ? 'mb-6' : 'mb-10'} flex flex-wrap items-center gap-3`}>
            <button
              type="button"
              onClick={() => setShowPermPrompt(true)}
              disabled={isDetecting}
              className="surface-elevated text-main inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:border-sky-400/50 hover:bg-sky-500/15 disabled:opacity-60 cursor-pointer"
            >
              {isDetecting ? (
                <Loader2 className="h-4 w-4 animate-spin text-sky-400" aria-hidden="true" />
              ) : (
                <LocateFixed className="h-4 w-4 text-sky-400" aria-hidden="true" />
              )}
              <span>
                {isDetecting
                  ? t.alerts.detectingBtn
                  : locationSynced
                  ? `${t.alerts.detectBtn} (${t.alerts.locationDetected})`
                  : t.alerts.detectBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={onTriggerToast}
              className="inline-flex items-center gap-2 rounded-xl border border-orange-400/40 bg-orange-500/15 px-4 py-2.5 text-xs font-semibold text-orange-300 transition hover:bg-orange-500/25 cursor-pointer"
            >
              <BellRing className="h-4 w-4" aria-hidden="true" />
              <span>{t.alerts.simulateToastBtn}</span>
            </button>

            <button
              type="button"
              onClick={onTriggerOverlay}
              className="inline-flex items-center gap-2 rounded-xl bg-red-500/90 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(239,68,68,0.28)] transition hover:bg-red-600 cursor-pointer"
            >
              <AlertOctagon className="h-4 w-4" aria-hidden="true" />
              <span>{t.alerts.simulateOverlayBtn}</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="glass-card mb-8 flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
          {/* Type Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Alert type filter">
            {[
              { id: 'all', label: t.alerts.filters.all, icon: null },
              { id: 'lightning', label: t.alerts.filters.lightning, icon: Zap },
              { id: 'flood', label: t.alerts.filters.flood, icon: Waves },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = typeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTypeFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'surface-elevated text-sub hover:text-main'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Severity Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: t.alerts.filters.allSeverity, dot: 'bg-slate-400' },
              { id: 'RED', label: t.alerts.filters.red, dot: 'bg-red-500' },
              { id: 'ORANGE', label: t.alerts.filters.orange, dot: 'bg-orange-500' },
              { id: 'YELLOW', label: t.alerts.filters.yellow, dot: 'bg-yellow-400' },
            ].map((chip) => {
              const active = severityFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setSeverityFilter(chip.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'border-sky-400/60 bg-sky-500/20 text-main'
                      : 'border-soft surface-elevated text-dim hover:text-main'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${chip.dot}`} aria-hidden="true" />
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading Skeletons during GPS sync */}
        {isDetecting ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-card h-72 animate-pulse p-5">
                <div className="flex justify-between">
                  <div className="h-9 w-24 rounded-xl bg-slate-700/40" />
                  <div className="h-6 w-20 rounded-full bg-slate-700/40" />
                </div>
                <div className="mt-5 h-6 w-3/4 rounded bg-slate-700/40" />
                <div className="mt-3 h-4 w-1/2 rounded bg-slate-700/30" />
                <div className="mt-6 h-16 w-full rounded-xl bg-slate-700/30" />
                <div className="mt-6 h-10 w-full rounded-xl bg-slate-700/40" />
              </div>
            ))}
          </div>
        ) : filteredAlerts.length === 0 ? (
          /* Empty State */
          <div className="glass-card flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="text-main mt-4 text-lg font-bold">{t.alerts.emptyState.title}</h3>
            <p className="text-sub mt-2 max-w-md text-sm">{t.alerts.emptyState.subtitle}</p>
            <button
              type="button"
              onClick={() => {
                setTypeFilter('all');
                setSeverityFilter('all');
              }}
              className="mt-5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-600 cursor-pointer"
            >
              {t.alerts.emptyState.resetBtn}
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredAlerts.map((alert, index) => {
              const dist = calculateDistanceKm(
                userLocation.latitude,
                userLocation.longitude,
                alert.latitude,
                alert.longitude
              );
              return (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  lang={lang}
                  t={t}
                  distanceKm={dist}
                  onSelect={onSelectAlert}
                  index={index}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Location Permission Mock Modal */}
      <AnimatePresence>
        {showPermPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gps-perm-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card w-full max-w-md p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/35 text-sky-400">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <h3 id="gps-perm-title" className="text-main text-lg font-bold">
                  {t.alerts.permissionModal.title}
                </h3>
              </div>
              <p className="text-sub mt-3 text-sm leading-relaxed">
                {t.alerts.permissionModal.body}
              </p>
              <div className="mt-6 flex flex-wrap justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => handleConfirmLocation(false)}
                  className="surface-elevated text-sub rounded-xl px-4 py-2 text-xs font-semibold hover:text-main cursor-pointer"
                >
                  {t.alerts.permissionModal.deny}
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmLocation(true)}
                  className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-600 cursor-pointer"
                >
                  {t.alerts.permissionModal.allow}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
