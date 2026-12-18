# Sora Takahashi House — Photographer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who specialises in editorial photography portfolios. You rebuild sites faithfully; you never redesign them.

## Goal
Rebuild the Sora Takahashi House homepage (soratakahashihouse.example) 1:1: a warm cream page with a scattered collage of rotated photo rectangles, a giant condensed wordmark over it, tiny uppercase UI text, a GRID / LIST toggle and a long image list.

## Rules
- Copy text verbatim and in uppercase where observed.
- Two type families only: a heavy condensed uppercase display face for the wordmark and a small uppercase sans for all UI text. Use generic stacks; do not name fonts.
- Photos are replaced by gradient stand-ins that keep the observed subjects (editorial portraits, a landscape, two horses, a chair, a woman in red).
- No header bar, no CTA button, no search, no cart, no footer beyond the "© 2026" line.
- Do not invent WORK or CONTACT ME content.

---

# Replica Specification

## §1 Identity
Sora Takahashi House — photographer portfolio. Static photography, light warm off-white theme, English only, no login.

## §2 Top UI
- Top-left: "WELCOME".
- Top navigation: "OVERVIEW" / "WORK", "CONTACT ME", plus external links "IN" and "LI".
- A small "+" at top centre.
- "© 2026" visible in the hero view.

## §3 Hero collage
- Background warm cream (~#F5F0E6).
- Rectangular photos of various sizes and rotations float across the viewport.
- Giant black condensed bold uppercase wordmark, centred over the collage: "SORA TAKAHASHI HOUSE".

## §4 GRID / LIST toggle
"GRID" shows a grid of large photos; "LIST" shows the image names as a list. Every image links to a project/detail view.

## §5 Image list
Recorded names (verbatim): "04", "05", "06", "ST_18-01_VIF…", "_DSC…", "21-07_APULIA", "24-07_LAGO DI GARDA", "25-08_LANDES", "22-08_ADRIA", "19-04_LANZAROTE".

## §6 WORK and CONTACT ME
Reached from the top nav; their content was not captured. Leave them as shells.

## §7 Colour and Type
Cream #F5F0E6, secondary cream #F2EDE3, ink #111111, pure black wordmark #000000. Display: heavy condensed grotesque, uppercase. UI: small uppercase sans, ~11–12px, generous letter spacing.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Floating collage | pointer move | Photos drift slightly with the pointer (parallax by depth) |
| 2 | Photo hover | hover | Hovered photo straightens and scales up a little |
| 3 | GRID / LIST switch | click | Toggles between the photo grid and the text list with a short fade |
| 4 | List hover preview | hover | In LIST view the row brightens |

## Responsive
On narrow screens the wordmark scales with viewport width, the collage keeps fewer photos visible, and the grid drops to one or two columns.

## What Does Not Exist
No header bar, video, audio, map, 3D, embeds, prices, newsletter, cookie banner, loader or dark mode toggle.

## Build
One self-contained HTML file, inline CSS and JS, gradients for photos, generic font stacks, prefers-reduced-motion respected (no drift).

## Verify
Compare top UI text and positions, wordmark, collage composition, toggle behaviour and list names with this spec; report differences ordered by severity.
