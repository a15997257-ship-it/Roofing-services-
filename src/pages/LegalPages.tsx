import React from 'react';
import {BUSINESS_CONTACT} from '../config/business';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onOpenConsent: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({type, onOpenConsent}) => {
  if (type === 'privacy') {
    return (
      <div className="bg-white">
        <section className="bg-[#080B10] text-white py-14 border-b border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <p className="text-xs font-mono text-[#C6A15B]">LEGAL & DATA GOVERNANCE</p>
            <h1 className="font-display text-4xl font-semibold">Privacy Policy</h1>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              This Privacy Policy sets out how <strong className="text-[#0B1324]">{BUSINESS_CONTACT.officialName}</strong>{' '}
              handles personal enquiry information submitted through this website in accordance with
              the UK General Data Protection Regulation (UK GDPR) and the Privacy and Electronic
              Communications Regulations (PECR).
            </p>

            <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
              1. Information You Provide
            </h2>
            <p>
              When you complete our Free Quote Form, Contact Enquiry Form, or 24-hour Callback form,
              we collect the details you provide—such as your name, telephone number, email address,
              property postcode, project description, and any roof photographs you choose to attach—so
              we can respond to your roofing enquiry and prepare an estimate.
            </p>

            <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
              2. Consent-Based Analytics & Cookies
            </h2>
            <p>
              Optional usage analytics are disabled by default until you explicitly opt in via our
              Cookie & Analytics Preferences control. Essential browser storage is used solely to
              remember your consent decision and preserve submitted enquiry receipts locally.
            </p>
            <div>
              <button
                type="button"
                onClick={onOpenConsent}
                className="px-4 py-2 text-xs font-semibold bg-[#0B1324] text-white hover:bg-[#16233E] rounded-sm transition-colors"
              >
                Manage Cookie & Analytics Preferences
              </button>
            </div>

            <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
              3. Google Maps Platform Integration
            </h2>
            <p>
              Our Contact Us page integrates Google Maps Platform to display London service
              coverage zones. Use of Google Maps features is subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0B1324]"
              >
                Google Maps/Google Earth Additional Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0B1324]"
              >
                Google Privacy Policy
              </a>
              .
            </p>

            <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
              4. Transport Security
            </h2>
            <p>
              This website is served over encrypted HTTPS connections to protect enquiry submissions
              and uploaded images in transit.
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="bg-[#080B10] text-white py-14 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-mono text-[#C6A15B]">LEGAL & SERVICE TERMS</p>
          <h1 className="font-display text-4xl font-semibold">Terms and Conditions</h1>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            These Terms and Conditions govern your use of the website operated by{' '}
            <strong className="text-[#0B1324]">{BUSINESS_CONTACT.officialName}</strong> (
            {BUSINESS_CONTACT.location}).
          </p>

          <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
            1. Quotations & Site Surveys
          </h2>
          <p>
            All roofing estimates submitted via our online quote form or WhatsApp are preliminary
            until confirmed following a physical roof inspection and written quotation outlining
            scope, materials, access requirements, and schedule.
          </p>

          <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
            2. Emergency & 24-Hour Attendance
          </h2>
          <p>
            Our 24-hour availability covers urgent weatherproofing, storm damage containment, and
            emergency roof leak enquiries across London boroughs, subject to safe working at height
            and severe weather safety conditions.
          </p>

          <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
            3. Google Maps Features
          </h2>
          <p>
            Interactive London service coverage maps are provided using Google Maps Platform and are
            subject to Google Maps End User Terms.
          </p>

          <h2 className="font-display text-2xl font-semibold text-[#0B1324] pt-2">
            4. Governing Law
          </h2>
          <p>
            These terms are governed by the laws of England and Wales.
          </p>
        </div>
      </section>
    </div>
  );
};
