import {AlertCircle, Check, CheckCircle2, Copy, MessageCircle, Phone, ShieldCheck, X} from 'lucide-react';
import React, {useState} from 'react';
import {buildTelHref, buildWhatsAppHref, BUSINESS_CONTACT} from '../config/business';
import {ConsentChoice, trackConsentAwareEvent} from '../utils/consentAnalytics';

interface FloatingWhatsAppProps {
  onOpenWhatsAppModal: () => void;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppProps> = ({
  onOpenWhatsAppModal,
}) => {
  const handleClick = () => {
    trackConsentAwareEvent('floating_whatsapp_click');
    onOpenWhatsAppModal();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="WhatsApp London Traditional Roofing"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#128C7E] hover:bg-[#0E7468] text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Us
      </span>
    </button>
  );
};

interface WhatsAppModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({open, onClose, onNavigate}) => {
  const [message, setMessage] = useState(BUSINESS_CONTACT.whatsappPrefill);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const waHref = buildWhatsAppHref(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard rejection
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-sm overflow-hidden shadow-xl">
        <div className="bg-[#080B10] px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5 text-white">
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <h2 id="whatsapp-modal-title" className="font-display text-xl font-semibold">
              WhatsApp Enquiry — {BUSINESS_CONTACT.officialName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp dialog"
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            Your pre-filled quotation enquiry is ready to send via WhatsApp.
            {!BUSINESS_CONTACT.whatsappNumber &&
              ' If opening WhatsApp Web/App without a saved recipient number, select your London Traditional Roofing contact or submit your quotation directly below.'}
          </p>

          <div>
            <label htmlFor="wa-message-box" className="block text-xs font-semibold text-[#0B1324] mb-1.5">
              Pre-filled Enquiry Message
            </label>
            <textarea
              id="wa-message-box"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConsentAwareEvent('whatsapp_launch')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#128C7E] hover:bg-[#0E7468] transition-colors rounded-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open in WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B1324] border border-slate-300 hover:border-[#0B1324] rounded-sm transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Message'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('/request-a-free-quote');
              }}
              className="text-sm font-medium text-[#856322] hover:underline ml-auto"
            >
              Use Online Quote Form →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface CallModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const CallCallbackModal: React.FC<CallModalProps> = ({open, onClose, onNavigate}) => {
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [urgency, setUrgency] = useState('Urgent Roof Leak (24-Hour)');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const telHref = buildTelHref();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/[^\d+]/g, '');
    if (digits.length < 9) {
      setError('Please enter a valid UK telephone or mobile number.');
      return;
    }
    setError(null);
    try {
      const existing = JSON.parse(localStorage.getItem('ltr_callbacks') || '[]');
      localStorage.setItem(
        'ltr_callbacks',
        JSON.stringify([
          {phone: phone.trim(), postcode: postcode.trim().toUpperCase(), urgency, createdAt: new Date().toISOString()},
          ...existing,
        ].slice(0, 10))
      );
    } catch {
      // Ignore storage errors
    }
    trackConsentAwareEvent('callback_requested');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="call-modal-title"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-sm overflow-hidden shadow-xl">
        <div className="bg-[#080B10] px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5 text-white">
            <Phone className="w-5 h-5 text-[#C6A15B]" />
            <h2 id="call-modal-title" className="font-display text-xl font-semibold">
              24-Hour Priority Telephone & Callback
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            aria-label="Close telephone dialog"
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {telHref && BUSINESS_CONTACT.telephone ? (
            <div className="bg-[#0B1324] text-white p-4 rounded-sm flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#C6A15B]">Verified London Telephone</p>
                <p className="text-lg font-mono font-semibold">{BUSINESS_CONTACT.telephone}</p>
              </div>
              <a
                href={telHref}
                className="px-4 py-2 text-sm font-semibold bg-[#C6A15B] text-[#080B10] rounded-sm whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
              <p className="font-semibold text-[#0B1324] mb-1">
                {BUSINESS_CONTACT.officialName} · {BUSINESS_CONTACT.availability}
              </p>
              <p>
                Verified business telephone number has not yet been supplied in settings. Request an
                immediate 24-hour callback below or send your project details directly.
              </p>
            </div>
          )}

          {submitted ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#0B1324]">Callback Request Saved</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Your 24-hour priority callback request for <span className="font-mono">{phone}</span>{' '}
                    ({urgency}) has been recorded.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full py-2.5 text-sm font-semibold bg-[#0B1324] text-white rounded-sm"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="cb-phone" className="block text-sm font-semibold text-[#0B1324] mb-1">
                  Your Telephone / Mobile Number <span className="text-red-700">*</span>
                </label>
                <input
                  id="cb-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your UK number"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cb-postcode" className="block text-sm font-semibold text-[#0B1324] mb-1">
                    Postcode
                  </label>
                  <input
                    id="cb-postcode"
                    type="text"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                    placeholder="e.g. SW1X"
                    className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324]"
                  />
                </div>
                <div>
                  <label htmlFor="cb-urgency" className="block text-sm font-semibold text-[#0B1324] mb-1">
                    Enquiry Type
                  </label>
                  <select
                    id="cb-urgency"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-sm bg-white focus:outline-none focus:border-[#0B1324]"
                  >
                    <option>Urgent Roof Leak (24-Hour)</option>
                    <option>Free Quote Survey</option>
                    <option>Traditional / Slate Work</option>
                    <option>Flat Roof / Gutter Work</option>
                  </select>
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{error}</span>
                </p>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] rounded-sm transition-colors"
                >
                  Request 24-Hour Callback
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('/request-a-free-quote');
                  }}
                  className="text-xs font-medium text-[#0B1324] hover:underline"
                >
                  Full Quote Form →
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface ConsentModalProps {
  open: boolean;
  currentChoice: ConsentChoice;
  onAccept: () => void;
  onDecline: () => void;
  onClose: () => void;
}

export const ConsentPreferencesModal: React.FC<ConsentModalProps> = ({
  open,
  currentChoice,
  onAccept,
  onDecline,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-sm overflow-hidden shadow-xl">
        <div className="bg-[#080B10] px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5 text-white">
            <ShieldCheck className="w-5 h-5 text-[#C6A15B]" />
            <h2 id="consent-modal-title" className="font-display text-xl font-semibold">
              Cookie & Analytics Preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy preferences"
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-600">
          <p className="leading-relaxed">
            {BUSINESS_CONTACT.officialName} respects your privacy under UK GDPR and PECR guidelines.
            Essential storage keeps your form drafts and selected preferences working. Optional
            performance analytics only activate if you explicitly consent below.
          </p>

          <div className="bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
            <p className="font-semibold text-[#0B1324]">
              Current Analytics Consent Status:{' '}
              <span className="font-mono uppercase text-[#856322]">{currentChoice}</span>
            </p>
            <p>
              When accepted, anonymized navigation and quote-button interaction counts are recorded
              with no cross-site advertising trackers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onAccept}
              className="px-5 py-2.5 text-sm font-semibold bg-[#0B1324] text-white hover:bg-[#16233E] rounded-sm transition-colors"
            >
              Accept Optional Analytics
            </button>
            <button
              type="button"
              onClick={onDecline}
              className="px-5 py-2.5 text-sm font-medium text-[#0B1324] border border-slate-300 hover:border-[#0B1324] rounded-sm transition-colors"
            >
              Essential Only (Decline Analytics)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
