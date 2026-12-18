# Klara Holm Press — Dark Big-Type Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds dark, type-led studio portfolios where one blunt sentence and oversized display type carry the design.

## Goal
Rebuild the Klara Holm Press portfolio (https://klaraholmpress.example) as a single-page, faithful reconstruction. The original site is no longer live: a browser visit on 22 Nov 2026 redirected the domain to a domain-for-sale page ("klaraholmpress.example is for sale — Buy for $3,995 or Lease to Own", "Lease to own — USD $192 / month") with no studio content. Everything here comes from the design-gallery record (verified Jun 8, 9 saves; tags Portfolio, Big Type, Animation, Gradient, Dark Colors, Design, Tech, Agency).

## Rules
- The only verified copy is the headline "We only make good stuff" (gallery title "Klara Holm Press - We only make good stuff"). Do not invent projects, clients, services, metrics, an email address or an accent colour.
- Colours, strictly monochrome, exactly the seven published greys: near-black `#131312` (page), charcoal `#323231` (cards, panels), dark grey `#4F4F4E` (borders, secondary surfaces), mid grey `#7C7C7C` (large display accents and rules only), light grey `#A09FA0` (secondary large type only), pale grey `#BDBDBC` (secondary text), off-white `#E7E7E6` (headings, body, interactive text). Gradients only inside this ramp (dark to charcoal).
- Mid greys `#7C7C7C` and `#A09FA0` are never used for body text or small labels.
- Type: no font name is published. A very large, bold, tight display face for the hero and headings; a plain neutral sans for body and labels. Generic stacks only.
- Hierarchy comes from size, weight and spacing only; links are off-white with an underline on hover.

---

# Replica Specification

## §1 Identity
- Name: Klara Holm Press. Type: portfolio of a design and technology studio. Dark-first, big type, greyscale gradient.
- Status: original domain parked for sale (confirmed 22 Nov 2026). This build is a reconstruction of the gallery snapshot.

## §2 Header
Dark (`#131312`) bar: wordmark "Klara Holm Press" left; minimal nav "Work", "Studio", "Contact" (structural labels; the original nav was not verified) in pale grey.

## §3 Hero (full viewport)
`#131312` with a subtle greyscale gradient. Small neutral label above: "Klara Holm Press — Design & Technology Studio" (structural). Headline, exact copy and dominating the viewport: "We only make good stuff". No sub-headline, no CTA.

## §4 Selected Work
Heading "Selected Work". Six charcoal (`#323231`) tiles labelled "Project 01" … "Project 06", each with the caption "Selected work — Klara Holm Press". No invented project names.

## §5 Studio note
Short dark section: the quiet manifesto line "We only make good stuff." then one sentence: "Klara Holm Press is a design and technology studio. This page is a reconstruction of its design-gallery entry." No services list, logos or statistics.

## §6 Footer
Wordmark "Klara Holm Press", nav repeated ("Work", "Studio", "Contact"), and the line "Original site no longer live — klaraholmpress.example is listed for sale. Rebuilt from the design-gallery record, Verified Jun 8." No email address.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero headline fade and rise | Load | Fades in and rises slowly | Reconstructed ("Animation" tag; form not observed) |
| 2 | Project tiles reveal | Scroll | Fade in on entering the viewport | Reconstructed |
| 3 | Tile hover | Hover | Slight lift and soft greyscale gradient shift | Reconstructed |
| 4 | Nav link hover | Hover | Underline | Reconstructed |

All motion is slow and subtle; `prefers-reduced-motion` disables the rise, reveal and lift.

## Responsive
Never verified on the original. The hero headline must wrap cleanly with no horizontal overflow at 390px; the work grid goes 3 → 2 → 1 columns.

## What Does Not Exist
Any verified nav, project, client, metric, service list, contact email, colour accent, cookie banner or loader.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks, greyscale only, IntersectionObserver reveals, no external requests.

## Verify
- Only the seven greys appear; body copy is `#E7E7E6` or `#BDBDBC`.
- "We only make good stuff" dominates the first viewport and does not overflow at 390px.
- Six "Project 0N" tiles, honest parked-domain line in the footer, no email.
