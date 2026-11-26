import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Languages, Zap, Droplets } from 'lucide-react';

/**
 * Shared site-wide footer displayed across every route with quick route links,
 * language switcher, and prototype safety disclaimer.
 */
export default function Footer({ t, onToggleLang }) {
  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/alerts', label: t.nav.alerts },
    { to: '/map', label: t.nav.map },
    { to: '/guidelines', label: t.nav.guidelines },
    { to: '/assistant', label: t.nav.assistant },
    { to: '/how-it-works', label: t.nav.howItWorks },
    { to: '/security', label: t.nav.security },
    { to: '/contacts', label: t.nav.helplinesBtn },
    { to: '/about', label: t.nav.about },
  ];

  return (
    <footer className="border-t border-soft py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Demo / Prototype Disclaimer Banner */}
        <div className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
            <div>
              <h2 className="text-main text-sm font-bold">{t.about.disclaimerTitle}</h2>
              <p className="text-sub mt-1 text-xs leading-relaxed">{t.about.disclaimerText}</p>
            </div>
          </div>
        </div>

        {/* Navigation & Brand Row */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-soft pt-6 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/15">
                <Zap className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <Droplets className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              </span>
              <span className="text-main text-sm font-extrabold">{t.brand.name}</span>
            </Link>
            <span className="font-mono-tech rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-0.5 text-[11px] font-semibold text-sky-400">
              {t.brand.prototypeBadge}
            </span>
            <span className="text-dim text-xs">{t.about.copyright}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sub hover:text-main transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 font-semibold text-sky-400 hover:underline cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.langSwitchLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
