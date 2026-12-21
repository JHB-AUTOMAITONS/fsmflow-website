import { useEffect } from 'react'
import { trackEvent } from './analytics'

/**
 * GA4 events for a local landing page, using the gtag that index.html already installs:
 *   location_landing_view – once per visit to the page
 *   book_demo_click       – any link to /demo (header, hero, section and closing CTAs)
 *   whatsapp_click        – any wa.me link (including the floating WhatsApp button)
 * One delegated listener covers every CTA without touching the shared components. Page views themselves
 * are still sent by GA4 enhanced measurement (see README → Analytics), so nothing is double-counted.
 */
export function useLocationTracking(location: string | undefined) {
  useEffect(() => {
    if (!location) return
    trackEvent('location_landing_view', { location })
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest?.('a')
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      const placement = anchor.closest('header') ? 'header' : (anchor.closest('section')?.getAttribute('aria-labelledby') ?? 'page')
      if (href.startsWith('https://wa.me/')) trackEvent('whatsapp_click', { location, placement })
      else if (href === '/demo' || href.startsWith('/demo?')) trackEvent('book_demo_click', { location, placement })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [location])
}
