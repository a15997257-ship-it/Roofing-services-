import React, {useCallback, useEffect, useState} from 'react';
import {
  CallCallbackModal,
  ConsentPreferencesModal,
  FloatingWhatsAppButton,
  WhatsAppModal,
} from './components/ActionModals';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {getServiceBySlugOrRoute} from './data/services';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {LegalPage} from './pages/LegalPages';
import {ProjectsPage} from './pages/ProjectsPage';
import {QuotePage} from './pages/QuotePage';
import {ReviewsPage} from './pages/ReviewsPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {ServicesDirectoryPage} from './pages/ServicesDirectoryPage';
import {normalizePath, syncDocumentSeo} from './router';
import {
  ConsentChoice,
  getStoredConsent,
  saveConsent,
  trackConsentAwarePageView,
} from './utils/consentAnalytics';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [consentModalOpen, setConsentModalOpen] = useState(false);
  const [consentChoice, setConsentChoice] = useState<ConsentChoice>(() => getStoredConsent());
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const navigate = useCallback((path: string, serviceTitle?: string) => {
    const normalized = normalizePath(path);
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    if (normalized !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    syncDocumentSeo(currentPath);
    trackConsentAwarePageView(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleAcceptAnalytics = () => {
    saveConsent('accepted');
    setConsentChoice('accepted');
    setConsentModalOpen(false);
    trackConsentAwarePageView(currentPath);
  };

  const handleDeclineAnalytics = () => {
    saveConsent('declined');
    setConsentChoice('declined');
    setConsentModalOpen(false);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <HomePage
            onNavigate={navigate}
            onOpenCall={() => setCallModalOpen(true)}
            onOpenWhatsApp={() => setWhatsAppOpen(true)}
          />
        );
      case '/about-us':
        return (
          <AboutPage onNavigate={navigate} onOpenCall={() => setCallModalOpen(true)} />
        );
      case '/our-roofing-services':
        return <ServicesDirectoryPage onNavigate={navigate} />;
      case '/roofing-projects':
        return <ProjectsPage onNavigate={navigate} />;
      case '/customer-reviews':
        return <ReviewsPage onNavigate={navigate} />;
      case '/contact-us':
        return (
          <ContactPage
            onOpenCall={() => setCallModalOpen(true)}
            onOpenWhatsApp={() => setWhatsAppOpen(true)}
            onNavigate={navigate}
          />
        );
      case '/request-a-free-quote':
        return (
          <QuotePage
            preselectedService={preselectedService}
            onOpenCall={() => setCallModalOpen(true)}
            onOpenWhatsApp={() => setWhatsAppOpen(true)}
          />
        );
      case '/privacy-policy':
        return <LegalPage type="privacy" onOpenConsent={() => setConsentModalOpen(true)} />;
      case '/terms-and-conditions':
        return <LegalPage type="terms" onOpenConsent={() => setConsentModalOpen(true)} />;
      default: {
        const matchedService = getServiceBySlugOrRoute(currentPath);
        if (matchedService) {
          return (
            <ServiceDetailPage
              service={matchedService}
              onNavigate={navigate}
              onOpenCall={() => setCallModalOpen(true)}
              onOpenWhatsApp={() => setWhatsAppOpen(true)}
            />
          );
        }
        return (
          <HomePage
            onNavigate={navigate}
            onOpenCall={() => setCallModalOpen(true)}
            onOpenWhatsApp={() => setWhatsAppOpen(true)}
          />
        );
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1324]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} onOpenConsent={() => setConsentModalOpen(true)} />

      <FloatingWhatsAppButton onOpenWhatsAppModal={() => setWhatsAppOpen(true)} />

      <WhatsAppModal
        open={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        onNavigate={navigate}
      />

      <CallCallbackModal
        open={callModalOpen}
        onClose={() => setCallModalOpen(false)}
        onNavigate={navigate}
      />

      <ConsentPreferencesModal
        open={consentModalOpen}
        currentChoice={consentChoice}
        onAccept={handleAcceptAnalytics}
        onDecline={handleDeclineAnalytics}
        onClose={() => setConsentModalOpen(false)}
      />
    </div>
  );
}
