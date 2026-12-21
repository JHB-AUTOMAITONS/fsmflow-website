/**
 * Thin wrapper over the GA4 `gtag` that index.html already installs (nothing is loaded or configured here).
 * It does nothing when gtag is missing (SSR, blocked scripts, tests), so it is always safe to call.
 * Page views are NOT sent from here: GA4 enhanced measurement already records one per route change.
 */
type Gtag = (command: 'event', name: string, params?: Record<string, string | number>) => void

export function trackEvent(name: string, params?: Record<string, string | number>): void {
  if (typeof window === 'undefined') return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof gtag === 'function') gtag('event', name, params)
}
