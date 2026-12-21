import {
  AirVent,
  BellRing,
  Boxes,
  CalendarX2,
  Cctv,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  Droplets,
  Factory,
  FileSpreadsheet,
  Handshake,
  IndianRupee,
  Navigation,
  Package,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  SunMedium,
  Users,
  UserRoundSearch,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { Faq } from '@/lib/schema'
import type { SolutionStage } from './solutionPages'

/**
 * Unique content for each local landing page (metadata and URL are in `locations.ts`).
 *
 * Copy rules (same as the country pages): only describe what FSMFlow's feature pages already document.
 * No local office, local support team, customers, testimonials, statistics or performance claims.
 * Neighbourhood names are used only to show how a multi-area service operation can be organised.
 */
export interface LocationProblem {
  icon: LucideIcon
  title: string
  text: string
}

export interface LocationFeature {
  icon: LucideIcon
  title: string
  text: string
  /** Existing feature page the card links to. */
  href: string
  linkLabel: string
}

export interface LocationIndustry {
  title: string
  text: string
  icon: LucideIcon
  href: string
  linkLabel: string
}

export interface LocationAreaGroup {
  title: string
  text: string
  areas: string[]
}

export interface LocationBenefit {
  icon: LucideIcon
  title: string
  text: string
}

export interface LocationContent {
  slug: string
  eyebrow: string
  /** Hero description (directly under the H1). */
  lead: string
  /** Introductory paragraph under the lead; carries the primary keyword. */
  intro: string
  heroPoints: string[]
  problems: { title: string; items: LocationProblem[] }
  features: { title: string; lead: string; items: LocationFeature[] }
  industries: { title: string; lead: string; items: LocationIndustry[] }
  workflow: { title: string; lead: string; stages: SolutionStage[] }
  local: {
    title: string
    lead: string
    whyTitle: string
    why: string[]
    areasTitle: string
    areasLead: string
    groups: LocationAreaGroup[]
    howTitle: string
    how: { title: string; text: string }[]
    note: string
  }
  demo: { title: string; lead: string; cta: string }
  benefits: { title: string; lead: string; items: LocationBenefit[] }
  faqs: Faq[]
  cta: { title: string; text: string; note: string }
}

const salem: LocationContent = {
  slug: 'field-service-management-software-salem',
  eyebrow: 'For service businesses in Salem',
  lead: 'Manage your entire service business with FSMFlow. Handle customer enquiries, technician assignments, work orders, AMC contracts, inventory and billing from one powerful platform.',
  intro:
    'FSMFlow is field service management software in Salem for AC, CCTV, solar, electrical and maintenance teams. Simplify your field service operations by bringing customers, technicians, service requests and AMC (annual maintenance contract) renewals into one place, instead of phone calls, notebooks and spreadsheets.',
  heroPoints: ['Technician tracking', 'Work orders and AMC', 'Inventory and billing'],

  problems: {
    title: 'Running a Service Business in Salem? Manage Your Operations Smarter.',
    items: [
      {
        icon: CalendarX2,
        title: 'Missed Service Appointments',
        text: 'Requests noted on paper or buried in chats slip through, and customers are left waiting without a confirmed visit.',
      },
      {
        icon: UserRoundSearch,
        title: 'Difficulty Tracking Technicians',
        text: 'With technicians out on calls, the office phones around to learn who is free, who is delayed and what was finished.',
      },
      {
        icon: FileSpreadsheet,
        title: 'Manual Quotation and Billing',
        text: 'Quotes retyped by hand and invoices raised days later slow down approvals and delay payments.',
      },
      {
        icon: BellRing,
        title: 'Missed AMC Renewal Follow-ups',
        text: 'Renewal dates kept in registers let contracts lapse quietly and planned maintenance visits get skipped.',
      },
    ],
  },

  features: {
    title: 'Everything Your Service Business Needs in One Platform',
    lead: 'Each FSMFlow module shares the same customer, job and equipment records, so nothing has to be typed twice.',
    items: [
      {
        icon: Handshake,
        title: 'Customer & Lead Management',
        text: 'Log enquiries, follow-ups and customer sites in one record, then turn won leads into quotations and jobs.',
        href: '/features/sales-crm-software',
        linkLabel: 'Sales CRM software',
      },
      {
        icon: Smartphone,
        title: 'Technician Management',
        text: 'Give technicians their jobs, checklists, photos and customer sign-off on a phone, with live status for the office.',
        href: '/features/field-service-app',
        linkLabel: 'Technician app for field teams',
      },
      {
        icon: ClipboardCheck,
        title: 'Work Order Management',
        text: 'Create, assign and follow every installation, repair and maintenance job from request to service report.',
        href: '/features/work-order-management-software',
        linkLabel: 'Work order management software',
      },
      {
        icon: ShieldCheck,
        title: 'AMC & Warranty Management',
        text: 'Track coverage, schedule the visits a contract promises and get renewal reminders before it lapses.',
        href: '/features/warranty-management-software',
        linkLabel: 'AMC management software',
      },
      {
        icon: Package,
        title: 'Inventory Management',
        text: 'Keep spare parts and van stock visible, link parts to jobs and see low-stock alerts before a visit is blocked.',
        href: '/features/inventory-management-software',
        linkLabel: 'Inventory management software',
      },
      {
        icon: ReceiptText,
        title: 'Billing & Invoicing',
        text: 'Prepare quotations, get approvals, convert them into jobs and invoices, and keep track of payments.',
        href: '/features/quotation-software',
        linkLabel: 'Quotation and invoicing software',
      },
      {
        icon: Users,
        title: 'Employee Management',
        text: 'Keep staff profiles, skills, scheduling and workload together so work is spread sensibly across the team.',
        href: '/features/employee-management-software',
        linkLabel: 'Technician management software',
      },
      {
        icon: ChartColumn,
        title: 'Business Reports & Analytics',
        text: 'Review jobs, revenue, technician productivity, AMC renewals and pending payments from the same job data.',
        href: '/features/reporting-software',
        linkLabel: 'Reporting software',
      },
    ],
  },

  industries: {
    title: 'Field Service Management Solutions for Different Industries in Salem',
    lead: 'Any business that sends people to a customer site can run on the same workflow, from HVAC software in Salem for AC teams to service business software for electrical and maintenance crews. These are the trades FSMFlow is set up for.',
    items: [
      {
        icon: AirVent,
        title: 'HVAC & AC Service Management Software in Salem',
        text: 'HVAC service management software for AC repair, installation and servicing: assign technicians and track AMC visits and spare parts against each unit.',
        href: '/solutions/hvac-field-service-software',
        linkLabel: 'HVAC service management',
      },
      {
        icon: Cctv,
        title: 'CCTV Installation & Maintenance',
        text: 'Record site surveys and installations, schedule installers and keep service visits and AMC renewals for every camera system.',
        href: '/solutions/cctv-software',
        linkLabel: 'CCTV software',
      },
      {
        icon: SunMedium,
        title: 'Solar Installation Companies',
        text: 'Follow a job from enquiry and site survey to installation, then keep after-sales service history for each system.',
        href: '/solutions/solar-software',
        linkLabel: 'Solar software',
      },
      {
        icon: Zap,
        title: 'Electrical Service Businesses',
        text: 'Capture repair and wiring requests, schedule electricians, note materials used and invoice when the job is done.',
        href: '/solutions/service-business-management-software',
        linkLabel: 'Service business software',
      },
      {
        icon: Factory,
        title: 'Industrial Maintenance Companies',
        text: 'Plan recurring maintenance visits, assign engineers and keep a service record for every machine or site.',
        href: '/solutions/service-business-management-software',
        linkLabel: 'Service business software',
      },
      {
        icon: Droplets,
        title: 'RO & Home Appliance Service Companies',
        text: 'Manage service calls, warranty status and recurring service reminders, with technicians updating jobs from their phones.',
        href: '/solutions/service-business-management-software',
        linkLabel: 'Service business software',
      },
    ],
  },

  workflow: {
    title: 'From Customer Enquiry to Completed Service',
    lead: 'One connected flow for a typical service job, from the first call to the final payment.',
    stages: [
      { label: 'Customer Enquiry', detail: 'Capture the customer, site and issue in one record.', icon: ClipboardList },
      { label: 'Work Order Creation', detail: 'Set the job type, priority and checklist.', icon: ClipboardCheck },
      { label: 'Technician Assignment', detail: 'Assign against skills and availability.', icon: Users },
      { label: 'Service Tracking', detail: 'Follow status from assigned to in progress.', icon: Navigation },
      { label: 'Job Completion', detail: 'Parts, photos and sign-off from the phone.', icon: Smartphone },
      { label: 'Invoice & Payment', detail: 'Raise the invoice and track the payment.', icon: IndianRupee },
    ],
  },

  local: {
    title: 'Field Service Management Software for Businesses Across Salem',
    lead: 'Service demand in Salem is rarely in one place. An AC repair in one neighbourhood, a CCTV installation in another and a maintenance visit in a nearby town can all land on the same day’s plan. FSMFlow gives the office and the technicians one shared record of every job, so distance and last-minute changes are easier to handle.',
    whyTitle: 'Why choose field service management software in Salem?',
    why: [
      'Most service businesses begin with phone calls, WhatsApp messages and a notebook. That works until the same customer calls twice, a technician is double-booked or an AMC slips past its renewal date.',
      'Field service software in Salem keeps the enquiry, work order, technician, parts used and invoice together. The next person who opens the job sees what already happened, and the owner can see the day without calling anyone. Good service management software in Salem should also make AC service management, AMC tracking and technician scheduling feel like one routine, not four.',
    ],
    areasTitle: 'Service areas your team can organise',
    areasLead: 'These are examples of the areas a Salem service business may cover. Jobs are grouped the way your team already thinks about its territory.',
    groups: [
      {
        title: 'Inside the city',
        text: 'Busy residential and commercial areas where a technician may handle several short calls in a day, so a clear job list matters.',
        areas: ['Salem City', 'Fairlands', 'Hasthampatti', 'Shevapet', 'Five Roads', 'Ammapet'],
      },
      {
        title: 'Wider city and outer areas',
        text: 'Areas where good visit planning and the right parts in the van can save a second trip.',
        areas: ['Suramangalam', 'Kondalampatti'],
      },
      {
        title: 'Towns around Salem',
        text: 'Trips take longer here, so checking the job details and parts before leaving is worth the minute it takes.',
        areas: ['Omalur', 'Attur', 'Edappadi'],
      },
    ],
    howTitle: 'How FSMFlow helps across locations',
    how: [
      { title: 'One customer record', text: 'Whichever area a request comes from, the customer, site and past visits sit in the same place.' },
      { title: 'See who is where', text: 'The dashboard shows each technician’s jobs and status, so the next call goes to someone who can actually reach it.' },
      { title: 'Parts before the trip', text: 'Check van and warehouse stock against the job before a technician heads to a farther location.' },
    ],
    note: 'FSMFlow is cloud software used in the browser and on technicians’ phones, so the same system works whichever area a job is in. Book a demo and we will walk through how it fits the way your team works.',
  },

  demo: {
    title: 'See How FSMFlow Field Service Software Works',
    lead: 'Explore the FSMFlow web dashboard and technician app. These are illustrative product screens built with sample data, not customer records.',
    cta: 'Schedule Your Free Demo',
  },

  benefits: {
    title: 'Why Service Businesses Choose FSMFlow',
    lead: 'What one service business software platform changes for a team in Salem. These describe what FSMFlow is built to do, not guaranteed results.',
    items: [
      { icon: Boxes, title: 'Centralized business operations', text: 'Customers, jobs, technicians, stock and invoices live in one platform instead of five tools.' },
      { icon: Users, title: 'Better technician coordination', text: 'Each job has an owner, a time and a status the whole office can check.' },
      { icon: UserRoundSearch, title: 'Organized customer records', text: 'Past visits, equipment and notes are stored against the customer, so every call starts informed.' },
      { icon: ShieldCheck, title: 'Easier AMC tracking', text: 'Contracts, scheduled visits and renewal dates are visible before they are due.' },
      { icon: ClipboardCheck, title: 'Efficient work order management', text: 'Create, assign and close work orders with checklists, parts and service reports.' },
      { icon: Package, title: 'Better inventory visibility', text: 'See warehouse and van stock and spot low-stock parts before they hold up a job.' },
      { icon: ReceiptText, title: 'Simplified billing operations', text: 'Move from quotation to invoice and payment follow-up without retyping job details.' },
    ],
  },

  faqs: [
    {
      q: 'What is Field Service Management Software?',
      a: 'Field service management software helps a business that sends technicians to customer sites run that work: recording requests, creating work orders, assigning and tracking technicians, managing AMC contracts and spare parts, and raising invoices. FSMFlow brings those steps into one platform so the office and the field team work from the same information.',
    },
    {
      q: 'Is FSMFlow suitable for small businesses in Salem?',
      a: 'Yes. FSMFlow is designed for service businesses of different sizes, including small teams that still run on phone calls, notebooks and spreadsheets. A demo is the easiest way to see how it fits your team and which parts you would use first.',
    },
    {
      q: 'Can I track field technicians?',
      a: 'Yes. Assign jobs to technicians and follow each job as it moves from assigned to completed. The dashboard shows technician workload and job status, and technicians update their jobs from the FSMFlow field service app.',
    },
    {
      q: 'Does FSMFlow support AMC management?',
      a: 'Yes. Store AMC and warranty details against the customer and their equipment, schedule the visits a contract includes and get renewal reminders ahead of expiry, so follow-ups are not left to memory.',
    },
    {
      q: 'Can I manage multiple technicians?',
      a: 'Yes. Keep a profile for each technician with their skills, schedule jobs against availability and compare workload across the team. This helps spread work fairly and avoid double-booking.',
    },
    {
      q: 'Does FSMFlow provide a mobile application?',
      a: 'Yes. The field service app gives technicians their jobs, customer details, checklists, photos, parts used and customer sign-off on a phone, and the office sees the updates.',
    },
    {
      q: 'Can I manage customer billing and inventory?',
      a: 'Yes. Create quotations and invoices from job details and keep track of payment status. For stock, track spare parts across the warehouse and vans and get low-stock alerts before you run out.',
    },
    {
      q: 'How can I book a Field Service Management Software demo in Salem?',
      a: 'Use the Book a Free Demo button on this page, fill in the short form on the demo page and we will get back to you to arrange a walkthrough of FSMFlow for your business. You can also message us on WhatsApp.',
    },
  ],

  cta: {
    title: 'Ready to Grow Your Service Business in Salem?',
    text: 'Stop managing service operations manually. Bring your customers, technicians, work orders and business operations together with FSMFlow.',
    note: 'Prefer to talk first? Message us on WhatsApp and we will help you pick a time.',
  },
}

export const LOCATION_PAGES: Record<string, LocationContent> = {
  [salem.slug]: salem,
}
