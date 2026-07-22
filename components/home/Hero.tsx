import { Button } from '@/components/ui/Button';
import { Figure } from '@/components/ui/Figure';
import { siteConfig } from '@/data/site-config';

/**
 * Rebuilt from scratch rather than ported. The old hero stacked "Production"
 * on top of "Farming" via absolute positioning under an <h1> that was just the
 * company name (audit items 1-2). This version is plain flow layout — one h1,
 * no absolutely-positioned text, nothing overlapping at any width — and leads
 * with a value proposition instead of the company name.
 */
export function Hero() {
  return (
    <section className="border-b border-cream-300/60 bg-cream">
      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div className="animate-fade-up">
          <p className="eyebrow">
            Nigerian-owned <span aria-hidden="true">·</span> Agro-processing{' '}
            <span aria-hidden="true">·</span> {siteConfig.states.join(' · ')}
          </p>

          <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-forest sm:text-5xl lg:text-[3.5rem]">
            From Farm to Factory Floor — Value-Added Agro-Products, Built in
            Nigeria
          </h1>

          <p className="mt-6 max-w-xl text-lg text-charcoal-600">
            Ubah Crops Limited processes garri, catfish, ethanol, starch, and
            sorbitol at scale — closing the gap between what Nigerian farmers
            grow and what the market needs, without the markups or middlemen.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/products" size="lg">
              Explore Our Products <span aria-hidden="true">→</span>
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Partner With Us
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-cream-300 pt-8">
            <div>
              <dt className="text-xs uppercase tracking-wider text-charcoal-400">
                Product lines
              </dt>
              <dd className="mt-1 font-heading text-2xl font-semibold text-ochre">
                8
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-charcoal-400">
                States
              </dt>
              <dd className="mt-1 font-heading text-2xl font-semibold text-ochre">
                3
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-charcoal-400">
                Operating since
              </dt>
              <dd className="mt-1 font-heading text-2xl font-semibold text-ochre">
                {siteConfig.foundedYear}
              </dd>
            </div>
          </dl>
        </div>

        <Figure
          alt="Bagged garri being processed at a Ubah Crops facility"
          needs="Facility or product photo"
          aspect="aspect-[4/5] lg:aspect-[4/5]"
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
        />
      </div>
    </section>
  );
}
