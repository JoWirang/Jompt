---
title: Tidehall — Winter Greetings from the Swaying Hall
sourceUrl: https://www.schwankhalle.de/
siteType: Art, Culture & Media
author: agot
tags: theatre, programme, accessibility, overlay-menu, marquee
---

# Tidehall — Winter Greetings from the Swaying Hall

## Role

You are a senior front-end engineer building a single-page homepage for a fictional independent performing-arts house. You work from this specification alone: every colour, size, spacing value, trigger, duration, delay, easing curve and fallback below is normative. CDP values were measured in a real browser render and win over declared values; CSS values come from the served stylesheet; JS values are literals from the served script bundle. Do not invent extra sections, extra animation, stock photography, logos, maps, ticket prices, seat plans or checkout flows. All copy in this document is fictional placeholder copy written for the build; use it verbatim or keep its length, rhythm and line breaks if you substitute equivalent fictional wording.

## Goal

Build one responsive homepage that presents a small arts venue, its current seasonal greeting, and a short January programme list. The page must feel like a printed poster that learned to behave like a website: one saturated flat background colour, near-black ink, very large rounded display type, a quiet serif for running text, thick rules between programme rows, two full-screen black overlays (accessibility tools and main menu), and a footer that inverts to black. A visitor must be able to open and close both overlays, toggle three accessibility modes, read eight programme entries in date order, follow a ticket link on the entries that have one, and submit a newsletter form that only confirms in place. Nothing on the page may require a backend, an account, a payment, or a third-party embed.

## Rules

- One page only. In-page anchors and placeholder links use a hash target; do not create routes for programme, service, house, archive, press, imprint or privacy pages.
- No real names, addresses, telephone numbers, ticket prices, currencies, production titles, artist names or venue names anywhere. The fictional venue is Tidehall. The fictional contact address is hello@tidehall.example and it must never end a sentence, so always follow it with more words or punctuation other than a full stop.
- Amounts, if you need any in your own notes, are written in words. No currency symbols anywhere in the build.
- Every image is a labelled placeholder block with visible caption text such as Image placeholder — winter foyer. Do not hotlink photography, do not generate photorealistic people, and do not reproduce any real poster artwork.
- Motion is exactly the motion in the motion table. No scroll-jacking, no parallax, no reveal-on-scroll fades, no hover scaling, no cursor follower, no page-transition wipe.
- The two overlays are native dialog elements or an equivalent focus-trapped layer with the same clip-path opening and closing behaviour, the same Escape-to-close behaviour, and the same reduced-motion and low-stimulus behaviour.
- Accessibility modes are functional, not decorative: simple font, high contrast and low stimulus each change the rendered page immediately and persist for the session only.
- Keep the document language English. All interface labels below are already the fictional English labels to ship.

# Replica Specification

## §1 Palette and type

### Palette

The page background is one flat saturated colour chosen per page load from a fixed set of six, with the seasonal homepage pinned to the pale yellow. Implement the set as data, pin the homepage to the yellow, and expose the active value as the CSS custom property for the background so header, hero, programme rows and footer all read from the same token.

- Seasonal background, pinned on this homepage: #fff87a.
- Rotation set for other pages, not used on this homepage except as documented tokens: #ff6f36, #fff87a, #40e397, #ff82e0, #9a74f2, #59e9ff.
- Ink black: #191919. This is the body text colour, the header background, both overlay backgrounds and the footer background.
- Paper white: #ffffff. This is the text colour on black surfaces and the default background token before the seasonal colour is applied.
- Focus outline colour follows the current text colour; outline width is 0.3rem, style solid, offset 0 by default and offset equal to the outline width on the elements that opt into the larger offset.
- Muted greys exist only inside library chrome that this homepage does not render: #4f4f4f, #222222, #999999, #cccccc and a translucent black at forty percent opacity for an image credit chip. Do not introduce these greys into the page design itself; if your slider or lightbox library needs them, scope them inside that component.
- The hero headline is set in the seasonal background colour #fff87a against the near-black hero field, measured in the browser as the same yellow. Header text is #ffffff on #191919. Footer text is #ffffff on #191919. Programme rows are #191919 text directly on #fff87a with no card fill, no shadow and no rounded corners.

### Type

Two families carry the whole page. Display type is a rounded, slightly condensed sans with tight letter spacing, used for the wordmark, the hero headline, overlay headings and programme titles. Running text is a serif with a tall x-height, used for body copy, dates, navigation links and footer text. A third sans in the bundle is mapped to the serif stack here so the page never shows a third voice.

- Display stack: a rounded display sans, then system sans. Free alternative: Baloo 2 or Fredoka from a public font library, weight four hundred, letter spacing minus 0.05rem on the wordmark.
- Serif stack: a text serif, then Georgia, then serif. Free alternative: Source Serif 4 or Newsreader, weight four hundred, italic for emphasis only.
- Mono is not used. Do not set dates or times in mono; they are serif like everything else.
- Root font size is fluid: clamp with a minimum of 0.625rem, a preferred value of one viewport-width unit, and a maximum of 1.25rem. At a 1920px viewport this resolves so that body text measures 38.4px with a 49.92px line height, a ratio of one point three. At a 390px viewport the hero headline measures 55px.
- Type scale tokens, desktop: largest heading 10rem, second heading 7.5rem, third heading 4rem, large paragraph 3rem, paragraph 2rem, small paragraph 1.5rem.
- Type scale tokens at or below 768px: largest heading 6rem, second heading 5rem, third heading 3.5rem, paragraph 1.75rem, small paragraph 1.75rem, large paragraph stays 3rem. At or below 480px the largest heading drops to 5.5rem, the second to 4.5rem and the third to 3rem. At or below 400px the third heading drops to 2.5rem.
- The hero headline renders at 192px on a 1920px viewport and 55px on a 390px viewport, in the display family, colour #fff87a, line breaks after the first and second lines exactly as written in the hero section below.
- Overlay section headings render at 76.8px on a 1920px viewport in the display family, colour #ffffff.
- The wordmark renders at the third-heading size, display family, letter spacing minus 0.05rem, assembled from five syllable fragments with a gap of half a character between fragments. The fragments are decorative text, not separate links.
- Programme titles use the display family at the third-heading size on desktop and wrap to at most three lines. Dates use the serif at paragraph size. Weekday and time use the serif at small-paragraph size.
- Font feature settings: the design ships with one of three stylistic alternate sets applied to the whole document, chosen per page, plus a plain setting used by the simple-font accessibility mode. Implement this as a document-level font-feature-settings value with three named variants and a normal variant; the homepage uses the first variant. The simple-font toggle switches the document to the normal setting and to the plain serif stack, and switching it off restores the previous variant.

### Spacing, rules and shape

- Page padding token: 2.5rem on desktop, 1rem at or below 768px. Every full-width band uses this token for its inline padding.
- Header height token: 7rem on desktop, 6rem at or below 768px. Scroll padding at the top of the document is 7rem on desktop and 5rem in the compact state, so anchored content never hides under the sticky header.
- Hairline rule: 1px solid #191919. Heavy rule: 4px solid #191919 on desktop, 2px at or below 480px. Programme rows and the hero are separated by the heavy rule; footer columns and overlay lists use the hairline.
- Corner radius is zero almost everywhere. The only round shapes are circles: the icon button is a 5rem circle with a 5rem radius, pagination dots in library chrome are 8px circles, and pill buttons use a 10rem radius. Do not round programme rows, overlays, images or the newsletter field.
- The layout grid is six columns on desktop. Overlay menu groups each span two columns. Text blocks span three columns, offset left or right by three columns depending on variant, and span all six columns at or below 768px.
- No box shadows anywhere on the page. Depth is expressed only by colour inversion and by the overlay covering the page.

## §2 Skip link and header

The first focusable element is a skip link labelled Skip to main content, pointing at the main landmark. It sits at the top-left corner, padding 1rem, background #191919, text #ffffff, paragraph size, translated up by its full height so it is invisible until focused, then it slides down into view. Its transition is specified in the motion table; do not add a second focus style that fights it.

The header is sticky at the top of the viewport, full width, z-index one hundred, background #191919, text #ffffff, inline padding from the page padding token. Inside, a two-column arrangement holds the wordmark on the left and two text toggles on the right: Accessibility and Menu. Each toggle is a real button with an expanded state attribute, a visible label in the serif at paragraph size, and no icon font. The wordmark is five fragments reading Tide, hall, with a line break pattern that stacks the fragments in two rows on narrow screens; the accessible name of the home link is Tidehall home, and the fragments themselves are hidden from assistive technology so the name is announced once.

On scroll, once the page has scrolled any amount greater than zero, the header colours tween to the scrolled scheme and back when the page returns to the very top. This is a colour tween only: the header does not shrink, hide, gain a shadow or change height. The exact duration and trigger are in the motion table. Implement it with a scroll listener that compares the current scroll position with the previous boolean state and only starts a tween when the boolean flips, so continuous scrolling never restarts the animation.

## §3 Accessibility overlay

Activating the Accessibility toggle opens a full-screen overlay: width and height one hundred percent, no border, no margin, padding from the page padding token with no top padding, background #191919, text #ffffff, laid out as a column with a top row, a scrolling content area and a bottom row. The top row holds the heading Accessibility in the display family and a close button labelled Close. The overlay opens and closes with the clip-path wipe in the motion table, and pressing Escape closes it and returns focus to the toggle that opened it.

The content area is a two-column grid on desktop. The left column, headed Display modes, holds three toggle rows. Each row is a button with a pressed state, a label, and a small track with a dot that slides horizontally when the mode changes. The three modes, in order, are Simple font, High-contrast view and Low-stimulus display. Toggling a row flips its pressed state, slides its dot, applies or removes the corresponding document class, and announces the change through a polite live region. The dot travel is forty-eight pixels, from the resting offset to zero or back, with the duration and easing in the motion table.

- Simple font removes the stylistic alternate set, sets font feature settings to normal, and switches display type to the plain serif stack. Layout, sizes and colours do not change.
- High-contrast view forces the background token to #ffffff and the text token to #191919 everywhere, including the hero, so the seasonal yellow disappears entirely while the mode is on.
- Low-stimulus display removes motion: overlay wipes become instant show and hide, icon rotations are cancelled, the ticker stops, smooth scrolling is disabled, and every transition in the motion table is suppressed. This mode is the in-page equivalent of the reduced-motion media query and must compose with it, not fight it.

The right column, headed Accessibility on site, holds six links with a small circular icon each: Accessibility on site, Information in plain language, Information in sign language, Family-friendly offers, Accessibility statement for this website, and How to use this website. These are placeholder hash links. Each link row is separated by a hairline rule in #ffffff at reduced emphasis, text is serif at paragraph size, and the circular icon rotates ninety degrees on hover and on visible focus, exactly like the programme icon buttons, unless low-stimulus mode is on.

## §4 Menu overlay

Activating the Menu toggle opens the second full-screen overlay with the same shell, colours, padding, clip-path wipe and Escape behaviour as the accessibility overlay. Its heading is Menu. Below the heading, three link groups sit side by side on desktop, each spanning two of the six grid columns, and stack vertically at or below 768px. Each group heading is display type at the overlay heading size, and each link under it is serif at paragraph size with generous line height and no underline until hover or focus, when an underline appears instantly with no transition.

- Group one, Programme: Calendar, Event archive.
- Group two, Service: Tickets and reservations, Contact and directions, Food and drink, Accessibility, Press.
- Group three, House: Profile, Team, Spaces, Information for artists, Resident dance company.

Below the groups, a language row offers two links, Deutsch and English, with the current language marked and not linked. The language labels are interface labels only; the page itself stays in English and switching language is a placeholder that does nothing in this build. Closing the menu returns focus to the Menu toggle. Opening one overlay while the other is open closes the first instantly, without a wipe, then wipes the second open.

## §5 Hero

The hero is a full-width band directly under the header, background #191919, separated from the programme list below by the heavy 4px rule. Inside, small serif text at paragraph size reads Tidehall, then the headline in display type, colour #fff87a, three lines: Winter greetings, from the, Tidehall. Line breaks are fixed; do not let the headline reflow into two or four lines at desktop widths. The hero contains exactly one image placeholder block, labelled Image placeholder — winter greeting artwork, with a caption chip in the corner reading Show image. Activating the caption chip opens nothing in this build; it is a button that toggles its own label between Show image and Hide image and fades the placeholder between full opacity and forty percent opacity using the credit-chip timing in the motion table. There is no video in the hero, no background video, no autoplay anything, and no carousel. The served code contains media-player and lightbox library styles, but the homepage renders no player and no lightbox; do not add either.

Hero height is content-driven, with no fixed viewport-height lock. At 390px the headline is 55px and the placeholder stacks below it at full width, never overlapped by text.

## §6 Programme list

Below the hero, on the seasonal #fff87a background, a section heading in serif at paragraph size reads January programme. It is a quiet label, not a display heading, and it sits above the first heavy rule. Under it, eight programme entries in date order. Each entry is a full-width row separated by the heavy rule, laid out as a date block on the left, a title block in the middle, and an optional ticket link on the right. The whole title block is one link with a hash target. Rows have no background change, no lift, no shadow and no arrow slide on hover; the only hover feedback is an underline on the title and the rotation of the circular icon where one is present.

Each date block shows the day and month in serif at paragraph size, the weekday abbreviation below it at small size, and the time range below that at small size. Highlighted entries carry a small filled marker and the word Highlight in visually hidden text. Two entries are highlighted. Six entries carry a ticket link labelled Tickets with a circular icon button beside it; two entries have no ticket link because admission is free or unticketed, and their right column stays empty rather than showing a disabled control.

The eight fictional entries, in order, with their exact fictional copy:

1. Fourteenth of January, Thursday, six in the evening until nine. Title: Supper Table. Subtitle: Take a seat, eat together. Body line: Whatever the weather, we move into the warm and eat together in the foyer. No ticket link. Highlighted.
2. Sixteenth of January, Saturday, six in the evening. Title: Studio Eleven: The Clockwork Garden. Subtitle: Dance theatre, young audience. Body line: A new production by the resident company, with live music and a garden that will not sit still. Ticket link present.
3. Seventeenth of January, Sunday, one in the afternoon. Title: Studio Eleven: The Clockwork Garden. Subtitle: Dance theatre, young audience. Body line: A new production by the resident company, with live music and a garden that will not sit still. Ticket link present.
4. Twenty-second of January, Friday, eight in the evening. Title: Mara and Companions: Bitter-Sweet Songs. Subtitle: Concert performance. Body line: Songs about leaving, arriving, and the rooms in between, sung close to the audience. Ticket link present.
5. Twenty-third of January, Saturday, eight in the evening. Title: Mara and Companions: Bitter-Sweet Songs. Subtitle: Concert performance. Body line: Songs about leaving, arriving, and the rooms in between, sung close to the audience. Ticket link present.
6. Twenty-ninth of January, Friday, eight in the evening. Title: Collective Five Sisters: Room Number Two. Subtitle: Lecture performance. Body line: Two performers introduce themselves and then refuse every label the audience brought with them. Ticket link present. Highlighted.
7. Thirtieth of January, Saturday, three until five in the afternoon. Title: Trailers and Tartlets. Subtitle: Season preview with coffee and cake. Body line: We share what the coming year holds: guest performances from near and far, shows for children and teenagers, local co-productions and special formats. No ticket link.
8. Thirtieth of January, Saturday, six in the evening. Title: Collective Five Sisters: Room Number Two. Subtitle: Lecture performance. Body line: Two performers introduce themselves and then refuse every label the audience brought with them. Ticket link present.

Dates are written in words here; in the rendered page you may set them as compact numerals matching the fictional entries above. Under the eighth row, a single text link reads Full programme, serif at paragraph size, with a circular icon that rotates on hover like the others. There is no pagination, no filter, no search field and no month switcher on the homepage.

## §7 Ticker

Between the programme list and the footer sits a ticker band: a single line of large serif text at the large-paragraph size, height 7rem, overflow hidden, vertically centred, on the seasonal background with a heavy rule above and below. The ticker text is one short fictional sentence repeated: Winter greetings from the Tidehall — see you in the foyer. The text node is cloned five times and the track translates horizontally in a continuous linear loop, the only infinite animation on the page. It pauses on hover and stops under low-stimulus mode and reduced motion, leaving the first copy statically visible. The ticker text is decorative duplication: assistive technology hears the sentence once, and the clones are hidden from it.

## §8 Footer and newsletter

The footer inverts to background #191919 with text #ffffff, inline padding from the page padding token, and a column grid that holds six columns on desktop and stacks at or below 768px. The first column is headed Contact and lists the fictional venue name Tidehall, a fictional street address written as Harbour Lane one hundred and twelve, a fictional postcode and town written as one two three four five Portside, a telephone line written in words as telephone zero one two three, four five six seven eight nine, a tickets line in the same word form, and the contact address hello@tidehall.example followed by the words for general enquiries, so the address never ends a sentence. Do not render real-looking telephone digits, a real postcode or a real street name.

The newsletter block is headed Newsletter. It contains one email field with the visible label Email address, one submit button labelled Subscribe to the newsletter, and a hidden confirmation message. Submitting a valid address prevents navigation, hides the field and button, and shows the confirmation: Thank you. Please check your inbox to confirm your subscription. Submitting an empty or malformed address shows an inline error in words and keeps the form visible. No request leaves the browser; there is no mailing-list provider, no tracking pixel and no consent banner in this build.

The bottom row holds a copyright line reading Copyright Tidehall, with the year written in words as two thousand and twenty-six, plus two placeholder links: Imprint and Privacy. Social links, if you include them, are text links labelled Photo feed and Social page with hash targets; do not use brand icons, brand colours or real profile addresses.

## §8A Motion Table

Trust order for every row: CDP rendered values first, then CSS declared values, then JS literals. Rendered easing is the easing the browser actually ran; declared easing is what the stylesheet or script wrote. Where they differ, build the rendered one and note the declared one in a comment. Library column names the mechanism that produced the motion and a free alternative that reproduces it without a paid licence. Reduced-motion column states the fallback that must ship; low-stimulus mode applies the same fallback on demand.

| # | Trigger | Element and property | From to | Duration | Delay | Stagger | Easing rendered / declared | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Click Menu toggle | Menu overlay clip-path | polygon covering top edge only to polygon covering full frame | 500ms | 0ms | none | ease-in-out / ease-in-out | none, overlay is fixed | Web Animations API element animate; free alternative is the same native API, no library needed | Instant show, no wipe | CDP, two genuine events, open and close |
| 2 | Click close or press Escape in menu overlay | Menu overlay clip-path | full frame polygon to top-edge polygon, then dialog closes | 500ms | 0ms | none | ease-in-out / ease-in-out | none | Web Animations API; free alternative native API | Instant hide | CDP for the pair, JS literal for the reverse keyframes |
| 3 | Click Accessibility toggle | Accessibility overlay clip-path | top-edge polygon to full frame | 500ms | 0ms | none | ease-in-out / ease-in-out | none | Web Animations API; free alternative native API | Instant show | JS literal, same shared overlay routine as row one |
| 4 | Toggle any accessibility mode row | Mode track dot transform translateX | 48px offset to 0, or 0 to 48px when switching off | 250ms | 0ms | none | power4.out rendered as a strong ease-out / declared power4.out | none | GSAP tween; free alternative Web Animations API with cubic-bezier(0.16, 1, 0.3, 1) | Dot jumps instantly to its end position | JS literal |
| 5 | Scroll position crosses zero in either direction | Header colour and background colour | resting scheme to scrolled scheme and back | 250ms | 0ms | none | default ease-out / declared with no easing, library default | Triggered by scroll state flip only, never scrubbed | GSAP tween; free alternative CSS transition on colour and background-color at 250ms | Colours swap instantly | JS literal |
| 6 | Hover or visible focus on a programme ticket link, full-programme link or accessibility link | Circular icon transform rotate | 0deg to 90deg, back to 0deg on leave or blur | 500ms | 0ms | none | ease / declared all 500ms ease narrowed to transform only | none | CSS transition; free alternative is the same CSS, no library | No rotation; underline still appears | CSS |
| 7 | Hover or visible focus on the hero image caption button | Caption icon transform rotate | 0deg to 90deg and back | 500ms | 0ms | none | ease / declared all 500ms ease narrowed to transform only | none | CSS transition | No rotation | CSS |
| 8 | Keyboard focus reaches the skip link | Skip link transform translateY and opacity | translated up by full height and transparent to resting position and opaque | 250ms | 0ms | none | ease / declared all 250ms ease narrowed to opacity and transform | none | CSS transition | Link appears instantly | CSS |
| 9 | Click a dates expander where present in programme detail patterns | Expander panel height and mask | collapsed height to auto height, mask gradient from half to full | 500ms | 0ms | none | power1.inOut / declared power1.inOut as timeline default | none, click only | GSAP timeline; free alternative Web Animations API height tween with ease-in-out | Panel opens instantly at full height | JS literal; the homepage list itself ships expanded, so this row governs the pattern if you reuse it |
| 10 | Hover on the hero image credit chip | Credit chip background colour | transparent to translucent black at forty percent | 250ms | 0ms | none | ease / declared background-color 250ms ease | none | CSS transition | Instant colour change | CSS |
| 11 | Page load, continuous | Ticker track transform translateX | zero to minus one copy width, looping | linear loop, one copy width per cycle | 0ms | five clones, no stagger | linear / declared linear | none, runs regardless of scroll, pauses on hover | GSAP or CSS keyframes; free alternative CSS keyframes translating the cloned track | Ticker static, first copy visible | JS literal for cloning, CSS for the band |
| 12 | Anchor navigation to main content or any in-page target | Document scroll position | current position to target, offset by scroll padding | browser smooth-scroll duration | 0ms | none | browser default / declared scroll-behaviour smooth | This is the scroll behaviour; disabled in the compact television-style variant and in low-stimulus mode | Native CSS; free alternative native CSS | Instant jump | CSS |

Rows that must not be built, because they belong to library chrome the homepage does not render: a lightbox fade with a cubic-bezier(0.4, 0, 0.22, 1) curve, a lightbox spinner rotating in 600ms linear infinite, a slider loading spinner at 1000ms linear infinite, slider pagination dots transitioning transform in 200ms linear, and media-player control fades between 150ms and 1000ms. Their styles exist in the served bundle, which is why they are recorded here, but no element on this homepage starts them, and the browser capture recorded no such events. If you add a lightbox or player later, those values are the ones to use; for this build they are absent on purpose.

Measured capture summary for honesty: the browser session recorded exactly two genuine animation events, both the menu overlay clip-path wipe at 500ms ease-in-out, one opening and one closing, triggered by operating the menu toggle. No loader, spinner, skeleton, consent or player artefacts were counted. Every other row above is a CSS-declared or JS-literal value that the capture did not happen to start, labelled as such in the source column, and must still be built exactly as written.

## Responsive

Breakpoints, from the served stylesheet, in order of frequency and importance: 768px is the main breakpoint with fifty-nine rules, then 1000px, 1200px, 480px, 400px, 340px and 330px for small adjustments. Build mobile-first or desktop-first as you prefer, but the rendered results at these widths must match the following.

- At or below 1200px: overlay link groups tighten their gaps; nothing else changes structurally.
- At or below 1000px: programme rows compress the date block; the ticket link stays on the same row and never wraps under the title.
- At or below 768px: page padding token becomes 1rem, header height token becomes 6rem, type scale drops to the compact tokens in the palette and type section, text blocks span all six columns, overlay groups stack, footer columns stack, the wordmark fragments stack in two rows, and the hero placeholder moves below the headline at full width. The browser capture at 390px wide measured the hero headline at 55px, no horizontal overflow, and a page height of just under three thousand pixels; match that behaviour, with no sideways scrolling at any width.
- At or below 480px: heavy rules thin from 4px to 2px and heading tokens drop again as listed.
- At or below 400px, 340px and 330px: only heading size and date-block spacing adjust; no element is hidden, no label is truncated with an ellipsis, and the two header toggles remain fully tappable at a minimum height of forty-four pixels.

Touch targets are at least forty-four pixels tall; hover feedback always has a focus equivalent.

## What does not exist

- No video, audio player, podcast embed, livestream or background film anywhere on the homepage, even though player styles exist in the bundle.
- No lightbox, gallery, slider, carousel or pagination dots on the homepage, even though those library styles exist in the bundle.
- No consent banner, cookie wall, age gate, newsletter pop-up or exit-intent modal. The only overlays are accessibility and menu.
- No search, filter, calendar widget, month switcher, seat map, basket, checkout, account, login or payment step.
- No prices, fees, discounts, membership tiers or currency amounts in any form.
- No map, directions widget, weather widget, social feed embed or third-party script of any kind.
- No scroll-triggered reveals, parallax, sticky programme rows, progress bar, back-to-top button or cursor effects.
- No dark-mode toggle beyond the high-contrast accessibility mode; the seasonal background colour is the design, not a theme choice.
- No real photography, real poster art, real logos or real people's names, faces or biographies. Every visual is a labelled placeholder.

## Build

Build as a single static page with semantic landmarks: header, nav inside each overlay, main with the hero section and programme section, and footer. Use native dialog elements for both overlays so Escape, focus containment and top-layer stacking come from the platform, and drive the clip-path wipe with the Web Animations API exactly as specified. Keep all design tokens as CSS custom properties on the root element: background colour, text colour, black, white, spacing, header height, the six type sizes, hairline and heavy rule widths, and focus outline width. The seasonal background is applied by setting the background token before first paint so there is no flash of white; in this build the value is pinned to #fff87a, with the six-colour set present as data and a comment explaining the pin.

State is three mode booleans, two overlay booleans and one header-scrolled boolean. Persist modes and font variant in session storage only, restored before first paint, never sent anywhere. The newsletter validates in the browser with no network request.

Free alternatives, no paid licence needed: native dialog plus Web Animations API instead of a modal library, CSS transitions for colour and rotation, the Web Animations API for the mode dot and dates expander instead of GSAP, CSS keyframes for the ticker, and Baloo 2 or Fredoka plus Source Serif 4 or Newsreader instead of the original custom faces. If you use GSAP, its free core suffices.

## Verify

Check the finished page against this list before calling it done, at a 1920px viewport, a 768px viewport and a 390px viewport, with keyboard only, and with reduced motion emulated.

- Background is flat #fff87a, ink is #191919, hero and header and footer and overlays are #191919 with #ffffff text, and the hero headline is #fff87a at 192px on desktop and 55px at 390px wide.
- Header is sticky, wordmark fragments and both toggles are present, scrolling any amount tweens header colours in 250ms and returning to the top tweens them back, with no shrink, shadow or hide.
- Menu overlay opens and closes with a 500ms ease-in-out clip-path wipe from the top edge, Escape closes it, focus returns to the Menu toggle, and the three link groups and language row match the specification.
- Accessibility overlay opens with the same wipe, all three mode rows flip their pressed state, slide their dot forty-eight pixels in 250ms, and visibly change the page: simple font, high contrast removing the yellow, low stimulus removing all motion including the ticker.
- Programme list shows eight fictional entries in order, two highlighted, six with ticket links and two without, heavy rules between rows, underline on title hover, circular icons rotating ninety degrees in 500ms ease on hover and focus, and no row lift, shadow or background change.
- Ticker loops linearly with five clones, pauses on hover, is heard once by assistive technology, and is static under reduced motion and low-stimulus mode.
- Newsletter accepts a valid address, shows the exact confirmation wording, rejects an empty address inline, and makes no network request.
- Skip link is invisible until focused, then slides in over 250ms; every interactive element shows a visible focus outline of 0.3rem.
- No horizontal overflow at 390px, no element hidden at small widths, touch targets at least forty-four pixels tall.
- No real names, addresses, telephone digits, prices, currencies, production titles or photography anywhere; the only contact address is hello@tidehall.example followed by more words, never ending a sentence; every image is a labelled placeholder; there is no video, player, lightbox, slider, consent banner, search, checkout or third-party script.
