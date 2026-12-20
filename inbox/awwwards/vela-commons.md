---
title: Vela Commons
sourceUrl: https://societies.ai/
siteType: Tech & SaaS
author: tole
tags: simulation, research, serif, minimal, platform
---

# Vela Commons

## Role

You are a front-end developer building the website of Vela Commons, a fictional platform that lets organisations rehearse consequential decisions on simulated versions of the audiences they most need to understand. The build has two views in one self-contained page: a homepage as the primary view and a platform page as the second view, switched from the navigation. The homepage opens with a thin white navigation bar, a full-bleed hero panel standing for a photograph of a pale stone colonnade, a large serif headline, and two quiet buttons. Below come a full-width still band standing for a slow pan across the same colonnade, a single statement line, a methods section built around a large serif list, a solutions section pairing a second large serif list with a description panel and a framed abstract painting, an insights list, a closing call to action, and a dark footer with link columns and a newsletter field. The second view is shorter: the same navigation, one large heading with a supporting line, three named stages of the platform, and the same footer. Every photograph, painting, and moving image is a labelled placeholder panel in a flat measured colour or a tone described in words; no real photography, video, or audio is loaded anywhere.

## Goal

The site should feel calm, literary, and assured rather than salesy: a white page, black text, very large elegant serif headings and lists, small plain sans-serif for navigation, body copy, and footer, and generous empty space between sections. Inactive list items sit back in a pale grey-beige at reduced opacity while one active item stands in full black, so each list reads like a table of contents slowly coming into focus. Muted tan stone, a green framed painting that can give way to a blue one, and a dark footer supply the only colour. Motion is gentle and measured: headline and heading words fade in while rising a few pixels over 600 ms with staggered delays, supporting copy and panels fade or rise over the same 600 ms, list and panel changes cross-fade over 300 ms, and small hover changes run over 150 ms, all exactly as set out in the motion table. Nothing loops, autoplays, or moves sideways on its own, and the colonnade band is a still panel with no video element.

## Rules

- Use only the fictional company, products, methods, solutions, publications, and copy in this prompt. Invent no further clients, statistics, prices, dates, or contact details.
- Keep the palette to the five measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, or a tone described in words, or one of the five at partial opacity.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled or change it instantly, and never invent a timing to make a section feel livelier.
- The homepage and the platform page are two views of one build, switched from the navigation without a page reload. No other page exists.
- The two product names in the navigation, and every footer link, are inert labels, because where they lead was never verified.
- In the solutions list, every item is a real button that activates its own description panel and painting tone. In the methods list, the active item follows the reader's scroll position; the first item is active on arrival.
- Every image area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain. The newsletter field submits nothing.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width.

# Replica Specification

## §1 Palette and type

Five measured colours, and no others:

- `#103724` — deep green. The darkest tone of the framed painting in its green state, and a rare deep accent for small markers; never a full section.
- `#4e9459` — mid green. The main field of the framed painting in its green state.
- `#5bd36b` — bright green. A lighter passage within the green painting placeholder; used sparingly so the panel stays muted.
- `#569e9f` — muted teal. The transitional painting tone for the middle solutions, between the green and blue states.
- `#111b31` — dark navy. The dark footer ground, and the deepest tone of the framed painting in its blue state.

Black and white may be used plainly — white for the page ground and the navigation bar, black for the primary text, the logo square, and the active list items. Every other tone is described in words and mixed from the five above or from black and white at partial opacity: the pale grey-beige of inactive list items, the muted tan and beige stone of the colonnade panels, the warm wood of the painting frame, the soft grey of secondary body text, and the deep wine-dark ground of the phone menu panel. Add no further hex for any of them.

Type has two characters. Headings, the hero headline, and the methods and solutions lists use a large, elegant serif with a refined, bookish feel, set with tight leading and no bold weight; the lists are set very large, one item per line, like chapter titles. Navigation, body copy, buttons, eyebrows, insights metadata, and the footer use a plain, neutral sans-serif at small sizes, with eyebrows and small labels uppercase and lightly letter-spaced. No proprietary font name is specified; choose freely available faces with those two characters and use their regular weights, with a medium weight only where a button needs slight emphasis.

## Header

A thin white navigation bar sits at the top of both views. On the left is the brand: a small black square holding a white "V"-like mark, beside the wordmark "Vela Commons" in the small sans-serif. Next come five links in this order: "Home", "Platform", "Alliances", "Studio", and "Journal". "Home" switches to the homepage view and "Platform" switches to the second view; "Alliances", "Studio", and "Journal" are inert. At the far right stand two product names, "Fieldnotes" and "Lantern", both inert, and a dark pill-shaped button reading "Book a demo", which is also inert and leads nowhere. Hovering or focusing a text link fades it to half opacity over 150 ms; the dark button shifts its background and text colour over the same 150 ms, as recorded in the motion table. The bar stays present at the top of the page in both views; build no disappearing or reappearing behaviour in the middle of the page. On a narrow screen the links collapse behind a simple menu control, described under Responsive.

## Hero

The hero is a full-bleed placeholder panel standing for a photograph of a pale stone colonnade of repeating arches in muted tan and beige, captioned "Photograph: a stone colonnade of repeating arches in soft daylight". Over or directly beneath the panel, in large black serif, sits the headline "Test choices before consequences." Beneath it, in the plain sans-serif, the supporting line reads: "Try strategies on simulated versions of the audiences you cannot afford to misread, before you commit." Two buttons follow: a dark pill reading "Book a demo" and a quiet outlined pill reading "Explore the platform"; both are inert. On load, the headline arrives word by word: each word fades from transparent to opaque while rising about 12 pixels on a wide screen and about 7 pixels on a phone, over 600 ms per word, with delays of 120 ms, 220 ms, 320 ms, and 420 ms across the four words. The supporting line then fades in over 600 ms after a 520 ms delay, and the button row fades in over 600 ms after a 620 ms delay, so the hero settles in one calm sequence. With scripting disabled, the hero is simply present in its final state.

## Colonnade band

Below the hero, a second full-width placeholder panel stands for a slow video pan across the same stone colonnade, captioned "Moving image: a slow pan across the stone colonnade". The panel is a still, flat field in the muted tan stone tone described in words, with the caption centred in small white sans-serif as a placeholder label only; no sentence of on-page copy belongs to this band, and none is invented. Build no video element, no autoplay, and no panning movement: the duration and path of the original pan were not recorded, so the band sits settled and still at every width.

## Statement

A single large serif line stands alone in generous white space: "Technology in the service of clearer judgement." No paragraph, button, image, or link accompanies it. Its words arrive with the same word-by-word reveal as the other headings as the section enters view, each word fading in while rising about 10 pixels on a wide screen and about 6 pixels on a phone, over 600 ms with staggered delays.

## Methods

The section opens with the small uppercase eyebrow "Methods" and the large serif heading "A research toolkit, rebuilt for rehearsal." Beneath it stands a large serif list of six methods, one per line, in this order: "Blended surveys", "Live discussion rooms", "Second conversations", "Parallel-world trials", "Trade-off studies", and "Consequence chains". One item at a time is active in full black while the rest sit back in pale grey-beige at about thirty percent opacity; as the reader scrolls through the section, the active item moves down the list, each change of colour and opacity cross-fading over 300 ms. The first item, "Blended surveys", is active when the section first arrives. Below the list, one supporting paragraph in the sans-serif reads: "Every familiar question type, now with choices that reveal more than a selection — they uncover the reasoning behind every answer." The heading words arrive word by word over 600 ms each with staggered delays as the section enters view; the list items and paragraph fade in over 600 ms with delays stepping in 60 ms increments. The list items are not links and open nothing.

## Solutions

The section opens with the small uppercase eyebrow "Solutions" and the large serif heading "One platform for every consequential call." The body of the section has three parts: a large serif list of six solutions on the left, a description panel beside it, and a framed abstract painting placeholder on the right. The six solutions, in order, are: "Narrative Strategy", "Crisis & Contention", "Policy & Public Life", "Capital Confidence", "Statecraft & Security", and "Market Response". Each is a real button. One is active at a time in full black; the rest sit back at about thirty percent opacity, and as the reader scrolls, or when an item is clicked or focused and activated, the active item changes, with the list colours and opacities cross-fading over 300 ms. The description panel cross-fades over the same 300 ms, the outgoing text fading out as the incoming text fades in, and the painting placeholder cross-fades over 600 ms between its tones. The six description lines are:

- "Narrative Strategy" — "Set the terms of the conversation early, before the conversation sets them for you."
- "Crisis & Contention" — "Rehearse hostile campaigns, sudden shocks, and public disputes so the response is ready before the pressure arrives."
- "Policy & Public Life" — "Hear how a proposal lands with the communities, officials, and sceptics who will decide its fate."
- "Capital Confidence" — "Test the story behind the numbers with the investors and analysts who will interrogate it."
- "Statecraft & Security" — "Explore how messages, threats, and signals are read by the audiences who act on them."
- "Market Response" — "Preview how customers will receive a launch, a price, or a change of direction."

"Narrative Strategy" is active on arrival, with its line in the panel and the painting in its green state, a textured abstract field built from the deep, mid, and bright measured greens inside a warm wooden frame, captioned "Painting: an abstract field in deep and mid green". Activating "Crisis & Contention" moves the painting to its blue state, a deep navy abstract field, captioned "Painting: an abstract field in dark navy blue"; the middle solutions pass through the muted teal tone, and the last returns toward green, so the painting's colour travels as the list is worked through. The heading words arrive word by word over 600 ms each with staggered delays, and the panel and painting fade or slide in over 600 ms as the section enters view, the painting arriving from about 32 pixels to the left.

## Insights

The section opens with the small uppercase eyebrow "Insights" and the large serif heading "Fresh thinking on simulation and society." Two publication entries follow as large quiet rows with hairline rules between them: "The End of the Average Customer" and "Rehearsing Society: A Framework for Judging Whether Simulated Behaviour Can Be Trusted". Beneath them sits one quiet link, "View all publications", which is inert. The entries are not links and open nothing; no dates, authors, summaries, or cover images accompany them, and none are invented. The heading words arrive word by word over 600 ms each with staggered delays as the section enters view, and the entries fade in over 600 ms.

## Call to action

A closing section in generous white space carries the large serif heading "Ready when the decision is." and two buttons: a dark pill reading "Book a demo" and a quiet outlined pill reading "Get started". Both are inert. No form, price, or further copy belongs to this section. The heading words arrive word by word over 600 ms each with staggered delays as the section enters view, and the buttons fade in over 600 ms.

## Platform page — second view

Switching to "Platform" in the navigation replaces the homepage with a shorter second view under the same header and footer. It opens with the large serif heading "For choices with consequences." and one supporting line in the sans-serif: "Consequential decisions have long been limited by what traditional research can reach, ask, and reveal." Below stand three stages, each a large serif heading with one supporting sentence:

- "Persona Foundry" — "We gather ground-truth observations of anonymised real people and stakeholders from public platforms, deep research, and first-party intelligence, and shape them into faithful simulated personas."
- "Population Assembly" — "Personas are gathered into populations that mirror the real audience — its segments, its tensions, and its loudest and quietest voices."
- "Rehearsal Engine" — "The assembled population responds to strategies, messages, and events, so a decision can be rehearsed before it is lived."

No further sections, images, buttons, or copy belong to this view. The heading words arrive word by word over 600 ms each with staggered delays when the view opens, and each stage fades and rises about 24 pixels over 600 ms with delays stepping upward as it enters view. Switching back with "Home" restores the homepage exactly as it was left, with the solutions list keeping its active item.

## Footer

The footer is a dark band in the measured dark navy, with white and pale text. It carries link columns and a newsletter block. The twenty footer links, all inert, are: "Customer Stories", "Quality Check", "Live Focus Group", "Live Society", "Talk of the Town", "Daily Demo", "Budget Rehearsal", "Midterm Rehearsal", "The Dead Internet", "Roast My Profile", "Publications", "Method & Evaluation", "Knowledge Base", "Careers", "Trust Centre", "Legal", "Privacy Policy", "LinkedIn", "X", and "Email". Group them in quiet columns of small sans-serif links; hovering or focusing a footer link fades it toward half opacity over 150 ms. The newsletter block is headed "Subscribe", with an email field whose placeholder reads "Email address", a button reading "Sign up for updates", and the consent line: "By submitting your details you consent to receive marketing emails from Vela Commons." The form submits nothing and shows no confirmation. The placeholder contact address "hello@velacommons.example" appears once in the footer. Nothing in the footer animates beyond the hover fades; no map, phone number, or social icons appear.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Hero headline word arrival | Load | The four headline words | Each word fades from transparent to opaque while rising about 12 pixels on desktop and about 7 pixels on phone | 600 ms per word | 120 ms, 220 ms, 320 ms, 420 ms | ease | Opacity and translateY per word |
| Hero supporting line fade | Load | Hero supporting paragraph | Fades from transparent to opaque | 600 ms | 520 ms | ease | Opacity |
| Hero button row fade | Load | Hero button row | Fades from transparent to opaque | 600 ms | 620 ms | ease | Opacity |
| Heading word-by-word arrival | Scroll into view | Section headings, word by word | Each word fades in while rising about 10 pixels on desktop and about 6 pixels on phone; delays stagger upward across the heading, recorded from 0 ms to 1,500 ms on the longest headings | 600 ms per word | Staggered, 0 ms upward | ease | Opacity and translateY per word |
| Supporting copy fade | Scroll into view | Paragraphs, list rows, and quiet blocks | Fade from transparent to opaque, delays stepping in 60 ms increments within a group, recorded up to 840 ms | 600 ms | Staggered, 60 ms steps | ease | Opacity |
| Panel rise | Scroll into view | Stage blocks and card-like panels | Fade in while rising about 24 pixels into place | 600 ms | Staggered, recorded 0 ms to 600 ms | ease | Opacity and translateY |
| Painting arrival | Scroll into view | Framed painting placeholders | Fade in while arriving from about 32 pixels to the left | 600 ms | Staggered, 0 ms to 400 ms in 100 ms steps | ease | Opacity and translateX |
| Methods and solutions active change | Scroll, and click for solutions | List items | The newly active item comes to full black and full opacity while the previous item falls back to pale grey-beige at about thirty percent opacity | 300 ms | 0 ms | ease | Colour and opacity |
| Solutions description cross-fade | Scroll or click | Description panel text | Outgoing line fades out and becomes hidden as the incoming line fades in | 300 ms | 0 ms | ease | Opacity and visibility |
| Painting tone cross-fade | Scroll or click | Framed painting placeholder | The painting field cross-fades between its green, teal, and blue states; the outgoing layer is then removed in an instant step after the fade | 600 ms, then a 0 ms step | 0 ms; the instant step after a 600 ms delay | ease | Opacity |
| Text link hover | Hover / focus | Navigation, footer, and quiet text links | Link fades toward half opacity | 150 ms | 0 ms | ease | Opacity |
| Dark button hover | Hover / focus | "Book a demo" and "Get started" pills | Background and text colour shift | 150 ms | 0 ms | ease | Background colour and colour |
| Inline prose link hover | Hover / focus | Underlined links inside copy | Underline colour shifts | 150 ms | 0 ms | ease | Text decoration colour |
| Phone menu rows arrival | Open menu, phone width | Menu link rows | Each row fades in while arriving from about 12 pixels to the left, rows staggered in 40 ms steps | 300 ms per row | 150 ms to 470 ms in 40 ms steps | ease | Opacity and translateX |
| Header slide transition | Scroll | Navigation bar | A 300 ms translate transition was recorded on the bar, but its direction and trigger point were not isolated, so it is recorded only and not built as hide-and-show behaviour | 300 ms | 0 ms | ease | Translate, not isolated |
| Colonnade pan | Continuous | Colonnade band | A slow pan was observed in the source material, but its duration and path were not recorded; the band is built as a still panel with no movement | not recorded | not recorded | not recorded | not recorded |
| Newsletter submission | Submit | Newsletter form | Never verified; the form submits nothing and shows no confirmation | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the built timings come from rendered observation at a desktop width of 1,440 by 900 and a phone width of 390 by 844, where the same durations and delays held at both — the 600 ms word, fade, rise, and painting arrivals, the 300 ms list and panel cross-fades, and the 150 ms hover changes. The only width-dependent values are the word-rise distances, about 12 and 10 pixels on desktop against about 7 and 6 pixels on phone, and the phone menu rows, which exist only at the narrow width. Shorter partial durations occasionally recorded mid-transition are interruptions of the tabled transitions, not separate animations, and are not built. Under a reduced-motion preference every movement becomes instant and all content is present at once.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the recorded timings held identically at both; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every timing the same across widths. On a wide screen, the navigation shows the brand, all five links, both product names, and the button in one row; the hero panel is full-bleed with the headline, supporting line, and buttons in a calm column; the methods and solutions lists stand very large with the description panel and framed painting beside the solutions list; the insights entries run as wide rows; and the footer link columns and newsletter block sit side by side. On a narrow, phone-width screen, the five links, product names, and button collapse behind a simple menu control beside the brand; opening it shows a full-screen panel in the deep wine-dark tone described in words, its link rows arriving one by one over 300 ms each with delays from 150 ms to 470 ms in 40 ms steps, each row fading in from about 12 pixels to the left, and closing it returns to the page. The hero headline and list items shrink but stay large; the solutions description panel and painting stack beneath the list; the insights entries, call-to-action buttons, and footer columns stack in one column; and the newsletter field and button stack full-width. No banner, prompt, or overlay other than the menu the reader opens appears at any width, and nothing gains further animation on the narrow screen beyond the menu rows.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No page beyond the homepage and the platform second view; "Alliances", "Studio", "Journal", "Fieldnotes", and "Lantern" lead nowhere.
- No video or audio element; the colonnade pan is a still placeholder panel with no movement and no invented caption sentence.
- No working destination behind "Book a demo", "Explore the platform", "Get started", "View all publications", or any footer link; all are inert.
- No newsletter submission, confirmation message, checkout, sign-in, or account area anywhere.
- No statistics, client logos, testimonials, prices, dates, or author names beyond the copy specified.
- No disappearing-and-reappearing header in the middle of the page; the bar stays present and only its recorded slide transition is noted, not built.
- No looping, autoplay, ticker, marquee, or parallax motion.
- No real photography, painting, logo file, or icon font; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address, and no phone number or map.
- No colours beyond the five measured hex values, black, white, and tones described in words.

## Build

Build one self-contained page with plain scripting and no page reload: header, homepage view, platform view, and footer, with "Home" and "Platform" switching the views and the solutions state preserved across switches. Placeholder panels are flat fills in the measured colours or in tones described in words, each with a centred caption naming the image it stands for, and they never load real media. Implement the recorded motion exactly: hero words fade and rise about 12 pixels on desktop and about 7 pixels on phone over 600 ms with delays of 120 ms, 220 ms, 320 ms, and 420 ms, the hero supporting line fades over 600 ms after 520 ms and its buttons after 620 ms, heading words fade and rise about 10 pixels on desktop and about 6 pixels on phone over 600 ms each with staggered delays as their section enters view, supporting copy fades over 600 ms with delays stepping in 60 ms increments, stage panels fade and rise about 24 pixels over 600 ms, painting placeholders fade in from about 32 pixels to the left over 600 ms, methods and solutions active items cross-fade in colour and opacity over 300 ms with the solutions description cross-fading over 300 ms and its painting tone over 600 ms followed by an instant layer swap, text links fade toward half opacity over 150 ms on hover and focus, dark buttons shift background and text colour over 150 ms, and phone menu rows arrive over 300 ms each with delays from 150 ms to 470 ms in 40 ms steps. Scroll-driven active items follow the item nearest the middle of the viewport, and clicking a solutions item activates it immediately. Elements start transparent or offset only when scripting is active, so with scripting disabled everything is simply visible in its final state; under a reduced-motion preference every movement becomes instant and all content is present at once. Every inert control is a real, focusable element with a visible focus state that simply does nothing when activated. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the five measured hex values as the only hex in the stylesheet.

## Verify

- The page opens on the homepage: thin white navigation with the black square mark, "Vela Commons", the five links in order, "Fieldnotes", "Lantern", and the inert "Book a demo" button, above the full-bleed colonnade placeholder panel.
- The headline "Test choices before consequences." arrives word by word over 600 ms per word with delays of 120 ms, 220 ms, 320 ms, and 420 ms, rising about 12 pixels on desktop and about 7 pixels on phone; the supporting line fades in after 520 ms and the buttons after 620 ms, and nothing loops afterwards.
- The colonnade band below the hero is a still placeholder panel with only its placeholder caption, no video element, no movement, and no invented sentence.
- The statement "Technology in the service of clearer judgement." stands alone, its words arriving word by word over 600 ms each.
- Methods shows its eyebrow, heading, and the six methods in order, with "Blended surveys" active in full black on arrival and the active item moving down the list on scroll, each change cross-fading over 300 ms while inactive items sit at about thirty percent opacity.
- Solutions shows its eyebrow, heading, and the six solutions in order beside the description panel and the framed green painting; activating "Crisis & Contention" cross-fades the panel text over 300 ms and the painting to its dark navy blue state over 600 ms, and every other item likewise activates its own line and painting tone.
- Insights shows its eyebrow, heading, the two publication entries in order, and the inert "View all publications" link, with no dates or summaries.
- The call to action shows "Ready when the decision is." with the inert "Book a demo" and "Get started" buttons.
- "Platform" switches to the second view with "For choices with consequences.", its supporting line, and the three stages "Persona Foundry", "Population Assembly", and "Rehearsal Engine" with their sentences; "Home" returns to the homepage with the solutions active item preserved.
- The dark navy footer shows the twenty inert links, the "Subscribe" newsletter block with the "Email address" placeholder, the "Sign up for updates" button, the consent line, and the single `.example` contact address; submitting the form does nothing.
- At a phone width of 390 by 844 the navigation collapses behind a menu control opening a deep wine-dark full-screen panel whose rows arrive over 300 ms each with delays from 150 ms to 470 ms in 40 ms steps; lists, panel, painting, and footer stack in one column. At 1,440 by 900 the wide layouts hold, with identical timings at both widths.
- No banner, form submission, video, ticker, parallax, real media, extra colour, or invented copy appears anywhere, and the only hex values in the build are the five measured ones.
