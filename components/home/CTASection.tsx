import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contact } from '@/data/site-config';

export function CTASection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <div className="rounded-card border border-cream-300 bg-cream-200/60 px-6 py-14 sm:px-14">
            <SectionHeading
              as="h2"
              align="center"
              subtitle="We work directly with distributors, NGOs, HMOs, and institutional buyers on custom orders and long-term supply agreements."
            >
              Want to place an order, partner with us, or invest?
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

            <p className="mt-8 text-center text-sm text-charcoal-600">
              Prefer WhatsApp?{' '}
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ochre underline-offset-4 hover:underline"
              >
                Message us on {contact.whatsapp.display}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
