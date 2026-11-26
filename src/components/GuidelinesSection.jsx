import React, { useState, useMemo } from 'react';
import { Zap, Waves, Search, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import GuidelineAccordion from './GuidelineAccordion';
import { GUIDELINES_DATA } from '../data/guidelines';

/**
 * Safety Guidelines section featuring Lightning & Flood tabs,
 * Before/During/After phase sub-tabs, live search, official NDMA badge,
 * and instant bilingual English/Hindi accordions.
 */
export default function GuidelinesSection({ t, lang, hideSectionHeader = false }) {
  const [hazardTab, setHazardTab] = useState('lightning'); // 'lightning' | 'flood'
  const [phaseTab, setPhaseTab] = useState('during'); // 'before' | 'during' | 'after'
  const [query, setQuery] = useState('');

  const currentHazard = GUIDELINES_DATA[hazardTab];

  const items = useMemo(() => {
    const raw = currentHazard[phaseTab] || [];
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return raw;
    return raw.filter((item) => {
      const titleMatch = item.title[lang].toLowerCase().includes(trimmed);
      const stepMatch = item.steps[lang].some((s) => s.toLowerCase().includes(trimmed));
      return titleMatch || stepMatch;
    });
  }, [currentHazard, phaseTab, query, lang]);

  return (
    <section id="guidelines" className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideSectionHeader && (
          <SectionHeader
            eyebrow={t.guidelines.eyebrow}
            title={t.guidelines.title}
            subtitle={t.guidelines.subtitle}
          />
        )}

        {/* Official Source Verification Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-400">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{currentHazard.badge[lang]}</span>
        </div>

        {/* Controls Bar: Hazard Tabs + Phase Sub-tabs + Search */}
        <div className="glass-card mb-6 space-y-4 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            {/* Hazard Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hazard safety category">
              <button
                type="button"
                role="tab"
                aria-selected={hazardTab === 'lightning'}
                onClick={() => setHazardTab('lightning')}
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition cursor-pointer ${
                  hazardTab === 'lightning'
                    ? 'bg-indigo-500 text-white shadow-[0_0_24px_rgba(99,102,241,0.35)]'
                    : 'surface-elevated text-sub hover:text-main'
                }`}
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                <span>{t.guidelines.tabs.lightning}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={hazardTab === 'flood'}
                onClick={() => setHazardTab('flood')}
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition cursor-pointer ${
                  hazardTab === 'flood'
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.35)]'
                    : 'surface-elevated text-sub hover:text-main'
                }`}
              >
                <Waves className="h-4 w-4" aria-hidden="true" />
                <span>{t.guidelines.tabs.flood}</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search
                className="text-dim pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.guidelines.searchPlaceholder}
                aria-label={t.guidelines.searchPlaceholder}
                className="surface-elevated text-main placeholder:text-dim w-full rounded-xl py-2.5 pr-4 pl-10 text-xs focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Before / During / After Sub-tabs */}
          <div className="flex flex-wrap gap-2 border-t border-soft pt-4" role="tablist" aria-label="Preparedness phase">
            {['before', 'during', 'after'].map((phase) => {
              const active = phaseTab === phase;
              return (
                <button
                  key={phase}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPhaseTab(phase)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-sky-500/20 text-sky-400 border border-sky-400/45'
                      : 'surface-elevated text-sub hover:text-main'
                  }`}
                >
                  {t.guidelines.phases[phase]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Guideline Accordions */}
        {items.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <p className="text-sub text-sm">{t.guidelines.emptySearch}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item, idx) => (
              <GuidelineAccordion
                key={`${hazardTab}-${phaseTab}-${item.id}`}
                item={item}
                lang={lang}
                t={t}
                defaultOpen={idx === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
