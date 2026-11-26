import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ContactCard from '../components/ContactCard';
import { EMERGENCY_CONTACTS } from '../data/contacts';

/**
 * /contacts page displaying national and Madhya Pradesh emergency helplines.
 */
export default function ContactsPage({ t, lang }) {
  const [dialNotice, setDialNotice] = useState('');

  const handleDial = (contact) => {
    setDialNotice(`${t.contacts.dialFeedback} ${contact.number} (${contact.title[lang]})`);
    setTimeout(() => setDialNotice(''), 3500);
  };

  return (
    <div>
      <PageBanner
        homeLabel={t.breadcrumb.home}
        pageName={t.nav.helplinesBtn}
        eyebrow={t.pages.contacts.eyebrow}
        title={t.pages.contacts.title}
        subtitle={t.pages.contacts.subtitle}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {dialNotice && (
            <div
              role="status"
              className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-300"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{dialNotice}</span>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY_CONTACTS.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                lang={lang}
                t={t}
                onDial={handleDial}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
