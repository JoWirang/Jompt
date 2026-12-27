---
title: Pale Index Studio — Expanding Work Reel
sourceUrl: https://ouwn.jp
siteType: Agency & Studio
author: tole
tags: studio, portfolio, minimal, slideshow, typography
---

# Pale Index Studio — Expanding Work Reel

## Role

You are a front-end developer recreating a single-screen creative-studio homepage as a self-contained page. The whole experience is one fixed viewport: a small centred wordmark, a quiet top-right navigation, a piece of project media that begins as a modest rectangle in the middle of a white field and expands to fill the screen, and a typographic index of recent project titles pinned along the bottom edge. There is no scrolling homepage, no hero paragraph, and no marketing copy. Restraint is the design.

## Goal

Build the homepage so a visitor understands within seconds that this is a design studio showing current work: the media takes over the screen, the project titles at the bottom act as both caption and selector, and a progress wipe travels through those titles as the featured project changes. Navigation to Work, News, About, and Contact stays visible and understated throughout, inverting to white when the underlying media is dark.

## Rules

- Use only fictional studio and project names; invent eight to twelve plausible project titles (for example "Harbour Light Identity", "Paper Garden Exhibition", "North Pier Wayfinding") and pair each with a placeholder image or muted looping video.
- Keep the page to exactly one viewport height with no page scroll on the homepage.
- Do not add a cookie banner, newsletter form, chat widget, social icons, or any section below the fold.
- Every duration below is measured from the reference styles or scripts; anything not measured is marked "not recorded" and must not be replaced with an invented number.
- Contact details, if shown at all, use a `.example` address such as `hello@paleindex.example`.

## Capture status

A rendered motion capture pass completed on desktop and mobile. Excluding the loading-counter artifact, it recorded 66 genuine rendered animation events on desktop and 93 on mobile, all short opacity transitions on the active work title and its per-letter spans (see §8A). The scripted frame-expansion sequence itself was not among the captured events, so its timings below remain script literals rather than capture measurements. Responsive behaviour is described only where the small-screen stylesheet states it; intermediate widths between the phone layout and the desktop layout were not verified.

# Replica Specification

## §1 Palette and type

The palette is almost entirely monochrome. The page ground is white `#fff`, primary text is a soft near-black `#252525`, and pure black `#000` appears sparingly in small-screen and underline treatments. No accent colour is used in the interface itself; all colour arrives through the project media. When a dark project is featured, interface text, the wordmark, and the bottom index invert to white, and the progress wipe behind the titles also turns white while the letters it passes flip back to near-black.

Type is a medium-weight neo-grotesque sans with a Japanese sans fallback, set small and quiet: body text around 12px with a generous 1.8 line height, navigation titles noticeably larger at about 22px on desktop, and the bottom project titles sized in viewport-width units (roughly 1.46vw) so the index scales with the screen. Letterforms are plain, sentence case, with no display face, no italics, and no uppercase shouting except the small pill label described below.

## §2 Fixed chrome: wordmark and navigation

A compact wordmark (about 90px wide on desktop, 65px on phones) sits fixed at the top. It begins centred at the top of the screen during the entrance, then travels to the top-left corner and stays there. The mark is a masked graphic filled with the current text colour, so it inverts cleanly over dark media. Navigation is fixed at the top-right: Work, News, About, Contact in a single row, each title followed by a comma except the last, like items in a written list. A one-pixel underline grows from the right under a title on hover or for the selected item. The header starts translated up out of view and drops in after the wordmark settles.

## §3 Loading state and counter

Before the media is ready, the centre rectangle is small — roughly a quarter of the viewport wide and a quarter tall on desktop — with a counter beneath it: a "0" that rises into place, a percentage readout, and a hairline progress bar. Faint large words flank the rectangle on the left and right at about twenty percent opacity, their letters switching to full opacity one by one as loading progresses. The counter and bar fade away once the featured media takes over. The exact wording of the flanking words is not recorded; use short fictional phrases in the same faint treatment.

## §4 Expanding featured media

The featured project image or video lives inside a centred, overflow-hidden frame. On load it scales down from an enlarged crop while the frame itself grows from the small loading rectangle to the full viewport, ending as a full-bleed background with the media covering the screen. The whole frame becomes a link to the project detail page once expansion completes; before that it ignores pointer input. Subsequent projects crossfade or cut in as full-bleed media — the precise changeover treatment between projects after the first expansion is not recorded.

## §5 Bottom work index

Along the bottom edge sits the signature element: the recent project titles set as continuous running text across several lines (up to five lines on desktop, eight on phones), each word individually wrapped so letters can change colour independently. A small pill outline labelled "New Work" sits at the left of the first line, and a copyright mark with the current year sits at the bottom-right. The first line is indented to clear the pill. As the featured project plays, a solid block wipes left to right behind the title text, line by line, and each letter flips to the inverted colour as the wipe passes its centre — a reading-progress effect that also shows how far through the current project the visitor is. Clicking a title selects that project. The bottom block can slide down out of view and return; the trigger timing for that hide/show behaviour is not recorded.

## §6 Colour inversion

Each project carries a light/dark flag. When a dark project is featured, the whole interface — wordmark, navigation, pill, copyright, and index letters — switches to white, and the progress wipe becomes white with near-black letters inside it. The switch is a quick colour transition, not a fade of the layout. On phones the bottom index instead gains a solid background panel in the inverted scheme, keeping the titles legible over media.

## §7 Footer remnants

A conventional footer exists in the markup (copyright line, a few text links, and a "Page TOP" control with a small dot icon that scales up on hover), but it is suppressed on the homepage itself. Do not render it on this page; mention it only if building the wider site shell.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Wordmark | Moves from top-centre to top-left | 1000ms | cubic-bezier(0.075, 0.82, 0.165, 1) | measured CSS |
| Page load | Header navigation | Drops in from above, delayed | 500ms, 800ms delay | cubic-bezier(0.075, 0.82, 0.165, 1) | measured CSS |
| Media ready | Featured frame | Grows from small centred rectangle to full viewport, delayed | 900ms, 1000ms delay | power4.inOut | script literal |
| Media ready | Featured image | Settles from enlarged crop to natural scale, delayed | 700ms, 1000ms delay | power4.inOut | script literal |
| Media ready | Counter row | Fades out, delayed | 500ms, 400ms delay | power4.inOut | script literal |
| Loading | Counter digit | Rises from below into place (transform) | 400ms | cubic-bezier(0.7, 0, 0.3, 1) | CDP capture, desktop + mobile (loader artifact, excluded from genuine count) |
| Loading | "New Work" pill | Fades in when active | 200ms | cubic-bezier(0.7, 0, 0.3, 1) | measured CSS |
| Hover / selected | Navigation underline | Grows from right to full width | 150ms | cubic-bezier(0.075, 0.82, 0.165, 1) | measured CSS |
| Project change | Interface colours | Text, wordmark, pill, and index invert | 150ms | cubic-bezier(0.075, 0.82, 0.165, 1) | measured CSS |
| Project playing | Index progress wipe | Block wipes through title letters line by line | not recorded | not recorded | script logic only |
| Index hide/show | Bottom index block | Slides down and returns | 300ms | power2.inOut | script literal |
| Title hover | Index letters | Colour response per letter | 150ms | cubic-bezier(0.075, 0.82, 0.165, 1) | measured CSS |
| Page load / project activation | Active work title | Opacity fade in | 150ms | cubic-bezier(0.075, 0.82, 0.165, 1) | CDP capture, desktop + mobile |
| Page load / project activation | Per-letter title spans | Opacity fade in, letter by letter (65 span events desktop, 92 mobile) | 150ms | cubic-bezier(0.075, 0.82, 0.165, 1) | CDP capture, desktop + mobile |
| Rendered capture | Whole page | 66 genuine events desktop, 93 mobile (loader counter excluded; no canceled, consent, or popup events) | 150ms (genuine events) | cubic-bezier(0.075, 0.82, 0.165, 1) | CDP capture |

## Responsive

At phone widths (767px and below) the wordmark shrinks to about 65px, navigation titles drop to about 13px with tighter padding, and the loading rectangle becomes wider relative to the screen (about 57vw wide, roughly a fifth of the height) with the faint flanking words stacked above and below it instead of beside it. The bottom index uses larger relative type (about 2.67vw), allows up to eight lines, indents the first line further to clear the pill, and sits on a solid panel that inverts with the colour scheme. The media frame also recentres vertically as it expands. Widths between the phone breakpoint and desktop, landscape phones, and very tall screens were not verified, so treat those ranges as not recorded rather than interpolating confidently.

## What does not exist

There is no scrolling homepage content, no hero headline or subheading, no services list, no client logos, no testimonials, no pricing, no blog cards, and no visible footer on this page. There is no hamburger menu — navigation is always the four text links. There are no buttons with filled backgrounds, no cards, no shadows, and no rounded containers except the small "New Work" pill outline. Do not invent any of these.

## Build

Create a single page with a fixed wordmark, fixed top-right navigation, a centred media frame, a loading counter, and a bottom title index generated from a small data array of fictional projects (title, media, light/dark flag). Wrap each title word in per-letter spans. Drive the entrance with CSS transitions for the chrome and a scripted timeline for the frame expansion, counter fade, and image settle using the durations in §8A. Drive the progress wipe from the featured project's playback progress, computing each line's local progress from its share of the total index width and flipping letter colours as the wipe passes. Invert the interface by toggling one class on the root when a dark project is active. Keep everything in one viewport with overflow hidden.

## Verify

Check that the page never scrolls, the wordmark ends top-left, navigation commas and underlines behave as described, the media ends truly full-bleed and clickable only after expansion, the wipe travels through every index line and flips letters as it passes, dark projects invert all chrome including the pill and copyright, and the phone layout matches the small-screen measurements above. Confirm no duration appears anywhere that is not in §8A, and that unmeasured behaviours remain marked not recorded.
