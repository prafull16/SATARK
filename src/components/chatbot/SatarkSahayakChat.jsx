import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  MicOff,
  RotateCcw,
  Languages,
  PhoneCall,
  Bot,
  X,
  Search,
} from 'lucide-react';
import SahayakBubble from './SahayakBubble';
import {
  CHAT_QA_PAIRS,
  CHAT_SUGGESTIONS,
  CHAT_FALLBACK_RESPONSE,
} from '../../data/chatbotQA';
import { GUIDELINES_DATA } from '../../data/guidelines';
import { MOCK_ALERTS, USER_DEFAULT_LOCATION } from '../../data/alerts';
import { EMERGENCY_CONTACTS } from '../../data/contacts';
import { calculateDistanceKm, formatDistance } from '../../utils/formatters';

function getTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getMainMenuActions(t) {
  return [
    { id: 'menu-lightning', type: 'menu_lightning', label: t.sahayak.menu.lightning },
    { id: 'menu-flood', type: 'menu_flood', label: t.sahayak.menu.flood },
    { id: 'menu-alerts', type: 'menu_alerts', label: t.sahayak.menu.alerts },
    { id: 'menu-contacts', type: 'menu_contacts', label: t.sahayak.menu.contacts },
    { id: 'menu-ask', type: 'menu_ask', label: t.sahayak.menu.ask },
    { id: 'menu-lang', type: 'menu_change_lang', label: t.sahayak.menu.changeLang },
  ];
}

function buildGreetingMessage(t) {
  return {
    id: `greet-${Date.now()}`,
    role: 'assistant',
    text: {
      en: 'Namaste! I am SATARK Sahayak. How may I help you today?',
      hi: 'नमस्ते! मैं सतर्क सहायक हूँ। मैं आपकी किस प्रकार सहायता कर सकता हूँ?',
    },
    subtext: {
      en: 'Choose your language or select a service from the menu below:',
      hi: 'अपनी भाषा चुनें या नीचे दिए मुख्य मेनू से विकल्प चुनें:',
    },
    showLangPicker: true,
    actions: getMainMenuActions(t),
    timestamp: getTimeLabel(),
  };
}

function matchAnswer(query) {
  const q = query.toLowerCase();
  let best = null;
  let score = 0;

  for (const item of CHAT_QA_PAIRS) {
    let cur = 0;
    for (const kw of item.keywords) {
      if (q.includes(kw.toLowerCase())) cur += 1;
    }
    if (cur > score) {
      score = cur;
      best = item;
    }
  }
  return best || CHAT_FALLBACK_RESPONSE;
}

/**
 * Government-portal style SATARK Sahayak chatbot.
 * Used both as the full card on /assistant and inside the floating popup launcher.
 */
export default function SatarkSahayakChat({
  t,
  lang,
  onSetLang,
  userLocation = USER_DEFAULT_LOCATION,
  compact = false,
  onClosePopup,
  externalTrigger,
}) {
  const [messages, setMessages] = useState(() => [buildGreetingMessage(t)]);
  const [input, setInput] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const listRef = useRef(null);
  const recognitionRef = useRef(null);

  // Sync menu labels on greeting messages whenever language switches
  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.showLangPicker ? { ...m, actions: getMainMenuActions(t) } : m
      )
    );
  }, [t]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isSearching]);

  // Allow FAQ panel on /assistant to inject a question cleanly
  useEffect(() => {
    if (externalTrigger?.text) {
      submitQuestion(externalTrigger.text);
    }
  }, [externalTrigger]);

  const appendBotReply = (msgPayload) => {
    setIsSearching(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          timestamp: getTimeLabel(),
          allowFeedback: true,
          ...msgPayload,
        },
      ]);
      setIsSearching(false);
    }, 550);
  };

  const submitQuestion = (raw) => {
    const clean = raw.trim();
    if (!clean || isSearching) return;

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        text: clean,
        timestamp: getTimeLabel(),
      },
    ]);
    setInput('');

    const matched = matchAnswer(clean);
    appendBotReply({
      structured: {
        heading: matched.heading,
        steps: matched.steps,
        officialText: matched.officialGuideline.text,
        officialSource: {
          en: `${t.sahayak.officialSourceText} (${matched.officialGuideline.source.en})`,
          hi: `${t.sahayak.officialSourceText} (${matched.officialGuideline.source.hi})`,
        },
        aiText: matched.aiExplanation,
      },
      actions: [
        {
          id: `back-${Date.now()}`,
          type: 'back_main',
          variant: 'secondary',
          label: t.sahayak.menu.backMain,
        },
      ],
    });
  };

  const handleQuickAction = (action) => {
    if (isSearching) return;

    if (action.type === 'set_lang') {
      onSetLang(action.lang);
      return;
    }

    if (action.type === 'menu_change_lang') {
      const next = lang === 'en' ? 'hi' : 'en';
      onSetLang(next);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text:
            next === 'hi'
              ? 'भाषा हिन्दी में बदल दी गई है। मैं आपकी क्या सहायता कर सकता हूँ?'
              : 'Language switched to English. How may I assist you?',
          actions: getMainMenuActions(t),
          timestamp: getTimeLabel(),
        },
      ]);
      return;
    }

    if (action.type === 'back_main') {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: {
            en: 'Main Menu — Please choose a safety service below:',
            hi: 'मुख्य मेनू — कृपया नीचे से कोई सुरक्षा सेवा चुनें:',
          },
          actions: getMainMenuActions(t),
          timestamp: getTimeLabel(),
        },
      ]);
      return;
    }

    // Echo user selection as formal user bubble
    const labelText = typeof action.label === 'object' ? action.label[lang] : action.label;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        text: labelText,
        timestamp: getTimeLabel(),
      },
    ]);

    if (action.type === 'menu_lightning') {
      appendBotReply({
        structured: {
          heading: {
            en: 'Lightning Safety Guidelines — Choose Phase',
            hi: 'आकाशीय बिजली सुरक्षा दिशानिर्देश — चरण चुनें',
          },
          steps: {
            en: [
              'Move inside an enclosed concrete building or hard-topped vehicle at the first rumble of thunder.',
              'Avoid plumbing, electrical cords, windows, and solitary trees.',
              'Follow the 30-30 rule before stepping back outdoors.',
            ],
            hi: [
              'गरज की पहली आवाज पर ही बंद पक्के भवन या धातु की छत वाले वाहन में जाएं।',
              'नल, पाइप, बिजली की तारों, खिड़कियों और अकेले पेड़ों से दूर रहें।',
              'बाहर निकलने से पहले 30-30 नियम का पालन करें।',
            ],
          },
          officialText: {
            en: 'Select Before, During, or After below for full official NDMA checklists.',
            hi: 'पूर्ण आधिकारिक NDMA चेकलिस्ट देखने के लिए नीचे से पहले, दौरान या बाद का चरण चुनें।',
          },
        },
        actions: [
          { id: 'l-before', type: 'phase_guideline', hazard: 'lightning', phase: 'before', label: t.sahayak.menu.before },
          { id: 'l-during', type: 'phase_guideline', hazard: 'lightning', phase: 'during', label: t.sahayak.menu.during },
          { id: 'l-after', type: 'phase_guideline', hazard: 'lightning', phase: 'after', label: t.sahayak.menu.after },
          { id: 'l-back', type: 'back_main', variant: 'secondary', label: t.sahayak.menu.backMain },
        ],
      });
      return;
    }

    if (action.type === 'menu_flood') {
      appendBotReply({
        structured: {
          heading: {
            en: 'Flood Safety Guidelines — Choose Phase',
            hi: 'बाढ़ सुरक्षा दिशानिर्देश — चरण चुनें',
          },
          steps: {
            en: [
              'Never walk, swim, or drive through flowing floodwater or submerged underpasses.',
              'Switch off main power safely before water reaches ground outlets.',
              'Keep an emergency go-bag ready and drink only boiled or sealed water afterward.',
            ],
            hi: [
              'बहते बाढ़ के पानी या जलमग्न अंडरपास में कभी पैदल न चलें और न वाहन चलाएं।',
              'पानी सॉकेट तक पहुंचने से पहले सुरक्षित रूप से मुख्य बिजली बंद कर दें।',
              'आपातकालीन बैग तैयार रखें और बाढ़ के बाद केवल उबला या सीलबंद पानी पिएं।',
            ],
          },
          officialText: {
            en: 'Select Before, During, or After below for full official NDMA / CWC instructions.',
            hi: 'पूर्ण आधिकारिक NDMA / CWC निर्देशों के लिए नीचे से पहले, दौरान या बाद का चरण चुनें।',
          },
        },
        actions: [
          { id: 'f-before', type: 'phase_guideline', hazard: 'flood', phase: 'before', label: t.sahayak.menu.before },
          { id: 'f-during', type: 'phase_guideline', hazard: 'flood', phase: 'during', label: t.sahayak.menu.during },
          { id: 'f-after', type: 'phase_guideline', hazard: 'flood', phase: 'after', label: t.sahayak.menu.after },
          { id: 'f-back', type: 'back_main', variant: 'secondary', label: t.sahayak.menu.backMain },
        ],
      });
      return;
    }

    if (action.type === 'phase_guideline') {
      const entry = GUIDELINES_DATA[action.hazard]?.[action.phase]?.[0];
      if (entry) {
        appendBotReply({
          structured: {
            heading: entry.title,
            steps: entry.steps,
            officialText: {
              en: entry.steps.en[0],
              hi: entry.steps.hi[0],
            },
            officialSource: {
              en: GUIDELINES_DATA[action.hazard].badge.en,
              hi: GUIDELINES_DATA[action.hazard].badge.hi,
            },
          },
          actions: [
            {
              id: `back-p-${Date.now()}`,
              type: 'back_main',
              variant: 'secondary',
              label: t.sahayak.menu.backMain,
            },
          ],
        });
      }
      return;
    }

    if (action.type === 'menu_alerts') {
      const topAlerts = [...MOCK_ALERTS].slice(0, 3);
      appendBotReply({
        structured: {
          heading: {
            en: `Current Alerts Near ${userLocation.city.en}`,
            hi: `${userLocation.city.hi} के पास वर्तमान अलर्ट`,
          },
          steps: {
            en: topAlerts.map((a) => {
              const d = formatDistance(
                calculateDistanceKm(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude),
                'en'
              );
              return `[${a.severity}] ${a.title.en} — ${a.affectedArea.en} (${d}). Action: ${a.action.en}`;
            }),
            hi: topAlerts.map((a) => {
              const d = formatDistance(
                calculateDistanceKm(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude),
                'hi'
              );
              return `[${a.severity}] ${a.title.hi} — ${a.affectedArea.hi} (${d})। कार्रवाई: ${a.action.hi}`;
            }),
          },
          officialText: {
            en: 'Visit the Live Alerts or Risk Map page for full radius details and live filters.',
            hi: 'पूर्ण दायरा विवरण और लाइव फ़िल्टर के लिए लाइव अलर्ट या जोखिम मानचित्र पृष्ठ देखें।',
          },
        },
        actions: [
          { id: 'a-back', type: 'back_main', variant: 'secondary', label: t.sahayak.menu.backMain },
        ],
      });
      return;
    }

    if (action.type === 'menu_contacts') {
      appendBotReply({
        structured: {
          heading: {
            en: 'Official Emergency Helpline Numbers',
            hi: 'आधिकारिक आपातकालीन हेल्पलाइन नंबर',
          },
          steps: {
            en: EMERGENCY_CONTACTS.map((c) => `${c.number} — ${c.title.en} (${c.availability.en})`),
            hi: EMERGENCY_CONTACTS.map((c) => `${c.number} — ${c.title.hi} (${c.availability.hi})`),
          },
          officialText: {
            en: 'In any life-threatening lightning or flood emergency, dial 112 immediately.',
            hi: 'किसी भी जीवन-घातक बिजली या बाढ़ आपातकाल में तुरंत 112 पर कॉल करें।',
          },
        },
        actions: [
          { id: 'c-back', type: 'back_main', variant: 'secondary', label: t.sahayak.menu.backMain },
        ],
      });
      return;
    }

    if (action.type === 'menu_ask') {
      appendBotReply({
        text: {
          en: t.sahayak.askPromptReply,
          hi: 'कृपया नीचे अपना प्रश्न लिखें या कोई सामान्य विषय चुनें। आप बोलकर पूछने के लिए माइक आइकन भी दबा सकते हैं।',
        },
        actions: [
          ...CHAT_SUGGESTIONS.slice(0, 3).map((s) => ({
            id: `ask-${s.id}`,
            type: 'ask_sample',
            label: { en: s.en, hi: s.hi },
          })),
          { id: 'q-back', type: 'back_main', variant: 'secondary', label: t.sahayak.menu.backMain },
        ],
      });
      return;
    }

    if (action.type === 'ask_sample') {
      submitQuestion(labelText);
    }
  };

  const handleFeedback = (msgId, vote) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, feedback: vote } : m))
    );
  };

  const handleClearChat = () => {
    setMessages([buildGreetingMessage(t)]);
    setIsSearching(false);
  };

  const handleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop?.();
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (SpeechRecognition) {
      try {
        const rec = new SpeechRecognition();
        rec.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
        rec.interimResults = false;
        rec.onresult = (e) => {
          const text = e.results?.[0]?.[0]?.transcript || '';
          setIsListening(false);
          if (text) submitQuestion(text);
        };
        rec.onerror = () => setIsListening(false);
        rec.onend = () => setIsListening(false);
        recognitionRef.current = rec;
        setIsListening(true);
        rec.start();
        return;
      } catch {
        // Fallback below
      }
    }

    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      submitQuestion(CHAT_SUGGESTIONS[0][lang]);
    }, 1500);
  };

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white text-slate-900 shadow-xl ${
        compact ? 'h-[540px] max-h-[80vh]' : 'h-[680px]'
      }`}
    >
      {/* Government Blue Header + Tricolor Strip */}
      <div className="bg-[#0B3D91] text-white">
        <div className="flex items-center justify-between gap-2 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white/80 bg-[#1E3A8A]">
              <Bot className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-base font-bold text-white">{t.sahayak.name}</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
                  {t.sahayak.statusOnline}
                </span>
              </div>
              <p className="truncate text-xs text-blue-100">{t.sahayak.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSetLang(lang === 'en' ? 'hi' : 'en')}
              aria-label="Switch chat language"
              className="inline-flex items-center gap-1 rounded-lg border border-white/30 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'हिन्दी' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={handleClearChat}
              title={t.sahayak.clearChat}
              aria-label={t.sahayak.clearChat}
              className="inline-flex items-center gap-1 rounded-lg border border-white/30 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.sahayak.clearChat}</span>
            </button>

            {compact && onClosePopup && (
              <button
                type="button"
                onClick={onClosePopup}
                aria-label={t.sahayak.closePopup}
                className="rounded-lg border border-white/30 bg-white/10 p-1.5 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Indian Tricolor Strip */}
        <div className="grid h-1.5 w-full grid-cols-3" aria-hidden="true">
          <span className="bg-[#FF9933]" />
          <span className="bg-white" />
          <span className="bg-[#138808]" />
        </div>
      </div>

      {/* Scrollable Message Thread (Always Clean Light Surface for High Contrast) */}
      <div
        ref={listRef}
        className="flex-1 space-y-4 overflow-y-auto bg-[#F1F5F9] p-4"
        aria-live="polite"
      >
        {messages.map((msg) => (
          <SahayakBubble
            key={msg.id}
            message={msg}
            lang={lang}
            t={t}
            onQuickAction={handleQuickAction}
            onFeedback={handleFeedback}
          />
        ))}

        {isSearching && (
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B3D91] text-white"
              aria-hidden="true"
            >
              <Bot className="h-4 w-4" />
            </span>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700">
              <Search className="h-4 w-4 animate-pulse text-[#0B3D91]" aria-hidden="true" />
              <span>{t.sahayak.searchingText}</span>
            </div>
          </div>
        )}
      </div>

      {/* Voice Listening Banner */}
      {isListening && (
        <div className="flex items-center justify-between border-t border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-[#0B3D91]">
          <span>{t.sahayak.voiceListening}</span>
        </div>
      )}

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitQuestion(input);
        }}
        className="flex items-center gap-2 border-t border-slate-300 bg-white p-3"
      >
        <button
          type="button"
          onClick={handleVoiceInput}
          aria-label={isListening ? t.sahayak.voiceListening : t.sahayak.voiceStart}
          title={t.sahayak.voiceStart}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer ${
            isListening
              ? 'border-red-600 bg-red-600 text-white'
              : 'border-slate-300 bg-slate-50 text-[#0B3D91] hover:bg-slate-100'
          }`}
        >
          {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.sahayak.placeholder}
          aria-label={t.sahayak.placeholder}
          className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-[#0B3D91] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
        />

        <button
          type="submit"
          disabled={!input.trim() || isSearching}
          className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-[#0B3D91] px-4 text-sm font-bold text-white transition hover:bg-[#1E3A8A] disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 cursor-pointer"
        >
          <span className="hidden sm:inline">{t.sahayak.sendBtn}</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      {/* Helpline Strip + Prototype Disclaimer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs">
        <a
          href="tel:112"
          className="inline-flex items-center gap-1.5 font-bold text-red-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
        >
          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.sahayak.helplineStrip}</span>
        </a>
        <span className="text-slate-600">{t.sahayak.disclaimerLine}</span>
      </div>
    </div>
  );
}
