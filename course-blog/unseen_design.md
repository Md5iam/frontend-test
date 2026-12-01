---
name: unseen-hero-pattern
description: Page architecture and design schema modeled on the Unseen Bangladesh homepage (unseenbangladesh.com): a hero with headline, AI/search input and a stat strip, followed by numbered "tool" sections that each pair a short copy block with a live mini-demo. Use this skill whenever the user wants a hero or landing page, a multi-feature product homepage, a dashboard-style marketing page, or says "like Unseen Bangladesh", even if they don't name the site. Applies to React/Vite/Tailwind projects. Replicates structure and interaction patterns only, never the site's text, photos, logos or other assets.
---

# Unseen-style Hero + Numbered Tool Sections

## Scope and honesty note

This skill was written from the page's content structure and metadata
(headings, section order, copy patterns, theme color `#0f6b4f`). Exact fonts,
spacing, shadows and animation timings were NOT visible. Values marked
`VERIFY` must be measured in the browser (see "Extract exact tokens"). Do not
invent them silently.

## Legal / ethics rule

Reuse the architecture, layout logic and interaction ideas. Do NOT copy the
site's wording, images, logos, partner marks (GoZayaan, press logos), or
brand name. Write original copy and use original or licensed assets.

## Page architecture (top to bottom)

1. **Sticky navbar**
   - Logo + brand name left.
   - Grouped mega-menu dropdowns (Map / Explore / Quiz / Shop / More /
     Community). Each item = bold title + one-line description, optional
     "New" / "Popular" badge.
   - Right side: language toggle (BN / EN) and a sign-in button.
   - Dropdown panels include a promo card (image strip + headline + CTA link).
2. **Hero**
   - Full-bleed background poster image (nature scenery), dark overlay for
     text contrast.
   - Eyebrow line (brand + descriptor), then H1 with one emphasized word
     (bold) and one italic phrase.
   - One-sentence subtext listing the product's main capabilities.
   - **AI assistant input card** directly in the hero: title, subtitle,
     language switch, and 2-3 tappable example prompts (chips).
   - **Stat strip** under the input: 6 clickable stats, big number + short
     label, each linking to its tool.
3. **Section intro**: H2 "everything in one place" plus a one-line subtext
   stating the count of tools and that they are free.
4. **Numbered tool sections** (the core pattern, repeated 7 times):
   - Small label `0N · Tool name`, then H3 headline, one-sentence
     description, a 3-item bullet list, and one CTA link.
   - Opposite side: a **live mini-demo card** that previews the real tool
     (progress map, itinerary with day cards, train list, quiz with timer,
     food cards with a "saved" toast). Demo cards use mock data.
   - Alternate text/demo sides on desktop; stack text above demo on mobile.
5. **Cross-promo band** for a sister product: eyebrow, H2, short text, logo,
   3 stat numbers, CTA. Uses a distinct dark/colored background.
6. **App download section**: H2, subtext, 3 bullets, QR code + store badge,
   and 3 phone mockups with status bar.
7. **Blog teaser**: 5 post cards with category tag, title, excerpt, "Read".
8. **Social proof**: heading plus an infinitely scrolling logo marquee
   (two rows, opposite directions, duplicated list for seamless loop).
9. **Footer**: brand blurb, social icons, app badge, 3-4 link columns,
   legal links, credit line.

## Design schema

### Color
- Primary brand: deep green `#0f6b4f` (confirmed from `theme-color` meta).
- Hero text: white on a dark image overlay.
- Section backgrounds: alternate light neutral and white; sister-product band
  uses a dark background. Exact neutrals `VERIFY`.
- Badges ("New", "Popular"): small pill, accent color distinct from primary
  `VERIFY`.

### Typography
- Bilingual site (Bengali + Latin). Use a Bengali-capable font family with a
  matching Latin pairing. `VERIFY` exact families.
- Headline pattern: mixed weight + one italic phrase inside H1 for emphasis.
- Numbered section label in small caps/uppercase with a middle dot separator.

### Layout
- Max-width centered container; two-column grid for tool sections, 1 column
  below ~768px.
- Cards: rounded corners, soft shadow, white surface on tinted section.
- Chips and badges are pill-shaped.

### Motion
- Marquee: CSS translateX loop, pause on hover, disabled under
  `prefers-reduced-motion`.
- Mini-demos animate lightly (timer ticking, toast appearing, progress fill).
  Keep under 300ms transitions elsewhere `VERIFY`.

## Extract exact tokens (do this before building)

Open the reference site in DevTools and record:
- `getComputedStyle(document.body).fontFamily`, plus H1/H2/H3 size, weight,
  line-height.
- Hero overlay (gradient or flat rgba) and button radius/padding.
- Section vertical padding and container max-width.
- Card radius and box-shadow.
Write results into `design-tokens.css` as CSS variables, then reference only
those variables in components.

## Adapting to a new product (example: courier management)

Map the pattern, keep the structure:

| Unseen element | Courier equivalent |
| --- | --- |
| Hero poster image | Delivery/logistics photo or illustration |
| AI assistant input | "Track your parcel" input with example tracking IDs |
| Stat strip (6) | Parcels delivered, cities, on-time %, riders, avg delivery time, hubs |
| 0N tool sections | 01 Book a delivery, 02 Live tracking, 03 Price calculator, 04 Branch locator, 05 Pickup scheduling, 06 COD / payments |
| Mini-demo cards | Tracking timeline card, rate calculator card, map pin card |
| Sister-product band | Merchant / API integration band |
| App download | Rider or customer app |
| Press marquee | Partner / merchant logos (own licensed logos) |

Swap the primary color to the new brand; do not reuse `#0f6b4f` unless the
user wants it.

## Build checklist
- [ ] Sticky navbar with grouped dropdowns and language toggle
- [ ] Hero with overlay, H1 with emphasis, input card, example chips, stat strip
- [ ] 5-7 numbered tool sections, alternating sides, each with a mini-demo
- [ ] One cross-promo band, one app section, one teaser list, one marquee
- [ ] Footer with link columns and legal links
- [ ] Mock data only; no copied text, images or logos
- [ ] Contrast 4.5:1 on hero text over image, visible focus states
- [ ] `prefers-reduced-motion` respected, responsive at 375/768/1024/1440
- [ ] Lucide/SVG icons, no emoji icons

## Output rules for the agent
1. Read `design-tokens.css` (or create it after extraction) before writing
   components.
2. Build components first (Navbar, Hero, StatStrip, ToolSection, DemoCard,
   Marquee, Footer), then compose the page.
3. Summarize changed files and list any remaining `VERIFY` items.