import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Figure } from '@/components/ui/Figure';
import type { Product } from '@/data/products';

/**
 * Specs live behind a native <details> disclosure — accessible and keyboard
 * operable with no JavaScript, which keeps this a server component.
 */
export function ProductCard({ product }: { product: Product }) {
  const provisional = product.status === 'placeholder';

  return (
    <Card
      as="article"
      interactive
      className="flex h-full scroll-mt-28 flex-col"
      id={product.slug}
    >
      <Figure
        src={product.image}
        alt={`${product.name} produced by Ubah Crops`}
        needs={`${product.name} photo`}
        aspect="aspect-[16/10]"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="rounded-b-none"
      />

      <CardBody className="flex flex-1 flex-col">
        <h3 className="font-heading text-2xl font-semibold text-forest">
          {product.name}
        </h3>
        <p className="mt-2 font-heading text-[0.9375rem] italic text-ochre">
          {product.tagline}
        </p>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-charcoal-600">
          {product.description}
        </p>

        <details className="group mt-5 border-t border-cream-300 pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded text-sm font-semibold text-forest [&::-webkit-details-marker]:hidden">
            Specifications
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 group-open:rotate-180"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>

          <dl className="mt-4 space-y-2.5 text-[0.9375rem]">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-wrap justify-between gap-x-4 gap-y-0.5"
              >
                <dt className="text-charcoal-400">{spec.label}</dt>
                <dd
                  className={
                    spec.pending
                      ? 'italic text-charcoal-400'
                      : 'text-right font-medium text-charcoal'
                  }
                >
                  {spec.pending ? 'To be confirmed' : spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {provisional && (
            <p className="mt-4 border-l-2 border-ochre bg-cream-200/70 px-3 py-2.5 text-xs leading-relaxed text-charcoal-600">
              <span className="font-semibold text-charcoal">
                Specifications are provisional.
              </span>{' '}
              {product.criticalNote ??
                'Exact figures are confirmed in writing on quotation — please verify before ordering.'}
            </p>
          )}
        </details>

        <div className="mt-5 border-t border-cream-300 pt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
            Ideal for
          </h4>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {product.idealFor.map((buyer) => (
              <li
                key={buyer}
                className="rounded-full bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-700"
              >
                {buyer}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <Button
            href={`/contact?product=${product.slug}`}
            className="w-full sm:w-auto"
          >
            Request a Quote <span aria-hidden="true">→</span>
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
