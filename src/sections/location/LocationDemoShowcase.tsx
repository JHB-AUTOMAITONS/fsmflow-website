import { LayoutDashboard } from 'lucide-react'
import type { ComponentType } from 'react'
import { LiveBadge, ProductWindow } from '@/components/product/ProductWindow'
import { ServiceDashboardPanel } from '@/components/product/ServiceDashboard'
import { FEATURE_VISUALS, type FeatureVisualProps } from '@/components/product/feature-visuals'
import { TextLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

interface Shot {
  slug: string
  title: string
  text: string
  linkLabel: string
}

const SHOTS: Shot[] = [
  { slug: 'employee-management-software', title: 'Technician management', text: 'A weekly schedule by technician, with skills and workload visible before you assign the next job.', linkLabel: 'Technician management software' },
  { slug: 'work-order-management-software', title: 'Work order management', text: 'Priority, timeline, assigned technician, checklist and parts for each work order.', linkLabel: 'Work order management software' },
  { slug: 'warranty-management-software', title: 'AMC dashboard', text: 'Contract coverage, scheduled visits and renewal alerts in one view.', linkLabel: 'AMC management software' },
  { slug: 'inventory-management-software', title: 'Inventory management', text: 'Spare parts against minimum levels, with warehouse and van stock and low-stock alerts.', linkLabel: 'Inventory management software' },
  { slug: 'quotation-software', title: 'Billing and invoicing', text: 'Quotation line items, approval status and payment follow-up for each job.', linkLabel: 'Quotation and invoicing software' },
  { slug: 'field-service-app', title: 'Technician mobile app', text: 'Jobs, checklists, photos, parts and customer sign-off on the technician’s phone.', linkLabel: 'Field service app' },
]

/** Product demonstration: the web dashboard plus one visual per module, all from the shared mockup kit. */
export function LocationDemoShowcase() {
  return (
    <>
      <Reveal className="mx-auto mt-12 max-w-5xl">
        <ProductWindow
          title="FSMFlow · Service dashboard"
          subtitle="Sample data"
          icon={LayoutDashboard}
          actions={<LiveBadge />}
          label="FSMFlow web dashboard for a field service business with job counts, today's schedule, technician locations on a map and revenue charts"
        >
          <ServiceDashboardPanel variant="full" />
        </ProductWindow>
        <p className="mt-4 text-center text-xs text-ink-500">Web dashboard · illustrative product visual with sample data</p>
      </Reveal>

      <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {SHOTS.map((s, i) => {
          const Visual = FEATURE_VISUALS[s.slug] as ComponentType<FeatureVisualProps>
          return (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 90} className="flex flex-col">
              <Visual compact />
              <h3 className="mt-6 text-[1.125rem] font-semibold tracking-[-0.02em] text-ink-900">{s.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-600">{s.text}</p>
              <TextLink href={`/features/${s.slug}`} className="mt-2 inline-flex min-h-11 items-center self-start">
                {s.linkLabel}
              </TextLink>
            </Reveal>
          )
        })}
      </ul>
    </>
  )
}
