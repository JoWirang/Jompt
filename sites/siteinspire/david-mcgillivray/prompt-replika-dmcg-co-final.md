# Camille Laurent Craft — Design office portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal white portfolio sites with fixed corner navigation, one centred project per screen and a cursor-following label pill.

## Goal
Build a 1:1 replica of the Camille Laurent Craft site (camillelaurentcraft.example): the homepage with five scroll-switched projects plus the Endless Engine case study, as one `index.html` (hash view `#endless-engine`).

## Rules
- Copy text verbatim. Grotto and Shoalbank labels were not captured: do not quote them.
- Colours and fonts in words; the build uses generic font stacks only.
- Project names never appear on the homepage itself — only in the cursor pill while the cursor is over a project.
- No cookie banner, modal or privacy text exists; build none. No video: project imagery is CSS/SVG.

---

# Replica Specification

## §1 Identity
- Camille Laurent Craft — portfolio of a design office. Multi-page. White background, black text. Measured: #000/#fff, pale yellow-green #d8e8c9 preview, pill #f3f3f34d with blur 9.82px, radius 16.83px, height 27px. Breakpoint 900/901px. Font measured as neueMarlow (generic sans in the build).

## §2 Header (fixed)
- Top left: "About", "Contact". Top right: "Projects", "Catalog". Centre wordmark on three lines: "The" / "Design Office" / "of Camille Laurent Craft". The wordmark blurs while projects change.

## §3 Footer (fixed)
- Bottom left "Brand & software design"; bottom right "Made in New York".

## §4 Project — Endless Engine
- A white-and-black scooter photo fills the centre. No name shown on it.

## §5 Project — Archly
- A phone showing a wooden chair. Pill "Archly Prototyping" ("Archly" bold, "Prototyping" grey). Below: pale yellow-green preview with "Watch the Trailer" and "Download on the" / "App Market".

## §6 Project — Hedgerow
- A silver knot shape. Pill "Hedgerow Brand". Top edge shows a blurred pale yellow strip (previous project) and the blurred wordmark.

## §7 Project — Westerna
- A black card with in-image text "NFC ))", "Blockchain" / "Verified" / "by" / "Westerna®". Pill "Westerna Brand". Under the card: "■ CHIP 16K9QKK5RZS7".

## §8 Project — Ovira
- A silver oval device with a glowing ring. Pill "Ovira Hardware" left of the device; on hover over the device the pill reads "Ovira Brand" at the cursor and the glowing ring is no longer visible. Moving to "Catalog" hides the pill; "Catalog" itself does not change.

## §9 Case study — Endless Engine
- Same header. "ENDLESS ENGINE" over the hero photo.
- "Endless Engine is an electric mobility company developing a new generation of urban vehicles, beginning with the P1, a radically reimagined electric scooter."
- "The founders had developed the original logo and established a minimal starting point for the brand, but the wider visual language was still largely undefined. Since the launch of the P1, the Design Office has been responsible for all of Endless Engine's web design, working closely with the founding team to define and refine the brand through its digital experiences."
- Small thumbnails; one reads "Grotto".

## §8A Motion Table
| # | Movement / Element | Trigger / Location | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Centre project changes; next slides in with blurred edges, header blurs | Scroll — homepage centre | Not observed | not recorded |
| 2 | Header and footer stay in place | Scroll | Not observed | not recorded |
| 3 | Project pill follows the cursor | Pointer — project pill | Verified | pointermove sets clientX/clientY directly (no smoothing); pill opacity 0.18 s, scale spring 0.35 s, width 0.42 s delay 0.05; text reveal 0.36 s delay 0.14; descriptor rotates every 1.6 s |
| 4 | Glowing ring disappears | Hover — "Ovira" device | Not observed | not recorded |
| 5 | "Catalog" — no visible change | Hover — "Catalog" | Not observed | not recorded |
| 6 | Page changes to case study | Click — "Endless Engine" | Not observed | not recorded |

## Responsive
Only desktop observed; tablet and mobile not verified. Stand-in: below 900px the wordmark shrinks and the pill is hidden (no fine pointer).

## What Does Not Exist
Project names on the homepage, cookie banner, cookie/privacy text, modals, prices, forms.

## Build
One `index.html`, inline CSS/JS, no external resources. Scroll-snapped full-height project panels; a fixed pill positioned directly from pointermove. Respect `prefers-reduced-motion`.

## Verify
Corner nav and wordmark verbatim; pills show only over projects; case study text verbatim; no external URL.
