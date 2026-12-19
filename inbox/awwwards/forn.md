---
title: Uno Circuit Studio
sourceUrl: https://forn.dk/en
siteType: Agency & Studio
author: agot
tags: one-person-studio, systems, development, story-carousel, bilingual
---

# Uno Circuit Studio

## Role

You are a senior front-end engineer building a small bilingual studio site for one fictional systems-and-development practitioner. You write semantic HTML, one shared stylesheet, and vanilla JavaScript, with a drag carousel library where this specification names it. Every duration and easing curve below is a measured stylesheet value: reproduce each one exactly, and where a movement is marked not recorded, leave it unanimated rather than inventing a timing.

## Goal

Build the complete site for Uno Circuit Studio, the one-person practice of fictional practitioner Piotr Vale, based in the invented harbour city of Port Sable. The home page contains, in order: a slim header with a wordmark, a two-locale language toggle, and a reach-out button; a splash hero with a large mixed-case headline and a line illustration; a draggable carousel of seven story cards under a DRAG cue; an ALL STORIES link; a bento grid of four services; a centred quotation block with a small animated icon; a contact block; and a footer. Supporting pages share the header and footer: a stories index, two article pages in the primary locale, and one article page in the second locale. There is no shop, no cart, no price, and no currency figure anywhere; contact happens through one email link, one telephone link, and social links. There is no cookie banner, no form field, no theme switch, and no navigation menu beyond the header controls.

## Rules

- Fictional content only. Every brand, person, client, place, story, and line of copy in this specification is invented. Do not substitute real names.
- Media are labelled placeholder boxes and inline line illustrations, never fetched image files and never photographs of a person. Story card visuals are labelled boxes of the size named below. The hero illustration is a simple inline SVG line drawing of a small abstract figure with a circuit trace, drawn in the palette blue.
- The email address uses the reserved example domain and must never sit at the end of a sentence: the displayed address is PIOTR@SOLOCIRCUIT.example in uppercase, while its mailto target is hello@solocircuit.example for all enquiries, and that mismatch between displayed text and link target is intentional and must be preserved exactly. Social links point to https://social.example/solo-circuit and https://code.example/solo-circuit in the footer, each followed by descriptive text.
- Exactly one h1 exists on each page. The home h1 keeps its mixed-case source text and three-span structure; the all-caps appearance comes from CSS text-transform, not from uppercase source text.
- The language toggle, story cards, ALL STORIES link, article NEXT link, and REACH OUT anchor are working controls. The carousel drags. Hover states exist on cards, links, and the hero illustration.
- Keep the build self-contained: five HTML pages, one shared stylesheet, and one shared script. No build step is required to view the result.

# Replica Specification

## §1 Palette and type

Colour tokens, declared once as custom properties on the root element, taken from the measured stylesheet census:

- Deep circuit blue: #00218f, the dominant colour of the site by a wide margin. It colours the headline, the hero illustration strokes, links, the language toggle handle, card accents, and the footer ground accents.
- Ink black: #000000 for body text on light ground and for the darkest illustration strokes.
- Paper: #fcfcfc, the page ground, a hair off pure white.
- Pure white: #ffffff for card grounds and text on blue.
- Hairline grey: #dddddd for card borders, rules, and the carousel track line, with #dddddd repeated as the short-form grey in compact rules.
- Mid grey: #747474 for captions, dates, and secondary labels, with #757575 as its near-twin used in a handful of rules.
- Soft black: #272727 for footer text and the quotation.
- Translucent blue: rgba(0, 0, 139, 0.2), used once as a soft shadow or wash behind the hero illustration.

No other saturated colour appears. There is no accent orange, green, or red; the entire identity is deep blue on off-white paper with grey hairlines.

Type: two families. Headings use a rounded display face, declared locally with a cursive fallback, weight 500, line-height 1, applied to every heading level. Body and interface text use a humanist sans, declared locally with Helvetica and Arial fallbacks, weights 400 and 500. The hero headline sets at clamp(40px, 6.4vw, 96px), line-height 1, letter-spacing -0.01em, colour #00218f, uppercase through text-transform. The middle span of the headline carries a secondary heading class and sets slightly larger than its neighbours, so the three lines read as a stepped stack rather than one even block. Section headings set at clamp(28px, 3.2vw, 48px). Story card titles set at 22px, weight 500, line-height 1.15. Body copy sets at 17px, line-height 1.55, colour #000000. Labels, dates, and the DRAG cue set at 13px, uppercase, letter-spacing 0.1em, colour #747474. The quotation sets at clamp(24px, 2.6vw, 36px), line-height 1.25, colour #272727, centred.

Layout tokens: content maximum width 1440px; page side margin clamp(20px, 4vw, 56px); section vertical padding clamp(64px, 8vw, 120px); story card width 420px on desktop with a 24px gap; card corner radius 16px; hairline borders 1px solid #dddddd. Breakpoints measured in the stylesheet: 768px is the governing mobile breakpoint, with secondary steps at 1024px and 1440px, a wide step at 1920px, and a hover-none query for touch devices.

The motion system is deliberately plain. Almost every transition runs with the keyword ease, and the durations are 500ms for structural elements, 400ms for card inner content, 300ms for links and arrows, and 250ms for bento paragraph text. Two looping or one-shot animations exist on the home page: a 2000ms ease infinite indicator on the centred quotation icon, and a 1500ms ping on the hero illustration when hovered. There is no spring physics, no bounce, and no scroll-linked parallax anywhere in the measured system.

## §2 Header and language toggle

The header is a slim bar, paper #fcfcfc ground, hairline bottom border, with the wordmark "uno circuit" in lowercase deep blue at the left, the language toggle in the centre-right, and a pill button labelled REACH OUT at the right edge. The header container transitions all properties over 500ms with ease timing when its state changes. The REACH OUT button is an anchor to the contact block on the same page, not a page navigation, and it transitions all properties over 500ms with ease timing on hover, filling deep blue with white text.

The language toggle switches between two locales, labelled EN and LO. It is a small pill track with a sliding handle and the two locale codes; the active code is deep blue and the inactive code is mid grey #747474. The locale label spans transition all properties over 500ms with ease timing, and the handle wrapper transitions all properties over 500ms with ease timing as it slides. Clicking the inactive code switches the locale: in this build the second locale re-renders the header, hero, section headings, and footer in invented second-locale copy of the same length and structure, while story titles and article bodies stay in the primary locale except for the one second-locale article page. The toggle works in both directions and the choice is reflected in the toggle state immediately. No page reload flash, no splash, and no loading spinner accompany the switch; none was recorded.

## §3 Splash hero

The hero is a splash block, at least 92vh tall, paper ground, with the headline occupying the left two thirds and the line illustration anchored to the right. The single h1 has exactly this source text and structure: a first span reading "Uno Circuit is a one-man army specialized in", a second span carrying the secondary heading class reading "Systems and development" across three lines, and a third span reading "Based in Port Sable," with a trailing comma. CSS text-transform renders the whole headline in uppercase, so the visible headline reads as three stacked uppercase lines with the middle claim largest. Preserve the trailing comma; it is part of the headline.

The illustration is an inline SVG line drawing in #00218f strokes: a small abstract standing figure whose head is a circuit node, with traces radiating to three smaller nodes. Its wrapper, image wrapper, illustration paths, and the headline text wrapper each transition all properties over 500ms with ease timing. In still views the hero reads as largely static; there is no entrance choreography, no letter reveal, no parallax, and no ambient loop on load, and none should be added. The one hero animation is a hover ping: hovering the illustration runs a 1500ms ping keyframe animation once, a ring expanding from the figure head node and fading out. The ping paths inside the illustration artwork were not present in the served home-page shell, so implement the ping as a single expanding circle with opacity fading from 0.6 to 0 and scale from 1 to 2.2 over 1500ms with ease timing, and record the exact path geometry as not recorded.

Beneath the headline, one supporting line reads "Infrastructure, networks, and interactive systems, designed and built by one pair of hands." A scroll cue at the bottom of the splash reads DRAG with a horizontal arrow, pointing the visitor at the story carousel below; the cue itself has no measured animation and stays still.

## §4 Story carousel and ALL STORIES

Below the hero, a full-width carousel holds seven story cards on a draggable track, introduced by the DRAG cue. Each card is 420px wide on desktop, white #ffffff ground, hairline border, 16px radius, with a labelled placeholder box of 840 by 630 pixels at the top, a date and category label in mid grey, a title, a two-line summary, and an outbound arrow link at the bottom. The seven invented stories, in order: "The harbour sensor mesh" (Infrastructure), "A network that heals itself" (Networks), "One desk, forty services" (Systems), "The cooperation problem" (Practice), "Signals from the ferry deck" (Interactivity), "Rebuilding the booking core" (Systems), and "Notes on slow interfaces" (Design). Clicking a card navigates to its article page; only two article destinations are built in this replica, and the remaining cards link to https://stories.example/solo-circuit with descriptive following text.

The carousel drags horizontally with pointer or touch. While dragging, slides transition opacity over 500ms with ease timing and filter over 500ms with ease timing, so off-centre slides dim and desaturate slightly and the centred slide returns to full opacity and colour. The card container transitions all properties over 500ms with ease timing, its inner content wrapper transitions all properties over 400ms with ease timing, and the outbound link transitions all properties over 300ms with ease timing on hover, sliding its arrow. There are no previous or next buttons, no dot indicators, and no autoplay; dragging and card clicks are the only carousel interactions. The track does not wrap: it stops at the first and last card. Hover placement and drag were not isolated in live observation, so the dim-and-desaturate behaviour is specified from the measured stylesheet values and must be built as written.

Beneath the carousel, a large ALL STORIES link with a right arrow leads to the stories index page. The link transitions colour over 300ms with ease timing on hover, and its arrow transitions transform over 300ms with ease timing, translating right by 6px.

## §5 Services bento and quotation

The services section is a bento grid of four cards, two large and two small, under the heading "What one pair of hands can hold". The four invented services: "Bespoke Infrastructure", with copy about servers, deployment pipelines, and observability built to fit one team exactly; "Specialist Networks", with copy about private links, mesh routing, and resilient connections between sites; "Complex Interactivity", with copy about realtime interfaces, sensor feeds, and playful front ends that stay fast; and "Systems and Design", with copy about product systems where the interface and the infrastructure are designed together. Each card carries a short paragraph and a call-to-action link labelled "Start a conversation" pointing at the contact block. Card call-to-action links transition all properties over 300ms with ease timing on hover, and card paragraphs transition all properties over 250ms with ease timing, deepening from mid grey to ink as the card is hovered.

Below the bento, a centred quotation block carries a small circular icon above a centred quote: "The best systems disappear. What remains is the work they make possible, and the calm of the people using them." The icon runs a continuous indicator animation: a 2000ms ease infinite keyframe that pulses the icon ring, scaling it gently and fading a halo in and out. It runs whether or not the block is hovered, and it is the only infinite animation on the page. The indicating motion was not isolated in live observation, so implement the pulse exactly at 2000ms ease infinite and record the keyframe geometry as the measured duration with invented geometry.

## §6 Contact and footer

The contact block is headed "Reach out" and carries one short paragraph: "One practitioner, no account managers. Write with the shape of the problem and you will get a reply from the person who would build the answer." The displayed email address is PIOTR@SOLOCIRCUIT.example in uppercase, linking through a mailto target of hello@solocircuit.example for all enquiries; preserve that displayed-versus-target mismatch exactly, with words after the address in the sentence. A telephone link shows the fictional number 555 010 8842, labelled in the build notes as fictional and shown plainly on the page. There is no street address anywhere on the site, and none should be added. A response-time line reads "Replies within 24 hours on working days"; its link destination was not recorded, so it is plain text, not a link. A SEND control was not verified in observation, so there is no form and no send button in this build; email and telephone links are the whole contact mechanism.

The footer carries the wordmark, the line "Uno Circuit Studio, Port Sable", the company registration line "Registration 40291837" as invented text, social links labelled "Messaging" pointing to https://social.example/solo-circuit for direct messages, "Code" pointing to https://code.example/solo-circuit for public work, "Professional network" pointing to https://network.example/solo-circuit for the profile, and "Awards" pointing to https://awards.example/solo-circuit for recognition, each followed by descriptive text. A second language toggle mirrors the header toggle. Footer text is soft black #272727 on paper, with hairline rules above. No newsletter field, no cookie notice, and no back-to-top button exist in the footer.

## §7 Supporting pages

The stories index page carries the single h1 "Stories" and lists all seven story cards in a two-column grid with the same card component, timings, and placeholder boxes as the carousel. The first article page carries the single h1 "The harbour sensor mesh" with a date and category label, a labelled placeholder box of 1600 by 1000 pixels, and five invented paragraphs about instrumenting a harbour with low-power sensors, ending with a NEXT link to the second article. The second article page carries the single h1 "The cooperation problem" with the same structure and a NEXT link back to the stories index. The second-locale article page carries the single h1 "The harbour sensor mesh" rendered in invented second-locale copy of the same structure, reachable from the language toggle on the first article. Article pages have no sidebar, no comments, no share buttons, and no related-stories rail. A long-slug article address returned a not-found page in observation while the short slug worked, so article addresses in this build are short single-word slugs, and unknown addresses show a plain not-found page with the header, the line "This page does not exist", and a link home.

Page-to-page navigation carries a measured view-transition treatment in the stylesheet: the outgoing page scales out over 250ms with ease timing, fill both, and the incoming page scales in over 250ms with ease timing, fill both. The transition itself was not isolated in live observation, so implement it only where the browser supports document view transitions, at exactly 250ms ease both in each direction, and let unsupported browsers navigate plainly. No other page-transition motion exists.


## §8A Motion Table

Source labels: CSS means values measured in the served stylesheets; Live means operated or seen in a desktop browser session. A rendered-animation capture was attempted twice for this site and failed both times, once on a navigation timeout and once on a proxy connection failure, so no CDP values exist for this page and none are claimed. A script-bundle check of the served entry chunks found no duration, easing-array, stagger, stiffness, or damping literals, so no JS values exist either; the carousel library is identified by its measured slide classes, not by script literals. Trust order: CDP, then CSS, then JS, then Live, with the first two sources honestly empty here. Reduced-motion handling was absent from the measured stylesheets, so every row records it as not stated; the build adds the honest equivalent described after the table.

| Movement | Trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| Header container | State change | All properties | 500ms | ease | CSS |
| Language label spans | Toggle click | Colour and weight states | 500ms | ease | CSS and Live |
| Language handle wrapper | Toggle click | Handle slides | 500ms | ease | CSS and Live |
| Reach-out button | Hover | Paper to blue fill | 500ms | ease | CSS and Live |
| Hero illustration wrapper | Hover or state change | All properties | 500ms | ease | CSS |
| Hero image wrapper | Hover or state change | All properties | 500ms | ease | CSS |
| Hero illustration paths | Hover | Stroke states | 500ms | ease | CSS |
| Hero headline text wrapper | State change | All properties | 500ms | ease | CSS |
| Hero illustration ping | Hover | Ring expands and fades, once | 1500ms | ease as written in the animation shorthand | CSS, hover not placed live |
| Story card container | Hover | All properties | 500ms | ease | CSS, card click Live |
| Story card inner content | Hover | All properties | 400ms | ease | CSS |
| Story card outbound link | Hover | Arrow slides | 300ms | ease | CSS |
| Carousel slide opacity | Drag | Dim to full | 500ms | ease | CSS, drag not placed live |
| Carousel slide filter | Drag | Desaturate to colour | 500ms | ease | CSS, drag not placed live |
| ALL STORIES link colour | Hover | Blue deepens | 300ms | ease | CSS |
| ALL STORIES arrow | Hover | translateX 0 to 6px | 300ms | ease | CSS |
| Bento card call to action | Hover | All properties | 300ms | ease | CSS |
| Bento card paragraph | Card hover | Grey to ink | 250ms | ease | CSS |
| Quotation icon indicator | Always running | Ring pulse | 2000ms, infinite | ease | CSS, motion not isolated live |
| Page view transition, outgoing | Navigation | Scale out, fill both | 250ms | ease | CSS only, not recorded live |
| Page view transition, incoming | Navigation | Scale in, fill both | 250ms | ease | CSS only, not recorded live |
| Illustration line fade | Component state | Opacity | 250ms | ease | CSS only, component absent from home shell, do not build |
| Spinner rotation | Loading state | Rotation loop | 500ms, infinite | linear | CSS only, absent, no spinner recorded, do not build |
| Logo ping paths | Hover | Ping once | 1500ms | Not recorded | CSS only, paths absent from home shell |
| Artwork ping and wince paths | Hover | Ping once | 1500ms | Not recorded | CSS only, paths absent from home shell |
| Hero entrance, scroll reveals, parallax | Load and scroll | None | Not recorded | Not recorded | Live: hero largely static, no values exist |

Reduced motion: not stated in the measured stylesheets. The build adds an honest equivalent: under a reduced-motion preference, the quotation pulse and hero ping stop, view transitions are skipped, carousel dimming is removed, and hover transitions shorten to colour only, with all content in its final state. Free library alternatives: the drag carousel may be replaced with a scroll-snap track plus pointer-drag scrolling, keeping the 500ms opacity and filter slide transitions; no animation library is needed at all, since every measured value is a plain CSS transition or keyframe.

## Responsive

At or below 768px the header keeps wordmark, toggle, and reach-out button on one line with smaller type, the hero headline stacks above the illustration at full width, story cards narrow to 82vw so the next card peeks in as a drag hint, the bento grid collapses to one column, the quotation stays centred, and the footer stacks with the second toggle last. Secondary steps at 1024px narrow the bento and card widths, and at 1440px and 1920px the content column simply gains margin; the layout does not stretch. On hover-none touch devices, hover fills and the illustration ping do not apply, and the carousel relies on native touch drag with the same 500ms slide dimming. Nothing is hidden on mobile that exists on desktop.

## What does not exist

There is no navigation menu, no cookie banner, no form, no send button, no theme switch, and no search. There is no shop, cart, price, or currency figure. There is no street address. There is no hero entrance choreography, no letter reveal, no parallax, and no ambient hero loop; the hero is still until hovered. The carousel has no buttons, no dots, no autoplay, and no wrap. There is no loading spinner in the build. Article pages have no comments, share buttons, sidebar, or related rail. The response-time line is plain text, not a link. No photograph of a person and no fetched image appears anywhere.

## Build

Build five static pages sharing one stylesheet and one script: home, stories index, two primary-locale articles, and one second-locale article, plus a plain not-found page. Declare the palette as custom properties once. Implement the language toggle as a sliding-handle pill that re-renders interface copy between the two locales, the drag carousel with dim-and-desaturate slides at 500ms ease, the story cards with their 500ms, 400ms, and 300ms hover layers, the bento hover states at 300ms and 250ms, the quotation pulse at 2000ms ease infinite, the hero hover ping at 1500ms, and document view transitions at 250ms ease both where supported. Preserve the headline source casing, three-span structure, and trailing comma, and the displayed-versus-target email mismatch. Use labelled placeholder boxes and one inline SVG illustration for all visuals. Leave every not-recorded movement unbuilt.

## Verify

Check that each page has exactly one h1, that the home headline source text is mixed case with a trailing comma while rendering uppercase, and that the middle span sets larger. Check that the language toggle switches both ways with a 500ms handle slide, that REACH OUT anchors to the contact block, that story cards navigate, that the carousel drags without wrapping and dims off-centre slides over 500ms, that ALL STORIES leads to the index with a 300ms arrow slide, that article NEXT links chain correctly, and that an unknown address shows the not-found page. Check the quotation pulse runs at 2000ms and the hero ping fires once per hover at 1500ms. Check at 390px width that cards peek and nothing overflows horizontally. Check that no price, currency symbol, real name, street address, form, or fetched image appears anywhere, and that the displayed email address sits mid-sentence with its mismatched mailto target intact.
