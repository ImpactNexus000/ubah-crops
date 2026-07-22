import { Figure } from '@/components/ui/Figure';

const FOUNDER = {
  name: 'Chief Stephen Chibuike Ubah',
  title: 'Founder & CEO',
} as const;

/**
 * The Backstory page ran this in first person with no byline and no photo, so a
 * visitor couldn't tell whose voice they were reading (audit item 7). A founder
 * story is a strong trust asset when attributed and just inconsistent
 * copywriting when it isn't — hence the explicit <figcaption> attribution.
 */
export function FounderQuote() {
  return (
    <figure className="grid items-center gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
      <Figure
        alt={`${FOUNDER.name}, ${FOUNDER.title} of Ubah Crops Limited`}
        needs="Founder portrait"
        aspect="aspect-[4/5]"
        sizes="(min-width: 1024px) 22rem, 100vw"
      />

      <div>
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="text-ochre/30"
        >
          <path d="M9.5 6c-3 1.6-4.7 4-4.7 7.2 0 .5.05 1 .15 1.45A3.6 3.6 0 0 1 7.3 14a3.35 3.35 0 0 1 3.4 3.4A3.5 3.5 0 0 1 7.1 21C4.4 21 2.5 18.8 2.5 15.4c0-4.3 2.5-7.9 6.3-10zm10.4 0c-3 1.6-4.7 4-4.7 7.2 0 .5.05 1 .15 1.45a3.6 3.6 0 0 1 2.35-.65 3.35 3.35 0 0 1 3.4 3.4 3.5 3.5 0 0 1-3.6 3.6c-2.7 0-4.6-2.2-4.6-5.6 0-4.3 2.5-7.9 6.3-10z" />
        </svg>

        <blockquote className="mt-5">
          <p className="font-heading text-xl leading-[1.55] text-forest sm:text-2xl">
            &ldquo;Growing up, I carried the memory of my community&rsquo;s
            fertile soil and hardworking farmers — but also its struggles:
            inconsistent harvests, limited access to modern processing, and a
            growing demand that local supply chains couldn&rsquo;t keep up with.
            After years abroad, I saw how agricultural businesses elsewhere
            thrived through innovation and collaboration. I wanted to bring that
            back home — not just as a business, but as a way to give back to the
            community that shaped me.&rdquo;
          </p>
        </blockquote>

        <figcaption className="mt-7 border-t border-cream-300 pt-5">
          <span className="block font-heading text-lg font-semibold text-forest">
            {FOUNDER.name}
          </span>
          <span className="mt-0.5 block text-sm uppercase tracking-[0.14em] text-ochre">
            {FOUNDER.title}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
