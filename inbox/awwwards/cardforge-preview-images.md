---
title: Cardforge — Social Preview Images from the Markup You Already Write
sourceUrl: https://ogkit.dev/home
siteType: Tech & SaaS
author: tole
tags: developer tool, social preview images, html and css, api key, saas pricing
---

# Cardforge — Social Preview Images from the Markup You Already Write

## Role

You are a senior front-end engineer and visual designer rebuilding a single marketing homepage, with a static pricing panel below it, for a fictional developer tool called Cardforge. Cardforge generates dynamic social preview images — the cards that appear when a page is shared — from the site owner's own HTML and CSS, declared directly in their own codebase. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, product name, logo, wordmark, author name, platform name, video-host name, payment-provider name, copy, screenshots, videos, or legal text. Every name, quotation, requirement, and contact detail in the build is invented for this fictional brand or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

A note on provenance, which the build should respect rather than hide: the reference page is rendered by JavaScript from an application shell, so its header and footer were recorded from browser observation rather than from static markup, and its body copy arrived inside a data payload rather than as plain HTML. The build therefore renders the header and footer as ordinary static elements, exactly as described below, and does not attempt to recreate any application framework, data payload, client script, or account system behind them. Nothing in the finished page should hint at a real underlying stack; it is a plain, self-contained document that merely looks and reads like the described page.

## Goal

Build one self-contained page that feels like a quiet, confident developer tool: a mostly white page, very pale grey panels, dark navy text, blue buttons and links, plain sans-serif type throughout, a narrow centred content column, thin dividers between sections, and a simple pricing table. There is no spectacle. The page opens with a plain header — wordmark, a small "website" label, three navigation tabs, and log-in and sign-up controls — then a large bold hero heading, a short lead paragraph, one link to get an API key, and a product screenshot panel. It continues with a demonstration section built around a still video panel, three feature blocks each paired with a screenshot panel, a closing call to action, five frequently asked questions rendered as static text, a final sign-up callout, a static pricing panel with three plans and four more questions, and a small footer. The mood is practical and unadorned, closer to well-kept documentation than to a launch page: generous white space, honest copy, and almost no motion beyond quick 150ms hover colour changes on links and buttons. If a visitor finishes the page feeling that the tool is simple and that there is nothing new to learn, the build has done its job.

## Rules

- Fictionalise everything: the brand is Cardforge. Do not name any real company, product, video host, payment provider, content-delivery network, web framework, content-management system, or social network as if it belonged to this product. Generic words such as "framework", "content-management system", "plain HTML", "API key", "social preview image", "link preview card", "template tag", and "wildcard domains" are fine.
- One page only: the homepage plus a static pricing panel beneath it, in the same file. Do not build a documentation site, a guide page, a log-in flow, a sign-up flow, an account area, a billing portal, a checkout, or a working image generator. Every control is an inert placeholder; clicking it must not leave the page, submit anything, or create an account.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, percentage counter, age gate, or enter gate: the page loads straight into the header and hero. A thin top progress bar during navigation is the only load-related element described in the Motion Table, and even that is optional decoration, never a gate.
- No real photography, logos, screenshots, badge artwork, or video files. Every image or video area is a labelled placeholder media box: a flat pale panel with a short caption describing what would sit there (for example "Placeholder: product screenshot"). Never hotlink an image, never embed an external video player, and never load a script from a network.
- All links are inert placeholders pointing at example destinations such as `https://cardforge.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@cardforge.example`.
- Colour is described in words, with only the two measured neutrals in §1 given as hex values. Do not invent additional brand hexes; derive tints by opacity over the described colours or describe them in words.
- Typography is described by character, not by proprietary family name: a plain, humanist sans-serif for everything, from a system or open font stack, with a monospace style reserved for the one small code token mentioned in the features.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it. The unused pulsing keyframe and the unused transition utilities found in the reference stylesheet are inspection-only findings and must not be built as motion.
- Respect `prefers-reduced-motion`: with it set, the hover colour transitions and the optional progress-bar movement are removed and state changes are instant. The reference stylesheet itself carried no reduced-motion rule; adding one is a deliberate, disclosed improvement, not a claimed observation.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states, sufficient contrast for body text on white, alt-style captions on placeholder boxes, real links for navigation, and a video panel whose play control is clearly decorative and does nothing.
- The build is a single self-contained HTML file with embedded CSS and, at most, a few lines of vanilla JavaScript for the optional progress bar. No frameworks, no external requests, no analytics, no tracking pixels, no forms, no inputs, and no buttons that submit anything.

# Replica Specification

## §1 Palette and type

Measured neutrals — the only hex values to use:

- White `#fff` — the page background, the header and footer ground, and text on the blue sign-up button.
- Black `#000` — the darkest neutral, reserved for the strongest text moments and the wordmark if a near-black ink is preferred over navy; use sparingly.

Every other colour is described in words, because the reference stylesheet's large measured palette consisted of generic utility colours and translucent variants that were never mapped to named brand roles, so assigning any of them to this fictional brand would be invention rather than measurement:

- Dark navy — the body text and heading ink on the white page; deep enough to read as almost black at small sizes, but visibly blue-black beside pure black.
- Medium blue — the primary button background and the colour of inline links; on hover the button deepens to a slightly darker blue (see §8A), and links may underline.
- Very pale grey — section panels, the pricing table's quiet banding if any, placeholder media fills, and the light pill highlight that appears behind a hovered navigation tab.
- Pale grey — hairline dividers between sections, placeholder panel borders, and table rules.
- Mid grey — secondary labels, captions, muted footer text, and the resting colour of the small grey text links that darken on hover.
- A single red accent — present only inside the hero product screenshot in the reference; in this build it may appear as one small red detail drawn inside the hero placeholder panel, and nowhere else on the page.

Colour behaviour: the page is overwhelmingly white and pale grey, with blue reserved for things a visitor can act on. Nothing is saturated except the blue button and that one red detail inside the screenshot panel. There are no gradients behind sections, no coloured hero band, and no dark-mode variant in this build, even though the reference stylesheet contained colour-scheme conditions; the described page is the light one.

Typography, by character:

- Everything is set in one plain, humanist sans-serif with a comfortable x-height and unshowy letterforms — the kind of face that disappears into documentation. Use a system or open sans stack; do not load a proprietary family and do not name one in the build.
- The hero heading is large and bold, set tight, in dark navy, and allowed to wrap over two or three lines inside the narrow column. Section headings are smaller and bold; feature subheadings are bold at close to body size; the pricing heading matches the section-heading scale.
- Body copy is small and plain, with a line-height around 1.5 to 1.6 and short, direct sentences. Measured prose sizes in the reference cluster around a base near 1.125rem with small labels near 0.8125rem; scale fluidly rather than fixing every size.
- Navigation tabs, header controls, and footer links are small sans, medium weight where they act as controls. The sign-up control is white text on the blue button; the log-in control is plain text.
- One monospace-style code token appears inside a feature paragraph, naming the render query a developer appends to a URL to preview a template. Set it in a generic monospace stack on a very pale grey chip; the exact token is invented for this fictional brand, along the lines of `?cardforge=render`.
- The wordmark "Cardforge" is set as bold lowercase sans letterforms, treated as a simple text mark rather than artwork. No drawn logo is required; if a mark is wanted, a plain rounded square containing the letter "c" is enough, drawn with CSS shapes only.

Layout rhythm: a narrow centred content column with wide side margins on desktop, sections separated by large vertical padding and thin dividers, and text aligned to the left inside the column. Corners are modestly rounded — the blue button has a medium corner radius, placeholder panels are gently rounded rectangles, and the navigation hover highlight is a soft pill. Nothing is circular except, optionally, the play marker on the video panel.

## §2 Header — wordmark, tabs, and account controls

The header is plain and sits at the top of the white page with no shadow and no coloured band. At the left, the wordmark "cardforge" in bold lowercase sans, followed by a small muted label reading "website", separated from the wordmark by a slash or a short gap, so the pair reads as a breadcrumb-like identifier for the marketing site. Beside or below that pairing sit three navigation tabs, labelled along the lines of "Guide", "Pricing", and "Docs", set as small text links. Hovering a tab gives it a light grey pill highlight behind the text; the timing of that highlight was not recorded (see §8A), so it may simply appear, or fade with an unclaimed generic treatment. At the right end of the header, a plain "Log in" text link and a "Sign up" control styled as the blue button with white text and a medium corner radius. On hover, the blue button's background deepens over the measured 150ms (see §8A).

All header controls are inert placeholders pointing at `#` anchors or `https://cardforge.example/` paths. There is no log-in form, no sign-up form, no menu that opens, and no account state. Because this header was recorded from browser observation of a JavaScript-rendered region rather than from static markup, the build renders it as ordinary static HTML and makes no claim about any underlying application structure. On narrow screens the header wraps gracefully: the wordmark and account controls stay on the first line if they fit, and the tabs move beneath them; no hamburger menu was observed, so do not invent one — a simple wrap is the honest treatment.

## §3 Hero — heading, lead, API-key link, screenshot

Directly beneath the header, inside the narrow centred column, the hero is three things stacked with generous spacing: a large bold heading, a short lead paragraph, and a single link, followed by the product screenshot panel.

The heading, invented for this fictional brand, says in one or two sentences that social preview images can be generated from the visitor's own markup, along the lines of: "Dynamic social preview images, written in your own HTML and CSS." Keep it declarative and free of superlatives. The lead paragraph, two or three short sentences in the small sans, explains the idea in paraphrase: instead of designing share cards in a separate tool or maintaining static image files, the developer declares each card where the page already lives, and Cardforge renders it into an image whenever the page is shared. The paragraph should promise less work, not magic, and should not name any real platform, framework, or social network.

Beneath the lead, one link labelled along the lines of "Get your API key", styled as a blue text link or a quiet blue button, pointing at an inert `.example` destination. Its hover behaviour was not separately recorded beyond the general link colour transitions in §8A; a simple underline or colour deepening is enough, with no invented timing claimed for this specific link. No secondary hero button and no video link belong in the hero; the demonstration has its own section below.

Below the link, the product screenshot panel: a wide, gently rounded placeholder box in very pale grey with a hairline border and the caption "Placeholder: product screenshot — a page template beside its rendered preview card". Inside the panel, simple drawn shapes may suggest the scene — a pale code-editor rectangle on one side, a white preview card on the other, and the single small red accent detail mentioned in §1 — but no real screenshot, interface capture, or brand artwork may be reproduced. The panel is a still image in this build; it does not animate on load, does not reveal on scroll, and clicking it does nothing.

## §4 Demonstration — heading, paragraph, still video panel

A section separated from the hero by a thin divider. The heading, in the section-heading style, invites the visitor to watch the tool work, along the lines of "See Cardforge in action". Beneath it, a short paragraph in paraphrase: a two-to-three-minute walkthrough showing a template being declared on a page, previewed in the browser, and served as a finished preview image, with no separate design tool involved. Keep the paragraph to two sentences and do not promise a specific runtime as a measured fact; if a duration is mentioned at all, present it as approximate and invented for this fictional brand.

Below the paragraph sits the video panel: a wide sixteen-by-nine placeholder box in very pale grey, gently rounded, with a centred circular play marker drawn in CSS and the caption "Placeholder: demonstration video". The panel is still. It does not play, does not load a video file, does not embed an external player, and clicking it does nothing. In the reference, the embedded player's own overlay elements carried their own internal transitions; those belong to the third-party player, not to this page, and they are deliberately not reproduced — the Motion Table records them only to explain why they are excluded. There is no transcript, no chapter list, and no thumbnail artwork beyond the flat panel and its caption.

## §5 Features — three blocks with screenshot panels

A section with a bold heading, invented for this fictional brand, along the lines of "Everything stays in your codebase", followed by three feature blocks stacked vertically inside the column. Each block has a bold subheading, one descriptive paragraph in paraphrase, and a screenshot placeholder panel beneath or beside the text. The three blocks, in order:

1. **Declare a card with one plain template tag** — the developer places a single markup tag carrying their own HTML and CSS on any page, and Cardforge turns that declaration into the page's social preview image. The paragraph should stress that the design lives next to the content it describes, changes with it, and needs no exported image files to keep in sync. The panel caption reads along the lines of "Placeholder: screenshot — a template tag declared in a page".
2. **Refine designs live in the browser** — appending the render query token (the monospace chip from §1, for example `?cardforge=render`) to any page URL turns the declared template into a full-page preview that can be inspected and polished with ordinary browser tools. The paragraph should make clear that what is previewed is what will be rendered, at full size, with no separate editor to learn. The panel caption reads along the lines of "Placeholder: screenshot — a template previewed full-page in the browser".
3. **Fits the stack and assets already in use** — the tool works with the site's existing styles, fonts, images, and templates, whatever framework or content-management system produced the page, including plain hand-written HTML. The paragraph should avoid naming any real framework or system and instead promise that nothing about the current setup has to change. The panel caption reads along the lines of "Placeholder: screenshot — the same template across different site setups".

The blocks are static. Their screenshot panels do not reveal, fade, or slide on scroll; no scroll-triggered motion was observed or measured, and none should be added with a claimed timing. Dividers or generous spacing separate the blocks, and the text column stays narrow even though the panels may run the full column width.

## §6 Closing call to action

After the features, a short closing section: a bold heading, invented for this fictional brand, along the lines of "Your next shared link can design itself", a one- or two-sentence paragraph in paraphrase inviting the visitor to create an account and declare their first card in minutes, and one link labelled along the lines of "Create account", styled consistently with the hero link and pointing at an inert `.example` destination. There is no form, no email field, and no pricing summary in this section; it is a plain invitation, separated from its neighbours by the usual divider and white space.

## §7 Frequently asked questions — five static answers

A section headed along the lines of "Frequently Asked Questions", above five questions, each shown with its answer directly beneath it as static text. No expand-and-collapse behaviour was observed, the questions were not clicked during observation, and none is built: every answer is simply visible, which also keeps the page fully readable without JavaScript. Each question is set bold at close to body size, each answer in the small sans, with spacing or a hairline divider between pairs. The five topics, with paraphrased answers written for this fictional product:

1. **What does Cardforge actually do?** — it is a tool for developers that generates dynamic social preview images from plain HTML and CSS declared in their own codebase, so each page's share card is rendered from markup rather than maintained as a static image file.
2. **How is it different from other preview-image tools?** — there is no custom design language to learn, no external editor to keep in sync, and no headless-browser setup to maintain; the card is written with the same stack, styles, and assets as the page itself.
3. **Is there anything new to learn?** — no; knowing HTML and CSS is already enough, and the preview query lets the result be checked in the browser before anything is shared.
4. **Will it fit an existing framework or content-management system?** — yes; it is framework-agnostic and works with common frameworks, content-management tools, or plain HTML, because the declaration is just a tag in the page.
5. **What does setup look like?** — drop a small template tag into a page, preview the card instantly in the browser, and production images are then rendered and served automatically whenever the page is shared.

## §8 Final sign-up callout and footer

The last homepage section is a compact sign-up callout: a bold heading along the lines of "Sign up", a short paragraph in paraphrase saying that starting is free and the first card takes minutes, and a "Sign up" link styled as the blue button or a blue text link, inert like every other control. Its hover behaviour follows the general measured link and button transitions in §8A; no separate timing was recorded for this specific link, and none should be claimed.

The footer is small and quiet, separated by a thin divider. It carries a row of plain text links labelled along the lines of "Demo", "Features", "Terms", "Privacy", and "Sign up", all inert `.example` destinations, and a copyright line for the fictional brand with the current year, for example "Copyright © 2026 Cardforge". The muted grey footer links darken on hover over the measured 150ms colour transition (see §8A). No social-network logos, handles, badges, newsletter form, or legal text appear. Because the footer, like the header, was recorded from browser observation of a JavaScript-rendered region, it is built as static HTML with no claim about any underlying application.

## §9 Pricing panel — three plans, details, and four questions

Below the homepage sections, in the same file, a static pricing panel represents the pricing page. It is a representation, not a separate live page: no checkout, no billing portal, and no plan selection flow is built, and every link in it is inert.

The panel opens with a heading along the lines of "Simple pricing" and a short lead paragraph in paraphrase: plans are priced by how many pages carry a declared card, traffic is never metered, and every plan can be started without a card. Beneath it, a plain table with three columns — plan, price, and pages — and three rows carrying these figures as data:

- **Free** — $0 — use on 25 pages.
- **Basic** — $99/year — use on 1,000 pages.
- **Pro** — $299/year — use on 10,000 pages, plus wildcard domains.

A note under the table, in paraphrase, says that every plan includes traffic without a cap, that larger needs point to tailored plans, and that questions are answered in the pricing questions below. The table uses hairline rules, left-aligned text, and at most a very pale grey band behind the header row; there are no highlighted "most popular" columns, badges, or toggle switches, because none were described.

Beneath the table, three plan detail blocks, one per plan, each with a heading combining the plan name and price, a one-line description in paraphrase, a short feature list, and an inert closing link:

1. **Free** — a way to start at no cost; 25 pages; traffic without a cap; domains without a cap. The closing link is labelled along the lines of "Create account".
2. **Basic** — for growing sites and blogs; 1,000 pages; traffic without a cap; domains without a cap. The closing link is labelled along the lines of "Sign up".
3. **Pro** — for larger sites with more content; 10,000 pages; traffic without a cap; domains without a cap; wildcard domains with signed URLs. The closing link is labelled along the lines of "Sign up".

After the plan blocks, a tailored-plans block: a bold heading along the lines of "Custom plans", a paragraph in paraphrase for agencies, larger sites, or teams needing higher limits or dedicated support, and an inert "Get in touch" link pointing at `hello@cardforge.example` or an `.example` path. No contact form is built.

The panel closes with four pricing questions, again as static text with visible answers, under a heading along the lines of "Frequently Asked Questions":

1. **What counts as a page?** — one unique URL where the tool is installed to make and host that page's preview image.
2. **What happens above the page limit?** — new images stop generating, already-cached images keep serving, and upgrading resumes generation.
3. **Is traffic really unlimited?** — yes; views, impressions, and social traffic are not metered, and payment is per page only.
4. **Can several domains be used?** — yes; domains are unlimited within the page limit.

Hovering the pricing links follows the same measured 150ms colour behaviour as the other grey and blue links; no separate pricing-link timing was recorded, and none should be invented.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values from rendered-page capture, reconciled with stylesheet inspection; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value. Capture summary, stated honestly: on a desktop viewport, twenty-four animation starts were recorded, and on a phone viewport, seven — and every phone start belonged to the thin top progress bar described in row 1, because a touch viewport produces no hover. The desktop starts comprised that same progress bar, the hover transitions in rows 2 to 4, and the third-party video player's internal overlay transitions excluded in row 9. No Web Animations API animations were running at load, after scrolling, or at the end of capture on either viewport, and no entrance, scroll-reveal, or looping motion was observed anywhere on the page.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Top progress bar movement and fade | Page load and navigation | A thin progress bar fixed to the top edge of the viewport, and its container | 200ms per step | 0ms | linear | The bar's horizontal transform steps toward completion in 200ms linear increments, and the container fades by opacity over 200ms linear when it finishes. This is navigation feedback, never a gate or splash screen. The build may include a minimal version or omit it entirely; if included, use exactly these timings and remove it under reduced motion. |
| 2 | Link opacity fade | Hover or focus | A header link that fades toward 80% opacity | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | Opacity only, from full to 0.8 and back. Desktop capture only; touch devices simply do not hover. |
| 3 | Blue button background deepening | Hover or focus | The blue sign-up button in the header, and by extension the other blue buttons | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | Background colour only, from the resting medium blue to a slightly darker blue. Text stays white throughout. |
| 4 | Grey link and icon colour darkening | Hover or focus | Muted grey text links, such as the footer links, and one small muted icon button | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | Colour only, from mid grey toward dark grey or near-black. No underline sweep, no movement. |
| 5 | Navigation tab pill highlight | Hover or focus | The three header navigation tabs | Not recorded | Not recorded | Not recorded | A light grey pill highlight appears behind the hovered tab. It was observed visually, but no timing was measured for this specific highlight, so it may appear instantly or with an unclaimed generic treatment; do not assign it the 150ms from rows 2 to 4 as if measured. |
| 6 | Hero and callout link hover | Hover or focus | The API-key link, the create-account link, the final sign-up link, and the pricing links | Not recorded | Not recorded | Not recorded | These specific links were not individually hovered in a way that produced a separate measurement. Style them consistently with rows 2 to 4, but claim no distinct timing for them. |
| 7 | Entrance and scroll appearance | Page load; scrolling | Hero heading, lead, screenshot panel, and the three feature screenshot panels | Not recorded | Not recorded | Not recorded | No entrance motion and no scroll-reveal motion were seen, and capture recorded no running animations for these elements. They are simply visible. Do not add a fade, rise, or reveal with a claimed duration. |
| 8 | Demonstration video playback | Click on the video panel | The still video placeholder panel | Not recorded | Not recorded | Not recorded | The video was not played in observation and does not play in this build. The play marker is decorative and clicking does nothing. |
| 9 | Embedded player overlay transitions | Hover inside the embedded player | The third-party video player's own overlay elements | 200ms | 0ms | cubic-bezier(.05,0,0,1) | Recorded during capture as maximum-width and opacity transitions inside the embedded player. These belong to the player, not to this page, and are excluded from the build, which contains no embedded player at all. Listed only so the capture is fully accounted for. |
| 10 | Question expand and collapse | Click on a question | The five homepage questions and four pricing questions | Not recorded | Not recorded | Not recorded | No expand-or-collapse behaviour was observed and none is built; questions and answers render as static, always-visible text. |

General motion character: almost nothing moves. The only page-owned motion is quick, quiet hover feedback at 150ms with a standard ease, plus the optional 200ms linear progress bar during navigation. There is no parallax, no scroll-jacking, no pinned sequence, no marquee, no carousel, no looping animation, and no loader. Two inspection findings must not become motion: a pulsing keyframe defined in the reference stylesheet (a one-second scale-and-fade cycle) was never used by any element on these pages, and a family of generic transition utilities defined in that stylesheet likewise went unused in the fetched markup — the live 150ms hovers above come from the rendered page, where the JavaScript-built header and footer do carry transition behaviour. Build only rows 1 to 4 as timed motion, treat row 5 as an untimed highlight, and leave everything else still.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844, where the rendered page measured roughly 5,358px and 4,752px tall respectively. Design fluidly between and beyond them, but do not claim other sizes were checked. The reference stylesheet's measured breakpoint conditions were minimum widths of 40rem, 48rem, 64rem, 80rem, and 96rem, alongside hover-capable, fine-pointer, dark colour-scheme, and forced-colours conditions; treat those as engineering context, not as verified layout observations, and do not build a dark variant.

- At 1440×900: the header spans the page with the wordmark and tabs at the left and the account controls at the right; the hero, demonstration, features, call to action, questions, callout, and pricing panel share the narrow centred column with wide margins; screenshot and video panels run the column width; the pricing table shows its three columns comfortably.
- At 390×844: everything stacks in one column. The header wraps, with the wordmark and account controls first and the tabs beneath if needed; the hero heading scales down while keeping its bold character; the screenshot and video panels keep their wide ratios at column width; feature blocks stack text above panel; the pricing table either compresses its three columns or scrolls horizontally inside its own container without breaking the page; question and answer pairs remain fully visible static text.
- Between those sizes, use fluid type scaling and sensible breakpoints — roughly, the column simply narrows and the header wraps earlier — but treat those intermediate behaviours as engineering choices, not verified observations. No separate mobile layout, mobile menu, or mobile-only content was observed, and none should be claimed.
- Hover motion is a desktop behaviour: the phone capture recorded no hover transitions at all, only the progress bar. On touch devices the links and buttons simply sit at rest, and every piece of copy remains readable without hover.
- Touch targets on the phone layout are at least 44px tall where practical. No horizontal scrollbar at either verified size; placeholder panels and the pricing table are clipped or contained by the column.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No announcement bar, intro loader, splash screen, preloader percentage, age gate, or enter gate.
- No working log-in, sign-up, account area, API-key issuance, billing portal, checkout, or image generator.
- No real logos, wordmark artwork, screenshots, interface captures, photographs, or video files; placeholder media boxes and drawn shapes only.
- No embedded external video player, and none of its overlay behaviour.
- No form, input, or submit button anywhere in the build.
- No accordion behaviour on the questions; every answer is visible static text.
- No trust strip, logo wall, testimonial carousel, scrolling marquee, chat widget, support bubble, newsletter pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax, scroll-jacking, pinned scroll sequences, scroll reveals, entrance animations, or looping motion; the unused pulsing keyframe from the reference stylesheet is not built.
- No dark-mode variant, even though the reference stylesheet contained colour-scheme conditions.
- No real company, product, platform, framework, payment-provider, video-host, or author names; no real legal text or privacy policy.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header element with the wordmark, website label, navigation tabs, and account controls; a main element containing the hero, demonstration, features, closing call to action, questions, final sign-up callout, and pricing panel as sections with labelled headings; and a footer with the link row and copyright line. Style with embedded CSS using custom properties for the two measured neutrals from §1 and word-described colours for the rest, expressed as ordinary CSS colour values chosen to match the descriptions without claiming they were measured. Set everything in a system or open humanist sans stack, with a generic monospace stack for the single code token. Implement the timed motion exactly as measured: 150ms cubic-bezier(.4,0,.2,1) transitions on link opacity, blue-button background colour, and grey-link colour, applied on hover and focus alike; the navigation pill highlight untimed or with an unclaimed generic treatment; and, only if desired, a thin top progress bar stepping by transform over 200ms linear with a 200ms linear opacity fade on completion, driven by a few lines of vanilla JavaScript and never blocking content. Remove all of it under `prefers-reduced-motion`. Every placeholder media box is a div with a flat very-pale-grey fill, a hairline border, a gentle corner radius, and a centred caption; the hero panel may contain simple drawn shapes and the single red accent detail. The pricing table is a real table element with plan, price, and pages columns. All links point to `#` anchors or `https://cardforge.example/` paths; the only email shown is `hello@cardforge.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the header and hero with no loader, banner, gate, or announcement bar; the only permitted load element is the optional thin progress bar at 200ms linear, and it never blocks reading.
- The header shows the wordmark, the "website" label, three tabs with a light grey pill highlight on hover, a plain log-in link, and the blue sign-up button deepening over 150ms on hover or focus.
- Grey footer and text links darken over 150ms, the fading header link eases toward 80% opacity over 150ms, and no other element animates with a claimed timing.
- The hero heading, lead, and API-key link are followed by the captioned screenshot placeholder with its single red detail; nothing reveals on scroll and nothing loops.
- The demonstration panel is a still, captioned placeholder with a decorative play marker; no video plays and no external player is embedded.
- The three feature blocks each carry a bold subheading, one paraphrased paragraph, and a captioned screenshot placeholder, with the monospace render-query token inside the second block.
- The five homepage questions and four pricing questions show their answers as static, always-visible text; nothing expands or collapses.
- The pricing table carries the exact figures — Free $0 for 25 pages, Basic $99/year for 1,000 pages, Pro $299/year for 10,000 pages plus wildcard domains — with the three plan detail blocks and the tailored-plans block beneath it.
- Only the two measured hex values from §1 appear as claimed measurements; every other colour matches its word description, and no invented brand hex is presented as measured.
- Type is one plain humanist sans throughout, bold headings in dark navy, small body copy, and a single monospace token; no proprietary family is loaded or named.
- Every image or video area is a captioned placeholder box or drawn shape; there are no external image, font, script, or stylesheet requests, and no form, input, or submit button exists.
- No real brand, product, platform, framework, payment-provider, video-host, or author names appear anywhere; the fictional brand is Cardforge throughout, and contacts use `.example`.
- At 1440×900 the narrow column and header hold as described; at 390×844 everything stacks in one column with no page-level horizontal scrolling, the header wraps without a hamburger menu, and touch targets are at least 44px tall where practical.
- Under reduced motion, hover transitions and the progress bar are removed and all content is simply visible and still.
- There is no cookie banner, announcement bar, chat widget, pop-up, marquee, carousel, or dark-mode variant anywhere in the build.

## Provenance and honest limitations

This specification describes a JavaScript-rendered page, and the build should not pretend otherwise. The header and footer were recorded from browser observation because they are rendered by application code and do not appear in the fetched static markup; the body copy was recovered from a data payload inside an application shell rather than from plain HTML. The build renders all of it as static elements and recreates none of the underlying machinery. Conflicting observations were resolved in favour of the fetched content: an observed hero heading variant with an extra intensifying word, an observed free-start hero button, an observed timed video link, and an observed four-step how-it-works list did not appear in the fetched content and are not reproduced; the fetched homepage carries five questions, not the roughly eight first estimated, and the pricing page carries four more. The fetched pages carried no document title element, so the build invents none beyond the wordmark as page identifier. Colour is described in words because the measured stylesheet palette was a large set of generic utility colours and translucent variants never mapped to brand roles; only white and black are given as hex. Type is described by character for the same reason. Motion timings come from rendered-page capture first, stylesheet inspection second, and visual observation last: the 150ms hover transitions and 200ms progress bar were captured on the rendered page, the pulsing keyframe and generic transition utilities were found in the stylesheet but unused and are excluded, the navigation pill highlight was seen but not timed, and everything else is honestly marked not recorded. The embedded player's internal overlay transitions were captured and deliberately excluded as third-party behaviour. Responsive claims are limited to the two verified viewports; intermediate behaviour is engineering judgement, and no mobile-specific layout was observed beyond the stacked column at phone width.
