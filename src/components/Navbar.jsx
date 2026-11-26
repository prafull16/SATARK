import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  PhoneCall,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Info,
} from 'lucide-react';

/**
 * Custom crisp SVG emblem (44x44px):
 * Rounded-square badge with blue-to-violet gradient, white lightning bolt,
 * and cyan water drop at bottom-right corner with subtle glow.
 */
function SatarkLogoMark() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-11 w-11 shrink-0 drop-shadow-[0_4px_14px_rgba(99,102,241,0.45)] transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="satarkBadgeGrad" x1="2" y1="2" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="satarkDropGrad" x1="28" y1="24" x2="39" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Rounded-square badge */}
      <rect x="2" y="2" width="40" height="40" rx="11" fill="url(#satarkBadgeGrad)" />
      <rect
        x="2.5"
        y="2.5"
        width="39"
        height="39"
        rx="10.5"
        stroke="rgba(255,255,255,0.28)"
      />

      {/* Crisp white lightning bolt */}
      <path
        d="M23.5 9.5L13.5 23.2H20.8L19.1 34.5L30.2 20.3H22.6L23.5 9.5Z"
        fill="#FFFFFF"
      />

      {/* Cyan water drop at bottom-right corner */}
      <path
        d="M34.2 25.5C34.2 25.5 38.6 30.6 38.6 33.8C38.6 36.23 36.63 38.2 34.2 38.2C31.77 38.2 29.8 36.23 29.8 33.8C29.8 30.6 34.2 25.5 34.2 25.5Z"
        fill="url(#satarkDropGrad)"
        stroke="#0F172A"
        strokeWidth="1.4"
      />
    </svg>
  );
}

/**
 * Sticky 3-zone Navbar:
 * - Left: 44x44 SVG emblem + SATARK wordmark + single-line tagline (1280px+)
 * - Center: 7 single-line links (Home, Alerts, Map, Guidelines, Assistant, How It Works, More dropdown)
 * - Right: Segmented EN | हिं toggle, Theme toggle, pulsing Emergency button
 * - Below 1024px: Full-height slide-in drawer with all 9 routes, controls, and Emergency CTA
 */
export default function Navbar({ t, lang, onToggleLang, theme, onToggleTheme }) {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const dropdownRef = useRef(null);
  const hoverTimerRef = useRef(null);

  const primaryLinks = [
    { to: '/', label: t.navbar.home, end: true },
    { to: '/alerts', label: t.navbar.alerts },
    { to: '/map', label: t.navbar.map },
    { to: '/guidelines', label: t.navbar.guidelines },
    { to: '/assistant', label: t.navbar.assistant },
    { to: '/how-it-works', label: t.navbar.howItWorks },
  ];

  const moreItems = [
    {
      to: '/security',
      label: t.navbar.moreItems.security.label,
      desc: t.navbar.moreItems.security.desc,
      icon: ShieldCheck,
    },
    {
      to: '/contacts',
      label: t.navbar.moreItems.contacts.label,
      desc: t.navbar.moreItems.contacts.desc,
      icon: PhoneCall,
    },
    {
      to: '/about',
      label: t.navbar.moreItems.about.label,
      desc: t.navbar.moreItems.about.desc,
      icon: Info,
    },
  ];

  const allMobileLinks = [
    ...primaryLinks,
    { to: '/security', label: t.navbar.moreItems.security.label },
    { to: '/contacts', label: t.navbar.moreItems.contacts.label },
    { to: '/about', label: t.navbar.moreItems.about.label },
  ];

  const isMoreActive = ['/security', '/contacts', '/about'].includes(location.pathname);

  // Track scroll solidity & bottom progress bar
  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrolled(top > 12);
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (top / docHeight) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Close menus on route change
  useEffect(() => {
    setMoreOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  // Close "More" dropdown on outside click & Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (drawerOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return undefined;
  }, [drawerOpen]);

  const openDropdownOnHover = () => {
    clearTimeout(hoverTimerRef.current);
    setMoreOpen(true);
  };

  const closeDropdownOnLeave = () => {
    hoverTimerRef.current = setTimeout(() => setMoreOpen(false), 140);
  };

  const headerBgClass =
    theme === 'light'
      ? scrolled
        ? 'bg-white/95 border-slate-200 shadow-md'
        : 'bg-white/80 border-slate-200/70'
      : scrolled
      ? 'bg-[#0A0F1C]/95 border-slate-800 shadow-[0_8px_30px_rgba(2,6,23,0.65)]'
      : 'bg-[#0A0F1C]/75 border-slate-800/70';

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b backdrop-blur-xl transition-all duration-200 ${headerBgClass}`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-6">
          {/* LEFT: Logo Block (min 40px gap before nav links at 1280px+) */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex shrink-0 items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:mr-4 min-[1100px]:mr-6 xl:mr-10"
          >
            <SatarkLogoMark />
            <div className="leading-none">
              <span className="text-main block text-[20px] font-extrabold tracking-[0.06em] whitespace-nowrap">
                {t.navbar.wordmark}
              </span>
              <span className="text-dim mt-1 hidden text-[11px] font-medium whitespace-nowrap xl:block">
                {t.navbar.tagline}
              </span>
            </div>
          </Link>

          {/* CENTER: 7 Single-Line Desktop Nav Links (1024px+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          >
            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={({ isActive }) =>
                  `relative inline-flex items-center whitespace-nowrap rounded-xl px-2 py-2 text-[13.5px] font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 min-[1100px]:px-2.5 min-[1100px]:text-[14px] xl:px-3.5 xl:text-[15px] ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-400 font-semibold'
                      : 'text-sub hover:text-main hover:-translate-y-0.5 hover:bg-sky-500/10'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute right-2.5 bottom-0.5 left-2.5 h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shadow-[0_0_8px_rgba(56,189,248,0.7)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* 7. More Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openDropdownOnHover}
              onMouseLeave={closeDropdownOnLeave}
            >
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2 py-2 text-[13.5px] font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 min-[1100px]:px-2.5 min-[1100px]:text-[14px] xl:px-3.5 xl:text-[15px] cursor-pointer ${
                  isMoreActive
                    ? 'bg-sky-500/15 text-sky-400 font-semibold'
                    : 'text-sub hover:text-main hover:-translate-y-0.5 hover:bg-sky-500/10'
                }`}
              >
                <span>{t.navbar.more}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                {isMoreActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute right-2.5 bottom-0.5 left-2.5 h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shadow-[0_0_8px_rgba(56,189,248,0.7)]"
                  />
                )}
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="glass-card absolute right-0 mt-2 w-72 p-2 shadow-2xl"
                  >
                    {moreItems.map((sub) => {
                      const Icon = sub.icon;
                      return (
                        <NavLink
                          key={sub.to}
                          to={sub.to}
                          role="menuitem"
                          onClick={() => {
                            setMoreOpen(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={({ isActive }) =>
                            `flex items-start gap-3 rounded-xl px-3 py-2.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                              isActive
                                ? 'bg-sky-500/15 text-sky-400'
                                : 'text-sub hover:bg-sky-500/10 hover:text-main'
                            }`
                          }
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="text-main block text-sm font-semibold whitespace-nowrap">
                              {sub.label}
                            </span>
                            <span className="text-dim block text-xs leading-snug">
                              {sub.desc}
                            </span>
                          </div>
                        </NavLink>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* RIGHT: Compact Aligned Actions (8-12px gaps) */}
          <div className="flex shrink-0 items-center gap-2.5">
            {/* Segmented EN | हिं Language Toggle */}
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={`Switch language to ${lang === 'en' ? 'Hindi' : 'English'}`}
              className="surface-elevated inline-flex h-9 items-center rounded-xl p-1 text-xs font-bold whitespace-nowrap transition hover:border-sky-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
            >
              <span
                className={`rounded-lg px-2 py-1 transition ${
                  lang === 'en'
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'text-dim hover:text-main'
                }`}
              >
                EN
              </span>
              <span className="text-dim px-1" aria-hidden="true">
                |
              </span>
              <span
                className={`rounded-lg px-2 py-1 transition ${
                  lang === 'hi'
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'text-dim hover:text-main'
                }`}
              >
                हिं
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              className="surface-elevated text-main inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition hover:border-sky-400/50 hover:bg-sky-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              )}
            </button>

            {/* Emergency Button -> /contacts (Icon-only below 1024px, Label + Icon at 1024px+) */}
            <NavLink
              to="/contacts"
              aria-label={t.navbar.emergency}
              title={t.navbar.emergency}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={({ isActive }) =>
                `pulse-red-alert inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-bold whitespace-nowrap text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 lg:px-3.5 ${
                  isActive
                    ? 'bg-red-600 ring-2 ring-red-300/70'
                    : 'bg-red-500 hover:bg-red-600'
                }`
              }
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden lg:inline">{t.navbar.emergency}</span>
            </NavLink>

            {/* Mobile Hamburger Button (< 1024px) */}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="surface-elevated text-main inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition hover:border-sky-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:hidden cursor-pointer"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Thin Scroll-Progress Bar */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-400 transition-[width] duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Full-Height Slide-In Drawer (< 1024px) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm lg:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation drawer"
              className={`flex h-full w-80 max-w-[85vw] flex-col justify-between border-l p-5 shadow-2xl ${
                theme === 'light'
                  ? 'border-slate-200 bg-white text-slate-900'
                  : 'border-slate-800 bg-[#0A0F1C] text-slate-100'
              }`}
            >
              <div className="overflow-y-auto">
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-soft pb-4">
                  <div className="flex items-center gap-2.5">
                    <SatarkLogoMark />
                    <div>
                      <span className="text-main block text-base font-extrabold tracking-wider">
                        {t.navbar.wordmark}
                      </span>
                      <span className="text-dim block text-[11px]">{t.navbar.tagline}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="surface-elevated text-main rounded-xl p-2 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* All 9 Pages Listed Directly */}
                <nav className="mt-4 flex flex-col gap-1.5" aria-label="Mobile page links">
                  {allMobileLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.end}
                      onClick={() => {
                        setDrawerOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold whitespace-nowrap transition ${
                          isActive
                            ? 'bg-sky-500/20 text-sky-400 border border-sky-400/40'
                            : 'text-sub hover:bg-sky-500/10 hover:text-main border border-transparent'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              {/* Drawer Controls & Prominent Emergency CTA */}
              <div className="mt-4 space-y-3 border-t border-soft pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-dim text-xs font-semibold">
                    {t.navbar.controlsLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onToggleLang}
                      className="surface-elevated inline-flex h-9 items-center rounded-xl p-1 text-xs font-bold cursor-pointer"
                    >
                      <span
                        className={`rounded-lg px-2 py-1 ${
                          lang === 'en' ? 'bg-sky-500 text-white' : 'text-dim'
                        }`}
                      >
                        EN
                      </span>
                      <span className="text-dim px-1">|</span>
                      <span
                        className={`rounded-lg px-2 py-1 ${
                          lang === 'hi' ? 'bg-sky-500 text-white' : 'text-dim'
                        }`}
                      >
                        हिं
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={onToggleTheme}
                      aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
                      className="surface-elevated text-main inline-flex h-9 w-9 items-center justify-center rounded-xl cursor-pointer"
                    >
                      {theme === 'dark' ? (
                        <Sun className="h-4 w-4 text-amber-400" />
                      ) : (
                        <Moon className="h-4 w-4 text-indigo-500" />
                      )}
                    </button>
                  </div>
                </div>

                <NavLink
                  to="/contacts"
                  onClick={() => {
                    setDrawerOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="pulse-red-alert flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-600"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>{t.navbar.emergency} · 112</span>
                </NavLink>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
