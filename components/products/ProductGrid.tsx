import { ProductCard } from '@/components/products/ProductCard';
import { Reveal } from '@/components/ui/Reveal';
import {
  getProductsByCategory,
  productCategories,
} from '@/data/products';

/**
 * Groups the catalogue by category rather than rendering eight undifferentiated
 * cards — a feed buyer and a pharmaceutical buyer are not scanning the same
 * section.
 */
export function ProductGrid() {
  return (
    <div className="space-y-20">
      {productCategories.map((category) => {
        const items = getProductsByCategory(category);
        if (items.length === 0) return null;

        return (
          <section key={category} aria-labelledby={`cat-${slugify(category)}`}>
            <div className="flex items-baseline gap-4">
              <h2
                id={`cat-${slugify(category)}`}
                className="font-heading text-2xl font-semibold text-forest"
              >
                {category}
              </h2>
              <span
                className="h-px flex-1 bg-cream-300"
                aria-hidden="true"
              />
              <span className="text-sm text-charcoal-400">
                {items.length} {items.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((product, i) => (
                <li key={product.slug}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <ProductCard product={product} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
