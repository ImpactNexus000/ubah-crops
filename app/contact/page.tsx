import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contact, siteConfig } from '@/data/site-config';
import { pageMetadata } from '@/lib/metadata';
import { isValidProductSlug } from '@/lib/validation/contact';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Request a quote or talk to the Ubah Crops team about custom orders and long-term supply agreements. Call, email, or message us on WhatsApp.',
  path: '/contact',
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;
  // Pre-fills the product dropdown from "Request a Quote" on any product card.
  const initialProduct = isValidProductSlug(params.product)
    ? params.product
    : undefined;

  return (
    <>
      <section className="border-b border-cream-300/60 bg-cream py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Contact"
            as="h1"
            subtitle="Tell us what you need and we'll come back with a quote. For custom orders, bulk pricing, or long-term supply agreements, our team is a message away."
          >
            Talk to our team
          </SectionHeading>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-forest">
              Send us an inquiry
            </h2>
            <div className="mt-7">
              <ContactForm initialProduct={initialProduct} />
            </div>
          </div>

          <aside className="lg:pt-1">
            {/*
              WhatsApp leads deliberately — it is the dominant B2B channel for
              this buyer base and was missing entirely from the old site
              (audit item 10).
            */}
            <div className="rounded-card border border-forest/15 bg-forest-50 p-6">
              <h2 className="font-heading text-xl font-semibold text-forest">
                Fastest way to reach us
              </h2>
              <p className="mt-2 text-[0.9375rem] text-charcoal-600">
                Message us on WhatsApp for quotes, availability, and order
                questions.
              </p>
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-card bg-ochre px-5 py-3 font-semibold text-cream transition-colors hover:bg-ochre-600"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.5 9.5 0 0 1-4.83-1.32l-.35-.2-3.59.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.06c0-5.23 4.27-9.5 9.51-9.5 2.54 0 4.92.99 6.71 2.79a9.44 9.44 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5zM20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .18 5.32.17 11.87c0 2.09.55 4.13 1.59 5.93L.07 24l6.34-1.66a11.86 11.86 0 0 0 5.63 1.44h.01c6.54 0 11.87-5.33 11.87-11.88 0-3.17-1.24-6.15-3.48-8.4z" />
                </svg>
                {contact.whatsapp.display}
              </a>
            </div>

            <div className="mt-8">
              <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-400">
                Call or email
              </h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-medium text-forest underline-offset-4 hover:text-ochre hover:underline"
                  >
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.phoneNG.href}
                    className="font-medium text-forest underline-offset-4 hover:text-ochre hover:underline"
                  >
                    {contact.phoneNG.display}
                  </a>{' '}
                  <span className="text-sm text-charcoal-400">Nigeria</span>
                </li>
                <li>
                  <a
                    href={contact.phoneUK.href}
                    className="font-medium text-forest underline-offset-4 hover:text-ochre hover:underline"
                  >
                    {contact.phoneUK.display}
                  </a>{' '}
                  <span className="text-sm text-charcoal-400">
                    United Kingdom
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-400">
                Operations
              </h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-charcoal-600">
                Processing facilities across{' '}
                <span className="font-medium text-charcoal">
                  {siteConfig.states.join(', ')}
                </span>{' '}
                states, Nigeria.
              </p>
            </div>

            {contact.offices.map((office) => (
              <div key={office.label} className="mt-8">
                <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-400">
                  {office.label}
                </h2>
                <address className="mt-4 text-[0.9375rem] not-italic leading-relaxed text-charcoal-600">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
