# Difference Report — Camber Design Press

## Source and coverage
This report compares the homepage implementation with the supplied prompt/specification and its recorded observation notes. No live side-by-side source-site verification was performed. It records known mismatches and limits; it does not claim pixel parity.

## Summary
- The homepage includes the hero, intro, six place cards, heritage-status copy, carousel, menu overlay, and footer.
- Original photos are unavailable and replaced by CSS landscape stand-ins.
- About, Visit, and site-detail page content was not observed, so those destinations are not fabricated as additional pages.
- The source's tablet/mobile layout is unverified; the implementation uses a responsive fallback.

## Differences

| Area | Observed/source specification | Preview implementation | Limitation |
|---|---|---|---|
| Hero and landscape imagery | Aerial still landscape imagery | CSS gradients and abstract hill/stone shapes | Stand-ins are not photographs and differ materially from source imagery. |
| Hero first paint | Dark blank initial state, then still image | Dark ground transitions to CSS landscape on page load | Exact loading duration was not recorded. |
| Site detail, About, Visit | Pages exist; most page content was not captured | Not built as separate pages | Content and visuals remain unknown; no invented copy is supplied. |
| Heritage body | Truncated text includes `stat[us]` and `med[ieval]` | The reconstructed prompt preserves truncation | Full source text was not observed. |
| Menu subitems | Three entries are present as submenu buttons; destinations unknown | Buttons are present without destinations | Submenu contents are unknown. |
| Footer marks | Government and island initiative marks | Text-only fictional marks | Original artwork is unavailable. The partner label is a fictional stand-in. |
| Carousel | Six landscape slides, arrows, tab selection, swipe | Six CSS stand-ins, arrows, tabs, keyboard arrows, swipe | Source transition timing and easing were not recorded. |
| Responsive layout | Desktop observed only | Cards and menu adapt at narrower widths | Narrow layout is a practical fallback, not verified source behavior. |
| Palette and typography | Natural palette and light serif/sans pairing; values estimated | Estimated colors and generic system serif/sans | Exact source tokens and typefaces were not observed. |

## Verified in implementation
- The full headline, intro label/body, six card descriptions, site/county labels, and truncated heritage copy are present.
- The hero has no button, no external media, and no video/audio elements.
- Menu closes through its close control, backdrop, or Escape and restores focus.
- The carousel changes through arrows, six labelled tabs, keyboard arrows, and swipe; there is no autoplay.
- Reduced-motion preference shortens nonessential transitions.

## Outstanding checks
- Compare against a live source at desktop and mobile widths if an authorized source preview becomes available.
- Confirm each assigned batch site is pending/claimed before work and validate it before finalizing metadata.
