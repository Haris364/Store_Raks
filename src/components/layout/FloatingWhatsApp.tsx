import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../../data/company';
import { useOrder } from '../../context/OrderContext';

export const FloatingWhatsApp: React.FC = () => {
  const { toastMessage } = useOrder();
  const { pathname } = useLocation();
  const isConfigurator = pathname.startsWith('/configurator');

  return (
    <>
      {/* Floating WhatsApp Contact Button (hidden on configurator mobile to avoid overlapping controls) */}
      <a
        href={buildGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className={`${
          isConfigurator ? 'hidden lg:flex' : 'flex'
        } fixed bottom-20 end-4 z-30 h-13 w-13 items-center justify-center rounded-full bg-whatsapp-bright p-3.5 text-white shadow-industrial-lg transition hover:scale-105 hover:bg-whatsapp-dark lg:bottom-6 lg:end-6`}
        aria-label="WhatsApp Rack Storage Solutions"
        title="WhatsApp: 0325 1960000"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 start-4 z-50 rounded-xl bg-navy px-4 py-3 text-xs font-semibold text-white shadow-industrial-lg ring-1 ring-safety/50 lg:bottom-6 lg:start-6">
          {toastMessage}
        </div>
      )}
    </>
  );
};
