# GemX Biomass design system

Generated with the **ui-ux-pro-max** skill (`--design-system "biomass renewable energy B2B industrial supplier"`,
variance 5, motion 3, density 3), then adjusted to the GEMX brand. Rules in this file take priority.

## Pattern: Trust & Authority + Conversion
Section order: Hero (mission/credibility) → Proof → Solution overview → Clear CTA.
Primary CTA: **Get a Quote** (in nav and at the end of every page).

## Style: Organic Biophilic
Rounded corners 18–24px, organic image shapes, soft natural shadows, flowing SVG blob/wave.

## Colours (from the GEMX logo; overrides the skill's generic green)
| Token | Hex | Use |
|---|---|---|
| Logo teal | `#0094B0` | Large highlights, brand |
| Primary | `#007A92` | Buttons, links (5.0:1 with white) |
| Logo green | `#00BC60` | CTA button on dark, accents |
| Green text | `#007A3E` | Small labels (5.1:1) |
| Deep teal | `#05313C` | Footer, dark panels |
| Background | `#F5F9FA` | Page |
| Ink / Muted | `#10262C` / `#50666C` | Text |

## Typography: "Corporate Trust" pairing
Headings **Lexend**, body **Source Sans 3**. The skill's first suggestion (Syncopate + Space Mono) was
tagged for music festivals and rejected as off-brand for an industrial supplier.

## Rules applied
- Contrast ≥ 4.5:1 for all body and small text (checked)
- Visible focus ring, cursor-pointer, 160–240ms transitions
- Touch targets ≥ 44px; mobile menu is a real button with `aria-expanded`, closes on Esc
- Scroll reveal only with JS on and motion allowed; `prefers-reduced-motion` disables motion
- Images through `astro:assets` (WebP, responsive sizes, width/height set to avoid layout shift)
- SVG icons only (Lucide style), decorative icons `aria-hidden`
- Anti-patterns avoided: greenwashing and invented figures; only claims the company already makes
