---
title: Kumo Loom
sourceUrl: https://nossara.com
siteType: Shopping & Retail
author: agot
tags: ecommerce, towel shop, product cards, testimonial marquee, editorial commerce
foreignCopy: true
---

# Kumo Loom

## Role

You are a senior front-end engineer and motion designer building a single-page commerce homepage for a fictional Japanese waffle-towel label. Work from measured values only: every colour, size, duration, delay and easing below is an exact number taken from a capture pass, and anything marked "not recorded" must use the stated fallback instead of an invented flourish. Motion rows carry a source label: CDP rendered (recorded from the running page), CSS measured (read from the served stylesheet or inline style), JS literal (read from a script), or not recorded.

## Goal

Build the homepage of Kumo Loom, a fictional label selling one product done properly: certified waffle towels and towel sets woven in the fictional weaving town of Aonami, Japan. The page is a quiet, paper-white editorial shop: a slim announcement bar, a minimal header with a bracketed cart count, a full-bleed hero video under a two-line certified-towels headline, three press quotes, a three-card product row, a craft story with vertical Japanese labels, a certification panel, a towel-set row, a provenance essay, a collections index table, a testimonial marquee, a subscribe band offering fifteen percent off the first order, and a plain footer. All brand names, people, publications, prices and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the brand name Kumo Loom, the invented town Aonami, the invented people, publications and prices exactly as written. Do not substitute real companies, real people or real places.
- No currency symbols and no currency codes anywhere. Every amount is written out in words, for example "fifty-two" for a towel and "free shipping on orders over one hundred twenty".
- Media are labelled placeholder boxes, never photographs of people. Video areas are muted, looping, inline placeholder panels with a centred label such as "Hero towel video placeholder, 16:9" and a poster-colour background; if you wire real video elements, keep them muted, looping, playsinline and preload="none".
- Contact details are fictional. The only email address is hello@kumoloom.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files, no references to source material. Fonts may be loaded from a public font CDN or substituted with the named fallbacks.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table.
- Keyboard access: every interactive element is reachable by tab, product cards and the subscribe form use real links, buttons and inputs, and focus rings use a 2px solid #1a1a1a outline offset by 2px.

# Replica Specification

## §1 Palette and type

Measured palette (design tokens read from the served CSS):

- Ink: #1a1a1a (primary text, headline, buttons).
- Near-black: #000000 (secondary text, hairlines at low opacity, video poster ground).
- Paper: #ffffff (page background, cards).
- Warm paper: #fffefa (alternate section background).
- Bone: #f0efe6 and #f1f0e9 (story and certification panel backgrounds).
- Straw: #ebe2be (small highlight chips and the certification seal ground).
- Stone grey: #70706d (muted captions, colour names, footer text).
- Mid grey: #696969 and #787878 (secondary muted text).
- Hairline grey: #ababa7 (table rules, input borders).
- Charcoal product tone: #3d3b3b. Indigo product tone: #3a4885. Moss product tone: #4f5b42 and #416d4b. These four appear only as product colour swatches and towel placeholder tints.
- Overlay black at thirty percent and fifty percent opacity for image scrims; no other hues are used. The page must stay inside this palette: white, bone, ink, grey, with product tones confined to product imagery.

Type system (measured font stacks):

- Display and headings: "Archivo", "Archivo Placeholder", sans-serif. Headlines are uppercase, tight letter-spacing, weight 500 to 600.
- Body and interface: "Inter", "Inter Placeholder", sans-serif, weight 300 to 500.
- Mono labels: "Fragment Mono", monospace, used for prices, the cart count, table headers and small index labels, uppercase, 11px to 13px.
- Japanese labels: "Noto Sans JP", weight 300, used for the small kana captions beside English labels and for vertical text in the story section.
- Measured sizes: body text 14px and 16px, captions 12px, mono labels 12px to 13px, section headlines 28px to 38px on desktop, hero headline fluid between 38px and 72px. Line height 1.4 for body copy, 1.05 to 1.15 for headlines.
- Letter-spacing: 0.08em to 0.14em on uppercase mono and eyebrow labels; 0 on body copy.

Layout constants: page gutter 24px on desktop, 16px on mobile; content maximum width 1440px; section vertical padding 96px desktop, 56px mobile; hairline rules 1px solid #ababa7 at forty percent opacity; corner radius 0px on cards, buttons and inputs (the design is square-cornered throughout; only the small link circle in §6 is round).

## §2 Announcement bar and header

Announcement bar: a full-width ink #1a1a1a strip, 36px tall, white 12px Inter text centred, two messages side by side separated by 32px: "All orders ship from our overseas warehouse. Free shipping on orders over one hundred twenty." and "SEASON SALE: twenty percent off sitewide. Applied automatically at checkout." On mobile the two messages stack into two centred lines and the bar grows to 56px.

Header: sticky, paper white #ffffff, 64px tall, 1px bottom hairline. Left: the wordmark "KUMO LOOM" in Archivo 600, 18px, letter-spacing 0.12em, followed by a small vertical kana label. Centre-left navigation: "Shop" with a small kana caption under it, and "About" with a small kana caption under it, both 14px Inter 500, ink, 32px apart. Right: the cart control, mono 13px uppercase, rendered literally as "CART" followed by a bracketed count in the form 「 0 」 using corner brackets, count starting at zero. On mobile the navigation collapses behind a "MENU" text button on the left; the wordmark centres; the cart control stays right. The menu button opens a full-width paper panel under the header listing Shop, About, All Products, FAQ and Contact at 20px Archivo with kana captions; panel behaviour beyond opening is not recorded, so use the §8A fallback timing.

## §3 Hero

Full-bleed hero, height 92vh on desktop, 78vh on mobile. Background: a muted looping video placeholder panel (label "Hero towel video placeholder, 16:9") in bone #f0efe6 with a soft towel-texture tint, object-fit cover, poster colour #f1f0e9. A black scrim at twenty percent opacity sits over the lower half for legibility.

Copy block, bottom-left, gutter 24px, white text: eyebrow mono 12px uppercase letter-spacing 0.14em, "ROOTED IN TRADITION, REFINED FOR TODAY"; headline Archivo 600 uppercase, fluid 38px to 72px, line height 1.05, two lines: "AONAMI CERTIFIED" then "TOWELS". Under the headline, a row of three press quotes, each a maximum of 340px wide, 15px Inter italic-free regular, separated by 1px white hairlines at forty percent opacity:

1. "When a towel brand claims to be quick-drying, I am often skeptical, but this one actually is."
2. "I am taking a shower just to use this towel. These are what towels always say they are but never quite live up to."
3. "This is not a brand with hundreds of products. It makes one thing, and it makes that one thing supremely well."

Above the quote row, a mono 11px label "FEATURED IN". On mobile the quotes stack vertically under the headline and the hero grows to fit.

Entrance motion: the headline block and quote row reveal on load; the capture pass recorded two spring-sampled 500ms WAAPI animations on hero containers (see §8A rows 3 and 4). Implement as opacity 0 to 1 with translateY 24px to 0 over 500ms using the spring easing named in §8A.

## §4 Product row: single towels

Section header row: left, Archivo 600 uppercase 28px to 38px, "AONAMI TOWELS", printed twice in the source markup as a doubled heading effect; render it once visibly and once as an aria-hidden duplicate offset by 0px so screen readers hear it once. Right, a mono 12px link "VIEW ALL" with a small kana caption.

Three product cards in a row, gap 24px, each card: image area aspect ratio 4:5, placeholder panel tinted by colourway (grey #ababa7 tint, white #ffffff with hairline border, charcoal #3d3b3b tint), label centred "Waffle towel placeholder, 4:5". Under the image: a mono 11px row with the range "eighteen to sixty-five" left and the format word "Single" right; product title Archivo 500 16px, "Aonami Waffle Towel [Grey]", "Aonami Waffle Towel [White]", "Aonami Waffle Towel [Charcoal]"; a colour name in kana-style small caption under the title (render as small grey text "mouse grey", "white", "ink charcoal"); price row mono 13px: sale price "fifty-two" in ink, compare-at price "sixty-five" struck through in #70706d. A "View product" text link with an underline offset of 4px sits at the card foot. Hover: the image placeholder cross-fades to a second tint panel (the source carries a first and second image per card) over 300ms ease-in-out, §8A row 2.

## §5 Craft story and certification

Story band on bone #f0efe6. Left column, 55 percent width: Archivo 500 24px to 32px paragraph: "We have elevated the bathing experience by reimagining the perfect towel. Our towels are soft, absorbent, and fast drying. Made in Aonami, Japan, with traditional craftsmanship in every thread." Right column: a vertical stack of small Japanese labels in Noto Sans JP 300, 14px, writing-mode vertical-rl, each paired with a short English gloss in mono 11px: "traditional technique", "quick drying", "superior absorbency", "gentle on skin", "a calmer bath", "the ideal towel". The vertical label block appears twice in the source (desktop and mobile variants); render once per breakpoint.

Certification panel on warm paper #fffefa with a straw #ebe2be seal disc, 96px diameter, centred label "Certified seal placeholder". Body copy 16px Inter, maximum width 640px: "Every towel proudly carries the official Aonami Towel Association certification, awarded only to products that meet rigorous standards for absorbency, durability, and craftsmanship. A trusted mark of excellence earned through generations of expertise." Under it a second paragraph: "Aonami towels reflect over one hundred thirty years of Japanese craftsmanship, combining exceptional softness, absorbency, and lasting quality through time-honored techniques and meticulous attention to every detail." A mono 12px caption row reads "Aonami weaving district" and "Southern island, JP". A "READ MORE" link with kana caption, underline offset 4px, closes the panel; the link target is a placeholder anchor.

## §6 Product row: towel sets and the link circle

Same card system as §4 under the doubled heading "AONAMI TOWEL SETS". Three set cards, colourways white, grey, charcoal: title "Waffle Towel Set [White]", "Waffle Towel Set [Grey]", "Waffle Towel Set [Charcoal]"; format word "Set"; price row: sale "seventy-three and sixty hundredths" written in the build as the words "seventy-three point six", compare-at "ninety-two" struck through; range line "ninety-two" alone. Image placeholders labelled "Waffle towel set placeholder, 4:5" with the same 300ms ease-in-out hover cross-fade.

Link circle component (measured custom element, present on every product card): a small circular outline, 40px diameter, 1px solid ink, containing a right-pointing arrow glyph, sitting in a reserved space above the card title. On card hover the reserved space height animates and the circle fades in: space height transition 240ms cubic-bezier(.22,1,.36,1), circle opacity transition 180ms ease, both CSS measured (§8A rows 6 and 7). Under prefers-reduced-motion both transitions are removed entirely; that rule is measured in the served CSS and must be kept.

## §7 Provenance essay and press panel

Two-column essay on paper white. Left: a tall placeholder image panel, aspect ratio 3:4, bone tint, label "Weaving town landscape placeholder, 3:4", with a muted looping video placeholder variant (the source carries a second looping video here, poster frame, preload none) labelled "Loom workshop video placeholder, 3:4". Right: three paragraphs, 16px Inter, line height 1.6, maximum width 560px:

1. "On the southern island, amidst lush nature, lies the mecca of the towel industry: Aonami."
2. "Aonami has long flourished as one of the leading high-quality towel production centers, due in part to its favorable natural conditions. The properties of the water used during production are extremely important for towels, and this town is blessed with pristine fresh subsoil water from the river that runs down from the mountains behind it."
3. "The warm climate and freshwater purity, paired with generations of dedicated craftsmanship, have fostered a unique region that encapsulates the art of towel making."

A "READ MORE" link with kana caption follows. Below the essay, a centred press panel on bone #f1f0e9: Archivo 500 28px to 38px quote, "Elegant, radiant, and utterly captivating.", attribution mono 12px uppercase "THE BATH REVIEW", and a small vertical kana label at the right edge. The panel is duplicated in the source for breakpoints; render once.

## §8 Collections index

Index table section. Heading Archivo 600 uppercase 28px, "KUMO LOOM TOWEL COLLECTIONS". Table with mono 11px uppercase header row "ITEM" and "COLOR", hairline row rules, six rows in this order: Waffle Towel / White; Waffle Towel Set / White; Waffle Towel / Grey; Waffle Towel Set / Grey; Waffle Towel / Charcoal; Waffle Towel Set / Charcoal. Row height 56px, item name Archivo 500 16px, colour mono 12px uppercase right-aligned, each row is a link with a hover background shift to bone #f0efe6 (timing not recorded; use 180ms ease, §8A row 10). A "VIEW ALL" link with kana caption sits under the table. The source repeats this index three times for breakpoint variants, including two rows literally labelled as dummy spacers; render the table once and do not render dummy rows.

## §8A Motion Table

Capture outcome, stated explicitly: CDP capture SUCCEEDED on the first attempt. The running page was recorded while loading and scrolling; 43 animation events were captured, and the mobile pass at 390px width showed no horizontal overflow (scroll width 390px, page height 9670px, no h1 element exists on the page). Rows below reconcile CDP rendered values first, then CSS measured, then JS literal. The stylesheet itself is almost motion-free: eight transition declarations, zero keyframes; nearly all movement is script-driven reveal animation, which is why the CDP column carries the real timings.

| # | Element and trigger | Property, from to | Duration / delay / stagger | Easing | Source | Reduced-motion fallback |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Section blocks and cards entering the viewport on scroll (eighteen elements recorded) | opacity 0 to 1 and transform translateY 24px to 0 | 500ms, delay 0ms, no stagger recorded | ease | CDP rendered, confirmed by inline style transition opacity 500ms ease, transform 500ms ease | Show at final state, no transform |
| 2 | Product card image hover cross-fade, first image to second image (two recorded) | opacity 1 to 0 over the second panel | 300ms, delay 0ms | ease-in-out | CDP rendered, confirmed by inline style transition opacity 0.3s ease-in-out | Instant swap on hover and focus |
| 3 | Hero container entrance on load | opacity and transform, spring settle | 500ms, delay 0ms | spring sampled as a linear() curve, stiffness 100, damping 10 defaults in the animation library | CDP rendered; JS literal for spring defaults | Final state immediately |
| 4 | Header-adjacent container entrance on load | opacity and transform, spring settle | 500ms, delay 0ms | same spring linear() curve as row 3 | CDP rendered | Final state immediately |
| 5 | Announcement or marquee container drift on load | transform, long linear travel | 10000ms, delay 0ms, single iteration recorded; a second 300ms linear animation on the same container delayed 300ms | linear | CDP rendered | No drift; static bar |
| 6 | Link circle reserved space on card hover | height, collapsed to 40px | 240ms, delay 0ms | cubic-bezier(.22,1,.36,1) | CSS measured | transition: none (measured rule) |
| 7 | Link circle itself on card hover | opacity 0 to 1 | 180ms, delay 0ms | ease | CSS measured | transition: none (measured rule) |
| 8 | Subscribe input focus ring and clear button | colour and ring opacity | 150ms, delay 0ms | not stated in the measured declaration | CSS measured | Instant |
| 9 | Hero and workshop videos | muted looping playback, poster first, preload none | continuous loop, duration not recorded | n/a | CSS and markup measured; playback not timed | Poster panel only, no autoplay |
| 10 | Collections index row hover | background paper to bone #f0efe6 | 180ms fallback, delay 0ms | ease | not recorded | Instant |
| 11 | Mobile menu panel open and close | opacity and translateY 8px to 0 | 300ms fallback, delay 0ms | ease | not recorded | Instant toggle |
| 12 | Testimonial marquee travel | transform translateX 0 to minus fifty percent, duplicated track | duration not recorded; use 40000ms linear infinite as the build value and label it a fallback in code comments | linear | not recorded (track duplication measured in markup) | Static grid of the six quotes |

Library note: the page is built with a component site builder whose animation runtime drives rows 1 to 5 through the Web Animations API; spring defaults stiffness 100, damping 10, mass 1, bounce 0.3 were read as JS literals. A free equivalent is the Motion library (motion.dev) animate function with type spring, or plain WAAPI element.animate with the durations above; either reproduces the recorded values. No smooth-scroll library was detected; scrolling is native. IntersectionObserver-style viewport entry triggers row 1; threshold values were not recorded, so use threshold 0.15 with a root margin of 0px 0px minus ten percent.

## §9 Testimonials

Marquee band on warm paper #fffefa, top and bottom hairlines. Six testimonial cards, each 420px wide, 32px padding, white background, hairline border, duplicated once for the loop (the source repeats the set four times across breakpoint variants; two copies are enough for a seamless loop). Card structure: name Archivo 500 15px, place mono 11px uppercase #70706d, quote 15px Inter line height 1.55. Fictional set:

1. Maren L., Cedar Hollow. "I recently stayed at a hotel that carries these towels. The towels were, no joke, the best part of my stay. I had to look them up and purchased a couple of sets. Plus, they look really good hanging in my bathroom. Love the texture and the colour."
2. Tomas B., Port Ellery. "Big fan of these towels. The size is perfect. Most bath towels are way too small for me, but bath sheets are way too big and bulky. These are right in the towel size sweet spot. They dry fast and stay fresh for longer. Highly recommend."
3. June K., Alder Falls. "Let me start by saying these are hands down the best towels I have ever owned. I got them as a gift and was hesitant about the texture, but they are incredibly soft and feel great. They actually dry your skin instead of just spreading water around."
4. Wrenna D., North Quay. "I am very picky about towels, and I have spent years trying to find a waffle towel that gets everything right. This is it. Not too thin, not too heavy, and that lovely balance of softness and texture without feeling scratchy."
5. Rob H., Lake Cottage District. "We got these for our lake cottage, and I honestly cannot imagine a better towel for summer. Drying off never felt like much of a treat before, but now it does. These towels are just a real pleasure to use."
6. Stefan A., Grainfield Vale. "My favourite thing about these towels is how they feel on my skin. There is just enough texture to give a gentle scrub, but they never feel rough. I get dry quickly, with a little exfoliation along the way."

Marquee motion is §8A row 12. Pause the marquee on hover and on focus within.

## §10 Subscribe band and footer

Subscribe band on ink #1a1a1a, white text, centred: Archivo 500 24px to 32px line "Subscribe. Fifteen percent off your first order." Under it an email form: one email input, 320px wide, 48px tall, transparent background, 1px solid white at fifty percent, white 14px text, placeholder "Email address"; submit button paper white, ink text, mono 12px uppercase "SUBSCRIBE", 48px tall, square corners. A note under the form in 12px #ababa7: "One letter a month. Write to hello@kumoloom.example for trade enquiries and we reply within two working days." The form is duplicated in the source for breakpoints; render once. Submission behaviour is not recorded; on submit, replace the form with the line "Thank you. Your fifteen percent code is on its way." without a page reload.

Footer on paper white, top hairline, four columns on desktop: wordmark column with "KUMO LOOM" Archivo 600 18px and the line "Quietly made." in 14px #70706d; Products column headed by a kana caption and "All Products"; Brand column headed by a kana caption with "About Kumo Loom", "Contact", "TRADE"; Other column headed by a kana caption with "FAQ", "Taxes and Duties", "Return Policy", "Shipping and Delivery". Link text 14px Inter, ink, 12px row gap. Bottom row: mono 12px "©2026" left, payment-method placeholder chips right (six small 36px by 24px hairline boxes labelled "Pay" in mono 9px; the source carries payment icons, render labelled placeholders only). The footer is repeated three times in the source markup; render once.

## Responsive

Breakpoints measured in the served CSS: desktop at 1200px and above, tablet 810px to 1199.98px, mobile at 809.98px and below. A hover-capable fine-pointer media query gates hover effects.

- At 1199.98px and below: product rows go from three cards to two, the third card wrapping full width; essay columns stack with the image first; footer columns go to two.
- At 809.98px and below: announcement messages stack (bar 56px); header shows MENU button, centred wordmark, cart right; hero 78vh with stacked quotes; product cards single column, gap 32px; story vertical labels become a horizontal row of glosses; index table rows stay 56px with colour right-aligned; testimonial cards 320px wide; subscribe input and button stack full width; footer single column.
- CDP mobile pass at 390px: no horizontal overflow, scroll width equals viewport width, page height 9670px. Keep overflow-x hidden on the marquee track only, never on the body.
- Touch targets: cart control, menu button, card links and table rows at least 44px tall on mobile.

## What does not exist

- No h1 element exists on the source page; the hero headline is styled text. In the build, use an h1 for the hero headline anyway for accessibility, styled identically.
- No prices with currency symbols or codes in the build, even though commerce pages usually show them; amounts are words only.
- No photographs of people, no real product photography, no real payment logos, no real press logos. The "FEATURED IN" row is text quotes only.
- No cart drawer, checkout, account, search, language switcher, cookie banner or chat widget was recorded on the homepage; do not invent them. The cart count stays at zero and the cart control is a placeholder link.
- No smooth-scroll hijacking, no parallax, no scroll-jacking sections, no preloader. Scrolling is native.
- No dummy rows in the collections index and no duplicated sections; source breakpoint duplicates are rendered once each.
- No dark mode and no theme toggle.

## Build

Single self-contained page. Semantic landmarks: header, nav, main, section per numbered block, footer. Fonts: Archivo, Inter, Fragment Mono and Noto Sans JP from a public font CDN with the fallbacks in §1. Implement reveals with IntersectionObserver adding a visible class that transitions opacity and transform over 500ms ease (§8A row 1); hero entrance with WAAPI element.animate at 500ms using a spring-sampled linear() easing or the Motion library spring with stiffness 100 and damping 10 (§8A rows 3 and 4). Product hover cross-fade and link-circle timings exactly as §8A rows 2, 6 and 7. Videos: muted, loop, playsinline, preload="none", poster colour bone, labelled placeholder panels if no video file is supplied. Marquee: duplicated track, translateX loop, pause on hover and focus-within, fallback duration labelled in a code comment. Subscribe form: client-side only, success line swap, no network call. All copy, names and amounts exactly as specified; amounts in words; the single email address mid-sentence.

## Verify

- CDP outcome restated: capture succeeded on attempt one, 43 animation events, mobile 390px with no horizontal overflow. If your build produces reveal timings other than 500ms ease, card cross-fades other than 300ms ease-in-out, or link-circle timings other than 240ms cubic-bezier(.22,1,.36,1) and 180ms ease, the build does not match the capture.
- Check the palette: only the §1 hex values appear; product tones appear only inside product imagery.
- Check every amount is written in words and no currency symbol or code appears anywhere, including the announcement bar, cards and subscribe band.
- Check the cart control renders the bracketed zero count, the doubled section headings are heard once by a screen reader, and the collections index has exactly six rows.
- Check prefers-reduced-motion: reveals appear at final state, the link circle has no transition, the marquee is a static grid, videos show poster panels only.
- Check 390px, 810px, 1200px and 1440px widths for the §Responsive layout changes and zero horizontal overflow.
- Check keyboard order: announcement links, header nav, cart, hero, product cards in order, index rows, subscribe input and button, footer links, each with a visible 2px focus ring.
