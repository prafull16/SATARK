import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Radio,
  Volume2,
  Square,
  CheckCircle2,
  Zap,
  Waves,
  Building2,
} from 'lucide-react';
import SeverityBadge from './SeverityBadge';
import { formatDistance, speakText } from '../utils/formatters';

/**
 * Accessible alert detail modal with official source attribution,
 * "What to do now" checklist, and Text-to-Speech "Listen" button.
 */
export default function AlertModal({ alert, lang, t, distanceKm, onClose }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const stopSpeechRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (alert) {
      window.addEventListener('keydown', handleKey);
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      stopSpeechRef.current?.();
      setIsSpeaking(false);
    };
  }, [alert, onClose]);

  const handleToggleSpeech = () => {
    if (!alert) return;
    if (isSpeaking) {
      stopSpeechRef.current?.();
      setIsSpeaking(false);
      return;
    }
    const textToRead = `${alert.title[lang]}. ${alert.affectedArea[lang]}. ${alert.action[lang]}. ${alert.checklist[lang].join(' ')}`;
    stopSpeechRef.current = speakText(
      textToRead,
      lang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  return (
    <AnimatePresence>
      {alert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="alert-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                    alert.alertType === 'lightning'
                      ? 'border-indigo-400/35 bg-indigo-500/15 text-indigo-400'
                      : 'border-cyan-400/35 bg-cyan-500/15 text-cyan-400'
                  }`}
                >
                  {alert.alertType === 'lightning' ? (
                    <Zap className="h-5 w-5" />
                  ) : (
                    <Waves className="h-5 w-5" />
                  )}
                </span>
                <SeverityBadge severity={alert.severity} lang={lang} />
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.alerts.modal.close}
                className="surface-elevated text-main rounded-xl p-2 hover:border-sky-400/50 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 id="alert-modal-title" className="text-main mt-4 text-2xl font-bold">
              {alert.title[lang]}
            </h3>

            <p className="text-sub mt-2 text-sm leading-relaxed">
              {alert.description[lang]}
            </p>

            {/* Metadata Grid */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="surface-elevated rounded-xl p-3">
                <span className="text-dim flex items-center gap-1.5 text-[11px] font-medium">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {t.alerts.modal.affectedArea}
                </span>
                <p className="text-main mt-1 text-xs font-semibold">
                  {alert.affectedArea[lang]}
                </p>
              </div>

              <div className="surface-elevated rounded-xl p-3">
                <span className="text-dim flex items-center gap-1.5 text-[11px] font-medium">
                  <Radio className="h-3.5 w-3.5 text-cyan-400" />
                  {t.alerts.modal.radius}
                </span>
                <p className="text-main font-mono-tech mt-1 text-xs font-semibold">
                  {(alert.radius / 1000).toFixed(1)} km · {formatDistance(distanceKm, lang)}
                </p>
              </div>

              <div className="surface-elevated rounded-xl p-3">
                <span className="text-dim flex items-center gap-1.5 text-[11px] font-medium">
                  <Building2 className="h-3.5 w-3.5 text-indigo-400" />
                  {t.alerts.modal.sourceLabel}
                </span>
                <p className="text-main mt-1 text-xs font-semibold">
                  {alert.source[lang]}
                </p>
              </div>
            </div>

            {/* What To Do Now Checklist */}
            <div className="mt-6 rounded-2xl border border-sky-400/25 bg-sky-500/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-main text-sm font-bold">
                  {t.alerts.modal.whatToDo}
                </h4>

                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    isSpeaking
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-sky-500 text-white hover:bg-sky-600'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="h-3.5 w-3.5" />
                      <span>{t.alerts.modal.stopListening}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>{t.alerts.modal.listen}</span>
                    </>
                  )}
                </button>
              </div>

              <ul className="mt-3 space-y-2.5">
                {alert.checklist[lang].map((step) => (
                  <li key={step} className="text-sub flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Action */}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="surface-elevated text-main rounded-xl px-5 py-2.5 text-xs font-semibold hover:border-sky-400/50 cursor-pointer"
              >
                {t.alerts.modal.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
