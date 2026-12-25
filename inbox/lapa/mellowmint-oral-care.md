---
title: Verdamint — Prebiotic Toothpaste for a Balanced Mouth
sourceUrl: https://revitin.com/
siteType: Health & Wellness
author: agot
tags: toothpaste, prebiotic, oral care, ecommerce, wellness
---

# Verdamint — Prebiotic Toothpaste for a Balanced Mouth

## Role

You are a senior front-end engineer and visual designer building a single-page commerce homepage for a fictional oral-care brand. You work from measured evidence: rendered animation values captured from a real browser session first, stylesheet declarations second, and script literals third. Where a value below is labelled CDP it was observed running in the browser; where it is labelled CSS it was read from a stylesheet; where it is labelled JS it was read from a script bundle. Never present a CSS or JS value as if it had been rendered, and never invent a timing that is not listed.

## Goal

Build a warm, cream-and-sage storefront homepage for Verdamint, a fictional prebiotic toothpaste. The page must feel like a friendly apothecary rather than a clinical dental brand: soft tan surfaces, deep brown text, a golden-yellow accent, rounded pill buttons, generous white space, and product photography placeholders shown as labelled panels. A visitor should understand within one screen that this toothpaste feeds the good bacteria already living in the mouth instead of sterilising everything, see three flavours in two sizes, read why the ingredient list is short, compare the formula against a conventional paste, and reach a newsletter form and footer without ever hitting a dead end. Every section below is required, in this order, with the fictional copy supplied or copy of the same length and tone. Do not use any real brand, person, company, or place name anywhere in the build.

## Rules

- One self-contained page. Semantic landmarks: header, main, section, footer. One h1 only.
- Fictional everything: brand Verdamint, flavours Garden Mint, Warm Cinnamon, and Bright Citrus, founder name, reviewer names, review counts, and prices are all invented for this build.
- Prices are written in words, never with a currency symbol or currency code. Example format: "from thirteen and a half per tube" and "three tubes for eighteen".
- No real photography. Every image is a labelled placeholder panel that states what would be photographed, its aspect ratio, and its alt text. There is no video on this page; do not add one, and do not embed any third-party player.
- Motion follows the table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library plus a free alternative, and a reduced-motion fallback for every row.
- Colour values are given as hex with a leading hash sign. Type sizes are given in pixels with a fluid clamp where the layout is fluid.
- Interactive elements are real buttons and links with visible focus rings. The cart count, flavour cards, comparison list, and newsletter form must work with a keyboard alone.
- Contact details, if shown, use an address at a reserved example domain, for example hello@verdamint.example, and never end a sentence with that address. No telephone numbers and no postal addresses.
- Honour prefers-reduced-motion everywhere, as specified per row in section 8A.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheets and inline style blocks, most frequent first:

- Deep bark brown, primary text and headings: #5F471D.
- Soft gold, announcement bar, badges, and primary button fill: #FFDEA3.
- Warm cream, page background: #FFFBEF.
- Light tan, alternating section background and header surface: #F7EEDE.
- Pale sage wash, ingredient and comparison panels: #E5ECD1, with a near-identical tint #E6ECD3 used on cards.
- Muted sage, secondary accents and check marks: #7E8F72.
- Palest green, large soft background shapes behind product imagery: #DEE9C7.
- Cinnamon clay, limited-edition flavour accent: #CF8C53.
- Mid bark, secondary text on cream: #8B6B3C.
- Deep teal-green, small trust badges and link hover states: #108474.
- Sage mid-tone used in the flavour artwork: #A6BC97.
- Coral, used sparingly for a sale or alert chip only: #FB8077.
- Amber, star ratings: #F6B439.
- Near-black brown, footer text on cream: #403014.
- Pure white #FFFFFF for cards lifted off the cream background, and a neutral grey #7B7B7B for struck-through or muted microcopy.

Use cream #FFFBEF as the default page surface, light tan #F7EEDE for the header and every second section, and white cards with a 16px to 24px corner radius and a very soft shadow. Text is bark brown #5F471D on cream; never place body text in sage on cream, because the contrast is too low. Gold #FFDEA3 is a fill colour, always paired with bark-brown text.

Type: a humanist grotesque sans for body and interface text, in the spirit of a grotesque with open apertures, falling back to a system sans stack; and a soft, slightly old-style serif for display headings, falling back to Georgia and then a generic serif. Do not load any named commercial font file; use a free metric-compatible alternative from a public font library or the system stack, and state which you chose in a code comment. Scale: h1 fluid from 40px on a 390px viewport to 72px at 1440px, line-height 1.05, serif, weight 500. Section h2 fluid 32px to 52px, line-height 1.1, serif. Card h3 20px to 24px, sans, weight 600. Body 16px to 18px, line-height 1.6. Eyebrow labels 12px, uppercase, letter-spacing 0.12em, weight 700, in mid bark #8B6B3C. Buttons 16px, weight 600. Microcopy and prices 14px to 15px. Announcement bar 14px, centred.

Layout grid: content max-width 1280px, side padding 20px on mobile, 40px from 768px, 64px from 1024px. Section vertical padding 56px on mobile and 96px to 120px on desktop. Breakpoints measured in the stylesheets cluster at 640px, 768px, 1024px, 1280px, and 1536px; use those five and no others.

## §2 Announcement bar and header

A slim announcement bar sits above the header on a gold #FFDEA3 surface, bark-brown text, centred, one line on desktop and wrapping to two lines on narrow screens. Fictional copy: "New travel size is here — subscribe and shipping is free on every order." The bar is collapsible: its container animates grid-template-rows over 500ms ease-in-out when dismissed or when the header condenses on scroll, as recorded in section 8A row 5. Provide a small dismiss button with an accessible label; dismissal is remembered for the session only.

Below it, a sticky header on light tan #F7EEDE with rounded bottom corners of about 8px, a soft shadow that deepens once the page scrolls, and a 500ms transition on that shadow, section 8A row 4. Left: the wordmark "Verdamint" in the serif display face at about 28px. Centre on desktop: three navigation links, Shop, Our Story, and Ingredients, each with a dropdown panel on hover and on focus. The Shop dropdown lists the three flavours plus Shop All, and a column of four short trust claims: fluoride free, safe to swallow, balanced biome, clean ingredients. Right: a pill-shaped gold Shop Now button, an Account link, and a Cart link with a count badge starting at zero. Navigation links fade to seventy percent opacity on hover over 300ms, section 8A row 6. On mobile the centre navigation collapses behind a menu button that opens a full-height drawer from the left over 350ms, section 8A row 11; the drawer repeats the flavour links, the trust claims, and the account and wholesale links.

## §3 Hero

The hero occupies the first viewport on cream, split into copy on the left and a layered product composition on the right on desktop, stacked copy-first on mobile. Eyebrow: "Toothpaste, evolved." H1, the only h1 on the page: "The first prebiotic toothpaste, ready for take-off." Supporting sentence: "Verdamint nurtures and balances the natural ecology of your mouth with prebiotic nutrients, vitamins, minerals, and key antioxidants." One gold pill button, "Shop Verdamint", and beneath it a row of four small trust badges with check marks: fluoride free, safe to swallow, balanced biome, clean ingredients. A star row with an invented review count in words, for example "rated by more than nine hundred reviewers", sits under the button.

The right-hand composition is the signature motion of the page. Seven layered placeholder panels, representing tubes and botanical cut-outs at different depths, slide in from alternating sides and fade in over 1000ms with the easing cubic-bezier(0.4, 0, 0.2, 1), staggered by delays of 0ms, 200ms, 300ms, and 500ms. Left-side layers start translated 32px to the right of their resting place, right-side layers start translated 32px to the left, and all start at opacity 0 except the central mint layer, which starts visible and only settles its transform. These are rendered values, section 8A rows 1 to 3. Each placeholder is labelled, for example "Placeholder: mint tube, three-quarter view, portrait crop", with alt text describing the intended photograph. Behind the layers, a large pale-green #DEE9C7 blob shape with a soft edge anchors the composition. Nothing in the hero loops except the limited-edition badge described next, and nothing moves on scroll; the entrance runs once on load.

## §4 Limited-edition flavour band

A full-width band in a deeper tan with cinnamon-clay #CF8C53 accents announces a seasonal flavour. Eyebrow: "New flavour." H2: "Spice things up this autumn." Copy: "The same benefits in a compact tube, convenient and ready to travel with you." Button: "Shop limited-edition cinnamon", gold fill, bark text. A circular rotating badge, a ring of text reading "limited edition, travel size" around a small leaf mark, spins continuously: one full turn every 18000ms, linear, infinite. That rotation was rendered in the browser session and is section 8A row 7. The badge pauses on hover and stops entirely under reduced motion. The band also carries a placeholder panel for the cinnamon tube beside scattered spice shapes. Keep the band to one screen height or less; it is an announcement, not a second hero.

## §5 Product slider

H2: "Toothpaste, evolved." Intro sentence repeating the ecology claim in one line. Below, a horizontal slider of product cards, six cards in the measured page, covering three flavours in a full size and a travel size. Each card: white surface, 20px radius, a placeholder panel for the tube on a tinted wash that changes per flavour, sage for mint, clay tint for cinnamon, pale gold for citrus; flavour and size as the card title, for example "Garden Mint, full size, one hundred grams"; price in words, "from thirteen and a half per tube" for full size and "three tubes for eighteen" for travel size; and a full-width outlined button, "Shop full size" or "Shop travel size", which fills gold on hover over 300ms, section 8A row 8. Card images scale very slightly on hover, transform over 450ms with the default ease, section 8A row 9, and the card shadow deepens at the same time.

The slider shows three cards on desktop, two on tablet, and one and a peek of the next on mobile. It supports drag, swipe, arrow buttons, and keyboard arrows when focused. Slide changes run at a 300ms speed, the slider library default found in the script bundle, section 8A row 12, labelled JS because no slide change was triggered during the rendered capture. There is no autoplay; a commerce slider that moves on its own fights the reader. If you use a slider library, use a free one and name the free alternative in a comment; a hand-rolled scroll-snap track with buttons is an acceptable free alternative and is preferred for weight. Below the slider, a strip of six short claims separated by dots, in uppercase eyebrow type: gluten free, fluoride and SLS free, peanut free, dye free, GMO free, sugar and sweetener free. Above the strip, four benefit words with small icons: better oral health, clean ingredients, balanced biome, safe if swallowed.

## §6 Why prebiotics, and ingredients

Two-column section on light tan. Left: eyebrow "Why prebiotics?", H2 "Prebiotics are fibres that feed good bacteria", and a paragraph explaining that good bacteria create a healthy oral environment, that the effects a person can taste and feel include fresher breath and less sensitive teeth, and that a balanced oral environment is linked in the fictional brand story to wider body health. Right: a placeholder panel showing an abstract neighbourhood of rounded shapes, labelled as an illustration placeholder, never a photograph of a person.

Below, an ingredients grid on cream. Eyebrow: "Clean ingredients." H2: "Nourish your smile the natural way." Six ingredient cards, each with a small circular placeholder icon, a name, and one sentence: tangerine oil, a microbial substrate with a positive impact on the oral environment; vitamin C, an antioxidant that fights decay; a seaweed extract, a prebiotic that balances oral ecology and carries minerals for strong teeth; vitamin E, supporting tissue repair; cranberry seed oil, a calming prebiotic nutrient with essential fatty acids; and a coenzyme, described as a cell-energy helper. Cards sit on pale sage #E5ECD1 with white icon discs. A centred outlined button, "View all ingredients", closes the section. Cards reveal on scroll with a fade and a 16px rise over 350ms, section 8A row 10; the reveal is a stylesheet value, so label it honestly in code comments as CSS-derived, and make sure content is visible if scripts fail.

## §7 Comparison, problems, and the mouth-as-city story

A comparison panel with two columns. Left column header: the fictional brand name. Right column header: "Traditional toothpaste." Rows, each with a check on the left and a cross or a muted "no thanks" on the right: developed by a biologic dentist; prebiotics plus vitamins; balances the oral microbiome; safe if swallowed; no synthetic sweetener, fluoride, or SLS; dye and GMO free; antioxidants included; years of clinical study, stated in words; whitens teeth naturally; supports total body health. The left column sits on pale sage, the right on white with grey text. On mobile the columns stack with the brand column first and each row keeps its check or cross.

Next, a problems grid. H2: "Common oral-health problems can be made worse by conventional toothpaste." Intro: "Switch, and you equip the ecology of your mouth with the tools it needs to look after itself." Six cards: cavities, bleeding gums, sensitive teeth, mouth sores, plaque build-up, and harsh chemicals, each with one sentence of fictional explanatory copy. The measured page repeats this grid twice, once for a slider and once for a static layout; build it once and make it responsive instead of duplicating content for assistive technology.

Then the story section. Eyebrow: "The oral microbiome." H2: "Pretend your mouth is a city." Two paragraphs: neighbourhoods on the teeth, the roof of the mouth, and the gums, each with different microbial residents who want to live in harmony, and when they do, breath is fresh, gums do not bleed, and teeth are strong; traditional pastes are designed to zap every microbe in sight, while the fictional brand story claims years of research showing that good bacteria are exactly that, good. A gold button, "Shop Verdamint", closes the section. A wide placeholder illustration of a friendly city skyline made of rounded tooth-like towers accompanies the copy, clearly labelled as an illustration placeholder.

## §8 Why choose us, reviews, and closing call to action

Three columns on light tan. Eyebrow: "Why Verdamint?" Column one, "No bad ingredients": fluoride, triclosan, and artificial dyes do more harm than good in the name of a quick fix, and the formula is safe if swallowed and delivers actual nutrients. Column two, "Backed by research": founded by a fictional pioneering researcher and biologic dentist, Doctor Mara Ellison, and supported by a long-running programme of clinical study, with the duration written in words. Column three, "Total body health": balancing the ecology of the mouth positively influences the wider system. A "Learn more" link under the columns. The founder is invented; do not use any real clinician name, photograph, or biography.

Reviews section on cream. H2: "Loved by more than seventy thousand smiles." Sub-copy: "Toothpaste so good you will actually look forward to brushing, just ask our customers." Four review cards with five amber stars each, a short invented quote, and an invented first name with a last initial: a parent pleasantly surprised after trying many pastes; a customer whose teeth look noticeably whiter after a month of twice-daily use and who loves the citrus taste; a customer reporting an amazing clean feeling with bright teeth, whose children love it too; and a long-time user whose teeth are strong and who never has issues. Quotes are fictional and must not be presented as real testimonials from real people; add a small line under the grid stating that reviews shown are illustrative. Cards use the same scroll reveal as the ingredient cards.

Closing band on gold #FFDEA3 or deep sage with cream text: H2 "The first prebiotic toothpaste. Try it today." and one gold or cream pill button, "Shop now". Keep it short; the footer follows immediately.

## §8A Motion Table

Source labels: CDP means the value was rendered and recorded in a real browser session, forty-one genuine animation events in the commit-and-interact capture variant after excluding loader, spinner, skeleton, consent, and player artefacts. CSS means the value was read from a stylesheet or inline style block and was not separately rendered. JS means the value was read from a script bundle. Rendered CDP values come first and win over declared values where they differ. Note on easing: for keyframe animations the browser session reports the timing function that actually ran; where a stylesheet declares a named ease but the rendered event reports linear, the table records the rendered linear value and says so. For transitions, the rendered easing matches the declared easing in every row below.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero layered panels, left group, opacity and transform and visibility | Opacity 0 to 1, translateX 32px to 0 | 1000ms, delays 200ms, 300ms, 500ms across layers | cubic-bezier(0.4, 0, 0.2, 1) | Runs once on load, no scroll trigger | Plain CSS transitions; free alternative is the Web Animations API with no library | Panels appear at final opacity and position instantly | CDP |
| 2 | Page load | Hero layered panels, right group, opacity and transform and visibility | Opacity 0 to 1, translateX minus 32px to 0 | 1000ms, delays 200ms, 300ms, 500ms across layers | cubic-bezier(0.4, 0, 0.2, 1) | Runs once on load | Plain CSS transitions; free alternative is the Web Animations API | Final state instantly, no slide | CDP |
| 3 | Page load | Hero central mint panel, opacity and transform | Opacity 1 throughout, transform settles to rest | 1000ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Runs once on load | Plain CSS transitions; free alternative is the Web Animations API | No transform movement | CDP |
| 4 | Scroll past header threshold | Sticky header, box-shadow | Flat shadow to soft lifted shadow | 500ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Triggered by scroll position, reverses at top | CSS class toggle plus transition; free alternative is an IntersectionObserver sentinel | Shadow changes instantly | CDP |
| 5 | Dismiss or condense | Announcement bar container, grid-template-rows | One row height to zero height | 500ms, delay 0ms | ease-in-out | Not scroll-driven | CSS grid-rows transition; free alternative is a max-height transition | Bar hides instantly | CDP |
| 6 | Hover or focus | Header navigation links, opacity | Opacity 1 to 0.7 | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS; no library needed | Opacity changes instantly | CDP |
| 7 | Page load, continuous | Limited-edition circular badge, transform rotate | Rotate 0deg to 360deg, infinite | 18000ms per turn, delay 0ms | linear, rendered and declared agree | None, pauses on hover | CSS keyframes; free alternative is a requestAnimationFrame loop | Badge is static | CDP |
| 8 | Hover or focus | Product and call-to-action buttons, background and visibility | Outlined to gold fill, text stays bark brown | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS; no library needed | Fill changes instantly | CDP |
| 9 | Hover | Product card image placeholder, transform | Scale 1 to about 1.04 | 450ms, delay 0ms | ease | None | Plain CSS; no library needed | No scaling | CDP |
| 10 | Scroll into view | Ingredient, problem, and review cards, opacity and transform | Opacity 0 to 1, translateY 16px to 0 | 350ms, stagger 60ms per card in a row | ease | IntersectionObserver at fifteen percent visibility, once only | CSS transition plus IntersectionObserver; free alternative is a scroll-driven CSS animation where supported | Cards visible immediately | CSS |
| 11 | Menu button tap | Mobile navigation drawer, transform and opacity and visibility | TranslateX minus 100 percent to 0, opacity 0 to 1 | 350ms, delay 0ms | ease | Locks body scroll while open | CSS transition; free alternative is the native dialog element | Drawer appears without sliding | CSS |
| 12 | Arrow, drag, swipe, or keyboard | Product slider track, transform | Current slide offset to next slide offset | 300ms speed, delay 0ms, no stagger | Library default ease, not separately rendered | Horizontal only, page scroll unaffected | A free slider library; free alternative is scroll-snap with buttons, preferred | Slides change instantly, no glide | JS |
| 13 | Hover | Header icons and small controls, transform | Scale 1 to about 1.08 | 200ms, delay 0ms | ease | None | Plain CSS; no library needed | No scaling | CDP |
| 14 | Hover | Decorative underline pseudo-element on links, opacity | Opacity 0 to 1 | 400ms, delay 0ms | ease | None | Plain CSS; no library needed | Underline appears instantly | CDP |
| 15 | Page load, continuous | Slow decorative spin on a soft background shape | Rotate 0deg to 360deg, infinite | 12000ms per turn, delay 0ms | linear | None | CSS keyframes; free alternative is no rotation at all | Shape is static | CSS |

Excluded from the genuine count and from this build: a one-second loading spinner, a review-widget spinner at 800ms, a shimmer placeholder at 1500ms, and an autofill background hack. Those are artefacts, not design motion, and the replica must not reproduce them. No duration, easing, or stagger literals were found in the inline scripts; the only script-side timing is the slider speed in row 12. If a future capture renders the drawer or the card reveal, those rows should be relabelled CDP with the rendered values.

## §9 Footer and cart drawer

Footer on cream with a top border in pale sage. Four link columns: Shop, with the toothpaste and flavour links; About, with about us, ingredients, meet the founder, the science, made with care, press, and reviews; Help, with frequently asked questions, orders, shipping policy, returns, contact, wholesale, and professional partnerships; and Account, with account, reviews, and frequently asked questions. A newsletter block: heading "Newsletter", copy "Receive special offers and a first look at new products", an email input and a subscribe button, with success copy "Successfully subscribed" and error copy "Oops, there was an error submitting, please try again", wired to a local fake handler that validates the address format and shows one of the two messages without sending anything. A closing line with the fictional brand name and year, plus accessibility, privacy, and terms links. The contact address, if shown, is hello@verdamint.example inside a sentence that continues after it.

A cart drawer slides from the right when the cart link is activated, headed "Your cart", showing the empty state "Your cart is empty" and a gold button "Shop Verdamint" that closes the drawer and scrolls to the product slider. Adding a product from a card button increments the header count badge, adds a line item with flavour, size, quantity controls, and a price in words, and opens the drawer. The drawer uses the same 350ms ease slide as the mobile menu, traps focus while open, closes on Escape, and returns focus to the cart link.

## Responsive

At 1536px and above, content stays capped at 1280px with wider cream margins. From 1280px, the hero composition uses its full layered spread and the product slider shows three full cards. From 1024px, navigation is horizontal, the comparison is two columns, and ingredient cards form three columns. Between 768px and 1023px, the hero stacks with copy first and the layered composition below at reduced spread, the slider shows two cards, ingredient cards form two columns, and the footer columns wrap two by two. Below 768px, the header shows wordmark, account, cart, and menu button only; the announcement bar wraps; h1 is about 40px; the slider shows one card plus a peek of the next; comparison, problems, ingredients, and reviews are single column; and the limited-edition band stacks with the rotating badge above the copy. Below 640px, buttons in the hero and closing band are full width, card padding tightens to 16px, and the six-claim strip wraps into two rows of three. No horizontal scrolling at any width; the layered hero panels are clipped by an overflow-hidden hero so their entrance translation never creates a scrollbar. Touch targets are at least 44px tall. The rendered capture could not complete its mobile pass because the page body was not ready when probed, so mobile behaviour above is specified from the stylesheet breakpoints, which cluster at 640px, 768px, 1024px, 1280px, and 1536px, rather than from a rendered mobile measurement; verify it manually at 390px by 844px as part of the checks below.

## What does not exist

- No video, no embedded player, and no autoplay media anywhere on the page.
- No real photography, no photographs of people, and no founder portrait; placeholders only.
- No real brand, flavour, company, clinician, reviewer, or place names; everything is fictional.
- No prices with currency symbols or currency codes; amounts are written in words.
- No account system, checkout, payment form, or order submission; the cart is a local demonstration only.
- No cookie consent banner, chat widget, pop-up discount modal, or exit-intent overlay in the replica, even though commerce pages often carry them.
- No blog, article index, search results page, or product detail page; this is a homepage only, and links that would leave it are inert placeholders with descriptive labels.
- No loading spinner, skeleton shimmer, or page-transition overlay.
- No dark mode. The cream and sage palette is the only theme.

## Build

Build one HTML file with embedded or adjacent CSS and a small amount of vanilla script. Use CSS custom properties for every palette colour in section 1, named by role, for example --ink, --gold, --cream, --tan, --sage-wash, and --sage. Structure the markup in the section order given: announcement bar, header, hero, limited-edition band, product slider, why-prebiotics, ingredients, comparison, problems, story, why-choose-us, reviews, closing band, footer, cart drawer, mobile drawer. Implement the hero entrance with CSS transitions triggered by a class added after first paint, using the exact durations, delays, and easing in section 8A rows 1 to 3, and make the final state the no-script state so content is never hidden if scripts fail. Implement the rotating badge with CSS keyframes at 18000ms linear infinite, pausing on hover. Implement the slider with scroll-snap and buttons, snapping one card at a time, with a 300ms smooth scroll, and honour reduced motion by switching to instant scrolling. Implement card reveals with an IntersectionObserver that adds a visible class once, with a 60ms stagger via transition-delay, and a fallback that shows everything after a short timeout if the observer never fires. Implement drawers with focus trapping, Escape to close, and scroll locking. The newsletter form validates locally and shows the success or error copy without any network request. Keep total script under a few hundred lines; no framework is required, and if one is used it must not change any timing in section 8A. Add comments naming the source label, CDP, CSS, or JS, beside each motion implementation so a reviewer can trace every value back to the table.

## Verify

- Load the page and confirm the hero layers fade and slide in over 1000ms with delays of 0ms, 200ms, 300ms, and 500ms, left layers from 32px right, right layers from 32px left, easing cubic-bezier(0.4, 0, 0.2, 1), running once only.
- Confirm the limited-edition badge completes one turn in 18000ms, linear, pauses on hover, and is static under reduced motion.
- Scroll and confirm the header shadow deepens over 500ms and reverses at the top; dismiss the announcement bar and confirm it collapses over 500ms ease-in-out.
- Hover navigation links, buttons, card images, and header icons and confirm 300ms, 300ms, 450ms, and 200ms timings respectively.
- Operate the slider by arrows, drag, swipe, and keyboard; confirm one-card steps at about 300ms and no autoplay.
- Scroll the ingredient, problem, and review grids into view and confirm a 350ms fade and 16px rise with a 60ms stagger, once only, with content visible when scripts are disabled.
- Open and close the mobile drawer and cart drawer by keyboard alone; confirm focus trapping, Escape handling, and focus return.
- Submit the newsletter form empty, with a malformed address, and with a valid address; confirm the error and success copy and that no network request is made.
- Check 390px, 768px, 1024px, and 1440px widths for stacking, slider card counts, and absence of horizontal scrolling.
- Enable reduced motion and confirm every row of section 8A falls back as specified, with no rotation, sliding, or scaling.
- Search the built files for any real brand, person, company, or place name, any currency symbol or code, and any telephone number; there must be none. Confirm every image is a labelled placeholder and that no video element exists.
- Confirm colour contrast: bark brown on cream and on gold passes for body text, and sage is never used for body text on cream.
