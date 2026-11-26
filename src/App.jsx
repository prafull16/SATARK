import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AlertModal from './components/AlertModal';
import EmergencyDemoOverlays from './components/EmergencyDemoOverlays';
import FloatingSahayakLauncher from './components/chatbot/FloatingSahayakLauncher';

import HomePage from './pages/HomePage';
import AlertsPage from './pages/AlertsPage';
import MapPage from './pages/MapPage';
import GuidelinesPage from './pages/GuidelinesPage';
import AssistantPage from './pages/AssistantPage';
import HowItWorksPage from './pages/HowItWorksPage';
import SecurityPage from './pages/SecurityPage';
import ContactsPage from './pages/ContactsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

import { en } from './localization/en';
import { hi } from './localization/hi';
import { MOCK_ALERTS, USER_DEFAULT_LOCATION } from './data/alerts';
import { calculateDistanceKm } from './utils/formatters';

const DICTIONARIES = { en, hi };

const ROUTE_TITLES = {
  '/': 'home',
  '/alerts': 'alerts',
  '/map': 'map',
  '/guidelines': 'guidelines',
  '/assistant': 'assistant',
  '/how-it-works': 'howItWorks',
  '/security': 'security',
  '/contacts': 'contacts',
  '/about': 'about',
};

/**
 * Root SATARK multi-page application managing:
 * - Client-side routes with smooth page transitions & scroll-to-top
 * - Persisted EN/HI localization and Dark/Light theme
 * - Shared GPS location, alert detail modal, push/overlay demos, and floating Sahayak launcher
 */
export default function App() {
  const location = useLocation();

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('satark_lang') === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('satark_theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [userLocation, setUserLocation] = useState(USER_DEFAULT_LOCATION);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const t = DICTIONARIES[lang];

  useEffect(() => {
    try {
      localStorage.setItem('satark_lang', lang);
    } catch {
      // Ignore restricted storage
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('satark_theme', theme);
    } catch {
      // Ignore restricted storage
    }
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [theme]);

  // Scroll to top & update browser document.title on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const titleKey = ROUTE_TITLES[location.pathname] || 'notFound';
    document.title = t.pages[titleKey]?.docTitle || t.pages.home.docTitle;
  }, [location.pathname, t]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const selectedDistanceKm = selectedAlert
    ? calculateDistanceKm(
        userLocation.latitude,
        userLocation.longitude,
        selectedAlert.latitude,
        selectedAlert.longitude
      )
    : 0;

  const isAssistantRoute = location.pathname === '/assistant';

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <Navbar
          t={t}
          lang={lang}
          onToggleLang={toggleLang}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <HomePage
                      t={t}
                      lang={lang}
                      alerts={MOCK_ALERTS}
                      userLocation={userLocation}
                      onSelectAlert={setSelectedAlert}
                    />
                  }
                />
                <Route
                  path="/alerts"
                  element={
                    <AlertsPage
                      t={t}
                      lang={lang}
                      alerts={MOCK_ALERTS}
                      userLocation={userLocation}
                      onLocationUpdate={setUserLocation}
                      onSelectAlert={setSelectedAlert}
                      onTriggerToast={() => setShowToast(true)}
                      onTriggerOverlay={() => setShowOverlay(true)}
                    />
                  }
                />
                <Route
                  path="/map"
                  element={
                    <MapPage
                      t={t}
                      lang={lang}
                      theme={theme}
                      alerts={MOCK_ALERTS}
                      userLocation={userLocation}
                      onSelectAlert={setSelectedAlert}
                    />
                  }
                />
                <Route
                  path="/guidelines"
                  element={<GuidelinesPage t={t} lang={lang} />}
                />
                <Route
                  path="/assistant"
                  element={
                    <AssistantPage
                      t={t}
                      lang={lang}
                      onSetLang={setLang}
                      userLocation={userLocation}
                    />
                  }
                />
                <Route
                  path="/how-it-works"
                  element={<HowItWorksPage t={t} />}
                />
                <Route
                  path="/security"
                  element={<SecurityPage t={t} />}
                />
                <Route
                  path="/contacts"
                  element={<ContactsPage t={t} lang={lang} />}
                />
                <Route
                  path="/about"
                  element={<AboutPage t={t} />}
                />
                <Route
                  path="*"
                  element={<NotFoundPage t={t} />}
                />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer t={t} onToggleLang={toggleLang} />

        <AlertModal
          alert={selectedAlert}
          lang={lang}
          t={t}
          distanceKm={selectedDistanceKm}
          onClose={() => setSelectedAlert(null)}
        />

        <EmergencyDemoOverlays
          t={t}
          lang={lang}
          showToast={showToast}
          onCloseToast={() => setShowToast(false)}
          showOverlay={showOverlay}
          onOpenOverlay={() => setShowOverlay(true)}
          onCloseOverlay={() => setShowOverlay(false)}
        />

        {/* Persistent Floating Launcher on every page except /assistant */}
        {!isAssistantRoute && (
          <FloatingSahayakLauncher
            t={t}
            lang={lang}
            onSetLang={setLang}
            userLocation={userLocation}
          />
        )}
      </div>
    </MotionConfig>
  );
}
