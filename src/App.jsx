import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import AboutSection from './components/AboutSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ServicesPage from './pages/ServicesPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import AboutPage from './pages/AboutPage';

function getInitialPage() {
  if (window.location.hash === '#services-page') return 'services';
  if (window.location.hash === '#case-studies-page') return 'case-studies';
  if (window.location.hash === '#about-page') return 'about';
  return 'home';
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [contactOpen, setContactOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#services-page') {
        setPage('services');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (window.location.hash === '#case-studies-page') {
        setPage('case-studies');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (window.location.hash === '#about-page') {
        setPage('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (targetPage, anchorId = '') => {
    setPage(targetPage);
    if (targetPage === 'services') {
      window.history.replaceState(null, '', '#services-page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'case-studies') {
      window.history.replaceState(null, '', '#case-studies-page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'about') {
      window.history.replaceState(null, '', '#about-page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (anchorId) {
      window.history.replaceState(null, '', anchorId);
      requestAnimationFrame(() => {
        const el = document.querySelector(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.history.replaceState(null, '', '#home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openContactModal = (topic = '') => {
    setModalTopic(topic);
    setContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FCFCFF] text-[#111226]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#5D54E8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar
          activePage={page}
          onNavigate={navigateTo}
          onBookCall={() => openContactModal('Free Growth Audit')}
        />
        <main id="main-content" className="flex-1">
          {page === 'services' ? (
            <ServicesPage
              onBookCall={() => openContactModal('Free Growth Audit')}
              onRequestAudit={openContactModal}
            />
          ) : page === 'case-studies' ? (
            <CaseStudiesPage
              onBookCall={() => openContactModal('Free Growth Audit')}
              onRequestAudit={openContactModal}
            />
          ) : page === 'about' ? (
            <AboutPage
              onBookCall={() => openContactModal('Free Growth Audit')}
              onRequestAudit={openContactModal}
            />
          ) : (
            <>
              <HeroSection
                onRequestAudit={() => openContactModal('Free Growth Audit')}
              />
              <TrustStrip />
              <ServicesSection
                onRequestAudit={openContactModal}
                onOpenServicesPage={() => navigateTo('services')}
              />
              <PortfolioSection
                onDiscussCaseStudy={openContactModal}
                onOpenCaseStudiesPage={() => navigateTo('case-studies')}
              />
              <AboutSection />
              <CTASection
                onBookCall={() => openContactModal('Free Growth Audit')}
              />
            </>
          )}
        </main>
        <Footer />
        <ContactModal
          open={contactOpen}
          initialTopic={modalTopic}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
