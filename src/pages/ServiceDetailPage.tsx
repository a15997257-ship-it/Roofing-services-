import {ArrowLeft, ArrowRight, Check, MessageCircle, Phone} from 'lucide-react';
import React from 'react';
import {ServiceMedia} from '../components/ServiceMedia';
import {BUSINESS_CONTACT} from '../config/business';
import {ROOFING_SERVICES, RoofingService} from '../data/services';

interface ServiceDetailPageProps {
  service: RoofingService;
  onNavigate: (path: string, preselectService?: string) => void;
  onOpenCall: () => void;
  onOpenWhatsApp: () => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigate,
  onOpenCall,
  onOpenWhatsApp,
}) => {
  const related = ROOFING_SERVICES.filter(
    (s) => s.id !== service.id && s.category === service.category
  ).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Dark Architectural Banner */}
      <section className="bg-[#080B10] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <button
            type="button"
            onClick={() => onNavigate('/our-roofing-services')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-[#C6A15B] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All 19 Roofing Services</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#C6A15B] font-mono">
            <span>SERVICE {service.index}</span>
            <span aria-hidden="true">·</span>
            <span>{service.category}</span>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_CONTACT.location}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-3xl [text-wrap:balance]">
            {service.title} in London
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {service.headline}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/request-a-free-quote', service.title)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
            >
              <span>Request a Quote for {service.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCall}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:border-[#C6A15B] rounded-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us Now</span>
            </button>
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#128C7E] hover:bg-[#0E7468] rounded-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1324]">
                Service Overview & Specification
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{service.description}</p>
            </div>

            <div className="border-t border-slate-200 pt-8 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
                Key Customer Benefits
              </h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <Check className="w-5 h-5 text-[#856322] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F8F9FB] border border-slate-200 p-6 rounded-sm space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#856322]">
                Typical London Property Applications
              </p>
              <p className="text-sm sm:text-base text-[#0B1324] font-medium">
                {service.applications}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <ServiceMedia service={service} className="h-72 sm:h-80 rounded-sm border border-slate-200" />

            <div className="bg-[#0B1324] text-white p-7 rounded-sm space-y-4">
              <p className="text-xs font-mono text-[#C6A15B]">
                {BUSINESS_CONTACT.officialName} · {BUSINESS_CONTACT.availability}
              </p>
              <h3 className="font-display text-2xl font-semibold">
                Arrange a {service.title} Assessment
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                With {BUSINESS_CONTACT.experienceYears} experience and a 5.0-star rating from{' '}
                {BUSINESS_CONTACT.reviewCount} reviews, our London roofers provide clear written
                quotations with zero obligation.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/request-a-free-quote', service.title)}
                className="w-full py-3 px-5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
              >
                Get a Free Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-14 bg-[#F8F9FB] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1324]">
              Related {service.category} Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 p-6 rounded-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-xs text-[#856322]">{item.index}</span>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">{item.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-sm font-semibold text-[#0B1324] hover:text-[#856322] text-left"
                  >
                    Explore Service →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
