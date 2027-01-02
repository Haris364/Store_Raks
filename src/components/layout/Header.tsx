import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Box, Globe, Menu, ShoppingBag, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useOrder } from '../../context/OrderContext';
import { COMPANY } from '../../data/company';

export const Header: React.FC = () => {
  const { lang, t, toggleLang } = useLanguage();
  const { totalUnits, setDrawerOpen } = useOrder();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  // Close mobile menu on route change or Escape; restore focus to the menu button
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold transition ${
      isActive ? 'text-safety' : 'text-steel-700 hover:text-navy'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-steel-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        {/* Brand Logo */}
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5" aria-label={COMPANY.name}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-safety shadow-sm sm:h-9 sm:w-9">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M4 3v18M20 3v18M4 7h16M4 13h16M4 19h16" strokeLinecap="round" />
            </svg>
          </div>
          <div className="min-w-0 leading-tight">
            <div className="whitespace-nowrap font-display text-[13px] font-extrabold tracking-tight text-navy sm:text-base ltr-keep">
              {COMPANY.name}
            </div>
            <div className="hidden text-[10px] font-semibold uppercase tracking-wider text-steel-500 sm:block ltr-keep">
              {COMPANY.city} • {COMPANY.country}
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label={lang === 'ur' ? 'مرکزی نیویگیشن' : 'Main navigation'} className="hidden items-center gap-6 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/shop" className={navLinkClass}>
            {t.nav.shop}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t.nav.about}
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            {t.nav.contact}
          </NavLink>
          <Link
            to="/configurator"
            className="inline-flex items-center gap-1.5 rounded-lg bg-safety px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-safety-dark"
          >
            <Box className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.configurator}</span>
          </Link>
        </nav>

        {/* Right Utility Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-lg border border-steel-200 bg-steel-50 px-2 py-1.5 text-xs font-bold text-navy transition hover:bg-steel-100 sm:gap-1.5 sm:px-3"
            aria-label={t.nav.switchLanguage}
          >
            <Globe className="h-3.5 w-3.5 text-steel-600" aria-hidden="true" />
            <span>{t.nav.langSwitch}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white transition hover:bg-navy-800"
            aria-label={t.nav.order}
          >
            <ShoppingBag className="h-4 w-4 text-safety" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.order}</span>
            {totalUnits > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-safety px-1 text-[11px] font-bold text-white ltr-keep">
                {totalUnits}
              </span>
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-steel-200 text-navy md:hidden"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={lang === 'ur' ? 'موبائل نیویگیشن' : 'Mobile navigation'}
          className="border-t border-steel-200 bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-2">
            <Link
              to="/configurator"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-safety px-4 py-2.5 text-sm font-bold text-white"
            >
              <Box className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.configurator}</span>
            </Link>
            {[
              ['/', t.nav.home],
              ['/shop', t.nav.shop],
              ['/about', t.nav.about],
              ['/contact', t.nav.contact],
              ['/privacy', t.nav.privacy],
              ['/terms', t.nav.terms],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-steel-100"
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
