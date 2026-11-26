import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, GitBranch } from 'lucide-react';
import SectionHeader from './SectionHeader';

/**
 * Animated step-by-step user/system workflow + interactive 4-layer architecture stack.
 */
export default function HowItWorksSection({ t, hideSectionHeader = false }) {
  const [hoveredLayer, setHoveredLayer] = useState('logic');

  return (
    <section id="how-it-works" className="border-b border-soft py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideSectionHeader && (
          <SectionHeader
            eyebrow={t.howItWorks.eyebrow}
            title={t.howItWorks.title}
            subtitle={t.howItWorks.subtitle}
          />
        )}

        {/* Step-by-Step Operational Flow */}
        <div className="glass-card p-6">
          <h3 className="text-main mb-5 flex items-center gap-2 text-base font-bold">
            <GitBranch className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{t.howItWorks.flowTitle}</span>
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {t.howItWorks.flowSteps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`surface-elevated relative flex flex-col justify-between rounded-2xl p-4 ${
                  step.branch ? 'border-amber-400/45 bg-amber-500/10' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-sky-400">
                      0{step.id}
                    </span>
                    {idx < t.howItWorks.flowSteps.length - 1 && (
                      <ArrowRight className="text-dim hidden h-3.5 w-3.5 lg:block" aria-hidden="true" />
                    )}
                  </div>
                  <h4 className="text-main mt-2 text-xs font-bold">{step.title}</h4>
                  <p className="text-dim mt-1.5 text-[11px] leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive 4-Layer Architecture Diagram */}
        <div className="mt-8 glass-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="text-main flex items-center gap-2 text-base font-bold">
              <Layers className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>{t.howItWorks.archTitle}</span>
            </h3>
            <span className="text-dim text-xs">{t.howItWorks.archHint}</span>
          </div>

          <div className="space-y-3">
            {t.howItWorks.archLayers.map((layer) => {
              const active = hoveredLayer === layer.id;
              return (
                <div
                  key={layer.id}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredLayer(layer.id)}
                  onFocus={() => setHoveredLayer(layer.id)}
                  className={`rounded-2xl border p-4 transition-all cursor-pointer focus:outline-none ${
                    active
                      ? 'border-sky-400/60 bg-sky-500/12 shadow-[0_0_24px_rgba(56,189,248,0.16)] translate-x-1'
                      : 'surface-elevated hover:border-sky-400/35'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                    <div>
                      <span className="font-mono-tech text-[11px] font-semibold text-sky-400 uppercase">
                        {layer.layer}
                      </span>
                      <h4 className="text-main mt-0.5 text-sm font-bold">{layer.title}</h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {layer.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-soft bg-slate-950/40 px-2.5 py-1 text-[11px] font-medium text-sub"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
