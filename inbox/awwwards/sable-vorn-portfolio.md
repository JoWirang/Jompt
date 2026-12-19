---
title: Sable Vorn Art Direction Portfolio
sourceUrl: https://zenobasi.com
siteType: Portfolio
author: tole
tags: portfolio, art-direction, chrome-type, dark, minimal
---

# Sable Vorn Art Direction Portfolio

## Role

You are a front-end developer building a two-view portfolio for Sable Vorn, a fictional independent art director. The first view is a single fixed full-screen hero and nothing else: a black, grainy ground with a soft grey smoky wash, an enormous silver three-dimensional spiky logotype reading "SABLE VORN" centred in the frame, a spare top bar, and three small text blocks pinned along the bottom edge. There is no scrollable content on this view at all. A small white rounded menu card can appear at the top-left. The second view is a long black About page: a heading, six introductory sentences arranged as a large circular ring of text flanked by repeated edge labels, a deliberately blurred portrait, two capability lists, a short biography, a recognition list, a selected-clients list, and a quiet footer. Build exactly this and nothing more: no project grid, no case-study pages, no testimonial strip, no newsletter form, no social row, and no contact form.

## Goal

One self-contained build whose first viewport feels like a poster in a dark room: near-total blackness, a breath of grey smoke, and a chrome logotype with sharp, sculptural letterforms doing all of the talking while the surrounding labels stay small, calm, and widely spaced. The About view then slows the visitor down with typography as the main event — a ring of sentences to read around, long capitalised lists, and a portrait that is blurred on purpose, as if seen through frosted glass. Every image is a labelled placeholder panel; load nothing external, embed no video, and play no audio. Where the reference behaviour could not be measured, this prompt says so plainly and asks for a still, settled state rather than an invented effect.

## Rules

- Use only the fictional name, copy, client names, recognition names, and contact details written in this prompt. Do not substitute real brands, real people, real awards, or real addresses.
- Keep colour to the three measured hex values listed in the palette section. Every other tone — the chrome silver, the smoky grey, the portrait greys — is described in words and mixed from those three values only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Only one timing was ever measured or rendered: a 350 ms colour ease on the menu toggle. Everything else is marked not recorded and must stay still or change state plainly, with no invented duration, easing, or keyframes.
- Respect reduced-motion preferences: with reduced motion requested, the menu card and the About view simply appear in their settled states, the smoky wash is static, and nothing drifts, fades, or parallaxes.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@sable-vorn.example.
- Placeholder panels carry a short visible label naming what belongs there, for example "Placeholder: blurred portrait behind frosted glass".
- No banner, popup, newsletter prompt, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Do not build an awards badge tab on the right edge of the hero; no such tab belongs to this design.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values:

- Pure black #000: the hero ground, the About page ground, and the footer ground.
- Soft near-black #0c0c0c: the slightly lifted dark tone behind panels and the deepest part of the smoky wash, so large black areas do not read as one flat void.
- Pure white #fff: all primary text on black, and the fill of the small menu card, whose own text is black.

Only three values were measured, so only three are listed; do not pad the palette. The logotype is a silver chrome described in words: bright metallic highlights on the upper faces of the letterforms, mid-grey flanks, and near-black shadowed facets, mixed from the white, the near-black, and the black above. The smoky wash is a soft mid-grey haze, lightest behind and below the logotype and dissolving into black at the edges, again mixed from the three measured values. The portrait panel is a dark grey field with a lighter grey blurred inner shape. Secondary text, hairlines, and the grain are all greys described in words and mixed from the same three values.

Typography by character only, never by name. Navigation, labels, lists, and footer text are a small plain neutral sans, mostly in capitals, with calm letter spacing and generous line height; think quiet gallery caption rather than interface chrome. The logotype is the opposite pole: huge, bold, spiky three-dimensional display lettering with sharp serifs or thorn-like terminals, a chrome finish, and enough presence to fill the middle of the viewport width. The About heading is the same plain sans at a modest size, sentence case, unadorned. The circular ring text is small capitals following a circular path. Corners are gently rounded on the menu card and square everywhere else. No icon font is used; the only symbols are the copyright sign in the footer and the slashes in one standfirst line.

## Top bar

A slim bar spans the top of the hero with three items and nothing else. At the left, the word "MENU" in small white capitals; at the centre, "SABLE VORN" in the same small capitals; at the right, "INQUIRE" in small white capitals. The bar sits over the black ground with comfortable padding from the edges, and the centre wordmark is optically centred regardless of the side labels. "MENU" is a real button that opens the menu card described below and reports its expanded state to assistive technology. "INQUIRE" is a link to the footer contact address. Neither label showed a visible change on hover in the reference, so keep both visually unchanged on hover and focus apart from a clear focus outline for keyboard users; the single measured colour ease on the menu toggle is recorded in the motion table and may be applied to that button's colour, but do not invent a hover colour for it. On narrow screens the three items stay on one line, shrinking their spacing rather than wrapping or overlapping; exact small-screen spacing was not recorded.

## Hero

The hero fills the first viewport exactly and the page does not scroll: the rendered capture confirmed a page height equal to the viewport height on both a desktop and a mobile viewport, so build this view as a fixed full-screen composition with no content below the fold. The ground is black with a fine grain over it and a soft grey smoky wash drifting behind the centre of the frame. The grain is subtle texture, never a vignette, and it must not reduce the legibility of the small labels. Centred in the frame sits the logotype "SABLE VORN" in enormous spiky chrome three-dimensional lettering, silver described in words, wide enough to dominate the composition while leaving black breathing room on every side. If true three-dimensional lettering is out of scope, build it as very large bold display text with a chrome gradient mixed from the measured values and a visible label reading "Placeholder: spiky chrome 3D logotype", keeping the same size, position, and silhouette of sharp terminals as closely as plain type allows.

Three small text blocks are pinned along the bottom edge, all in small white capitals. Bottom-left, two stacked lines: "ART DIRECTION" over "VISUAL IDENTITY". Bottom-centre, a single line: "FOLIO NO. 01". Bottom-right, a single line: "ACCEPTING BRIEFS FOR S/S 2027". These blocks align to a shared baseline near the bottom padding and never collide with the logotype. Whether the smoky wash slowly shifts, and whether the logotype parallaxes with pointer movement, could not be confirmed: no rendered animation, no stylesheet rule, and no script timing was recorded for either, so build the wash as a static haze and the logotype as still. Do not invent a drift period or a parallax distance. Under reduced motion the hero is simply present in this settled state.

## Menu card

Activating "MENU" opens a small white rounded card at the top-left of the hero, below or over the top bar's left corner, with black text. The card contains, stacked vertically with generous line spacing: a "CLOSE" control at the top, then four links in sentence case — "Index", "Work", "About", and "Inquire". "Index" returns to the hero view, "About" leads to the About view below, "Inquire" leads to the footer contact address, and "Work" is a labelled link only, because no work index belongs to this build; point it at an in-page anchor and do not invent a gallery behind it. The card's appearance in the reference was quick, but no duration or easing was measured or rendered for it, so it must appear as a plain state change with no invented timing. The same applies to its disappearance. Hover effects on the card links were not recorded; keep the links visually unchanged on hover apart from a keyboard focus outline. The card traps focus while open, closes on Escape and on "CLOSE", and returns focus to the "MENU" button. On narrow screens the card stays anchored top-left and must not cover the whole viewport; its exact small-screen width was not recorded.

## About — heading and circular text ring

The About view is a long black page with white text. It opens with the heading "Sable Vorn, Art Director" in modest sentence-case sans. Below the heading, six introductory sentences are arranged as a large circular ring of small capitalised text, reading around the circle, with "ART DIRECTION" repeated down the left edge of the composition and "VISUAL IDENTITY" repeated down the right edge as vertical edge labels. The six fictional sentences, in order, are:

1. "SABLE VORN IS AN ART DIRECTOR BUILDING VISUAL WORLDS THAT OUTLAST THE BRIEF"
2. "SHAPING IDENTITIES, CAMPAIGNS AND EXPERIENCES FOR BRANDS THAT REFUSE TO BLEND IN"
3. "WORKING ACROSS IMAGE, TYPE, MOTION AND SPACE TO BUILD SYSTEMS THAT FEEL INEVITABLE, NOT DECORATED"
4. "LEADING CREATIVE DIRECTION FROM FIRST PITCH TO FINAL PIXEL, FOR CLIENTS WHO CARE ABOUT TASTE AS MUCH AS RESULTS"
5. "NOT INTERESTED IN FOLLOWING TRENDS OR PLAYING IT SAFE, INTERESTED IN FINDING THE ONE IDEA THAT MAKES EVERYTHING ELSE CLICK"
6. "PARTNERING WITH FASHION HOUSES, CULTURAL PLATFORMS, INDEPENDENT LABELS AND FORWARD THINKING STARTUPS WORLDWIDE"

The exact repetition pattern of the ring — how the sentences repeat around the top and bottom of the circle — was not pinned down, so set the six sentences once around the ring as a disclosed build choice and keep the ring static: no rotation, no scroll-linked turning, and no invented period. The ring must remain readable, or at minimum present the same six sentences as ordinary text for assistive technology and for narrow screens where a full circle would shrink the type below legibility. Moving from the hero to this view in the reference passed through a black screen before the About text appeared, but no duration or easing was measured or rendered for that page change, so in this build the view simply replaces the hero, or follows it as a clearly separated region, with no invented transition timing and no black interstitial under reduced motion.

## About — standfirst and portrait

Below the ring, two standfirst lines in small white capitals: "WORKING INDEPENDENTLY SINCE 2019" and "IMAGE / IDENTITY / CAMPAIGN". Then the portrait: a grey panel, blurred by design, labelled "Placeholder: blurred portrait behind frosted glass". The blur is the point — a soft, indistinct human presence behind a frosted surface, with no facial detail, no photograph, and no external asset. Build it as a dark grey panel with a lighter grey inner shape under a static blur, mixed from the measured values, and keep it still; no hover-to-sharpen effect was recorded, so do not add one. The portrait's exact proportions were not recorded; give it a calm portrait orientation and generous black space around it.

## About — creative scope and verticals

Two lists follow, each headed by a small capitalised title and set as a single column of small white capitals with even line spacing and no bullets, icons, numbers, or dividing rules beyond whitespace.

"CREATIVE SCOPE" carries eleven items, in order: "ART DIRECTION", "BRAND IDENTITY", "CAMPAIGN DESIGN", "VISUAL STRATEGY", "TYPOGRAPHY", "EDITORIAL DESIGN", "PHOTOGRAPHY DIRECTION", "MOTION", "PACKAGING", "SET DESIGN", and "PRINT".

"VERTICALS" carries nine items, in order: "FASHION", "BEAUTY & FRAGRANCE", "MUSIC & CULTURE", "HOSPITALITY", "LUXURY", "ARCHITECTURE", "INDEPENDENT PUBLISHING", "FOOD & BEVERAGE", and "FILM".

Neither list showed a recorded entrance, hover, or scroll effect, so both render settled and still. Do not add counts, percentages, skill bars, or descriptions to any item.

## About — biography

A single short paragraph in regular sans, white on black, at a comfortable reading size and measure: "Art director and visual strategist with a decade of experience leading brand identity, campaign direction and editorial projects. Sable works closely with founders, creative teams and agencies to develop visual languages that are distinctive, consistent and built to last. Based globally, working by introduction and referral." Nothing else belongs in this section: no pull quote, no statistics row, no timeline, and no second paragraph.

## About — recognition

A list headed "RECOGNITION" with sixteen items in small white capitals, single column, no years, no links, and no logos. The fictional items, in order, are: "NORTHLIGHT DESIGN PRIZE", "HARBOUR CREATIVE AWARD", "ATELIER GRAPHIC HONOUR", "TYPE CIRCLE COMMENDATION", "OPEN STUDIO GOLD MARK", "PAPER & INK SELECTION", "CONTINENTAL DESIGN LIST", "BRAND CRAFT AWARD", "ANNUAL OF VISUAL IDENTITY", "SILVER FRAME HONOUR", "EDITORIAL EXCELLENCE MARK", "CITY OF PRINT SELECTION", "NEW VOICES FEATURE", "CREATIVE GUILD SILVER", "COMMUNICATION CRAFT ANNUAL", and "MERIT OF THE DESIGN COURT". Keep the list still and settled; no entrance or hover behaviour was recorded for it.

## About — selected clients

A list headed "SELECTED CLIENTS" with twenty-two items in small white capitals, single column, no logos and no links. The fictional items, in order, are: "MAISON VELOUR", "TERRA NOVA STUDIO", "SOLENNE", "THE QUIET JOURNAL", "GRUNWALD ATELIER", "CAFE LUMIERE", "OKA FRAGRANCE", "HAVEN STUDIOS", "NORDLYS HOSPITALITY", "PELLE GOODS", "CANAL WORKS", "UMBER & OAK", "VOLTA SOUND", "SERA BOTANICALS", "WESTERLUND", "THE PASSAGE HOUSE", "MARO SWIMWEAR", "BRASSERIE LION", "TAKT SPACES", "SELVA REVIEW", "OBJECT & FORM", and "VORN STUDIO". As with the other lists, no motion was recorded; render it settled.

## About — footer

The footer closes the About view on the same black ground, in small white capitals, arranged as a quiet row or stacked block with generous spacing: "SABLE VORN ©2026", "ALL RIGHTS RESERVED", "SAY HELLO", the address hello@sable-vorn.example as a mail link, "SITE BY", and the fictional credit "STUDIO FENWICK" as plain text. No address block, no social row, no sitemap, no form, and no back-to-top control belongs here. Footer hover behaviour was not recorded; keep every item visually unchanged on hover apart from a keyboard focus outline on the mail link.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The rendered capture of the homepage at desktop 1440 by 900 and mobile 390 by 844 recorded exactly one started animation on each viewport — the menu toggle colour transition at 350 ms with ease — and no running web animations at load, after scrolling, or at the end of the pass, on either viewport. That confirms the single measured stylesheet rule and confirms that nothing else on the homepage animates in a way the capture could observe: no grain loop, no smoke drift, no logotype entrance, and no hover animation was rendered. The About view was not part of the rendered capture, so its motion is not recorded beyond the original observation notes. Anything marked not recorded must stay still or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| State change | Menu toggle ("MENU" button) | Colour transition on the toggle label; no visible hover change was observed, so no hover colour is specified | 350 ms | ease |
| Click | Menu card | Small white rounded card appears at the top-left; observed as quick, under half a second by eye | not recorded | not recorded |
| Click | Page change to About | Screen goes black, then the About text appears; observed as slow, a few seconds by eye | not recorded | not recorded |
| Auto | Smoky background wash | Wash appeared to shift very slightly between views; unconfirmed as animation | not recorded | not recorded |
| Pointer move | Logotype | Whether the chrome logotype parallaxes with the pointer was not verified; no rendered animation was recorded | not recorded | not recorded |
| Hover | Menu card links | Whether "Index", "Work", "About", and "Inquire" change on hover was not recorded | not recorded | not recorded |
| Hover | "MENU" and "INQUIRE" labels | No visible change seen on hover, and no hover animation was rendered in capture | not recorded | not recorded |
| Load | About circular text ring | Ring is present in its settled state on arrival and on reload; no rotation was recorded | not recorded | not recorded |
| Scroll | Homepage | Nothing scrolls; page height equals viewport height on desktop and mobile captures | not recorded | not recorded |

## Responsive

The homepage was rendered and measured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844. On both, the page height equalled the viewport height, the top bar items and menu controls were present and reachable, and the only rendered animation was the 350 ms menu toggle colour ease. Exact small-screen layout values — logotype scale, label positions, menu card width, and bottom-block arrangement — were not recorded, and the About view was not rendered at a small viewport at all, so do not claim pixel-level small-screen fidelity. Make conservative choices that preserve the hierarchy: the three top-bar items on one line without overlap, the logotype centred and as large as the width allows without touching the edges, the three bottom blocks kept apart or stacked in reading order if they cannot share a baseline, the menu card anchored top-left without covering the full screen, the About ring either scaled to fit with legible type or replaced by the same six sentences as ordinary stacked text, the edge labels kept or quietly dropped if they would crowd the ring, and every list in a single column. Avoid horizontal scrolling at 390 px wide, keep every control comfortably tappable, and let hover-only ideas degrade to plain tap and focus states.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, or chat widget anywhere.
- No awards badge tab on the right edge of the hero.
- No work index, project grid, case-study page, or inquiry form; "Work" and "Inquire" are labelled links only.
- No testimonial, statistics band, pricing, services index, blog, or news section.
- No social row, address block, sitemap, or back-to-top control in the footer.
- No invented duration or easing for the menu card, the page change, the smoky wash, or any parallax; the 350 ms menu toggle colour ease is the only timed effect.
- No rotation of the circular text ring, and no hover-to-sharpen effect on the blurred portrait.
- No real photography, logos, video, audio, or external media; labelled placeholders only.
- No additional sections, people, clients, or paragraphs beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a header for the top bar, a main hero region for the logotype composition, the menu card as a labelled dialog-like region, and the About view as a second view or clearly separated region containing the heading, ring, standfirst, portrait placeholder, scope and verticals lists, biography, recognition list, clients list, and footer. Custom properties for the three measured colours, fluid clamp sizing for the logotype, and transform and opacity only if any plain state change needs them — though no timed effect beyond the menu toggle colour ease is required. The logotype may be true three-dimensional lettering or large bold display text with a chrome gradient and a visible placeholder label; either way the wordmark text remains real, selectable text or carries a text alternative. The grain and smoky wash are static background layers mixed from the measured values. The menu card traps focus while open, closes on Escape, and returns focus to the "MENU" button. The page works with scripting disabled as a settled hero with the menu links listed and the About view presented below it, and reduced-motion mode shows everything settled with no drift, fade, or interstitial.

## Verify

Check the finished page against this prompt: a fixed full-screen black hero with fine grain and a soft grey smoky wash, no scrolling on desktop or mobile; top bar reading "MENU", "SABLE VORN", "INQUIRE" with no visible hover change; enormous spiky chrome "SABLE VORN" logotype centred, still, with no parallax; bottom-left "ART DIRECTION" over "VISUAL IDENTITY", bottom-centre "FOLIO NO. 01", bottom-right "ACCEPTING BRIEFS FOR S/S 2027"; a small white rounded menu card at top-left with "CLOSE", "Index", "Work", "About", "Inquire", appearing as a plain state change; the About view with heading "Sable Vorn, Art Director", the six sentences as a static circular ring, "ART DIRECTION" down the left edge and "VISUAL IDENTITY" down the right edge; standfirst lines "WORKING INDEPENDENTLY SINCE 2019" and "IMAGE / IDENTITY / CAMPAIGN"; a labelled blurred portrait placeholder with no sharpen effect; "CREATIVE SCOPE" with eleven items and "VERTICALS" with nine; the single biography paragraph; "RECOGNITION" with sixteen fictional items; "SELECTED CLIENTS" with twenty-two fictional items; footer with "SABLE VORN ©2026", "ALL RIGHTS RESERVED", "SAY HELLO", hello@sable-vorn.example, "SITE BY", and "STUDIO FENWICK"; only the three measured hex values anywhere in the build; the 350 ms ease colour transition on the menu toggle as the sole timed effect, with every other behaviour still or a plain state change; no cookie banner, no awards tab, no work grid, no form; reduced-motion mode fully settled; and a conservative 390 px layout with no horizontal scrolling and no claim of verified small-screen fidelity beyond the captured no-scroll hero.
