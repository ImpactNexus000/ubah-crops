/**
 * Investor-facing content, deliberately separated from the public brand story.
 *
 * ── TWO STANDING RULES FOR THIS FILE ──────────────────────────────────────
 *
 * 1. NO NAMED COMPETITOR COMPARISON. The previous site ranked Niji Foods,
 *    Smile Garri Global and Ayoola Foods as inferior on a public page. That is
 *    reputational and potential legal exposure, and reads as insecure to
 *    sophisticated investors. Positioning here rests on Ubah Crops' own
 *    strengths. Do not reintroduce a competitor table.
 *
 * 2. NO INVENTED DATES. The live site still shows 2024 milestones that have
 *    long since passed — stale dates signal a company that stalled. Milestones
 *    below carry `timeline: 'pending'` until Ubah Crops supplies real ones, and
 *    the UI says so plainly rather than guessing.
 * ──────────────────────────────────────────────────────────────────────────
 */

export type MarketFigure = {
  label: string;
  value: string;
  context: string;
  /** True until an independent, citable source is attached. */
  sourcePending: boolean;
};

/**
 * Figures carried over from the existing Company Overview page. They are
 * currently uncited — an investor running due diligence will ask where they
 * came from, so they render with a visible sourcing caveat until Ubah Crops
 * provides the methodology or a citable source.
 */
export const marketFigures: MarketFigure[] = [
  {
    label: 'Nigerian agro-processing market',
    value: '₦900B',
    context:
      'Total addressable market for value-added agricultural processing nationally.',
    sourcePending: true,
  },
  {
    label: 'Chemical processing market',
    value: '₦10T',
    context:
      'The industrial segment our ethanol, starch and sorbitol lines sell into.',
    sourcePending: true,
  },
  {
    label: 'Ebonyi State serviceable market',
    value: '₦1B',
    context:
      'Immediate serviceable market in our primary state of operation.',
    sourcePending: true,
  },
];

export type Milestone = {
  title: string;
  description: string;
  /**
   * 'pending' until Ubah Crops confirms a real date. Never substitute a
   * plausible-looking quarter.
   */
  timeline: 'pending' | (string & {});
  status: 'in-progress' | 'planned';
};

/**
 * Milestone themes are drawn from the approved "Where We're Headed" copy.
 * Only the timing is unknown — hence themes are real, dates are pending.
 */
export const roadmap: Milestone[] = [
  {
    title: 'Scale processing capacity across all three states',
    description:
      'Increase throughput at our Anambra, Ebonyi and Enugu facilities to meet existing demand from distributors and institutional buyers.',
    timeline: 'pending',
    status: 'in-progress',
  },
  {
    title: 'Deepen community and institutional partnerships',
    description:
      'Strengthen supply relationships with local farming communities and formalise agreements with NGOs, clinics and institutional buyers.',
    timeline: 'pending',
    status: 'in-progress',
  },
  {
    title: 'Build export-ready supply chains',
    description:
      'Establish the certification, packaging and logistics capability to serve international buyers as reliably as we serve local ones.',
    timeline: 'pending',
    status: 'planned',
  },
];

/** Positioning based on our own operating model — not on ranking rivals. */
export const positioning = [
  {
    title: 'Vertically integrated, not asset-light',
    body: 'We own the processing step rather than brokering other producers’ output. That means margin capture at the point of value creation, and direct control over consistency and supply reliability.',
  },
  {
    title: 'Diversified across food and industrial demand',
    body: 'Eight product lines span staple food (garri), aquaculture (fish and feed) and industrial inputs (ethanol, starch, sorbitol) — so performance is not tied to a single crop, season or buyer segment.',
  },
  {
    title: 'Import substitution economics',
    body: 'Ethanol, sorbitol and aquaculture feed are all significantly imported into Nigeria today. Domestic processing competes on landed cost and lead time rather than on price alone.',
  },
  {
    title: 'Three-state operating footprint',
    body: 'Facilities across Anambra, Ebonyi and Enugu reduce dependence on any single location, harvest window or logistics corridor.',
  },
];
