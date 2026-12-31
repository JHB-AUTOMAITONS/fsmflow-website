import { AirVent, ClipboardCheck, BarChart3, FileText, Briefcase, Cctv, ClipboardList, Compass, FileSignature, HardHat, Navigation, Package, ReceiptText, Route, Smartphone, SunMedium, Users, Wrench, TriangleAlert, Calculator, type LucideIcon } from 'lucide-react'
import { CCTV_ARTICLE, CONSTRUCTION_ARTICLE, HVAC_ARTICLE, SERVICE_BUSINESS_ARTICLE, SOLAR_ARTICLE, CMMS_ARTICLE, MOBILE_FSM_ARTICLE, SERVICE_CONTRACT_ARTICLE, SERVICE_REPORT_FORMAT_ARTICLE, SERVICE_REQUEST_MANAGEMENT_ARTICLE, AC_SERVICE_SOFTWARE_ARTICLE, TECHNICIAN_SCHEDULING_ARTICLE, SOLAR_SOFTWARE_BUYERS_ARTICLE, CCTV_PROJECT_MANAGEMENT_ARTICLE, INDUSTRIAL_MAINTENANCE_ARTICLE, WEB_MAINTENANCE_NIGERIA_ARTICLE, DISPATCH_SOFTWARE_ARTICLE, PREVENTIVE_MAINTENANCE_ARTICLE, WHAT_IS_FSM_ARTICLE, FIELD_SERVICE_INDUSTRY_SOFTWARE_ARTICLE, FIELD_SERVICE_INDUSTRY_SOFTWARE_FAQS, FIELD_WORKFORCE_ARTICLE, FIELD_WORKFORCE_FAQS, CONTRACT_MANAGEMENT_ARTICLE, CONTRACT_MANAGEMENT_FAQS, SOLAR_FSM_ARTICLE, SOLAR_FSM_FAQS, FSA_ARTICLE, FSA_FAQS, JOB_CARD_ARTICLE, JOB_CARD_FAQS, WORK_ORDER_ARTICLE, WORK_ORDER_FAQS, CSRM_ARTICLE, CSRM_FAQS, AC_SRI_LANKA_ARTICLE, AC_SRI_LANKA_FAQS, FM_SINGAPORE_ARTICLE, FM_SINGAPORE_FAQS, HVAC_INVENTORY_ARTICLE, HVAC_INVENTORY_FAQS, SOLAR_ASM_ARTICLE, SOLAR_ASM_FAQS, CMMS_INDIA_ARTICLE, CMMS_INDIA_FAQS, FSR_ARTICLE, FSR_FAQS, FSMC_ARTICLE, FSMC_FAQS, HVAC_AMC_PRICING_ARTICLE, HVAC_AMC_PRICING_FAQS, AC_SERVICE_CHECKLIST_ARTICLE, AC_SERVICE_CHECKLIST_FAQS, HVAC_FTFR_ARTICLE, HVAC_FTFR_FAQS, QUOTATION_FORMAT_ARTICLE, QUOTATION_FORMAT_FAQS, JOB_CARD_FORMAT_ARTICLE, JOB_CARD_FORMAT_FAQS, WORK_ORDER_FORMAT_ARTICLE, WORK_ORDER_FORMAT_FAQS, AMC_SOFTWARE_ARTICLE, AMC_SOFTWARE_FAQS, PM_SOFTWARE_ARTICLE, PM_SOFTWARE_FAQS, AC_INSTALL_ARTICLE, AC_INSTALL_FAQS, TECH_APP_ARTICLE, TECH_APP_FAQS } from './blogArticles'

/**
 * Blog content model.
 *
 * To publish a real article: set `status: 'published'`, add `publishedAt`
 * (ISO date), `author`, a `body` and an `image`. The article then automatically
 * gets a /blog/<slug> page, a sitemap entry and a link from the /blog listing.
 * `npm run audit:images` fails the build if a published post has no `image`
 * or the file it points to is missing from `public/`.
 *
 * While `status` is 'upcoming' the post is shown on /blog as a placeholder
 * card and NO public URL is created (the approved site structure in FSM.docx
 * contains /blog only — no article pages yet). Give upcoming posts an `image`
 * too once one is available, since the placeholder card already renders it.
 *
 * `image` must depict the post's actual subject (see BlogImage.tsx) — never
 * reuse one post's photo for an unrelated topic. If a post's topic changes
 * materially during an edit, re-check (and if needed replace) its `image`
 * rather than leaving the old one in place. Until a suitable photo exists,
 * leave `image` unset: BlogCard/FeaturedBlogCard/BlogArticle fall back to the
 * decorative PostArt cover rather than showing a broken or misleading image.
 */
export const BLOG_CATEGORIES = [
  'HVAC',
  'CCTV',
  'Solar',
  'Construction',
  'Field Service',
  'Business Automation',
  'Technician Management',
  'Service Management',
  'Industry Insights',
] as const

export type BlogCategory = (typeof BLOG_CATEGORIES)[number]

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'callout'; text: string }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  readMinutes: number
  status: 'published' | 'upcoming'
  icon: LucideIcon
  accent: 'brand' | 'aqua' | 'iris' | 'mint' | 'heat'
  /**
   * The real featured photo. `src` is a root-relative path to a file under
   * `public/` (e.g. "/blog-images/hvac-technician-amc.jpg"). `alt` must describe
   * what the photo actually shows, in context — not the post title restated.
   * `position` is a CSS object-position value for when the aspect ratio crops
   * the photo (defaults to "center"); use it to keep the real subject in frame.
   */
  image?: { src: string; alt: string; position?: string }
  publishedAt?: string
  updatedAt?: string
  author?: string
  body?: BlogBlock[]
  /** FAQs shown in the body. When set, the article page also emits matching FAQPage JSON-LD. */
  faqs?: { q: string; a: string }[]
  /** Full <title> override (include the brand suffix yourself). Defaults to "<title> | FSMFlow", shortened to 60 chars. */
  seoTitle?: string
  /** Meta description override. Defaults to the excerpt. */
  seoDescription?: string
  /** Exact-match primary keyword this post targets (documentation + audit; not rendered). */
  primaryKeyword?: string
  /** Supporting keywords the body should contain naturally (documentation + audit; not rendered). */
  secondaryKeywords?: string[]
  /** The solution page this post supports (internal-link target, documentation + audit). */
  supports?: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'hvac-technician-management-amc-renewals',
    title: 'HVAC Technician Management: Jobs, Service Visits and AMC Renewals',
    seoTitle: 'HVAC Technician Management for AC Service Teams | FSMFlow',
    seoDescription:
      'HVAC technician management made practical: organise service jobs, dispatch, spare parts and AMC renewals so an AC service team stops depending on memory.',
    excerpt:
      'A practical guide to dispatching technicians, running service jobs, carrying the right spare parts and never missing an AMC renewal.',
    category: 'HVAC',
    readMinutes: 8,
    status: 'published',
    icon: AirVent,
    accent: 'aqua',
    publishedAt: '2026-10-12',
    author: 'FSMFlow Team',
    primaryKeyword: 'HVAC technician management',
    supports: '/solutions/hvac-field-service-software',
    body: HVAC_ARTICLE,
  },
  {
    slug: 'cctv-amc-format-installation-service-renewals',
    title: 'CCTV AMC Format and Management: Installation Jobs, Service and Renewals',
    seoTitle: 'CCTV AMC Format & Management for Installers | FSMFlow',
    seoDescription:
      'A practical CCTV AMC format plus a workflow for managing installation jobs, maintenance visits and AMC renewals in a CCTV installation business.',
    excerpt:
      'What a CCTV AMC contract should cover, and how to run surveys, installations, service visits and renewals so nothing lapses.',
    category: 'CCTV',
    readMinutes: 8,
    status: 'published',
    icon: Cctv,
    accent: 'iris',
    publishedAt: '2026-10-12',
    author: 'FSMFlow Team',
    primaryKeyword: 'CCTV AMC format',
    supports: '/solutions/cctv-software',
    body: CCTV_ARTICLE,
  },
  {
    slug: 'solar-installation-project-management',
    title: 'Solar Installation Project Management: Leads, Site Surveys and Projects',
    seoTitle: 'Solar Installation Project Management Guide | FSMFlow',
    seoDescription:
      'Solar installation project management for Indian EPC and rooftop teams: follow up leads, record site surveys, run installations and plan after-sales service.',
    excerpt:
      'From first enquiry to after-sales service: how to follow up leads, record site surveys and run solar installation projects without losing track.',
    category: 'Solar',
    readMinutes: 6,
    status: 'published',
    icon: SunMedium,
    accent: 'heat',
    publishedAt: '2026-10-12',
    author: 'FSMFlow Team',
    primaryKeyword: 'solar installation project management',
    supports: '/solutions/solar-software',
    body: SOLAR_ARTICLE,
  },
  {
    slug: 'construction-site-management-field-teams-updates',
    title: 'Construction Site Management: Jobs, Field Teams and Project Updates',
    seoTitle: 'Construction Site Management for Contractors | FSMFlow',
    seoDescription:
      'Construction site management for contractors: define site jobs, plan field teams, control materials and send clear project updates to clients.',
    excerpt:
      'Practical ways for contractors to define site jobs, coordinate field teams, plan materials and keep clients updated.',
    category: 'Construction',
    readMinutes: 6,
    status: 'published',
    icon: HardHat,
    accent: 'mint',
    publishedAt: '2026-10-12',
    author: 'FSMFlow Team',
    primaryKeyword: 'construction site management',
    supports: '/solutions/construction-management-software',
    body: CONSTRUCTION_ARTICLE,
  },
  {
    slug: 'best-field-service-management-software-small-business',
    title: 'Best Field Service Management Software for Small Business: How to Choose',
    seoTitle: 'Best Field Service Management Software for Small Business',
    seoDescription:
      'Looking for the best field service management software for small business? Use this practical checklist to compare tools, test them and roll one out.',
    excerpt:
      'A buyer’s checklist for small Indian service businesses: what field service software does, what to test, and what not to over-buy.',
    category: 'Field Service',
    readMinutes: 6,
    status: 'published',
    icon: Briefcase,
    accent: 'brand',
    publishedAt: '2026-10-12',
    author: 'FSMFlow Team',
    primaryKeyword: 'best field service management software for small business',
    supports: '/solutions/service-business-management-software',
    body: SERVICE_BUSINESS_ARTICLE,
  },
  {
    slug: 'what-is-field-service-management',
    title: "What Is Field Service Management? A Beginner's Guide",
    seoTitle: 'What Is Field Service Management? A Beginner Guide | FSMFlow',
    seoDescription:
      'What is field service management? Learn the process, key benefits, common challenges and how software helps improve field service technician productivity.',
    excerpt:
      'A clear, practical introduction to field service management: what it means, how the process works, its real benefits and challenges, and where software fits in.',
    category: 'Industry Insights',
    readMinutes: 7,
    status: 'published',
    icon: Compass,
    accent: 'brand',
    publishedAt: '2026-10-16',
    author: 'FSMFlow Team',
    primaryKeyword: 'what is field service management',
    supports: '/solutions/service-business-management-software',
    body: WHAT_IS_FSM_ARTICLE,
  },
  {
    slug: 'preventive-maintenance-guide-sri-lanka',
    title: 'Preventive Maintenance: A Practical Guide for Service Businesses in Sri Lanka',
    seoTitle: 'Preventive Maintenance Guide for Sri Lanka Service Teams',
    seoDescription:
      'Learn how preventive maintenance helps Sri Lankan service businesses reduce equipment downtime, plan maintenance schedules and manage service work.',
    excerpt:
      'What preventive maintenance is, how it differs from reactive maintenance, and how to build a schedule, checklist and service records that a Sri Lankan service team can keep up.',
    category: 'Service Management',
    readMinutes: 8,
    status: 'published',
    icon: Wrench,
    accent: 'aqua',
    publishedAt: '2026-10-21',
    author: 'FSMFlow Team',
    primaryKeyword: 'preventive maintenance',
    supports: '/features/warranty-management-software',
    body: PREVENTIVE_MAINTENANCE_ARTICLE,
  },
  {
    slug: 'field-service-dispatch-software-malaysia',
    title: 'How Field Service Dispatch Software Helps Malaysian Businesses Improve Service Efficiency',
    seoTitle: 'Field Service Dispatch Software for Malaysian Businesses',
    seoDescription:
      'Field service dispatch software helps Malaysian teams assign jobs faster, schedule technicians and track progress. See how it works and what to look for.',
    excerpt:
      'How dispatch software helps Malaysian AC, CCTV, solar and maintenance teams assign jobs, schedule technicians and see job status, plus what to look for when choosing one.',
    category: 'Field Service',
    readMinutes: 8,
    status: 'published',
    icon: Navigation,
    accent: 'brand',
    publishedAt: '2026-10-22',
    author: 'FSMFlow Team',
    primaryKeyword: 'field service dispatch software',
    supports: '/features/work-order-management-software',
    body: DISPATCH_SOFTWARE_ARTICLE,
  },
  {
    slug: 'computerized-maintenance-management-software-south-africa',
    title: 'Computerized Maintenance Management Software in South Africa: Benefits, Features, and How to Choose the Right Solution',
    seoTitle: 'Computerized Maintenance Management Software in South Africa',
    seoDescription:
      'Computerized maintenance management software explained for South African teams: key features, benefits and how to choose a CMMS that fits your workflow.',
    excerpt:
      'What computerized maintenance management software does, which features matter, and how a South African maintenance or field service team can choose a solution.',
    category: 'Service Management',
    readMinutes: 9,
    status: 'published',
    icon: ClipboardList,
    accent: 'iris',
    publishedAt: '2026-10-26',
    author: 'FSMFlow Team',
    primaryKeyword: 'Computerized Maintenance Management Software',
    supports: '/features/work-order-management-software',
    body: CMMS_ARTICLE,
  },
  {
    slug: 'web-based-maintenance-management-software-nigeria',
    title: 'Web Based Maintenance Management Software in Nigeria: A Complete Guide for Businesses',
    seoTitle: 'Web Based Maintenance Management Software in Nigeria | FSMFlow',
    seoDescription:
      'Web based maintenance management software helps Nigerian teams track work orders, assets and maintenance schedules. See what to look for and book a demo.',
    excerpt:
      'What browser-based maintenance software does, which features matter, and how Nigerian maintenance and field service teams can evaluate their options.',
    category: 'Service Management',
    readMinutes: 8,
    status: 'published',
    icon: Wrench,
    accent: 'mint',
    publishedAt: '2026-10-27',
    author: 'FSMFlow Team',
    primaryKeyword: 'Web Based Maintenance Management Software',
    secondaryKeywords: ['Preventive Maintenance Software', 'Work Order Management Software', 'Maintenance Management Software'],
    supports: '/features/work-order-management-software',
    body: WEB_MAINTENANCE_NIGERIA_ARTICLE,
  },
  {
    slug: 'mobile-field-service-management-software',
    title: 'Mobile Field Service Management Software: A Complete Guide for Service Businesses',
    seoTitle: 'Mobile Field Service Management Software Guide | FSMFlow',
    seoDescription:
      'Mobile field service management software explained: features to look for, how it helps AC, CCTV, solar and construction teams, and how to choose.',
    excerpt:
      'What mobile field service management software does, the features to evaluate, and how AC, CCTV, solar and construction teams can choose a solution.',
    category: 'Field Service',
    readMinutes: 9,
    status: 'published',
    publishedAt: '2026-10-28',
    icon: Smartphone,
    accent: 'brand',
    author: 'FSMFlow Team',
    primaryKeyword: 'Mobile Field Service Management Software',
    secondaryKeywords: ['Field Service Management App', 'Mobile Workforce Management Software', 'Field Service Technician App'],
    supports: '/features/field-service-app',
    body: MOBILE_FSM_ARTICLE,
  },
  {
    slug: 'service-report-format-ac-cctv-solar',
    title: 'Service Report Format: What AC, CCTV and Solar Service Businesses Should Include',
    seoTitle: 'Service Report Format for AC, CCTV & Solar Services',
    seoDescription:
      'Learn what a service report format should include, with practical examples for AC, CCTV and solar service businesses and tips for improving digital reporting.',
    excerpt:
      'The fields a service report should contain, with sample templates for AC, CCTV and solar visits, and how to keep reports consistent.',
    category: 'Field Service',
    readMinutes: 9,
    status: 'published',
    icon: ClipboardCheck,
    accent: 'aqua',
    publishedAt: '2026-10-30',
    author: 'FSMFlow Team',
    primaryKeyword: 'service report format',
    secondaryKeywords: ['AC service report format', 'field service report format', 'CCTV service report format', 'solar service report format', 'AC maintenance checklist'],
    supports: '/features/work-order-management-software',
    body: SERVICE_REPORT_FORMAT_ARTICLE,
  },
  {
    slug: 'service-contract-management-software',
    title: 'Service Contract Management Software: How to Manage Contracts, Renewals and Service Visits',
    seoTitle: 'Service Contract Management Software Guide | FSMFlow',
    seoDescription:
      'Service contract management software explained: how to track contracts, renewals and service visits, and what to look for. Built for Indian service teams.',
    excerpt:
      'How to keep service contracts, renewals and scheduled visits under control, the features to look for, and how to choose a tool.',
    category: 'Service Management',
    readMinutes: 8,
    status: 'published',
    icon: FileSignature,
    accent: 'heat',
    publishedAt: '2026-11-02',
    author: 'FSMFlow Team',
    primaryKeyword: 'Service Contract Management Software',
    secondaryKeywords: ['Service Contract Software', 'HVAC Service Software', 'HVAC Maintenance Software', 'Service Agreement Management', 'Service Contract Renewal Management'],
    supports: '/features/warranty-management-software',
    body: SERVICE_CONTRACT_ARTICLE,
  },
  {
    slug: 'service-request-management-for-service-businesses',
    title: 'Service Request Management: How Service Businesses Turn Requests into Completed Jobs',
    seoTitle: 'Service Request Management for Service Businesses | FSMFlow',
    seoDescription:
      'Service request management for service businesses: how to capture requests, assign technicians and track jobs to completion, plus features to look for.',
    excerpt:
      'How AC, CCTV, solar and construction teams can capture every service request, assign it, track it and bill it, and which features to look for.',
    category: 'Service Management',
    readMinutes: 9,
    status: 'published',
    icon: ClipboardList,
    accent: 'brand',
    publishedAt: '2026-11-03',
    author: 'FSMFlow Team',
    primaryKeyword: 'Service Request Management',
    secondaryKeywords: ['Service Management Software', 'Service Management System', 'Service Business Software', 'Field Service Management', 'Service Business Automation', 'Technician Management Software', 'Service Scheduling Software'],
    supports: '/solutions/service-business-management-software',
    body: SERVICE_REQUEST_MANAGEMENT_ARTICLE,
  },
  {
    slug: 'how-to-choose-ac-service-management-software',
    title: 'How to Choose the Right AC Service Management Software for Your Business',
    seoTitle: 'AC Service Management Software: How to Choose | FSMFlow',
    seoDescription:
      'Choosing AC service management software? Compare 10 must-have features, AMC and technician tools, plus a buyer checklist for Indian AC and HVAC businesses.',
    excerpt:
      'A buyer’s guide for AC and HVAC businesses: the challenges software solves, 10 features to check, manual vs digital, and how to choose.',
    category: 'HVAC',
    readMinutes: 9,
    status: 'published',
    icon: AirVent,
    accent: 'aqua',
    publishedAt: '2026-11-04',
    author: 'FSMFlow Team',
    primaryKeyword: 'AC service management software',
    secondaryKeywords: ['HVAC service management software', 'AC service software', 'AC repair management software', 'HVAC business management software', 'AC technician management software', 'AMC management software', 'HVAC scheduling software', 'field service management software', 'AC service tracking software', 'HVAC work order management software'],
    supports: '/solutions/hvac-field-service-software',
    body: AC_SERVICE_SOFTWARE_ARTICLE,
  },
  {
    slug: 'technician-scheduling-software-for-service-businesses',
    title: 'How Technician Scheduling Software Improves Service Business Operations',
    seoTitle: 'Technician Scheduling Software: Key Benefits | FSMFlow',
    seoDescription:
      'Technician scheduling software helps service teams assign jobs, avoid clashes and track work. See benefits, features and how to choose for AC, CCTV and solar.',
    excerpt:
      'How technician scheduling software helps AC, CCTV, solar and contracting teams assign jobs, avoid clashes and track work, plus the features to look for.',
    category: 'Technician Management',
    readMinutes: 9,
    status: 'published',
    icon: Users,
    accent: 'mint',
    publishedAt: '2026-11-05',
    author: 'FSMFlow Team',
    primaryKeyword: 'technician scheduling software',
    secondaryKeywords: ['field technician scheduling software', 'field service scheduling software', 'technician management software', 'employee scheduling software', 'service technician management software', 'workforce scheduling software', 'field service management software', 'technician dispatch software', 'job scheduling software', 'service appointment scheduling software'],
    supports: '/features/employee-management-software',
    body: TECHNICIAN_SCHEDULING_ARTICLE,
  },
  {
    slug: 'best-solar-installation-software-for-service-businesses',
    title: 'Best Solar Installation Software for Installation and Service Businesses',
    seoTitle: 'Best Solar Installation Software: How to Choose | FSMFlow',
    seoDescription:
      'Looking for the best solar installation software? Compare must-have features, manual vs software, and how to choose for installation, EPC and AMC businesses.',
    excerpt:
      'A buyer’s guide for solar installers, EPC teams and AMC providers: the challenges, 10 features to check, manual vs software, and how to choose.',
    category: 'Solar',
    readMinutes: 9,
    status: 'published',
    icon: SunMedium,
    accent: 'heat',
    publishedAt: '2026-11-06',
    author: 'FSMFlow Team',
    primaryKeyword: 'solar installation software',
    secondaryKeywords: ['solar business management software', 'solar project management software', 'solar service management software', 'solar installation management software', 'solar EPC software', 'solar maintenance management software', 'solar field service management software', 'solar technician management software', 'solar work order management software', 'solar AMC management software'],
    supports: '/solutions/solar-software',
    body: SOLAR_SOFTWARE_BUYERS_ARTICLE,
  },
  {
    slug: 'cctv-installation-project-management',
    title: 'CCTV Installation Project Management: How to Manage Projects and Maintenance Contracts',
    seoTitle: 'CCTV Installation Project Management & AMC Guide | FSMFlow',
    seoDescription:
      'CCTV installation project management made practical: run enquiries, installers and AMC contracts with a clear step-by-step process and a software checklist.',
    excerpt:
      'A step-by-step guide for CCTV installers: run multiple installation projects, manage AMC contracts and maintenance visits, and choose the right software.',
    category: 'CCTV',
    readMinutes: 9,
    status: 'published',
    icon: Cctv,
    accent: 'iris',
    publishedAt: '2026-11-10',
    author: 'FSMFlow Team',
    primaryKeyword: 'CCTV installation project management',
    secondaryKeywords: ['CCTV maintenance management', 'CCTV service management software', 'CCTV installation management software', 'CCTV AMC management', 'CCTV technician management', 'Security system maintenance software', 'CCTV service tracking', 'CCTV work order management'],
    supports: '/solutions/cctv-software',
    body: CCTV_PROJECT_MANAGEMENT_ARTICLE,
  },
  {
    slug: 'industrial-maintenance-management',
    title: 'Industrial Maintenance Management: How Software Improves Operations',
    seoTitle: 'Industrial Maintenance Management: Software Guide | FSMFlow',
    seoDescription:
      'Industrial maintenance management explained: reactive vs preventive maintenance, work orders, scheduling and the software features to look for in your team.',
    excerpt:
      'The types of industrial maintenance, the problems software solves, the features to look for and how to choose, with a clear view of where FSMFlow fits.',
    category: 'Service Management',
    readMinutes: 9,
    status: 'published',
    icon: Wrench,
    accent: 'iris',
    publishedAt: '2026-11-11',
    author: 'FSMFlow Team',
    primaryKeyword: 'Industrial maintenance management',
    secondaryKeywords: ['Industrial maintenance management software', 'Industrial maintenance software', 'Equipment maintenance management', 'Maintenance work order management', 'Preventive maintenance management', 'Industrial equipment maintenance', 'Maintenance scheduling software', 'Maintenance technician management', 'Industrial service management', 'Maintenance operations management'],
    supports: '/features/work-order-management-software',
    body: INDUSTRIAL_MAINTENANCE_ARTICLE,
  },
  {
    slug: 'field-service-industry-software',
    title: 'How to Choose the Right Field Service Industry Software for Your Business',
    seoTitle: 'How to Choose Field Service Industry Software | FSMFlow',
    seoDescription:
      'Choosing field service industry software? See the 12 features that matter, industry use cases, a buyer checklist and mistakes to avoid before you book a demo.',
    excerpt:
      'A buyer’s guide for AC, CCTV, solar, construction and maintenance businesses: what the software does, which features to check and how to compare options.',
    category: 'Field Service',
    readMinutes: 14,
    status: 'published',
    icon: ClipboardCheck,
    accent: 'brand',
    image: {
      src: '/blog-images/field-service-industry-software-dashboard.svg',
      alt: 'Illustration of a field service management dashboard showing technician assignments, job status columns and AMC renewals for a service business',
    },
    publishedAt: '2026-11-17',
    author: 'FSMFlow Team',
    primaryKeyword: 'Field Service Industry Software',
    secondaryKeywords: ['Field Service Management Software', 'Field Service Software', 'Technician Management Software', 'Work Order Management Software', 'Job Management Software', 'Service Scheduling Software', 'AMC Management Software', 'Field Service Automation', 'Service Operations Management', 'Field Service Mobile App'],
    supports: '/solutions/service-business-management-software',
    body: FIELD_SERVICE_INDUSTRY_SOFTWARE_ARTICLE,
    faqs: FIELD_SERVICE_INDUSTRY_SOFTWARE_FAQS,
  },
  {
    slug: 'field-workforce-management-software',
    title: 'Best Field Workforce Management Software for Small and Growing Businesses',
    seoTitle: 'Best Field Workforce Management Software | FSMFlow',
    seoDescription:
      'Choosing Field Workforce Management Software? See the 12 features that matter, industry use cases, a buyer checklist and how to pick the right fit.',
    excerpt:
      'What field workforce management software does, the 12 features to check, how AC, CCTV, solar and construction teams use it, and how to choose with confidence.',
    category: 'Technician Management',
    readMinutes: 14,
    status: 'published',
    icon: Users,
    accent: 'aqua',
    image: {
      src: '/blog-images/field-workforce-management-software-dashboard.svg',
      alt: 'Illustration of a field workforce management dashboard showing technician schedules, job assignments and job status for a service team',
    },
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-30',
    author: 'FSMFlow Team',
    primaryKeyword: 'Field Workforce Management Software',
    secondaryKeywords: ['Field Workforce Management System', 'Field Employee Management Software', 'Field Staff Management Software', 'Field Technician Management Software', 'Workforce Management Software for Small Businesses', 'Field Staff Scheduling Software', 'Field Employee Tracking Software', 'Field Service Workforce Management', 'Workforce Scheduling Software', 'Field Team Management Software', 'Field Service Management Software', 'Technician Scheduling Software'],
    supports: '/features/employee-management-software',
    body: FIELD_WORKFORCE_ARTICLE,
    faqs: FIELD_WORKFORCE_FAQS,
  },
  {
    slug: 'contract-management-software',
    title: 'Contract Management Software: A Complete Guide for Businesses',
    seoTitle: 'Contract Management Software: A Complete Guide | FSMFlow',
    seoDescription:
      'Learn what contract management software is, how it works, its key features and benefits, and how businesses can manage contracts, agreements and renewals.',
    excerpt:
      'What contract management software does, how it works, the features and benefits that matter, who should use it and how to choose the right system for your contracts and renewals.',
    category: 'Service Management',
    readMinutes: 17,
    status: 'published',
    icon: FileText,
    accent: 'iris',
    image: {
      src: '/blog-images/contract-management-software-dashboard.svg',
      alt: 'Illustration of a contract management software dashboard listing customer contracts with status, expiry dates and renewals due',
    },
    publishedAt: '2026-11-20',
    author: 'FSMFlow Team',
    primaryKeyword: 'Contract Management Software',
    secondaryKeywords: ['Contract Management System', 'Contract Management Software for Businesses', 'Digital Contract Management Software', 'Service Contract Management Software', 'Maintenance Contract Management Software', 'Contract Tracking Software', 'Contract Lifecycle Management Software', 'Contract Renewal Management', 'Agreement Management Software', 'Business Contract Management', 'Customer Contract Management', 'Contract Management Solution'],
    supports: '/features/warranty-management-software',
    body: CONTRACT_MANAGEMENT_ARTICLE,
    faqs: CONTRACT_MANAGEMENT_FAQS,
  },
  {
    slug: 'field-service-management-software-solar-installation',
    title: 'Best Field Service Management Software for Solar Installation and Service Businesses',
    seoTitle: 'Field Service Management Software for Solar Installation',
    seoDescription:
      'See how field service management software for solar installation helps manage technicians, installation jobs, maintenance visits and customer records.',
    excerpt:
      'How solar installers and service providers can organize jobs, site visits, technicians, maintenance and customer records, plus the features to check and how to choose.',
    category: 'Solar',
    readMinutes: 19,
    status: 'published',
    icon: SunMedium,
    accent: 'heat',
    image: {
      src: '/blog-images/field-service-management-software-solar-installation-dashboard.svg',
      alt: 'Illustration of field service management software for solar installation showing installation jobs, site visits, assigned technicians and service requests on one dashboard',
    },
    publishedAt: '2026-11-24',
    author: 'FSMFlow Team',
    primaryKeyword: 'Field Service Management Software for Solar Installation',
    secondaryKeywords: ['Field Service Management Software for Solar', 'Solar Field Service Management Software', 'Solar Service Management Software', 'Solar Installation Management Software', 'Solar Maintenance Management Software', 'Solar Service Software', 'Field Service Software for Solar Companies', 'Solar Project Management Software', 'Solar Technician Management Software', 'Solar Maintenance Software', 'Field Service Management Software', 'Solar Installation and Maintenance Software', 'Solar Operations Management Software', 'Solar Service Business Software'],
    supports: '/solutions/solar-software',
    body: SOLAR_FSM_ARTICLE,
    faqs: SOLAR_FSM_FAQS,
  },
  {
    slug: 'field-service-application-software',
    title: 'Field Service Application Software: Manage Service Jobs & Technicians',
    seoTitle: 'Field Service Application Software Guide | FSMFlow',
    seoDescription:
      'Field service application software helps you manage service jobs, schedule technicians and track work orders and customers. See features, workflow and FAQs.',
    excerpt:
      'What field service application software does, the features to check, how the job workflow runs from request to report, and how to choose the right fit for your service business.',
    category: 'Field Service',
    readMinutes: 13,
    status: 'published',
    icon: Smartphone,
    accent: 'brand',
    image: {
      src: '/blog-images/field-service-application-software.jpg',
      alt: 'Field service application software dashboard showing technician schedules and service jobs, with a mobile app for technicians beside it',
    },
    publishedAt: '2026-11-25',
    author: 'FSMFlow Team',
    primaryKeyword: 'Field Service Application Software',
    secondaryKeywords: ['Field Service Management Software', 'Field Service Software', 'Field Service Scheduling Software', 'Technician Management Software', 'Work Order Management Software', 'Mobile Field Service Software', 'Field Service Tracking Software', 'Field Service Operations Software', 'Service Job Management Software', 'Field Service Automation Software', 'Field Service App for Technicians', 'Field Service Management System', 'Service Business Software', 'Field Service CRM Software', 'Technician Scheduling Software'],
    supports: '/solutions/service-business-management-software',
    body: FSA_ARTICLE,
    faqs: FSA_FAQS,
  },
  {
    slug: 'job-card-software-south-africa',
    title: 'Job Card Software South Africa: A Complete Guide for Service Businesses',
    seoTitle: 'Job Card Software South Africa: Complete Guide | FSMFlow',
    seoDescription:
      'Job card software South Africa guide: how digital job cards help plumbing, electrical, HVAC and solar field teams manage jobs, technicians, quotes and invoices.',
    excerpt:
      'What job card software does, why paper job cards and WhatsApp stop working, the features to look for, and how South African service businesses can choose the right system.',
    category: 'Field Service',
    readMinutes: 11,
    status: 'published',
    icon: ClipboardCheck,
    accent: 'brand',
    image: {
      src: '/blog-images/job-card-software-south-africa.jpg',
      alt: 'Tablet showing a digital job card for an air conditioning repair, with checklist, photos and customer sign-off, illustrating job card software South Africa service teams use',
    },
    publishedAt: '2026-11-26',
    author: 'FSMFlow Team',
    primaryKeyword: 'Job Card Software South Africa',
    secondaryKeywords: ['Digital Job Card Software South Africa', 'Job Card System South Africa', 'Online Job Card Software', 'Job Management Software South Africa', 'Field Service Management Software South Africa', 'Mobile Job Card Software', 'Job Scheduling Software South Africa', 'Work Order Management Software', 'Field Technician Management Software', 'Service Business Software South Africa', 'Maintenance Management Software South Africa', 'Contractor Job Management Software'],
    supports: '/solutions/service-business-management-software',
    body: JOB_CARD_ARTICLE,
    faqs: JOB_CARD_FAQS,
  },
  {
    slug: 'field-service-work-order-management',
    title: 'Field Service Work Order Management: A Complete Guide for Service Businesses',
    seoTitle: 'Field Service Work Order Management Guide | FSMFlow',
    seoDescription:
      'Learn how field service work order management helps service businesses organize jobs, assign technicians, track work progress and manage operations efficiently.',
    excerpt:
      'What a work order is, how the workflow runs from service request to completion, the features to look for, and how AC, CCTV, solar, electrical, plumbing and industrial teams can use them.',
    category: 'Field Service',
    readMinutes: 17,
    status: 'published',
    icon: ClipboardList,
    accent: 'brand',
    image: {
      src: '/blog-images/field-service-work-order-management.jpg',
      alt: 'Tablet showing a field service work order for a split AC repair with customer, complaint, assigned technician, schedule, parts used and job status, illustrating field service work order management',
    },
    publishedAt: '2026-12-01',
    author: 'FSMFlow Team',
    primaryKeyword: 'Field Service Work Order Management',
    secondaryKeywords: ['Work Order Management Software', 'Field Service Work Order Management Software', 'Field Service Work Orders', 'Work Order Tracking Software', 'Service Work Order Management', 'Work Order Management System', 'Field Service Job Management', 'Service Job Management Software', 'Field Service Job Tracking', 'Technician Work Order Management', 'Work Order Scheduling', 'Work Order Automation', 'Service Request Management', 'Field Service Management Software', 'Work Order Tracking System', 'Digital Work Orders', 'Service Operations Management'],
    supports: '/solutions/service-business-management-software',
    body: WORK_ORDER_ARTICLE,
    faqs: WORK_ORDER_FAQS,
  },
  {
    slug: 'customer-service-request-management',
    title: 'Customer Service Request Management: How to Manage Requests Efficiently in Field Service Businesses',
    seoTitle: 'Customer Service Request Management for Field Service Businesses',
    seoDescription:
      'Learn how customer service request management helps field service businesses organize requests, track jobs, assign technicians and improve communication.',
    excerpt:
      'A practical guide to receiving, prioritising, assigning, tracking and closing customer service requests, with examples for AC, CCTV, solar, electrical, plumbing and industrial teams.',
    category: 'Service Management',
    readMinutes: 15,
    status: 'published',
    icon: ClipboardList,
    accent: 'iris',
    image: {
      src: '/blog-images/customer-service-request-management-workflow.jpg',
      alt: 'Customer service request management workflow showing nine stages: receive, record, prioritise, assign, schedule, create work order, track, update customer and close with feedback',
    },
    publishedAt: '2026-12-02',
    author: 'FSMFlow Team',
    primaryKeyword: 'Customer Service Request Management',
    secondaryKeywords: ['Service Request Management Software', 'Field Service Request Management', 'Service Request Tracking', 'Customer Service Workflow', 'Customer Complaint Management', 'Technician Assignment Software', 'Service Request Scheduling', 'Field Service Management Software', 'Service Job Management', 'Work Order Management', 'Customer Communication Management', 'Field Service Operations'],
    supports: '/solutions/service-business-management-software',
    body: CSRM_ARTICLE,
    faqs: CSRM_FAQS,
  },
  {
    slug: 'ac-maintenance-management-software-sri-lanka',
    title: 'AC Maintenance Management Software Sri Lanka: A Guide for HVAC Companies',
    seoTitle: 'AC Maintenance Management Software Sri Lanka for HVAC Companies',
    seoDescription:
      'Explore how AC Maintenance Management Software Sri Lanka helps HVAC companies manage service requests, schedule technicians and track maintenance jobs.',
    excerpt:
      'What AC maintenance management software does, the challenges it addresses, the features to evaluate and a ten-step digital workflow for HVAC service companies in Sri Lanka.',
    category: 'HVAC',
    readMinutes: 13,
    status: 'published',
    icon: AirVent,
    accent: 'aqua',
    image: {
      src: '/blog-images/ac-maintenance-management-software-sri-lanka.webp',
      alt: 'Ten-step digital workflow diagram for AC maintenance management software Sri Lanka HVAC companies can follow, from receiving a service request to planning the next maintenance visit',
    },
    publishedAt: '2026-12-03',
    author: 'FSMFlow Team',
    primaryKeyword: 'AC Maintenance Management Software Sri Lanka',
    secondaryKeywords: ['AC Maintenance Software Sri Lanka', 'HVAC Management Software Sri Lanka', 'AC Service Management Software', 'HVAC Service Management Software', 'Air Conditioning Maintenance Software', 'AC Maintenance Scheduling Software', 'HVAC Work Order Management', 'AC Technician Management Software', 'Preventive Maintenance Software', 'Field Service Management Software Sri Lanka', 'AMC Management Software', 'Service Business Management Software'],
    supports: '/solutions/hvac-field-service-software',
    body: AC_SRI_LANKA_ARTICLE,
    faqs: AC_SRI_LANKA_FAQS,
  },
  {
    slug: 'facilities-management-software-singapore',
    title: 'Facilities Management Software Singapore: Features, Benefits and Use Cases',
    seoTitle: 'Facilities Management Software Singapore: Features & Benefits',
    seoDescription:
      'Discover how facilities management software Singapore businesses use to manage maintenance requests, work orders, technicians and building service operations.',
    excerpt:
      'What facilities management software does, the challenges it addresses, the features to evaluate and a ten-step maintenance workflow for facility teams and maintenance contractors in Singapore.',
    category: 'Service Management',
    readMinutes: 16,
    status: 'published',
    icon: ClipboardCheck,
    accent: 'brand',
    image: {
      src: '/blog-images/facilities-management-software-singapore.webp',
      alt: 'Ten-step maintenance workflow diagram for facilities management software Singapore teams can follow, from receiving a maintenance request to planning preventive maintenance',
    },
    publishedAt: '2026-12-04',
    author: 'FSMFlow Team',
    primaryKeyword: 'Facilities Management Software Singapore',
    secondaryKeywords: ['Facility Management Software Singapore', 'Facilities Management System Singapore', 'Building Maintenance Software Singapore', 'Maintenance Management Software Singapore', 'Work Order Management Software', 'Preventive Maintenance Software', 'Maintenance Scheduling Software', 'Service Request Management Software', 'Technician Scheduling Software', 'Field Service Management Software', 'Asset Maintenance Management', 'Maintenance Contractor Software'],
    supports: '/solutions/service-business-management-software',
    body: FM_SINGAPORE_ARTICLE,
    faqs: FM_SINGAPORE_FAQS,
  },
  {
    slug: 'hvac-spare-parts-inventory-management',
    title: 'HVAC Spare Parts Inventory Management: A Guide for AC Service Businesses in India',
    seoTitle: 'HVAC Spare Parts Inventory Management: A Guide for India',
    seoDescription:
      'Learn HVAC spare parts inventory management best practices for AC service businesses in India. Track stock, manage technician parts and improve service operations.',
    excerpt:
      'What HVAC spare parts inventory management involves, the common parts and problems, a nine-step process, van stock, software criteria and how FSMFlow fits, for AC service businesses in India.',
    category: 'HVAC',
    readMinutes: 14,
    status: 'published',
    icon: Package,
    accent: 'aqua',
    image: {
      src: '/blog-images/hvac-spare-parts-inventory-management.webp',
      alt: 'Nine-step diagram of HVAC spare parts inventory management for AC service businesses in India, from a central parts list and stock receipts to technician van stock, reorder levels and inventory reports',
    },
    publishedAt: '2026-12-07',
    author: 'FSMFlow Team',
    primaryKeyword: 'HVAC Spare Parts Inventory Management',
    secondaryKeywords: ['HVAC Inventory Management', 'HVAC Spare Parts Management', 'AC Spare Parts Inventory Management', 'HVAC Inventory Management Software', 'AC Service Inventory Management', 'HVAC Parts Tracking', 'HVAC Stock Management', 'Technician Van Stock Management', 'Field Service Inventory Management', 'Spare Parts Reordering', 'Field Service Management Software', 'HVAC Warehouse Management'],
    supports: '/solutions/hvac-field-service-software',
    body: HVAC_INVENTORY_ARTICLE,
    faqs: HVAC_INVENTORY_FAQS,
  },
  {
    slug: 'solar-after-sales-service-management',
    title: 'Solar After Sales Service Management: A Complete Guide for Solar Companies in India',
    seoTitle: 'Solar After Sales Service Management: India Guide | FSMFlow',
    seoDescription:
      'Learn how solar after sales service management helps Indian solar companies handle maintenance requests, technician visits, service jobs and customer support.',
    excerpt:
      'How solar installers, EPC firms and O&M teams in India can manage service requests, technician visits, maintenance and service history after commissioning, with a seven-step process and software buying criteria.',
    category: 'Solar',
    readMinutes: 13,
    status: 'published',
    icon: SunMedium,
    accent: 'heat',
    image: {
      src: '/blog-images/solar-after-sales-service-management-india.webp',
      alt: 'Solar after sales service management for solar companies in India: a technician in a hard hat reviews a maintenance job checklist on a tablet beside rooftop solar panels',
    },
    publishedAt: '2026-12-08',
    author: 'FSMFlow Team',
    primaryKeyword: 'Solar After Sales Service Management',
    secondaryKeywords: ['Solar After Sales Service', 'Solar Service Management Software', 'Solar Maintenance Management', 'Solar O&M', 'Solar Operations and Maintenance', 'Solar Technician Management', 'Solar Work Order Management', 'Solar Service Request Management', 'Solar EPC', 'Solar AMC Management', 'Solar Customer Support Management'],
    supports: '/solutions/solar-software',
    body: SOLAR_ASM_ARTICLE,
    faqs: SOLAR_ASM_FAQS,
  },
  {
    slug: 'computerized-maintenance-management-software',
    title: 'Computerized Maintenance Management Software (CMMS): A Complete Guide for Indian Businesses',
    seoTitle: 'Computerized Maintenance Management Software (CMMS): A Complete Guide for Indian Businesses',
    seoDescription:
      'Learn how Computerized Maintenance Management Software (CMMS) helps Indian businesses manage equipment maintenance, work orders and preventive maintenance.',
    excerpt:
      'What CMMS software is, how it works, the features and maintenance types that matter, how it differs from EAM, ERP and field service software, and how to choose one in India.',
    category: 'Service Management',
    readMinutes: 16,
    status: 'published',
    icon: ClipboardCheck,
    accent: 'brand',
    image: {
      src: '/blog-images/computerized-maintenance-management-software-cmms.webp',
      alt: 'Computerized Maintenance Management Software for equipment and preventive maintenance',
    },
    publishedAt: '2026-12-09',
    author: 'FSMFlow Team',
    primaryKeyword: 'Computerized Maintenance Management Software',
    secondaryKeywords: ['CMMS Software', 'Maintenance Management Software', 'Computerised Maintenance Management System', 'Computerized Maintenance Management System', 'CMMS System', 'Preventive Maintenance Software', 'Equipment Maintenance Software', 'Asset Maintenance Management Software', 'Work Order Management Software', 'Industrial Maintenance Software', 'Facility Maintenance Software', 'Maintenance Scheduling Software', 'Maintenance Tracking Software', 'Maintenance Planning Software', 'Maintenance Operations Management'],
    supports: '/features/work-order-management-software',
    body: CMMS_INDIA_ARTICLE,
    faqs: CMMS_INDIA_FAQS,
  },
  {
    slug: 'field-service-reporting-software',
    title: 'Field Service Reporting Software: Track Jobs, Technicians and Service Performance',
    seoTitle: 'Field Service Reporting Software: Track Jobs, Technicians and Service Performance',
    seoDescription:
      'Discover how Field Service Reporting Software helps businesses track service jobs, technician productivity, work progress and field service performance.',
    excerpt:
      'How reporting helps Indian service businesses track jobs, review technician activity and measure service performance, with the workflow, features, KPIs and buying criteria.',
    category: 'Field Service',
    readMinutes: 14,
    status: 'published',
    icon: BarChart3,
    accent: 'brand',
    image: {
      src: '/blog-images/field-service-reporting-software.webp',
      alt: 'Field Service Reporting Software dashboard for tracking jobs, technicians and service performance',
    },
    publishedAt: '2026-12-10',
    author: 'FSMFlow Team',
    primaryKeyword: 'Field Service Reporting Software',
    secondaryKeywords: ['Field Service Management Software', 'Technician Productivity Tracking', 'Job Completion Reports', 'Field Service KPI Tracking', 'Mobile Field Reporting', 'Work Order Reporting', 'Field Service Dashboard', 'Service Job Reports', 'Technician Performance Reporting'],
    supports: '/features/reporting-software',
    body: FSR_ARTICLE,
    faqs: FSR_FAQS,
  },
  {
    slug: 'field-service-management-challenges',
    title: 'Field Service Management Challenges: Common Problems and Practical Solutions',
    seoTitle: 'Field Service Management Challenges: 12 Problems & Solutions',
    seoDescription:
      'Field Service Management Challenges explained: 12 common problems, from technician scheduling to job tracking, with practical fixes for Indian service teams.',
    excerpt:
      'Twelve common field service management challenges faced by Indian service businesses, why they happen and practical fixes for scheduling, job tracking, work orders, reporting and growth.',
    category: 'Field Service',
    readMinutes: 14,
    status: 'published',
    icon: TriangleAlert,
    accent: 'heat',
    image: {
      src: '/blog-images/field-service-management-challenges.webp',
      alt: 'Field Service Management Challenges involving technician scheduling, job tracking and service operations',
    },
    publishedAt: '2026-12-11',
    author: 'FSMFlow Team',
    primaryKeyword: 'Field Service Management Challenges',
    secondaryKeywords: ['Field Service Management Problems', 'Field Service Management Solutions', 'Field Service Operations Challenges', 'Field Service Management Software', 'Technician Scheduling Problems', 'Field Service Job Tracking', 'Work Order Management', 'Service Request Management', 'Field Technician Productivity', 'Customer Service Management', 'Field Service Efficiency'],
    supports: '/solutions/service-business-management-software',
    body: FSMC_ARTICLE,
    faqs: FSMC_FAQS,
  },
  {
    slug: 'hvac-amc-pricing-guide',
    title: 'HVAC AMC Pricing: How to Calculate Annual Maintenance Contract Costs',
    seoTitle: 'HVAC AMC Pricing: How to Calculate Contract Costs | FSMFlow',
    seoDescription:
      'Learn how HVAC AMC pricing works in India. Calculate labour, spare parts, service visits and overhead costs to create profitable maintenance contracts.',
    excerpt:
      'How to price an HVAC annual maintenance contract in India: the cost factors, a step-by-step formula with a worked example, pricing models, a quotation structure and common mistakes.',
    category: 'HVAC',
    readMinutes: 14,
    status: 'published',
    icon: Calculator,
    accent: 'aqua',
    image: {
      src: '/blog-images/hvac-amc-pricing-guide.webp',
      alt: 'HVAC AMC pricing and annual air conditioning maintenance cost calculation',
    },
    publishedAt: '2026-12-14',
    author: 'FSMFlow Team',
    primaryKeyword: 'HVAC AMC Pricing',
    secondaryKeywords: ['HVAC AMC cost', 'AC AMC pricing', 'Annual maintenance contract cost for AC', 'Commercial HVAC AMC cost', 'HVAC AMC quotation', 'HVAC labour cost', 'AMC profit margin'],
    supports: '/solutions/hvac-field-service-software',
    body: HVAC_AMC_PRICING_ARTICLE,
    faqs: HVAC_AMC_PRICING_FAQS,
  },
  {
    slug: 'ac-service-checklist',
    title: 'AC Service Checklist: A Complete Guide for Residential and Commercial Maintenance',
    seoTitle: 'AC Service Checklist: Residential & Commercial Guide',
    seoDescription:
      'Use this AC service checklist to inspect, clean and maintain residential and commercial air conditioners with practical steps for every service visit.',
    excerpt:
      'A practical AC service checklist for technicians and property managers: what to inspect, clean, test and record on every residential and commercial air-conditioner service visit.',
    category: 'HVAC',
    readMinutes: 14,
    status: 'published',
    icon: ClipboardCheck,
    accent: 'aqua',
    image: {
      src: '/blog-images/ac-service-checklist-guide.webp',
      alt: 'AC service checklist for residential and commercial air conditioner maintenance',
    },
    publishedAt: '2026-12-15',
    author: 'FSMFlow Team',
    primaryKeyword: 'AC Service Checklist',
    secondaryKeywords: ['AC maintenance checklist', 'air conditioner maintenance checklist', 'split AC service checklist', 'window AC service checklist', 'commercial AC maintenance checklist', 'HVAC maintenance checklist', 'AC preventive maintenance checklist', 'AC servicing steps', 'AC technician checklist', 'AC service report'],
    supports: '/solutions/hvac-field-service-software',
    body: AC_SERVICE_CHECKLIST_ARTICLE,
    faqs: AC_SERVICE_CHECKLIST_FAQS,
  },
  {
    slug: 'hvac-first-time-fix-rate',
    title: 'HVAC First-Time Fix Rate: How to Reduce Repeat Service Visits',
    seoTitle: 'HVAC First-Time Fix Rate: Reduce Repeat Service Visits',
    seoDescription:
      'Improve your HVAC first time fix rate with practical ways to reduce repeat service visits, improve technician preparation and resolve issues efficiently.',
    excerpt:
      'Why HVAC repeat service visits happen, how to calculate first-time fix rate with a worked example, and a practical plan to resolve more jobs on the first visit.',
    category: 'HVAC',
    readMinutes: 15,
    status: 'published',
    icon: Wrench,
    accent: 'aqua',
    publishedAt: '2026-12-16',
    author: 'FSMFlow Team',
    primaryKeyword: 'HVAC First Time Fix Rate',
    secondaryKeywords: ['first time fix rate HVAC', 'first time fix rate in field service', 'HVAC repeat service calls', 'reduce repeat HVAC service visits', 'HVAC callback rate', 'HVAC service performance metrics', 'HVAC troubleshooting process', 'HVAC technician productivity'],
    supports: '/solutions/hvac-field-service-software',
    body: HVAC_FTFR_ARTICLE,
    faqs: HVAC_FTFR_FAQS,
  },
  {
    slug: 'quotation-format-for-service-businesses',
    title: 'Quotation Format for Service Businesses: Sample, Template and Checklist',
    seoTitle: 'Quotation Format for Service Businesses: Sample',
    seoDescription:
      'Use this quotation format for service businesses: fields to include, a copy-paste sample, and AC, CCTV and solar variations with GST and AMC terms.',
    excerpt:
      'What to include in a service quotation, a copy-paste sample quotation format for Excel or Word, and the extra fields AC AMC, CCTV and solar quotes need.',
    category: 'Service Management',
    readMinutes: 12,
    status: 'published',
    icon: ReceiptText,
    accent: 'heat',
    publishedAt: '2026-12-22',
    updatedAt: '2026-12-22',
    author: 'FSMFlow Team',
    primaryKeyword: 'Quotation Format',
    secondaryKeywords: ['sample quotation format', 'quotation format in Excel', 'quotation format in Word', 'quotation format letter', 'AC AMC quotation format', 'CCTV quotation format', 'solar quotation format', 'service quotation', 'GST'],
    supports: '/features/quotation-software',
    body: QUOTATION_FORMAT_ARTICLE,
    faqs: QUOTATION_FORMAT_FAQS,
  },
  {
    slug: 'job-card-format-for-service-businesses',
    title: 'Job Card Format for Service Businesses: Sample, Template and Checklist',
    seoTitle: 'Job Card Format for Service Businesses: Sample & Template',
    seoDescription:
      'Use this job card format for service businesses: fields to include, a copy-paste sample, and AC, CCTV, solar and vehicle job card variations.',
    excerpt:
      'What a job card is, the fields every job card format needs, a copy-paste sample for Excel or Word, and the extra fields AC, CCTV, solar and vehicle jobs require.',
    category: 'Service Management',
    readMinutes: 12,
    status: 'published',
    icon: ClipboardList,
    accent: 'aqua',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    author: 'FSMFlow Team',
    primaryKeyword: 'Job Card Format',
    secondaryKeywords: ['sample job card format', 'job card format in Excel', 'job card format in Word', 'job card format PDF', 'vehicle job card format', 'bike service job card format', 'two-wheeler service job card', 'AC service job card', 'job card vs work order', 'service report'],
    supports: '/features/work-order-management-software',
    body: JOB_CARD_FORMAT_ARTICLE,
    faqs: JOB_CARD_FORMAT_FAQS,
  },
  {
    slug: 'work-order-format-for-service-businesses',
    title: 'Work Order Format for Service Businesses: Sample, Template and Checklist',
    seoTitle: 'Work Order Format for Service Businesses: Sample & Template',
    seoDescription:
      'Use this work order format for service businesses: fields to include, a copy-paste sample, and AC, CCTV, solar and contractor work order variations.',
    excerpt:
      'What a work order is, the fields every work order format needs, a copy-paste sample for Excel or Word, and how it changes for maintenance and contractor work.',
    category: 'Service Management',
    readMinutes: 13,
    status: 'published',
    icon: ClipboardCheck,
    accent: 'brand',
    image: {
      src: '/blog-images/work-order-format-for-service-businesses.webp',
      alt: 'Illustration of a work order sheet showing customer, site, priority, equipment, task checklist, parts used and customer sign-off',
    },
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
    author: 'FSMFlow Team',
    primaryKeyword: 'Work Order Format',
    secondaryKeywords: ['sample work order format', 'work order format in Excel', 'work order format in Word', 'work order format PDF', 'maintenance work order format', 'construction work order format', 'civil work order format', 'work order format for contractor', 'job card', 'purchase order'],
    supports: '/features/work-order-management-software',
    body: WORK_ORDER_FORMAT_ARTICLE,
    faqs: WORK_ORDER_FORMAT_FAQS,
  },
  {
    slug: 'amc-management-software',
    title: 'AMC Management Software: Features, Benefits and How to Choose',
    seoTitle: 'AMC Management Software: Features & How to Choose',
    seoDescription:
      'AMC management software tracks contracts, schedules visits and flags renewals. See key features, AMC software vs Excel and how to choose in India.',
    excerpt:
      'What AMC management software does, the features that matter, how it compares with Excel, and how AC, CCTV, lift and solar businesses can choose the right system.',
    category: 'Service Management',
    readMinutes: 13,
    status: 'published',
    icon: FileSignature,
    accent: 'aqua',
    image: {
      src: '/blog-images/amc-management-software.webp',
      alt: 'Illustration of an AMC contract record showing units covered, visit schedule, visits used, contract progress and a renewal alert',
    },
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    author: 'FSMFlow Team',
    primaryKeyword: 'AMC Management Software',
    secondaryKeywords: ['HVAC AMC management software', 'best AMC management software in India', 'AMC software vs Excel', 'comprehensive AMC', 'non-comprehensive AMC', 'renewal alerts', 'visit scheduling', 'warranty tracking', 'annual maintenance contract'],
    supports: '/features/warranty-management-software',
    body: AMC_SOFTWARE_ARTICLE,
    faqs: AMC_SOFTWARE_FAQS,
  },
  {
    slug: 'preventive-maintenance-software',
    title: 'Preventive Maintenance Software: Features, Benefits and How to Choose',
    seoTitle: 'Preventive Maintenance Software: Features & How to Choose',
    seoDescription:
      'Preventive maintenance software schedules visits, sends reminders and keeps service history per unit. Compare features, CMMS and how to choose in India.',
    excerpt:
      'What preventive maintenance software does, the features that matter, how it compares with a CMMS and a spreadsheet, and how AC, CCTV, lift and solar businesses can choose.',
    category: 'Service Management',
    readMinutes: 13,
    status: 'published',
    icon: Wrench,
    accent: 'mint',
    image: {
      src: '/blog-images/preventive-maintenance-software.webp',
      alt: 'Illustration of a preventive maintenance schedule listing equipment, customers, due dates and visit status with a checklist attached to every visit',
    },
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    author: 'FSMFlow Team',
    primaryKeyword: 'Preventive Maintenance Software',
    secondaryKeywords: ['HVAC preventive maintenance software', 'best preventive maintenance software', 'preventive maintenance software for small', 'planned preventive maintenance', 'preventive maintenance software vs CMMS', 'free preventive maintenance software', 'predictive maintenance', 'reactive maintenance', 'service history'],
    supports: '/solutions/service-business-management-software',
    body: PM_SOFTWARE_ARTICLE,
    faqs: PM_SOFTWARE_FAQS,
  },
  {
    slug: 'ac-installation-charges-india',
    title: 'AC Installation Charges in India: What Is Included, Cost Factors and How to Quote',
    seoTitle: 'AC Installation Charges in India: Cost Factors & Quoting',
    seoDescription:
      'AC installation charges in India explained: what is included, factors that change the cost, brand-wise checks and how contractors should quote.',
    excerpt:
      'What AC installation charges cover, what is billed extra, how split, window and cassette AC differ, and how HVAC contractors can build a clear installation quotation.',
    category: 'HVAC',
    readMinutes: 12,
    status: 'published',
    icon: AirVent,
    accent: 'aqua',
    image: {
      src: '/blog-images/ac-installation-charges-india.webp',
      alt: 'Illustration of an AC installation scope showing items included in basic installation and extras that may be charged separately, with a quotation ready to send',
    },
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    author: 'FSMFlow Team',
    primaryKeyword: 'AC Installation Charges',
    secondaryKeywords: ['split AC installation charges', 'window AC installation charges', 'cassette AC installation charges', 'new AC installation charges', 'AC installation charges in India', 'Voltas', 'copper piping', 'core cutting', 'installation quotation'],
    supports: '/solutions/hvac-field-service-software',
    body: AC_INSTALL_ARTICLE,
    faqs: AC_INSTALL_FAQS,
  },
  {
    slug: 'technician-app-for-service-businesses',
    title: 'Technician App for Service Businesses: Features to Look For and How It Works',
    seoTitle: 'Technician App for Service Businesses: Features & Rollout',
    seoDescription:
      'Technician app guide for service businesses: what technicians do in it, features to check, technician app vs WhatsApp and paper, and how to roll it out.',
    excerpt:
      'What a technician app does for your own field team, the features to check before you buy, how it compares with WhatsApp and paper job cards, and how to get technicians to use it.',
    category: 'Technician Management',
    readMinutes: 11,
    status: 'published',
    icon: Smartphone,
    accent: 'brand',
    image: {
      src: '/blog-images/technician-app-for-service-businesses.webp',
      alt: 'Illustration of a technician app on a phone showing the day’s jobs, a service checklist, photos attached and customer sign-off',
    },
    publishedAt: '2026-12-31',
    updatedAt: '2026-12-31',
    author: 'FSMFlow Team',
    primaryKeyword: 'Technician App',
    secondaryKeywords: ['technician app for Android', 'electrical technician app', 'HVAC technician app', 'service technician app', 'field service technician app', 'technician app features', 'job status', 'customer sign-off'],
    supports: '/features/field-service-app',
    body: TECH_APP_ARTICLE,
    faqs: TECH_APP_FAQS,
  },
  {
    slug: 'run-amc-renewals-without-spreadsheets',
    title: 'How HVAC companies can run AMC renewals without chasing spreadsheets',
    excerpt:
      'A practical look at tracking contract dates, scheduled visits and renewal reminders so repeat revenue stops depending on someone’s memory.',
    category: 'HVAC',
    readMinutes: 7,
    status: 'upcoming',
    icon: ClipboardList,
    accent: 'aqua',
  },
  {
    slug: 'map-your-field-service-workflow',
    title: 'From enquiry to payment: mapping your field service workflow',
    excerpt:
      'Draw the path a job takes today, find where it stalls, and decide which steps are worth automating first.',
    category: 'Field Service',
    readMinutes: 6,
    status: 'upcoming',
    icon: Route,
    accent: 'brand',
  },
  {
    slug: 'weekly-reports-for-service-owners',
    title: 'Five reports every service business owner should check weekly',
    excerpt:
      'Jobs completed, repeat visits, pending payments, technician utilisation and renewals due — and what to do when a number moves.',
    category: 'Business Automation',
    readMinutes: 5,
    status: 'upcoming',
    icon: BarChart3,
    accent: 'iris',
  },
  {
    slug: 'why-quotation-speed-wins-service-jobs',
    title: 'Why quotation speed decides who wins the service job',
    excerpt:
      'Customers rarely pick the cheapest quote — they pick the first clear one. A simple routine for same-day estimates.',
    category: 'Service Management',
    readMinutes: 5,
    status: 'upcoming',
    icon: ReceiptText,
    accent: 'heat',
  },
  {
    slug: 'spare-parts-on-the-van',
    title: 'Spare parts on the van: how to stop losing jobs to missing stock',
    excerpt:
      'Set minimum levels, track what each technician carries, and link parts to jobs so reordering becomes routine.',
    category: 'Industry Insights',
    readMinutes: 6,
    status: 'upcoming',
    icon: Package,
    accent: 'brand',
  },
]

export const PUBLISHED_POSTS = BLOG_POSTS.filter((p) => p.status === 'published')

export function getPublishedPost(slug: string | undefined): BlogPost | undefined {
  return PUBLISHED_POSTS.find((p) => p.slug === slug)
}
