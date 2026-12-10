import {Menu, X} from 'lucide-react';
import React, {useState} from 'react';
import {BUSINESS_CONTACT} from '../config/business';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRIMARY_NAV = [
  {label: 'Home', path: '/'},
  {label: 'Services', path: '/our-roofing-services'},
  {label: 'Projects', path: '/roofing-projects'},
  {label: 'About', path: '/about-us'},
  {label: 'Contact', path: '/contact-us'},
];

const ALL_SITE_PAGES = [
  {label: 'Home', path: '/'},
  {label: 'About Us', path: '/about-us'},
  {label: 'Our Roofing Services', path: '/our-roofing-services'},
  {label: 'Traditional Roofing', path: '/traditional-roofing'},
  {label: 'Roof Repairs', path: '/roof-repairs'},
  {label: 'Flat Roofing', path: '/flat-roofing'},
  {label: 'New Roof Installation', path: '/new-roof-installation'},
  {label: 'Gutter Repairs', path: '/gutter-repairs'},
  {label: 'Roofing Projects', path: '/roofing-projects'},
  {label: 'Customer Reviews', path: '/customer-reviews'},
  {label: 'Contact Us', path: '/contact-us'},
  {label: 'Request a Free Quote', path: '/request-a-free-quote'},
  {label: 'Privacy Policy', path: '/privacy-policy'},
  {label: 'Terms and Conditions', path: '/terms-and-conditions'},
];

export const Header: React.FC<HeaderProps> = ({currentPath, onNavigate}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#080B10]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg sm:text-xl font-semibold tracking-[0.06em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-sm"
        >
          {BUSINESS_CONTACT.officialName}
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive =
              currentPath === item.path ||
              (item.path === '/our-roofing-services' &&
                (currentPath.startsWith('/services/') ||
                  [
                    '/traditional-roofing',
                    '/roof-repairs',
                    '/flat-roofing',
                    '/new-roof-installation',
                    '/gutter-repairs',
                  ].includes(currentPath)));
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-sm ${
                  isActive ? 'text-[#C6A15B]' : 'hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C6A15B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/request-a-free-quote"
            onClick={(e) => handleLinkClick(e, '/request-a-free-quote')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Get a Free Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#C6A15B] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Full Directory Menu for Mobile & Tablet */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#080B10] border-t border-white/10 overflow-y-auto px-6 py-6">
          <div className="max-w-md mx-auto space-y-6">
            <div>
              <p className="text-xs font-medium text-[#C6A15B] mb-3">Site Directory</p>
              <ul className="divide-y divide-white/10">
                {ALL_SITE_PAGES.map((page) => {
                  const isActive = currentPath === page.path;
                  return (
                    <li key={page.path}>
                      <a
                        href={page.path}
                        onClick={(e) => handleLinkClick(e, page.path)}
                        className={`flex items-center justify-between py-3 text-base font-medium transition-colors ${
                          isActive ? 'text-[#C6A15B]' : 'text-slate-200 hover:text-white'
                        }`}
                      >
                        <span>{page.label}</span>
                        <span className="text-xs text-slate-500">→</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-2">
              <a
                href="/request-a-free-quote"
                onClick={(e) => handleLinkClick(e, '/request-a-free-quote')}
                className="w-full inline-flex items-center justify-center py-3 px-5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
              >
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
