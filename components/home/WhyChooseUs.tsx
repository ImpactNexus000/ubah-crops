import { Card, CardBody } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

/**
 * On the old site this section was image-only — invisible to search engines and
 * screen readers (audit item 11). Rebuilt as real HTML.
 *
 * Every claim below is drawn from the approved copy doc. Nothing here asserts a
 * certification, a client, a volume figure, or a superlative ("the only
 * processor in the region") — those need proof before they go on a page an
 * export buyer will read.
 */
const reasons = [
  {
    title: 'Processed, not just traded',
    body: 'We run the value-added step ourselves — cassava into garri and starch, fish into smoked and dried stock, crops into ethanol and sorbitol. Buyers get a finished, market-ready product rather than a raw commodity to handle themselves.',
  },
  {
    title: 'Priced without the middlemen',
    body: 'Sourcing locally and processing in-house removes the layers of markup that sit between a Nigerian farm and a Nigerian buyer. That margin stays with the farmers who grow it and the buyers who need it.',
  },
  {
    title: 'Supply you can plan around',
    body: 'Facilities across three states mean supply is not tied to a single location or a single harvest window — the difference between a seasonal market purchase and a partner you can build a supply agreement with.',
  },
  {
    title: 'Research-led product lines',
    body: 'Every product starts with one filter: does this create real value for the farmers who grow it and the buyers who need it? Our range is market-tested against what processors, clinics, NGOs, and consumers are actually asking for — not assumed demand.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-forest py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            as="h2"
            tone="inverse"
            align="center"
            subtitle="Four reasons distributors, institutions, and industrial buyers work with us."
          >
            What you get from a processor, not a broker
          </SectionHeading>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <li key={reason.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <Card className="h-full border-transparent bg-cream">
                  <CardBody>
                    <h3 className="font-heading text-xl font-semibold text-forest">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-charcoal-600">
                      {reason.body}
                    </p>
                  </CardBody>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
