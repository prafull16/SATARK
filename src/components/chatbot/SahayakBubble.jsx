import React, { useState, useRef, useEffect } from 'react';
import {
  ShieldCheck,
  Info,
  Volume2,
  Square,
  ThumbsUp,
  ThumbsDown,
  Bot,
  User,
} from 'lucide-react';
import { speakText } from '../../utils/formatters';

/**
 * Formal, flat, high-contrast message bubble for SATARK Sahayak.
 * Uses minimum 16px readable text and strict visual separation between
 * Official Guidelines and AI-assisted explanations.
 */
export default function SahayakBubble({
  message,
  lang,
  t,
  onQuickAction,
  onFeedback,
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const stopRef = useRef(null);
  const isUser = message.role === 'user';

  useEffect(() => {
    return () => stopRef.current?.();
  }, []);

  const handleListen = () => {
    if (isSpeaking) {
      stopRef.current?.();
      setIsSpeaking(false);
      return;
    }

    let text = '';
    if (message.structured) {
      const s = message.structured;
      const heading = s.heading?.[lang] || '';
      const steps = (s.steps?.[lang] || []).join(' ');
      const official = s.officialText?.[lang] || '';
      const ai = s.aiText?.[lang] || '';
      text = `${heading}. ${steps} ${official} ${ai}`;
    } else {
      text = typeof message.text === 'object' ? message.text[lang] : message.text;
    }

    stopRef.current = speakText(
      text,
      lang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  if (isUser) {
    return (
      <div className="flex justify-end gap-2.5">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#1E3A8A] px-4 py-3 text-base leading-relaxed text-white shadow-sm">
          <p>{message.text}</p>
          <span className="mt-1 block text-right text-xs text-blue-100/80">
            {message.timestamp}
          </span>
        </div>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-slate-200 text-slate-700"
          aria-hidden="true"
        >
          <User className="h-4 w-4" />
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-800/30 bg-[#0B3D91] text-white"
        aria-hidden="true"
      >
        <Bot className="h-4 w-4" />
      </span>

      <div className="max-w-[92%] flex-1 rounded-2xl rounded-tl-sm border border-slate-300 bg-[#F8FAFC] p-4 text-slate-900 shadow-xs">
        {/* Simple Greeting / Notice Text */}
        {message.text && (
          <p className="text-base leading-relaxed font-medium text-slate-900">
            {typeof message.text === 'object' ? message.text[lang] : message.text}
          </p>
        )}

        {message.subtext && (
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {typeof message.subtext === 'object' ? message.subtext[lang] : message.subtext}
          </p>
        )}

        {/* Structured Official-First Reply */}
        {message.structured && (
          <div className="space-y-3">
            {message.structured.heading && (
              <h4 className="text-base font-bold text-[#0B3D91]">
                {message.structured.heading[lang]}
              </h4>
            )}

            {message.structured.steps?.[lang]?.length > 0 && (
              <ol className="list-decimal space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
                {message.structured.steps[lang].map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}

            {/* Highlighted Official Guideline Box */}
            {message.structured.officialText && (
              <div className="rounded-xl border-l-4 border-[#138808] bg-emerald-50 p-3.5 text-slate-900">
                <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#138808] uppercase">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.sahayak.officialBoxTitle}</span>
                </div>
                <p className="mt-1.5 text-base leading-relaxed text-slate-900">
                  {message.structured.officialText[lang]}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-700">
                  {message.structured.officialSource?.[lang] || t.sahayak.officialSourceText}
                </p>
              </div>
            )}

            {/* Separated AI-Assisted Explanation */}
            {message.structured.aiText && (
              <div className="rounded-xl border border-slate-300 bg-white p-3.5 text-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
                  <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.sahayak.aiBoxTitle}</span>
                </div>
                <p className="mt-1.5 text-base leading-relaxed text-slate-700">
                  {message.structured.aiText[lang]}
                </p>
                <p className="mt-2 border-t border-slate-200 pt-1.5 text-xs font-medium text-slate-600">
                  {t.sahayak.aiNotice}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Language Quick Choice Buttons (Greeting) */}
        {message.showLangPicker && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onQuickAction({ type: 'set_lang', lang: 'en' })}
              className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer ${
                lang === 'en'
                  ? 'border-[#0B3D91] bg-[#0B3D91] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onQuickAction({ type: 'set_lang', lang: 'hi' })}
              className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer ${
                lang === 'hi'
                  ? 'border-[#0B3D91] bg-[#0B3D91] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              हिन्दी
            </button>
          </div>
        )}

        {/* Menu / Sub-menu Action Buttons */}
        {message.actions && message.actions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.actions.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => onQuickAction(act)}
                className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer ${
                  act.variant === 'secondary'
                    ? 'border-slate-400 bg-slate-100 text-slate-800 hover:bg-slate-200'
                    : 'border-blue-800/35 bg-white text-[#0B3D91] hover:bg-blue-50'
                }`}
              >
                {typeof act.label === 'object' ? act.label[lang] : act.label}
              </button>
            ))}
          </div>
        )}

        {/* Footer: Timestamp, Listen TTS, and Thumbs Feedback */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">{message.timestamp}</span>
            <button
              type="button"
              onClick={handleListen}
              aria-label={isSpeaking ? t.sahayak.stopReply : t.sahayak.listenReply}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer ${
                isSpeaking
                  ? 'border-amber-600 bg-amber-100 text-amber-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.sahayak.stopReply}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#0B3D91]" aria-hidden="true" />
                  <span>{t.sahayak.listenReply}</span>
                </>
              )}
            </button>
          </div>

          {message.allowFeedback && (
            <div className="flex items-center gap-1.5">
              {message.feedback ? (
                <span className="text-xs font-medium text-[#138808]">
                  {t.sahayak.feedbackSaved}
                </span>
              ) : (
                <>
                  <span className="text-xs text-slate-500">{t.sahayak.helpfulLabel}</span>
                  <button
                    type="button"
                    onClick={() => onFeedback(message.id, 'up')}
                    aria-label="Helpful"
                    className="rounded-md border border-slate-300 bg-white p-1 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onFeedback(message.id, 'down')}
                    aria-label="Not helpful"
                    className="rounded-md border border-slate-300 bg-white p-1 text-slate-600 hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer"
                  >
                    <ThumbsDown className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
