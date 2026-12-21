/**
 * City / local landing pages. One primary keyword = one page; the URL slug, H1 and title all lead with
 * "field service management software in <city>". Page content lives in `locationPages.ts`.
 *
 * These are separate from the country pages (`countries.ts`) so the "Countries" menu stays unchanged;
 * locations appear under Solutions → By Location.
 */
export interface LocationMeta {
  slug: string
  path: string
  /** Short name for menus and anchor text, e.g. "Salem". */
  name: string
  /** Menu label, e.g. "Salem, Tamil Nadu". */
  navLabel: string
  h1: string
  /** Exact-match primary keyword (case as it appears in the title and H1). */
  primaryKeyword: string
  secondaryKeywords: string[]
  seoTitle: string
  seoDescription: string
  /** One line for menus and cards. */
  tagline: string
}

export const LOCATIONS: LocationMeta[] = [
  {
    slug: 'field-service-management-software-salem',
    path: '/field-service-management-software-salem',
    name: 'Salem',
    navLabel: 'Salem, Tamil Nadu',
    h1: 'Field Service Management Software in Salem',
    primaryKeyword: 'field service management software in salem',
    secondaryKeywords: [
      'Field Service Software Salem',
      'Service Management Software Salem',
      'HVAC Software Salem',
      'HVAC Service Management Software',
      'AMC Management Software',
      'Work Order Management Software',
      'Technician Management Software',
      'AC Service Management Software',
      'Service Business Software Salem',
    ],
    seoTitle: 'Field Service Management Software in Salem | FSMFlow',
    // Keeps the supplied wording; opens with the exact primary keyword so the phrase is present in the description.
    seoDescription:
      'Field service management software in Salem: track technicians, customer requests, work orders, AMC contracts, inventory and billing in one FSMFlow platform.',
    tagline: 'Technicians, work orders, AMC, inventory and billing',
  },
]

export const getLocationByPath = (path: string) => LOCATIONS.find((l) => l.path === path.replace(/\/$/, ''))

export const isLocationPath = (path: string) => LOCATIONS.some((l) => l.path === path.replace(/\/$/, ''))
