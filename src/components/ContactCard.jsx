import React from 'react';
import { PhoneCall, Siren, ShieldAlert, Radio, Ambulance, Shield, Building2 } from 'lucide-react';

const ICON_MAP = {
  Siren,
  ShieldAlert,
  Radio,
  Ambulance,
  Shield,
  Building2,
};

/**
 * Reusable emergency helpline card with click-to-call tel: link and demo feedback trigger.
 */
export default function ContactCard({ contact, lang, t, onDial }) {
  const Icon = ICON_MAP[contact.icon] || PhoneCall;
  const isPrimary = contact.priority === 'primary';

  return (
    <div
      className={`glass-card flex flex-col justify-between p-5 transition hover:-translate-y-1 ${
        isPrimary ? 'border-red-500/50 bg-red-500/8' : 'hover:border-sky-400/45'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
              isPrimary
                ? 'border-red-500/45 bg-red-500/20 text-red-400'
                : 'border-sky-400/35 bg-sky-500/15 text-sky-400'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-mono-tech text-dim text-[11px]">
            {contact.availability[lang]}
          </span>
        </div>

        <p className="font-mono-tech text-main mt-4 text-3xl font-extrabold tracking-tight">
          {contact.number}
        </p>
        <h3 className="text-main mt-1 text-sm font-bold">{contact.title[lang]}</h3>
        <p className="text-dim mt-1 text-xs">{contact.subtitle[lang]}</p>
      </div>

      <a
        href={`tel:${contact.number}`}
        onClick={() => onDial?.(contact)}
        className={`mt-5 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
          isPrimary
            ? 'bg-red-500 text-white hover:bg-red-600'
            : 'surface-elevated text-main hover:border-sky-400/50 hover:bg-sky-500/15'
        }`}
      >
        <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          {t.contacts.callNow} · {contact.number}
        </span>
      </a>
    </div>
  );
}
