import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'Services', href: '#services-page', page: 'services' },
  { label: 'Case Studies', href: '#case-studies-page', page: 'case-studies' },
  { label: 'About', href: '#about-page', page: 'about' },
  { label: 'Contact', href: '#contact', page: 'home' },
];

export default function Navbar({ activePage = 'home', onNavigate, onBookCall }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, item) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item.page, item.page === 'home' ? item.href : '');
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E6E4FA] shadow-[0_4px_24px_rgba(17,18,38,0.04)]'
          : 'bg-[#FCFCFF]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 sm:h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, { page: 'home', href: '#home' })}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] rounded-md"
          aria-label="TS-Advertising Home"
        >
          <BrandLogo />
        </a>

        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isCurrent =
              (item.page === 'services' && activePage === 'services') ||
              (item.page === 'case-studies' && activePage === 'case-studies') ||
              (item.page === 'about' && activePage === 'about') ||
              (item.label === 'Home' && activePage === 'home');
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`text-sm font-medium transition-colors hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 rounded-sm ${
                    isCurrent ? 'text-[#5D54E8]' : 'text-[#4E516B]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center">
          <motion.button
            type="button"
            onClick={onBookCall}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#5D54E8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(93,84,232,0.22)] transition-colors hover:bg-[#4B42D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 cursor-pointer"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            Book Free Call
          </motion.button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#E6E4FA] bg-white p-2 text-[#111226] transition-colors hover:border-[#5D54E8]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden overflow-y-auto max-h-[calc(100vh-4rem)] border-b border-[#E6E4FA] bg-white"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 space-y-4">
              <ul className="space-y-1.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item)}
                      className="block rounded-lg px-3 py-2 text-base font-medium text-[#111226] transition-colors hover:bg-[#F4F3FE] hover:text-[#5D54E8]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookCall();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5D54E8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4B42D1] cursor-pointer"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Book Free Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
