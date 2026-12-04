import { Building2, CalendarClock, ClipboardCheck, History, Home } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { TextLink } from '@/components/ui/Button'
import { CheckList } from '@/components/ui/CheckList'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

/**
 * Additive content sections for the HVAC solution page. Every capability named
 * here is already documented elsewhere on fsmflow.in (feature pages, pricing, FAQs):
 * no invented integrations, statistics, customers or compliance claims.
 */

interface Point {
  icon: LucideIcon
  title: string
  text: string
}

const MAINTENANCE_POINTS: Point[] = [
  {
    icon: CalendarClock,
    title: 'Plan maintenance visits ahead of the season',
    text: 'Quarterly or half-yearly visits come from the AMC schedule and appear on the calendar as jobs. You can assign them to technicians before the peak cooling season instead of juggling them alongside breakdown calls.',
  },
  {
    icon: ClipboardCheck,
    title: 'Use an HVAC inspection checklist that fits the job',
    text: 'Attach a checklist to each job type: filters, gas pressure, compressor, drain line and, for installations, piping and testing. Every technician follows the same steps, and the ticked list becomes part of the service report.',
  },
  {
    icon: History,
    title: 'Keep HVAC equipment tracking on the unit, not in memory',
    text: 'Each AC or VRF unit has a record with its model, serial number, location, install date, warranty and service history. Completed jobs save the visit, checklist, parts and notes against that unit, so the next technician sees what was done and what was replaced.',
  },
]

/** HVAC preventive maintenance + equipment history. Sits after the AMC section. */
export function HvacMaintenance() {
  return (
    <section id="preventive-maintenance" aria-labelledby="hvac-maintenance-heading" className="relative bg-mist py-20 md:py-28">
      <Container size="wide">
        <Reveal>
          <SectionHeading
            id="hvac-maintenance-heading"
            eyebrow="Preventive maintenance"
            title="HVAC preventive maintenance and equipment history, unit by unit"
            lead="Planned maintenance is how an HVAC service business keeps customers and avoids emergency calls. It only works when each visit is scheduled, done to a standard and recorded against the exact unit that was serviced."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3 lg:gap-6">
          {MAINTENANCE_POINTS.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.title} delay={i * 80}>
                <article className="h-full rounded-[28px] bg-white p-6 shadow-card ring-1 ring-ink-900/[0.07] md:p-7">
                  <span className="flex size-11 items-center justify-center rounded-[14px] bg-brand-50 text-brand-600 ring-1 ring-brand-100" aria-hidden="true">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-[1.1875rem] font-semibold tracking-[-0.02em] text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-[0.9688rem] leading-relaxed text-ink-600">{p.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-8">
          <TextLink href="/features/asset-management-software">Explore equipment and asset tracking</TextLink>
          <TextLink href="/features/work-order-management-software">Explore HVAC work order management</TextLink>
          <TextLink href="/features/warranty-management-software">See how AMC visits are scheduled</TextLink>
        </Reveal>
      </Container>
    </section>
  )
}

/** Residential vs commercial HVAC workflows, installation / repair / maintenance, customer communication. */
export function HvacSegments() {
  return (
    <section id="residential-commercial" aria-labelledby="hvac-segments-heading" className="relative bg-wash-gradient py-20 md:py-28">
      <Container size="wide">
        <Reveal>
          <SectionHeading
            id="hvac-segments-heading"
            eyebrow="Residential & commercial"
            eyebrowTone="aqua"
            title="Residential and commercial HVAC service workflows"
            lead="A home with one split AC and a clinic with six units need different handling. Field service management software for HVAC has to cope with both, so the job flow stays the same while the units, visits and paperwork change."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 lg:gap-6">
          <Reveal>
            <article className="h-full rounded-[28px] bg-white p-6 shadow-card ring-1 ring-ink-900/[0.07] md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-[14px] bg-aqua-50 text-aqua-600 ring-1 ring-aqua-100" aria-hidden="true">
                  <Home className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="text-[1.1875rem] font-semibold tracking-[-0.02em] text-ink-900">Residential HVAC service</h3>
              </div>
              <p className="mt-4 text-[0.9688rem] leading-relaxed text-ink-600">
                Home customers call when something stops working, and they expect a quick answer. The priority is speed from call to technician.
              </p>
              <CheckList
                className="mt-5"
                items={[
                  'Log the call as a service request against the customer and the unit',
                  'Assign the nearest technician with the right skills',
                  'Record parts used and send the invoice from the completed job, ready while the technician is still on site',
                  'Offer an AMC to the customer once the repair is done',
                ]}
              />
            </article>
          </Reveal>
          <Reveal delay={90}>
            <article className="h-full rounded-[28px] bg-white p-6 shadow-card ring-1 ring-ink-900/[0.07] md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-[14px] bg-iris-50 text-iris-700 ring-1 ring-iris-100" aria-hidden="true">
                  <Building2 className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="text-[1.1875rem] font-semibold tracking-[-0.02em] text-ink-900">Commercial HVAC service</h3>
              </div>
              <p className="mt-4 text-[0.9688rem] leading-relaxed text-ink-600">
                Clinics, hotels, offices and shops run many units on a contract. The priority is that every scheduled visit happens and is documented.
              </p>
              <CheckList
                className="mt-5"
                items={[
                  'Set up an AMC with the units covered and the visit schedule',
                  'Run one visit across several units with a single checklist and report',
                  'Keep warranty dates and service history for every unit on the site',
                  'Follow renewals and pending payments by customer and age',
                ]}
              />
            </article>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2 lg:gap-12">
          <Reveal>
            <h3 className="text-h3 font-semibold text-ink-900">Installation, repair and maintenance workflows</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-600">
              Installation, repair and maintenance are different kinds of work, so each job type carries its own checklist. An installation moves from
              site visit and quotation to a handover record, a repair is logged against the unit that failed, and a maintenance visit follows the
              inspection list. All three end in a service report and, where needed, an AMC.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h3 className="text-h3 font-semibold text-ink-900">Customer communication and follow-ups</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-600">
              Customers want to know who is coming and when, and what was done afterwards. FSMFlow gives the customer the technician and an ETA,
              takes their sign-off on the technician’s phone and produces a service report from the job. Pending payments by customer and age show
              you who needs a follow-up, and AMC reminders show whose contract is due.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-8">
          <TextLink href="/features/field-service-app">See the technician sign-off and service report</TextLink>
          <TextLink href="/features/quotation-software">Send quotations and invoices from the job</TextLink>
        </Reveal>
      </Container>
    </section>
  )
}

const COMPARISON: { area: string; manual: string; software: string }[] = [
  {
    area: 'Service requests',
    manual: 'Requests sit in call logs and chat threads, so follow-up depends on who remembers.',
    software: 'Each request becomes a job record tied to the customer, site and unit.',
  },
  {
    area: 'Technician scheduling',
    manual: 'The plan lives on a whiteboard or one phone, so clashes surface on the day.',
    software: 'Technician skills, area, leave and workload are visible on a single weekly schedule.',
  },
  {
    area: 'Equipment history',
    manual: 'Past repairs mean searching old job cards and chats.',
    software: 'Every unit carries its own history of visits, parts and notes.',
  },
  {
    area: 'AMC and renewals',
    manual: 'Renewal dates sit in a notebook or sheet and are easy to miss.',
    software: 'Contract visits are generated for you and renewals are flagged ahead of time.',
  },
  {
    area: 'Spare parts',
    manual: 'Stock is checked by phone call or a trip to the store, usually after a job has stalled.',
    software: 'Warehouse and van stock is visible with low-stock alerts, and parts are tied to the job.',
  },
  {
    area: 'Payments',
    manual: 'Outstanding amounts are rebuilt from messages at month end.',
    software: 'Invoices are raised from completed jobs, with pending payments listed by age.',
  },
]

/** Buyer-intent guide: how to choose, essential features, manual vs software, small and growing companies. */
export function HvacBuyerGuide() {
  return (
    <section id="choose-hvac-software" aria-labelledby="hvac-choose-heading" className="relative bg-wash-gradient py-20 md:py-28">
      <Container size="wide">
        <Reveal>
          <SectionHeading
            id="hvac-choose-heading"
            eyebrow="Buyer’s guide"
            title="How to choose HVAC field service management software"
            lead="Most HVAC field service management software looks alike on a feature list. What matters is whether it follows an HVAC job from the first call to the next scheduled visit, and whether your technicians will actually use it on site."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <h3 className="text-h3 font-semibold text-ink-900">Essential features for HVAC service businesses</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-600">Check each of these against the software you are considering:</p>
            <CheckList
              className="mt-5"
              items={[
                'Service requests that turn into jobs linked to the customer and the unit',
                'Technician scheduling by skill, area and workload',
                'Unit-level service history and warranty status',
                'AMC contracts with scheduled visits and renewal reminders',
                'Spare parts tracked across warehouse and vans, linked to jobs',
                'A phone app with checklists, photos and customer sign-off',
                'Quotations, invoices and payment follow-up from the same record',
                'Reports on revenue, jobs, technician productivity and renewals',
              ]}
            />
          </Reveal>

          <Reveal delay={90}>
            <h3 className="text-h3 font-semibold text-ink-900">HVAC software for small and growing service companies</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-600">
              A small team does not need every module on day one. Service-only companies can start with jobs, technicians and AMC, then add
              quotations, spare parts and reports as the work grows. Installation businesses can begin with enquiries, site visits and quotations
              and move customers into AMC afterwards.
            </p>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-600">
              Companies running several branches and a larger field team can set up FSMFlow around their branches, roles and permissions on the
              Enterprise plan.
            </p>
            <div className="mt-5">
              <TextLink href="/pricing">See FSMFlow plans</TextLink>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
          <TextLink href="/features/employee-management-software">How technician skills and workload are scheduled</TextLink>
          <TextLink href="/features/inventory-management-software">How spare parts and van stock are tracked</TextLink>
          <TextLink href="/features/reporting-software">Reports on jobs, revenue and renewals</TextLink>
        </Reveal>

        <Reveal className="mt-14 md:mt-16">
          <h3 className="text-h3 font-semibold text-ink-900">Manual HVAC service management versus software</h3>
          <p className="mt-4 max-w-3xl text-[1.0625rem] leading-relaxed text-ink-600">
            Spreadsheets, WhatsApp groups and paper job cards work for a handful of customers. They start to fail when you have several
            technicians, contract customers and parts on vans.
          </p>
          <div className="mt-6 overflow-x-auto rounded-[28px] bg-white shadow-card ring-1 ring-ink-900/[0.07]">
            <table className="w-full min-w-[640px] border-collapse text-left text-[0.9375rem]">
              <caption className="sr-only">Manual HVAC service management compared with HVAC service software</caption>
              <thead>
                <tr className="border-b border-ink-900/[0.08] bg-mist text-[0.8125rem] font-semibold text-ink-700">
                  <th scope="col" className="px-5 py-3.5 md:px-6">
                    What you manage
                  </th>
                  <th scope="col" className="px-5 py-3.5 md:px-6">
                    Spreadsheets, chats and paper
                  </th>
                  <th scope="col" className="px-5 py-3.5 md:px-6">
                    With HVAC service software
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-900/[0.06]">
                {COMPARISON.map((r) => (
                  <tr key={r.area} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold text-ink-900 md:px-6">
                      {r.area}
                    </th>
                    <td className="px-5 py-4 leading-relaxed text-ink-600 md:px-6">{r.manual}</td>
                    <td className="px-5 py-4 leading-relaxed text-ink-800 md:px-6">{r.software}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className="mt-10 md:mt-12">
          <Eyebrow tone="brand">Before you decide</Eyebrow>
          <h3 className="text-h3 mt-4 font-semibold text-ink-900">Questions to ask in any HVAC software demo</h3>
          <CheckList
            className="mt-5 max-w-3xl"
            items={[
              'Can you show a breakdown call going from request to paid invoice on a phone?',
              'What does a technician see when they open a job for a unit they have never serviced?',
              'How does a six-unit AMC create its visits, and what happens when it is due for renewal?',
              'Can you walk through it using our own installation, repair and AMC jobs?',
            ]}
          />
          <div className="mt-6">
            <TextLink href="/demo?industry=hvac">Book a demo with your own HVAC jobs</TextLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
