export interface BusinessContactConfig {
  officialName: string;
  category: string;
  location: string;
  experienceYears: string;
  rating: number;
  reviewCount: number;
  availability: string;
  suppliedReview: {
    quote: string;
    rating: number;
    label: string;
  };
  whatsappPrefill: string;
  // Uninvented contact fields remain null until verified business credentials are supplied
  telephone: string | null;
  whatsappNumber: string | null;
  email: string | null;
  streetAddress: string | null;
}

export const BUSINESS_CONTACT: BusinessContactConfig = {
  officialName: 'LONDON TRADITIONAL ROOFING',
  category: 'Roofing Contractor',
  location: 'London, United Kingdom',
  experienceYears: '15+ Years',
  rating: 5.0,
  reviewCount: 102,
  availability: 'Open 24 Hours',
  suppliedReview: {
    quote: 'Did great work with my new roof and were very professional.',
    rating: 5.0,
    label: 'Supplied Customer Review',
  },
  whatsappPrefill:
    'Hello London Traditional Roofing, I would like to enquire about your roofing services. Please provide more information and a quotation.',
  telephone: null,
  whatsappNumber: null,
  email: null,
  streetAddress: null,
};

export const LONDON_COVERAGE_ZONES = [
  {
    id: 'central-london',
    name: 'Central London',
    postcodes: 'WC1, WC2, EC1–EC4, SW1, W1',
    position: {lat: 51.5074, lng: -0.1278},
    focus: 'Heritage slate, leadwork & commercial flat roofing',
  },
  {
    id: 'knightsbridge-kensington',
    name: 'Knightsbridge & Kensington',
    postcodes: 'SW1X, SW3, SW7, W8',
    position: {lat: 51.4995, lng: -0.1636},
    focus: 'Period townhouse slate roofs, dormers & Code 5/6 lead flashings',
  },
  {
    id: 'westminster-mayfair',
    name: 'Westminster & Mayfair',
    postcodes: 'SW1A, SW1E, W1J, W1K',
    position: {lat: 51.5095, lng: -0.1425},
    focus: 'Mastic asphalt terraces, traditional clay & listed building roofing',
  },
  {
    id: 'hampstead-north',
    name: 'Hampstead & North London',
    postcodes: 'NW3, NW1, N1, N6',
    position: {lat: 51.5556, lng: -0.1778},
    focus: 'Traditional clay tiles, new roof installations & chimney leadwork',
  },
  {
    id: 'richmond-south-west',
    name: 'Chelsea, Fulham & Richmond',
    postcodes: 'SW6, SW10, SW13, TW9',
    position: {lat: 51.473, lng: -0.214},
    focus: 'Three-layer felt, liquid plastic roofs & rainwater guttering',
  },
  {
    id: 'greenwich-east',
    name: 'Greenwich, Canary Wharf & East London',
    postcodes: 'SE10, E14, E1, SE1',
    position: {lat: 51.4934, lng: -0.0098},
    focus: 'Commercial flat roofs, roof inspections & storm damage repairs',
  },
] as const;

export function buildWhatsAppHref(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || BUSINESS_CONTACT.whatsappPrefill);
  if (BUSINESS_CONTACT.whatsappNumber) {
    const clean = BUSINESS_CONTACT.whatsappNumber.replace(/[^\d]/g, '');
    return `https://wa.me/${clean}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}

export function buildTelHref(): string | null {
  if (!BUSINESS_CONTACT.telephone) return null;
  return `tel:${BUSINESS_CONTACT.telephone.replace(/\s+/g, '')}`;
}
