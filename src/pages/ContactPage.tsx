import {Clock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import React from 'react';
import {ContactEnquiryForm} from '../components/ContactEnquiryForm';
import {LondonCoverageMap} from '../components/LondonCoverageMap';
import {buildTelHref, BUSINESS_CONTACT} from '../config/business';

interface ContactPageProps {
  onOpenCall: () => void;
  onOpenWhatsApp: () => void;
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onOpenCall,
  onOpenWhatsApp,
  onNavigate,
}) => {
  const telHref = buildTelHref();

  return (
    <div className="bg-[#F8F9FB]">
      {/* Dark Page Hero */}
      <section className="bg-[#080B10] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
            24-Hour London Roofing Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-3xl [text-wrap:balance]">
            Contact {BUSINESS_CONTACT.officialName}
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Operating across {BUSINESS_CONTACT.location} and open 24 hours for roof leak response,
            inspections, and new roofing quotations.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Contact Methods & Enquiry Form Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-sm space-y-6">
                <div>
                  <p className="text-xs font-mono text-[#856322]">OFFICIAL BUSINESS DETAILS</p>
                  <h2 className="font-display text-3xl font-semibold text-[#0B1324] mt-1">
                    {BUSINESS_CONTACT.officialName}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {BUSINESS_CONTACT.category} · {BUSINESS_CONTACT.experienceYears} Experience
                  </p>
                </div>

                <div className="space-y-4 text-sm border-t border-slate-100 pt-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#856322] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B1324]">Service Location & Address</p>
                      <p className="text-slate-600">
                        {BUSINESS_CONTACT.streetAddress ||
                          `${BUSINESS_CONTACT.location} (Verified street address provided upon direct confirmation)`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#856322] shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#0B1324]">Business Telephone</p>
                      {telHref && BUSINESS_CONTACT.telephone ? (
                        <a
                          href={telHref}
                          className="font-mono text-[#0B1324] hover:text-[#856322] underline"
                        >
                          {BUSINESS_CONTACT.telephone}
                        </a>
                      ) : (
                        <p className="text-slate-600">
                          Verified direct line pending publication — request an immediate 24-hour
                          callback below.
                        </p>
                      )}
                      <div>
                        <button
                          type="button"
                          onClick={onOpenCall}
                          className="text-xs font-semibold text-[#856322] hover:underline"
                        >
                          Request 24-Hour Telephone Callback →
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-[#128C7E] shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#0B1324]">WhatsApp Contact</p>
                      <p className="text-slate-600">
                        {BUSINESS_CONTACT.whatsappNumber ||
                          'Direct WhatsApp enquiry with pre-filled quotation template'}
                      </p>
                      <button
                        type="button"
                        onClick={onOpenWhatsApp}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#128C7E] hover:bg-[#0E7468] rounded-sm transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Launch WhatsApp Enquiry</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#856322] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B1324]">Business Email & Online Desk</p>
                      <p className="text-slate-600">
                        {BUSINESS_CONTACT.email ||
                          'Use the direct contact enquiry form or Free Quote photo uploader for written estimates.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#856322] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B1324]">Operating Hours</p>
                      <p className="text-slate-600">{BUSINESS_CONTACT.availability}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-free-quote')}
                    className="w-full py-3 px-5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
                  >
                    Switch to Free Quote Form (With Photo Upload)
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#856322]">DIRECT ENQUIRY</p>
                <h2 className="font-display text-3xl font-semibold text-[#0B1324]">
                  Send a Contact Message
                </h2>
              </div>
              <ContactEnquiryForm />
            </div>
          </div>

          {/* Interactive Google Maps Coverage Section */}
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#856322]">INTERACTIVE MAP</p>
              <h2 className="font-display text-3xl font-semibold text-[#0B1324]">
                London & Greater London Service Coverage
              </h2>
            </div>
            <LondonCoverageMap />
          </div>
        </div>
      </section>
    </div>
  );
};
