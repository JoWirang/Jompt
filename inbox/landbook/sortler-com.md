---
title: Rankora — Visual Merchandising for Online Catalogs
sourceUrl: https://sortler.com/
siteType: Tech & SaaS
author: agot
tags: saas, merchandising, catalog, drag-and-drop, pastel-gradient
---
# Rankora — Visual Merchandising for Online Catalogs

## Role
You are a senior front-end engineer building a marketing homepage for a fictional visual merchandising tool. Build one self-contained page with semantic HTML, one stylesheet, and one small script. No framework is required; vanilla CSS and JavaScript reproduce every measured behaviour. Media are labelled placeholder boxes with the exact aspect ratios stated below; never hotlink real photography, logos, or product screenshots.

## Goal
Recreate a light, pastel, conversion-focused SaaS homepage: a fixed white header that hides on scroll down and returns on scroll up, a pink-to-periwinkle gradient hero, a feature grid for catalog sequencing, a benefits row, a platform strip, a call-to-action band, three blog cards, a search-oriented text block with questions and answers, and a footer. Motion is restrained: short ease transitions on interactive elements, an underline that sweeps in from the left on nav hover, and decorative shapes that rotate slowly as the page scrolls.

## Rules
- Every brand, person, platform, and statistic is fictional. The product is Rankora; the demo storefronts are Northwind Outfitters, Velvet Lane, and Toolcrate.
- No currency symbols and no prices anywhere; the only call to action is booking a demo.
- Placeholder boxes carry a visible label such as "Catalog board placeholder, 16 by 10" and a flat pastel fill from the palette.
- All animation values below are measured; do not substitute rounder numbers.
- Respect prefers-reduced-motion: reduce by disabling the rotating shapes and shortening every transition to 1ms.
- Keyboard focus must be visible with a 2px solid #7846ed outline offset by 3px.

# Replica Specification

## §1 Palette and type
Palette, measured from the stylesheet census:
- Ink black #000000 for headings and primary buttons; near-black #222222 for secondary text.
- Paper white #ffffff for the header, cards, and page background.
- Hero gradient: linear-gradient(15deg, #ffe3e5, #bfcbfb), a blush pink into periwinkle.
- Violet accent #7846ed, deep violet #5929c9 for hover states and focus rings.
- Soft section tints: #e9f0fe pale blue, #eee8fd pale violet, #edebfc lavender grey, #f8f6f1 warm cream, #fdedea pale coral, #e9f6fe ice blue, #f1f9ed pale green, #fcf3eb pale sand.
- Hairlines and dividers: #e8e9e9 header border, #dddddd card borders, #f5f5f5 panel fill, #f6f6f6 alt panel fill.
- Muted caption grey #9096a4, mid grey #999999, body-adjacent grey #333333.
Type: one geometric sans family throughout, weights 400 and 600 only, with a system sans fallback stack. Body text is 18px with a 20px line height. The hero H1 is 48px, weight 400, line height 128 percent, left aligned in the hero variant and centred in the centred variant. Section H2 headings run 3vw to 4vw on desktop with weight 600. Card titles are 24px weight 600. Small labels and nav text are 14px; nav links are weight 600. Captions are 12px. Buttons are 18px weight 400 with 110 percent line height. Fluid sizes appear at tablet widths: 3.6vw, 3.4vw, 3.3vw for headings and 1.4vw for lead text. Corner radius: buttons 7px, cards 16px to 24px, pills fully round.

## §2 Fixed header and navigation
The header is fixed at the top, full width, 86px tall, white #ffffff, with a 1px bottom border in #e8e9e9 and z-index 100. Inside, a row holds the Rankora wordmark on the left, centred nav, and a small black demo button on the right. Nav items: Features with a dropdown, Pricing, Resources with a dropdown, and Contact Sales. The Features dropdown lists three fictional storefront platforms (Northwind Commerce, Velvet Cart, Toolcrate Shop) and six retail verticals (Fashion, Jewellery, Equipment and Supplies, Bookshop and Stationery, Health and Beauty, Food and Beverage). The Resources dropdown lists Our Expertise and Blog. Dropdown panels are white cards with 16px radius and a soft shadow; each item row highlights its background over 200ms on hover. The demo button is the small variant of the primary button: black fill, white text, 7px radius. Scroll behaviour: when the page has scrolled more than 5px and the scroll position increased since the last event, the header translates up by its full height; scrolling up removes that state. The transform runs 300ms ease. On mobile the header height is capped between 77px minimum and 77px maximum.

## §3 Hero
The hero sits below the fixed header with an 86px top margin, 70px top padding, and 87px bottom padding, on the 15deg blush-to-periwinkle gradient. Left column: a small violet eyebrow label, the 48px H1 "Visual Product Merchandising Tool for Online Stores", a lead paragraph at 18px explaining drag-and-drop sequencing and smart rules, and two buttons: a black primary "Book a demo" and a white secondary "Watch the tour". Under the buttons, a row of three small proof points with check marks. Right column: a labelled placeholder board, 16 by 10, showing a mock catalog grid of twelve product tiles in pastel tints, with two floating stat chips. Decorative outlined shapes (circles and rounded squares in #7846ed at low opacity) sit behind the board and rotate slowly with scroll progress. The hero content column max width is 1280px with 20px side padding on small screens.

## §4 Optimising strip
A white section headed "Optimizing Product Listings in seconds" with a centred 3.6vw H2 and one paragraph. Below, three numbered steps in a row: connect the catalog, set sequencing rules once, publish and let automation run. Each step card uses a pale tint background from the palette, 24px radius, 32px padding, a 30px step numeral in violet #7846ed, a 20px title, and 16px body text. Cards lift their shadow on hover through the shared 300ms box-shadow transition measured on accordion-style cards.

## §5 Cloud tool feature grid
Headed "A cloud-based tool for merchandisers and store teams", this section presents six feature cards in a two-column alternating layout: each row pairs a text block with a labelled placeholder panel, then swaps sides. The six features: Drag-and-Drop and Product Sequencing; Smart catalog variety rules; Global Sort Options; Manage poor-selling products; Manage low-stock and out-of-stock products; Add dynamic product list blocks anywhere. Body copy explains three working modes: rule-based sequencing, score-based positioning where a higher score places an item higher, and direct drag-and-drop for the most visual control. Placeholder panels use tints #e9f0fe, #eee8fd, #fdedea, #f1f9ed, #fcf3eb, and #e9f6fe in rotation, 16 by 10, 24px radius. A full-width variant of the section repeats the gradient background for one feature row, and a final plain row closes the grid.

## §6 Benefits
A white section titled "Benefits" with five benefit items in a wrapping row: Simplified merchandising; No Coding Required; Built-in emulator; Backup feature; Round-the-clock support. Each item is an icon placeholder disc 56px across in a pale tint, a 20px weight-600 title, and two lines of 16px text. Items are separated by hairlines #e8e9e9 on desktop and stack on mobile.

## §7 Supported platforms and call to action
"All major storefront platforms supported" introduces a logo strip of six fictional platform wordmarks rendered as grey text placeholders at 24px, evenly spaced, on #f5f5f5. The call-to-action band follows on the blush-to-periwinkle gradient: H2 "Ready to level up your store management?", one supporting line, and the black primary button "Book a demo" centred. Band padding is 87px vertical.

## §8 Blog cards
"Latest from the blog" heads three article cards. Each card is a white panel with a landscape thumbnail placeholder (ratio 16 by 10), an overlay layer that fades in on hover, a category label at 12px uppercase, a 24px title, and an author row with a 32px avatar placeholder and the fictional author name. The whole card transitions all properties over 200ms ease; the thumbnail overlay content transitions opacity over 200ms ease; the author link transitions all properties over 200ms ease, changing colour and weight on hover. Fictional posts: "Streamlining your catalog sorting process for improved sales", "Five rules that rescue slow-moving stock", and "How variety rules keep category pages fresh".

## §9 Questions and search text block
A two-column block: left, a long-form text column with H2 "Frequently asked questions" and paragraphs explaining automation of routine catalog tasks (moving popular items up, hiding out-of-stock products, building combinations for upselling, highlighting poor sellers); right, a stacked list of four question rows. Each row is a button with a plus icon that rotates 45 degrees when open, using the measured 200ms transform transition on the accordion icon, and the answer panel expands beneath. Questions cover platform integration, what tasks are automated, how often rules need adjustment, and whether coding is required. Answers are fictional and generic.

## §9B Emulator preview band
Between the benefits row and the platform strip, a wide preview band shows the built-in emulator: a browser-chrome placeholder frame, 16 by 9, with a mock category page inside, flanked by two control chips labelled "Desktop view" and "Mobile view" and a caption explaining that merchants preview the new order before publishing. The frame sits on the pale blue tint #e9f0fe with 24px radius and 48px padding; the inner mock grid uses twelve tiles in the soft tints with two tiles highlighted in violet #7846ed to show pinned positions. Switching the view chips animates the frame width between the wide and narrow proportions using the card shadow transition family at 300ms, and the active chip takes the black fill with white text while the inactive chip stays white with a #dddddd border. This band is a pattern assembled from the measured emulator benefit and card styles; its chip behaviour is specified here as the honest reconstruction, not as a captured state.

## §10 Footer
The footer is white with a top hairline, four link columns (Product, Platforms, Company, Resources), the wordmark, a one-line description, and a bottom row with a fictional copyright line and Privacy and Terms links. Footer links use the underline-trail hover described in the motion table. A small contact link with an arrow sits in the first column.

## §8A Motion Table
Source labels: CDP means rendered events captured in a real browser session at 1920 by 1000 with staged scrolling and hover; CSS means measured in the stylesheet; JS means read from script behaviour. Durations are milliseconds.
1. Header hide and reveal. Trigger: scroll direction change past 5px. Element and property: header wrapper transform. From translateY(0) to translateY(-100 percent) and back. Duration 300ms, delay 0ms, easing ease. Scroll behaviour: direction-aware, state toggles on every scroll event. Library: none needed, a scroll listener toggling one class; free alternative is the same vanilla approach. Reduced motion: header stays visible, no transform. Source: CDP (transform 300ms ease on the header wrapper) and CSS (transition all 300ms ease) and JS (scroll listener threshold 5px).
2. Nav underline sweep. Trigger: hover or focus on a nav link. Element: link ::before bar, transform scale3d. From scale3d(0, 1, 1) with transform-origin 100 percent 50 percent, to scale3d(1, 1, 1) with origin 0 percent 50 percent, so the line enters from the left and exits to the right. Duration 300ms, delay 0ms, easing default ease (no easing token declared). Scroll behaviour: none. Library: pure CSS. Reduced motion: underline appears instantly. Source: CSS.
3. Footer link underline. Same mechanics as row 2 on footer links, duration 300ms, with a negative top margin of 30px on desktop and 4px at or below 1279px width. Source: CSS.
4. Primary button hover. Trigger: hover. Property: background-color, from #000000 to #5929c9. Duration 200ms, easing ease-in-out. Source: CDP (background-color 200ms ease-in-out on both button variants) and CSS.
5. Dropdown item hover. Trigger: hover on a menu row. Property: background-color to #f5f5f5. Duration 200ms, easing default ease. Source: CSS.
6. Blog card hover. Trigger: hover on a card. Property: all properties, principally shadow and border colour. Duration 200ms, easing ease. Source: CDP (thirteen properties transitioning at 200ms ease on the card element) and CSS (transition 200ms shorthand).
7. Blog thumbnail overlay. Trigger: hover on the card link. Property: overlay content opacity from 0 to 1. Duration 200ms, easing ease. Source: CDP (opacity 200ms ease, five occurrences across captures) and CSS.
8. Author link hover. Trigger: hover. Properties: colour, font-weight, font-size. Duration 200ms, easing ease. Source: CDP and CSS.
9. Accordion icon rotation. Trigger: click a question row. Property: icon transform rotate from 0deg to 45deg. Duration 200ms, easing default ease. The icon class was present in the stylesheet but the homepage rows use the same pattern; treat as CSS-measured, not CDP-observed. Source: CSS.
10. Question row hover. Trigger: hover. Property: background-color. Duration 200ms. Source: CSS (class absent from homepage markup, pattern reused).
11. Card shadow lift. Trigger: hover on step and accordion cards. Property: box-shadow. Duration 300ms, easing default ease. Source: CSS.
12. Decorative shape rotation. Trigger: page scroll. Elements: outlined circles and rounded squares marked for scroll-linked interaction, transform rotate. Observed rendered matrices swept through roughly 58 degrees of rotation across the scroll range, progressing continuously with scroll position rather than on a timer. Duration: scroll-linked, no fixed milliseconds; implement as rotation mapped from scroll progress over each section, capped near 60 degrees. Easing: linear with scroll. Library: a scroll listener with requestAnimationFrame; free alternative is CSS scroll-driven animations where supported. Reduced motion: shapes static. Source: CDP frame sampling of computed transforms (19 distinct matrices) plus interaction markers in markup; the underlying runtime drives transforms per frame and emits no discrete animation events, which is why this row has no event duration.
13. Dropdown panel opening. Trigger: hover or click on a nav parent. Property: panel opacity and translateY from 8px to 0. Rendered transform transitions of 300ms ease were captured on unnamed nodes during nav hover; implement panel fade-slide at 300ms ease. Source: CDP (four transform 300ms ease events) with the node identity unconfirmed, labelled honestly.
14. Form label float (pattern only). Property: label top position. Duration 200ms. The class exists in the stylesheet for form pages; include only if a contact form is added. Source: CSS.
15. Smooth scrolling. Anchor jumps animate smoothly via a small smooth-scroll script; implement scroll-behavior smooth on the root, disabled under reduced motion. Source: JS (script present in page).
Explicitly not motion: a generic spin keyframe exists in the base stylesheet for loading indicators; no loader was observed on the homepage, so do not add one.

## Responsive
Breakpoints measured: 1440px and 1280px (wide refinements), 1279px (footer underline margin), 991px (tablet), 767px (large phone), 479px (small phone). At 991px and below, headings switch to fluid sizes (H1 38px, then 8vw at 479px), the feature rows stack with the placeholder above the text, and the nav collapses behind a menu button. At 767px and below, benefit items stack full width, blog cards go single column, and the questions block becomes one column. At 479px, button padding becomes 4vw vertical and button text 3.4vw. Captured mobile pass at 390 by 844: H1 computed 31.2px, no horizontal overflow, page height about 12974px. Header height on mobile is fixed at 77px. Side padding is 20px on small screens.

## What does not exist
No pricing table on the homepage, no video or canvas element, no carousel, no modal, no cookie banner observed, no dark mode, no search box, no language switcher, no testimonial slider, and no loader animation in normal play. Do not invent any of these.

## Build
One HTML file, one stylesheet, one script. Structure: header, main with hero, optimising strip, feature grid, benefits, platforms, call to action, blog, questions, then footer. Use CSS custom properties for the palette. The script contains exactly three behaviours: the direction-aware header toggle with the 5px threshold, the accordion toggle rotating icons, and the scroll-linked shape rotation via requestAnimationFrame with a passive scroll listener. Dropdowns open on hover for pointer users and on click for touch and keyboard, closing on Escape. Placeholder boxes are divs with role img and an aria-label naming the placeholder.

## Verify
Check at 1920 by 1000 and 390 by 844: header hides scrolling down past 5px and returns scrolling up over 300ms; nav underline sweeps left to right in 300ms and exits right; button background shifts in 200ms ease-in-out; blog overlay fades in 200ms; decorative shapes rotate with scroll and stop under reduced motion; H1 is 48px desktop and about 31px at 390px wide; no horizontal scrollbar at either width; every placeholder is labelled; no real brand, platform, or person name appears anywhere.

## Capture honesty
Rendered capture at 1920 by 1000 with staged scrolling and nav hover recorded 65 animation events in the fuller pass and 53 in the standard pass; genuine events were the header transform and padding transitions at 300ms ease, button background transitions at 200ms ease-in-out, blog card and overlay transitions at 200ms ease, author link transitions at 200ms ease, and four unnamed transform transitions at 300ms ease during nav interaction. No consent, loader, spinner, or skeleton artefacts were present to exclude. Scroll-linked decorative rotation emits no discrete animation events in this runtime; it was confirmed by sampling computed transform matrices every 16ms, which showed continuous rotation, so that row is labelled as frame-sampled rather than event-captured. Accordion, question-row, and form-label timings are stylesheet-measured only because those exact classes do not appear in the homepage markup. Mobile values come from a 390 by 844 emulated pass. Colours, type sizes, and breakpoints are stylesheet census values; where a value could not be observed rendered, it is labelled CSS in the motion table.
