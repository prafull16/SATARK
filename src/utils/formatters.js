/**
 * Shared formatting, distance, severity theme, and safe Web Speech helpers.
 */

export const SEVERITY_META = {
  RED: {
    color: '#EF4444',
    bgClass: 'bg-red-500/15 text-red-400 border-red-500/40',
    glowClass: 'shadow-[0_0_24px_rgba(239,68,68,0.22)]',
    dotClass: 'bg-red-500',
    label: {
      en: 'RED · Severe / Immediate Action',
      hi: 'रेड · गंभीर / तत्काल कार्रवाई',
    },
    shortLabel: {
      en: 'RED',
      hi: 'रेड',
    },
  },
  ORANGE: {
    color: '#F97316',
    bgClass: 'bg-orange-500/15 text-orange-400 border-orange-500/40',
    glowClass: 'shadow-[0_0_20px_rgba(249,115,22,0.16)]',
    dotClass: 'bg-orange-500',
    label: {
      en: 'ORANGE · High Risk / Be Prepared',
      hi: 'ऑरेंज · उच्च जोखिम / तैयार रहें',
    },
    shortLabel: {
      en: 'ORANGE',
      hi: 'ऑरेंज',
    },
  },
  YELLOW: {
    color: '#EAB308',
    bgClass: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/40',
    glowClass: 'shadow-[0_0_18px_rgba(234,179,8,0.12)]',
    dotClass: 'bg-yellow-400',
    label: {
      en: 'YELLOW · Moderate Risk / Stay Alert',
      hi: 'येलो · मध्यम जोखिम / सतर्क रहें',
    },
    shortLabel: {
      en: 'YELLOW',
      hi: 'येलो',
    },
  },
  SAFE: {
    color: '#22C55E',
    bgClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
    glowClass: 'shadow-[0_0_18px_rgba(34,197,94,0.15)]',
    dotClass: 'bg-emerald-500',
    label: {
      en: 'SAFE · Monitoring Active',
      hi: 'सुरक्षित · निगरानी सक्रिय',
    },
    shortLabel: {
      en: 'SAFE',
      hi: 'सुरक्षित',
    },
  },
};

/**
 * Computes approximate distance in km between two lat/lng points using Haversine formula.
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatDistance(km, lang = 'en') {
  if (km < 1) {
    const meters = Math.max(50, Math.round(km * 1000));
    return lang === 'hi' ? `${meters} मीटर दूर` : `${meters}m away`;
  }
  const rounded = km.toFixed(1);
  return lang === 'hi' ? `${rounded} किमी दूर` : `${rounded} km away`;
}

export function formatTimeAgo(isoString, lang = 'en') {
  const diffMins = Math.max(1, Math.round((Date.now() - new Date(isoString).getTime()) / 60000));
  if (diffMins < 60) {
    return lang === 'hi' ? `${diffMins} मिनट पहले` : `${diffMins}m ago`;
  }
  const hrs = Math.floor(diffMins / 60);
  return lang === 'hi' ? `${hrs} घंटे पहले` : `${hrs}h ago`;
}

export function formatExpiryCountdown(isoString, lang = 'en') {
  const diffMs = new Date(isoString).getTime() - Date.now();
  if (diffMs <= 0) {
    return lang === 'hi' ? 'समाप्त' : 'Expired';
  }
  const totalMins = Math.floor(diffMs / 60000);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hrs > 0) {
    return lang === 'hi' ? `${hrs} घं ${mins} मि शेष` : `${hrs}h ${mins}m left`;
  }
  return lang === 'hi' ? `${mins} मि शेष` : `${mins}m left`;
}

/**
 * Speaks text using the browser Web Speech API when supported,
 * with a clean simulated timer fallback so the UI feedback always works smoothly.
 */
export function speakText(text, lang = 'en', onStart, onEnd) {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.98;
      let finished = false;

      const safeEnd = () => {
        if (!finished) {
          finished = true;
          onEnd?.();
        }
      };

      utterance.onstart = () => onStart?.();
      utterance.onend = safeEnd;
      utterance.onerror = safeEnd;

      onStart?.();
      window.speechSynthesis.speak(utterance);

      // Fallback safety timeout in case headless browsers don't fire onend
      const estMs = Math.min(12000, Math.max(2500, text.length * 45));
      setTimeout(safeEnd, estMs);
      return () => {
        window.speechSynthesis.cancel();
        safeEnd();
      };
    } catch {
      // Fallback below
    }
  }

  onStart?.();
  const timer = setTimeout(() => {
    onEnd?.();
  }, 3000);
  return () => {
    clearTimeout(timer);
    onEnd?.();
  };
}
