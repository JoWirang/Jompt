---
title: Offplate
sourceUrl: https://www.thenavia.com/
siteType: Tech & SaaS
author: tole
tags: small-business, marketing-tool, serif-headings, pricing-grid, warm-editorial
---

# Offplate

## Role

You are a front-end developer building the website of Offplate, a fictional marketing tool for small business owners who already have too much on their plate. The site is a single long page: a slim header, a full-width warm hero with a large serif headline low on the left, a trusted-by wordmark strip, a centred introduction to the custom marketing plan, a four-step explanation, a testimonial wall, a section pairing an accordion list with a tall image panel, a centred two-line statement, a three-plan pricing grid whose middle card is dark and taller than its neighbours, a human-support section with three options, a grid of business types, a photo grid for a "days-off club", a single-column list of frequently asked questions, a resources list, a closing call to action, and a quiet footer. No real photography, logos, or artwork is loaded anywhere: every image area is a labelled placeholder box in a flat tone, every logo is plain text, and no video or audio element exists.

## Goal

The page should feel like a friendly printed brochure that happens to scroll: white and warm beige grounds, dark brown text, elegant serif headings with italic accents, and plain sans-serif body copy doing the practical work. Two bright colours carry the energy. A lime-yellow marks the main calls to action and the banner over the popular pricing plan, while a soft peach-orange marks plan names, small triangle accents, and secondary buttons. The tone of the copy is reassuring rather than technical: the tool learns the business, plans the marketing day by day, writes the content in the owner's voice, and hands the owner their evenings back. Motion is gentle and mostly happens once: the hero headline rises line by line on load while the header, subheading, and buttons fade in around it, sections fade in as they enter view, buttons roll their labels and sweep a white overlay on hover, and the header changes colour as it passes over light and dark ground. Nothing loops, counts up, or chases the pointer, and everything ends settled and fully readable.

## Rules

- Use only the fictional brand name, business names, people, prices, and copy in this prompt. Invent no further clients, statistics, dates, awards, or contact details.
- Keep the palette to the six measured hex values below. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- On load the hero headline rises in three staggered line groups, and the header, subheading, and the two hero buttons fade in on their own delays. The finished hero is fully visible even if no animation runs; no element may depend on an animation to become readable.
- The accordion list and the question list are static. Their rows do not expand, collapse, or reveal answers, and no answers are invented for them.
- Testimonials are name labels on placeholder panels only. No quote text is invented for any named person.
- Navigation items other than "Pricing" are inert and navigate nowhere. "Pricing" scrolls to the pricing section. Buttons are inert apart from their hover treatment.
- No banner, consent prompt, popup, modal, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Six measured colours carry the identity:

- `#E8FF39` — bright lime-yellow, the primary call-to-action colour: the hero buttons and the banner above the popular pricing plan.
- `#F88450` — soft peach-orange, the warm secondary accent: plan names, small triangle markers, and secondary buttons lower on the page.
- `#e98d58` — a deeper peach, used beside the softer peach for small accents and hover states.
- `#b42318` — a muted brick red, a sparing accent in small details.
- `#bb4198` — a magenta-pink, a sparing accent in small details and placeholder tones.
- `#c99ddd` — a pale lavender, a sparing accent in small details and placeholder tones.

Everything else is a colour word, never a further hex value. The page ground is white, the hero ground is warm beige or taupe, some mid-page sections sit on pale grey, and text is dark brown, close to black. The middle pricing card is dark brown-black with light text, which makes it stand forward from its two pale neighbours. Placeholder panels use flat tones described in words — warm beige, pale grey, soft cream — with the measured peach, lavender, and magenta appearing only as occasional flat panel tones among them. Placeholder labels sit centred on their panels in dark brown or white at partial opacity, whichever reads against the tone.

Type speaks in two voices. Headings are an elegant serif, large and calm, with individual words or phrases set in italic serif as accents — "forever" in the pricing heading, "run your business" in the statement section. Body copy, buttons, navigation, and labels are a plain humanist sans-serif, regular weight for paragraphs and slightly firmer for buttons and plan names. Small labels are plain sans-serif, sometimes with a small peach triangle beside them. The hero headline is by far the largest text on the page, set in the serif across several lines low on the left of the hero. Section headings are large serif, usually centred. Corners are gently rounded on buttons and cards, and the layout is generous with white space: centred narrow columns for statements, wider grids for pricing, business types, and photographs.

## Header

A slim header sits at the top of the page. On the left is the wordmark "Offplate" in plain lettering. In the centre are three navigation links in a row: "Platform", "Pricing", and "Resources". On the right is a pill-shaped button reading "Get started". The header begins transparent over the warm hero with dark text, and as the visitor scrolls it settles into a bar whose text and wordmark change colour over light and dark ground: the colour change runs over 400 ms with the easing cubic-bezier(0.625, 0.05, 0, 1), and the bar itself shifts with a 500 ms transform transition on the same curve. Hovering a navigation link rolls its label upward — the label translates over 300 ms, the incoming copy delayed by 40 ms — and it rolls back when the pointer leaves. "Pricing" is the one working link: it scrolls the page to the pricing section. "Platform" and "Resources" are inert and navigate nowhere. The "Get started" button carries the rolling-label and overlay hover described under Hero, and clicking it does nothing. On narrow screens the centre links collapse behind a menu button made of three stacked lines, as described under Responsive; the lines change colour with the header over 400 ms on the same easing curve.

## Hero

The hero fills the width of the screen with a warm beige ground and a large labelled placeholder panel standing in for the hero photograph, labelled in plain words such as "Hero panel: shop owner at a bright counter". Low on the left, over and below the panel, sits the headline in large serif: "The marketing tool built for business owners with too much on their plate." Beneath it is the subheading in plain sans-serif: "Offplate learns your business and builds you a day-by-day marketing plan, so you can win more customers without living online." Two buttons sit under the subheading: a lime-yellow pill reading "Get started for free ↗" and a quieter outlined pill reading "Book a demo". Both buttons are inert.

The hero arrives with a staggered reveal on load. The headline is split into line groups that rise into place from below, each group translating upward over 1100 ms with the easing cubic-bezier(0.625, 0.05, 0, 1), the three groups delayed by 150 ms, 240 ms, and 330 ms so the lines cascade rather than arriving together; the headline text itself stays fully opaque while it moves. Around it, the header fades in over 900 ms with no delay, the subheading fades in over 900 ms delayed by 500 ms, the first button over 900 ms delayed by 600 ms, and the second button over 900 ms delayed by 700 ms, all on the same easing curve, each rising a short distance as it fades. After roughly two seconds the hero is still: headline, subheading, and buttons rest in their final positions and nothing in the hero moves again. The placeholder panel does not play video, drift, or respond to the pointer. Under reduced motion, or if animation is unavailable, the whole hero simply rests in this final visible state.

Hovering either hero button — and buttons of the same kind further down the page — triggers a layered roll. A white overlay sweeps across the button, translating over 400 ms with the second part of the sweep delayed by 60 ms; the button label rolls upward over 300 ms, its copies delayed by 40 ms and 100 ms; and the button's background and arrow swap colour instantly at 400 ms and 460 ms respectively, all on the easing cubic-bezier(0.625, 0.05, 0, 1) except the instant swaps. Leaving the button reverses the roll and restores the resting colours.

## Trusted-by strip

Directly under the hero, on white, a centred line in small plain text reads "Trusted by businesses just like yours". Beneath it runs a strip of eleven business names set as plain text wordmarks in a row, wrapping onto a second row on narrower screens: "Juniper & Rye", "Harborline Goods", "Vela Studio", "Yardley Blooms", "Northfield Aviation", "Romilly Stays", "Office & Oak", "Living Loom", "Dickson Joinery", "Bredon Bakehouse", and "Ace Relocation Co". The wordmarks are text only — no logo images, no links, no hover change — set in a muted dark tone so the strip reads as quiet social proof rather than a second headline.

## A full, custom marketing plan

The next section is centred on white. Its serif heading reads "Get a full, custom marketing plan across all of your channels", and beneath it a short paragraph in plain sans-serif reads: "Offplate is a whole marketing team in one, from strategist and copywriter to social media manager to community host, planning every post, email, and page around the way your business actually runs." Below the paragraph sits a wide labelled placeholder panel, for example "Plan panel: a week of scheduled posts and emails", standing in for a product visual. The section fades in gently as it enters the viewport, as described in the motion table, and then rests. Nothing here is a link or button, and hovering changes nothing.

## Four steps

A centred serif heading reads "4 steps is all it takes". Beneath it, four steps are laid out in a row on wide screens, each with a small peach triangle marker, a short heading, and one or two lines of plain body copy:

1. "Get your custom plan" — "Share your social profile and website, and Offplate builds a custom marketing plan made for your business."
2. "Create and post content" — "Offplate writes all of your content for you — captions, emails, blog posts, and website copy in your own voice."
3. "Grow your business" — "Steady, planned marketing brings a steady stream of new customers through the door."
4. "Live your life" — "Spend less than ten minutes a day on marketing, and get the rest of your time back for the business itself."

The steps are static text. They do not advance automatically, highlight in sequence, count up, or respond to hovering or clicking, and there is no progress bar or pager. The row fades in as it enters view and then rests.

## Testimonials

A centred serif heading reads "Loved by business owners just like you", with a smaller line beneath it reading "Rated five stars by owners like you". Below sits a wall of ten testimonial cards in a loose grid. Each card is a labelled placeholder panel — for example "Portrait panel: bakery owner smiling at the counter" — with a name label beneath it, and no quote text anywhere. The ten names, in order, are: "Maren T.", "Ellis B.", "Priya S.", "Tomás R.", "Wren K.", "Alba F.", "Noah and June", "Clara Mensah", "Devon P.", and "Harriet L.". The panels use flat warm tones — beige, cream, pale grey, with an occasional lavender or peach — and carry no star icons, dates, business names, or links. The cards fade in as they enter view and then rest; hovering a card changes nothing and clicking does nothing. The restraint is deliberate: faces and names carry the section, and no words are put in anyone's mouth.

## Off your plate

This section pairs text with a tall image panel. On one side, a serif heading reads "You didn't start your business to become a marketing expert." and a line of body copy follows: "Offplate takes that off your plate, so you have time to live your life." Beneath the copy is an accordion-style list of four rows, each row a heading with a small marker at its edge:

- "Your marketing to-do list, planned for you"
- "Effortlessly create content that stays on brand"
- "A writer that speaks in your voice"
- "Track your progress and keep momentum"

The rows are static: they do not expand or collapse, no answers sit beneath them, and clicking or hovering a row changes nothing. On the other side stands a tall labelled placeholder panel, for example "Panel: owner locking up the shop at golden hour", in a flat warm tone. On narrow screens the panel stacks below the list. The whole section fades in as it enters view and then rests.

## Statement

A quiet centred section on white carries three lines of large serif, stacked:

"You were meant to"
"run your business" — with this line in italic serif as the accent —
"Not stress about marketing"

There is no body copy, button, or image. The lines fade in as the section enters view and then rest, giving the page a breath before pricing.

## Pricing

The pricing section is anchored so the header's "Pricing" link scrolls here. A centred serif heading reads "Lock in your price. Forever." with "forever" in italic. Beneath it, a centred paragraph reads: "Right now, you can get full access to Offplate for $39 a month, and that rate is yours for life. This is exclusive founder pricing, available only until December 31, 2027. It is the lowest price we will ever offer for all features, and once it closes, it is gone."

Below the paragraph, three plan cards stand in a row. The middle card is dark brown-black with light text, taller than its neighbours, and carries a lime-yellow banner above it reading "Most popular plan! Lock in pricing today." The three plans, in order, are:

- "Explore plan" in peach — "Free forever"
- "Build plan" in peach on the dark card — "$39/mo", under the lime-yellow banner
- "Grow plan" in peach — "$99/mo"

No feature lists, tick marks, or per-plan buttons are shown; each card carries its plan name and price and generous empty space. The heading and cards fade in as the section enters view — they may be caught mid-fade on arrival if the visitor jumps straight here from the header — and then rest fully visible. Hovering a card changes nothing. On narrow screens the three cards stack vertically, the dark card keeping its banner.

## Human support

A centred section asks, in serif, "Need more hands-on marketing support?" and answers beneath it: "We have humans for that too". Three options stand in a row as plain cards or columns:

- "Do it yourself"
- "Done with you"
- "Done for you"

No further text sits under the options, and none of them is a working link or button; hovering changes nothing. The section fades in as it enters view and then rests. The three short labels carry the whole idea: as much or as little human help as the owner wants.

## Business types

A grid of nine labelled placeholder panels names the kinds of businesses the tool serves, each panel carrying its label in plain text over a flat warm tone:

"Retail shops", "Bakeries", "Campgrounds", "Interior designers", "Coffee shops", "Bridal shops", "Photographers", "Cleaners", and "Coaches".

The panels are evenly sized, with labels such as "Panel: coffee shop counter in morning light" describing the intended photograph in words. There are no links, prices, or case-study teasers, and hovering a panel changes nothing. On narrow screens the grid collapses to fewer columns and then to a single column.

## The days-off club

A centred serif heading reads "Join the days-off club", with a smaller line beneath it: "There's more to life than just work". Below sits a photo grid of labelled placeholder panels in flat warm tones — beige, cream, pale grey, an occasional peach or lavender — each labelled in plain words, for example "Photo panel: owner on a beach towel, phone face-down" or "Photo panel: Sunday market with friends". The panels carry no captions, names, dates, or like counts, and the grid does not scroll sideways, auto-advance, or open anything when a panel is clicked. It reads as a quiet wall of proof that the owners using the tool get their days back.

## Frequently asked questions

A centred serif heading reads "Frequently asked questions". Beneath it, a single narrow column lists eight questions, each on its own row with hairline separation:

- "What is Offplate?"
- "Who is Offplate for?"
- "How does Offplate get to know my business?"
- "Will the content sound like me?"
- "Do I have to approve things before they post?"
- "What channels does Offplate support?"
- "Do I need marketing experience?"
- "Can I work with a human?"

The rows are static. They do not expand, no answers are shown or invented, and clicking or hovering a question changes nothing. The list fades in as it enters view and then rests.

## Resources

A centred serif heading reads "Resources to help you grow your business". Below it, four resource entries sit in a row or grid, each a labelled placeholder panel with its title beneath it in plain text:

- "A Holiday Gift Guide for Business Owners"
- "What makes a good marketing platform for a business owner?"
- "How do I show up online when I hate being on camera?"
- "How do I know if my marketing is working?"

The panels are flat warm tones labelled in words, for example "Article panel: wrapped parcels on a shop counter". The entries carry no dates, author names, categories, or reading times, and they are inert: clicking one opens nothing and hovering changes nothing.

## Closing call to action

The final section is centred on white. Two lines of large serif carry the close: "You didn't build your business to spend your time wondering what to post tomorrow." followed by "Offplate already has that handled. You focus on being the boss." Beneath the lines sits a single lime-yellow pill button reading "Get started for free ↗", with the same rolling-label and overlay hover as the hero buttons, and clicking it does nothing. The section fades in as it enters view and then rests, ending the page on the same reassuring note it opened with.

## Footer

The footer is a quiet block at the bottom of the page in small plain text. It carries the copyright line "© 2027 Offplate. All rights reserved.", the email "hello@offplate.example", two inert links reading "Privacy Policy" and "Terms and conditions", and a small credit line reading "Site by Fieldnote". There is no newsletter field, no link columns, no social row, and no map. The footer does not animate; it simply ends the page.

## §8A Motion Table

Rendered timings were recorded at desktop and mobile widths; where a behaviour was recorded only as a measured stylesheet value, the table says so. The easing cubic-bezier(0.625, 0.05, 0, 1) is a gentle ease-out with a soft landing and carries almost every transition on the page.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|---|
| Hero headline rise | Load | Headline line groups | Lines translate upward into place, fully opaque throughout, in three staggered groups | 1100 ms | 150 ms, 240 ms, 330 ms by group | cubic-bezier(0.625, 0.05, 0, 1) |
| Header fade-in | Load | Header bar | Fades in while rising a short distance | 900 ms | 0 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Subheading fade-in | Load | Hero subheading | Fades in while rising a short distance | 900 ms | 500 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Hero button fade-in | Load | First hero button | Fades in while rising a short distance | 900 ms | 600 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Hero button fade-in | Load | Second hero button | Fades in while rising a short distance | 900 ms | 700 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Section fade-in | Scroll | Page sections | Fade gently into view as they enter the viewport (measured stylesheet value; not separately rendered in capture) | 350 ms | not recorded | ease-out |
| Header colour change | Scroll | Header text and wordmark | Text and wordmark fill change colour over light and dark ground | 400 ms | 0 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Header bar shift | Scroll | Header bar | Bar transforms as its scrolled state engages | 500 ms | 0 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Menu-line colour change | Scroll | Mobile menu button lines | The three lines change colour with the header | 400 ms | 0 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Navigation label roll | Hover | Navigation links | Label translates upward, incoming copy trailing | 300 ms | 0 ms and 40 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Button overlay sweep | Hover | Call-to-action buttons | White overlay translates across the button | 400 ms | 0 ms and 60 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Button label roll | Hover | Call-to-action buttons | Label translates upward, copies trailing | 300 ms | 40 ms and 100 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Button colour swap | Hover | Call-to-action buttons | Background and arrow swap colour instantly, timed after the sweep | 0 ms | 400 ms and 460 ms | linear |
| Panel height change | Scroll / hover | Unlabelled panels | Height transitions were rendered on panels that could not be identified, so this timing is recorded but not assigned to the accordion or question rows, which stay static | 700 ms | 0 ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Accordion expand/collapse | Click | Accordion rows | Not verified; rows render static | not recorded | not recorded | not recorded |
| Question expand/collapse | Click | Question rows | Not verified; rows render static | not recorded | not recorded | not recorded |
| Hero panel motion | Load | Hero placeholder panel | No motion recorded; panel rests still | not recorded | not recorded | not recorded |
| Card and panel hover | Hover | Testimonial, pricing, business-type, photo, and resource panels | No visual change recorded; panels rest still | not recorded | not recorded | not recorded |

Notes on the table. The hero reveal was rendered at desktop width; at mobile width the header colour and bar transitions were rendered but the hero line-rise was not separately recorded, so the same reveal is applied at narrow widths for consistency and the finished hero is fully visible either way. A visibility failsafe exists behind the hero reveal on the reference — a near-instant step after a long delay that forces the hero elements visible — and it is not built as motion; the build simply guarantees the final visible state. No looping, marquee, typewriter, count-up, or auto-advancing animation was recorded anywhere on the page. Under reduced motion, every reveal rests in its final state and hover rolls become instant or absent.

## Responsive

The page was rendered at a wide desktop width and a narrow phone width, and the layout holds together at both. On wide screens the header shows wordmark, centre links, and button in one row; the four steps, three pricing cards, three support options, and resource entries sit in rows; and the business-type and photo grids run in multiple columns. On narrow screens the centre navigation links collapse behind a three-line menu button while the wordmark and "Get started" button remain; the hero headline, subheading, and buttons stack on the left with the buttons wrapping; the steps, pricing cards, support options, and resources stack into a single column with the dark pricing card keeping its banner; the accordion list stacks above its tall panel; and the grids collapse to fewer columns and then one. The header colour change, bar shift, and menu-line colour change were rendered at phone width with the same timings as desktop. Exact breakpoint widths were not recorded, and intermediate tablet widths were not verified; choose sensible breakpoints that preserve the stacking order above rather than claiming measured values. Hover rolls have no touch equivalent and simply do not occur on touch screens.

## What does not exist

- No banner, consent prompt, popup, modal, or chat widget is built.
- No video, audio, or animated artwork exists; every image area is a labelled placeholder box in a flat tone, and every logo is plain text.
- No testimonial quote text exists; testimonials are name labels on placeholder panels only.
- No accordion or question answers exist, and neither list expands or collapses; both render as static rows.
- No plan feature lists, tick marks, or per-plan buttons exist on the pricing cards.
- No working navigation exists beyond "Pricing" scrolling to the pricing section; "Platform", "Resources", the footer links, and every button are inert.
- No looping, marquee, typewriter, count-up, carousel, or auto-advancing motion exists.
- No hover change exists on testimonial, pricing, business-type, photo, or resource panels, the trusted-by wordmarks, or the support options.
- No newsletter field, search field, form, or checkout exists anywhere on the page.
- No colour beyond the six measured hex values and named colour words exists, and no proprietary typeface is named or required.

## Build

Build one self-contained page with the sections in the order specified: header, hero, trusted-by strip, marketing plan, four steps, testimonials, off-your-plate accordion section, statement, pricing, human support, business types, days-off club, questions, resources, closing call to action, footer. Use an elegant serif with true italics for headings and a plain humanist sans-serif for body copy, buttons, and labels. Keep the palette to the six measured hex values plus named colour words, with white, warm beige, and pale grey grounds and dark brown text. Every image area is a labelled placeholder box in a flat tone; every logo is plain text. Implement the hero reveal exactly as tabled — headline line groups rising over 1100 ms at 150 ms, 240 ms, and 330 ms delays, header, subheading, and buttons fading over 900 ms at 0 ms, 500 ms, 600 ms, and 700 ms delays — with the final visible state guaranteed if animation does not run. Implement section fade-ins at 350 ms ease-out as sections enter view, the header colour change at 400 ms and bar shift at 500 ms on scroll, the navigation label roll at 300 ms, and the button overlay sweep, label roll, and timed colour swaps as tabled. Keep the accordion and question rows static, the testimonials quote-free, and every control inert except "Pricing" scrolling to the pricing anchor. Honour reduced motion by resting everything in its final state.

## Verify

Check the finished page against this prompt section by section. Confirm the header carries the wordmark, three links, and "Get started", that only "Pricing" moves the page, and that the header changes colour over light and dark ground in 400 ms with the bar shifting in 500 ms. Reload and confirm the hero headline rises in three staggered groups over 1100 ms while the header, subheading, and buttons fade in over 900 ms on their delays, and that the hero is fully readable with animation disabled and under reduced motion. Hover a navigation link and each call-to-action button and confirm the label rolls, overlay sweep, and timed colour swaps match the table, and that leaving restores the resting state. Scroll the full page and confirm sections fade in once at 350 ms and then rest, with no looping or auto-advancing motion anywhere. Confirm the trusted-by strip shows eleven text wordmarks, the four steps and three support options carry exactly the copy given, the ten testimonials show names and panels with no quotes, the accordion and question rows are static with no answers, the pricing grid shows three plans with the dark taller middle card and its lime-yellow banner, and the business-type, photo, and resource grids carry their labels and titles. Finally, narrow the viewport to phone width and confirm the menu button appears, rows stack in order, the dark pricing card keeps its banner, and no banner, popup, modal, form, video, or extra colour appears at any width.
