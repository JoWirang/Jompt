---
title: Emberline — Precision Roasting Machines for Serious Roasteries
sourceUrl: https://www.coffee-tech.com/
siteType: Food & Drink
author: agot
tags: coffee roaster manufacturer, dark hero with machine model, cream editorial sections, product catalog cards, testimonial slider
---

# Emberline — Precision Roasting Machines for Serious Roasteries

## Role

You are a senior front-end engineer and motion designer building the homepage of a fictional manufacturer of commercial coffee, cocoa, and nut roasting machines. The reference is a premium industrial catalogue wrapped in an editorial cream-and-ink layout: a dark full-viewport hero built around a large machine model, a cream statement section, four product category cards, three ingredient story panels, a long numbered testimonial slider, a three-column approach section, a journal grid, a closing contact call, and a dark footer. You care about viewport-relative sizing, hairline rules, pill tags, and exact measured timing with honest evidence labels.

## Goal

Build one self-contained homepage that recreates the reference structure and behaviour: a theme-aware fixed header with navigation, language selector, and catalogue button; a dark hero with a two-line display headline, a short supporting line, a catalogue call to action, and a large centred machine visual with a soft glow behind it; an introductory statement with a read-more link; a products section with four category cards and a see-all link; three ingredient panels covering specialty coffee, cocoa, and nuts; a numbered testimonial slider with many short quotes; an approach section split into technology, efficiency, and sustainability; a journal section with article cards; a closing enquiry band; and a dark footer with sitemap columns, social links, and a scroll-to-top control. Every company, person, machine model, place, and figure is invented for the fictional company in the title above. All machine photography, portraits, and article imagery are labelled placeholder panels that keep the sizing and motion specified below; nothing is copied or hotlinked.

## Rules

- Invent every word of visible copy. Do not reuse any real company, person, machine model, street, client, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder panels with short text labels for every machine photograph and portrait, for example a specialty roaster studio photograph placeholder, keeping the aspect handling specified below. The hero machine may be an inline drawn silhouette or a labelled model placeholder panel; do not load an external three-dimensional model file.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example by following it with a short clause. Write money-like figures as plain words with a unit word such as credits, with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Each row is labelled by evidence source: CDP-rendered rows were recorded from a headless browser session that loaded the page, hovered header and button controls, and scrolled the full page height; CSS-measured rows were read from the served stylesheets; JS-measured rows were read from the served scripts. Implement every row faithfully and do not invent extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML of about eighty-two thousand characters, five stylesheet links of which two were exact duplicates and were counted once, six script files, and two rendered capture sessions. No live-browser observation was performed; layout claims come from the served markup and styles plus the capture measurements quoted in the Responsive section. The first capture pass, a plain load with scrolling, recorded two animation events. A second pass that hovered nine visible controls before scrolling recorded twenty-six events, and those hover transitions are the CDP rows in section 8A. The served HTML contains no video element and no moving-image file reference, so this design has no video and no audio anywhere.
- The reference stylesheets contain no reduced-motion branch. Your build still adds the global reduced-motion fallback described in the Responsive section; that fallback is an accessibility requirement of this specification, not a claim about the reference.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1.

# Replica Specification

## §1 Palette and type

- Ink navy-black `#0D0E13`: hero and footer ground, primary text on cream, header ground in its dark theme.
- Cream `#F3EDE3`: main light section ground. Light cream `#FBF8F3`: raised cards and panels on the cream ground.
- Burnt orange `#C8603D`: the single accent, used for small labels, tag highlights, the hero glow tint, and hover fills.
- Beige `#E5E2DD` and product grey-beige `#DCD8D3`: product card grounds. Product hover ground `#EFECE8`.
- Warm grey `#67625E`: secondary text and captions on cream. Mid grey `#6F6F73`: muted metadata.
- Pure white `#FFFFFF`: text and hairlines on the dark ground, always at full or reduced opacity rather than a separate grey.
- Type: the reference declares a primary font variable set to a geometric humanist sans with a neutral sans fallback, and loads both families at weights four hundred, five hundred, and six hundred. Use a free geometric sans for display headlines and Inter or a system sans for body text. Headlines are tight, large, and sentence case; body copy is calm and generously leaded; small labels are uppercase with wide letter spacing.
- Sizing is viewport-relative on desktop: side padding is 4.63vw, the grid gap is 2.89vw, card corner radius is 0.868vw, and tag text is 0.619vw with 0.3vw by 0.5vw padding and a fully rounded pill radius. On mobile the side padding becomes 6.667vw, the grid gap becomes 7vw, the card radius becomes 2vw, and tag text becomes 2.1vw with 1vw by 2vw padding. Keep these proportions rather than converting everything to fixed pixels, because the whole layout breathes with viewport width.
- Buttons come in two forms. Filled buttons are solid ink or cream pills whose pseudo-element fill sweeps on hover. Hollow buttons are transparent pills with a hairline border whose fill layer scales in on hover while the label colour flips. Both forms share the same motion token defined in section 8A.

## §2 Header and language selector

The header is fixed to the top, full width, and theme-aware: over the dark hero it shows white text and a light logo, and once the page scrolls into cream sections it flips to ink text, with the background, padding, logo opacity, navigation colour, and hollow-button colours all transitioning together on the header theme token. The left side carries the wordmark as a simple drawn mark plus the fictional company name. The centre or right carries four navigation links covering about, technology, efficiency, and sustainability, plus a products link. The right side carries a language selector and a hollow catalogue button and a contact button. Navigation links fade their opacity on hover rather than changing colour. The language selector is a custom dropdown: a trigger showing the current language name, and an option list with five invented language entries; each option row transitions its background quickly on hover, and the trigger colour follows the header theme token. On narrow screens the navigation collapses behind a menu button that opens a full-height overlay panel; the overlay height token is the full small-viewport height.

## §3 Hero

The hero fills the first viewport on the ink ground. A soft radial glow sits behind the machine visual, tinted with the burnt orange at low opacity. The headline is two lines of very large display type, an invented claim about roasting reinvented, followed by one supporting sentence about new technology over three decades and a filled catalogue button labelled as an invitation to explore the range. The machine visual is centred and large, occupying most of the hero width, presented as a labelled model placeholder with a loading progress bar beneath it while it settles: the progress container fades out and the bar width eases as loading completes, then the placeholder image hands off to the settled model with a scale-in entrance. Small pill tags naming invented machine families may sit at the hero edges. A text link with an animated underline sits near the hero foot; its underline draws in on the long fade described in section 8A. Nothing in the hero autoplays sound, and there is no video element; the only motion is the entrance, the glow, and hover states.

## §4 Statement and products

The first cream section is a wide statement: a small orange eyebrow label, a large two-or-three-line sentence about pushing the industry forward with revolutionary technology, a paragraph describing machines from small shop roasters to fully equipped industrial lines, and an underlined read-more link. Below it, the products section opens with a heading row pairing an invented beyond-expectations headline with a see-all-products link. Four category cards follow in a row on desktop: specialty roasters, commercial roasters, industrial roasters, and accessories. Each card has a grey-beige ground, a large machine placeholder image, a model-family name invented for this build, a small pill tag naming the category, and a hover state in which the card ground lightens to the hover beige, a pseudo-element layer sweeps behind the image, and the image itself scales slowly. Card tags transition their colour and border colour on hover. The whole grid uses the desktop grid gap token and collapses to a single column on mobile with the mobile gap token.

## §5 Ingredient panels

Three large panels cover specialty coffee, cocoa, and nuts. Each panel pairs a big approach image with a heading and a paragraph about precision, flavour development, and even heat distribution, written fresh for the fictional company. The panels alternate image side on desktop and stack on mobile. Approach images fade and translate slightly as they enter, using the approach-image timing in section 8A. A small feature dialog pattern exists in the reference markup with a close control, a numbered feature label, a title, and a description line; reproduce it as a simple accessible dialog opened from feature hotspots on the machine imagery. Hotspots are small round dots that scale in with a spring-like overshoot curve and deepen their shadow on hover, using the hot-dot timing in section 8A.

## §6 Testimonials

The testimonial section is a numbered slider on cream. Each slide shows a two-digit index, a short invented quote about precision, control, consistency, or support, an author name invented for this build, the machine family they use, and their roastery and city, also invented. Provide at least eight slides even though the reference carries many more; the slider advances with previous and next controls and dot indicators. Slider dots transition their background and text colour quickly, on the dot timing in section 8A. Slides crossfade rather than sliding horizontally, and the section heading pairs the word testimonials with the current index. Keep quotes short, specific, and free of any real person, roastery, or place name.

## §7 Approach, journal, and closing call

The approach section has three columns headed technology, efficiency, and sustainability, each with a short paragraph and a link. The journal section opens with a heading about staying tuned with recent updates and a show-all link, then a grid of article cards. Each card carries a category tag such as guides or news, a headline invented for this build, a two-line excerpt, and an image placeholder that scales slowly on hover while the card itself fades on the blog-card timing. The closing band asks whether the visitor is interested in learning more and offers two buttons, one to the product catalogue and one to contact, using the filled and hollow button forms. The footer returns to the ink ground: a visit-us block with an invented street address written in words, sitemap columns for company pages and product categories, social links as text labels, a copyright line with the fictional company name and the current year, a privacy and terms link, and a scroll-to-top button. Footer links use the same animated underline as the hero text link, and the scroll-to-top control fades its opacity on hover.

## §8A Motion Table

Evidence labels: CDP means recorded in the headless capture sessions; CSS means read from the served stylesheets after duplicate files were counted once; JS means read from the served scripts. Durations are milliseconds. Where the capture reported a linear easing for an animation whose stylesheet declares a custom curve, both facts are stated and the stylesheet curve is the one to implement.

| # | Element and trigger | Property, from to | Duration, delay, easing | Source |
|---|---|---|---|---|
| 1 | Page load overlay on first paint | opacity from one to zero, then removed | 2000ms, delay 0ms, ease | CSS |
| 2 | Document body on first paint | opacity settling to one | 1000ms, delay 0ms, ease | CSS |
| 3 | Hero machine placeholder entrance | transform scale from slightly small to one, opacity to one, forwards | 1200ms, delay 0ms, cubic-bezier(0.36, 0.18, 0, 0.99) | CSS |
| 4 | Hero glow when activated | transform scale in, opacity to one, forwards | 1500ms, delay 0ms, cubic-bezier(0.36, 0.18, 0, 0.99) | CSS |
| 5 | Hero placeholder dismissal after model handoff | opacity to zero, visibility hidden after the fade | 350ms opacity ease, visibility 0ms linear with 350ms delay | CSS |
| 6 | Model loading progress container | opacity to zero when loading completes | 400ms, delay 0ms, ease-out | CSS |
| 7 | Model loading progress bar | width from zero to full as loading advances | 300ms, delay 0ms, ease-out | CSS |
| 8 | Text link and footer link underline on load | underline draw-in, forwards; capture reported linear, stylesheet declares the call-to-action curve | 2500ms, delay 0ms, cubic-bezier(0.60, 0.50, 0, 1) | CDP and CSS |
| 9 | Text link underline on hover | transform scaleX across the link | 650ms, delay 0ms, cubic-bezier(0.60, 0.50, 0, 1) | CSS |
| 10 | Filled and hollow button fill layer on hover | transform sweep of the pseudo-element fill | 600ms, delay 0ms, cubic-bezier(0.60, 0.50, 0, 1) | CDP and CSS |
| 11 | Filled button label and border on hover | color and border-color flip | 600ms, delay 0ms, cubic-bezier(0.60, 0.50, 0, 1) | CDP and CSS |
| 12 | Header theme flip on scroll | background, padding, logo opacity, navigation color, hollow-button color and border | 500ms, delay 0ms, ease | CDP and CSS |
| 13 | Header position adjustment | top offset | 300ms, delay 0ms, ease | CSS |
| 14 | Navigation and list links on hover | opacity dip | 300ms, delay 0ms, ease | CDP and CSS |
| 15 | Buttons in general on hover | opacity dip | 300ms, delay 0ms, ease | CDP and CSS |
| 16 | Button icon image on hover | opacity dip | 200ms, delay 0ms, ease | CSS |
| 17 | Custom cursor circle following the pointer | transform follow, background change on interactive targets | 300ms, delay 0ms, ease | CSS |
| 18 | Custom cursor inner dot | opacity on interactive targets | 300ms, delay 0ms, ease | CSS |
| 19 | Language selector option row on hover | background highlight | 150ms, delay 0ms, ease | CSS |
| 20 | Product card image layer on hover | pseudo-element transform sweep | 600ms, delay 0ms, cubic-bezier(0.63, 0, 0, 0.99) | CSS |
| 21 | Product card image on hover | transform scale up slowly | 1000ms, delay 0ms, cubic-bezier(0.35, 0.01, 0, 0.99) | CSS |
| 22 | Product card tags on hover | color and border-color | 300ms, delay 0ms, ease | CSS |
| 23 | Approach panel image on enter | opacity and transform settle | 600ms, delay 0ms, cubic-bezier(0.46, 0, 0, 0.99) | CSS |
| 24 | Feature hotspot dot on appear and hover | transform with overshoot, box-shadow, opacity | 600ms transform cubic-bezier(0.34, 1.56, 0.64, 1), 600ms shadow ease, 300ms opacity ease | CSS |
| 25 | Journal card on hover | opacity shift | 500ms, delay 0ms, cubic-bezier(0.36, 0.15, 0, 0.99) | CSS |
| 26 | Journal and event card image on hover | transform scale up | 700ms, delay 0ms, cubic-bezier(0.36, 0, 0.15, 0.99) | CSS |
| 27 | Testimonial slider dots on change | background-color and color | 100ms, delay 0ms, ease | CSS |
| 28 | Custom scrollbar track and thumb | track opacity 350ms ease, thumb background 150ms ease | 350ms and 150ms, delay 0ms, ease | CSS |
| 29 | Catalogue heading entrance | transform settle | 600ms, delay 0ms, cubic-bezier(0.50, 0, 0, 0.99) | CSS |
| 30 | Script-driven counters and reveals | duration token read from served scripts, paired with scroll-triggered reveals | 500ms, delay 0ms, easing not stated in script | JS |

Excluded from the table, deliberately: generic framework slider, lightbox, and badge styles that ship with the site builder but are not part of this homepage design, including a lightbox spinner at 800ms linear infinite and lightbox controls at 300ms; duplicate stylesheet copies, counted once; translation-widget script internals; and hover transitions on elements absent from the homepage markup, such as catalogue filter and team-grid rules, which belong to other pages. The capture sessions recorded twenty-six genuine events in the hover pass and two in the plain load pass; no artefact events such as autofill hacks were present, and none are specified.

## Responsive

Desktop capture at a 1920 by 1000 viewport measured a page height of about eleven thousand one hundred fifty-one pixels with six visible buttons in the initial view. Mobile capture at a 390 by 844 viewport measured no horizontal overflow, a hero headline size of 58.5px, and a page height of about seven thousand two hundred eighty-nine pixels. The stylesheet breakpoints cluster at 991px, 768px, 767px, and 479px, with hover-capable and coarse-pointer media queries separating cursor and hover behaviour. Below 768px: side padding, grid gap, card radius, and tag sizing switch to the mobile tokens in section 1; the four product cards and three approach columns stack into one column; ingredient panels stack image above text; the navigation collapses behind the menu button with a full-height overlay; and the custom cursor is disabled on coarse pointers. The hero headline stays very large on mobile, close to the measured 58.5px at 390px width, wrapping to two or three lines without overflow. Reduced-motion fallback, required by this specification: under a reduced-motion preference, disable the load overlay fade, hero scale-in, glow, underline draw-in, image scales, and cursor follow; show all content in its final state immediately; and keep only instant or near-instant opacity changes for state feedback.

## What does not exist

There is no video, no audio, no autoplay media, and no moving-image file anywhere in this design. There is no pricing table, no shopping cart, no checkout, and no account or sign-in flow on the homepage. There is no live chat widget, no newsletter form, and no search overlay. There are no real client logos, no real testimonials, and no real machine photography; every visual is a labelled placeholder. There is no dark-mode toggle for the visitor; the header theme flip is driven by scroll position only. There is no cookie banner specified here, and no analytics or tracking of any kind.

## Build

Build one self-contained HTML document with inline styles and a small inline script. Structure it as header, hero, statement, products, ingredient panels, testimonials, approach, journal, closing band, and footer, in that order. Implement the header theme flip with an intersection observer on the hero, the testimonial slider with buttons and dots plus keyboard support, the language dropdown with proper listbox semantics, the feature dialog with the native dialog element, and the custom cursor only on fine-pointer devices. Use the viewport-relative tokens from section 1 as CSS custom properties with a mobile override block. Name the motion tokens after their roles: a six-hundred-millisecond motion duration with the call-to-action curve, a five-hundred-millisecond header theme duration with ease, a three-hundred-millisecond short duration, and a standard easing curve of cubic-bezier(0.50, 0, 0, 0.99). Free alternatives: Inter for body text, any geometric humanist sans for display, and plain CSS transitions plus the Web Animations API instead of an animation library; if a library is preferred, a free scroll-trigger library may drive reveals but must reproduce the exact durations and curves in section 8A. Scroll behaviour is native document scrolling with reveal-on-enter for approach images and journal cards; do not hijack the scroll wheel and do not add smooth-scroll libraries.

## Verify

Check that the header flips theme when scrolling from the hero into the cream sections and that background, padding, logo, navigation, and hollow buttons transition together over five hundred milliseconds. Hover every button and confirm the fill sweep and label flip run at six hundred milliseconds on the call-to-action curve, and that plain links dip opacity over three hundred milliseconds. Confirm the hero machine placeholder scales in over twelve hundred milliseconds, the glow over fifteen hundred, and the underline draw-in over twenty-five hundred. Hover a product card and confirm the image scales over one thousand milliseconds while its layer sweeps over six hundred. Advance the testimonial slider by button, dot, and keyboard, and confirm the index updates. Resize to a 390px-wide viewport and confirm there is no horizontal overflow, the hero headline is close to 58.5px, cards stack in one column, and the menu overlay opens full-height. Enable reduced motion in the operating system or browser and confirm all entrances are disabled and content is immediately visible. Finally, search the built page for any currency symbol, any real company or person name from the reference, and any external asset request; all three searches must come back empty.
