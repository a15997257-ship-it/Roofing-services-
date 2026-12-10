import {ArrowRight, Check} from 'lucide-react';
import React, {useState} from 'react';
import {ServiceMedia} from '../components/ServiceMedia';
import {ROOFING_SERVICES, ServiceCategory} from '../data/services';

interface ServicesDirectoryPageProps {
  onNavigate: (path: string, preselectService?: string) => void;
}

const CATEGORIES: Array<'All' | ServiceCategory> = [
  'All',
  'Traditional & Pitched',
  'Flat & Specialist',
  'Repairs & Maintenance',
  'Installation & Ancillary',
];

export const ServicesDirectoryPage: React.FC<ServicesDirectoryPageProps> = ({onNavigate}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? ROOFING_SERVICES
      : ROOFING_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#F8F9FB]">
      {/* Page Hero */}
      <section className="bg-[#080B10] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
            19 Specialist Services · London, United Kingdom
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-3xl [text-wrap:balance]">
            Our Roofing Services Across London
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Every roofing discipline delivered in-house—from heritage Welsh slate, handmade clay
            tiles, and Code 5 leadwork to mastic asphalt, three-layer felt, guttering, and
            24-hour emergency roof repairs.
          </p>
        </div>
      </section>

      {/* Interactive Filter Tabs */}
      <section className="bg-white border-b border-slate-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0B1324] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* All 19 Individual Service Sections */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              id={service.slug}
              className="group bg-white border border-slate-200 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 min-h-[260px]">
                <ServiceMedia service={service} className="w-full h-full min-h-[260px]" />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#856322]">{service.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>London Residential & Commercial</span>
                  </div>

                  <h2 className="font-display text-3xl font-semibold text-[#0B1324]">
                    {service.index}. {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1324] mb-2.5">
                      Key Benefits
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#856322] shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-free-quote', service.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate(service.route)}
                    className="text-sm font-semibold text-[#0B1324] hover:text-[#856322] transition-colors"
                  >
                    Open Dedicated Service Page →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
