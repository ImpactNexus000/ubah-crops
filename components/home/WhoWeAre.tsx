import { Button } from '@/components/ui/Button';
import { Figure } from '@/components/ui/Figure';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/data/site-config';

export function WhoWeAre() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <Figure
            alt="Ubah Crops processing facility in south-east Nigeria"
            needs="Facility exterior or team photo"
            aspect="aspect-[5/4]"
          />
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.1}>
          {/*
            Teaser only — the full "Who We Are" narrative and the founder story
            live on /about. Keep this to one paragraph so the two pages aren't
            competing for the same search terms with identical copy.
          */}
          <SectionHeading eyebrow="Who We Are" as="h2">
            Nigerian-owned, processing across three states
          </SectionHeading>

          <div className="mt-6 space-y-5 text-charcoal-600">
            <p>
              Ubah Crops Limited is a Nigerian-owned agro-processing company
              operating across {siteConfig.states.join(', ')} states. We process
              garri, catfish, smoked and dried fish, floating feed pellets,
              ethanol, starch, and sorbitol — turning raw crops into the
              products farmers, distributors, and institutions actually need, at
              prices that hold up.
            </p>
          </div>

          <div className="mt-8">
            <Button href="/about" variant="ghost">
              Read our story <span aria-hidden="true">→</span>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
