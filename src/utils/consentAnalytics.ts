export type ConsentChoice = 'pending' | 'accepted' | 'declined';

export interface AnalyticsSnapshot {
  consent: ConsentChoice;
  pageViews: number;
  ctaClicks: number;
  lastPath: string | null;
}

const CONSENT_KEY = 'ltr_analytics_consent_v1';
const STATS_KEY = 'ltr_analytics_metrics_v1';

export function getStoredConsent(): ConsentChoice {
  try {
    const val = localStorage.getItem(CONSENT_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return 'pending';
  } catch {
    return 'pending';
  }
}

export function saveConsent(choice: Exclude<ConsentChoice, 'pending'>): void {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
    if (choice === 'declined') {
      localStorage.removeItem(STATS_KEY);
    }
  } catch {
    // Ignore storage unavailability
  }
}

export function resetConsent(): void {
  try {
    localStorage.removeItem(CONSENT_KEY);
    localStorage.removeItem(STATS_KEY);
  } catch {
    // Ignore storage unavailability
  }
}

export function trackConsentAwarePageView(path: string): void {
  if (getStoredConsent() !== 'accepted') return;
  try {
    const raw = localStorage.getItem(STATS_KEY);
    const parsed = raw ? JSON.parse(raw) : {pageViews: 0, ctaClicks: 0};
    localStorage.setItem(
      STATS_KEY,
      JSON.stringify({
        pageViews: (parsed.pageViews || 0) + 1,
        ctaClicks: parsed.ctaClicks || 0,
        lastPath: path,
      })
    );
  } catch {
    // Ignore storage errors
  }
}

export function trackConsentAwareEvent(_label: string): void {
  if (getStoredConsent() !== 'accepted') return;
  try {
    const raw = localStorage.getItem(STATS_KEY);
    const parsed = raw ? JSON.parse(raw) : {pageViews: 0, ctaClicks: 0, lastPath: null};
    localStorage.setItem(
      STATS_KEY,
      JSON.stringify({
        pageViews: parsed.pageViews || 0,
        ctaClicks: (parsed.ctaClicks || 0) + 1,
        lastPath: parsed.lastPath || null,
      })
    );
  } catch {
    // Ignore storage errors
  }
}
