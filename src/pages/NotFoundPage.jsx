import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, Zap, MessageSquare } from 'lucide-react';

/**
 * Friendly bilingual 404 Not Found page with recovery navigation links.
 */
export default function NotFoundPage({ t }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <div className="glass-card p-8 sm:p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-500/15 text-amber-400">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </span>

          <p className="font-mono-tech mt-4 text-sm font-bold text-sky-400">
            ERROR {t.pages.notFound.code}
          </p>
          <h1 className="text-main mt-2 text-3xl font-extrabold sm:text-4xl">
            {t.pages.notFound.title}
          </h1>
          <p className="text-sub mt-3 text-sm leading-relaxed sm:text-base">
            {t.pages.notFound.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-600"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>{t.pages.notFound.backHome}</span>
            </Link>
            <Link
              to="/alerts"
              className="surface-elevated text-main inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold hover:border-sky-400/50"
            >
              <Zap className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <span>{t.pages.notFound.viewAlerts}</span>
            </Link>
            <Link
              to="/assistant"
              className="surface-elevated text-main inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold hover:border-sky-400/50"
            >
              <MessageSquare className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>{t.pages.notFound.openAssistant}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
