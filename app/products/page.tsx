import type { Metadata } from 'next';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contact, siteConfig } from '@/data/site-config';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Our Products',
  description:
    'Garri, starch, ethanol, sorbitol, catfish, smoked and dried fish, and floating feed pellets — processed at Ubah Crops facilities across Anambra, Ebonyi and Enugu for wholesale, institutional and industrial buyers.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-cream-300/60 bg-cream py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Products"
            as="h1"
            subtitle={`Ubah Crops Limited transforms raw crops into the products Nigeria's markets, kitchens, and industries depend on. Every product below is processed at our facilities across ${siteConfig.states.join(', ')} — built for consistency, affordability, and reliable supply.`}
          >
            Eight product lines, processed end to end
          </SectionHeading>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-page">
          <ProductGrid />
        </div>
      </section>

      <section className="bg-cream pb-20 lg:pb-28">
        <div className="container-page">
          <Reveal>
            <div className="rounded-card bg-forest px-6 py-14 text-center sm:px-14">
              <SectionHeading
                as="h2"
                tone="inverse"
                align="center"
                subtitle="We work directly with distributors, NGOs, HMOs, and institutional buyers on custom orders and long-term supply agreements."
              >
                Can&rsquo;t find what you&rsquo;re looking for?
              </SectionHeading>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  Talk to Our Team <span aria-hidden="true">→</span>
                </Button>
                <Button
                  href={contact.whatsapp.href}
                  variant="secondary"
                  size="lg"
                  className="border-cream text-cream hover:bg-cream hover:text-forest"
                >
                  Message us on WhatsApp
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
