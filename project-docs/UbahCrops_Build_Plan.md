# Ubah Crops Limited — Build Plan for Claude Code
Stack, file structure, component breakdown, and design tokens — hand this whole doc to Claude Code as your starting brief.

---

## STACK

- **Next.js 14+ (App Router)** — file-based routing matches your sitemap directly, good SEO defaults (metadata API), fast
- **TypeScript** — catches broken content/prop mistakes before they ship
- **Tailwind CSS** — fastest way to implement the design tokens below consistently across pages
- **next/image** — mandatory for the photography-heavy pages (Home, Products) — handles lazy loading + optimization for free, which covers your Lighthouse/Core Web Vitals goal
- **Framer Motion** — only for the specific animated bits (stat counters, scroll reveals) — don't over-animate, use sparingly
- **React Hook Form + Zod** — for the Contact form (validation now, easy to wire to email/CRM later)
- **Deploy on Vercel** — free tier is enough to start, handles the Next.js build pipeline natively

Skip a CMS (Sanity/Payload) for v1. You don't have enough content volume yet (7 products, 4 pages) to justify one — hardcode content in TypeScript data files first (see structure below). Add a CMS later once you're regularly updating product specs/blog content.

---

## FILE STRUCTURE

```
ubah-crops/
├── app/
│   ├── layout.tsx                 # Root layout: header, footer, fonts, metadata defaults
│   ├── page.tsx                   # Home
│   ├── globals.css                # Tailwind base + design tokens as CSS variables
│   ├── products/
│   │   └── page.tsx                # Products listing (all 7, from data file)
│   ├── about/
│   │   └── page.tsx                # Consolidated About (replaces about-us/solution/backstory)
│   ├── contact/
│   │   └── page.tsx                # Contact page + form
│   └── investors/                  # NEW — split out from public About page
│       └── page.tsx                # Market sizing, roadmap, competitive positioning
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx               # Nav — simplify from 4 dropdowns to flat: Home / Products / About / Contact
│   │   └── Footer.tsx               # Fix the broken "Business Model" link here
│   ├── home/
│   │   ├── Hero.tsx                  # New hero copy + real image, no overlap bug
│   │   ├── WhoWeAre.tsx
│   │   ├── WhyChooseUs.tsx
│   │   └── CTASection.tsx
│   ├── products/
│   │   ├── ProductCard.tsx           # One card per product — image, one-liner, "Request a Quote"
│   │   └── ProductGrid.tsx
│   ├── about/
│   │   └── FounderQuote.tsx          # Attributed quote block — photo + name + title
│   ├── contact/
│   │   └── ContactForm.tsx           # React Hook Form + Zod validation
│   └── ui/
│       ├── Button.tsx                # Primary (ochre fill) / Secondary (green outline) variants
│       ├── SectionHeading.tsx
│       └── Card.tsx
│
├── data/
│   ├── products.ts                  # All 7 products as typed objects — see schema below
│   └── site-config.ts               # Contact info, nav links, social links, footer links (fixed)
│
├── lib/
│   └── metadata.ts                  # Per-page SEO title/description helper
│
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── products/
│   │   └── team/
│   └── favicon.ico
│
└── tailwind.config.ts               # Design tokens live here
```

---

## DESIGN TOKENS (tailwind.config.ts)

Straight from the brand direction doc — give Claude Code these exact values:

```ts
colors: {
  forest: '#14371F',      // primary — nav, headings, structure
  ochre: '#B8722F',       // accent — CTAs, links, key numbers ONLY
  cream: '#FAF7F1',       // background, not pure white
  charcoal: '#22221E',    // body text, not pure black
}

fontFamily: {
  heading: ['Fraunces', 'serif'],   // or similar slab/transitional serif
  body: ['Inter', 'sans-serif'],
}

borderRadius: {
  card: '10px',   // 8-12px range from brand direction
}
```

Rule to give Claude Code explicitly: **ochre never fills large areas** — buttons and small accents only, or the whole "premium, not loud" effect breaks.

---

## DATA SCHEMA (data/products.ts)

This is where your product copy from the earlier draft goes — structure it once, render it everywhere (Products page, Home teaser, individual cards):

```ts
export type Product = {
  slug: string;
  name: string;
  tagline: string;          // "Consistently processed, market-ready garri — from cassava to bag."
  description: string;
  specs: { label: string; value: string }[];
  idealFor: string[];
  image: string;
  status: 'confirmed' | 'placeholder';  // flag which specs are still real vs. draft
};

export const products: Product[] = [
  {
    slug: 'garri',
    name: 'Garri',
    tagline: 'Consistently processed, market-ready garri — from cassava to bag.',
    description: '...',
    specs: [
      { label: 'Type', value: 'White / Yellow' },
      { label: 'Packaging', value: '25kg, 50kg sacks' },
      // ...
    ],
    idealFor: ['Wholesalers', 'Distributors', 'Institutional buyers'],
    image: '/images/products/garri.jpg',
    status: 'placeholder',
  },
  // ...repeat for all 7
];
```

The `status: 'placeholder'` field is worth keeping even in production code temporarily — tell Claude Code to render a small dev-only badge on any placeholder product so you don't accidentally publish unconfirmed specs (Sorbitol grade especially — flag that one loudest).

---

## PAGE-BY-PAGE BUILD NOTES

### `app/page.tsx` (Home)
- Hero: new headline/subhead from the copy doc, real image (not the sheep photo), single primary CTA
- Fix: currently two text layers render on top of each other — likely a `position: absolute` heading stacked wrong, or two `<h1>`s in the same container. Check for that specifically when porting the existing hero markup.
- "Why Choose Us" section currently has no extractable text — confirm this isn't image-only content; if it is, rebuild as real HTML so it's indexable/accessible

### `app/products/page.tsx`
- Grid of `ProductCard` from `products.ts` — image, name, one-liner, "Request a Quote" → mailto or contact form with product pre-filled
- Optionally: individual `/products/[slug]/page.tsx` dynamic route per product if you want full spec pages later — not needed for v1, the grid + expandable card is enough to start

### `app/about/page.tsx`
- Single page replacing About Us / Solution / Backstory
- `FounderQuote` component: photo + "Chief Stephen Chibuike Ubah, Founder & CEO" — fixes the unattributed quote problem
- No dates, no market sizing, no competitor comparison here — that content moves to `/investors`

### `app/investors/page.tsx` (new)
- Market sizing (₦900B/₦10T figures), growth roadmap, competitive positioning
- Update the roadmap dates before this goes live — the 2024 milestones on the current site are stale
- Consider gating this later (simple password or a "request access" form) once you have real investor materials — not required for v1

### `app/contact/page.tsx`
- Keep the existing form fields, wire up React Hook Form + Zod
- Add WhatsApp click-to-chat link near the phone numbers — highest-leverage single addition for your actual buyer base
- Fix footer link bug here too (it's in the shared Footer component, so one fix covers every page)

---

## BUILD ORDER (give this to Claude Code as your task sequence)

1. Scaffold Next.js + Tailwind + TypeScript project, drop in design tokens
2. Build `components/ui/` primitives (Button, Card, SectionHeading) first — everything else uses these
3. Build `Header` + `Footer` (shared across all pages, fix the broken link now)
4. Build Home page (highest-visibility fixes: hero bug + copy + image)
5. Build `data/products.ts` with the 7 products, then `ProductCard` + `ProductGrid` + Products page
6. Build About page with `FounderQuote`
7. Build Contact page with form
8. Build Investors page last (lowest urgency, content-dependent on you updating the roadmap)
9. Pass: accessibility check (alt text on all images, proper heading hierarchy, form labels) and Lighthouse run before deploy

---

## WHAT TO PASTE INTO CLAUDE CODE FIRST

A good opening prompt once you're in the project folder:

> "Scaffold a Next.js 14 App Router project with TypeScript and Tailwind. Set up the design tokens and file structure from this build plan [paste this doc]. Start with the UI primitives in components/ui/, then the Header and Footer."

Then work top-down through the build order above, one component/page at a time — don't ask it to generate everything in one shot, you'll get better output reviewing each piece as it lands.
