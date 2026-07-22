/**
 * Single source of truth for contact info, navigation and footer links.
 *
 * Contact values below were taken from the live ubahcrops.com contact page.
 * Anything not published there is marked TODO rather than invented — see
 * `pendingContent` at the bottom of this file.
 */

export const siteConfig = {
  name: 'Ubah Crops Limited',
  shortName: 'Ubah Crops',
  url: 'https://ubahcrops.com',
  description:
    'Ubah Crops Limited processes garri, catfish, ethanol, starch and sorbitol at scale across Anambra, Ebonyi and Enugu — closing the gap between what Nigerian farmers grow and what the market needs.',
  tagline: 'From Farm to Factory Floor',
  foundedYear: 2023,
  states: ['Anambra', 'Ebonyi', 'Enugu'],
} as const;

export const contact = {
  email: 'admin@ubahcrops.com',
  phoneNG: {
    display: '+234 904 337 8034',
    href: 'tel:+2349043378034',
  },
  phoneUK: {
    display: '+44 7803 773086',
    href: 'tel:+447803773086',
  },
  /**
   * WhatsApp click-to-chat on the Nigerian line — the dominant B2B channel
   * for this buyer base (see audit item 10).
   */
  whatsapp: {
    display: '+234 904 337 8034',
    href: 'https://wa.me/2349043378034',
  },
  offices: [
    {
      label: 'Registered Office (UK)',
      /** For display. `postal` below is the same address for schema.org. */
      lines: [
        'Office 8, Trafalgar House',
        '223 Southampton Road',
        'Portsmouth, Hampshire PO6 4PY',
        'United Kingdom',
      ],
      postal: {
        streetAddress: 'Office 8, Trafalgar House, 223 Southampton Road',
        addressLocality: 'Portsmouth',
        addressRegion: 'Hampshire',
        postalCode: 'PO6 4PY',
        addressCountry: 'GB',
      },
    },
    // TODO: add the Nigerian operating address(es). The live site publishes no
    // Nigeria-based address, which reads as "foreign-run" to local buyers
    // (audit item 9). At minimum: one operating address per processing state.
  ],
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    // Was https://ubahcr/company-overview/#Bussiness-Model — a malformed,
    // truncated URL on every page (audit item 5). That content now lives in
    // the "How We Work" section of the consolidated About page.
    { label: 'Business Model', href: '/about#how-we-work' },
    { label: 'Investors', href: '/investors' },
    { label: 'Contact', href: '/contact' },
  ],
  products: [
    { label: 'All Products', href: '/products' },
    { label: 'Garri', href: '/products#garri' },
    { label: 'Ethanol', href: '/products#ethanol' },
    { label: 'Starch', href: '/products#starch' },
    { label: 'Request a Quote', href: '/contact' },
  ],
} as const;

export const socialLinks = [
  // TODO: confirm the real profile URLs. The live footer links to Facebook and
  // Twitter but the exports did not include the hrefs.
  { label: 'Facebook', href: '#', platform: 'facebook' as const },
  { label: 'X (Twitter)', href: '#', platform: 'twitter' as const },
];

/**
 * Content the site is still waiting on from the client. Keep this list honest —
 * it is the pre-launch checklist.
 */
export const pendingContent = [
  'Nigerian operating address(es) for the Contact page',
  'Real facility / product / founder photography',
  'Confirmed product specs (Sorbitol grade above all — see data/products.ts)',
  'Certifications: NAFDAC, SON, ISO, export licences',
  'Current investor roadmap dates (the published 2024 milestones are stale)',
  'Real social profile URLs',
] as const;
