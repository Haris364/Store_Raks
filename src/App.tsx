import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { OrderDrawer } from './components/order/OrderDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ConfiguratorPage } from './pages/ConfiguratorPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const SkipLink: React.FC = () => {
  const { t } = useLanguage();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-safety focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
    >
      {t.nav.skipToContent}
    </a>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <OrderProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            <SkipLink />
            <Header />
            <main id="main-content" className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/configurator" element={<ConfiguratorPage />} />
                <Route path="/configurator/:productId" element={<ConfiguratorPage />} />
                <Route path="/product/:productId" element={<ProductDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about.html" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/contact.html" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/privacy.html" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/terms.html" element={<TermsPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <OrderDrawer />
            <FloatingWhatsApp />
          </div>
        </BrowserRouter>
      </OrderProvider>
    </LanguageProvider>
  );
};

export default App;
