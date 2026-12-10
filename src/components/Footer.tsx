import React from 'react';
import {BUSINESS_CONTACT} from '../config/business';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenConsent: () => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate, onOpenConsent}) => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#080B10] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold tracking-wide text-white">
              {BUSINESS_CONTACT.officialName}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Specialist residential and commercial roofing contractors serving London with over{' '}
              {BUSINESS_CONTACT.experienceYears} experience across traditional slate, clay tile,
              flat roofing, leadwork, and 24-hour roof repairs.
            </p>
            <div className="text-xs text-[#C6A15B] space-y-1 tabular-nums">
              <p>{BUSINESS_CONTACT.location}</p>
              <p>
                {BUSINESS_CONTACT.rating.toFixed(1)} Stars · {BUSINESS_CONTACT.reviewCount} Reviews ·{' '}
                {BUSINESS_CONTACT.availability}
              </p>
            </div>
          </div>

          {/* Core Pages */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company & Pages</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {label: 'Home', path: '/'},
                {label: 'About Us', path: '/about-us'},
                {label: 'Our Roofing Services', path: '/our-roofing-services'},
                {label: 'Roofing Projects', path: '/roofing-projects'},
                {label: 'Customer Reviews', path: '/customer-reviews'},
                {label: 'Contact Us', path: '/contact-us'},
                {label: 'Request a Free Quote', path: '/request-a-free-quote'},
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="text-slate-400 hover:text-[#C6A15B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Services */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Core Roofing Services</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {label: 'Traditional Roofing', path: '/traditional-roofing'},
                {label: 'Roof Repairs', path: '/roof-repairs'},
                {label: 'Flat Roofing', path: '/flat-roofing'},
                {label: 'New Roof Installation', path: '/new-roof-installation'},
                {label: 'Gutter Repairs', path: '/gutter-repairs'},
                {label: 'Lead Flashings', path: '/services/lead-flashings'},
                {label: 'Mastic Asphalt Roofing', path: '/services/mastic-asphalt-roofing'},
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="text-slate-400 hover:text-[#C6A15B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Availability & Policies */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white mb-4">Hours & Legal</h3>
            <div className="text-sm text-slate-400 space-y-2">
              <p>
                <span className="text-slate-200 font-medium">Category:</span>{' '}
                {BUSINESS_CONTACT.category}
              </p>
              <p>
                <span className="text-slate-200 font-medium">Availability:</span>{' '}
                {BUSINESS_CONTACT.availability}
              </p>
              <p>
                <span className="text-slate-200 font-medium">Service Area:</span>{' '}
                {BUSINESS_CONTACT.location}
              </p>
            </div>
            <ul className="space-y-2 text-sm pt-2">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleLink(e, '/privacy-policy')}
                  className="text-slate-400 hover:text-[#C6A15B] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => handleLink(e, '/terms-and-conditions')}
                  className="text-slate-400 hover:text-[#C6A15B] transition-colors"
                >
                  Terms and Conditions
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConsent}
                  className="text-slate-400 hover:text-[#C6A15B] transition-colors text-left"
                >
                  Cookie & Analytics Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONTACT.officialName}. All rights reserved.
          </p>
          <p>London, United Kingdom · Open 24 Hours</p>
        </div>
      </div>
    </footer>
  );
};
