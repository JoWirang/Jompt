---
title: True Terrors of the New Dark Garden
sourceUrl: https://henry.codes
siteType: portfolio
author: tole
tags: portfolio, editorial, typography, marquee, case-studies
---

# True Terrors of the New Dark Garden

## Role
You are a front-end developer rebuilding a single-page personal portfolio for a fictional creative developer, "Mara Vane from online". Work from this specification only; all names, projects, articles and contact details below are fictional placeholders.

## Goal
Recreate an editorial, print-inspired homepage: a rights statement banner, an oversized three-part typographic hero with a bordered accent image and a live-feeling marquee strip, a two-column index of site sections, a framed letter from the editor, an about block with availability/contact/elsewhere columns, a list of eight selected-work rows with echoing repeated titles, six article cards, and a dense sitemap footer. The mood is warm paper, dark ink, huge serif and condensed display type, hairline rules, uppercase micro-labels, and playful rotated/overlapping type.

## Rules
- Single homepage only; every link is a placeholder to `https://placeholder.example/...` paths or `hello@placeholder.example`.
- No cookie banner, consent dialog, newsletter popup, loader, or spinner is to be built.
- Use fictional copy exactly as specified; do not invent client logos — use plain text wordmarks and simple inline SVG glyphs.
- Respect `prefers-reduced-motion`: disable marquee drift and zero out hover transition durations.
- Keep the page readable with JavaScript disabled; animation enhances, never gates content.

# Replica Specification

## §1 Palette and type
Measured palette (seven values, use only these): ink `#2a2722`, paper `#fafafa`, mid grey `#666`, border mid `#bdbdbd`, border light `#eee`, echo brown-black `#3e3b36`, and a soft amber `#ebcb8b` reserved for a small callout accent. A dark variant inverts ink and paper. Type system, three voices: (1) a heavy condensed display sans for the giant first hero word, uppercase, line-height about 0.72–0.75; (2) an elegant high-contrast display serif for the italic middle hero word, the third hero word, section titles, work-row titles and article titles; (3) a clean grotesque sans for body text, navigation and uppercase micro-labels. A serif text face is used for the letter and about prose. Focus outlines are 2px dashed in the mid border colour with a 2px offset.

## §2 Rights banner and page navigation
At the very top, a full-width callout strip with 1rem padding: one line of normal-weight text, mid-grey, reading "Trans women are women. Trans rights are human rights. *Fix your heart or die*." Beneath it runs a thin animated rainbow-gradient rule (see §8A). Below, an absolutely positioned uppercase nav row: left, a star glyph plus "✷ ver. ss25" with a small "Go Home" flag that reveals on hover; centre, the tagline "(the personal site & portfolio of Mara Vane from online)"; a "← Back to home" link is present in the layout for inner-page parity but visually subdued on the homepage.

## §3 Hero
A grid hero, minimum height about one viewport on larger phones and up. The title is three stacked segments: "True Terrors" in the condensed display face at enormous size (about 39vw at tablet, clamped roughly 14.3rem–24.4rem on desktop, uppercase, nowrap, clipped); "of the" in italic display serif, paper-coloured fill with a thin ink text-stroke, overlapping the first line with negative margins; "New Dark Garden" in uppercase display serif at about 13–17vw, tight line-height near 0.78. Under it, a description at 1.25–1.5rem: "The personal site and portfolio of a city-based creative web developer and designer, Mara Vane." plus the warning "(Scroll with caution and with care.)". Right side: a bordered (2px ink, 0.75rem radius) accent image of a stone gargoyle-like statue, aspect ratio about 1.4/1 on tablet and 0.8 on desktop, object-fit cover. A marquee strip with 2px top/bottom rules, uppercase, carries a music-widget item ("Glass Orchard, The Night Owls"), coordinates, a clock, and the word "Garden", separated by em dashes; it drifts continuously (timing not recorded — see §8A).

## §4 Section index
Inside/under the hero, a two-group index list. Group "Garden": Articles — "Polished, complete guides and essays"; Notes — "The tending of seeds and saplings of ideas"; Micro — "Temporal, fleeting whims and ephemera"; Case Studies — "Long-form project write-ups". Group "Meta": About — "A portrait of the author as a young gardener"; Now — "Current focus, soaring dreams and steady sightlines". Each link shows a title with an underline that sweeps in on hover/focus and a small 0.75rem description that shifts/fades (200ms, §8A).

## §5 Letter from the editor
A framed panel: 1px solid current-colour inset border, generous vertical spacing, centred balanced text on screens ≥600px. A small uppercase label "A brief letter from the editor" appears at the top and is repeated rotated 180 degrees at the panel's foot. Body copy: "dear reader (and in fact, dear friend), this version of my website represents my first attempt at growing a digital garden — a place for rough drafts and indecipherable scrawling; for seedlings of ideas to be tended and stand tall in the fields. tread carefully, as the ground may have shifted. love, mara (from online)".

## §6 About the author
A huge uppercase display-serif title "About the author" between 2px rules, with the same words ghosted as outlined echoes offset left and right. A small uppercase marquee row of repeated phrases sits under it, separated by a 2px rule. Layout becomes two columns ≥600px. Prose mixes serif and italic: a quoted song-like passage, then "I'm a creative developer currently based in a mountain city. I'm really into CSS, animation, accessibility, and deleting code. I create websites, design systems, and interactive digital experiences." Three sub-blocks: "now" linking to recent focus; "Availability" — "I'm still taking on freelance projects on a case-by-case basis. Reach out and touch faith. ↓"; "Contact" — reachable via `hello@placeholder.example`, with a resume link. An "Elsewhere" list of seven social links, each with a small SVG icon and sweep underline: microblog, code-host, professional-network, fediverse, code-playground, resume, and short-post placeholders, all pointing to `https://placeholder.example/`.

## §7 Selected works and articles
"Selected works" heading, then eight full-bleed rows, each a fictional project: Northwind Payments, Streamline Video, The Daily Ledger, Clayform Studio, Snack Route Delivery, Brightpath Casting, Fieldnotes Atlas, and June Calloway Type Co. Each row: the project name in display serif (min(8vw, 2.5rem), clamped up to about 5.125rem on desktop) with a small logo glyph, a "Read the case study" link, and the name echoed five times above and five times below in the echo colour, like a typographic reverb. Rows are indented by varying viewport-width offsets on desktop (a staggered, off-grid rhythm). On hover (≥600px) the title slides left about 1.5ch and echoes shift colour/filter (150ms, §8A). One row may be a blurred, half-opacity "Coming soon" state with pointer events off. A "View all case studies →" link follows. Then "Articles": six bordered cards (2px light border, 0.75rem radius, 2rem padding) in a grid, each with uppercase meta (Category, Tags, Reading Time, Last updated), a 2rem display-serif title — e.g. "I made a home media server", "It doesn't matter if it works", "The first thing I did last year was run", "Things I did this year that have nothing to do with the internet", "A Website To Destroy All Websites", plus one featured card — and a "Read more →" link whose underline background grows on hover (200ms). A "View all articles →" link closes the section.

## §8 Footer
A sitemap footer with breadcrumb-style links prefixed by arrows: Home, then Garden group (Articles, Notes, Micro, Case Studies with their descriptions), Meta group (About, Now, RSS — "Carefully-crafted and homegrown XML feeds", Links — "Paths for stranger pastures on the WWW"), Elsewhere socials again, and Contact with `hello@placeholder.example`, a copyright line with the current year, and "made with love in a mountain city". Footer links use the same 200ms sweep underline.

## §8A Motion Table
Evidence note: rendered-motion capture completed in re-capture pass R12 (desktop 1440×900 and mobile 390×844, stepwise scroll and hover passes; no gate or click targets were found, and no consent or popup control was clicked or hovered). Raw CDP events: 158 desktop / 96 mobile; genuine started events: 158 desktop / 93 mobile (3 mobile cancellations excluded; no loader, spinner, consent or popup artefacts were present). Durations and easings in CDP rows are capture-measured only. A few mobile transitions were interrupted mid-flight and reported shortened durations; those are reversal artefacts of the nominal 200ms rows, not separate timings. Anything the capture did not trigger is "not recorded" for CDP, even where a stylesheet-measured value is retained and labelled as such — do not invent timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Always (loop) | Rights-banner gradient rule | Background position drifts, reverse direction, infinite | 20000ms | linear | CDP desktop + mobile (1 each; still running at final snapshot) |
| Hover/focus | Index, footer, social link underlines | Underline pseudo-element transform (scale X 0→1, origin left) | 200ms | cubic-bezier(0.645, 0.045, 0.355, 1) | CDP desktop + mobile |
| Hover/focus | Article card link underline | Background size grows to 100% × 1px | 200ms | cubic-bezier(0.645, 0.045, 0.355, 1) | CDP desktop + mobile |
| Hover | Index link description | Opacity and filter shift/fade | 200ms | ease | CDP desktop; not recorded on mobile |
| Hover | Nav brand flag and its marker | Flag `left` shift; marker `margin-right` shift | 200ms | ease | CDP desktop; not recorded on mobile |
| Hover | Work-row title and title half | Transform slide (title to −1.5ch on desktop) | 150ms | ease-in | CDP desktop (title + half) and mobile (half only) |
| Hover | Work-row echoes (both layers) | Transform shift | 150ms | ease-in | CDP desktop (both layers) and mobile (after-layer only) |
| Hover | Work-row echoes | Filter shift | 150ms | ease | CDP desktop; not recorded on mobile |
| Hover | Work-row link | Width change | 150ms | ease | CDP desktop + mobile |
| Hover | Work-row title divider | Width change | 150ms | ease-in | CDP desktop + mobile |
| Toggle | Grid overlay cells | Scale Y 0→1, origin top | 1000ms | ease | measured CSS only; not recorded in CDP capture |
| Load/scroll | Hero title characters, marquee drift, scroll reveals | Split-character and scroll-driven motion present in scripts | not recorded | not recorded | not triggered in CDP capture; script literals only |
| Reduced motion | Marquees, underlines | Transform none / transition duration 0s | 0ms | — | measured CSS only; not recorded in CDP capture |

## Responsive
Breakpoints measured in the stylesheet cluster at 600px, 900px, 1000px and 1100px (plus 404px, 1200px, 1512px refinements). Mobile (about 390px): hero is a two-column grid (28cqmin + flexible), the first title segment is rotated 90 degrees reading bottom-to-top, description sits in the right column, accent image top-right; work rows and article cards stack full width. Tablet (≥600px): hero title un-rotates, two-column hero and about layouts, work-row hover slide enables. Desktop (≥900px, verified layout target 1440×900): twelve-column feel, hero description spans five columns, accent image occupies columns 9–12, work rows take staggered viewport offsets, footer breadcrumbs go horizontal. Rendered motion at 1440×900 and 390×844 was capture-verified in pass R12 (see §8A); layout values above remain stylesheet-measured, and marquee speed and scroll-reveal timing are still not recorded.

## What does not exist
No cookie/consent banner, no popup, no loader or spinner, no pricing, no checkout, no login, no search box, no comments, no video or canvas hero, and no real client logos. There is no hamburger menu — navigation is the index list and footer sitemap. Do not add any of these.

## Build
Build one static page with semantic landmarks (nav, main sections, footer), CSS custom properties for the seven palette values, clamp()-based fluid type matching §3/§6/§7 sizes, and the three-voice type system using locally available display/serif/sans stacks. Implement marquee drift, split-character hero entrance and scroll reveals with a small script, honouring reduced-motion. All links point to `https://placeholder.example/` paths; the only email is `hello@placeholder.example`.

## Verify
Check: banner and rainbow rule render; hero three segments overlap as specified at mobile and desktop widths; index, letter, about, eight work rows with echoes, six article cards and footer all present with fictional copy only; hover underlines sweep in 200ms and work-row titles slide in 150ms; reduced-motion disables drift; no banner/popup/loader exists; no real brand, person, place or domain name appears anywhere in the build. Rendered motion was capture-verified at 1440×900 and 390×844 (see §8A); marquee and scroll-reveal timing remain not recorded and must not be invented.
