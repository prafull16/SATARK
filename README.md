# SATARK — Smart Alert and Threat Awareness for Response and Knowledge

Multi-page frontend prototype for **SATARK**, an integrated lightning and flood alert, interactive risk mapping, bilingual official safety-guidance, and government-portal-style **SATARK Sahayak** assistant platform (built for EPICS project review).

## Quick Start

```bash
npm install
npm run dev
```

Production build & preview:

```bash
npm run build
npm run preview
```

## Deploy to Vercel (via GitHub)

1. Upload the project files to a new GitHub repository (excluding `node_modules/` and `dist/`).
2. Go to [Vercel](https://vercel.com/new) and import that GitHub repository.
3. Vercel automatically detects **Vite** from `vercel.json`:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **SPA Routing:** `vercel.json` rewrites all routes (`/alerts`, `/map`, `/assistant`, etc.) to `/index.html` so direct links and refreshes work cleanly.
4. Click **Deploy**.

## Multi-Page Routes

- `/` — **Home**: Hero section, animated platform stats, 4 key feature summary cards with *Learn more* links, floating Location Status card, and latest 3 active alerts preview
- `/alerts` — **Live Alerts**: GPS location detection modal, hazard/severity filters, alert cards grid, detail modal with TTS *Listen*, *Simulate Emergency Alert* push toast, and full-screen RED emergency overlay
- `/map` — **Interactive Risk Map**: Full-width Leaflet map around Bhopal with pulsing user GPS marker, lightning circle overlays, flood polygon overlays, layer toggles, legend, and hover-synced side panel
- `/guidelines` — **Safety Guidelines**: Lightning & Flood safety tabs, Before / During / After sub-tabs, official NDMA/IMD badge, search, and English/Hindi audio playback
- `/assistant` — **SATARK Sahayak (AI Assistant)**: Full-page government-style two-column safety helpdesk with clickable FAQs, assistant pipeline overview, quick emergency contacts, voice I/O, and official-first structured answers
- `/how-it-works` — **How It Works**: 7-step operational flow, interactive 4-layer Flutter/Firebase architecture diagram, 9 platform capability cards, and planned technology stack
- `/security` — **Security & Roadmap**: Data security, location privacy, AI reliability, alert integrity, and 7-phase Future Enhancements roadmap
- `/contacts` — **Emergency Helplines**: 6 verified national and Madhya Pradesh helplines with click-to-call actions
- `/about` — **About**: EPICS project summary, problem vs. solution comparison, team cards, and safety disclaimer
- `*` — **404 Page**: Friendly bilingual recovery page

## Project Structure

- `src/pages/` — Dedicated route pages (`HomePage`, `AlertsPage`, `MapPage`, `GuidelinesPage`, `AssistantPage`, `HowItWorksPage`, `SecurityPage`, `ContactsPage`, `AboutPage`, `NotFoundPage`)
- `src/components/` — Shared layout and feature components (`Navbar`, `PageBanner`, `Footer`, `HeroSection`, `LiveAlertsSection`, `AlertCard`, `SeverityBadge`, `AlertModal`, `EmergencyDemoOverlays`, `MapView`, `GuidelinesSection`, `GuidelineAccordion`, `HowItWorksSection`, `ContactCard`, `SectionHeader`)
- `src/components/chatbot/` — Government-style **SATARK Sahayak** components (`SatarkSahayakChat`, `SahayakBubble`, `FloatingSahayakLauncher`)
- `src/data/` — Realistic Bhopal / Madhya Pradesh mock datasets (`alerts.js`, `guidelines.js`, `chatbotQA.js`, `contacts.js`)
- `src/localization/` — Complete bilingual dictionaries (`en.js`, `hi.js`) persisted across routes
- `src/utils/` — Distance, countdown, severity metadata, and Web Speech TTS helpers (`formatters.js`)
