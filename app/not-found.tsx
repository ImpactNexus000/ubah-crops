import { Button } from '@/components/ui/Button';
import { contact } from '@/data/site-config';

export const metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

/**
 * The old site shipped several dead links (audit item 5). Those URLs are still
 * in the wild, so the 404 routes people onward instead of dead-ending them.
 */
export default function NotFound() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="container-page max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight tracking-[-0.02em] text-forest sm:text-5xl">
          We couldn&rsquo;t find that page
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-charcoal-600">
          The link may be out of date. Our products, company background, and
          contact details are all still here.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/products" size="lg">
            Explore Products
          </Button>
          <Button href="/" variant="secondary" size="lg">
            Back to Home
          </Button>
        </div>

        <p className="mt-8 text-sm text-charcoal-600">
          Looking for something specific?{' '}
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ochre underline-offset-4 hover:underline"
          >
            Message us on WhatsApp
          </a>{' '}
          or email{' '}
          <a
            href={`mailto:${contact.email}`}
            className="font-medium text-ochre underline-offset-4 hover:underline"
          >
            {contact.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
