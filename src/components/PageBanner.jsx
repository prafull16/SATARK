import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

/**
 * Consistent sub-page banner with accessible breadcrumb (Home > Page Name),
 * eyebrow badge, H1 page heading, and calm description.
 */
export default function PageBanner({ homeLabel, pageName, eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden border-b border-soft py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-600/15 blur-[100px]" />
        <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-cyan-500/12 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="text-dim flex flex-wrap items-center gap-1.5 text-xs font-medium">
              <li>
                <Link
                  to="/"
                  className="hover:text-main inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Home className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>{homeLabel}</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <span className="text-main font-semibold" aria-current="page">
                  {pageName}
                </span>
              </li>
            </ol>
          </nav>

          {eyebrow && (
            <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-400 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
              {eyebrow}
            </span>
          )}

          <h1 className="text-main mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {title}
          </h1>

          {subtitle && (
            <p className="text-sub mt-2.5 max-w-3xl text-sm leading-relaxed sm:text-base">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
