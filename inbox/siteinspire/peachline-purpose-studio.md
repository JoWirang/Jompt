---
title: Peachline — Creative Work for a Kinder Coast
sourceUrl: https://niceandserious.com/
siteType: Agency & Studio
author: tole
tags: agency, purpose, bold-type, portfolio, peach
---

# Peachline — Creative Work for a Kinder Coast

## Role

You are a front-end developer and brand designer building a single-page homepage for Peachline, a fictional independent creative studio that makes campaigns, identities, films, and digital products for charities, cultural institutions, and climate-minded companies. The page is a bold, poster-like portfolio: a near-black opening stage with enormous condensed lettering, a sequence of seven large project previews, a wall of fifteen client marks, and a near-black footer that turns contact details into oversized type. Build it as one self-contained page with a fixed header, a full-screen blue navigation overlay, and no other routes. Everything named on the page — the studio, its clients, its projects, its people, its address, and its figures — is invented; keep the shapes and relative magnitudes, never present them as real.

## Goal

Recreate the structure, pacing, and interaction model of a purpose-led agency homepage whose argument is made mostly through scale. A visitor should grasp three things within one scroll: the studio believes creative work should improve public life, it has done that work for recognisable kinds of organisations, and starting a conversation is one obvious tap away. The hero states the belief in type so large it behaves like architecture. The project sequence proves it with alternating image-led cards. The client wall adds quiet credibility in a grid of wordmarks. The footer closes with four plain questions — follow, talk, join, visit — each answered in a few lines. Motion is restrained and mechanical: underlines sweep, arrows slide through their masks, cards nudge, and the header drops in. Nothing loops for decoration, nothing autoplays with sound, and every animated state must also make sense as a still frame.

## Rules

- One page only. No routing, no accounts, no checkout, no search, no blog index, no case-study subpages; project cards are links to placeholder destinations.
- All links and contact addresses use the `.example` suffix, for example `hello@peachline.example` and `https://peachline.example/work`. Never link to a real service, map, or social network.
- Media are labelled placeholder boxes with descriptive captions, not hot-linked photographs or logos. Client marks are typeset fictional wordmarks inside placeholder cells.
- Do not add a consent banner, a newsletter modal, a chat widget, a paywall, an entry gate, or a preloader curtain. None of these belong on the page.
- Keep the visual language flat and poster-like: near-black, white, one soft peach, one saturated blue. No gradients as decoration, no drop shadows, no glassmorphism, no rounded card chrome beyond the small radii specified below.
- Type does the decorating. If a section feels empty, enlarge the type or the whitespace; do not add icons, badges, or stock illustration to fill it.
- Every interactive element needs a visible focus state that does not rely on colour alone: a thick underline sweep or a solid outline offset from the element.
- Respect reduced-motion preferences by removing underline sweeps, arrow slides, card nudges, and the header drop-in entirely under that setting, leaving instant state changes.
- Body copy stays short. Headings carry the argument; paragraphs explain in two or three sentences at most.
- Numbers, where they appear, are invented and modest: team size, founding year, project counts. Never imply real awards, rankings, or client results.

## Replica Specification

## §1 Palette and type

Use exactly these measured colours and no others:

- Ink, hero ground, and footer ground: `#191919`
- Page ground, header ground, and text on dark grounds: `#fff`
- Soft peach for hero lettering accents, hover fills, and warm section washes: `#feaa90`
- Saturated blue for the navigation overlay and link accents: `#123dbd`
- Deep blue for pressed states and small print on peach: `#039`
- Pale peach tint for card hover washes and selection backgrounds: `#ffbaa3`
- Palest peach wash for the client-wall ground: `#ffebe6`

Type pairs two voices. Display lettering is a bold condensed grotesque — tall, tight, uppercase, with almost no letterspacing — used for the hero statement, project titles, section headings, and footer questions. Supporting text is a friendly geometric-humanist sans with open apertures, generous x-height, and slight letterspacing around 0.05em, used for navigation, summaries, captions, and footer details. Body text sits near 1.125rem with a 1.2 line height. Navigation and footer detail text sits near 1.5rem. Project titles step through roughly 2.75rem and 3.75rem depending on viewport width. Section headings reach about 3.75rem. The hero statement is the largest element on the page, scaling through about 5.625rem and 8.75rem toward 9.375rem on wide screens, with a line height near 0.95 so stacked lines lock together like a poster. A rare oversized footer or overlay word may reach about 15rem, cropped by its container rather than shrinking to fit. Small print sits near 0.875rem. Corner radii are nearly absent: 0.125rem on small controls and image corners, 0.625rem on the largest placeholder frames, and 50% only on circular arrow buttons and avatar-style placeholders. Borders, where used, are chunky: the header carries a 0.375rem solid bottom rule, and section dividers use 3px rules that participate in the underline-sweep motion described later.

## Fixed header

A fixed bar spans the top of the viewport, above all other content. On first load it is transparent over the near-black hero, with the studio wordmark on the left in white condensed capitals and, on the right, a contact link and a menu button, also in white. The wordmark is a placeholder box roughly 2rem tall carrying the fictional name in display type; it links back to the top of the page. Once the visitor scrolls past the hero threshold, the bar becomes solid white with ink text and a 0.375rem solid ink bottom border, arriving with the short drop-in motion recorded in the motion table. Scrolling back to the top restores the transparent dark variant. The transition between variants is a background-colour change, not a fade of the whole bar, so the wordmark never disappears mid-scroll. The menu button is a text button labelled "Menu" with a small two-line glyph; when the overlay is open it reads "Close" and its colours invert to white on blue. The contact link sits beside it and is hidden on narrow screens, where only the wordmark and menu button remain. Header padding is about 1rem on small screens and grows toward 2rem horizontally on wide screens. The header must never overlap the hero statement: the hero carries enough top padding to clear it at every breakpoint.

## Full-screen navigation overlay

Activating the menu button opens a fixed overlay that fills the viewport with the saturated blue ground. Content is anchored to the bottom of the screen rather than centred: a column of very large condensed links — Work, Studio, Journal, Careers, Contact — stacked with tight line height, left-aligned, in white, each roughly 3.75rem on small screens and larger on wide ones. Beneath the internal links sits a quieter row of external destinations — two fictional social profiles and a fictional newsletter — at about 1.5rem, separated by generous spacing. Each large link carries the signature underline sweep on hover and focus: a 3px rule grows across the word from left to right, then a second phase settles it, exactly as timed in the motion table. The overlay itself appears without a slide or curtain; if any entrance is used it must be the measured short fade of its links, not an invented panel animation. While the overlay is open, page scrolling is locked, focus is trapped inside it, the Escape key closes it, and closing returns focus to the menu button. The overlay is hidden from assistive technology when closed and announced as a dialog when open. On narrow screens the large links remain large — this is a poster, not a compact list — and the external row wraps onto two lines rather than shrinking below legibility.

## Hero statement

The page opens on a near-black stage with top padding near 5.8rem so the fixed header floats over darkness. The centrepiece is a stacked condensed statement in white and peach, three to four lines, each line a short phrase, for example "CREATIVE WORK / FOR A KINDER / COASTLINE" with the final line in peach. The lettering is uppercase, left-aligned, and set so large that the longest line nearly touches both viewport edges on desktop. A large decorative letterform or arrow glyph, drawn as inline vector shapes in peach, may sit behind or beside the statement at low contrast; it is hidden from assistive technology and never carries information. Beneath the statement, a single supporting sentence in the humanist sans at about 1.5rem explains the studio in plain words: an invented line about helping charities and cultural teams say difficult things clearly. Beside or below that sentence sits one obvious action, a text link with a sliding arrow labelled "See the work", scrolling to the project sequence. The hero occupies roughly the first viewport but must not force a full-height lock: on short screens the statement simply continues and the first project card peeks in at the bottom edge, inviting the scroll. No photograph, video, carousel, or rotating word belongs in the hero; the type is the image.

## Intro statement band

Directly under the hero, on white, sits a short manifesto band. A condensed heading of two lines states the studio's filter for taking work, for example "WE ONLY MAKE / THINGS THAT HELP". Two short paragraphs follow in a column no wider than about 42rem: the first names the kinds of clients served, the second names what the studio refuses, in equally plain language. A small row of three invented figures — founding year, team size, projects shipped — sits under the paragraphs in condensed numerals with humanist labels, separated by hairline rules. This band is deliberately quiet after the hero's scale: white ground, ink text, one peach underline sweep on the single inline link to the studio page placeholder. Vertical padding is generous, around 6rem on desktop and 3rem on small screens, matching the page's measured rhythm of large section spacing.

## Project sequence

Seven project previews form the body of the page, presented as a single column of large cards with wide gaps rather than a dense grid. Each card is one large link containing three parts: a placeholder image frame with a descriptive caption, a condensed project title, and a one-sentence summary with a "Read the story" affordance and sliding arrow. Cards alternate their internal rhythm: some place the image full-width with title below, others offset the image to one side with the title overlapping its lower edge, so scrolling feels like turning poster pages rather than scanning a catalogue. Image frames use a landscape ratio near 16 by 10, the small 0.125rem corner radius, and a pale peach or blue placeholder fill with a centred label naming the fictional scene, for example "Placeholder: harbour festival key visual". Client names are fictional and varied in kind: a coastal trust, a children's publisher, a fair-trade cooperative, a city museum, a health charity, a public broadcaster, and a river-cleanup alliance. Each summary is one sentence naming the problem and the form of the answer — identity, campaign, film, or digital product — without invented metrics or awards. On hover or focus, the whole card nudges by a few pixels and the arrow slides through its mask while the title underline sweeps; the image placeholder itself does not zoom, because scale changes are reserved for type. A final eighth card, text-only on the peach ground, asks "Want the full archive?" and links to the work index placeholder, closing the sequence with an invitation rather than another image.

## Client wall

After the projects, a palest-peach band holds the client wall. A condensed heading reads "SOME OF THE TEAMS WE HELP" at section-heading scale, left-aligned. Below it, fifteen fictional client wordmarks sit in a grid: five columns on wide screens, three on medium, two on narrow, each cell a placeholder box of equal height with the invented name typeset in a neutral sans at about 1.125rem, centred, in ink at reduced emphasis. The wordmarks are text, not images, so they stay crisp and honest as placeholders. Cells have no borders or shadows; whitespace and the tinted ground separate them. As the wall scrolls into view, cells may settle in with the short measured fade recorded in the motion table, staggered lightly by column, but the wall must be fully legible if that motion never runs. No logos link anywhere; the wall is evidence, not navigation. A single line under the grid invites similar organisations to write to the studio, with the email address as a swept-underline link.

## Studio note and journal teaser

A white band follows with two columns on desktop and one stacked column on small screens. The left column is a studio note: a condensed heading, two short paragraphs about how the fictional team works — small senior teams, plain language, prototypes early — and a link labelled "More about the studio". The right column is a journal teaser listing three fictional article titles with dates and reading times, each row separated by a 3px rule, each title carrying the underline sweep on hover. Article titles are invented and practical, about accessible colour, honest fundraising copy, and designing for low-bandwidth readers. Dates use a plain day-month-year format and reading times stay under eight minutes. This band keeps the page from being only a portfolio: it shows a point of view in words, at reading size, after the poster sections. Padding matches the manifesto band so the page rhythm stays even.

## Marquee invitation strip

Between the studio band and the closing invitation sits a full-width marquee strip: one large link whose repeated condensed phrase, for example "START A PROJECT — START A PROJECT —", travels horizontally across a peach ground in ink lettering. The strip is a single link with one accessible name, not a row of repeated links, and the repeated phrases after the first are hidden from assistive technology. On hover or focus its ground shifts toward the pale peach tint with the recorded background-colour timing, and the travelling text pauses so the invitation can be read and targeted. Under reduced-motion preferences the text stands still, showing one complete phrase. The strip's height is roughly one display line plus padding, and its edges crop the phrase cleanly rather than wrapping it.

## Contact call to action

Before the footer, a saturated-blue band carries one enormous condensed question, for example "GOT A GOOD / PROBLEM?" in white, with the second line optionally outlined rather than filled. Beneath it, a single line of humanist text invites a short email describing the problem, and the studio address appears as a very large swept-underline link, sized to wrap gracefully rather than overflow on narrow screens. A circular arrow button, white ring with a sliding arrow inside, sits beside the address as a second, purely visual route to the same destination; it shares the link's accessible name so screen readers hear one clear action. The band's padding is the largest on the page, around 7.5rem vertically on desktop, giving the question room to feel like a poster pasted over the footer seam. No form fields belong here; the invitation is to write an email, and the page must not pretend to accept submissions.

## Footer

The footer is near-black with white text and a top padding near 4rem on small screens growing toward 7.5rem on wide ones. Inside, four columns answer four condensed headings: "FOLLOW US", "TALK TO US", "WORK FOR US", and "FIND US". The follow column lists two fictional social profiles with sliding-arrow external links. The talk column gives the studio email and a fictional phone number in a clearly invented range. The work column names one invented open role and links to the careers placeholder. The find column gives a fictional street address in an invented coastal town, two or three lines, with no map embed. Under the columns, a bottom row carries the copyright line with the fictional studio name and year, a privacy placeholder link, and a "Back to top" link with an upward arrow. On narrow screens the columns stack in the same order, headings stay large, and detail text stays near 1.125rem so nothing becomes fine print. The footer ground may invert to white with ink text when a contact state is active in the original interaction model; in this single page, keep the dark variant only, and do not build a contact page to trigger the inversion.

## §8A Motion Table

Only measured motion is listed. Durations and easings below come from rendered capture where available, otherwise from the page's own stylesheet values; anything not observed is not recorded and must not be invented during the build.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Scroll past hero | Fixed header | Drops in from above the viewport edge while switching to the white variant | 200ms | linear |
| Scroll either direction | Page background | Background colour crossfades between dark and light states | 200ms | linear |
| Hover or focus | Navigation and footer links | 3px underline sweeps across the word in two phases | 800ms | cubic-bezier(0.5, -0.05, 0, 1) |
| Hover or focus | External-link arrow, entering copy | Arrow slides into its mask while fading in | 500ms transform, 250ms opacity | linear |
| Hover or focus | External-link arrow, leaving copy | Arrow slides out of its mask while fading out | 500ms transform, 250ms opacity | linear |
| Hover or focus | Project card | Whole card nudges a few pixels | 200ms | ease |
| Hover or focus | Project image frame | Image frame shifts within the card | 200ms | cubic-bezier(0.5, -0.05, 0, 1) |
| Hover or focus | Marquee strip | Ground colour shifts toward the pale tint | 200ms | cubic-bezier(0.5, -0.05, 0, 1) |
| Hover or focus | Navigation contact button | Text colour shifts | 200ms | ease |
| Menu button state change | Burger glyph lines | Upper and lower lines transform toward the close glyph | 200ms | ease |
| Hover or focus | Buttons and small controls | Background colour shifts to the peach or blue state | 200ms | cubic-bezier(0.5, -0.05, 0, 1) |
| Hover or focus | Icon fills | Fill colour shifts | 100ms | linear |
| Press | Small controls | Background colour snaps to the pressed state | 100ms | linear |
| Menu open or close | Overlay links | Short opacity settle as the overlay appears | 50ms | linear |
| Scroll into view | Client-wall cells and section rules | Rule scales horizontally from its left origin | 1000ms | linear |
| Hover or focus | Large text links | Transform and background colour change together | 250ms | linear |

Consent, loader, preloader, spinner, skeleton, and progress artefacts, if any were present during observation, are excluded from this table and from the build. Zero-duration no-ops are likewise excluded. Autoplay, looping decoration, parallax, and scroll-jacking were not recorded; do not add them.

## Responsive

Both a wide desktop viewport and a narrow phone viewport were observed for this specification, so the two ends of the range are evidenced; intermediate widths follow the measured breakpoints below rather than direct observation.

The layout is built mobile-first around measured breakpoints near 26.25rem, 34.375rem, 48rem, 60rem, 75rem, and 90rem. Below 48rem the header shows only the wordmark and menu button, the hero statement stacks at its smallest display size, project cards are single-column with full-width image frames, the client wall uses two columns, the studio and journal columns stack, and the footer columns stack in order. Between 48rem and 60rem the client wall moves to three columns, project titles step up, and section padding grows from about 3rem toward 6rem. At 60rem and above the contact link joins the header, alternating project-card offsets appear, the client wall reaches five columns, the studio and journal band becomes two columns, and the footer becomes four columns. At 75rem and above the hero statement reaches its largest sizes and horizontal page padding widens so type can approach the viewport edges without touching them. The navigation overlay keeps bottom-anchored oversized links at every width; only their size steps down on narrow screens. Nothing essential is hidden on small screens except the header contact link, which remains reachable in the overlay and footer. Touch targets for menu, contact, arrows, and footer links stay at least 44px tall. Horizontal scrolling must never occur: oversized words are cropped by their containers, and long email addresses wrap or shrink rather than pushing the layout wider than the viewport.

## What does not exist

- No case-study pages, work index, journal index, or article pages; every card and teaser is a placeholder link.
- No contact form, newsletter signup, search, account system, or checkout.
- No real client logos, photographs, films, maps, or social feeds; all media are labelled placeholder boxes and typeset fictional wordmarks.
- No consent banner, entry gate, preloader, chat widget, or pop-up of any kind.
- No carousel, rotating hero word, autoplay video, parallax scene, or scroll-jacking sequence.
- No awards strip, press logos, testimonial slider, or invented performance statistics.
- No dark-mode toggle; the dark and light grounds are fixed sections of one page.
- No pricing table or service packages; the studio sells conversations, not tiers.

## Build

Build one self-contained page with semantic landmarks: header, navigation overlay as a dialog, main with labelled sections, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; do not introduce additional hex values for hover states, borders, or placeholders — derive emphasis from the listed colours, opacity, and the pale tints already specified. Set display type in a bold condensed grotesque stack and supporting text in a humanist sans stack, both from system or locally available families; do not hot-link font files. Implement the header state change with a scroll listener or intersection observer on the hero, toggling one class that swaps colours and plays the recorded drop-in. Implement the overlay with a real button, focus trap, Escape handling, scroll lock, and focus return. Implement underline sweeps with layered background sizing so the two-phase 800ms sweep matches the table, and arrow slides with duplicated arrow glyphs inside overflow-hidden masks. Project cards are single links with descriptive accessible names combining client and project. Placeholder frames carry visible captions and appropriate roles so their meaning survives without images. Keep JavaScript small and progressive: with scripting disabled, the header stays in its dark variant, the overlay links are reachable as a plain list, and all content remains readable in order.

## Verify

Check the finished page at a narrow phone width and a wide desktop width. Confirm the hero statement nearly touches the edges without causing horizontal scroll, the header swaps variants once the hero is passed and swaps back at the top, and the menu overlay opens bottom-anchored on blue, traps focus, closes on Escape, and returns focus to the menu button. Hover and keyboard-focus every link type and confirm the underline sweep, arrow slide, and card nudge match the motion table durations, then enable reduced-motion and confirm those movements disappear while states remain visible. Count seven project cards, fifteen client cells, three journal rows, and four footer columns. Confirm every link and address uses the `.example` suffix, every media area is a labelled placeholder, no consent banner or modal appears, and no colour outside the seven specified values is used. Finally, read the page top to bottom with images and scripting disabled and confirm the argument — belief, proof, credibility, invitation — still makes sense as plain text.
