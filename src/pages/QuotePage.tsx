import {Clock, MessageCircle, Phone, Shield} from 'lucide-react';
import React from 'react';
import {QuoteForm} from '../components/QuoteForm';
import {BUSINESS_CONTACT} from '../config/business';

interface QuotePageProps {
  preselectedService?: string;
  onOpenCall: () => void;
  onOpenWhatsApp: () => void;
}

export const QuotePage: React.FC<QuotePageProps> = ({
  preselectedService,
  onOpenCall,
  onOpenWhatsApp,
}) => {
  return (
    <div className="bg-[#F8F9FB]">
      {/* Dark Page Hero */}
      <section className="bg-[#080B10] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
            Free No-Obligation Estimate · London, United Kingdom
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-3xl [text-wrap:balance]">
            Request a Free Roofing Quotation
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Provide your property postcode, select the roofing service required, and attach roof
            photographs for a clear, itemised assessment from {BUSINESS_CONTACT.officialName}.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <QuoteForm preselectedService={preselectedService} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#0B1324] text-white p-7 rounded-sm space-y-5">
              <p className="text-xs font-mono text-[#C6A15B]">24-HOUR DIRECT CHANNELS</p>
              <h2 className="font-display text-2xl font-semibold">
                Urgent Leak or Storm Damage?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {BUSINESS_CONTACT.officialName} is open 24 hours across London. For active leaks or
                storm damage, request an immediate callback or message us directly on WhatsApp.
              </p>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenCall}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Us Now / 24h Callback</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-[#128C7E] hover:bg-[#0E7468] transition-colors rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-sm space-y-4 text-sm text-slate-600">
              <h3 className="font-display text-xl font-semibold text-[#0B1324]">
                Quotation Standards
              </h3>
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#856322] shrink-0 mt-1" />
                <span>Clear, itemised scope covering materials, labour, and waste clearance.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#856322] shrink-0 mt-1" />
                <span>
                  {BUSINESS_CONTACT.experienceYears} London experience · Rated{' '}
                  {BUSINESS_CONTACT.rating.toFixed(1)}/5 ({BUSINESS_CONTACT.reviewCount} reviews).
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
