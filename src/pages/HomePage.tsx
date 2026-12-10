import {ArrowRight, Check, MessageCircle, Phone, Shield, Star} from 'lucide-react';
import {motion} from 'motion/react';
import React from 'react';
import {ServiceMedia} from '../components/ServiceMedia';
import {BUSINESS_CONTACT} from '../config/business';
import {PROJECTS_GALLERY} from '../data/projects';
import {HERO_IMAGE, RESTORATION_IMAGE, ROOFING_SERVICES} from '../data/services';

interface HomePageProps {
  onNavigate: (path: string, preselectService?: string) => void;
  onOpenCall: () => void;
  onOpenWhatsApp: () => void;
}

const FEATURED_SERVICE_IDS = [
  'traditional-roofing',
  'new-roofs',
  'roof-repairs',
  'flat-roofs',
  'lead-flashings',
  'gutter-repairs',
];

const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: '15+ Years of Experience',
    desc: 'Over a decade and a half serving London homeowners, landlords, and commercial estates across heritage and modern roofs.',
  },
  {
    num: '02',
    title: '5-Star Customer Rating',
    desc: 'Rated 5.0 out of 5 across 102 supplied customer reviews for workmanship, reliability, and clear communication.',
  },
  {
    num: '03',
    title: 'Traditional Roofing Specialists',
    desc: 'Time-honoured natural Welsh slate, handmade clay tiles, lime mortar pointing, and hand-dressed Code 4–6 lead flashings.',
  },
  {
    num: '04',
    title: 'Residential & Commercial Roofing',
    desc: 'Tailored roofing specifications for Knightsbridge townhouses, terraced homes, extensions, mansion blocks, and commercial premises.',
  },
  {
    num: '05',
    title: 'Quality Materials',
    desc: 'Graded natural slate, breathable underlays, SBS three-layer elastomeric felt, mastic asphalt, and heavy-gauge rainwater goods.',
  },
  {
    num: '06',
    title: 'Reliable Workmanship & 24-Hour Availability',
    desc: 'Open 24 hours for urgent storm and leak repairs alongside scheduled new roof installations and maintenance programmes.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenCall,
  onOpenWhatsApp,
}) => {
  const featuredServices = ROOFING_SERVICES.filter((s) =>
    FEATURED_SERVICE_IDS.includes(s.id)
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#080B10] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="London Traditional Roofing natural slate roofline in Knightsbridge London"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#080B10] via-[#080B10]/85 to-[#080B10]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-3xl space-y-6"
          >
            {/* Unboxed Clean Metadata */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#C6A15B] tracking-wide tabular-nums">
              <span>{BUSINESS_CONTACT.location}</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS_CONTACT.experienceYears} Experience</span>
              <span aria-hidden="true">·</span>
              <span>
                {BUSINESS_CONTACT.rating.toFixed(1)} Stars ({BUSINESS_CONTACT.reviewCount} Reviews)
              </span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS_CONTACT.availability}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              London Traditional Roofing – Expert Roofing Services Across London
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Providing professional roofing installations, traditional roofing, roof repairs and
              maintenance with over 15 years of experience.
            </p>

            {/* Primary & Secondary Action Cluster */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/request-a-free-quote')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenCall}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0B1324]/90 border border-white/25 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us Now</span>
              </button>

              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#128C7E]/90 hover:bg-[#0E7468] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CREDENTIALS STRIP (Full-width row below Hero) */}
      <section className="bg-[#0B1324] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          <div className="py-6 px-4">
            <p className="font-display text-3xl font-semibold text-[#C6A15B] tabular-nums">
              {BUSINESS_CONTACT.experienceYears}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              London Roofing Craftsmanship
            </p>
          </div>
          <div className="py-6 px-4">
            <p className="font-display text-3xl font-semibold text-[#C6A15B] tabular-nums">
              5.0 / 5.0
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              102 Customer Reviews (Supplied)
            </p>
          </div>
          <div className="py-6 px-4">
            <p className="font-display text-3xl font-semibold text-[#C6A15B]">
              Open 24 Hours
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Emergency & Scheduled Roofing
            </p>
          </div>
          <div className="py-6 px-4">
            <p className="font-display text-3xl font-semibold text-[#C6A15B] tabular-nums">
              19 Services
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Residential & Commercial Systems
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE ROOFING SERVICES (Asymmetric Grid + Full 19-Service Directory Link) */}
      <section className="py-20 sm:py-24 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#856322]">
                Specialist Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1324] [text-wrap:balance]">
                Complete Traditional & Modern Roofing Services in London
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/our-roofing-services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1324] hover:text-[#856322] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All 19 Roofing Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Featured Services Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, idx) => (
              <article
                key={service.id}
                className={`group bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-[#C6A15B] ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <ServiceMedia
                    service={service}
                    className={idx === 0 ? 'h-64 sm:h-72' : 'h-52'}
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono text-[#856322]">{service.index}</span>
                      <span>{service.category}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(service.route)}
                    className="text-sm font-semibold text-[#0B1324] hover:text-[#856322] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-free-quote', service.title)}
                    className="text-xs font-semibold text-[#856322] hover:underline whitespace-nowrap"
                  >
                    Enquire Now
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Complete 19-Service Index Strip */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
                Full Scope of 19 Specialist Services
              </h3>
              <span className="text-xs text-slate-500">
                Select any service for specifications and quotation
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5">
              {ROOFING_SERVICES.map((svc) => (
                <a
                  key={svc.id}
                  href={svc.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(svc.route);
                  }}
                  className="flex items-center justify-between py-2 border-b border-slate-100 text-sm text-[#0B1324] hover:text-[#856322] transition-colors group"
                >
                  <span className="truncate">
                    <span className="font-mono text-xs text-slate-400 mr-2">{svc.index}.</span>
                    {svc.title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#856322] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT US & WHY CHOOSE US */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <p className="text-xs font-mono uppercase tracking-widest text-[#856322]">
                About London Traditional Roofing
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1324] [text-wrap:balance]">
                Experienced Roofing Contractors Built on Traditional Craft & Customer Trust
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                With over 15 years of hands-on experience across London, LONDON TRADITIONAL ROOFING
                delivers dependable roofing solutions for residential properties and commercial
                premises alike. From restoring heritage slate pitches and hand-dressed leadwork to
                installing mastic asphalt flat roofs and executing urgent 24-hour leak repairs,
                every project is defined by precision materials and customer-focused workmanship.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#0B1324]">
                {[
                  '15+ years London experience',
                  'Traditional roofing expertise',
                  'Professional roof installations',
                  'Roof repairs & maintenance',
                  'Residential & commercial roofing',
                  'Customer-focused workmanship',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#856322] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about-us')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0B1324] text-white hover:bg-[#16233E] transition-colors rounded-sm"
                >
                  <span>Read About Our Company</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[340px]">
              <img
                src={RESTORATION_IMAGE}
                alt="Completed traditional slate roof restoration and chimney work in London"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-sm"
              />
            </div>
          </div>

          {/* Why Choose Us Numbered Grid */}
          <div className="border-t border-slate-200 pt-14">
            <div className="max-w-xl mb-10 space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-[#856322]">
                Why Choose Us
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#0B1324]">
                Standards That Protect Every London Roofline
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.num} className="space-y-2 border-t border-slate-200 pt-5">
                  <span className="font-mono text-xs text-[#856322]">{item.num}.</span>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROJECTS GALLERY PREVIEW & VERIFIED RATING */}
      <section className="py-20 sm:py-24 bg-[#080B10] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
                Recent London Workmanship
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold [text-wrap:balance]">
                Craftsmanship Across London Townhouses, Extensions & Estates
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/roofing-projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C6A15B] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Projects & Before/After</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS_GALLERY.slice(0, 3).map((project) => (
              <article
                key={project.id}
                className="bg-[#0B1324] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="text-xs text-[#C6A15B] font-mono">
                      {project.category} · {project.location}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{project.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('/roofing-projects')}
                    className="text-xs font-semibold text-[#C6A15B] hover:underline"
                  >
                    View Before & After Specification →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Supplied Rating & Testimonial Block (Adjacent to Proof) */}
          <div className="bg-[#0B1324] border border-[#C6A15B]/35 p-8 sm:p-10 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center gap-1 text-[#C6A15B]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-5 h-5 fill-[#C6A15B]" />
                ))}
              </div>
              <p className="font-display text-4xl font-semibold text-white tabular-nums">
                5.0 / 5
              </p>
              <p className="text-sm text-slate-300">
                102 Customer Reviews (Supplied Listing)
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <blockquote className="font-display text-2xl sm:text-3xl italic text-white leading-snug">
                “{BUSINESS_CONTACT.suppliedReview.quote}”
              </blockquote>
              <p className="text-xs font-mono text-[#C6A15B]">
                {BUSINESS_CONTACT.suppliedReview.label} · {BUSINESS_CONTACT.location}
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/customer-reviews')}
                className="w-full py-3 px-4 text-sm font-semibold text-white border border-white/25 hover:border-[#C6A15B] rounded-sm transition-colors"
              >
                View Rating Summary
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/request-a-free-quote')}
                className="w-full py-3 px-4 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] rounded-sm transition-colors"
              >
                Request a Free Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CONVERSION CTA BAND */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#856322]">
            <Shield className="w-4 h-4" />
            <span>OPEN 24 HOURS · LONDON, UNITED KINGDOM</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#0B1324] [text-wrap:balance]">
            Need a Free Roofing Quotation or Urgent London Roof Inspection?
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Submit your project details and roof photos online, request a 24-hour callback, or
            message our team directly on WhatsApp.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/request-a-free-quote')}
              className="px-7 py-3.5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
            >
              Get a Free Quote
            </button>
            <button
              type="button"
              onClick={onOpenCall}
              className="px-6 py-3.5 text-sm font-semibold text-[#0B1324] border border-slate-300 hover:border-[#0B1324] transition-colors rounded-sm"
            >
              Call Us Now
            </button>
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#128C7E] hover:bg-[#0E7468] transition-colors rounded-sm"
            >
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
