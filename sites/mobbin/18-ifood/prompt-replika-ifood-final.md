# SynthDrive Lab — iOS food delivery home (Portuguese UI) (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild one home screen of a Brazilian food delivery app; on-screen copy stays in Portuguese exactly as captured.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Imagery and icons as CSS shapes or inline SVG; no `<img>`, `<video>` or `<audio>`.
- Use a system sans-serif stack (-apple-system, system-ui); the exact typeface was not recorded.
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, similar screens) is not part of the screen and is not built.
- Colours are visual estimates from the capture.
- Keep all on-screen Portuguese copy verbatim.

---

# Replica Specification

## §1 Identity
- Product: SynthDrive Lab (fictional stand-in), iOS app.
- Screen: iOS food delivery home (Portuguese UI).
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Top
- Status bar "9:41" (right side not recorded beyond standard icons).
- Blurred, unreadable delivery address with chevron (grey bar, do not invent text); bell icon, no badge.

## §3 Category grid
- 4 × 2 pale grey tiles with icon over bold label: "Restaurantes", "Mercados", "Farmácias", "Moedas", "Promoções", "Bebidas", "Cupons", "Gourmet".
- Carousel dots: dark pill plus two dots.

## §4 Promos
- Red hero banner: "É TUDO PRA MIM", food panel, large white "tudo por R$ 0,99", badge "SynthDrive Lab já!"; second red banner cut at the right edge (unreadable).
- Small red tiles: "almoço no precinho por até R$ 25", "entrega grátis aqui", "vem que aqui tem promoções", fourth cut "cu… até R$…".

## §5 Pharmacies and tab bar
- "Farmácias com…" (cut) with red link "Ver mais"; listing cut at the bottom edge (placeholder only).
- Tab bar "Início" (active), "Busca", "Pedidos", "Perfil"; no floating button.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Screen content (static capture) | Page load | not recorded | B |
| 2 | Button taps | Tap | not tested | B |
| 3 | Transitions between screens | Navigation | not observed (single screen) | B |
| 4 | Loader / preloader | Page load | none | X |
| 5 | Video or autoplay media | Page load | none | X |
| 6 | Pop-up or cookie banner | Page load | none | X |

Status key: V = verified, B = not yet observed, X = absent from the source.

## Responsive
- Above 420px wide: the phone frame is centred with a soft outline and shadow.
- At 420px and below: the frame fills the viewport edge to edge with no rounded corners.

## What Does Not Exist
- No readable address.
- No pharmacy listing content.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
