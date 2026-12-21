import { Bell, Check, IndianRupee, LayoutDashboard } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { LiveBadge, ProductWindow } from '@/components/product/ProductWindow'
import { PhoneFrame } from '@/components/product/PhoneFrame'
import { ServiceDashboardPanel } from '@/components/product/ServiceDashboard'
import { TechJobsScreen } from '@/components/product/TechScreens'
import { cn } from '@/lib/cn'

/** Small decorative card that floats beside the dashboard (hidden from assistive tech, cheap CSS motion). */
function Float({ className, delay, children }: { className?: string; delay: number; children: ReactNode }) {
  return (
    <div
      className={cn('hero-in absolute z-10 hidden rounded-[20px] bg-white p-3.5 shadow-float ring-1 ring-ink-900/[0.07] md:block', className)}
      style={{ '--d': `${delay}ms` } as CSSProperties}
      aria-hidden="true"
    >
      <div className="animate-float-y" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </div>
    </div>
  )
}

/**
 * Hero visual for the Salem landing page: the FSMFlow service dashboard, the technician app and two floating
 * status cards. All product UI is the shared mockup kit (fictional sample data), not stock imagery.
 */
export function LocationHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[680px] pb-4 sm:pb-16">
      <div className="pointer-events-none absolute -inset-x-4 -top-8 -bottom-4 -z-10" aria-hidden="true">
        <div className="absolute top-2 right-0 size-64 rounded-full bg-aqua-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-4 size-64 rounded-full bg-iris-200/40 blur-3xl" />
      </div>

      <ProductWindow
        title="FSMFlow · Service control"
        subtitle="Sample data"
        icon={LayoutDashboard}
        actions={<LiveBadge />}
        label="Field Service Management Software in Salem dashboard showing today's jobs, technician status on a live map, customer details and service revenue"
      >
        <ServiceDashboardPanel variant="hero" />
      </ProductWindow>

      <div className="absolute -bottom-2 -left-2 z-10 hidden w-[136px] sm:block md:w-[160px] lg:-left-8">
        <PhoneFrame label="Field service technician mobile application listing today's service jobs with status for each call">
          <TechJobsScreen />
        </PhoneFrame>
      </div>

      <Float delay={650} className="-top-5 right-2 w-[236px] lg:-right-3">
        <div className="flex items-start gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-heat-50 text-heat-600 ring-1 ring-heat-100">
            <Bell className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[12px] leading-tight font-semibold text-ink-900">AMC renewal due</p>
            <p className="mt-0.5 text-[11px] leading-snug text-ink-500">Sample customer · 6 units · in 7 days</p>
          </div>
        </div>
      </Float>

      <Float delay={950} className="right-2 bottom-2 w-[216px] lg:-right-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-mint-50 text-mint-600 ring-1 ring-mint-100">
            <IndianRupee className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="flex items-center gap-1 text-[12px] leading-tight font-semibold text-ink-900">
              Payment received <Check className="size-3 text-mint-500" strokeWidth={3} aria-hidden="true" />
            </p>
            <p className="mt-0.5 font-mono text-[10.5px] text-ink-500">₹3,260 · INV-2291</p>
          </div>
        </div>
      </Float>
    </div>
  )
}
