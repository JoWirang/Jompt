---
title: Tumblemill Reel Studio — Films With Backbone
sourceUrl: https://grit.pictures/
siteType: Music, Film & Entertainment
author: agot
tags: film studio, scrapbook collage, sticker motion, video placeholders, bold display type
---

# Tumblemill Reel Studio — Films With Backbone

## Role

You are a senior front-end developer and motion designer building a single-page marketing site for a fictional independent film and video production studio. You care about tactile, handmade-feeling web design: torn-paper edges, taped-on photographs, sticker-like cut-outs that bob and drift, and display typography set so large it behaves like scenery. You write semantic HTML, modern CSS with custom properties, and a small amount of vanilla JavaScript. Every animation you ship has a named trigger, an exact duration in milliseconds, an easing curve, and a reduced-motion fallback.

## Goal

Build one long scrolling homepage for the fictional studio named Tumblemill Reel Studio. The page must feel like a corkboard in a busy edit suite: a black canvas, white paper scraps, loud condensed headlines, photographs pinned at slight angles, small illustrated sticker placeholders that float on independent loops, and embedded moving-image placeholders where showreel material belongs. Below the collage hero, the page explains how the studio works in four plain-spoken value blocks, then closes with a hungry-for-more call to action and a compact footer carrying office hours, a fictional contact address, social placeholders, and policy links. The result should read as confident, funny, and deliberately unpolished, while remaining fast, accessible, and fully responsive.

## Rules

- Invent every word of copy. Use the fictional studio name, fictional people-free wording, and fictional contact details given in this specification. Do not reproduce any real studio name, real client name, real place name, real slogan, or real paragraph from any existing website.
- All photography, illustration, and moving image are labelled placeholders. Use coloured boxes, CSS shapes, inline SVG silhouettes, or generated gradient panels with a visible caption such as Placeholder still, Placeholder sticker, or Placeholder showreel. Never hotlink a real photograph, a real logo, or a real video file.
- The source page carries three embedded hosted-video players in its code. Reproduce that idea only as three labelled video placeholders with a play triangle, a duration label written in words, and a note that a hosted player would mount there. Do not embed any real third-party player and do not name any real video platform.
- Social links are generic labelled placeholders such as Social link one, Social link two, and Social link three. Do not name real social networks and do not draw their logos.
- The only email address allowed is hello@tumblemill.example and it must never be the final token of a sentence; always follow it with other words or punctuation that is not a full stop, for example by placing it inside a labelled line.
- No prices, no currency symbols, and no amounts of money anywhere. If a number is needed, write it in words or as a plain count.
- Motion values in the motion table are measured, not decorative guesses. Implement them exactly as written, including the places where the rendered easing differs from the declared easing; those differences are called out explicitly and the rendered value wins.
- A consent banner is not part of the design. If you add one for realism, keep it visually separate, dismissible, and excluded from every motion count and entrance sequence.
- Keep the page usable with a keyboard: visible focus outlines, a skip link, logical heading order, alt text on every placeholder, and no information carried by motion alone.
- Respect prefers-reduced-motion everywhere. Looping sticker motion stops, parallax stops, entrances become instant opacity changes or disappear, and hover effects become colour changes only.

# Replica Specification

## §1 Palette and type

### Palette

Use these exact hex values as CSS custom properties on the root element.

- Ink black #000000: the page canvas, footer ground, and headline colour on paper scraps. This is the dominant background; large areas of the page sit directly on black.
- Paper white #ffffff: torn-paper cards, sticker borders, body text on black, and button faces.
- Soft paper grey #e9e9e9: secondary card faces, hairline dividers on white, and the quieter value-block panels.
- Deep slate blue #324a6d: one accent panel, link colour on paper, and the focus outline colour on light surfaces.
- Warm apricot #ffbc7d: sticker fills, highlight strokes behind headline words, and the call-to-action button face.
- Sky accent #6ec1e4: small sticker fills, underline strokes, and hover colour for links on black. Use it sparingly, as a marker-pen accent rather than a surface.
- Mid grey #54595f: secondary body text on paper and metadata labels.
- Faint grey #f7f7f7: the lightest panel tint, used behind the closing call to action.

Derived tints must be made with opacity over these colours, for example black at sixty-five percent for a photo caption scrim, rather than by introducing new hues. Shadows are black at thirty to fifty percent, offset down and to the right, with a hard edge rather than a soft blur, so cards look pasted rather than floating in a product shot.

### Typography

Four type roles, all available from open font libraries, with the named free alternatives in brackets.

- Display condensed: Bebas Neue, falling back to Anton, then Impact, then sans-serif [free alternative: Oswald or Archivo Narrow]. Used for the giant hero words, section headlines, and the closing call to action. Always uppercase, line-height between zero point nine and one, letter-spacing near zero.
- Chunky display: Dela Gothic One, falling back to Anton, then sans-serif [free alternative: Archivo Black]. Used for the four value-block headlines and sticker labels, where the letterforms themselves should look like cut-out shapes.
- Rounded display accent: Erica One, falling back to Anton, then sans-serif [free alternative: Baloo Two]. Used once or twice only, for a hand-lettered-feeling word inside the hero collage.
- Body sans: Roboto, falling back to Helvetica, Arial, sans-serif [free alternative: Inter]. Used for paragraphs, footer text, buttons, and labels.
- Slab accent: Roboto Slab, falling back to Georgia, serif [free alternative: Zilla Slab]. Used for pull quotes and the office-hours line, to give the footer a printed-notice feel.
- Geometric sans accent: Poppins, falling back to Roboto, sans-serif [free alternative: Montserrat]. Used for small uppercase labels and button text where a rounder voice is wanted.

### Type scale

Measured sizes from the source stylesheet, to be used as the desktop scale and then fluidly reduced with clamp on smaller screens.

- Hero display words: up to five point six rem, with secondary hero lines at four rem and three rem.
- Section headlines: two point nine rem and two point seven rem, chunky display face, uppercase.
- Value-block headlines: forty-four pixels down to thirty-two pixels depending on card width.
- Lead paragraph: twenty-nine pixels to twenty-eight pixels, body sans, line-height one point four.
- Body paragraph: eighteen pixels to seventeen pixels, line-height one point six.
- Small label: fourteen pixels to thirteen pixels, uppercase, letter-spacing zero point zero eight em.
- Footer text: fourteen pixels, with the office-hours line at twenty pixels in the slab face.

Headlines on paper scraps are black; headlines directly on the black canvas are white with one word picked out in apricot #ffbc7d or sky #6ec1e4. Never place mid grey text on black; it fails contrast and it is not part of the measured design.

## §2 Page frame and header

The page is a single column on a black canvas with a maximum content width of about one thousand four hundred and forty pixels and side padding of forty pixels on desktop, twenty-four pixels on tablet, and sixteen pixels on phones. A skip-to-content link is the first focusable element; it is visually hidden until focused, then appears as a white pill with black text at the top left.

There is no conventional top navigation bar with menu items. Instead the header is a slim strip: the fictional studio wordmark at the left, set in the chunky display face at about twenty-eight pixels, white on black, with a small apricot sticker dot after the final letter; and three circular social placeholder buttons at the right, each forty-four pixels across, white outline, transparent fill, containing a generic glyph or the letters S one, S two, S three rendered as small labels. The strip is not sticky; it scrolls away and the collage takes over. A second, identical row of social placeholders appears in the footer, because the source repeats them in more than one place.

Under the header strip, a thin white rule with a torn edge separates the frame from the hero. Build the torn edge with a repeating radial-gradient mask or an inline SVG path; do not use an image.

## §3 Hero collage

The hero occupies roughly the first one hundred viewport-height units on desktop and is a layered collage, not a centred text block. Compose it from absolutely positioned pieces inside a relatively positioned stage with a minimum height of seven hundred and twenty pixels on desktop.

Pieces, back to front:

1. A large white paper scrap, rotated minus two degrees, occupying the left sixty percent of the stage, with a hard offset shadow. On it, the main headline in three stacked lines of condensed display type, black on white, for example: Films made, with backbone, and no fluff. One word carries an apricot highlight stroke behind it, drawn as a skewed rectangle slightly wider than the word.
2. A photograph placeholder panel, rotated plus three degrees, overlapping the right edge of the paper scrap, aspect ratio four to three, filled with a slate-blue to black gradient, a white border of ten pixels like a printed snapshot, and a caption strip reading Placeholder still — edit suite at dawn.
3. A second, smaller photograph placeholder, rotated minus four degrees, lower right, aspect ratio three to two, apricot-tinted gradient, caption reading Placeholder still — location scout.
4. A hosted-video placeholder panel, sixteen to nine, placed lower left overlapping the paper scrap, black face, white play triangle inside a white ring, and a label reading Placeholder showreel — hosted player mounts here. This is the first of the three video placeholders noted in the rules.
5. Six to ten sticker placeholders: small cut-out shapes such as a star, a lightning bolt, a speech bubble, a clapper board silhouette, a coffee cup, and an arrow, each between sixty and one hundred and forty pixels across, filled with apricot, sky, white, or slate, outlined in black with a white outer border so they read as die-cut stickers. Each sticker carries a tiny caption or is marked decorative with empty alt text and aria-hidden.
6. A speech-bubble sticker near the top right containing a short fictional line in the rounded display face, for example: Still hungry for a better film.
7. A hand-drawn-feeling arrow, drawn as an inline SVG path with a two-pixel white stroke and round caps, curving from the speech bubble down toward the showreel placeholder.
8. A small print line along the bottom of the stage in fourteen-pixel uppercase labels: Independent film studio, Commercials, Branded stories, Music promos. Separate the items with apricot dots.

The stickers are the living part of the hero. Each one loops on one of the two measured idle animations described in the motion table: a soft bounce or a gentle float. Assign them alternately so neighbouring stickers never move in sync, and offset their starts with negative animation delays so the collage is already mid-motion on first paint. The photograph and paper pieces do not loop; they respond to scroll with the short parallax transition described in the motion table, drifting a few pixels against the scroll direction.

Entrance: the paper scrap, headline lines, and photograph placeholders fade in with a slight downward or leftward settle on load, using the measured entrance duration. Stagger the pieces by one hundred and twenty milliseconds each in reading order. Nothing in the hero may block reading if JavaScript fails; the no-JavaScript state is the finished collage.

## §4 Showreel and work strip

Below the hero, a full-width black band holds a horizontal strip of work. A chunky display headline at the left reads Recent work, with the word work highlighted in sky. Under it, a row of three cards on desktop, two on tablet, one on phones. Each card is a white paper scrap rotated by a fraction of a degree in alternating directions, containing a sixteen-to-nine placeholder panel, a fictional project title in condensed display type at twenty-eight pixels, a one-line fictional description in eighteen-pixel body text, and a small uppercase label giving the format, for example Commercial, Brand film, or Music promo.

Two of the three cards are the remaining hosted-video placeholders, labelled Placeholder film — hosted player mounts here, with a play triangle. The third is a still placeholder. On hover or keyboard focus, the card straightens to zero rotation, lifts by six pixels, and its placeholder panel loses a slight grayscale and brightness filter over the measured filter duration, so the panel appears to come alive. The lift uses the standard all-property transition from the motion table; the filter change uses its own longer measured duration. Keep the caption text fully legible in both states.

Under the cards, a centred button reads See more work. It is a white pill with black condensed uppercase text, an apricot offset shadow, and the measured button transition; on hover the shadow shrinks and the button moves two pixels toward it, like a sticker being pressed.

## §5 Values — four plain-spoken blocks

The middle of the page explains how the studio works. Introduce it with a condensed headline, How we work, and a lead paragraph of two sentences in twenty-eight-pixel body text, white on black, maximum width forty characters per line. Then four value blocks in a two-by-two grid on desktop, one column on phones. Each block is a paper scrap in white or soft grey #e9e9e9, rotated between minus one and plus one degree, with generous padding of forty pixels, a chunky display headline, and a short fictional paragraph of three to four sentences. A small sticker placeholder sits on one corner of each card, overlapping the edge, looping on the soft-bounce or float animation.

Write original fictional copy in this spirit, without borrowing any real wording:

- Block one, headline Made properly: framing, timelines, and communication held to a stubborn standard, described with dry humour.
- Block two, headline Heart first: small subjects deserve the same care as glamorous ones; every story gets the full treatment.
- Block three, headline Plain speaking: honest opinions, offered early and kindly, because silence helps nobody in a production meeting.
- Block four, headline Stay calm: pressure is normal, panic is optional; a steady crew makes braver work.

Each block also carries a small numbered label, One, Two, Three, Four, written in words in the slab face, apricot on black, pinned like a tag at the top corner. On scroll into view, blocks fade and rise by twenty-four pixels with a stagger of one hundred and twenty milliseconds between neighbours, once only; they do not replay when scrolled past again.

Between the values grid and the closing section, place a full-width pull quote on black in the slab face at thirty-two pixels, white, centred, with an apricot quotation mark sticker at its left. The quote is fictional and unattributed, or attributed to a fictional role such as A happy producer, never to a real person.

## §6 Closing call to action

The closing section returns to the collage language at a larger scale. A faint grey #f7f7f7 panel with torn top and bottom edges spans the content width. Inside, a huge condensed headline in black, up to five point six rem, reads Still hungry, then a second line, We are waiting, with the word waiting highlighted in apricot. A short paragraph invites the reader to start a conversation. The primary button is apricot with black text and reads Start a project. Beside it, a secondary outline button reads Write to us and points at the fictional contact line in the footer rather than opening a mail client with a real address.

Two sticker placeholders flank the headline and loop on the float animation. A small arrow sticker points from the headline toward the primary button. On hover, the primary button performs the measured pop behaviour: a quick scale up and settle, using the hover animation family described in the motion table, while its shadow contracts.

## §7 Footer

The footer sits on black, separated from the closing panel by the torn edge. It has three columns on desktop, stacking on phones.

- Column one: the fictional wordmark again, a one-sentence fictional description, and the row of three circular social placeholder buttons.
- Column two: an office-hours line in the slab face, for example Office hours: eight in the morning until half past four, followed by a contact line reading Email: hello@tumblemill.example for new projects, so the address is never sentence-final. Under that, a fictional studio address written generically, for example Unit four, Lantern Yard, Milltown, with no real place names.
- Column three: two policy links, Privacy policy and Cookie policy, as plain white links with the measured link transition, plus a back-to-top link with an upward arrow sticker.

The bottom row carries a copyright line with the fictional studio name and the current year written as a number, a rights-reserved phrase, and a credit line naming a fictional design partner, for example Site by Paper Lantern Studio. All footer text is white or soft grey on black at fourteen pixels, with links underlined on hover only.

## §8A Motion Table

Source labels: CDP means the value was recorded from the rendered page by the browser animation instrumentation during load, scroll, hover, and click passes. CSS means the value was measured in the served stylesheet. JS means a literal measured in served script; no JS-side duration, easing, or stagger literals were found for this page, so no row is labelled JS and all timing is CSS or CDP. Where rendered and declared easing differ, both are stated and the rendered value is the one to implement. Durations and delays are in milliseconds. The consent-dialog entrance recorded during capture is a consent artefact and is excluded from this table and from every count.

| # | Trigger | Element and property | From to | Duration ms | Delay ms | Stagger ms | Easing rendered / declared | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|-------------|----------|------------|----------------------------|------------------|------------------------------|---------------|--------|
| 1 | Page load, always running | Sticker placeholders, transform translateY | 0px to minus 10px and back, soft-bounce keyframes | 1000 | 0, with negative offsets per sticker | 120 between stickers | linear rendered / ease-in-out declared | Independent of scroll; runs in and out of view | Plain CSS keyframes; free alternative: none needed, or GSAP for orchestration | Animation removed; stickers static | CDP |
| 2 | Page load, always running | Alternate sticker placeholders, transform translateY and rotate | 0px and 0deg to minus 14px and 3deg and back, float keyframes | 1500 | 0, with negative offsets per sticker | 150 between stickers | linear rendered / ease-in-out declared | Independent of scroll | Plain CSS keyframes; free alternative: none needed | Animation removed; stickers static | CDP |
| 3 | Scroll | Collage photograph and paper pieces, transform | Resting offset to a few pixels against scroll direction, parallax drift | 100 | 0 | 0 | ease rendered / ease declared | Follows scroll position continuously; each scroll step retargets the transition | CSS transition driven by a scroll listener; free alternative: IntersectionObserver plus transform, or GSAP ScrollTrigger | Parallax disabled; pieces fixed | CDP |
| 4 | Hover or focus on work card | Placeholder panel, filter | grayscale 40 percent and brightness 0.92 to grayscale 0 and brightness 1 | 700 | 0 | 0 | ease rendered / ease declared | None | Plain CSS transition; free alternative: none needed | Filter change instant, no transition | CDP |
| 5 | Hover or focus on button | Button outline colour, offset, and width | Outline offset 0px to 3px, width 1px to 2px | 300 | 0 | 0 | ease rendered / ease declared | None | Plain CSS transition; free alternative: none needed | Outline appears instantly | CDP |
| 6 | Page load | Hero paper scrap and headline lines, opacity and transform | Opacity 0 and translateY minus 24px to opacity 1 and 0px, fade-down entrance | 1250 | 0 | 120 per piece | ease declared; rendered entrance easing not separately recorded | Runs once on load | CSS animation with fill mode both; free alternative: GSAP timeline | Instant appearance, no movement | CSS |
| 7 | Scroll into view, once | Value blocks and work cards, opacity and transform | Opacity 0 and translateX minus 32px to opacity 1 and 0px, fade-left entrance; some pieces fade only | 1250 | 0 | 120 per neighbour | ease declared | IntersectionObserver threshold about fifteen percent visible; fires once | CSS animation toggled by a class; free alternative: GSAP ScrollTrigger | Instant appearance | CSS |
| 8 | Hover on sticker or social button | Sticker, transform | Scale 1 to 1.08 with a small rotate wobble, grow-and-turn hover family | 300 to 500 depending on variant | 0 | 0 | ease-in-out declared | None | Plain CSS animation on hover; free alternative: none needed | Colour change only | CSS |
| 9 | Hover on primary call to action | Button, transform | Scale 1 to 1.06 to 1, pop hover family | 300 | 0 | 0 | ease-in-out declared | None | Plain CSS animation on hover; free alternative: none needed | Shadow change only | CSS |
| 10 | Any state change on links, cards, and controls | Colour, background, transform, shadow, all properties | Previous value to new value | 300 | 0 | 0 | ease-in-out declared; this is the most common transition on the page | None | Plain CSS transition; free alternative: none needed | Transitions removed | CSS |
| 11 | Secondary state changes | All properties on smaller controls | Previous value to new value | 200 or 350 or 400 or 500 by component | 0, with one family delayed 300 | 0 | ease-in-out declared | None | Plain CSS transition; free alternative: none needed | Transitions removed | CSS |
| 12 | Hover on gallery-style panels | Opacity, filter, and transform together | Slightly dimmed and scaled 1.02 to full opacity and scale 1 | 350 | 0 | 0 | ease declared, the stylesheet omits an explicit easing so the default applies | None | Plain CSS transition; free alternative: none needed | Instant change | CSS |

Notes on the table. Rows one and two are the signature of the page: the stylesheet declares ease-in-out for both idle loops, but the rendered page reports linear easing for both, so implement linear if you want the measured feel, or ease-in-out if you want the declared intent; do not silently mix them. Row three is a scroll-linked drift implemented as a very short one hundred millisecond ease transition retargeted on scroll, which is why it feels like the collage lags pleasantly behind the page. Entrance rows six and seven share the measured one thousand two hundred and fifty millisecond entrance duration. No spinner, skeleton, loader, or player animation is part of the design; if a hosted player placeholder shows a loading state, keep it static.

## Responsive

Measured breakpoints in the served stylesheet cluster at one thousand and twenty-four pixels, seven hundred and sixty-eight pixels, and seven hundred and sixty-seven pixels, with smaller steps at five hundred and seventy-six and four hundred and seventy-nine pixels. Implement these tiers.

- Above one thousand and twenty-four pixels: full collage stage, two-by-two values grid, three work cards in a row, three footer columns, hero display up to five point six rem.
- Between seven hundred and sixty-eight and one thousand and twenty-four pixels: collage pieces scale down proportionally, the second photograph placeholder moves below the first, work cards go two per row with the third full width, values stay two by two with smaller padding, footer becomes two columns with the policy column wrapping under.
- At seven hundred and sixty-seven pixels and below: the collage becomes a stacked composition in reading order — headline scrap, showreel placeholder, photograph placeholders, then stickers reduced to four and kept inside the stage bounds so nothing overflows horizontally. Values become one column. Work cards become one column. Footer stacks. Headline sizes clamp down to about two point seven rem for section titles and three rem for the closing headline.
- At four hundred and seventy-nine pixels and below: side padding sixteen pixels, sticker sizes capped at eighty pixels, button text fourteen pixels, and the print line under the hero wraps to two lines.

At every width there must be no horizontal scrollbar. Rotated pieces near the stage edge are clipped by overflow hidden on the stage, not by the body. Touch targets are at least forty-four pixels. The parallax drift in row three is reduced by half on touch devices and disabled entirely under reduced motion.

## What does not exist

- No top navigation menu, mega menu, or hamburger drawer. The header is a wordmark and social placeholders only.
- No real video playback, no real hosted player, no autoplay, and no sound. Video exists only as labelled placeholders, even though the source code contains three hosted-player embeds.
- No client logo wall, awards list, testimonial carousel, pricing table, or team directory.
- No blog, news list, search box, newsletter form, or contact form. Contact is a single fictional email line in the footer.
- No dark-mode toggle; the page is black by design.
- No loader, preloader, skeleton screen, or page-transition curtain. The collage is simply there, already mid-bob.
- No cookie-consent design language to copy; any consent UI is an artefact outside the design.
- No real names, real places, real social networks, real prices, or real copy anywhere in the build.

## Build

Build a single static page with semantic landmarks: header, main, sections with labelled headings, and footer. Use CSS custom properties for the palette, the type scale, and the motion durations so the measured values live in one place. Implement the collage with absolutely positioned pieces inside a stage on wide screens and a stacked flow inside the same stage on narrow screens, switching at the seven hundred and sixty-seven pixel breakpoint.

JavaScript is limited to three small jobs: an IntersectionObserver that adds the entered class to value blocks and work cards once, a scroll listener that updates a parallax custom property for collage pieces using requestAnimationFrame throttling, and the back-to-top smooth scroll. Everything must work with JavaScript disabled, with entrances simply not starting from hidden states; therefore set initial hidden states from JavaScript, not from CSS alone.

Placeholders are built from CSS gradients, borders, captions, and inline SVG shapes. Give each placeholder a role of img with an aria-label, or mark purely decorative stickers aria-hidden. Buttons and links are real anchor or button elements. Focus outlines use the slate blue #324a6d on light surfaces and apricot #ffbc7d on black, always at least two pixels with a three-pixel offset, matching the measured button outline behaviour.

Performance budget: no webfont may block first paint; use font-display swap. The whole page, excluding fonts, should stay well under two hundred kilobytes because every visual is CSS or inline SVG.

## Verify

- Open the page at one thousand nine hundred and twenty pixels wide and confirm the collage reads as layered paper, photographs, stickers, and one showreel placeholder, with stickers already bobbing at different phases.
- Measure one soft-bounce sticker loop and confirm a one thousand millisecond period; measure one float sticker and confirm one thousand five hundred milliseconds; confirm both run with linear rendered easing.
- Scroll slowly through the hero and confirm collage pieces drift against the scroll with a short one hundred millisecond ease, then settle.
- Hover and keyboard-focus each work card and confirm the placeholder filter clears over about seven hundred milliseconds while the card straightens.
- Tab through the whole page and confirm a visible focus outline on every interactive element, including the social placeholders and footer links.
- Resize to seven hundred and sixty-seven pixels and to three hundred and ninety pixels and confirm no horizontal scrollbar, stacked values, one-column work cards, and a stacked footer.
- Enable reduced motion in the operating system or browser and confirm stickers stop, parallax stops, entrances vanish, and all content remains readable.
- Disable JavaScript and confirm the full page, including all copy and placeholders, is present and readable.
- Search the built files for any real studio name, real place name, real social network name, currency symbol, and price; the count must be zero. Confirm the only email address is the fictional example address and that it is never sentence-final.
- Confirm there are exactly three labelled video placeholders and that none of them loads a real player.
