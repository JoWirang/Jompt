---
title: Hushbloom Living
sourceUrl: https://gob.earth/
siteType: Shopping & Retail
author: tole
tags: earplugs, single-use, product-grid, comparison-table, reviews
---

# Hushbloom Living

## Role

You are a front-end developer building a two-view commerce site for Hushbloom, a fictional maker of single-use everyday products that begins with compostable earplugs and a small carrier case. The build is one self-contained page holding two clearly separated views in sequence: a homepage that sells the collection, then, after the homepage footer, an About view anchor-linked from the navigation. The homepage runs navigation, a full-bleed photographic hero, a short intro line, a three-product grid, a black bundle band, a black press band, a comparison table, a short statement, a row of nine review cards, a collection band, and a black footer with a newsletter field. The About view runs its own full-bleed smoky hero, a sequence of stacked manifesto sections, an advisor row, a closing collection band, and the same footer again. Add nothing beyond this specification: no blog, no account dashboard, no checkout flow, no chat widget, and no extra product lines.

## Goal

One self-contained page that feels like a loud poster for a very quiet product. A saturated sky-blue photographic hero carries a huge white condensed headline at the lower left and an oversized soft white wordmark at the upper right, under a thin black navigation strip. Below it the page turns mostly white and black: product photographs on white with grey price pills and bright blue purchase pills straddling their lower edges, then full-width black bands for the bundle offer and the press names, a plain comparison table, review cards in a horizontal row, and a black footer. The About view inverts the mood with a smoky blue-black hero and split headline, then plain stacked statements. Motion is restrained and measured: heading and text reveals sweep through a vertical mask, navigation links brighten, product photographs crossfade to a second view on hover, the page itself fades on view change, a search dialog backdrop fades, and on small screens a full-screen menu fades in while its three-bar toggle folds into a cross. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, people, publications, places, prices, and copy written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. White, black, and greys beyond the measured near-black are carried in words and mixed from the measured colours at partial opacity where a field is needed.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the press names drifting, for the review row auto-moving, for the bundle button hover fill, or for the newsletter submission result.
- Respect reduced-motion preferences: when reduced motion is requested, show every heading, product, band, and card settled and sharp at once, with no mask sweep, no page fade, and the menu and search dialog appearing and disappearing instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@hushbloom.example and the press address is press@hushbloom.example.
- Photographs are labelled placeholder panels describing the image in words, for example "Placeholder: woman against a bright blue background, one hand raised to her ear". Never embed or hotlink real photography.
- No banner, popup, discount prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Two sentences in the copy below end mid-thought exactly as written; reproduce them unfinished and do not complete them.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Bright sky blue #14c7ff: the hero photographic field, the purchase pills on the product cards, and the filled hover state of the bundle button.
- Deep sea blue #066da1: the darkest blue accent, for quiet links and small marks on white.
- Harbour blue #136f99: a mid blue for secondary accents and the deeper tones described inside the smoky About hero placeholder.
- Lagoon blue #1990c6: a mid-bright blue between the sky and harbour tones, for hover and active accents.
- Pale sky #67dbff: the lightest blue, for soft highlights on black bands and the upper glow described in the About hero placeholder.
- Near-black #121212: the navigation strip, the bundle band, the press band, the footer, and primary text on white.

White is the page ground for the product area and the colour of the hero headline, the giant wordmark, and text on the black bands; it is carried as plain white in words, with no additional hex value introduced for it. The price pills are a mid grey and the product photographs sit on a pale grey, both described in words and mixed from the near-black at partial opacity over white. The About hero is a smoky blue-black abstract field, described on its placeholder label and toned from the measured blues and near-black; do not introduce smoke, skin, or packaging colours as hex values to paint any photograph.

Typography by character only, never by name. Headlines are a very bold, tall, condensed sans-serif set in all capitals, tight enough that multi-word headlines stack into solid blocks. Body copy is a regular serif at a calm reading size, which gives the manifesto sections their editorial contrast against the shouting headlines. Navigation items, price pills, purchase pills, table labels, and other small labels are a small condensed sans-serif in capitals with modest tracking. The giant hero wordmark is the exception: a huge, soft, rounded lowercase blob lettering, white, cropped by nothing and floating over the photograph at the upper right. Corners are mostly square; the price and purchase pills are fully rounded, the search dialog is barely rounded, and product photographs keep square corners. Review cards and table rows are separated by hairlines rather than shadows.

## Navigation

A thin near-black strip runs across the very top of both views, over the hero photograph. Its items, in order, are "HUSHBLOOM", "SHOP", "ABOUT", "SEARCH", "ACCOUNT", and "SHOPPING BAG", all in the small condensed capitals. "HUSHBLOOM" is the brand mark and returns to the top of the homepage; "ABOUT" anchor-links down to the About view; "SHOP" anchor-links to the product grid; "SEARCH" opens the search dialog described below; "ACCOUNT" and "SHOPPING BAG" are plain labels with no destination beyond an in-page anchor, because no account or bag view is part of this build. Resting navigation links sit at reduced white strength over the black strip and brighten to full white on hover and focus at the measured 220 ms timing with a cubic-bezier(0.5, 1, 0.89, 1) curve; the current view's item rests at full white. On narrow screens the strip collapses to a three-bar menu toggle at the left, the brand mark, and the shopping bag label at the right, and the toggle opens the full-screen menu described in the motion table. Nothing else stands in the navigation: no announcement bar, no currency picker, no social icons.

## Search dialog

Activating "SEARCH" opens a centred dialog over a dimmed backdrop. The dialog is a white panel, no wider than a comfortable reading column and inset from the viewport edges on small screens, holding a single search field with a plain label and a close control. Its backdrop fades in and out at the measured 650 ms timing with a cubic-bezier(0.4, 0, 0.2, 1) curve, and rendered sampling caught the panel itself settling from slightly scaled down and transparent to full size and opaque alongside the backdrop, so pair the backdrop fade with that gentle scale-and-fade on the panel at the same 650 ms timing. No search results, suggestions, or popular-search list were recorded, so build none: the field accepts text, the close control and the Escape key dismiss the dialog, and focus returns to the "SEARCH" control. The shopping bag label likewise opens nothing recorded; keep it a quiet label.

## Homepage hero

The homepage opens with a full-bleed photographic hero that fills the viewport. The placeholder panel is labelled "Placeholder: woman against a bright blue background, one hand raised to her ear, calm expression". The photograph's field is the bright sky blue #14c7ff. At the lower left, in huge white condensed capitals, stands the headline "TOOLS FOR QUIETER DAYS". At the upper right floats the giant white blob wordmark "hushbloom" in soft rounded lowercase, large enough to read as a graphic shape rather than a logo. The thin black navigation strip sits over the top of the photograph. The hero photograph and headline are fully visible on load with no long fade; do not add an entrance veil, a scroll cue, a price flash, or a call-to-action button inside the hero, because none belongs there. The only motion associated with the hero is the heading mask reveal described in the motion table, which sweeps the headline lines into view through a vertical mask at 850 ms.

## Homepage intro

Directly under the hero, on white, a short serif intro paragraph begins the argument. It reads, and ends mid-sentence exactly as written: "The single-use products you reach for every day have barely changed in decades. We have rebuilt them for the". Do not complete the sentence, do not add a second paragraph, and do not attach a button to it. The line sits in a narrow measure with generous white space around it, so the unfinished thought hangs for a moment before the product grid answers it.

## Product grid

Three products stand in a three-column grid on white, one card per column, with even gutters. Each card is a square-cornered product photograph on pale grey, a grey price pill and a bright sky-blue #14c7ff purchase pill overlapping the photograph's bottom edge side by side, then the product category and name below in condensed capitals, then a one-line serif description. Hovering or focusing a card crossfades the photograph to a second view of the same product: rendered capture recorded that hover image layer fading in opacity at the measured 220 ms timing with a cubic-bezier(0.5, 1, 0.89, 1) curve, and fading back out when the pointer leaves. The purchase pills themselves showed no visible hover change, so they keep their resting bright blue under the pointer; do not invent a pill hover effect. The three cards, in order:

1. Category "EARPLUGS", name "Drift — 10 Pairs", description "Everyday carry for occasional use.", price pill "FROM $14.40", purchase pill "SHOP NOW : EARPLUGS — DRIFT". Placeholder label: "Placeholder: small sky-blue box of pale earplugs on pale grey, second view showing the box open".
2. Category "EARPLUGS", name "Meadow — 28 Pairs", description "Your at-home set for daily use.", price pill "FROM $31.50", purchase pill "SHOP NOW : EARPLUGS — MEADOW". Placeholder label: "Placeholder: taller sky-blue carton of pale earplugs on pale grey, second view showing loose pairs beside it".
3. Category "CARRIER CASE", badge "NEW", description "Protect what protects you.", price pill "$6.90", purchase pill "SHOP NOW : CARRIER CASE". Placeholder label: "Placeholder: small rounded sky-blue case on pale grey, second view showing the case open with a pair inside".

The purchase pills are labels leading to an in-page anchor; no product page, quantity picker, or checkout is part of this build.

## Bundle band

A full-width near-black #121212 band follows the grid. On the left, a close-up photographic placeholder labelled "Placeholder: close-up of a face in profile, one pale earplug seated in the ear, dark background". On the right, the condensed white headline "YOUR EVERYDAY, RETUNED.", a serif line reading "Take a little quiet with you. Save 10% when you bundle an earplug pack with a carrier case.", and a button labelled "SHOP THE COLLECTION →". The button rests outlined with bright blue text on the black field; in one observed moment with the cursor over it, it appeared filled bright sky blue, so implement that filled hover state in #14c7ff with dark text, but its timing was not recorded, so the fill changes plainly with no invented duration. The button leads to the product grid anchor. Nothing else stands in the band: no countdown, no bundle builder, no price breakdown.

## Press band

A second black band carries the heading "AS SEEN IN" in white condensed capitals and nine fictional press names scattered across the field at different sizes and positions, as if dropped onto the band rather than aligned in a row: "The Morning Ledger", "Brightwork", "The Pitch Room", "Circuit Weekly", "The Considered Shopper", "Form Journal", "Object Quarterly", "Harbour Gallery of Design", and "How I Built It with Mara Quinn". Set each name as plain white text in a character suited to a masthead — some serif, some condensed sans, some small capitals — at clearly varied sizes, offset from any grid. The scattered arrangement suggests the names might drift or float, but no movement was seen between observations and no looping animation was recorded in rendered capture, so the names rest exactly where they are placed; do not animate them. No logos, links, quotes, or dates accompany the names.

## Comparison

On white, the heading "COMPARISON" in condensed capitals and the serif subheading "See the difference before you feel it." introduce a plain two-column table headed "Us" and "Them". The five rows, in order, read: "Plant-grown foam" against "Disposable plastic"; "Compostable in weeks" against "Plastic for centuries"; "Adaptive" against "Stiff"; "Even dampening" against "Uneven dampening"; "Hypoallergenic" against "Irritating". The "Us" column may carry the deep sea blue #066da1 for its heading while the "Them" column stays in quiet grey words, but no ticks, crosses, icons, footnotes, or third column belong in the table. Rows are divided by hairlines and the whole table sits in a measure narrower than the product grid.

## Statement

A short statement section on white carries the condensed headline "ONLY WHAT'S NEEDED" and the serif sentence "The simplest solutions are often the best." beneath it, followed by a small condensed label "LEARN MORE" that anchor-links to the About view. The section is mostly white space; the headline is large, the sentence calm, and nothing else — no image, no statistic, no button outline — competes with them.

## Reviews

The heading "WHAT PEOPLE SAY" in condensed capitals and the rating line "4.8 / 5 from 31 verified reviews" introduce nine review cards in a single horizontal row that scrolls sideways within itself. Every card shows a five-star rating in words or simple star marks, a condensed capital title, and the reviewer's first name with a surname initial. Only the first two cards carry a body sentence; the remaining seven show title and reviewer only, exactly as specified here, and no body text may be invented for them. The row's motion was not verified and no automatic movement was recorded, so the row never advances on its own; it scrolls only when the visitor scrolls it, and on wide screens as many cards as fit are simply visible. The nine cards, in order:

1. "A SENSORY DELIGHT" — "These are lovely, the softest earplugs I have tried, and the only ones that do not hurt my ears in" — Priya S.
2. "FILTERS OUT STREET NOISE" — "Filters out street noise and sirens, yet I can still hear my morning alarm. Perfect balance." — Marta L.
3. "SO COMFORTABLE, BEAUTIFUL PACKAGING,..." — June C.
4. "GREAT EARPLUGS, PERFECT PACKAGING" — Tomas R.
5. "THE PRODUCT IS WONDERFUL!..." — Ellis D.
6. "A GAME CHANGER, AND FINALLY COMFORTABLE." — Rosa M.
7. "LOVE IT" — Kenji T.
8. "EARPLUGS YOU CAN ACTUALLY SLEEP IN!" — Nadia F.
9. "LOVE THESE FOR TRAVEL..." — Owen B.

## Collection band and footer

A closing band carries the condensed headline "ALL THINGS HUSHBLOOM.", the serif line "Explore the full collection.", and a "SHOP ALL" label leading back to the product grid anchor. Below it, the black footer holds the legal line "HUSHBLOOM LIVING INC © 2026", a newsletter block headed "SIGN UP FOR THE NEWSLETTER" with the serif line "Be the first to find out about product drops, innovations, and the latest science on single-use.", an email field labelled "YOUR EMAIL", a "SUBSCRIBE" button, and the small consent line "By signing up you consent to receive emails from hushbloom." The footer link row reads, in order: "INSTAGRAM", "LINKEDIN", "PRESS INQUIRIES", "FAQ", "RETURN POLICY", "CONTACT", "TERMS OF SERVICE", and "PRIVACY POLICY", all as in-page anchors or .example addresses, with press enquiries pointing to press@hushbloom.example and contact to hello@hushbloom.example. No submission result for the newsletter was recorded, so submitting shows no invented success message; the field simply holds the typed address. No payment icons, address block, or language picker stands in the footer.

## About hero

After the homepage footer, clearly separated, the About view opens with the same thin black navigation strip and a full-bleed abstract photographic hero. The placeholder panel is labelled "Placeholder: abstract smoky blue-black field, pale sky light curling through darkness", toned from the measured blues #67dbff, #1990c6, and #136f99 sinking into near-black #121212. The headline is split across the field in white condensed capitals: "ONLY WHAT'S NEEDED." at the left and "NOTHING MORE." at the right, with the serif sub-line "It's how we do everything." beneath. At the bottom right, a short serif list stands in a column: "Product." then "Ingredients." then "Design." then "Team." Nothing else occupies the hero — no portrait, no button, no scroll cue.

## Single use, evolved

The first About section carries the condensed headline "SINGLE USE EVOLVED" and a serif paragraph that ends mid-sentence exactly as written: "hushbloom is closing the loop on single-use, reinventing the world's most forgettable necessities without". Do not complete it. The next section, headed "SINGLE USE HAS NEVER BEEN SO CLEAN", lists three numbered points in serif with condensed numerals: "1 Radically simple. Only 1–3 ingredients per product."; "2 Nontoxic, plastic-free. As clean as humanly possible."; "3 Engineered with biology to work with your body." The numerals may carry the lagoon blue #1990c6. No icons or illustrations accompany the points.

## The problem and the human note

A section headed "THE PROBLEM" carries a serif paragraph that ends mid-word exactly as written: "Hormone disruption, blood-borne particles, environmental devastation — these are the lasting effects of th". Do not complete it. Beneath it stand three research references as plain serif lines: "Okafor et al. (2024): Microplastics in human blood."; "Lindqvist et al. (2022): Medical adhesive allergens and contact dermatitis."; "Marsh et al. (2021): Persistent plastic pollution." A button labelled "Next slide" sits with the section; its destination and any slide sequence were not recorded, so it rests as a plain button that changes nothing visible rather than inventing further slides. The following section, headed "MORE HUMAN", carries one serif line: ""Disposable" is not a dirty word — at least not when we do it." Nothing else stands in either section.

## Our solution and innovations

A section headed "OUR SOLUTION" lists four short statements, numbered in the layout from one to four: "1:1 high-performance replacements"; "No functional compromise"; "Products that last only as long as needed"; "The most comfortable materials". Set them as large serif lines or condensed statements in a single column with hairline separations, numerals in lagoon blue #1990c6. The next section, headed "EXCLUSIVE INNOVATIONS", carries the serif text "No one was making products that could meet our standards. So we made them ourselves." and nothing more — no patent list, no laboratory photograph, no diagram.

## Origin

Four short stacked blocks follow. "ORIGIN" carries three serif lines: "Invented in Port Sable."; "Grown in the North Fenlands."; "Manufactured in our own workshop." "BIOTECH CAPITAL" carries "Designed in the harbour district, the biotech capital." "RE-INDUSTRIALIZED" carries "Grown by our partner in the Low Countries; cylinders made in our own factory." "NOT THE USUAL FACTORIES" carries "We don't just go to the same factories as our competitors." Each heading is condensed capitals and each body is serif, with generous space between blocks and no map, flag, or photograph anywhere in the sequence.

## Backed by experts

A section headed "BACKED BY EXPERTS" carries the serif line "The advisors and investors who believe the things we put on our bodies deserve better." and a row of seven advisor portraits, each a labelled placeholder panel reading, for example, "Placeholder: portrait of an advisor against a pale grey background", with the name and affiliation beneath in small condensed capitals. The seven, in order: "INES HALVORSEN — Fernlab"; "CLARA WINTERBOURNE — Northlight Ventures"; "DEV ANAND — Format Works"; "MIRIAM SOLACE — Port Sable Hearing Centre"; "TOMAS REYES — Pave Health Partners"; "JUNE OKAFOR — The Clearbody Company"; "SILAS GRANT — Supermoon Ventures". The row scrolls sideways within itself on narrow screens rather than wrapping into a grid of invented extra people, and no biography, quote, or link accompanies any portrait.

## About closing

The About view closes by repeating the poster's promise: the condensed headline "TOOLS FOR QUIETER DAYS", the band headline "ALL THINGS HUSHBLOOM.", and a "SHOP ALL" label leading back up to the product grid, followed by the same black footer as the homepage, complete with the legal line, newsletter block, and link row. The repetition is deliberate; do not merge the two footers or drop the second one.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 58 started animations and the mobile capture at 390 by 844 recorded 26, with no errors and no infinitely looping animation in either capture; the desktop document measured about 2858 px tall and the mobile document about 6852 px, so the page is a long scrolling document at both sizes. The headline findings are that heading and text reveals sweep through a vertical mask at 850 ms, navigation links brighten at 220 ms, product photographs crossfade to a hover view at 220 ms, the page fades at 450 ms on view change, the search dialog backdrop fades at 650 ms, and on mobile the full-screen menu fades at 550 ms while its toggle bars fold at 450 ms with a 150 ms stagger. Earlier static observation had suggested sections simply fade in on scroll and that the purchase pills do nothing on hover; rendered capture refines both — the reveal is a mask sweep, and the hover change lives in the product photograph, not the pill. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Heading and text lines | Lines reveal through a vertical mask sweep on a pseudo-element layer; eighteen sweeps recorded on desktop, nine on mobile, clustered at load and as sections entered view. The pseudo-element's owner was not resolved in capture, so apply the sweep to section headlines and statement lines entering view | 850 ms | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Hover / focus | Navigation links and buttons | Text colour brightens from reduced white to full white, and back on leave | 220 ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Hover / focus | Product card photograph | A second product view fades in over the first in opacity, and back out on leave | 220 ms | cubic-bezier(0.5, 1, 0.89, 1) |
| View change | Whole page main region | The page fades in opacity when the view changes, sampled travelling between transparent and opaque | 450 ms | ease |
| Click | Search dialog backdrop | Backdrop fades in on open and out on close; the panel settles from slightly scaled down alongside it | 650 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click, mobile | Full-screen menu | Menu fades in over the page and back out on close, sampled between transparent and opaque | 550 ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Click, mobile | Menu toggle bars | Top and bottom bars translate and rotate toward a cross while the middle bar fades out; opening and closing swap which property carries the delay | 450 ms, with 150 ms delay on the second property | cubic-bezier(0.16, 1.25, 0.3, 1) |
| Load | Homepage hero photograph and headline | Fully visible on load apart from the mask sweep; no long fade recorded | not recorded | not recorded |
| Hover | Bundle button | Appears filled bright sky blue with the cursor over it, outlined with blue text at rest; fill timing not recorded | not recorded | not recorded |
| Hover | Purchase pills | No visible change recorded; the hover change is in the photograph above them | not recorded | not recorded |
| Scroll | Press names | Scattered at varied sizes and positions; no drift or float recorded, and no looping animation in either capture | not recorded | not recorded |
| Auto | Review row | No automatic advance recorded; the row scrolls only when the visitor scrolls it | not recorded | not recorded |
| Click | "Next slide" button | No slide sequence recorded; the button changes nothing visible | not recorded | not recorded |
| Submit | Newsletter field | No submission result recorded; no success message invented | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the document is a long scrolling page at each, roughly 2858 px tall on desktop and 6852 px on mobile, so sections stack far taller on narrow screens. The navigation collapses on mobile to the three-bar toggle, brand mark, and shopping bag label, with the full-screen menu fading in at 550 ms and the toggle bars folding at 450 ms; on desktop all six items stand in the thin black strip. The product grid is three columns on wide screens and stacks to a single column of full-width cards on narrow screens, keeping the price and purchase pills straddling each photograph's bottom edge and the hover crossfade available to focus as well as pointer. The bundle band places photograph left and text right on wide screens and stacks them on narrow screens. The press names keep their scattered arrangement at both sizes without overlapping the heading. The comparison table keeps two columns at both sizes, narrowing its measure rather than dropping a column. The review row and advisor row scroll sideways within themselves on narrow screens and never widen the page. The About hero keeps its split headline, left phrase and right phrase, with the serif list at the bottom right, stacking the two phrases only if they would collide. The search dialog insets from the viewport edges on small screens. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal the second product view.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, discount prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No automatic review carousel, no drifting press names, and no looping animation of any kind.
- No product pages, quantity pickers, cart drawer, checkout, account view, or order tracking; purchase pills and the shopping bag are quiet labels and anchors.
- No search results, suggestions, or popular-search list inside the search dialog.
- No slide sequence behind the "Next slide" button and no newsletter success message.
- No completed versions of the three unfinished sentences, and no invented body text for the seven title-only reviews.
- No blog, press kit, careers page, stockist list, or social feed beyond the footer link labels.
- No map, flag, laboratory photograph, patent list, or advisor biography in the About view.
- No hover effect on the purchase pills beyond their resting bright blue, and no invented timing for the bundle button fill.

## Build

One self-contained page with semantic landmarks: a header holding the navigation strip and mobile toggle, a main region holding the homepage sections in order, the homepage footer, then the About view as its own clearly separated region with its sections and repeated footer, and the search dialog as a dialog element. Custom properties for the six measured colours, with white, black, and greys carried in words and partial-opacity mixes of the near-black. Transform, opacity, colour, and mask-position for all animation, with the measured durations from the motion table applied exactly: mask sweeps at 850 ms for headlines entering view, navigation and product-hover changes at 220 ms, page fade at 450 ms, dialog backdrop at 650 ms, mobile menu at 550 ms, and toggle bars at 450 ms with their 150 ms stagger. The product hover crossfade and navigation brightening respond to focus as well as hover. The search dialog traps focus while open, closes on Escape, its close control, and its backdrop, and returns focus to the "SEARCH" control. The mobile menu closes on its toggle and on choosing "ABOUT" or "SHOP". Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with scripting disabled because all copy, products, reviews, and advisors are present in their final state and the mask reveal never hides text permanently.

## Verify

Check the finished page against this prompt: a thin black navigation strip with the six items in order, links brightening at 220 ms; a full-bleed sky-blue hero placeholder with "TOOLS FOR QUIETER DAYS" at the lower left and the giant soft "hushbloom" wordmark at the upper right; the intro sentence ending unfinished; three product cards in order with the specified names, descriptions, price pills, and bright blue purchase pills straddling the photograph edge, photographs crossfading to a second view at 220 ms on hover and focus while the pills stay unchanged; a black bundle band with close-up placeholder, headline, 10% line, and outlined button filling bright blue on hover with no invented timing; a black press band with the nine fictional names scattered and perfectly still; the comparison table with its five rows; the statement section; nine review cards with only the first two carrying bodies, in a row that never auto-advances; the collection band and black footer with newsletter field and eight links; then the About view with smoky split-headline hero and serif list, the evolved and clean sections with their unfinished sentence and three numbered points, the problem section with its mid-word ending, three references, and inert "Next slide" button, the human note, the four solution statements, the innovations line, the four origin blocks, seven advisor placeholders in a row, and the closing headlines with the repeated footer; headline mask sweeps at 850 ms, page fade at 450 ms, search dialog backdrop at 650 ms, mobile menu at 550 ms with toggle bars at 450 ms and 150 ms stagger; only the six measured hex values anywhere, photographic colour carried by words on placeholder labels; no external media, no real brand, person, publication, or place names, no addresses other than .example; and reduced-motion mode showing everything settled with no sweep, fade, or fold.
