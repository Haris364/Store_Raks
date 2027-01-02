import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const isConfigurator = pathname.startsWith('/configurator');

  return (
    <footer
      className={`border-t border-navy-800 bg-navy text-steel-300 ${
        isConfigurator ? 'pb-20 lg:pb-0' : ''
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-safety">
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
            <span className="font-display text-lg font-extrabold text-white ltr-keep">
              {COMPANY.name}
            </span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-steel-400">
            {t.footer.tagline}
          </p>
        </div>

        {/* Links */}
        <nav aria-label={t.footer.quickLinks}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            {t.footer.quickLinks}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/configurator" className="text-safety hover:underline">
                {t.nav.configurator}
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-white">
                {t.nav.shop}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                {t.nav.contact}
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white">
                {t.nav.privacy}
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-white">
                {t.nav.terms}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            {t.footer.contactTitle}
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
              <a href={COMPANY.phoneHref} className="hover:text-white ltr-keep">
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
              <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-white ltr-keep">
                {COMPANY.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safety" aria-hidden="true" />
              <span className="ltr-keep text-xs leading-relaxed text-steel-400">
                {COMPANY.addressFull}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-steel-400">
        © {new Date().getFullYear()} {t.footer.rights}
      </div>
    </footer>
  );
};
