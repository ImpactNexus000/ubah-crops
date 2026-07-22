import type { Metadata } from 'next';
import { FounderQuote } from '@/components/about/FounderQuote';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/data/site-config';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description:
    'Ubah Crops Limited is a Nigerian-owned agro-processing company operating across Anambra, Ebonyi and Enugu. Our story, how we work, and where we are headed — from founder Chief Stephen Chibuike Ubah.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-cream-300/60 bg-cream py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Our Story" as="h1">
            Built to close the gap between Nigeria&rsquo;s farms and its markets
          </SectionHeading>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="container-page">
          <Reveal>
            <FounderQuote />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-200/50 py-16 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-prose">
            <SectionHeading as="h2" eyebrow="Who We Are">
              A processor, not a middleman
            </SectionHeading>
            <div className="mt-6 space-y-5 text-charcoal-600">
              <p>
                Ubah Crops Limited is a Nigerian-owned agro-processing company
                operating across {siteConfig.states.join(', ')} states. We
                process garri, catfish, smoked and dried fish, floating feed
                pellets, ethanol, starch, and sorbitol — turning raw crops into
                the products farmers, distributors, and institutions actually
                need, at prices that hold up.
              </p>
              <p>
                Since {siteConfig.foundedYear}, we&rsquo;ve built our approach
                around a simple idea: agro-processing in Nigeria doesn&rsquo;t
                need to be expensive or complicated to be effective. Our
                facilities are designed to be efficient without being
                inaccessible — closing the distance between what&rsquo;s grown
                in the field and what reaches the shelf, the clinic, or the
                export container.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/*
        Anchor target for the footer's "Business Model" link, which previously
        pointed at the malformed https://ubahcr/company-overview/#Bussiness-Model
        on every page (audit item 5).
      */}
      <section id="how-we-work" className="scroll-mt-24 bg-cream py-16 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-prose">
            <SectionHeading as="h2" eyebrow="How We Work">
              Research-led, market-tested, farmer-first
            </SectionHeading>
            <div className="mt-6 space-y-5 text-charcoal-600">
              <p>
                Every product we process starts with a simple filter: does this
                create real value for the farmers who grow it and the buyers who
                need it? We keep our operations research-led and market-tested
                rather than assuming demand — which is why our product line is
                built around what Nigeria&rsquo;s agricultural processors,
                clinics, NGOs, and consumers are actually asking for.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-200/50 py-16 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-prose">
            <SectionHeading as="h2" eyebrow="Where We're Headed">
              Scaling capacity, building toward export
            </SectionHeading>
            <div className="mt-6 space-y-5 text-charcoal-600">
              <p>
                We&rsquo;re scaling our processing capacity across{' '}
                {siteConfig.states.join(', ')}, strengthening partnerships with
                local communities and institutions, and building toward
                export-ready supply chains that can serve international buyers
                as reliably as we serve local ones.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream pb-20 lg:pb-28">
        <div className="container-page">
          <Reveal>
            <div className="rounded-card border border-cream-300 bg-cream-200/60 px-6 py-14 sm:px-14">
              <SectionHeading as="h2" align="center">
                Want to partner with us, invest, or place an order?
              </SectionHeading>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/products" size="lg">
                  Explore Products
                </Button>
                <Button href="/contact" variant="secondary" size="lg">
                  Partner With Us
                </Button>
                <Button href="/investors" variant="ghost">
                  Investor inquiries <span aria-hidden="true">→</span>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
