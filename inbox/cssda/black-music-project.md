---
title: Velvet Reel Archive
sourceUrl: https://blackmusicproject.com
siteType: Art, Culture & Media
author: tole
tags: dark-archive, exhibit-cards, performer-grid, genre-cards, orange-accent
---

# Velvet Reel Archive

## Role

You are a front-end developer building a one-page homepage for Velvet Reel Archive, a fictional interactive exhibit celebrating a century of recorded song. The page is a dark, card-led archive: a slim header with a wordmark and a Menu control opening a full-screen overlay, a tall hero panel with an oversized headline, a search field and a trending list, two news cards, then three stacked gallery panels — Exhibits, Performers, and Sounds — each holding a grid of rounded cards, followed by an about panel, a newsletter panel, and a footer. Every name, performer, exhibit, and sentence below is invented. All artwork and photography are labelled placeholder boxes in palette colours; load nothing external and play no audio.

## Goal

One self-contained page that feels like browsing a museum after hours: very dark ground, warm charcoal cards with very round corners, off-white type, one hot orange accent for small labels, and a pale yellow reserved for call-and-response highlights. Condensed uppercase display type carries headlines and menu links; a clean grotesque sans carries body copy. Motion is quiet and measured: cards and buttons ease their background colour on hover, and nothing loops except a loading spinner that is not part of the design. Timings in §8A come only from measured rendered capture; anything else is marked not recorded.

## Rules

- Fictional content only: the archive, performers, exhibits, and copy are invented; outbound links use .example addresses or in-page anchors.
- Media are labelled placeholder boxes with a short caption of what the image would show; never embed external images, video, or audio.
- Do not add any consent or cookie banner, cookie-settings control, chat widget, account area, pricing, or second page.
- Keep the search field and newsletter form presentational: submitting goes nowhere and sends nothing.
- Respect reduced-motion preferences by settling all transitions instantly.

# Replica Specification

## §1 Palette and type

Measured colours, homepage stylesheet only, seven maximum: ground `#141414`, off-white `#f1f1f1`, body grey `#cfcfcf`, card charcoal `#272423`, warmer card brown-grey `#3d3836`, accent orange `#ff6d12`, highlight yellow `#ffe84a`. Hover states lighten cards toward a mid warm grey and buttons toward the body grey; describe any further tints in words rather than adding new hex values. Type: a condensed sans for display headlines, menu links, and card titles, set uppercase with tight line-height around 1.0–1.1; a neutral grotesque sans for paragraphs, labels, and buttons. The hero headline is very large, roughly five times body size on desktop; section headings are roughly three and a half times body size; small orange labels are uppercase at about 14px. Selection colour inverts to off-white ground with very dark text, and the page scrollbar is hidden.

## §2 Header and menu overlay

A slim header sits above the hero with a small wordmark placeholder on the left and a Menu control on the right. Activating Menu opens a fixed full-viewport overlay, initially hidden, listing five oversized condensed uppercase links — Eras, Sounds, Performers, Exhibits, Credits — each about three times body size, followed by a "Find us online" group of social text links, a contact line with a fictional hello@velvetreel.example address, and a pill-shaped Support button. Menu links ease colour and background on hover. The overlay closes back to the header; exact open/close choreography is not recorded, so use a plain fade or none.

## §3 Hero, search, and trending

The hero is a tall rounded panel, minimum height about fifty times body size on desktop, with generous padding, a darkened placeholder backdrop, a small archive label, and the headline "EXPLORE A CENTURY OF RECORDED SONG" in condensed uppercase. Beneath it, a one-sentence standfirst explains that the exhibit celebrates, promotes, and preserves the idea that these songs tell a nation's story. A transparent search field with a thin border and a pill search button sits below the standfirst. A side column lists "Trending Performers" as seven plain text names — invented singers and groups such as Marla Vane, The Coppertones, June Hollis, and Freddie Lark — each a quiet link. Below the hero, a News row holds two cards with placeholder thumbnails and headings announcing upcoming features and a new exhibits wing.

## §4 Exhibits gallery

A large rounded charcoal panel with about three units of padding contains the heading "Exhibits", a short intro line about short-form stories behind famous recordings, and a three-card grid. Each exhibit card is a warmer brown-grey rounded rectangle with a tall placeholder thumbnail (rounded corners, cover-cropped in spirit), a small orange "NEW" pill label where present, a condensed heading, a one-line summary, and an "Explore exhibit" text link with an arrow. Invent three exhibits, for example a forgotten originator of electric guitar, a pop star recording a country album, and a river city that lost its jazz quarter. An "All exhibits" pill button closes the panel. Card background lightens on hover.

## §5 Performers gallery

A second charcoal panel headed "Explore Performers" holds a four-card grid. Each performer card is a dark rounded rectangle with a tall centred placeholder graphic of the act, an orange "NEW" label, a large condensed name at roughly two and a half times body size, a one-line epithet, and an "Explore performer" arrow link. Invent four acts with distinct epithets — kings of a borough sound, pioneers of a psychedelic soul, the most popular rocker of a decade, a famously potent live duo. Cards lighten on hover; an "All performers" pill button sits under the grid.

## §6 Sounds gallery

A third charcoal panel headed "Explore Sounds" repeats the performer-card pattern for four musical styles, each with its own placeholder emblem, "NEW" label, name, one-line definition, and "Explore sound" arrow link: a phenomenon that reshaped popular song, a blend of oral and musical traditions, a fusion of rhythm and gospel singing, and close-harmony vocal groups. Style accent colours may tint each emblem using the palette in words — crimson, teal, amber, violet — without introducing new measured hex values. An "All sounds" pill button closes the panel.

## §7 About, newsletter, and footer

An about panel headed "The team behind the scenes" introduces the fictional archive team in two sentences with an "About us" pill button. A newsletter panel headed "Stay in the know" promises updates when new features launch, with an email field, a pill submit button, and success and error message lines held hidden until submission; a reassurance line promises no boring content. The footer carries social text links, a short sponsorship and tax-deductibility paragraph naming a fictional arts sponsor, a copyright line for Velvet Reel Archive, and a small design-and-development credit. Keep all footer links as .example or in-page anchors.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live observation. Every row below was measured in rendered capture at desktop and mobile widths; unobserved behaviour is not recorded, so leave it settled or plainly faded. Never invent a duration.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Hover | Exhibit card | Background lightens, outline eases | 300ms ease, no delay | Rendered capture, desktop + mobile |
| Hover | Performer / sound card | Background lightens from dark charcoal, outline eases | 300ms ease, no delay | Rendered capture, desktop + mobile |
| Hover | Pill button | Background shifts to body grey | 300ms ease, no delay | Rendered capture, desktop + mobile |
| Hover | Header / menu control | Background, colour, and outline ease | 200ms ease, no delay | Rendered capture, desktop + mobile |
| Hover | Text link | Shadow and outline ease | 200ms ease, no delay | Rendered capture, mobile |
| Hover | Menu social link | Shadow and outline ease | 200ms ease, no delay | Rendered capture, mobile |

No load or scroll entrance, menu open/close choreography, or form-submit motion was recorded in capture; those behaviours are not recorded. A generic loading spinner exists as an artifact; do not reproduce it as a design element.

## Responsive

Measured breakpoints in the homepage stylesheet sit at 991px, 767px, and 479px, with a minimum-width adjustment at 1400px where body type steps up. Below the widest breakpoint the hero panel shortens to about 500px minimum height with tighter padding, gallery panel padding compresses, exhibit thumbnails shorten, and card headings step down. Grids wrap from multi-column rows toward fewer columns and finally a single column on narrow screens; the exact column count at each width was not verified in a rendered pass, so choose sensible wrapping and do not claim pixel fidelity. The menu overlay remains full-viewport at every size, with link size stepping up on larger screens.

## What does not exist

No consent or cookie banner, no cookie-settings control, no audio player, no video, no account or login, no shop or pricing, no comments, no chat widget, no second page, and no real performer photography. The search does not query a catalogue and the newsletter does not send mail.

## Build

Build one self-contained page: header with menu overlay, hero with search and trending list, news row, exhibits panel, performers panel, sounds panel, about panel, newsletter panel, and footer, in that order. Use the seven measured colours, condensed uppercase display type with a grotesque sans for body, very round card corners, and labelled placeholder boxes for every image. Implement hover lightening at the measured durations, a working menu overlay toggle, and presentational forms. Keep everything fictional with .example links.

## Verify

Check that the page reads top to bottom in the specified order at desktop and mobile widths, the menu overlay opens and closes, every card hover eases at about 300ms, no banner or external asset appears, all names and copy are invented, and every duration claimed matches §8A with unrecorded motion left settled or plainly faded.
