/**
 * Product catalogue — the single source of truth for the Products page, the
 * footer links and any future Home teaser.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * SPEC ACCURACY POLICY — read before editing.
 *
 * The copy draft states plainly that the numbers below are "reasonable
 * market-standard numbers for Nigerian agro-processors, not your actual
 * numbers". Publishing an invented MOQ or purity figure to an export buyer is
 * a commercial and compliance risk, so:
 *
 *   - `status: 'placeholder'` renders a visible provisional-specs notice on the
 *     card IN PRODUCTION, not just in development.
 *   - A spec with `pending: true` has no known value at all. It renders as
 *     "To be confirmed" — never as a plausible guess.
 *   - Flip a product to `status: 'confirmed'` only once every spec on it has
 *     been verified by Ubah Crops. That removes the notice.
 *
 * SORBITOL is the one to get right first: pharmaceutical-, food- and
 * industrial-grade sorbitol carry materially different regulatory and
 * compliance obligations, so its grade ships as `pending` rather than guessed.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type ProductSpec = {
  label: string;
  /** Omit when `pending` is true — the UI renders "To be confirmed". */
  value?: string;
  /** True when no real value is known yet. Never fill this with a guess. */
  pending?: boolean;
};

export type ProductCategory =
  | 'Cassava & Starch'
  | 'Fish & Aquaculture'
  | 'Industrial Processing';

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  /** One-line positioning from the copy draft. */
  tagline: string;
  description: string;
  specs: ProductSpec[];
  idealFor: string[];
  /** Path under /public. Undefined renders a branded placeholder panel. */
  image?: string;
  status: 'confirmed' | 'placeholder';
  /** Surfaced on the card when a spec carries regulatory weight. */
  criticalNote?: string;
  /** Internal checklist — what Ubah Crops still owes us for this product. */
  needs: string[];
};

export const productCategories: ProductCategory[] = [
  'Cassava & Starch',
  'Fish & Aquaculture',
  'Industrial Processing',
];

export const products: Product[] = [
  {
    slug: 'garri',
    name: 'Garri',
    category: 'Cassava & Starch',
    tagline: 'Consistently processed, market-ready garri — from cassava to bag.',
    description:
      'Our garri is processed from locally sourced cassava, producing a consistent grain size, moisture content, and shelf life suited for both retail and bulk/wholesale buyers.',
    specs: [
      { label: 'Type', pending: true },
      { label: 'Packaging', pending: true },
      { label: 'Shelf life', pending: true },
      {
        label: 'Origin',
        value: 'Anambra, Ebonyi & Enugu processing facilities',
      },
    ],
    idealFor: [
      'Wholesalers',
      'Distributors',
      'Food processors',
      'Institutional buyers (schools, NGOs)',
    ],
    status: 'placeholder',
    needs: [
      'White or yellow (or both)',
      'Packaging sizes — retail bags vs. 25kg/50kg sacks',
      'Shelf life in months',
      'Processing method — traditional fermentation or mechanised',
    ],
  },
  {
    slug: 'starch',
    name: 'Starch',
    category: 'Cassava & Starch',
    tagline: 'Cassava-derived starch processed for food and industrial applications.',
    description:
      'Our starch is processed from locally sourced cassava for buyers in food production, textiles, and industrial manufacturing who need a dependable Nigerian supply source.',
    specs: [
      { label: 'Grade', pending: true },
      { label: 'Packaging', value: '25kg and 50kg sacks' },
      { label: 'Moisture content', value: '≤13%' },
      { label: 'Minimum order quantity', value: '50kg' },
      { label: 'Origin', value: 'Ebonyi / Enugu processing facility' },
    ],
    idealFor: ['Food manufacturers', 'Textile producers', 'Industrial buyers'],
    status: 'placeholder',
    criticalNote:
      'Food-grade and industrial-grade starch serve different buyers at different prices — we list the grade only once you confirm it.',
    needs: [
      'Food-grade, industrial-grade, or both',
      'Confirm packaging, moisture content and MOQ',
    ],
  },
  {
    slug: 'catfish',
    name: 'Catfish (Fresh/Live)',
    category: 'Fish & Aquaculture',
    tagline: 'Farm-raised catfish, supplied fresh to markets, processors, and institutions.',
    description:
      'Our catfish is farm-raised across our Anambra and Ebonyi facilities and supplied fresh to distributors, restaurants, and institutional buyers who need a consistent, reliable source rather than seasonal market supply.',
    specs: [
      { label: 'Type', value: 'Fresh, farm-raised' },
      { label: 'Average size', value: '0.8kg – 1.5kg per fish' },
      {
        label: 'Packaging',
        value: 'Live delivery (short-distance) or iced/chilled crates',
      },
      { label: 'Minimum order quantity', value: '50kg' },
      { label: 'Origin', value: 'Anambra & Ebonyi ponds' },
    ],
    idealFor: [
      'Fish distributors',
      'Restaurants',
      'Hotels',
      'Institutional caterers',
    ],
    status: 'placeholder',
    needs: ['Confirm average size range, MOQ and delivery radius for live supply'],
  },
  {
    slug: 'smoked-fish',
    name: 'Smoked Fish',
    category: 'Fish & Aquaculture',
    tagline:
      'Traditionally smoked fish, processed for extended shelf life without sacrificing flavor.',
    description:
      'Our smoked fish is processed for markets and distributors who need longer shelf life than fresh fish allows, without relying on chemical preservatives.',
    specs: [
      { label: 'Species', pending: true },
      { label: 'Packaging', value: '5kg and 10kg cartons' },
      { label: 'Shelf life', value: '3 – 6 months, stored dry' },
      { label: 'Minimum order quantity', value: '20kg' },
      { label: 'Origin', value: 'Anambra / Ebonyi processing facility' },
    ],
    idealFor: ['Market distributors', 'Food processors', 'Export buyers'],
    status: 'placeholder',
    needs: [
      'Species smoked',
      'Method — traditional wood-smoking or kiln-drying',
      'Confirm shelf life, packaging and MOQ',
    ],
  },
  {
    slug: 'dried-fish',
    name: 'Dried Fish',
    category: 'Fish & Aquaculture',
    tagline: 'Sun/kiln-dried fish, processed for bulk distribution and long shelf life.',
    description:
      'Dried to lock in shelf stability for buyers moving product across longer distances or holding stock for extended periods.',
    specs: [
      { label: 'Species', pending: true },
      { label: 'Packaging', value: '10kg and 25kg sacks' },
      { label: 'Shelf life', value: '6 – 12 months' },
      { label: 'Minimum order quantity', value: '25kg' },
      { label: 'Origin', value: 'Anambra / Ebonyi processing facility' },
    ],
    idealFor: [
      'Wholesale distributors',
      'Market traders',
      'Institutional buyers',
    ],
    status: 'placeholder',
    needs: [
      'Species dried',
      'Method — sun-drying or mechanical drying',
      'Confirm shelf life, packaging and MOQ',
    ],
  },
  {
    slug: 'floating-feed-pellets',
    name: 'Floating Feed Pellets',
    category: 'Fish & Aquaculture',
    tagline:
      'Floating feed pellets formulated for catfish farmers who need consistent nutrition at a fair price.',
    description:
      'Formulated specifically for catfish aquaculture, our floating feed pellets give farmers a locally produced alternative to imported feed — cutting cost without cutting nutritional value.',
    specs: [
      { label: 'Type', value: 'Floating pellets, catfish-formulated' },
      { label: 'Protein content', value: '35 – 42%' },
      { label: 'Pellet sizes', value: '2mm, 4mm, 6mm' },
      { label: 'Packaging', value: '15kg and 25kg bags' },
      {
        label: 'Minimum order quantity',
        value: '1 bag (retail) / 50 bags (wholesale)',
      },
      { label: 'Origin', value: 'Ebonyi processing facility' },
    ],
    idealFor: [
      'Catfish farmers',
      'Aquaculture cooperatives',
      'Feed distributors',
    ],
    status: 'placeholder',
    needs: [
      'Confirm protein content per pellet size/grade',
      'Confirm packaging sizes and wholesale MOQ',
    ],
  },
  {
    slug: 'ethanol',
    name: 'Ethanol',
    category: 'Industrial Processing',
    tagline:
      'Industrial-grade ethanol, processed at scale for chemical and industrial buyers.',
    description:
      'Produced as part of our value-added processing chain, our ethanol serves buyers who need a reliable Nigerian supply source rather than relying on imports.',
    specs: [
      { label: 'Grade', pending: true },
      { label: 'Purity', pending: true },
      { label: 'Packaging', pending: true },
      { label: 'Minimum order quantity', pending: true },
    ],
    idealFor: ['Chemical processors', 'Manufacturers', 'Industrial buyers'],
    status: 'placeholder',
    criticalNote:
      'Grade determines who can buy this and under what compliance regime — we publish it only once confirmed.',
    needs: [
      'Grade — industrial cleaning, fuel-grade, or pharmaceutical-adjacent',
      'Purity percentage',
      'Drum size / bulk packaging',
      'Minimum order quantity',
    ],
  },
  {
    slug: 'sorbitol',
    name: 'Sorbitol',
    category: 'Industrial Processing',
    tagline:
      'Industrial-grade sorbitol, processed for pharmaceutical, food, and cosmetic manufacturers.',
    description:
      'Produced as part of our value-added processing chain, our sorbitol serves manufacturers who need a reliable domestic source rather than importing.',
    specs: [
      { label: 'Grade', pending: true },
      { label: 'Concentration', pending: true },
      { label: 'Packaging', value: 'Drums — 25L / 200L' },
      { label: 'Minimum order quantity', value: '1 drum (25L)' },
      { label: 'Origin', value: 'Ebonyi / Enugu processing facility' },
    ],
    idealFor: [
      'Pharmaceutical manufacturers',
      'Food processors',
      'Cosmetics manufacturers',
    ],
    status: 'placeholder',
    criticalNote:
      'Pharmaceutical-, food- and industrial-grade sorbitol carry materially different regulatory requirements. We state the grade in writing on quotation rather than publishing an unverified one.',
    needs: [
      'GRADE — pharmaceutical, food or industrial (highest priority on the site)',
      'Concentration (70% solution?)',
      'Confirm drum sizes and MOQ',
    ],
  },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

/** Products still carrying unverified specs — drives the pre-launch checklist. */
export const unconfirmedProducts = products.filter(
  (product) => product.status === 'placeholder'
);
