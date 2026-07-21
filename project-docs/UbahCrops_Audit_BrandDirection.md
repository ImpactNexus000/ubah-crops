# Ubah Crops Limited — Website Audit & Brand Direction
Prepared from live page exports (Home, About/Solution, Backstory, Company Overview, Products, Contact)

---

## PHASE 1: AUDIT

### 1. Hero section is broken and says nothing
The homepage hero shows overlapping, unreadable text — "Production" is literally rendering on top of "Farming" under the headline "Ubah Crops Limited." This is a CSS/layout bug, not a design choice, and it's the first thing every visitor sees.

Beyond the bug: the headline is just the company name. No value proposition, no "what we do," no CTA. A buyer, NGO, or investor lands here and has to scroll to find out you process garri, ethanol, starch, and sorbitol at all.
**Business cost:** first-impression bounce. You have ~3 seconds to say what you do; right now you're spending them on your own name.

### 2. Hero image undermines the brand you're building
The homepage's primary image is a stock/AI-generated photo of an elderly man holding a lamb. Ubah Crops processes garri, catfish, ethanol, starch — nothing in that image is your product, your facility, or your process. It reads as generic "farm stock photo," not "industrial agro-processor."
**Business cost:** for a company trying to look investor- and export-ready, an unrelated stock image is actively working against the "premium, credible exporter" positioning you're going for.

### 3. Products page is functionally empty
One paragraph ("Unique... we create advanced products...") and a decorative green triangle. No product cards, no images, no specs, no origin/processing info, no packaging, no inquiry-per-product flow.
**Business cost:** this is your highest-intent page — the one page a buyer visits specifically to evaluate what they can purchase — and it has nothing to evaluate. This is the single biggest conversion leak on the site.

### 4. Sensitive investor content is published as public content
The Company Overview page includes:
- TAM/SAM/SOM figures (₦900B national, ₦1B Ebonyi, ₦10T chemical processing)
- A named competitor comparison (Niji Foods, Smile Garri Global, Ayoola Foods) positioned as inferior
- A growth roadmap with dated 2024 milestones that have already passed (it's now July 2026) and are still live on the site

**Business cost:** three separate problems—
- Stale dates signal a site nobody maintains, which reads as "this company stalled."
- Publicly ranking named competitors as worse is reputational and potential legal risk, and reads as insecure rather than confident to sophisticated buyers.
- Market-sizing data belongs in an investor deck or a gated "Investors" page, not blended into public brand content — right now the public "About the company" story and the fundraising pitch are the same page, and neither one fully works because of it.

### 5. Broken footer link
The "Business Model" footer link points to `https://ubahcr/company-overview/#Bussiness-Model` — a malformed URL (truncated domain, typo in anchor). This is present on every page, since it's in the footer.
**Business cost:** small technical detail, but it's the kind of thing international buyers/investors doing due diligence will notice and quietly mark against you.

### 6. Content is fragmented across too many thin pages
"About Us," "Solution," and "Backstory" are three separate pages, each with one or two short paragraphs. None of them individually tells a complete story; a visitor has to hop across three URLs to get the full picture of who you are.
**Business cost:** thin, scattered content reads as under-resourced. It also splits your SEO authority across three weak pages instead of concentrating it into one strong one.

### 7. Inconsistent voice
Backstory page speaks in first person ("I always carried with me...") with no byline or founder photo attached, while every other page speaks as "we/Ubah Crops." A visitor can't tell whose voice they're reading.
**Business cost:** minor but real trust erosion — a personal founder story is a strong trust asset *if* it's clearly attributed; unattributed, it just reads as inconsistent copywriting.

### 8. No trust or credibility infrastructure anywhere
No certifications (NAFDAC, SON, ISO, export licenses), no client/partner logos, no testimonials, no facility photos, no team page, no press mentions. For a company explicitly trying to win NGOs, HMOs, clinics, and international buyers, this is the trust layer that's supposed to do the heavy lifting — and it doesn't exist yet.
**Business cost:** buyers vetting an export partner look for exactly this before they'll pick up the phone. Its absence isn't neutral — it actively raises doubt.

### 9. UK registered address as primary contact, no visible Nigeria presence
Contact page leads with a Portsmouth, UK office address; the Nigerian phone number is listed but there's no Nigerian office address, no state-level facility contact for Anambra/Ebonyi/Enugu. For Nigerian farmers, clinics, and NGOs, this can read as "foreign-run company," not local operator — which cuts against the founder-story narrative of coming back home to build this.

### 10. No WhatsApp / no chat
For your actual buyer base (Nigerian rural/suburban residents, clinics, NGOs) email/contact-form-only is a real friction point. WhatsApp Business is the dominant B2B contact channel in this market and it's absent.

### 11. SEO/accessibility surface issues
- Multiple homepage sections appear to be image-only (blank in text extraction) — meaning key content ("Why Choose Us," process sections) is likely invisible to search engines and screen readers.
- No visible page-specific meta descriptions/title differentiation beyond "[Page] - Ubah Crops Limited."
- Logo wordmark is lowercase ("ubah crops") while the legal/official name is "Ubah Crops Limited" — inconsistent brand mark vs. name usage.

---

## PHASE 3: BRAND DIRECTION

Your existing palette instinct (forest green + gold/ochre) is actually right for this category — don't throw it out, deploy it properly. Right now it's reduced to a thin underline; it should be structural.

**Colour system**
- Primary: Deep forest green `#14371F` (not the brighter green currently used) — authority, not "startup green"
- Secondary/accent: Warm ochre-terracotta `#B8722F` — echoes garri/cassava/soil, used for CTAs and highlights only, never large fields
- Background: Warm off-white `#FAF7F1`, not pure white — premium, less clinical
- Text: Charcoal `#22221E`, not pure black — softer, more editorial
- Use ratio: green dominant for structure/nav, ochre reserved strictly for action (buttons, links, key numbers) so it stays high-signal

**Typography**
Current site uses one heavy default sans everywhere — no hierarchy, no personality. Recommend:
- Headlines: a confident slab or transitional serif (something like Fraunces, or Tiempos-style) — this is what signals "established exporter" rather than "template site." Most competent global agri-export and commodity brands lean serif-for-headline / sans-for-body precisely because pure sans-everywhere reads as generic SaaS, not agriculture/trade.
- Body: a clean geometric sans (Inter or similar) at a generous size (17–18px base) — your current body copy is functional but not comfortable to read at length.

**Imagery**
Replace all stock/AI imagery with real photography: actual factory floor, actual garri/starch product, actual farmers you work with, actual founder. If real photography isn't shot yet, that's a higher-priority action item than the redesign itself — no visual system fixes a credibility problem that only real proof can fix.

**Component style**
- Cards: soft shadow, 8–12px radius (not sharp corners, not overly rounded) — reads premium without being trendy
- Buttons: solid ochre fill for primary actions, green outline for secondary — high contrast against the cream background
- Section dividers: replace the thin green underline with more deliberate whitespace and the serif headline weight to do the "premium" signaling

---

## What this means for next steps

The Products page and the trust/certification layer are your two highest-leverage gaps — higher leverage than a visual redesign on their own. I'd sequence it like this if you want my honest priority call:

**High priority (blocks conversion today):**
1. Build out the actual Products page — one page per product line with images, specs, and an inquiry path
2. Fix the hero (bug + real value prop + real image)
3. Split investor content out of public pages into a gated/separate Investors section
4. Fix the broken footer link

**Medium priority:**
5. Consolidate About/Solution/Backstory into one strong About page with clear founder attribution
6. Add WhatsApp contact, Nigeria-based office info
7. Apply the new colour/type system across the site

**Low priority (needs real assets first):**
8. Real photography of facilities/product/team
9. Certifications, testimonials, case studies — once you have them to show

Tell me which of these you want to actually build next — I can draft real product page copy for garri/ethanol/starch/sorbitol, or write the corrected homepage hero, or restructure the About narrative. I'd rather build one of these properly than sketch all of them thinly.
