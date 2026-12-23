---
title: Velvet Ledger Letter
sourceUrl: https://www.approachabledesign.co/
siteType: Landing Page
author: tole
tags: newsletter, solo-founder, visual-craft, products, dark
---
# Velvet Ledger Letter

## Role

You are a senior front-end builder recreating a single-page, dark, editorial landing page for a fictional newsletter about visual craft for solo founders. Build the page as a faithful structural and visual replica of the reference experience, but with entirely fictional branding, people, products, prices, counts, and copy. Do not copy real names, real product titles, real testimonials, or real wording. The finished page should feel warm, confident, bookish, and quietly playful rather than corporate: a near-black plum ground, peach highlights, violet calls to action, large black-italic serif display type, and clean geometric sans-serif interface text.

## Goal

Produce one complete, responsive homepage that leads a visitor through a short funnel: a sticky header, a centred hero with an email capture form, a large testimonial, a founder introduction, three paid product cards, and a dense multi-column footer. The primary conversion is the newsletter signup in the hero. Secondary conversions are the three product cards. Everything else supports trust: reader avatars, a named testimonial, a short founder biography, and repeated plain-language promises about frequency and the absence of spam.

The page is a single scroll. There is no dashboard, no account area, no article grid on this page, no pricing table beyond the three product prices, no modal, no carousel, and no chat widget. Keep the composition narrow and centred even on very wide screens; the drama comes from typography, colour contrast, generous vertical spacing, and a soft glow behind the hero, not from edge-to-edge imagery.

## Rules

- Use only the fictional copy supplied in this specification. Invent no additional brand names, people, testimonials, statistics, or product claims.
- Use only the measured colours listed in §1. Do not introduce extra hues for decoration, status, or illustration.
- Describe type by character only. Use a heavy black-italic serif for display headings, a rounded geometric sans-serif for headings, labels, navigation, and buttons, and a neutral humanist sans-serif for body copy. Do not name or load a proprietary typeface in a way that identifies the reference.
- Every photograph, portrait, logo, icon, divider, glow, and product cover is a labelled placeholder box with a short caption inside it, for example `[Portrait placeholder: founder, triangular crop]`. Do not fetch stock photography and do not draw a fake logo that imitates a real mark.
- Email addresses and outbound links use the `.example` suffix only, such as `hello@velvetledger.example` and `https://velvetledger.example/newsletter`. Never use a real domain.
- Do not build a cookie banner, consent dialog, privacy popover, age gate, exit-intent overlay, or newsletter modal. The only form is inline in the hero and repeated in spirit in the footer copy.
- Keep motion restrained and evidence-based, exactly as listed in §8A. Do not add scroll-reveal fades, parallax, marquees, counters, typing effects, or looping ambient animation.
- Preserve honest responsive behaviour: one column on small screens, three product columns and a twelve-column footer grid from the medium breakpoint upward, and a hamburger menu below that breakpoint.
- Buttons and links must be real interactive elements with visible focus states. The email field needs a label for assistive technology even if the label is visually hidden.
- Do not add analytics, tracking pixels, social embeds, video players, maps, or third-party widgets.

# Replica Specification

## §1 Palette and type

The page ground is a very dark blue-plum, `#0b0a16`, applied to the whole document so overscroll and the footer share the same ground. Raised panels and product cards sit on a slightly lighter plum, `#1a1928`. Primary text is white, `#fff`, with secondary text rendered as white at reduced opacity rather than as separate grey colours: roughly 80 percent for supporting paragraphs, 70 percent for footer and biography copy, 60 percent for captions, 50 percent for small headings and muted links, and 40 percent for the copyright line. Borders are white at about 10 percent opacity, so hairlines read as faint plum-grey rules on the dark ground.

The warm accent is a pale peach, `#ffccaf`, used for hover text, the testimonial emphasis, card hover borders at half strength, and the pale primary-button variant. Its lighter tint, `#ffe0cc`, is the hover fill for that pale button. The action colour is a saturated violet, `#5148ca`, used for the header signup pill, the hero submit button, product prices in the light panel, and focus rings. Its lighter step, `#6b63d9`, is the hover fill for every violet button. That is the complete palette: seven measured colours. Translucent washes are made only by lowering the opacity of these colours, for example a violet wash at 20 percent behind the founder panel and a peach wash at 50 percent for a hovered card border. Shadows, where present, are soft black at low opacity; do not tint shadows violet or peach.

Display headings use a heavy black-italic serif with tight leading. The hero headline is about 48 pixels on small screens, 60 pixels from the medium breakpoint, and 72 pixels from the large breakpoint, with line-height near 1.1 and balanced wrapping. Section display headings are 30 to 36 pixels. The testimonial is an italic serif-adjacent treatment at 24 pixels rising to 36 pixels, with relaxed leading. Interface headings, navigation, and buttons use a geometric sans-serif at weights 500 to 700; product titles are 20 pixels bold, footer column headings are 14 pixels semibold, uppercase, with wide letter-spacing. Body copy is a neutral sans-serif at an 18-pixel base with line-height 1.6; supporting paragraphs are 16 to 20 pixels. Small print is 14 pixels. Navigation text is 15 pixels medium. Prices are 20 pixels bold in the geometric sans.

Corners are soft but not pillowy everywhere. Cards use a 16-pixel radius, product cards and the mobile menu panel use roughly 16 to 24 pixels, image wells use about 12 pixels, the email field and its submit button use about 12 pixels in the stacked mobile form, and the header navigation pills, signup pill, avatar images, and price badges are fully rounded. Standard buttons in the component set use an 8-pixel radius with 14 by 28 pixels of padding, 16-pixel semibold text, and a 2-pixel border matching the fill.

Layout width is capped at 1200 pixels with 24 pixels of side padding, widening to 32 pixels of side padding on larger screens. The hero text column is narrower, about 896 pixels maximum. The testimonial and founder copy sit in columns near 720 pixels. Vertical rhythm is generous: hero padding about 80 pixels top and bottom on mobile and 128 pixels from the medium breakpoint; testimonial padding 64 to 96 pixels; founder and product sections about 80 pixels, with the product section separated by a hairline top border.

## §2 Sticky header

The header sticks to the top of the viewport, sits above all page content, and has a translucent dark-plum background at about 95 percent opacity with a light backdrop blur and a hairline bottom border. Inside the 1200-pixel container, a single row about 72 pixels tall holds the wordmark on the left and navigation on the right, vertically centred, with 16 pixels of vertical padding.

The wordmark is a labelled placeholder box about 240 pixels wide on desktop, reading `[Wordmark placeholder: Velvet Ledger]`, in white. It links to the homepage. On hover the whole wordmark link fades to 80 percent opacity.

From the medium breakpoint upward, the navigation shows four text links in a row with 8-pixel gaps: “Begin Here”, “Essays”, “Kits”, and “Letter”. Each link is a fully rounded pill with 16 pixels of horizontal padding, 8 pixels of vertical padding, 15-pixel medium geometric sans text, white at full strength, and a white wash at 10 percent opacity on hover. The fifth item, “Join Free”, is a solid violet pill with the same padding, offset by a small left margin, and lightens to the lighter violet on hover. No link is underlined.

Below the medium breakpoint the inline navigation disappears and a hamburger button appears at the right edge: a 24-pixel line icon in white inside a small padded button with a negative right margin so it optically aligns with the container edge. Tapping it toggles a mobile menu panel beneath the header row. The panel is a white rounded rectangle with 24 pixels of padding, containing the same four links stacked, dark text on white, followed by the signup action. The hamburger icon swaps to a close icon while the panel is open, and the button exposes its expanded state to assistive technology. The panel simply appears and disappears; do not animate its height.

## §3 Hero and email capture

The hero section has 80 pixels of vertical padding on mobile and 128 pixels from the medium breakpoint. Behind it, fixed toward the top-right of the viewport, is a large soft glow placeholder: a square-ish area about 80 percent of the viewport width and height, offset so roughly a tenth of it bleeds off the top and right edges, rendered at about 60 percent opacity, non-interactive, and behind the text. Represent it as a labelled placeholder region, `[Glow placeholder: soft violet-peach bloom, top right]`, using only translucent violet and peach washes. It must never cover text or intercept clicks.

Content is centred in a column no wider than about 896 pixels. The headline is two lines of black-italic serif, centred, balanced, reading “Make it look / like you meant it”. Beneath it, a supporting paragraph at 20 to 24 pixels, white at 80 percent, centred, reads: “Start with your point of view, not a borrowed template. Join 3,284 solo founders and consultants three times a week and learn to earn trust, sell with a recognisable voice, and turn rough visuals into a slow clap — without hiring a full-time art director.” Keep the em dash and the three-part rhythm; the sentence is intentionally long and conversational.

Below the paragraph sits the email capture. On desktop it is a white fully rounded bar, maximum width about 672 pixels, with 8 pixels of inner padding: a flexible email input on the left with transparent background, dark text, 20 pixels of horizontal padding, 16 pixels of vertical padding, 18-pixel body text, and placeholder “Your email address”; and a violet fully rounded submit button on the right labelled “Sharpen My Eye”, 16-pixel semibold geometric sans, 24 by 16 pixels of padding, lightening on hover, never wrapping. The input has no visible outline on focus because the bar itself is the focus container; still provide a clear focus ring on the bar for keyboard users. On mobile the bar becomes a stacked form with 16-pixel gaps: the input is a white rounded rectangle of about 12-pixel radius with dark text, and the submit button is a full-width violet rounded rectangle with 18-pixel semibold text and 16 pixels of vertical padding.

Under the form, a centred reassurance line at 14 pixels, white at 60 percent, reads: “Join 3,284 readers. Sent three times a week. No spam, ever.” Above or beside that line, show a row of four overlapping circular reader portrait placeholders, each 40 pixels, with a 2-pixel dark border, negative horizontal spacing so they overlap, and a caption for assistive technology. On hover, each portrait scales to 110 percent and rises above its neighbours. These portraits are labelled placeholders, not photographs of real readers.

Submitting the form with a valid address navigates to a simple thanks state at `https://velvetledger.example/thanks`; an empty or malformed address keeps the visitor on the page with the browser's native validation. While a submission is in flight the button may show a disabled state at 60 percent opacity with a not-allowed cursor. Do not add a success toast, confetti, or a modal.

## §4 Testimonial

The testimonial section follows with 64 pixels of vertical padding on mobile and 96 pixels from the medium breakpoint, centred, in a column no wider than about 720 pixels. At the top is a quote-mark placeholder, 48 pixels wide on mobile and 64 pixels from the medium breakpoint, centred, with 32 pixels of space beneath it: `[Quote mark placeholder]`.

The quote itself is large italic text, 24 pixels on mobile, 30 pixels from the medium breakpoint, 36 pixels from the large breakpoint, relaxed leading, white, reading: “Mara changed how I judge every page I publish. My only regret is not finding her letter before I rebuilt my site twice.” Beneath it, an attribution row centres a 56-pixel circular portrait placeholder beside two left-aligned lines: the name “June Calloway” in semibold white, and the role “Author, The Quiet Funnel” in peach semibold beneath it. The whole block is quiet: no card, no border, no background panel, no star rating, no logo strip.

## §5 Founder introduction

The founder section has about 80 pixels of vertical padding. Its content sits inside a violet wash panel at 20 percent opacity, fully rounded at roughly 24 pixels, padded 32 pixels on mobile, 48 pixels from the medium breakpoint, and 64 pixels from the large breakpoint. Inside, the layout is a flex row from the medium breakpoint: a portrait column about one third wide and a text column about two thirds wide, separated by 32 pixels. On mobile they stack, portrait first, with 32 pixels of space beneath it.

The portrait is a labelled placeholder with an unusual triangular crop, maximum width about 200 pixels, centred in its column: `[Portrait placeholder: founder, triangular crop]`. Keep the triangular silhouette; it is a signature shape on the page. Do not replace it with a circle or rectangle.

The text column opens with a black-italic serif heading at 24 to 30 pixels: “Hello, I am Mara”. Two paragraphs follow at 18 to 20 pixels, white at 80 to 100 percent, relaxed leading. The first reads: “I spent a decade as a creative lead and product storyteller for large consumer brands and early-stage software teams, helping launches reach millions of people without sanding off their personality.” The second reads: “These days I work with founders, writers, and small studios who want a recognisable voice, calmer pages, and visuals that carry their price with confidence.” A third short line may close the panel: “The letter is where I teach the judgement behind that work, three mornings a week.” No signature image, no social icons, and no button inside the panel.

Between the testimonial and this panel, or directly above it, a tall thin divider placeholder may appear: a vertical line motif about 192 pixels tall on mobile and 256 pixels from the medium breakpoint, centred, labelled `[Divider placeholder: hand-drawn vertical line]`. It is decorative and must be hidden from assistive technology.

## §6 Product cards

The product section has about 80 pixels of vertical padding and a hairline top border. A centred black-italic serif heading at 30 to 36 pixels reads “Level up your visual judgement”. Beneath it, a centred supporting line at 16 pixels, white at 60 percent, maximum width about 672 pixels, reads: “Kits and field guides for non-specialists who want polished, recognisable pages without guesswork.” There are 48 pixels of space between that line and the card grid.

The grid is one column on mobile and three equal columns from the medium breakpoint, with 24-pixel gaps. Each card is a group link on the lighter plum panel colour, rounded at about 16 pixels, padded 24 pixels, with a hairline white border at 10 percent opacity. On hover the border warms to peach at 50 percent opacity. Inside each card, an image well with a 4:3 aspect ratio, rounded at about 12 pixels, overflow hidden, and 16 pixels of space beneath it holds a labelled cover placeholder. The cover image scales to 105 percent when the card is hovered. The card title is 20-pixel bold geometric sans, white, turning peach on card hover, with 8 pixels beneath it. A one-sentence description follows at 16 pixels, white at 70 percent. The price sits below in 20-pixel bold violet or peach, and a small fully rounded peach badge with dark 14-pixel medium text may overlap the bottom centre of the image well naming the format, for example “20-day kit”.

The three fictional products are:

1. “The Founder Visual Kit” — “Build a recognisable visual system for your offers in twenty short lessons.” Price $179. Badge: “20-day kit”. Cover placeholder: `[Cover placeholder: stacked brand boards]`.
2. “Thumbnail Field Guide” — “Teardowns, checklists, and over-the-shoulder examples for video covers that earn the click.” Price $39. Badge: “Video guide”. Cover placeholder: `[Cover placeholder: video cover grid]`.
3. “The Reference Shelf” — “Two hundred curated sites, sorted by job, for a steady supply of honest inspiration.” Price $119. Badge: “Curated library”. Cover placeholder: `[Cover placeholder: shelf of site cards]`.

Each card links to its own fictional product address under `https://velvetledger.example/kits/`. Cards have no rating stars, no discount strikethrough, no countdown, and no “best seller” ribbon beyond the small format badge.

## §7 Footer

The footer sits at the bottom of the flex column layout, separated by a hairline top border, on the same dark ground. Inside the 1200-pixel container with 64 pixels of top padding and 64 pixels of bottom padding, a grid runs one column on mobile and twelve columns from the medium breakpoint, with 48-pixel gaps on mobile and 32-pixel gaps above it.

The first block spans five columns: the wordmark placeholder again at a smaller width, a paragraph at 16 pixels, white at 80 percent, reading “Make it look like you meant it. Join thousands of solo founders learning to build recognisable brands and calmer pages without a full-time art director.”, and a second line: “Written by Mara Ellison, a former creative lead and product storyteller.” A contact line may follow: `hello@velvetledger.example`.

The second block spans three columns starting at column seven: a 14-pixel uppercase semibold heading in white at 50 percent, “Quick Links”, then a stacked list with 12-pixel gaps: “Begin Here”, “Essays”, “Kits”, “Letter”, and “Follow on Social”, each white at 80 percent, turning peach on hover, with a small arrow glyph on the social link.

The third block spans three columns: the same style of heading, “Kits”, then the three product names stacked with 12-pixel gaps, white at 80 percent, peach on hover, linking to the same fictional product addresses as the cards.

Below the grid, a bottom bar with 64 pixels of top margin, 32 pixels of top padding, and a hairline top border holds one line at 14 pixels, white at 40 percent: “© 2026 Velvet Ledger Studio. All rights reserved.” There are no payment icons, no language selector, no app badges, and no back-to-top button.

## §8A Motion Table

Motion is limited to short colour, opacity, and scale transitions on interactive elements. There are no keyframe animations, no scroll-triggered reveals, no parallax, and no looping movement in the observed evidence. Durations below are measured values; anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Text links throughout | Colour shifts toward peach or the lighter violet | 200 ms | ease | CDP rendered and measured stylesheet |
| Hover | Navigation pills | Text colour shifts and a background wash fades in at 10 percent white | 200 ms for colour, 150 ms for background | ease for colour, cubic-bezier(0.4, 0, 0.2, 1) for background | CDP rendered |
| Hover | Violet buttons and signup pill | Fill lightens from violet to lighter violet | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered and measured stylesheet |
| Hover | Pale peach button variant | Fill lightens from peach to pale peach tint | 200 ms | Default ease | Measured stylesheet |
| Hover | Wordmark link | Opacity fades to 80 percent | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Hover | Reader portrait placeholders | Scale from 100 percent to 110 percent, rising above neighbours | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Hover | Product card | Border warms to peach at 50 percent, title turns peach | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered and measured stylesheet |
| Hover | Product cover placeholder | Scale from 100 percent to 105 percent inside its clipped well | Not recorded | Not recorded | Measured stylesheet for the scale value only |
| Click / tap | Hamburger button | Mobile menu panel and icon swap appear or disappear instantly | Not recorded | Not recorded | Observed toggle behaviour, no transition declared |
| Submit | Hero submit button | Disabled state at 60 percent opacity while sending | Not recorded | Not recorded | Measured stylesheet for the disabled state only |
| Route change | Whole page | Cross-fade between pages | 250 ms | linear | CDP rendered |
| Page load | Hero headline, form, glow | No entrance animation | Not recorded | Not recorded | No keyframes declared |
| Scroll | All sections | No reveal, parallax, or pinned sequence | Not recorded | Not recorded | No scroll animation declared |
| Focus | Email input and links | Focus ring appears | Not recorded | Not recorded | Measured stylesheet for ring colour only |

Smooth scrolling is enabled at the document level for in-page anchors. Honour reduced-motion preferences by removing the scale and fade transitions and disabling smooth scrolling.

## Responsive

Breakpoints follow a standard utility scale: small at 640 pixels, medium at 768 pixels, large at 1024 pixels, extra-large at 1280 pixels, and a widest step at 1536 pixels, with an additional container step near 781 pixels and a wide step at 1200 pixels. The medium breakpoint at 768 pixels is the one that changes the layout: navigation pills replace the hamburger, the hero headline grows, the founder panel becomes a row, product cards become three columns, and the footer becomes a twelve-column grid. The large breakpoint mainly grows the hero headline to its largest size and increases panel padding.

On a 390-pixel-wide phone, expect a single centred column: hamburger header, 48-pixel headline, stacked white email field and full-width violet button, overlapping portraits, a 24-pixel testimonial, a stacked founder panel with the triangular portrait above the text, three stacked product cards, and a stacked footer. Nothing scrolls horizontally; the glow bleeds off the right edge without creating overflow. On a 1440-pixel desktop, the content column stays capped at 1200 pixels with the hero text narrower still, leaving dark margins on both sides. Touch targets for navigation, the hamburger, and the submit button are at least 40 pixels tall. These behaviours are derived from the measured stylesheet and markup; exact pixel rendering at intermediate widths between breakpoints was not separately verified, so treat fluid spacing between the stated steps as interpolation rather than observation.

## What does not exist

There is no cookie or consent banner, no modal or popover of any kind, no carousel, slider, marquee, ticker, countdown timer, progress bar, or back-to-top button. There is no article or essay grid on this page, no search field, no category filter, no pricing comparison table, no frequently-asked-questions accordion, no logo wall, no statistics band, no video player, no audio player, no map, and no embedded social feed. There are no star ratings, review counts, discount badges, or urgency messages on the product cards. There is no account menu, cart, checkout, or language selector. The founder panel contains no button and no social icons. The footer contains no payment marks and no newsletter form. If a component is not described in the sections above, do not invent it.

## Build

Build a single static page with semantic landmarks: a header with navigation, a main element containing four sections, and a footer. Use one stylesheet with custom properties for the seven measured colours, the two radii that matter most (16-pixel cards, 8-pixel standard buttons), and the type scale. Implement the header as sticky with backdrop blur, the hero glow as an absolutely positioned decorative layer behind the content, the email capture as a real form with a labelled email input and submit button, the mobile menu as a button-controlled disclosure with an expanded state, the product cards as single group links, and the footer as a twelve-column grid from the medium breakpoint. All imagery is labelled placeholder boxes with the captions given above; the triangular portrait and the glow are the only non-rectangular shapes. Links point to fictional addresses under `https://velvetledger.example/`, and the contact address is `hello@velvetledger.example`. Keep the document language English, give the page a descriptive title such as “Velvet Ledger Letter — Make it look like you meant it”, and include a meta description summarising the fictional newsletter. No build-time framework, icon font, or external asset is required; a hand-written page with system serif and sans-serif stacks chosen for the described character is sufficient.

## Verify

Check the finished page at a desktop width near 1440 pixels and a phone width near 390 pixels. Confirm the header sticks and blurs, the navigation pills and violet signup pill appear only from the medium breakpoint, and the hamburger toggles the white mobile panel with its icon swap. Confirm the hero headline wraps to two balanced lines, the email bar is a single white pill on desktop and a stacked field plus full-width button on mobile, and an invalid address blocks submission while a valid one reaches the fictional thanks address. Confirm the four reader portraits overlap, scale on hover, and never cover the reassurance line. Confirm the testimonial, founder panel with its triangular portrait, three product cards with prices and badges, and the twelve-column footer all match the copy and colours in this specification, with exactly the seven measured colours in use. Hover every link, button, portrait, and card and confirm the transitions match §8A, then enable reduced-motion and confirm scale, fade, and smooth scrolling are removed. Finally, confirm there is no horizontal scrolling, no consent banner, no modal, no extra section, and no real brand name, real domain, or non-fictional contact detail anywhere on the page.
