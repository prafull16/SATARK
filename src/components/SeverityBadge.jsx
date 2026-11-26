import React from 'react';
import { AlertOctagon, AlertTriangle, Info, ShieldCheck } from 'lucide-react';
import { SEVERITY_META } from '../utils/formatters';

const SEVERITY_ICONS = {
  RED: AlertOctagon,
  ORANGE: AlertTriangle,
  YELLOW: Info,
  SAFE: ShieldCheck,
};

/**
 * Accessible severity badge: always renders color + icon + text label (never color alone).
 */
export default function SeverityBadge({ severity = 'YELLOW', lang = 'en', compact = false }) {
  const meta = SEVERITY_META[severity] || SEVERITY_META.YELLOW;
  const Icon = SEVERITY_ICONS[severity] || Info;
  const text = compact ? meta.shortLabel[lang] : meta.label[lang];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide ${meta.bgClass}`}
      role="status"
      aria-label={meta.label[lang]}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
