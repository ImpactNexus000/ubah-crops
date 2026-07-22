# Ubah Crops Limited — Website

Marketing site for Ubah Crops Limited, a Nigerian agro-processing company
operating across Anambra, Ebonyi and Enugu.

Built to the spec in [`project-docs/`](./project-docs) — the audit and brand
direction doc explains *why* most of the decisions below were made, and the
build plan is the original task breakdown.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
React Hook Form + Zod. No CMS — content lives in typed files under `data/`.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things live

```
app/                 Routes. One folder per page, plus the SEO/asset routes:
                     icon.svg, opengraph-image.tsx, robots.ts, sitemap.ts
components/ui/       Primitives — Button, Card, SectionHeading, Figure, Reveal
components/<page>/   Sections belonging to a single page
data/                All content: products.ts, site-config.ts, investors.ts
lib/                 metadata.ts (per-page SEO), validation/, utils
```

**Content changes go in `data/`, not in components.** Product copy, specs,
contact details, nav and footer links are all defined there once and rendered
everywhere.

## Design tokens

Defined in `tailwind.config.ts`:

| Token      | Value     | Use                                  |
| ---------- | --------- | ------------------------------------ |
| `forest`   | `#14371F` | Nav, headings, structure             |
| `ochre`    | `#B8722F` | CTAs, links, key numbers **only**    |
| `cream`    | `#FAF7F1` | Background — not pure white          |
| `charcoal` | `#22221E` | Body text — not pure black           |

One rule worth keeping: **ochre never fills large areas.** Buttons and small
accents only, or the "premium, not loud" effect breaks.

## Images

There is no real photography yet, so every image slot goes through
`components/ui/Figure.tsx`. Without a `src` it renders a branded panel with a
note describing the photo that belongs there — deliberately, rather than
shipping the stock/AI imagery the audit flagged.

Dropping in real photos is a one-prop change: add the file under `public/images/`
and pass `src` to the `Figure`. The `alt` prop is required either way.

Social/OG cards are generated at build time by `app/opengraph-image.tsx`, so no
image file is needed for those.

## Before launch

### The contact form does not send email yet

`deliverInquiry()` in `app/contact/actions.ts` has no transport wired up. In
production it **throws on purpose** — the form then shows the buyer its email
and WhatsApp fallback, so inquiries still reach someone. The alternative (a stub
that quietly resolves) would show a "thank you" while the message went nowhere.

To finish it: pick a transport (Resend, Postmark, SendGrid, or a CRM webhook),
implement the function body, and set `CONTACT_INBOX` in the environment. There's
a worked example in the comments there.

### Content still owed

`pendingContent` at the bottom of `data/site-config.ts` is the live checklist.
Two items block publishing rather than merely degrading the site:

- **Product specs.** Anything in `data/products.ts` with `status: 'placeholder'`
  is unconfirmed draft copy. Those cards render a public "specifications are
  provisional" notice in their spec panel, so the site is safe to ship as-is —
  but every product is currently a placeholder. Flip a product to `'confirmed'`
  only once each spec on it is verified; Sorbitol grade above all.
- **Investor roadmap dates.** The figures on `/investors` came from the old site
  and its 2024 milestones are stale.

Also still open: Nigerian operating addresses (the site currently publishes only
the UK registered office, which reads as "foreign-run" to local buyers), real
social profile URLs in `socialLinks`, and certification details (NAFDAC, SON,
ISO, export licences).

## Deploying

Vercel, connected to this repo — the free tier covers it. Set the production
domain to `ubahcrops.com`; `siteConfig.url` feeds canonical URLs, the sitemap,
and OG tags, so update it there if the domain changes.
