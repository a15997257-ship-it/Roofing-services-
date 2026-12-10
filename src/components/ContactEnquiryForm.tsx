import {AlertCircle, CheckCircle2} from 'lucide-react';
import React, {useState} from 'react';
import {trackConsentAwareEvent} from '../utils/consentAnalytics';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactEnquiryForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (phone.replace(/[^\d+]/g, '').length < 9) next.phone = 'Please enter a valid phone number.';
    if (!EMAIL_REGEX.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (message.trim().length < 8) next.message = 'Please enter your enquiry message.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const refId = `ENQ-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('ltr_contact_enquiries') || '[]');
      localStorage.setItem(
        'ltr_contact_enquiries',
        JSON.stringify([
          {
            referenceId: refId,
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            postcode: postcode.trim().toUpperCase(),
            message: message.trim(),
            createdAt: new Date().toISOString(),
          },
          ...existing,
        ].slice(0, 10))
      );
    } catch {
      // Ignore storage errors
    }

    trackConsentAwareEvent('contact_enquiry_submitted');
    setSubmittedRef(refId);
  };

  if (submittedRef) {
    return (
      <div className="bg-white border border-slate-200 p-8 rounded-sm space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#0B1324]">
              Enquiry Received
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Thank you, {name.trim()}. Your enquiry has been recorded under reference{' '}
              <span className="font-mono font-semibold text-[#0B1324]">{submittedRef}</span>.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setName('');
            setPhone('');
            setEmail('');
            setPostcode('');
            setMessage('');
          }}
          className="px-5 py-2.5 text-sm font-semibold bg-[#0B1324] text-white hover:bg-[#16233E] rounded-sm transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 p-6 sm:p-8 rounded-sm space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0B1324] mb-1">
            Your Name <span className="text-red-700">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
            placeholder="Full name"
            required
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0B1324] mb-1">
            Telephone / Mobile <span className="text-red-700">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
            placeholder="Your contact number"
            required
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0B1324] mb-1">
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
            placeholder="name@example.co.uk"
            required
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-postcode" className="block text-sm font-semibold text-[#0B1324] mb-1">
            London Postcode
          </label>
          <input
            id="contact-postcode"
            type="text"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value.toUpperCase())}
            className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
            placeholder="e.g. SW1X 7XL"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0B1324] mb-1">
          Enquiry Message <span className="text-red-700">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
          placeholder="How can London Traditional Roofing help with your property?"
          required
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        className="px-6 py-3 text-sm font-semibold bg-[#0B1324] text-white hover:bg-[#16233E] transition-colors rounded-sm"
      >
        Send Contact Enquiry
      </button>
    </form>
  );
};
