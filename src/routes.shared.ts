import type { ComponentType } from 'react'
import { matchRoutes } from 'react-router'
import { COUNTRIES } from './data/countries'
import { LOCATIONS } from './data/locations'

/**
 * Route definitions shared by the client (lazy) and server (eager) route tables.
 * `file` is the source path used to look the chunk up in Vite's build manifest.
 *
 * Static solution/feature slugs are served by the data-driven :slug pages; unknown slugs fall
 * through to the shared 404 view inside those pages. HVAC has its own bespoke page
 * (a static segment outranks :slug).
 */
const BASE_DEFS = [
  { path: '/', file: 'src/pages/HomePage.tsx' },
  { path: '/solutions/hvac-field-service-software', file: 'src/pages/HvacSolutionPage.tsx' },
  { path: '/solutions/:slug', file: 'src/pages/SolutionPage.tsx' },
  { path: '/features/:slug', file: 'src/pages/FeaturePage.tsx' },
  { path: '/pricing', file: 'src/pages/PricingPage.tsx' },
  { path: '/blog', file: 'src/pages/BlogPage.tsx' },
  { path: '/blog/:slug', file: 'src/pages/BlogPostPage.tsx' },
  { path: '/demo', file: 'src/pages/DemoPage.tsx' },
  { path: '/about', file: 'src/pages/AboutPage.tsx' },
  { path: '/contact', file: 'src/pages/ContactPage.tsx' },
  { path: '/privacy-policy', file: 'src/pages/legal/PrivacyPolicyPage.tsx' },
  { path: '/terms-and-conditions', file: 'src/pages/legal/TermsPage.tsx' },
  { path: '/refund-policy', file: 'src/pages/legal/RefundPolicyPage.tsx' },
  { path: '*', file: 'src/pages/NotFoundPage.tsx' },
] as const

/** Country landing pages share one data-driven page component; react-router ranks the static paths above '*'. */
const COUNTRY_DEFS = COUNTRIES.map((c) => ({ path: c.path, file: 'src/pages/CountryPage.tsx' as const }))

/** City landing pages (Salem …) share one data-driven page component too. */
const LOCATION_DEFS = LOCATIONS.map((l) => ({ path: l.path, file: 'src/pages/LocationPage.tsx' as const }))

export const ROUTE_DEFS = [...BASE_DEFS, ...COUNTRY_DEFS, ...LOCATION_DEFS]

export type PageFile = (typeof BASE_DEFS)[number]['file'] | 'src/pages/CountryPage.tsx' | 'src/pages/LocationPage.tsx'
export type PageModule = { default: ComponentType }

export interface PageRoute {
  /** react-router path pattern. */
  path: string
  file: PageFile
  load: () => Promise<PageModule>
  Component: ComponentType
}

/** Finds the page route for a URL path (same ranking react-router uses to render). */
export function matchIn(pages: PageRoute[], pathname: string): PageRoute | undefined {
  const matches = matchRoutes(
    pages.map((p) => ({ path: p.path, page: p })),
    pathname,
  )
  return (matches?.[0]?.route as unknown as { page: PageRoute } | undefined)?.page
}
