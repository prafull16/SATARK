import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ShieldCheck, PhoneCall, ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SatarkSahayakChat from '../components/chatbot/SatarkSahayakChat';
import { CHAT_SUGGESTIONS } from '../data/chatbotQA';
import { EMERGENCY_CONTACTS } from '../data/contacts';

/**
 * Dedicated /assistant page with two-column layout:
 * Left: SATARK Sahayak government-style chatbot card
 * Right: Clickable FAQs, "How this assistant works", and Emergency Contacts
 */
export default function AssistantPage({ t, lang, onSetLang, userLocation }) {
  const [faqTrigger, setFaqTrigger] = useState(null);

  const handleFaqClick = (questionText) => {
    setFaqTrigger({ text: questionText, nonce: Date.now() });
  };

  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.assistant}
        eyebrow={t.pages.assistant.eyebrow}
        title={t.pages.assistant.title}
        subtitle={t.pages.assistant.subtitle}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Main SATARK Sahayak Chat Window */}
            <div className="lg:col-span-8">
              <SatarkSahayakChat
                t={t}
                lang={lang}
                onSetLang={onSetLang}
                userLocation={userLocation}
                externalTrigger={faqTrigger}
              />
            </div>

            {/* Right: Side Panel (FAQs, How Assistant Works, Emergency Contacts) */}
            <aside className="space-y-5 lg:col-span-4">
              {/* Frequently Asked Questions */}
              <div className="glass-card p-5">
                <h2 className="text-main flex items-center gap-2 text-base font-bold">
                  <HelpCircle className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{t.sahayak.faqTitle}</span>
                </h2>
                <div className="mt-3.5 space-y-2">
                  {CHAT_SUGGESTIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleFaqClick(item[lang])}
                      className="surface-elevated text-sub hover:text-main hover:border-sky-400/50 flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                    >
                      <span>{item[lang]}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              {/* How this assistant works */}
              <div className="glass-card p-5">
                <h2 className="text-main flex items-center gap-2 text-base font-bold">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{t.sahayak.howWorksTitle}</span>
                </h2>
                <ol className="mt-3.5 space-y-3">
                  {t.sahayak.howWorksSteps.map((s) => (
                    <li key={s.step} className="surface-elevated rounded-xl p-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tech flex h-5 w-5 items-center justify-center rounded-md bg-sky-500/20 text-[11px] font-bold text-sky-400">
                          {s.step}
                        </span>
                        <h3 className="text-main text-xs font-bold">{s.title}</h3>
                      </div>
                      <p className="text-dim mt-1 text-xs leading-relaxed">{s.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Quick Emergency Contacts */}
              <div className="glass-card border-red-500/35 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-main flex items-center gap-2 text-base font-bold">
                    <PhoneCall className="h-4 w-4 text-red-400" aria-hidden="true" />
                    <span>{t.sahayak.emergencyPanelTitle}</span>
                  </h2>
                  <Link
                    to="/contacts"
                    className="text-xs font-semibold text-sky-400 hover:underline"
                  >
                    {t.homeSummary.learnMore} →
                  </Link>
                </div>
                <div className="mt-3 space-y-2">
                  {EMERGENCY_CONTACTS.slice(0, 3).map((c) => (
                    <a
                      key={c.id}
                      href={`tel:${c.number}`}
                      className="surface-elevated flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs transition hover:border-red-400/50"
                    >
                      <span className="text-sub font-medium">{c.title[lang]}</span>
                      <span className="font-mono-tech font-bold text-red-400">{c.number}</span>
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
