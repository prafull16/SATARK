import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Volume2,
  Square,
  CloudLightning,
  ShieldCheck,
  Home,
  AlertTriangle,
  Clock,
  Package,
  MapPin,
  Waves,
  ZapOff,
  Droplets,
  CheckCircle2,
} from 'lucide-react';
import { speakText } from '../utils/formatters';

const ICON_MAP = {
  CloudLightning,
  ShieldCheck,
  Home,
  AlertTriangle,
  Clock,
  Package,
  MapPin,
  Waves,
  ZapOff,
  Droplets,
};

/**
 * Expandable accordion card for an official NDMA/IMD safety guideline,
 * including a Text-to-Speech Listen toggle.
 */
export default function GuidelineAccordion({ item, lang, t, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const stopRef = useRef(null);
  const Icon = ICON_MAP[item.icon] || ShieldCheck;

  useEffect(() => {
    return () => stopRef.current?.();
  }, []);

  const handleListen = (e) => {
    e.stopPropagation();
    if (isSpeaking) {
      stopRef.current?.();
      setIsSpeaking(false);
      return;
    }
    const text = `${item.title[lang]}. ${item.steps[lang].join(' ')}`;
    stopRef.current = speakText(
      text,
      lang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  return (
    <div className="glass-card overflow-hidden transition-colors hover:border-sky-400/40">
      <div className="flex w-full items-center justify-between gap-3 p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex flex-1 items-center gap-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl cursor-pointer"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-400">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-main text-base font-bold">{item.title[lang]}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleListen}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              isSpeaking
                ? 'bg-amber-500 text-slate-950'
                : 'surface-elevated text-sub hover:text-main hover:border-sky-400/50'
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.guidelines.stop}</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>{t.guidelines.listen}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Collapse guideline' : 'Expand guideline'}
            className="surface-elevated text-sub rounded-xl p-2 hover:text-main cursor-pointer"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="border-t border-soft px-5 pt-4 pb-5">
              <ul className="space-y-2.5">
                {item.steps[lang].map((step) => (
                  <li key={step} className="text-sub flex items-start gap-2.5 text-sm leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
