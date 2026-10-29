# Linden Grove Consulting - Brand Guide

Last updated: 2026-10-27
Machine-readable version of everything below: `site/css/tokens.css` (the website reads it directly).
**If you change a value, change it in tokens.css and here.**

## 1. Logo
| File | Use |
|---|---|
| `assets/logo/lccons_horizontal_logo_3.jpg` | Mark + "LINDEN GROVE CONSULTING". Headers, share image. |
| `assets/logo/llccons_logoOnly.jpg` | Tree mark only. Hero, favicon, small spaces. |

- Both originals are JPGs on a dark green background (#122218). They blend seamlessly only on that exact green, so **always place the logo on `--color-green-800`**, never on white or ivory.
- Do not stretch, recolor, or add effects. Keep clear space around the logo equal to at least the height of the "O" in LINDEN.
- Minimum size: horizontal logo not smaller than 160px wide on screen; mark not smaller than 32px.
- Nice to have later: transparent PNG/SVG versions (from the original design file) for use on light backgrounds.

## 2. Colors (green and gold measured from the logo)
| Token | Hex | Use |
|---|---|---|
| green-900 | #0C1812 | Footer |
| green-800 | #122218 | PRIMARY. Header, hero, contact, anywhere the logo sits |
| green-700 | #1B3326 | Raised panels on green (spare) |
| gold-500 | #BEAF91 | PRIMARY ACCENT. Buttons, lines, small labels on green |
| gold-300 | #E4D9BF | Headings and nav text on green |
| gold-700 | #7A6638 | Gold text/numbers on light backgrounds |
| ivory | #F7F4EC | Light page background |
| white | #FFFFFF | Cards, About section |
| ink | #1A2A21 | Body text on light |
| ink-muted | #4A5A50 | Secondary text on light |
| line | #DDD6C4 | Hairlines/borders on light |

Contrast checked (WCAG AA needs 4.5:1 for normal text):
gold-500 on green-800 = 7.7; gold-300 on green-800 = 11.8; ivory on green-800 = 15.1; ink on ivory = 13.7; ink-muted on ivory = 6.7; gold-700 on ivory = 5.1.
**Do not** put gold-500 text on ivory (too faint); use gold-700.

## 3. Typography
Both fonts are free and open-licensed, loaded from Google Fonts in index.html.
- **Headings:** Cormorant Garamond, weight 600. Elegant serif that echoes the logo's classic capitals.
- **Body and UI:** Inter, weights 400 and 600. Clean and modern.
- Fallbacks if the fonts fail to load: Georgia (headings), system sans-serif (body).
- Not used, by decision: script, decorative, or blackletter styles.

| Role | Size | Notes |
|---|---|---|
| H1 | 40-64px (fluid) | Hero only |
| H2 | 32-44px (fluid) | Section titles |
| H3 | 24px | Card titles |
| Lead paragraph | 20px | Hero intro |
| Body | 17px / line-height 1.65 | |
| Small / labels | 14px, uppercase, letter-spacing 0.14em | Eyebrows, nav, footer |

## 4. Layout and components
- Max content width 1120px; 24px side padding; section padding 80px (48px on phones).
- Spacing scale (8px base): 8, 16, 24, 32, 48, 80, 112.
- Corner radius 4px. Shadow: soft, green-tinted (see tokens).
- Breakpoints: 960px (tablet/stack columns), 640px (phone).
- **Button:** gold-500 fill, green-800 text, semi-bold, 4px radius; hover = gold-300.
- **Service card:** white, 1px line border, 3px gold-500 top border, gold-700 serif number, serif title.
- **Section rhythm:** green (hero) -> ivory (services) -> white (about) -> green (contact) -> deep green (footer).
- Focus outlines are gold and must stay visible (accessibility).

## 5. Voice
- Professional, plain, confident. Higher-education audience (small and mid-size colleges and universities).
- Tagline (exact wording): **Closing the gap between AI ambition and measurable results.**
- Business values: accuracy, communication, customer service, management development, staff development.
- Claims must be verifiable. No client names or testimonials until you have permission.

## 6. Photography
- Headshot: `assets/images/matthew-siple.png` (original). Web copy is `site/images/matthew-siple.jpg` (800px).
- Style if more are added: natural light, neutral background, professional attire.
