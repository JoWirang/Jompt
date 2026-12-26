---
title: The Friday Letterbox — Weekly Interviews With Personal Site Makers
sourceUrl: https://peopleandblogs.com/
siteType: Art, Culture & Media
author: agot
tags: editorial, interviews, serif, halftone, minimal
---

# The Friday Letterbox — Weekly Interviews With Personal Site Makers

## Role

You are a senior front-end engineer and editorial designer rebuilding a small, quiet, text-first interview series as a single self-contained page. You work with semantic HTML, one stylesheet, and no JavaScript at all. Your craft is restraint: a narrow reading column, a printed-paper palette, hard offset shadows, double rules, small caps, and exactly one moving interaction. Every value in this specification is measured; do not round, modernise, or decorate beyond it.

## Goal

Build the home page of The Friday Letterbox, a fictional weekly series in which one personal-site maker each week talks about themselves and the site they keep. The page must feel like a letterpress broadsheet that happens to be a website: a deep navy masthead band with a faint orange halftone dot screen, a cream paper body with an even fainter blue dot screen, an italic introduction card with a hard orange shadow, and a grid of six interview cards that lift by two pixels on hover. A reader should understand the whole offer in ten seconds, pick any card, and leave. Nothing competes with the words.

## Rules

- Fictionalise everything: the brand, every interviewee, every personal-site address, every date, and every line of copy in this specification is invented. Never use a real publication name, a real person, or a real personal domain.
- No JavaScript. The reference page ships none, and neither do you. Disclosure boxes, if you add them on inner pages, are native details elements.
- No web fonts. Use the local serif stack named in section 1 exactly; the design depends on a book serif that is already on the reader's machine.
- No currency symbols and no currency codes anywhere. If a price ever appears, write the amount in words.
- Contact and feed addresses use the reserved example domain, written so the address is never the final token of a sentence; follow it with a word or punctuation that is not a full stop, for example: write to hello@fridayletterbox.example for details.
- Media are labelled placeholder boxes only: a bordered rectangle with a centred caption naming what would sit there. Never hotlink an image.
- Keep the page fully readable with images missing, with forced colours on, in dark scheme, and in print. Print rules are part of the design, not an afterthought.
- Honest caveat: this specification was assembled from the served markup and stylesheet plus a rendered-motion capture in a headless browser; no live interactive browsing session was available, so hover and focus states are measured from code and from the capture, not from a human clicking through. Anything not triggered in the capture is labelled as measured from code.

# Replica Specification

## §1 Palette and type

Light scheme custom properties, exactly as measured:

- Page background #f5efe2, a warm cream.
- Body text #1b2a41, a near-black navy.
- Muted text #5a6578.
- Accent link blue #1f4e8c.
- Orange for underlines, markers, and shadows #ab5516.
- Brighter orange used inside the masthead band #e2711d.
- Masthead band background #1b3a63.
- Masthead band text #f8f1e3.
- Card background #fffaf0.
- Card border #1b2a41.
- Hairline rule colour #c9b99a.

Dark scheme, applied only through a prefers-color-scheme dark media query that redefines the same properties:

- Page background #111a27.
- Body text #ece4d4.
- Muted text #a3adbd.
- Accent #8db8f2.
- Orange #f39a4f, used for both orange roles.
- Band background #0b2340.
- Band text #f3ead9.
- Card background #18243a.
- Card border #71809a.
- Rule #33415a.

The browser chrome theme colour is #1b3a63 in light scheme and #0b2340 in dark scheme, declared with two theme-colour meta elements carrying matching media attributes. The document declares support for both schemes so form controls and scrollbars follow.

Type: the body stack is Charter, then Bitstream Charter, then Iowan Old Style, then Georgia, then the generic serif. Body size is 1.2rem with line height 1.6. Code uses a monospace stack of ui-monospace, SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace at 0.9em, with overflow-wrap anywhere. There are no other families. Headings are the same serif: the page title h1 is 2rem, line height 1.2, margin 0.5rem above and below. Section headings h2 are the body size, normal weight, small caps, letter spacing 0.06em, with a 3px double bottom border in the rule colour and 2.5rem of space above. Sub-headings h3 are 1.25rem, weight 600, italic, accent blue, line height 1.3, 2rem above. The masthead site title is larger than the page title: 2.4rem, line height 1.2, letter spacing 0.02em. Small text sizes: muted meta and footer text 0.95rem; card site line 0.9rem italic; card date 0.8rem small caps with 0.04em tracking.

Layout primitives: every element uses border-box sizing. The reading column wrapper is max-width 40rem, centred with automatic side margins, padded 0 1rem. Images are max-width 100 percent and height auto. A horizontal rule is a 3px double top border in the rule colour with 2rem vertical margins. The body has no margin and a minimum height of the full viewport.

The paper texture: the body background layers a radial-gradient dot screen over the cream. Each dot is the accent colour mixed at 14 percent with transparent, drawn as a 1px solid stop fading to transparent at 1.2px, tiled at 14px by 14px. It must be barely visible, like newsprint. The masthead uses a denser orange screen described in its own section.

Links: accent blue, underlined with a 2px line in orange, offset 0.18em from the baseline. On hover and on keyboard focus-visible, the link text colour becomes orange; the underline does not move or thicken. The global focus-visible style is a 3px solid orange outline with 2px offset. List markers everywhere are orange. Blockquotes get a 3px solid orange left border, 1rem left padding, 1.5rem vertical margins, and italic text.

## §2 Skip link and masthead band

The first element in the body is a skip link reading Skip To Content, pointing at the page title anchor. It is absolutely positioned 1rem from the left and minus 3rem from the top, so it sits off-screen; it has the card background, a 2px solid card-border outline, padding 0.25rem by 0.75rem, and z-index 1. On focus it moves to top 1rem, appearing over the masthead. There is no transition on this move; it snaps.

The masthead is a full-width band in the band background colour with band text, centred, padded 2.25rem above and 1.25rem below, a 6px solid orange bottom border, and 2rem of margin below before the content column begins. Inside the band the orange custom property is locally redefined to the brighter band orange #e2711d in light scheme, so the border, dots, and hover underlines all use the brighter tone while the body keeps the deeper #ab5516.

The halftone inside the band is two layered backgrounds: a linear gradient from transparent at 30 percent to the solid band colour at 85 percent, laid over a radial dot screen of orange mixed at 60 percent, dot stop 1.4px fading at 1.8px, tiled 9px by 9px. The gradient layer is sized 100 percent by 100 percent; the dot layer keeps its 9px tile. The effect is orange dots that are strongest at the top of the band and dissolve into the navy before the navigation row.

Inside the centred 40rem wrapper: the site title as a paragraph at 2.4rem containing one link home, band text colour, no underline, reading The Friday Letterbox. Under it the tagline in italic at 85 percent opacity, margin 0.25rem above and 1rem below, reading: Interesting makers talk about themselves and their sites. Then the main navigation: a flex row, wrapping, centred, gap 0.35rem vertical and 1.25rem horizontal, labelled for assistive technology as Main. Seven links in order: Interviews, Topics, About, Participate, FAQs, Supporters, and Feed. Each link is small caps, letter spacing 0.06em, band text colour, no underline, with a 2px solid transparent bottom border reserved at rest. On hover, on focus-visible, and for the current page, that bottom border becomes orange; nothing else changes and there is no transition, so the underline appears instantly. The Feed link is set in all-small-caps rather than small caps, because its short label would otherwise render larger than its neighbours; keep that detail if your label is an abbreviation.

## §3 Page title and introduction card

The main column is the same 40rem wrapper. It opens with a header containing the h1, id top so the skip link lands here, reading The Friday Letterbox at 2rem. Below it the article body section.

The first paragraph is the introduction card: italic, card background, 2px solid card border, a hard offset shadow of 5px right and 5px down in orange with no blur, padding 0.75rem by 1rem, margin 1.5rem vertical. Fictional copy: The Friday Letterbox is a weekly series where interesting makers talk about themselves and their personal sites. It celebrates the humans behind small corners of the web.

The next paragraph is plain body text explaining the rhythm, with two inline links in the standard link style. Fictional copy: A new interview goes up every Friday, each one with a different maker and a different site. There is no wrong place to start: pick any name below, or browse all the interviews. If you would like to be interviewed yourself, or know someone who should be, head to Participate. The phrases browse all the interviews and Participate are the links.

## §4 Latest interviews card grid

A section heading in the h2 style reads Latest Interviews. Under it, a grid of six interview cards: grid-template-columns repeat(auto-fill, minmax(13rem, 1fr)), gap 1rem, margin 1.5rem above and 2rem below. At the 40rem column width this yields two columns of three rows on desktop. Each card is a single anchor element, flex column, card background, 2px solid card border, padding 0.6rem by 0.8rem, line height 1.3, no underline. Inside, three stacked spans: the maker name in bold body-text colour; the site address in italic 0.9rem accent blue with word-break break-word; and the date as a time element, 0.8rem, small caps, 0.04em tracking, muted colour, carrying a machine-readable datetime attribute.

Six fictional cards, newest first:

1. Mara Venn — maravenne.example — 4 Dec 2026.
2. Tomas Ilo — tomasnotes.example — 27 Nov 2026.
3. June Okafor — junewrites.example — 4 Sep 2026.
4. Felix Ard — felixard.example — 14 Aug 2026.
5. Petra Lind — petralind.example — 7 Aug 2026.
6. Sanna Rye — sannarye.example — 31 Jul 2026.

Dates step backwards irregularly; do not make them evenly spaced, the archive has gaps and the grid should admit it. The card interaction is the only motion on the page and is specified fully in the motion table: on hover or focus-visible the card translates minus 2px on both axes and gains the same hard 5px orange offset shadow as the introduction card, over 150ms. At rest the card has no shadow, so the lift reads as the card picking itself up off the paper toward the top-left while its shadow stays behind at bottom-right. The name, site, and date colours do not change on hover; the anchor inherits colour so the standard orange link hover must be explicitly suppressed on cards.

Under the grid, a plain paragraph link reading All the interviews. Then a closing paragraph: Want to get the latest interviews? followed by a bold sentence Subscribe to the feed, where the word feed is a link. Keep the bold wrapping the whole call to action, not just the link.

## §5 Footer

The footer sits below the main column with a 3px double top border in the rule colour, 3rem margin above, padding 1rem above and 3rem below, centred text, muted colour, 0.95rem. Inside the same 40rem wrapper, two paragraphs.

The first paragraph, with balanced text wrapping, credits the fictional editors: Started by Ana Mirel, maintained by Jonah Quill. The second paragraph is a row of pipe-separated links: Feed with a small inline SVG broadcast icon before the word, then Sitemap, Contact, Privacy, Accessibility, Credits, Colophon, and URL History. The icon is 1em square, filled with the current text colour, decorative and hidden from assistive technology; the link containing it is inline-flex with centred alignment and a 0.3rem gap so the icon and label sit on one line and only the text is underlined. Separators are literal pipe characters with spaces, not borders. Footer links use the standard link style, so they turn orange on hover with the orange underline already present.

## §6 Inner-page components to support

The home page is the deliverable, but the stylesheet carries components for interview and utility pages; implement them so the system is complete and any linked stub page looks right.

Interview image: a figure block, full column width, margin 1.5rem vertical; the image inside is block, full width, 2px solid card border, hard 5px orange offset shadow. In this build it is a labelled placeholder box with the same border and shadow, caption naming the portrait that would sit there.

Contents and disclosure boxes: a native details element with card background, 2px border, hard 5px orange shadow, padding 0.5rem by 1rem, margin 1.5rem vertical. The summary is a pointer cursor, small caps, 0.06em tracking, and its disclosure marker is orange. An ordered list inside has margin 0.5rem above and 0.25rem below, left padding 1.5rem, line height 1.35. A preformatted block inside a disclosure uses the monospace stack at 0.8rem, line height 1.5, pre-wrap, overflow-wrap anywhere. Opening and closing is the browser default snap; no animation is defined and none may be added.

Pager: at the end of an interview, a flex row, wrapping, space-between, gap 0.5rem by 1.5rem, 3px double top border, margin 2.5rem above, padding 1rem above, small caps, 0.06em tracking. The next link is pushed to the right with automatic left margin and right-aligned text. The small label inside each pager link, such as Previous or Next, is muted.

Meta lines: breadcrumb and meta text are muted at 0.95rem. List spacing inside article content: consecutive list items get 0.4rem top margin, and list markers are orange.

## §7 Dark scheme and print

Dark scheme is automatic from the reader's system setting; there is no toggle and no script. Only the custom properties change, to the dark values in section 1. The masthead band deepens to #0b2340, the paper becomes a dark blue-grey #111a27, cards become #18243a with softer #71809a borders, and the orange brightens to #f39a4f so shadows and underlines still read. The halftone dot screens keep their geometry and percentages; because they are mixed from the accent and orange properties, they recolour themselves. Verify the introduction card shadow is still visible against the dark paper and that card dates in muted #a3adbd remain legible on #18243a.

Print: a dedicated print stylesheet redefines every property to black, white, and greys: background and card and band become #ffffff, text and accent and orange and borders become #000000, muted #333333, rule #999999. The body background image is removed, body size drops to 12pt with line height 1.5, and minimum height is released. The masthead loses its background, keeps a 1px solid bottom border, padding 0 above and 0.5rem below, margin 1rem below; the site title shrinks to 1.6rem. Hidden in print: the skip link, the masthead navigation, the footer link row, contents boxes, and the pager. All hard shadows are removed. External links inside article content gain their address in parentheses after the link text at 0.85em, with anywhere wrapping, except links back to the site itself. Headings avoid breaking after themselves; blockquotes, preformatted blocks, and interview images avoid breaking inside.

## §8A Motion Table

This page has exactly one animated behaviour. Everything else is instant by design, and the table says so explicitly so nobody invents entrances, fades, or scroll reveals.

Row 1 — Interview card lift. Trigger: pointer hover over a card, or keyboard focus-visible on a card. Element and property: the card anchor, transform and box-shadow. From: translate(0, 0) with no shadow. To: translate(-2px, -2px) with box-shadow 5px 5px 0 in the orange property. Duration 150ms for both properties, delay 0ms, no stagger. Easing: the CSS default ease keyword, because the transition declaration names only the properties and duration; the rendered capture confirms the computed easing is ease. Scroll behaviour: none; the card does not react to scrolling, entering the viewport, or page load. Source: rendered capture, where hovering cards produced paired transform and box-shadow transition events at 150ms with ease, three cards hovered for six events in total, matching the stylesheet declaration transition: transform 0.15s, box-shadow 0.15s exactly. Library: none, plain CSS transition; the free alternative is the same declaration, no library is needed or permitted. Reduced motion: under prefers-reduced-motion reduce the card transition is removed entirely, so the lift and shadow still apply on hover and focus but snap instantly with no travel.

Row 2 — Everything else is deliberately still. Trigger: page load, scroll, navigation hover, link hover, skip-link focus, disclosure open and close, scheme change. Element and property: masthead, navigation underlines, link colours, skip link position, details boxes, footer. From-to: each state change applies in a single frame with no intermediate values; navigation underlines and link colours swap instantly, the skip link jumps from off-screen to visible, disclosure boxes snap open. Duration 0ms, delay 0ms, easing not applicable. Scroll behaviour: no scroll-linked motion of any kind, no parallax, no reveal-on-scroll, no sticky element. Source: stylesheet measurement; the full stylesheet contains one transition declaration, zero keyframe rules, zero animation declarations outside the reduced-motion removal, and the page contains no script element and no video element. Library: none. Reduced motion: already motionless, so the reduced-motion experience is identical except for row 1 snapping.

## Responsive

One breakpoint only. At max-width 600px the card grid becomes two fixed columns, grid-template-columns 1fr 1fr, with the gap tightening from 1rem to 0.75rem. That is the entire responsive system: the 40rem column already shrinks fluidly with its 1rem side padding, the masthead navigation wraps onto two centred lines, the site title at 2.4rem fits a 360px viewport, and body text stays 1.2rem at every width. There is no hamburger menu, no collapsed navigation, and no horizontal scrolling at any width. The rendered capture at a 390px by 844px mobile viewport confirms no horizontal overflow, scroll width equal to viewport width, the page title computing to 32px, and a total page height of about 1481px. At desktop width the same page is about 1273px tall in a 1440px viewport, so the whole home page is roughly one and a quarter screens. Card dates and site addresses must wrap rather than overflow: the site line uses break-word, and the two-column mobile grid must keep the longest fictional address inside its card.

## What does not exist

No JavaScript, no framework, no build step, no web font, no icon font, no image on the home page, no hero photograph, no logo graphic beyond the typeset title, no search box, no newsletter form, no comment system, no social icons, no share buttons, no cookie banner, no analytics, no dark-mode toggle, no sticky header, no back-to-top button, no pagination on the home page, no category chips, no author avatars, no reading-time labels, no view counts, and no animation beyond the single card lift. If a feature is not named in this specification, it is not on the page.

## Build

Build one HTML file and one CSS file, or a single file with an embedded style block; either is acceptable because the reference separates them but the result must be identical. Semantic landmarks in order: skip link, header masthead with nav, main with its own header and article section, footer. Use a time element with datetime for every card date, an aria-label on the navigation, aria-hidden on the decorative footer icon, and alt text or a caption on any placeholder box. Declare the colour-scheme support and both theme colours in the head, plus a description meta summarising the series in one sentence. Feed discovery links may point at example-domain addresses. Keep the stylesheet organised in the same order as this specification: variables, dark scheme, base, links, headings, masthead, content, cards, disclosure, pager, lists, footer, icons, motion, print. Total CSS should stay near ten kilobytes; if yours is much larger, you have added something that does not exist.

## Verify

Check each item and fix before calling the build done. One: hover a card and confirm it moves exactly 2px up and left while a hard orange shadow appears at 5px offset, both over 150ms, and that keyboard focus produces the identical state. Two: enable reduced motion in the operating system or browser emulation and confirm the card state snaps with no travel. Three: switch the system to dark scheme and confirm every surface recolours from the property table with no leftover cream. Four: print-preview the page and confirm black on white, no navigation, no shadows, and external addresses printed after links. Five: resize to 390px wide and confirm two card columns, wrapped navigation, and no horizontal scrollbar. Six: tab from the top and confirm the skip link appears first, then navigation links show the orange underline and the 3px focus outline. Seven: search the finished files for any real publication name, real person, real domain, currency symbol, or script element; all must be absent. Eight: confirm the halftone dots are visible on close inspection but never compete with text at reading distance, in both schemes.
