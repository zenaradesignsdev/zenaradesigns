/**
 * Tiny GA4 event helper. `window.gtag` is defined by the inline snippet in
 * src/components/GoogleAnalytics.tsx — only on the production hostname, never
 * in dev, previews or automated browsers — so this is a no-op everywhere else.
 * Calls made before gtag.js has loaded are queued in dataLayer and sent once it
 * arrives, so nothing here waits on the network.
 *
 * Event names are documented in GOOGLE-INTEGRATIONS.md §8.
 */
type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: EventParams = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', event, params);
  } catch {
    // Analytics must never break the page.
  }
}
