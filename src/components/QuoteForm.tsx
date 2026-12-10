import {AlertCircle, CheckCircle2, ImagePlus, Trash2, Upload} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import {ROOFING_SERVICES} from '../data/services';
import {trackConsentAwareEvent} from '../utils/consentAnalytics';

interface UploadedPhoto {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
}

interface QuoteFormProps {
  preselectedService?: string;
  onSuccess?: (referenceId: string) => void;
}

const UK_POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const QuoteForm: React.FC<QuoteFormProps> = ({preselectedService, onSuccess}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [service, setService] = useState(
    preselectedService || ROOFING_SERVICES[0].title
  );
  const [details, setDetails] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const nextPhotos: UploadedPhoto[] = [];
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setErrors((prev) => ({
          ...prev,
          photos: 'Only image files (JPG, PNG, WEBP, HEIC) can be attached.',
        }));
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          photos: 'Each uploaded roof photo must be under 10 MB.',
        }));
        continue;
      }
      const previewUrl = URL.createObjectURL(file);
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      nextPhotos.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        sizeLabel: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
        previewUrl,
      });
    }

    if (nextPhotos.length > 0) {
      setErrors((prev) => {
        const copy = {...prev};
        delete copy.photos;
        return copy;
      });
      setPhotos((prev) => [...prev, ...nextPhotos].slice(0, 6));
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/[^\d+]/g, '');
    if (digits.length < 9) {
      nextErrors.phone = 'Please enter a valid UK telephone or mobile number.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!UK_POSTCODE_REGEX.test(postcode.trim())) {
      nextErrors.postcode = 'Please enter a valid London / UK postcode (e.g. SW1X 7XL).';
    }
    if (details.trim().length < 10) {
      nextErrors.details = 'Please provide a brief description of your roof or enquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refId = `LTR-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('ltr_quote_submissions') || '[]');
      localStorage.setItem(
        'ltr_quote_submissions',
        JSON.stringify([
          {
            referenceId: refId,
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            postcode: postcode.trim().toUpperCase(),
            service,
            details: details.trim(),
            photoCount: photos.length,
            createdAt: new Date().toISOString(),
          },
          ...existing,
        ].slice(0, 10))
      );
    } catch {
      // Ignore storage failures
    }

    trackConsentAwareEvent('quote_submitted');
    setSubmittedRef(refId);
    if (onSuccess) onSuccess(refId);
  };

  if (submittedRef) {
    return (
      <div className="bg-white border border-slate-200 p-8 sm:p-10 rounded-sm space-y-6">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-800">
              Quotation Request Recorded
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#0B1324]">
              Thank You, {name.trim()}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your free quotation request for <strong className="text-[#0B1324]">{service}</strong>{' '}
              at postcode <strong className="font-mono text-[#0B1324]">{postcode.toUpperCase()}</strong>{' '}
              has been saved under reference{' '}
              <span className="font-mono font-semibold text-[#0B1324]">{submittedRef}</span>.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 space-y-1.5">
          <p>
            <span className="font-semibold text-[#0B1324]">Selected Service:</span> {service}
          </p>
          <p>
            <span className="font-semibold text-[#0B1324]">Contact Number:</span> {phone}
          </p>
          <p>
            <span className="font-semibold text-[#0B1324]">Attached Roof Photos:</span>{' '}
            {photos.length} {photos.length === 1 ? 'image' : 'images'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setName('');
              setPhone('');
              setEmail('');
              setPostcode('');
              setDetails('');
              setPhotos([]);
            }}
            className="px-5 py-2.5 text-sm font-semibold bg-[#0B1324] text-white hover:bg-[#16233E] transition-colors rounded-sm"
          >
            Submit Another Quote Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 p-6 sm:p-10 rounded-sm space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-name" className="block text-sm font-semibold text-[#0B1324] mb-1.5">
            Customer Name <span className="text-red-700">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324] focus:ring-1 focus:ring-[#0B1324]"
            required
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#0B1324] mb-1.5">
            Phone Number <span className="text-red-700">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="UK telephone or mobile"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324] focus:ring-1 focus:ring-[#0B1324]"
            required
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-email" className="block text-sm font-semibold text-[#0B1324] mb-1.5">
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="quote-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.co.uk"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324] focus:ring-1 focus:ring-[#0B1324]"
            required
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-postcode" className="block text-sm font-semibold text-[#0B1324] mb-1.5">
            Property Postcode <span className="text-red-700">*</span>
          </label>
          <input
            id="quote-postcode"
            type="text"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value.toUpperCase())}
            placeholder="e.g. SW1X 7XL"
            className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324] focus:ring-1 focus:ring-[#0B1324]"
            required
          />
          {errors.postcode && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.postcode}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="quote-service" className="block text-sm font-semibold text-[#0B1324] mb-1.5">
          Roofing Service Required <span className="text-red-700">*</span>
        </label>
        <select
          id="quote-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm bg-white focus:outline-none focus:border-[#0B1324] focus:ring-1 focus:ring-[#0B1324]"
        >
          {ROOFING_SERVICES.map((item) => (
            <option key={item.id} value={item.title}>
              {item.index}. {item.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="quote-details" className="block text-sm font-semibold text-[#0B1324] mb-1.5">
          Project Details <span className="text-red-700">*</span>
        </label>
        <textarea
          id="quote-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Describe your roof type, symptoms (e.g. leak location, slipped slate, flat roof renewal), property storeys, and urgency..."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0B1324] focus:ring-1 focus:ring-[#0B1324]"
          required
        />
        {errors.details && (
          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.details}</span>
          </p>
        )}
      </div>

      {/* Photo Upload */}
      <div>
        <label className="block text-sm font-semibold text-[#0B1324] mb-1.5">
          Photo Upload <span className="text-xs font-normal text-slate-500">(Optional — up to 6 roof photos)</span>
        </label>
        <div className="border border-dashed border-slate-300 bg-slate-50/70 p-5 rounded-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <ImagePlus className="w-5 h-5 text-[#856322] shrink-0" />
              <span>Attach photos of leaks, slates, gutters, or flat roof areas for faster assessment.</span>
            </div>
            <label className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1324] bg-white border border-slate-300 hover:border-[#0B1324] cursor-pointer rounded-sm whitespace-nowrap shrink-0 transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>Select Photos</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>
          </div>

          {errors.photos && (
            <p className="mt-2 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.photos}</span>
            </p>
          )}

          {photos.length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="relative border border-slate-200 bg-white rounded-sm overflow-hidden"
                >
                  <img
                    src={photo.previewUrl}
                    alt={photo.name}
                    className="w-full h-24 object-cover"
                  />
                  <div className="p-2 flex items-center justify-between gap-2 text-xs">
                    <span className="truncate text-slate-700">{photo.name}</span>
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      aria-label={`Remove ${photo.name}`}
                      className="text-slate-400 hover:text-red-700 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-[#080B10] bg-[#C6A15B] hover:bg-[#D4B373] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1324]"
      >
        Submit Free Quote Request
      </button>
    </form>
  );
};
