import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';
import SatarkSahayakChat from './SatarkSahayakChat';

/**
 * Persistent bottom-right floating launcher ("Need help?") shown on every page
 * except /assistant, opening a compact popup of SATARK Sahayak.
 */
export default function FloatingSahayakLauncher({ t, lang, onSetLang, userLocation }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2rem)] max-w-md shadow-2xl"
          >
            <SatarkSahayakChat
              t={t}
              lang={lang}
              onSetLang={onSetLang}
              userLocation={userLocation}
              compact
              onClosePopup={() => setIsOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? t.sahayak.closePopup : `${t.sahayak.name} — ${t.sahayak.launcherLabel}`}
          className="inline-flex items-center gap-2.5 rounded-full border-2 border-white/80 bg-[#0B3D91] px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-[#1E3A8A] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          )}
          <span>{isOpen ? t.alerts.toast.dismiss : t.sahayak.launcherLabel}</span>
        </button>
      </div>
    </div>
  );
}
