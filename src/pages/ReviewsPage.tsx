import {ArrowRight, ShieldCheck, Star} from 'lucide-react';
import React from 'react';
import {BUSINESS_CONTACT} from '../config/business';

interface ReviewsPageProps {
  onNavigate: (path: string) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({onNavigate}) => {
  return (
    <div className="bg-[#F8F9FB]">
      {/* Dark Page Hero */}
      <section className="bg-[#080B10] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
            Supplied Rating & Feedback
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-3xl [text-wrap:balance]">
            Customer Reviews — 5.0 / 5 Stars Across 102 Reviews
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            In accordance with our commitment to genuine transparency, only the verified supplied
            rating and customer testimonial are published on this page.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Supplied Rating Card */}
          <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 space-y-3 border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
              <div className="flex items-center gap-1 text-[#C6A15B]" aria-label="5.0 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-6 h-6 fill-[#C6A15B]" />
                ))}
              </div>
              <p className="font-display text-5xl font-semibold text-[#0B1324] tabular-nums">
                5.0 / 5
              </p>
              <p className="text-sm font-semibold text-[#0B1324] tabular-nums">
                102 Customer Reviews (As Supplied)
              </p>
              <p className="text-xs text-slate-500">
                {BUSINESS_CONTACT.officialName} · {BUSINESS_CONTACT.location}
              </p>
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#856322]">
                <ShieldCheck className="w-4 h-4" />
                <span>SUPPLIED CUSTOMER TESTIMONIAL</span>
              </div>
              <blockquote className="font-display text-3xl sm:text-4xl italic text-[#0B1324] leading-snug">
                “{BUSINESS_CONTACT.suppliedReview.quote}”
              </blockquote>
              <p className="text-sm text-slate-600">
                Verified Customer Review · Rating: 5.0 / 5.0 Stars
              </p>
            </div>
          </div>

          {/* Zero-Fabrication Policy Note */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-sm space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0B1324]">
              Authentic Review Integrity
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {BUSINESS_CONTACT.officialName} does not publish fabricated reviews, invented names,
              or unverified third-party badges. Our displayed score of{' '}
              <strong className="text-[#0B1324]">5.0 out of 5 stars across 102 reviews</strong> and
              the testimonial above reflect the exact client record supplied for our London roofing
              listing.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/request-a-free-quote')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm"
              >
                <span>Request Your Free Roofing Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
