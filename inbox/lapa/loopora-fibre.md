---
title: Loopora Fibre
sourceUrl: https://www.evrnu.com/
siteType: Technology
author: tole
tags: textile recycling, circular materials, sustainability, fashion technology, landing page
---

# Loopora Fibre

## Role

You are a senior front-end engineer and motion designer rebuilding a single long-form marketing homepage for a fictional circular-textile company. Build it as a polished, production-feeling page, not a wireframe. Every brand, product, partner, publication, person, place, price, statistic, and sentence of copy in this specification is invented for the rebuild. Use only the fictional names given here. Do not import a real logo, a real photograph, a real partner mark, or a real article headline. Where the specification calls for photography or moving image, render a clearly labelled placeholder box with a short description of the intended shot, its crop, and its tonal treatment, so the layout, rhythm, and motion can be judged without any external asset.

The page belongs to Loopora Fibre, a materials company whose invented product, Circulen, is a regenerated fibre made from discarded cotton clothing. The tone is calm, confident, and editorial: large type, generous white space, hairline rules that draw themselves in, full-bleed image panels, and short declarative paragraphs. It should feel like a fashion house and a laboratory at the same time. Nothing on the page shouts. There are no discount badges, no star ratings, no countdown timers, and no shopping cart. The only conversion goals are reading further, opening a case study, and subscribing to a newsletter.

## Goal

Recreate the homepage as one continuous scrolling story in this order: a fixed header over a full-screen hero; a product introduction for an oversized hoodie; an about statement; a four-step regeneration process presented as a tall, sticky, scroll-driven sequence on wider screens; a full-screen image interlude; a material-applications statement with a seven-item fibre-performance grid; a stacked case-study carousel with six fictional partners; a dark featured-announcement panel; a press list; a pale newsletter band; and a dark footer. The visitor should understand, within the first two screens, that old cotton garments go in one end and new fibre comes out the other, and that the resulting garments can be regenerated again.

Success is judged on hierarchy and restraint rather than on the number of features. Headlines must dominate. Body copy must stay narrow and readable. Hairlines, numbered steps, uppercase micro-labels, and pill-shaped outline buttons are the recurring graphic devices. Motion must be smooth, slow, and mostly tied to scroll position or to elements entering the viewport; nothing should bounce, spin for decoration, or loop distractingly except the hero moving image and any explicitly described marquee-like drift, which is not required.

## Rules

- Use only the fictional copy, names, and numbers in this specification. Invented partner names are: Nordform, Materiale, Casa Verde, Atelier Rowan, Maison Lumiere, and Denham Works. Invented publications are: The Garment Review, Circular Business Weekly, Northlight Magazine, and The Materials List.
- Colours: use only the measured palette in section 1. Do not introduce a new accent colour for hover states, charts, or icons.
- Type: use a clean grotesque sans for interface text and body copy, and a light, high-contrast serif only for large numerals and selected display moments. Do not name or load a proprietary typeface; system or openly licensed equivalents with the same character are correct.
- Media: every photograph, video, logo, and icon is a labelled placeholder box. A placeholder states what the shot shows, for example "[Placeholder: portrait video, model turning slowly in an oversized undyed hoodie, soft daylight]". Placeholder boxes keep the exact aspect ratio and position of the intended media.
- Links and email addresses use the .example suffix only, for example hello@loopora.example and https://loopora.example/about. Never link to a real company, publication, or social profile.
- Buttons are pill outlines or quiet text links with a small circular arrow disc. The whole pill is the hit target. Focus states must be visible: a two-pixel outline offset from the pill.
- Do not build a cookie banner, a consent dialog, a pop-up, a chat widget, a preloader percentage counter, or an age gate. None of those belong in the rebuild.
- Do not add a shop, prices, sizes, a cart, search, account sign-in, or a language switcher. The hoodie is presented editorially, never sold on this page.
- Keep the header fixed. It starts transparent with white text over the hero and must remain legible over every later section; give it a background treatment on scroll if needed, but do not change its height or move its contents.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable scroll-driven transforms, reveal animations, and autoplay movement, and show all content in its final position immediately.
- All interactive elements must be reachable and operable by keyboard, with visible focus, sensible tab order, and aria labels on icon-only controls such as the menu button, carousel next control, and social links.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Deep ink navy, the primary dark ground and main text colour on light sections: #000a11
- White, the main light ground and text colour on dark sections: #ffffff
- Pure black, reserved for the darkest announcement panel and footer accents: #000000
- Pale mint, the secondary ground for the newsletter band and soft panels: #d5eae5
- Deeper mint, used sparingly for placeholder fills and quiet dividers on mint: #b5d7ce
- Signal red, used only for the large process numerals and tiny emphasis marks: #ff0035
- Mid grey, used only for secondary text, captions, and placeholder labels: #6b7280

No other hex values are permitted. Tints and shades must be produced with opacity of the colours above, for example deep ink navy at fifty percent over white for a muted paragraph, or white at zero-to-full opacity in a gradient scrim over an image placeholder. Gradient scrims run from transparent to deep ink navy or black at the bottom of image panels so white headlines stay legible.

Typography character. The sans is a neutral grotesque with a fairly tall x-height, open apertures, and no decorative terminals; it carries navigation, labels, body copy, and most headlines at regular and medium weights, never extra-bold. The serif is light and elegant with thin horizontals and bracketed serifs; it appears at large sizes for the process numerals 01 to 04 and may be used for one or two display words, never for paragraphs. Letter-spacing is tight on large headlines, roughly minus two to minus three percent, and wide on uppercase micro-labels, roughly plus five percent. Line-height is close to one on display type and about one point four five on body copy.

Measured type scale to reproduce. Micro-labels and navigation sit at 14px, frequently uppercase. Small body and captions sit at 15px. Standard body copy and step titles sit at 18px with a 22px line-height for the uppercase step titles. Process numerals sit at 28px in the serif. Section sub-headlines sit around 28px to 40px. Display headlines are fluid, clamping roughly from 40px on a narrow phone to about 90px on a wide desktop for the largest hero and statement lines, and from about 40px to 58px for secondary display lines. A mid display step clamps from about 32px to 40px. Do not set any paragraph wider than about sixty characters.

Layout constants. Page gutters are about 20px on mobile and grow with the viewport; content is full-bleed for image panels and inset by the gutter for text. The grid gutter is about 24px. Corners are mostly square: image panels, cards, and sections have sharp corners, while buttons, chips, and the circular arrow discs are fully rounded pills or circles. A small radius of about 6px may appear on form fields, and large soft radii of about 20px to 24px only on any rounded media card if one is used. Hairlines are one pixel, in current text colour or deep ink navy, and several of them animate by scaling horizontally from the left edge.

## Header and navigation

The header is fixed to the top of the viewport, full width, with about 20px of vertical padding, sitting above all sections. On the left is a compact group: a menu button made of three horizontal lines, each about 24px wide and 2px thick with about 6px gaps, followed by the wordmark "Loopora" in the sans at about 18px, medium weight, with a small registered-style superscript circle omitted. The menu button lines are white over the hero. On the right, on wider screens, are four text links in 14px uppercase or sentence case: About us, What we do, Latest, and Contact, spaced about 32px apart, followed by a row of five small social placeholder discs labelled for a microblog, a photo feed, a social network, a professional network, and a video channel. Each disc is a labelled placeholder, not a real brand glyph.

Activating the menu button opens a full-screen overlay on a white ground. The overlay contains the same four destinations as very large serif links, about 40px to 58px with tight tracking, stacked with generous spacing, a short line of invented copy, "Old clothes in. New fibre out. Again and again.", and the social placeholder row at the bottom. A close control, an X formed from two lines, sits where the menu button was. Overlay links stagger in from a slight horizontal offset and zero opacity. The overlay traps focus while open, closes on Escape, and returns focus to the menu button. On narrow screens the right-hand text links and social row are hidden and only the menu button and wordmark remain; the overlay is then the sole navigation.

A visually hidden "Skip Navigation" skip link appears on focus as a white pill and moves focus to main content.

## Hero

The hero fills at least one full viewport height and is organised as a six-row grid. Behind everything is a full-bleed placeholder for a still or slowly moving image: a person holding a clear vessel of water against a bright, minimal background, shot in soft daylight, with a deep ink navy scrim darkening the lower third. In the upper area, left-aligned within the gutter, a short statement in white at about 18px to 24px reads: "Our Circulen technology converts cotton waste into new fibre, which can be reformed again and again." Beneath it is a pill outline button in white labelled "Discover More" with a small circular arrow disc at its right end.

The lower rows carry the main headline in white display type, fluid from about 40px to 90px, tight leading, broken across two lines: "Introducing the" on the first line and "Circulen Orbit Hoodie" on the second. To the right of, or below, the headline sits a portrait placeholder box, roughly three units wide by four tall, labelled as a short looping video of a model wearing an oversized undyed hoodie and turning slowly. A small "Scroll down" label with a thin downward line sits at the bottom edge, centred or left-aligned, in 14px uppercase white. The hero content must not collide with the fixed header at any viewport height; on short screens the statement and button move up and the headline size clamps down.

## Hoodie introduction

Immediately below the hero, on white, a one-pixel hairline spans the full width and draws in from the left as the section enters. Inside the gutter, a two-column arrangement on wider screens places a portrait video placeholder on one side, labelled "[Placeholder: hoodie video, close crop of fleece texture and ribbed cuff, slow pan]", and text on the other. A micro-label reads "The Orbit Hoodie". The headline, about 40px to 58px, reads "The ultimate in eco-conscious fashion", broken after "in" if space allows. Two short paragraphs follow at 18px: "The Orbit Hoodie marks the move from sustainable fashion to simply fashion, with no compromise asked of the wearer." and "Made with Circulen fibre regenerated from cotton textile waste, this oversized hoodie is sculptural in shape and ridiculously comfortable to wear." There is no price, no size selector, and no buy button. On mobile the placeholder stacks above the text at full gutter width.

## About statement

The about section is a quiet white panel with a hairline at its top. A micro-label in uppercase reads "About Us". The lead paragraph is set large, about 28px to 40px, in deep ink navy, across most of the width: "Loopora is an advanced materials company reshaping how resources are used and reducing the environmental cost of the textile industry." A narrower column of 18px body copy follows: "From infrastructure to revolutionary material, our technology aims to repair the obvious and the underlying flaws of the manufacturing system. Tomorrow comes but once, and it is our role to make it brighter than today." A second short paragraph states the invented goal plainly: "Our goal is for all textiles to be successfully recyclable by 2032, creating a net-neutral industry by 2052." A pill outline button in ink, "Discover More", closes the section.

## What we do and the four-step process

This is the longest and most distinctive sequence. It opens with a micro-label, "What We Do", and a display headline, "Our Technology", at about 40px to 90px. An introductory column explains the problem in three short paragraphs at 18px: "When clothes become waste they end up in landfill. The material is not recycled; it decomposes over hundreds of years, releasing methane into the atmosphere." Then: "The textile waste crisis is one of the biggest environmental challenges of our time. We accept that challenge." Then: "Regeneration is a proven way to lower impact: unwanted textiles become engineered fibres that can be recycled again and again. Our first product, Circulen, is a fibre regenerated from cotton textile waste and a real alternative to high-impact raw materials."

Below the introduction, the four process steps are presented as a tall scroll sequence. On medium screens and wider, the section is about 280 percent of the viewport height, with a sticky inner frame one viewport tall split into two columns. The left column holds a large image placeholder that changes per step; the right column holds the step text, and as the visitor scrolls, the active step advances while the frame stays pinned. On mobile there is no pinning: the four steps simply stack, each with its own placeholder above its text. Each step has a large serif numeral in signal red at 28px, an uppercase step title at 18px with wide tracking, and a paragraph at 15px to 18px.

Step one, numeral 01, title "Collect, Sort, Shred Textile Waste", placeholder labelled with a line icon of folded garments and a photograph of sorted clothing bales, copy: "We receive used garments and production waste with a high cotton content, such as worn-out clothing and factory offcuts. Textiles are sorted by fibre content, trims are removed, and the fabric is shredded." Step two, numeral 02, title "Liquify and Purify into Pulp", placeholder labelled with a droplet icon and a photograph of pale liquid pulp in a steel vessel, copy: "After shredding, the fabric is liquified down to its molecular building blocks and contaminants are removed." Step three, numeral 03, title "Extrude Pulp into Fibre", placeholder labelled with a strand icon and a photograph of fine filaments emerging from a spinneret, copy: "The purified pulp is extruded into regenerated lyocell fibre, tailored to a customer's performance needs, such as abrasion resistance, stretch, and absorption." Step four, numeral 04, title "Weave or Knit Fibre into Fabric", placeholder labelled with a woven-grid icon and a photograph of undyed fabric on a loom, copy: "Fibre is spun into yarn and woven or knitted into fabric that can be regenerated through the same process, over and over."

A thin progress hairline at the top of the sticky frame fills from left to right in proportion to progress through the four steps. Inactive steps are muted with reduced opacity; the active step is fully opaque. Do not add arrows, dots, or numbers beyond the serif numerals themselves.

## Full-screen image interlude

After the process, a single full-viewport-height image placeholder fills the width with no headline over it, or with only a small caption in the corner. The placeholder describes a wide photograph of pale pulp or undyed fabric in soft, even light, cropped so the texture fills the frame. A hairline at its top edge draws in from the left.

## Material of tomorrow and fibre performance

On white, with a hairline at the top, a micro-label reads "Applications". The headline, about 32px to 58px, reads "Creating the Material of Tomorrow". A paragraph at 18px follows: "Circulen lyocell fibre can be transformed into a range of applications, from casual apparel to footwear to home textiles. A global network of manufacturing partners helps bring the vision to life." A pill outline button, "Discover More", sits below.

Then a sub-headline, "Fibre Performance", introduces a grid of seven qualities. On wide screens the grid is three or four columns; on mobile it collapses to one or two columns. Each cell contains a small line-icon placeholder in a square box, a title at 18px, and one sentence at 15px. The seven invented entries are: "Strong — equal to or stronger than the virgin cotton or polyester it replaces."; "Plant Based — one hundred percent Circulen means one hundred percent cotton textile waste."; "Circular — recyclable up to five times, and able to use retailer take-back programmes as raw material."; "Biodegradable — fully compostable at end of life."; "Regenerative — formed and reformed up to five times with no loss of quality or performance."; "Soft — feels closer to cotton than traditional pulp-based lyocell."; and "Breathable — a natural fibre that lets air pass through the fabric for comfortable wear." Cells are separated by hairlines rather than cards or shadows. The last cell may be followed by an empty cell to complete the grid; leave it empty rather than inventing an eighth quality.

## Case-study carousel

The case studies occupy a tall panel, about eighty-five percent of the viewport height on large screens, filled edge to edge by a photographic placeholder with a dark scrim. Six fictional partnerships rotate through the same frame as stacked slides; only one is fully visible at a time, and a narrow preview strip of the next slide, roughly ten percent of the viewport width with a sensible minimum, peeks in from the right edge. Each slide shows a micro-label "Case Studies", a headline pairing the fibre with the partner, for example "Circulen with Nordform", a partner wordmark placeholder in white, a two-sentence description, and a white pill outline button, "Discover More". A "Next" control with a circular arrow disc advances the carousel; it is a real button with an aria label naming the next partner.

The six invented slides, in order, are: Nordform, a northern fashion label that used the fibre for a capsule of undyed essentials; Materiale, a materials-science studio making premium lifestyle products; Casa Verde, a high-street label whose three-garment capsule sold out in its first week; Atelier Rowan, an independent designer whose softest T-shirt was the first garment sold to the public and sold out in a day; Maison Lumiere, a luxury house with a long record of material innovation and no leather, feathers, skin, or fur; and Denham Works, a heritage denim maker founded in the nineteenth century, reworking its classic jean in regenerated fibre. Descriptions must stay at that level of generality and must not borrow any real company's history, founding year, or product name. Advancing wraps from the sixth slide back to the first. Slides cross-fade and shift slightly; the incoming headline and copy rise a short distance as they fade in. The carousel does not auto-advance.

## Featured announcement

A dark panel in pure black, at least eighty-five percent of the viewport height on large screens, with a white hairline at its top. A micro-label reads "Featured". The headline, white display type, reads "Materials Pioneers 2026" with a second line, "Global Innovation Forum". A paragraph in white at 18px reads: "We are pleased to announce that Loopora has been selected to join the Materials Pioneers 2026 cohort." A white pill outline button, "Discover More", follows. On mobile the panel height relaxes to fit its content with large vertical padding.

## Press list

On white, a header row pairs the uppercase sub-headline "In the Press" with a quiet text link, "See All Latest", aligned to the right. Below, four press entries are listed as full-width rows separated by hairlines. Each row contains a headline at about 24px to 28px, the publication name in 14px uppercase grey, and a circular arrow disc at the right edge. The whole row is one link to a .example address. The invented entries are: "This hoodie is made from cotton waste. It might be the future of fashion." from The Garment Review; "A recycling start-up is launching its own fashion label." from Circular Business Weekly; "The disruptors list: materials edition." from Northlight Magazine; and "The best inventions of the year, fibre category." from The Materials List. On hover, the headline shifts a few pixels right and the arrow disc fills with ink while its arrow turns white.

## Newsletter band

A pale mint band, full width, with a hairline at its top and about 20px to 40px of vertical padding growing on wider screens. Inside, a headline at about 28px to 40px reads "Subscribe to our latest news and updates". Below or beside it is a single email field with the label "Email address", a placeholder of "you@studio.example", and a pill submit button labelled "Submit". A line of small print at 14px reads: "By clicking the button you are confirming that you agree with our terms and conditions." Submitting with an empty or malformed address shows an inline error in signal red beneath the field and moves focus to the field. Submitting a valid address replaces the form with a short confirmation, "Thank you. Please check your inbox to confirm your subscription." The form never sends data anywhere in the rebuild; it is a front-end demonstration with local validation only.

## Footer

The footer is deep ink navy with white text. The top row carries the Loopora wordmark at a large size and the social placeholder row. Below, two or three columns of links at 15px: About us, What we do, Latest, and Contact in the first; Careers, How it works, Case studies, and Product uses in the second; Impact and sustainability, Privacy Policy, and Terms and Conditions in the third. All links point to .example addresses. A bottom row, separated by a hairline in white at low opacity, carries "Copyright 2026 Loopora. All rights reserved." on the left and "Site by Studio Northlight" on the right, both at 14px. The footer must not contain a street address, a phone number, or a real company registration number.

## §8A Motion Table

Motion is reconciled from rendered behaviour first, then measured style values, then script literals. Anything not observed is written as not recorded rather than estimated. Durations below are in milliseconds.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Hero statement, button, headline | Fade in while rising a short distance, staggered | 600ms to 900ms | ease-out |
| Scroll into view | Section hairlines | Scale horizontally from zero to full width, origin at left edge | 600ms | ease-out |
| Scroll into view | Headlines and paragraphs | Fade in while rising a short distance | 600ms, with 450ms and 900ms variants for smaller and larger elements | ease-out |
| Scroll through process section | Sticky process frame | Active step, image, and progress hairline advance with scroll position | scroll-linked, no fixed duration | linear with scroll |
| Hover | Pill buttons and text links | Colour and background cross-fade | 450ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Press rows | Headline shifts right, arrow disc fills | 450ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Menu button | Full-screen overlay fades in, links stagger from a horizontal offset | 450ms | ease-out |
| Click | Carousel Next control | Slides cross-fade, incoming copy rises | 600ms | ease-out |
| Continuous | Hero portrait video placeholder | Slow looping movement inside its frame | not recorded | linear |
| Focus | Skip link | Appears as a pill at top left | not recorded | not recorded |

General transition behaviour measured in the stylesheet is a 450ms duration with a cubic-bezier(0.4, 0, 0.2, 1) timing function for colour, transform, and opacity changes, and an ease-out variant of cubic-bezier(0, 0, 0.2, 1) for entrances. Rendered capture confirms the dominant entrance duration is 600ms with ease-out, alongside frequent 450ms and 900ms entrances, 300ms menu-line and small-element motion, occasional 150ms micro-transitions, and a cubic-bezier(0.25, 0.1, 0.35, 1) curve on some elements. Script literals also show delays of 100ms to 900ms and stagger intervals of 100ms to 250ms between children; apply the shorter values to small elements and the longer values to display headlines. A one-second linear infinite spin exists in the stylesheet for a loading indicator; it is not part of the visible page design and must not be added as decoration. No bounce, elastic, or overshoot easing is used anywhere. Transforms are limited to small translations, opacity, and horizontal scaling of hairlines; nothing rotates except the menu icon lines forming a close mark, and nothing scales above a few percent.

## Responsive

Breakpoints measured in the stylesheet are 640px, 768px, 1024px, 1280px, and 1536px, with the main layout changes at 768px and 1024px. Below 768px: the header shows only the menu button and wordmark; the hero headline clamps to its smallest size and the portrait placeholder moves below it; the hoodie introduction stacks; the process steps stack without pinning, each with its own placeholder; the performance grid is one or two columns; the case-study preview strip narrows to its minimum; the press rows keep headline and arrow but drop nothing essential; and the newsletter form stacks with a full-width field and button. Between 768px and 1024px the process becomes the sticky two-column sequence and the performance grid gains columns. At 1024px and above the case-study and featured panels take their tall viewport-relative heights and the header shows its full link row.

Touch targets are at least 44px tall, including the menu button, carousel Next control, press rows, and footer links. Horizontal scrolling must never occur; the case-study preview strip is clipped by its panel. What was verified for this specification is the homepage structure and stylesheet at desktop and mobile widths; interior pages, the opened menu overlay at every width, and form error states beyond the described behaviour were not separately verified and should be built to the description above rather than assumed to match a reference.

## What does not exist

There is no shop, cart, checkout, price, size selector, or product grid. There is no search, account, sign-in, wishlist, or language switcher. There is no blog index on this page beyond the press list and the Latest link, no article body, no comments, and no author profiles. There are no testimonials, star ratings, client logo walls beyond the six case-study wordmark placeholders, statistics counters, charts, maps, or team photographs. There is no cookie banner, consent dialog, pop-up, chat widget, preloader, age gate, or newsletter modal; the newsletter is an inline band only. There is no dark-mode toggle. The only form is the newsletter email field. The only carousel is the case-study stack, and it does not auto-play. If a component is not described in this specification, do not invent it.

## Build

Build a single page with semantic landmarks: header, nav, main, one section per story beat with an accessible heading, and footer. Use one h1 for the hero headline and h2 elements for section headlines, in order, without skipping levels for visual effect. Implement the sticky process sequence with a tall section and a sticky inner frame on medium screens and wider, falling back to a simple stack below that width and under reduced motion. Implement reveals with an intersection observer that adds a visible class once, then unobserves; elements start at zero opacity with a small vertical offset only when motion is allowed, so content is never hidden if scripting fails. Implement the menu overlay and carousel as real buttons controlling real regions, with aria-expanded on the menu button and an aria-live polite announcement of the current case study. Keep media as labelled placeholder boxes with the stated aspect ratios. No external assets are needed; the page should render offline.

## Verify

Check the page at a narrow phone width, a tablet width, and a wide desktop width. Confirm the header stays fixed and legible over the hero, the white sections, the black panel, and the mint band. Confirm the hero headline, statement, button, portrait placeholder, and scroll label never overlap the header. Scroll the full page and confirm each hairline draws in once, headlines rise and fade once, the process frame pins and advances through all four steps with its progress hairline, and nothing remains invisible after scrolling. Open and close the menu with mouse, touch, and keyboard, including Escape, and confirm focus returns to the menu button. Advance the case-study carousel through all six partners and back to the first, using keyboard only. Submit the newsletter form empty, malformed, and valid, and confirm the error and confirmation states. Enable reduced motion and confirm all content is present without animation. Finally, search the built page for any real brand, partner, publication, or person name, any price, and any non-.example external link; there must be none.
