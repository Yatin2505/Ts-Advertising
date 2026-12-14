import { Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { label: 'Core Services', href: '#services' },
  { label: 'Client Results', href: '#portfolio' },
  { label: 'How We Work', href: '#about' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E6E4FA] bg-[#FCFCFF] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-sm">
            <a
              href="#home"
              aria-label="TS-Advertising Home"
              className="inline-block rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
            >
              <BrandLogo />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#4E516B]">
              Helping Indian MSMEs, D2C brands, and clinics get more genuine
              customers through ads and Google search.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <ul className="flex flex-wrap items-center gap-6">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-[#4E516B] transition-colors hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social & direct contact links */}
          <div className="flex items-center gap-3" aria-label="Social and contact links">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E4FA] bg-white text-[#4E516B] transition-colors hover:border-[#5D54E8]/40 hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E4FA] bg-white text-[#4E516B] transition-colors hover:border-[#5D54E8]/40 hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
              </svg>
            </a>
            <a
              href="mailto:hello@ts-advertising.com"
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E4FA] bg-white text-[#4E516B] transition-colors hover:border-[#5D54E8]/40 hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E6E4FA]/80 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#757894]">
          <p>&copy; {CURRENT_YEAR} TS-Advertising. All rights reserved.</p>
          <p>Built for Indian Businesses · hello@ts-advertising.com</p>
        </div>
      </div>
    </footer>
  );
}
