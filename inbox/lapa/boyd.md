---
title: Quiet Gallery for Collectors of Lasting Objects
sourceUrl: https://boyd.ae
siteType: E-commerce
author: tole
tags: gallery, art, e-commerce, editorial, catalogue
---

# Quiet Gallery for Collectors of Lasting Objects

## Role

You are a senior front-end designer and developer building a single-page online gallery for a fictional art house called Velora. Velora sells contemporary paintings, hand-shaped objects, and pieces with a past life to people who collect slowly and quietly. Your job is to reproduce the structure, rhythm, typography, colour, spacing, and motion character described below, using entirely fictional names, artwork titles, prices, people, and copy. Do not copy any real brand, artist, artwork, price, address, phone number, or sentence from any existing site.

## Goal

Build one long, calm, editorial homepage that feels like walking through a sunlit gallery room: a sparse header, a very large typographic hero with drifting cloud imagery, a slow manifesto section, a catalogue grid of five artworks with prices, a short services strip, a conversational contact form written as a sentence with blanks, a numbered frequently-asked-questions accordion, and a large footer with a newsletter field. The page should feel permanent, tactile, and unhurried. Whitespace is a material here; never fill it with badges, popups, banners, or promotional clutter.

## Rules

- Use only the fictional content supplied in this specification. Invent nothing that resembles a real gallery, artist, or artwork.
- Every image is a labelled placeholder box describing the intended photograph or artwork, for example a pale rectangle captioned "Placeholder: large abstract canvas in warm sand tones". Never hotlink external imagery.
- Contact details use reserved example addresses only, such as hello@velora.example, and placeholder links such as https://velora.example/catalogue.
- No cookie banner, consent dialog, age gate, newsletter popup, chat widget, or promotional modal of any kind.
- No gradients as decoration except the soft warm fade described in the palette section, no drop shadows except the faintest warm tint under cards, and no rounded pill buttons; corners are square or barely softened.
- Motion must follow the measured timings in the motion table. Where a timing is marked not recorded, use a restrained default and do not claim a measured value.
- The layout must work without any JavaScript framework dependency for its core content; enhancement scripts may animate entrances, the accordion, and the menu, but all text and prices must be present in the initial document.

# Replica Specification

## §1 Palette and type

The palette is warm, dusty, and architectural, built from measured values only:

- Page background, warm bone: #ece6d6
- Primary ink, deep taupe-brown: #66514b
- Pure light surface and text on dark areas: #fff
- Pale plaster surface for cards and panels: #f1ece2
- Soft lemon accent, used sparingly for highlights and small markers: #f9ef93
- Ochre-gold for tiny labels, rules, and the wax-seal motif: #c8a417
- Muted coral reserved strictly for form error states: #fa5959

All other colours are described in words: translucent versions of the taupe-brown ink at roughly ten, twenty, thirty, and forty percent for hairlines and secondary text; translucent white at twenty and forty percent over photography; a warm grey-brown for hover fills on dropdown rows; and near-black only inside photographic placeholders. A soft vertical fade from a translucent warm cream to transparent may sit behind the hero and the contact panel.

Typography uses three voices, described by character rather than by proprietary name. First, a high-contrast editorial serif with light and regular weights, used for large headlines, artwork titles, and the manifesto; it should feel like a printed exhibition catalogue, with generous line height and tight letter spacing at display sizes. Second, a clean geometric-humanist sans for navigation, buttons, prices, form fields, and body copy, set mostly in lowercase for interface labels to keep the tone intimate. Third, a handwritten script accent used very sparingly, perhaps for one short phrase in the hero or beside the founder portrait, as if pencilled in a margin. Display sizes scale fluidly with viewport width, from roughly three rem on small screens to seven and a half rem or more for the hero words on desktop; body text sits near one rem, small labels near three quarters of a rem, and micro-labels may go as small as seven sixteenths of a rem for currency codes. Headlines are sentence case or lowercase, never shouting in full capitals except for the wordmark and tiny eyebrow labels.

## §2 Header and menu

A fixed or sticky header spans the full width with generous side padding. On the left, a compact wordmark reading "VELORA" in the sans, letter-spaced, with a small line beneath or beside it: "out of love for art". In the centre or right, a menu button labelled "menu" paired with a small two-line icon; on hover-capable devices the icon scales slightly. A "catalogue" link sits near it, and a "contact" link completes the primary navigation. On the right, a currency selector shows a short code with a tiny chevron, offering four fictional currency options in a dropdown panel with square corners and a warm grey hover fill; beside it, a cart link reads "cart (0)". A small "play sound" text button with animated equaliser bars may appear in the header area; the bars pulse gently, and pressing it toggles an ambient tone in a real build, but in this replica it is a visual control only and must never autoplay. The header begins transparent over the hero with light text, then settles onto the bone background with taupe text once the visitor scrolls past the hero. Opening the menu reveals a full-screen bone-coloured overlay with very large serif links — catalogue, about us, contact — each link duplicated in a rolling-text hover treatment described in the motion table, plus small social links labelled "instagram" and "whatsapp" pointing to placeholder addresses, and a quiet copyright line. The overlay closes with an obvious close control and the escape key, and focus is trapped while it is open.

## §3 Hero

The hero fills the first viewport. Its background is a warm, hazy sky photograph represented by a labelled placeholder box, with four soft cloud cut-outs drifting at different depths; each cloud appears twice in the layering so the drift can loop without a visible jump. Over this, enormous serif words are stacked and offset: a small eyebrow reads "online gallery", the main headline reads "Visual Arts and Design" across two or three lines, and a supporting line lower down reads "enter and your space finds its balance", with the words arranged so "enter" and "balance" anchor opposite edges. A pill-free rectangular button labelled "shop now" sits beneath the headline, using the rolling duplicate-text hover. At the bottom edge, the hero image is masked with an irregular torn or cloud-shaped transition into the bone background of the next section, so the sky appears to dissolve rather than end at a straight rule. Small vertical text or a scroll hint may sit at one edge. The hero must remain legible if the placeholder imagery is removed: headline contrast comes from the taupe ink on bone, not from the photograph.

## §4 Manifesto and founder

The about section is deliberately tall, roughly two and a half viewport heights, with content pinned or revealed progressively as the visitor scrolls, so the manifesto reads like a slow reveal rather than a block of text. It opens with a repeated marquee line, "catalogue / catalogue / catalogue / catalogue /", set in large serif and moving horizontally in a seamless loop. Below, a two-column arrangement pairs a portrait placeholder box, captioned "Placeholder: founder portrait in natural light", with a short manifesto in serif: "Velora is a gallery for those who collect quietly. Contemporary art, hand-shaped objects, pieces with history. What we offer is not a bet on meaning. It is the right to live with what stays." A second paragraph continues: "Most things today are made to pass through. Permanence has become its own form of luxury. We look for pieces that carry the weight of time and the mark of human touch." A signature block names a fictional founder, "Mara Ellison, Founder", and an "about us" link with the rolling hover treatment sits beneath. Large ghost numerals or the words "the gallery" may drift behind the text at low opacity, and the years of operation may appear as oversized outlined figures. Keep the column measure narrow; this section should feel like a letter, not a brochure.

## §5 Catalogue grid

The catalogue section presents five artworks in an asymmetric editorial grid on desktop: the first three cards share a row rhythm, then two larger cards break the pattern, each card square in proportion with generous internal padding. Every card is a link containing a placeholder box for the artwork, the title in serif, and the price in small sans beneath or beside it. The five fictional works are: "No. 112", a large dark abstract, priced at 48,000 credits; "Wisteria Study", a floral canvas, at 15,400 credits; "Allegory of Stillness (archive note)", at 14,750 credits; "Meeting of Currents", priced by enquiry with the words "price by enquiry" instead of a figure; and "Endless Tenderness", at 19,900 credits. Prices are formatted with a thin space as the thousands separator and a lowercase currency word before the figure. Cards begin slightly transparent and settle into place as they enter the viewport. On hover, the inner artwork scales gently within its frame while the card lifts above its neighbours in stacking order; the title and price do not move. Beneath the grid, a centred "view catalogue" link with an animated underline leads to the placeholder catalogue address. A short line above the grid reads "find new creations for your space".

## §6 Services strip

A slim services section follows, mostly typographic. Three quiet columns summarise what the gallery offers: selection help for a room, insured international delivery, and the option to exchange a piece that does not sit well at home. Each column has a small ochre numeral, a serif heading of two or three words, and one sentence of body copy. Hairline rules in translucent taupe separate the columns. There are no icons in coloured circles, no star ratings, and no logos of partners. If a column needs a visual, use a small labelled placeholder box with a caption describing a hand wrapping a frame or a crate being sealed.

## §7 Contact form

The contact section pairs a photographic placeholder panel, showing a wax-seal motif in ochre on an envelope, with a conversational form written as a single flowing sentence. A heading reads "if you have any questions, send us a message", with a sub-line "average response within twelve hours". The sentence begins "Hello! My name is" followed by an inline text field, "this is my email" with an inline email field, "and my phone number" with an inline telephone field. Then a radio choice written into the sentence: "I am the buyer / designer / artist", with three selectable words. Finally, "I am looking for" with a last inline field for a short description. Inline fields are underlined with a hairline, transparent in background, and widen or highlight on focus; placeholder text inside them reads simply "type...". Beneath the sentence, small print explains that pressing the button means agreeing to the terms of use and privacy policy, with those two phrases as underlined placeholder links. A rectangular "submit" button with the rolling hover treatment completes the form. On successful submission in a real build, the form is replaced by a confirmation reading "Your submission has been sent!" with a "send again" link; validation errors use the muted coral colour and plain language. To one side, direct contact rows list a fictional phone number in international format with clearly invented digits, and the email hello@velora.example. The whole panel may carry the soft warm fade behind it.

## §8 Frequently asked questions

The FAQ section is headed "frequently asked questions" in large serif, with two small tabs or labels, "buyers" and "artists", above the list. Five numbered questions appear as accordion rows separated by hairlines, each number in ochre serif: "01. What is the payment process?", "02. Are refunds guaranteed?", "03. What are my payment options?", "04. How does delivery work, and how long does it take?", and "05. Can I exchange an artwork?". Answers are short fictional paragraphs: orders are confirmed within two to five business days with funds held pending until confirmation; returns are accepted within fourteen calendar days of delivery for a full refund; major cards are accepted and prices include shipping; international delivery takes five to thirty days depending on where the piece currently rests, with free delivery only within the gallery's home city; and exchanges are possible when a piece is unused and returned with its original packaging and documentation. Only one answer opens at a time, expanding with a smooth height animation, and the plus marker rotates or transforms to indicate state. A closing line invites visitors who did not find an answer to write by email, with a "contact us" rolling link.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. A rendered CDP capture completed in both viewports (desktop 1440 by 900 and mobile 390 by 844), recording genuine animation and transition starts during load, stepwise scrolling, hover, and non-navigating button clicks; no loader, spinner, or consent artifacts are included in the rows below. Every timing in the table is a measured CDP value; anything the capture did not observe is marked not recorded. The default easing measured throughout is a soft custom curve, cubic-bezier(0.31, 0.13, 0.11, 1); a longer, gentler settle curve, cubic-bezier(0.3, 1, 0.7, 1), is measured for the large photographic wrappers and sliding tracks.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Artwork photo wrapper, during scroll and hover passes | Transform settle of the large photographic frame | 1400ms | cubic-bezier(0.3, 1, 0.7, 1) | measured CDP transition, both viewports |
| Sliding track wrapper, during scroll pass | Transform glide of the horizontal track | 1400ms | cubic-bezier(0.3, 1, 0.7, 1) | measured CDP transition, both viewports |
| Catalogue card content on hover | Transform shift inside the card | 600ms | default curve | measured CDP transition, desktop |
| Rolling duplicate button text on hover and click | Stacked labels translate by one line, with an instant reset state also observed | 600ms, reset 0ms | default curve | measured CDP transition, desktop |
| Contact sentence items entering | Transform settle of each sentence fragment | 600ms | default curve | measured CDP transition, desktop |
| Custom cursor inner element | Transform follows pointer state | 600ms | default curve | measured CDP transition, both viewports |
| Custom cursor shell, desktop | Clip-path opens and closes | 600ms | default curve | measured CDP transition, desktop |
| Custom cursor shell, mobile | Opacity and visibility fade | 600ms | default curve | measured CDP transition, mobile |
| Header shell on scroll state change | Transform and text colour shift | 400ms | default curve | measured CDP transition, both viewports |
| Header background panel | Opacity and colour fade as the header settles | 400ms | default curve | measured CDP transition, both viewports |
| Icon fill, including dot and close marks | Fill colour shifts on hover and scroll state | 400ms | default curve | measured CDP transition, both viewports |
| Sound button icon segments, desktop | Background colour shifts | 400ms | default curve | measured CDP transition, desktop |
| Active button icon | Short transform nudge | 400ms | default curve | measured CDP transition, desktop |
| Marquee title ticker | Translates in a seamless linear loop, infinite | 20000ms | linear | measured CDP animation, desktop |
| Image ticker rows | Translate in seamless linear loops at four measured speeds, infinite | 80000ms, 90000ms, 100000ms, and 110000ms | linear | measured CDP animation, both viewports |
| Pulsing ring marker | Scale and fade pulse, infinite | 2400ms | default curve per keyframe | measured CDP animation, both viewports |
| Blinking caret or dot in the contact sentence | Opacity blink, infinite | 2000ms | default curve per keyframe | measured CDP animation, both viewports |
| Sound equaliser bars, desktop | ScaleY pulse, infinite, staggered by delay | 400ms with 200ms, 400ms, and 600ms delays | ease per keyframe | measured CDP animation, desktop |
| FAQ accordion expansion | Answer expands and collapses | not recorded | not recorded | not observed in the rendered capture |
| Catalogue card artwork scale on hover | Inner image scales within its frame | not recorded as a separate value | not recorded | hover observed, isolated scale timing not recorded |
| Header chevron and menu icon on hover | Rotate and scale respectively | not recorded | not recorded | not isolated in the rendered capture |
| Cloud drift in hero | Slow horizontal drift at layered depths | not recorded | not recorded | structure observed, timing not measured |
| Scroll-pinned manifesto reveal | Text reveals across a tall section | not recorded | not recorded | structure observed, timing not measured |
| Page load entrance sequence | Hero words and header settle in | not recorded | not recorded | no isolated entrance timing recorded |

Respect reduced-motion preferences: disable the tickers, cloud drift, pulsing, and blinking, and make accordion and menu transitions instant.

## §9 Footer

The footer opens with a hairline rule and a very large wordmark or the line "Velora — art and interiors" in serif, with a fictional city and country beneath it and the placeholder address https://velora.example. A live clock motif may show the gallery city's current time as oversized numerals with the city name beside it; if implemented, it updates once per second without animation. Columns follow: contact details repeating hello@velora.example and the fictional phone number; social links labelled "instagram" and "whatsapp" as rolling links to placeholder addresses; and a newsletter block headed "newsletter" with an email field placeholder "your email" and a "send" button that inverts on hover. The bottom row carries a copyright line with the current year, "privacy policy" and "terms of use" rolling links, and nothing else. The footer background stays bone; a final oversized ghost wordmark may sit cropped at the very bottom edge at low opacity.

## Responsive

The measured breakpoint structure is a single main divide: layouts at or below 1023 pixels wide use the compact arrangement, and 1024 pixels and above use the desktop arrangement, with one intermediate band between 576 and 1023 pixels for a few components. On compact screens the header condenses to wordmark, menu, and cart; the hero headline stacks in fewer, larger lines; the manifesto becomes one column with the portrait above the text; the catalogue grid collapses to one or two columns with square cards; the contact sentence fields wrap onto their own lines while keeping the sentence readable; and the footer columns stack. Hover treatments are gated behind hover-capable pointers, so touch devices never depend on hover to reveal content. Fluid type scales with viewport width between the two arrangements. Honest limits: rendered capture completed in both the desktop and mobile viewports and confirms the motion timings in the motion table, while the responsive description itself rests on the measured stylesheet breakpoints and structure; exact mobile spacing, the pinned manifesto behaviour on touch devices, and the menu overlay animation are not recorded and should be implemented conservatively.

## What does not exist

There is no cookie or consent banner, no popup, no chat bubble, no announcement bar, no sale countdown, no testimonial carousel, no star ratings, no partner logo wall, no blog index on the homepage, no search overlay, and no account login. There are no prices in any real currency name, no real artist names, no real artwork titles, and no working checkout on this page; the cart indicator is a static count. Sound never plays automatically. Nothing on the page requires an account, and no section is hidden behind a paywall or a form.

## Build

Build a single static page with semantic landmarks: header, main with hero, manifesto, catalogue, services, contact, and FAQ sections, then footer. Use CSS custom properties for the seven measured colours and the two easing curves, fluid type with clamp, and a twelve-column editorial grid on desktop collapsing at the measured breakpoint. Placeholder boxes are aspect-ratio divs in the pale plaster colour with a centred caption in small sans and a hairline border. Implement the menu overlay, FAQ accordion, currency dropdown, and form confirmation with small vanilla scripts, keeping all content in the initial document. Inline form fields use transparent backgrounds and hairline underlines. Ensure visible focus states in ochre, sufficient contrast for taupe text on bone, alt-style captions for every placeholder, and full keyboard operation of menu, accordion, and form.

## Verify

Check that the page contains exactly the sections above in order; that only the seven measured hex values appear in the stylesheet; that no real brand, artist, artwork, price, phone number, or address appears anywhere; that every email and link uses a reserved example address; that no banner, popup, or consent element exists; that hover effects only apply on hover-capable pointers; that the accordion opens one answer at a time; that the tickers loop seamlessly at the measured durations; that reduced-motion preferences disable looping animation; and that the layout holds together at 1440 by 900 and at 390 by 844 without horizontal scrolling, and that the measured motion timings hold at both sizes.
