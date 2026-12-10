import {ArrowRight, Check, Clock, MapPin, Star} from 'lucide-react';
import React from 'react';
import {BUSINESS_CONTACT} from '../config/business';
import {CLAY_TILES_IMAGE, HERO_IMAGE} from '../data/services';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenCall: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({onNavigate, onOpenCall}) => {
  return (
    <div className="bg-white">
      {/* Dark Page Header */}
      <section className="bg-[#080B10] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
            About Us · {BUSINESS_CONTACT.officialName}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-3xl [text-wrap:balance]">
            Over 15 Years of Trusted Roofing Craftsmanship Across London
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            An experienced London roofing contractor specialising in traditional slate and clay
            roofs, complete new roof installations, flat roofing systems, and 24-hour repairs.
          </p>
        </div>
      </section>

      {/* Main Story Split */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1324]">
              Traditional Methods. Modern Weatherproofing Standards.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {BUSINESS_CONTACT.officialName} was built around a straightforward principle:
              London’s varied architecture deserves roofing contractors who understand both period
              building fabric and contemporary waterproofing systems.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              From Georgian and Victorian townhouses in Knightsbridge, Kensington, and Westminster
              to modern residential extensions and commercial buildings across Greater London, our
              team delivers reliable, clean, and durable roofing work—backed by more than 15 years
              of practical field experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                '15+ years of experience',
                'Traditional roofing expertise',
                'Professional roof installations',
                'Roof repairs & maintenance',
                'Residential & commercial roofing',
                'Customer-focused workmanship',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 border border-slate-200 p-3.5 rounded-sm text-sm font-medium text-[#0B1324]"
                >
                  <Check className="w-4 h-4 text-[#856322] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <img
              src={HERO_IMAGE}
              alt="Traditional Welsh slate roof installed in Knightsbridge London"
              referrerPolicy="no-referrer"
              className="w-full h-64 sm:h-full object-cover rounded-sm"
            />
            <img
              src={CLAY_TILES_IMAGE}
              alt="Handmade clay roof tiles and lead valley detail in London"
              referrerPolicy="no-referrer"
              className="w-full h-64 sm:h-full object-cover rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* Supplied Credentials Summary */}
      <section className="py-16 bg-[#F8F9FB] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 p-7 rounded-sm space-y-3">
            <MapPin className="w-6 h-6 text-[#856322]" />
            <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
              London-Wide Service
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Operating across Central and Greater London—including Knightsbridge, Kensington,
              Chelsea, Westminster, Hampstead, Richmond, and Greenwich.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-7 rounded-sm space-y-3">
            <Star className="w-6 h-6 text-[#856322]" />
            <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
              5.0 Stars · 102 Reviews
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Supplied customer rating reflecting consistent workmanship, transparent quoting, and
              attentive site cleanliness.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-7 rounded-sm space-y-3">
            <Clock className="w-6 h-6 text-[#856322]" />
            <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
              Open 24 Hours
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Available around the clock for urgent roof leaks, storm damage make-safe works, and
              scheduled quotation enquiries.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1324]">
            Speak With Our London Roofing Team
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/request-a-free-quote')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] rounded-sm transition-colors"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCall}
              className="px-6 py-3.5 text-sm font-semibold text-[#0B1324] border border-slate-300 hover:border-[#0B1324] rounded-sm transition-colors"
            >
              Call Us Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
