---
title: Northlight — Art, Architecture and Photography Journal
sourceUrl: https://losko.ru
siteType: Landing Page
author: tole
tags: editorial, magazine, art, architecture, photography
---

# Northlight — Art, Architecture and Photography Journal

## Role

You are a front-end developer building a faithful, self-contained replica of an independent online magazine homepage about art, architecture, design and photography. Work from this specification only; invent no extra sections, brands or features.

## Goal

Recreate a quiet, gallery-like editorial homepage: a slim header with a full-screen menu and search overlay, one large featured story filling the first viewport, a mixed-size grid of the latest stories with a load-more button, a biographies rail, a category index with article counts, and a footer with a channel-subscribe panel. Every headline, name and paragraph is fictional placeholder copy in the spirit of the layout; every photograph is a labelled placeholder box.

## Rules

- Use only the fictional brand "Northlight" and the fictional copy supplied below. Do not use any real publication name, real artist biography text, real social-network names or real external links.
- Media are labelled placeholder boxes (for example "Placeholder: portrait of a painter in a studio, 3:2") with a muted grey fill; never hotlink images.
- Links are in-page anchors or addresses ending in `.example`, such as `hello@northlight.example`. Never use a real domain.
- Do not build a cookie or consent banner of any kind.
- Square corners everywhere; the only round shapes are the search icon, the subscriber avatar stack if used, and a circular QR placeholder.
- Respect `prefers-reduced-motion`: disable reveals, zooms and slide transitions.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only: ink slate `#404c51` for body text and headlines; muted slate `#5f676c` for secondary text and counts; soft gold `#c8b58d` for hover states, eyebrows and the subscribe strip; deeper gold `#9d854c` for small "read more" links on white; white `#ffffff` page surface; pale grey `#f8f8f8` featured-story and panel surface; hairline grey `#dfe1e3` for rules and borders. No other hex values; derive tints with opacity of these.

Type is a light humanist sans-serif in two weights only, light (300) for large headlines and regular (400) for text and labels, with a system sans fallback. Headlines are large, tight-leading (about 1.2) and sentence case; card titles sit around 22–26px with 1.4 leading; body copy is 16–18px with generous 1.8 leading where paragraphs appear; eyebrows and category labels are small, letter-spaced capitals. The wordmark is a plain text logotype, never an image. Layout uses a wide content column with fluid side gutters that grow from about 20px on phones to about 120px on wide screens, and a fixed header height of about 60px.

## Header, menu and search

A fixed white header, about 60px tall, with a hairline bottom rule. Left: a two-line burger button. Centre-left: the "Northlight" wordmark. Right: a language link "EN", a "Channel" text link, and a magnifier search button that swaps to a close cross while search is open. A thin gold progress hairline can crawl along the very top during page transitions.

The burger opens a full-screen white overlay menu (slightly translucent, frosted) listing, in large light type: Home, Popular, Stories, Random story, About the journal; then a category group with counts — Biographies 44, Photography 43, Architecture 57, Art 10; then a one-line description, "Northlight is an online journal focused on architecture, art and photography."; then small policy links: Republication rules, Privacy, Cookie use. The search button opens a full-width search bar under the header with the placeholder "What are you looking for?" and a results region below it. A slim gold subscribe strip can slide down over the top of the page reading "Subscribe to the Northlight channel — more than 24,000 subscribers", with a close control.

## Featured story

The first viewport below the header is a pale-grey band, at least one screen tall, centring one featured story. On desktop it is a two-part row: a large placeholder photograph taking just over half the width, and a text column with a small gold eyebrow "Art", a very large light headline such as "Thirty-seven books on art, cinema, photography, design and architecture", and an underlined "Read more" link. The whole block is one link. Hovering zooms the photograph slightly and turns the "Read more" text gold while its underline shrinks away.

## Latest stories grid

Below the featured band, a magazine grid of eight story cards in mixed sizes: larger feature cards and smaller thumbnail cards arranged in staggered columns, not a uniform row of equals. Each card is a placeholder photograph (mostly 3:2, some portrait crops) above a headline in the card-title size; no excerpts, dates or author lines. Fictional headlines in the same register, for example: "Geniuses, millionaires, philanthropists: who were the great collectors?"; "Eighty percent fury: a painter's short, loud life"; "Attribution: ten famous disappointments and triumphs"; "Conquering the future is the artist's only justification"; "Photography is a document, and the photographer is not responsible for it"; "I paint what is, not what is not"; "Not only official art: a history of the underground"; "Building by burning the path behind you". Hovering a card zooms its image and turns the title gold. Centred under the grid is an outlined "Load more" button that fills with gold from the left on hover and turns its text white.

## Biographies

A section head row: the heading "Biographies" on the left and an "All biographies" link on the right, separated from the cards by a hairline. Six biography cards follow in a grid; each has a portrait-format placeholder photograph, a headline naming a fictional or generic figure ("The kindest photographer, whose pictures became classics"), and a small gold "Read more" link under the title. Hover behaviour matches the latest-stories cards, with the "Read more" link darkening to the deeper gold.

## Category index

A simple index row of four large category links, each followed by its article count in muted slate: Biographies 44, Photography 43, Architecture 57, Art 10. Links turn gold on hover. This row sits between hairlines with generous vertical padding and no cards or icons.

## Footer and subscribe panel

The footer is white with a hairline top rule. It carries two plain text social links ("Social" and "Channel", pointing at `.example` addresses), a "© 2026" line, and a short feature blurb headed "Nature's handwriting" with one sentence about a photographer finding every letter of the alphabet on butterfly wings. A subscribe panel invites readers to join the channel: "Subscribe to the channel — more than 24,000 subscribers", a "Show QR code" button that reveals a square QR placeholder box, and a close control. Policy links (Republication rules, Privacy, Cookie use) repeat in small muted type. Contact, if shown, is `hello@northlight.example`.

## §8A Motion Table

Measured by CDP re-capture (1440×900 and 390×844); only rows observed in that capture carry a duration. Anything not observed there is not recorded.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover | Story and biography card titles, "Read more" links and featured-story "Read more" link | Colour transition | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP measured |
| Hover | Card and featured photographs | Transform transition (image zoom inside its clipped frame) | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP measured |
| Hover | "Load more" button, its borders and fill/underline pseudo-elements | Colour, border-colour, transform and width transitions | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP measured |
| Scroll | Fixed header | Transform transition as the header hides and returns | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP measured |
| Hover | Menu label swap lines | Transform transition (label rolls to a duplicate line) | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP measured |
| Open | Subscribe panel and its card | Opacity and transform transitions; card morph | 300ms panel, 500ms card | cubic-bezier(0.22, 1, 0.36, 1) panel, cubic-bezier(0.32, 0.72, 0, 1) card | CDP measured |
| Close / state change | Subscribe panel parts (sheet images, subscriber count, avatar pile) | Opacity fade with visibility transition | 150ms | cubic-bezier(0.32, 0, 0.67, 0) opacity, ease visibility | CDP measured |
| Click | "Show QR code" toggle and QR placeholder | Toggle colour transition; QR opacity and visibility transitions | 300ms | cubic-bezier(0.22, 1, 0.36, 1) colour/opacity, ease visibility | CDP measured |
| Any | Full-screen menu and search overlay, top progress hairline, image-load shimmer, scroll-into-view card rise, subscribe strip slide | Not observed in the CDP capture | not recorded | not recorded | CDP re-capture |

Any motion not listed above is not recorded; do not invent durations for it.

## Responsive

At tablet widths (about 768px and below) the featured story stacks with the photograph above the headline, the latest-stories and biographies grids collapse toward two and then one column, the category index wraps, and the header keeps only burger, wordmark and search visible, with language and channel links moving into the overlay menu. Card titles and the featured headline scale down fluidly with viewport width. On small phones (about 500px and below) gutters shrink to about 20px, cards are full-width with 3:2 or portrait crops preserved, the subscribe panel stacks its text above the QR button, and hover zooms are disabled in favour of plain tap targets. The overlay menu and search remain full-screen at every size.

## What does not exist

No cookie or consent banner. No comments, likes, accounts, paywall, newsletter email form, shop, prices, video player, carousel, pop-up modal other than the menu, search and subscribe panel described above, no dark mode, no sidebar, and no real photographs, logos or social-network branding.

## Build

Build one self-contained page with semantic landmarks (header, nav, main, sections with aria labels, footer), a skip-to-content link, keyboard-focusable menu and search toggles with aria-expanded state, and the placeholder boxes described above. Keep the palette to the seven measured values and the type to the two-weight humanist sans described in §1.

## Verify

Check at 1440×900 and 390×844: header height and overlay menu contents; featured band fills the first viewport with the split layout on desktop and stacks on mobile; eight latest cards in mixed sizes with a centred load-more button; six biography cards; four counted category links; footer with subscribe panel and QR placeholder; hover colour and image-zoom states; no cookie banner anywhere; no real brand names, domains or photographs; reduced-motion disables animation.
