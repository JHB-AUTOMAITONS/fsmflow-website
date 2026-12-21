import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { NotFoundView } from '@/components/layout/NotFoundView'
import { PageHero } from '@/components/layout/PageHero'
import { SectionTitle } from '@/components/sections/solutions/SectionTitle'
import { StageFlow } from '@/components/sections/solutions/StageFlow'
import { Seo } from '@/components/seo/Seo'
import { Bezel } from '@/components/ui/Bezel'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { CtaBand } from '@/components/ui/CtaBand'
import { FaqList } from '@/components/ui/Faq'
import { IconTile } from '@/components/ui/IconTile'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { getLocationByPath } from '@/data/locations'
import { LOCATION_PAGES } from '@/data/locationPages'
import { WHATSAPP_URL } from '@/data/site'
import { breadcrumbSchema, faqSchema, organizationSchema, softwareSchema, webPageSchema } from '@/lib/schema'
import { useLocationTracking } from '@/lib/useLocationTracking'
import { LocationDemoShowcase } from '@/sections/location/LocationDemoShowcase'
import { LocationHeroVisual } from '@/sections/location/LocationHeroVisual'

const linkCls = 'font-semibold text-brand-600 underline decoration-brand-200 underline-offset-4 hover:text-brand-800 hover:decoration-brand-600'

/**
 * Local landing pages (currently Salem, Tamil Nadu). The city comes from the URL; SEO fields are in
 * `locations.ts` and the unique copy in `locationPages.ts`. Built from the shared section kit and product mockups.
 */
export default function LocationPage() {
  const { pathname } = useLocation()
  const loc = getLocationByPath(pathname)
  const c = loc ? LOCATION_PAGES[loc.slug] : undefined
  useLocationTracking(loc?.slug === 'field-service-management-software-salem' ? 'salem' : loc?.name.toLowerCase())
  if (!loc || !c) return <NotFoundView />

  return (
    <>
      <Seo
        title={loc.seoTitle}
        description={loc.seoDescription}
        path={loc.path}
        jsonLd={[
          organizationSchema(),
          webPageSchema({ name: loc.h1, description: loc.seoDescription, path: loc.path }),
          softwareSchema({ name: 'FSMFlow', description: loc.seoDescription, path: loc.path }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: loc.h1, path: loc.path },
          ]),
          faqSchema(c.faqs),
        ]}
      />

      {/* 1. Hero */}
      <PageHero
        id="location-heading"
        eyebrow={c.eyebrow}
        title={loc.h1}
        lead={c.lead}
        crumbs={[{ label: 'Home', href: '/' }, { label: loc.h1 }]}
        aside={<LocationHeroVisual />}
      >
        <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/demo" size="lg">
            Book a Free Demo
          </ButtonLink>
          <ButtonLink href="#features" size="lg" variant="secondary" arrow={false}>
            Explore Features
          </ButtonLink>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink-900/[0.08] pt-6">
          {c.heroPoints.map((p) => (
            <li key={p} className="text-[0.9375rem] font-medium text-ink-700">
              {p}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* 2. Business problems */}
      <Section tone="mist" aria-labelledby="problems-heading">
        <Container>
          <Reveal>
            <SectionTitle id="problems-heading" accent="brand" eyebrow="Common challenges" title={c.problems.title} />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.problems.items.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 60}>
                <Bezel className="h-full" coreClassName="flex h-full flex-col p-5 md:p-6">
                  <IconTile icon={p.icon} tone="heat" size="lg" />
                  <h3 className="mt-5 text-[1.125rem] font-semibold tracking-[-0.02em] text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{p.text}</p>
                </Bezel>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 3. Features */}
      <Section id="features" tone="white" aria-labelledby="features-heading" className="scroll-mt-24">
        <Container>
          <Reveal>
            <SectionTitle id="features-heading" accent="brand" eyebrow="FSMFlow features" title={c.features.title} lead={c.features.lead} />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.features.items.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 4) * 60}>
                <Bezel interactive className="h-full" coreClassName="flex h-full flex-col p-5 md:p-6">
                  <IconTile icon={f.icon} tone="brand" size="lg" />
                  <h3 className="mt-5 text-[1.125rem] font-semibold tracking-[-0.02em] text-ink-900">{f.title}</h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-600">{f.text}</p>
                  <Link to={f.href} className="-mb-2 mt-3 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-600 hover:text-brand-800">
                    {f.linkLabel}
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </Bezel>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="mt-10 max-w-3xl text-[1.0625rem] leading-relaxed text-ink-600">
              New to FSMFlow? Start with the{' '}
              <Link to="/" className={linkCls}>
                Field Service Management Software
              </Link>{' '}
              overview, then see how it handles{' '}
              <Link to="/features/work-order-management-software" className={linkCls}>
                Work Order Management
              </Link>
              ,{' '}
              <Link to="/features/warranty-management-software" className={linkCls}>
                AMC Management Software
              </Link>{' '}
              and{' '}
              <Link to="/solutions/hvac-field-service-software" className={linkCls}>
                HVAC Service Management
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* 4. Industries */}
      <Section tone="mist" aria-labelledby="industries-heading">
        <Container>
          <Reveal>
            <SectionTitle id="industries-heading" accent="brand" eyebrow="Industries" title={c.industries.title} lead={c.industries.lead} />
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.industries.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 3) * 60}>
                <Bezel interactive className="h-full" coreClassName="flex h-full flex-col p-5 md:p-6">
                  <IconTile icon={item.icon} tone="brand" size="lg" />
                  <h3 className="mt-5 text-[1.125rem] leading-snug font-semibold tracking-[-0.02em] text-ink-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-600">{item.text}</p>
                  <Link to={item.href} className="-mb-2 mt-3 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-600 hover:text-brand-800">
                    {item.linkLabel}
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </Bezel>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 5. How it works */}
      <Section tone="white" aria-labelledby="workflow-heading">
        <Container>
          <Reveal>
            <SectionTitle id="workflow-heading" accent="brand" eyebrow="How FSMFlow works" title={c.workflow.title} lead={c.workflow.lead} />
          </Reveal>
          <StageFlow className="mt-14" stages={c.workflow.stages} variant="line" nodes="icon" accent="brand" />
        </Container>
      </Section>

      {/* 6. Local content */}
      <Section tone="mist" aria-labelledby="local-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
            <Reveal>
              <SectionTitle id="local-heading" accent="brand" eyebrow="Across Salem" title={c.local.title} lead={c.local.lead} />
              <h3 className="mt-10 font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-ink-900">{c.local.whyTitle}</h3>
              {c.local.why.map((p) => (
                <p key={p} className="mt-3 text-[1.0625rem] leading-relaxed text-ink-600">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal delay={100}>
              <h3 className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-ink-900">{c.local.areasTitle}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{c.local.areasLead}</p>
              <div className="mt-6 space-y-4">
                {c.local.groups.map((g) => (
                  <Bezel key={g.title} coreClassName="p-5 md:p-6">
                    <h4 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink-900">{g.title}</h4>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-600">{g.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {g.areas.map((a) => (
                        <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-[0.875rem] font-medium text-brand-800 ring-1 ring-brand-100">
                          <MapPin className="size-3.5 text-brand-500" aria-hidden="true" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </Bezel>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16">
            <h3 className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-ink-900">{c.local.howTitle}</h3>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {c.local.how.map((h) => (
                <li key={h.title} className="rounded-[24px] bg-white p-5 shadow-card ring-1 ring-ink-900/[0.07] md:p-6">
                  <h4 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink-900">{h.title}</h4>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-600">{h.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-600">{c.local.note}</p>
          </Reveal>
        </Container>
      </Section>

      {/* 7. Product demonstration */}
      <Section tone="white" aria-labelledby="demo-heading">
        <Container>
          <Reveal>
            <SectionTitle id="demo-heading" accent="brand" eyebrow="Product tour" title={c.demo.title} lead={c.demo.lead} />
          </Reveal>
          <LocationDemoShowcase />
          <Reveal className="mt-14 flex justify-center">
            <ButtonLink href="/demo" size="lg">
              {c.demo.cta}
            </ButtonLink>
          </Reveal>
        </Container>
      </Section>

      {/* 8. Benefits */}
      <Section tone="mist" aria-labelledby="benefits-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <SectionTitle id="benefits-heading" accent="brand" eyebrow="Business benefits" title={c.benefits.title} lead={c.benefits.lead} />
            </Reveal>
            <Reveal delay={100}>
              <ul className="divide-y divide-ink-900/[0.08] rounded-[28px] bg-white ring-1 ring-ink-900/[0.07] shadow-card">
                {c.benefits.items.map((b) => (
                  <li key={b.title} className="flex gap-4 p-5 md:p-6">
                    <IconTile icon={b.icon} tone="brand" />
                    <div>
                      <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink-900">{b.title}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-600">{b.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 9. FAQ */}
      <Section tone="white" aria-labelledby="location-faq-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <SectionTitle
                id="location-faq-heading"
                accent="brand"
                eyebrow="FAQ"
                title={`Questions from service teams in ${loc.name}`}
                lead="Short answers about what FSMFlow does. Anything specific to your business is best confirmed in a demo."
              />
            </Reveal>
            <Reveal delay={100}>
              <FaqList items={c.faqs} />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 10. Final CTA */}
      <CtaBand
        title={c.cta.title}
        text={c.cta.text}
        primary={{ label: 'Book Your Free Demo', href: '/demo' }}
        secondary={{ label: 'Chat on WhatsApp', href: WHATSAPP_URL }}
        note={c.cta.note}
      />
    </>
  )
}
