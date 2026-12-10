import {BUSINESS_CONTACT} from './config/business';
import {getServiceBySlugOrRoute} from './data/services';

export interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

export const STATIC_PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: `${BUSINESS_CONTACT.officialName} | Expert Roofing Services London`,
    description:
      'London Traditional Roofing provides professional roofing installations, traditional roofing, roof repairs, flat roofs, lead flashings, and guttering across London with 15+ years of experience.',
    canonicalPath: '/',
  },
  '/about-us': {
    title: `About Us | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Learn about London Traditional Roofing—over 15 years of traditional and modern residential and commercial roofing across London, rated 5.0 stars from 102 reviews.',
    canonicalPath: '/about-us',
  },
  '/our-roofing-services': {
    title: `Our 19 Roofing Services | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Explore all 19 specialist services from London Traditional Roofing: slate & clay roofs, new roofs, flat roofing, mastic asphalt, lead flashings, gutter repairs & 24-hour repairs.',
    canonicalPath: '/our-roofing-services',
  },
  '/traditional-roofing': {
    title: `Traditional Roofing London | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Traditional Roofing London specialists in Welsh slate, handmade clay tiles, heritage leadwork, and period property roof restorations across Knightsbridge and Greater London.',
    canonicalPath: '/traditional-roofing',
  },
  '/roof-repairs': {
    title: `Roof Repairs London | 24-Hour Repairs | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Fast, dependable Roof Repairs London and 24-hour emergency leak response for slipped slates, cracked tiles, storm damage, and chimney leaks.',
    canonicalPath: '/roof-repairs',
  },
  '/flat-roofing': {
    title: `Flat Roofing London | Felt, Asphalt & Liquid | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Flat Roofing London specialists installing three-layer felt, liquid plastic roofs, and traditional mastic asphalt for extensions, dormers, and terraces.',
    canonicalPath: '/flat-roofing',
  },
  '/new-roof-installation': {
    title: `New Roofs & New Roof Installation London | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Complete New Roofs London installations in natural slate, clay tile, and flat membranes with 15+ years experience and a 5.0-star customer rating.',
    canonicalPath: '/new-roof-installation',
  },
  '/gutter-repairs': {
    title: `Gutter Repairs London | Rainwater Systems | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Professional Gutter Repairs London for cast-iron, deep-flow, parapet, and lead-lined box gutters across residential and commercial properties.',
    canonicalPath: '/gutter-repairs',
  },
  '/roofing-projects': {
    title: `Roofing Projects Gallery | ${BUSINESS_CONTACT.officialName}`,
    description:
      'View traditional London roofs, roof replacements, flat roofing, lead flashing, gutter repairs, and before-and-after roofing restorations across London.',
    canonicalPath: '/roofing-projects',
  },
  '/customer-reviews': {
    title: `Customer Reviews (5.0 / 5 · 102 Reviews) | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Rated 5.0 out of 5 stars from 102 reviews. Read verified rating details for London Traditional Roofing.',
    canonicalPath: '/customer-reviews',
  },
  '/contact-us': {
    title: `Contact Us | 24-Hour London Roofers | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Contact London Traditional Roofing in London, United Kingdom. Open 24 hours for roof enquiries, WhatsApp consultations, and London coverage map.',
    canonicalPath: '/contact-us',
  },
  '/request-a-free-quote': {
    title: `Request a Free Quote | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Request a free, no-obligation roofing quotation across London. Upload roof photos and select from 19 specialist roofing services.',
    canonicalPath: '/request-a-free-quote',
  },
  '/privacy-policy': {
    title: `Privacy Policy | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Privacy Policy and cookie/analytics consent details for London Traditional Roofing.',
    canonicalPath: '/privacy-policy',
  },
  '/terms-and-conditions': {
    title: `Terms and Conditions | ${BUSINESS_CONTACT.officialName}`,
    description:
      'Website and quotation Terms and Conditions for London Traditional Roofing.',
    canonicalPath: '/terms-and-conditions',
  },
};

export function resolvePageMeta(path: string): PageMeta {
  const normalized = normalizePath(path);
  if (STATIC_PAGE_META[normalized]) {
    return STATIC_PAGE_META[normalized];
  }
  const service = getServiceBySlugOrRoute(normalized);
  if (service) {
    return {
      title: `${service.seoTitle} | ${BUSINESS_CONTACT.officialName}`,
      description: service.seoDescription,
      canonicalPath: service.route,
    };
  }
  return STATIC_PAGE_META['/'];
}

export function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  const cleaned = path.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned || '/';
}

export function syncDocumentSeo(path: string): void {
  const meta = resolvePageMeta(path);
  document.title = meta.title;

  const updateMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  updateMeta('meta[name="description"]', meta.description);
  updateMeta('meta[property="og:title"]', meta.title);
  updateMeta('meta[property="og:description"]', meta.description);
  updateMeta('meta[name="twitter:title"]', meta.title);
  updateMeta('meta[name="twitter:description"]', meta.description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', `${window.location.origin}${meta.canonicalPath}`);
}
