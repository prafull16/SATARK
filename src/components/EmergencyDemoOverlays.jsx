import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BellRing,
  Zap,
  X,
  AlertOctagon,
  ShieldAlert,
  PhoneCall,
  Maximize2,
  CheckCircle2,
} from 'lucide-react';
import { DEMO_SIMULATED_ALERT } from '../data/alerts';

/**
 * Renders both the top-right FCM Push Notification Toast
 * and the optional Full-Screen RED Emergency Overlay demo.
 */
export default function EmergencyDemoOverlays({
  t,
  lang,
  showToast,
  onCloseToast,
  showOverlay,
  onOpenOverlay,
  onCloseOverlay,
}) {
  return (
    <>
      {/* Top-Right Push Notification Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.aside
            initial={{ opacity: 0, x: 80, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 80 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed top-20 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-red-500/60 bg-slate-950/95 p-4 text-slate-100 shadow-[0_18px_50px_rgba(239,68,68,0.35)] backdrop-blur-xl"
            role="alert"
            aria-live="assertive"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-500/20 text-red-400">
                  <BellRing className="h-4 w-4 animate-pulse" aria-hidden="true" />
                </span>
                <span className="font-mono-tech text-[10px] font-bold tracking-wider text-red-400 uppercase">
                  {t.alerts.toast.badge}
                </span>
              </div>
              <button
                type="button"
                onClick={onCloseToast}
                aria-label={t.alerts.toast.dismiss}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-1.5 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">{t.alerts.toast.typeLabel}:</span>
                <span className="inline-flex items-center gap-1 font-semibold text-indigo-300">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.alerts.toast.typeValue}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">{t.alerts.toast.severityLabel}:</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  <AlertOctagon className="h-3 w-3" aria-hidden="true" />
                  {t.alerts.toast.severityValue}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">{t.alerts.toast.locationLabel}:</span>
                <span className="font-medium text-slate-100">{t.alerts.toast.locationValue}</span>
              </div>
            </div>

            <p className="mt-3 text-sm font-semibold text-white">{t.alerts.toast.message}</p>
            <p className="mt-1 text-xs font-medium text-red-300">
              {t.alerts.card.actionPrefix} {t.alerts.toast.action}
            </p>

            <div className="mt-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  onCloseToast();
                  onOpenOverlay();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.alerts.toast.expandOverlay}</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Full-Screen RED Emergency Overlay */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-red-950/92 p-4 backdrop-blur-md"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="red-overlay-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="pulse-red-alert w-full max-w-xl rounded-3xl border-2 border-red-500 bg-slate-950/95 p-6 text-slate-100 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech inline-flex items-center gap-2 rounded-full bg-red-500/20 border border-red-500/50 px-3 py-1 text-xs font-bold text-red-400 uppercase">
                  <ShieldAlert className="h-4 w-4 animate-pulse" aria-hidden="true" />
                  {t.alerts.overlay.badge}
                </span>
                <button
                  type="button"
                  onClick={onCloseOverlay}
                  aria-label={t.alerts.toast.dismiss}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-500 text-white shadow-[0_0_30px_rgba(239,68,68,0.6)]">
                  <Zap className="h-8 w-8" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="red-overlay-title" className="text-2xl font-extrabold text-white sm:text-3xl">
                    {t.alerts.overlay.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-red-200">
                    {t.alerts.overlay.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4">
                <h3 className="text-xs font-bold tracking-wider text-red-300 uppercase">
                  {t.alerts.overlay.checklistTitle}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {DEMO_SIMULATED_ALERT.checklist[lang].map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-slate-100">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onCloseOverlay}
                  className="flex-1 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-200 cursor-pointer"
                >
                  {t.alerts.overlay.acknowledge}
                </button>
                <a
                  href="tel:112"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>{t.alerts.overlay.call112}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
