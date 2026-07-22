import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { marketFigures, positioning, roadmap } from '@/data/investors';
import { contact } from '@/data/site-config';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Investors',
    description:
      'Market opportunity, growth roadmap and positioning for Ubah Crops Limited — a Nigerian agro-processing company operating across Anambra, Ebonyi and Enugu.',
    path: '/investors',
  }),
  /*
   * Kept out of search results. Market-sizing material belongs in front of
   * investors who ask for it, not indexed alongside the public brand story
   * (audit item 4). The page stays reachable by direct link so it can be shared
   * deliberately; add real gating when there are real investor materials.
   */
  robots: { index: false, follow: false },
};

export default function InvestorsPage() {
  return (
    <>
      <section className="border-b border-cream-300/60 bg-cream py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Investors"
            as="h1"
            subtitle="Ubah Crops Limited is building value-added agro-processing capacity in south-east Nigeria. This page summarises the opportunity we're building against, where we're headed, and how we're positioned."
          >
            The opportunity we&rsquo;re building against
          </SectionHeading>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading as="h2" eyebrow="Market Opportunity">
              A large, under-processed domestic market
            </SectionHeading>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {marketFigures.map((figure, i) => (
              <li key={figure.label}>
                <Reveal delay={i * 0.08} className="h-full">
                  <Card className="h-full">
                    <CardBody>
                      <p className="font-heading text-4xl font-semibold text-ochre">
                        {figure.value}
                      </p>
                      <h3 className="mt-3 font-heading text-lg font-semibold text-forest">
                        {figure.label}
                      </h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-charcoal-600">
                        {figure.context}
                      </p>
                    </CardBody>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>

          {marketFigures.some((figure) => figure.sourcePending) && (
            <Reveal>
              <p className="mt-8 border-l-2 border-ochre bg-cream-200/70 px-4 py-3 text-sm leading-relaxed text-charcoal-600">
                <span className="font-semibold text-charcoal">
                  Sourcing note:
                </span>{' '}
                the market figures above are drawn from internal research and are
                pending independent citation. Full methodology is available on
                request — please treat them as indicative until then.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-forest py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading as="h2" eyebrow="Growth Roadmap" tone="inverse">
              Where we&rsquo;re taking the business
            </SectionHeading>
          </Reveal>

          <ol className="mt-12 space-y-4">
            {roadmap.map((milestone, i) => (
              <li key={milestone.title}>
                <Reveal delay={i * 0.08}>
                  <div className="rounded-card border border-cream/15 bg-forest-800 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-cream/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cream/70">
                        {milestone.status === 'in-progress'
                          ? 'In progress'
                          : 'Planned'}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-ochre">
                        {milestone.timeline === 'pending'
                          ? 'Timeline to be confirmed'
                          : milestone.timeline}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-semibold text-cream">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-cream/70">
                      {milestone.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          {roadmap.some((milestone) => milestone.timeline === 'pending') && (
            <Reveal>
              <p className="mt-8 text-sm leading-relaxed text-cream/60">
                Milestone timings are being finalised and are stated as
                confirmed dates in our investor materials rather than estimated
                here.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading as="h2" eyebrow="Positioning">
              How we&rsquo;re built to compete
            </SectionHeading>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {positioning.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 0.07} className="h-full">
                  <Card className="h-full">
                    <CardBody>
                      <h3 className="font-heading text-xl font-semibold text-forest">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[0.9375rem] leading-relaxed text-charcoal-600">
                        {item.body}
                      </p>
                    </CardBody>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream pb-20 lg:pb-28">
        <div className="container-page">
          <Reveal>
            <div className="rounded-card border border-cream-300 bg-cream-200/60 px-6 py-14 sm:px-14">
              <SectionHeading
                as="h2"
                align="center"
                subtitle="We share detailed financials, capacity data and milestone timelines directly with prospective investors and partners."
              >
                Request investor materials
              </SectionHeading>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/contact?product=general" size="lg">
                  Get in touch <span aria-hidden="true">→</span>
                </Button>
                <Button
                  href={`mailto:${contact.email}`}
                  variant="secondary"
                  size="lg"
                >
                  {contact.email}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
