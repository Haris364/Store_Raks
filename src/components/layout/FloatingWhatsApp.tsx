import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl, COMPANY } from '../../data/company';
import { useOrder } from '../../context/OrderContext';
import { useLanguage } from '../../context/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { toastMessage, drawerOpen } = useOrder();
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const isConfigurator = pathname.startsWith('/configurator');

  return (
    <>
      {/* Floating WhatsApp Contact Button (hidden on configurator where dedicated WhatsApp quote action exists) */}
      {!isConfigurator && (
        <a
          href={buildGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-20 end-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp-bright text-white shadow-industrial-lg transition hover:scale-105 hover:bg-whatsapp-dark lg:bottom-6 lg:end-6"
          aria-label={t.nav.whatsappLabel}
          title={`WhatsApp: ${COMPANY.phoneDisplay}`}
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      )}

      {/* Toast Notification (hidden while Order Drawer is open so it never overlaps drawer actions) */}
      {toastMessage && !drawerOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 start-4 z-50 rounded-xl bg-navy px-4 py-3 text-xs font-semibold text-white shadow-industrial-lg ring-1 ring-safety/50 lg:bottom-6 lg:start-6"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
};
