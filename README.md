# فضيات خوخة — Khokha Silver & Jewellery (Demo)

Static single-page demo site built by **ARO Solutions** as a paid web-agency pitch.

| | |
|---|---|
| **Business** | فضيات خوخة (Khokha — fine silver & jewellery) |
| **Category** | jewellery / silverware store (فضيات ومجوهرات) |
| **pitch_type** | site |
| **Locale** | Arabic-first, full RTL (`<html lang="ar" dir="rtl">`) |
| **Build date** | 2026-07-11 |
| **Demo URL** | https://aro-software.github.io/demo-jewelry-store-nsb3dk/ |
| **Location** | Al Jama'a Street, Amman, Jordan (شارع الجامعة، عمّان) |
| **Phone / WhatsApp** | +962 7 8578 8949 · https://wa.me/962785788949 |
| **Rating** | 4.2★ (Google) |

## Art direction
A warm near-black "jewel-case" ground with **platinum/silver** as the primary metal (فضيات = silver),
restrained **gold** hairlines, and a signature **crimson-peach glow** — a refined homage to the shop's
real illuminated neon peach mark (خوخة = peach). A faceted peach emblem, rendered in inline SVG,
anchors the hero and header wordmark. Type pairs **Reem Kufi** (geometric, gem-like display) with
**Tajawal** (clean body).

## Sections
Hero (wordmark logotype «فضيات خوخة» + 4.2★) · نبذة (about) · المجموعات (six jewellery/silver
categories) · المعرض (the 5 local photos) · الزيارة (hours + Google Maps embed + directions) ·
تواصل (prominent WhatsApp + tel CTA).

## Motion
Mobile-first (tested at 375px, tap targets ≥44px, `clamp()` type, no horizontal scroll).
IntersectionObserver scroll-reveals, condensing sticky header, hero emblem float, gentle rAF
gallery parallax/zoom, smooth-scroll nav — all transform/opacity for 60fps, fully gated by
`prefers-reduced-motion`.

## Files
- `index.html` — markup (Arabic RTL)
- `styles.css` — all styling / art direction / responsive / reduced-motion
- `script.js` — vanilla motion layer (no dependencies)
- `assets/photo-1.jpg … photo-5.jpg` — real local photos of the business (never hotlinked)

## Notes
- No backend, no build step, no trackers, no localStorage-dependent features.
- All imagery is local to `assets/`.
- Footer credits **ARO Solutions** (https://www.aro.solutions) with **Khalili Jewellery**
  (https://khalilijewellery.com) as portfolio proof.
