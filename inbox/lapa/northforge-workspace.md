---
title: Northforge Workspace
sourceUrl: https://firebase.studio/
siteType: SaaS Landing
author: tole
tags: ai-workspace, developer-tools, dark-hero, product-screenshot, rotating-headline
---

# Northforge Workspace

## Role

You are a front-end developer building a one-page marketing site for Northforge Workspace, a fictional browser-based workspace where small teams build full-stack applications with help from an AI assistant. The page opens with a bright orange notice banner, a slim header, and a large black hero containing a short eyebrow line, a huge headline with one rotating highlighted token, a supporting paragraph, an inert prompt field, a three-way tab switcher, and a wide product-screenshot panel decorated with two wandering collaborator cursors, two blinking caret marks, and a soft breathing glow. Below the hero sit a three-step getting-started section, then four alternating feature sections covering building with the assistant, sharing and collaborating, tuning an app across platforms, and developing and deploying with confidence. The page closes with a multi-column footer carrying a status line, learning links, community links, support links, a tools column, and small legal links. Everything named on the page is invented for this build: the product, the assistant, the template names, the workspace counts, the dates, and every line of copy. Add nothing beyond this specification: no pricing table, no blog index, no sign-in form, no chat widget, and no banner of any kind beyond the single orange notice strip described below.

## Goal

One self-contained page that feels like a polished developer-tool launch page: a near-black hero with white display type and saturated accent colour, giving way to calm light sections with generous whitespace, small uppercase eyebrow labels, large rounded headings, and wide screenshot placeholder panels tinted soft pink, pale blue, pale cream, and lime. Motion is specific and measured rather than decorative everywhere: a headline token crossfades on a one-second cycle, two collaborator cursors wander on long infinite loops, two carets blink once a second, a glow slowly breathes, navigation links shift colour on hover, the header surface eases its colours as the page scrolls, product images ease their transform over half a second, and two tilted side cards drift in once. Everything else rests still, and anything whose timing was not recorded changes state plainly or not at all. All screenshots and illustrations are labelled placeholder boxes, nothing external is loaded, no audio plays, and no real brand, company, product, or person is referenced anywhere.

## Rules

- Use only the fictional product name, assistant name, template names, counts, dates, and copy written in this prompt. Never substitute a real product, company, code host, framework, or person.
- Keep the palette to the measured colours listed in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Tones not in that list are described in words only and mixed from the measured colours at partial opacity, or carried by label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the tab switcher, the prompt field, a general scroll reveal, or a page-load entrance.
- Respect reduced-motion preferences: when reduced motion is requested, the rotating headline token rests on its first word, the cursors and carets rest still and visible, the glow stops breathing, the tilted side cards sit in their final position, and every transition in the motion table is removed.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@northforge.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: editor screenshot with assistant panel open".
- No consent or cookie banner, popup, floating consent icon, newsletter prompt, award badge, or chat widget appears anywhere on the page, in any language. The orange strip at the very top is a plain product notice, not a consent control, and it carries no accept or decline buttons.
- The hero prompt field is an inert empty field. It submits nothing, and there is no working form anywhere on the page.
- Header controls, footer links, and call-to-action buttons are inert labelled controls; they do not link to any real service.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- Pure black #000000: the hero ground, the deepest panels inside the screenshot placeholders, and the page theme colour.
- Near-black #090909: large dark section grounds just softer than the hero.
- Charcoal #1f1f1f: raised dark cards, the prompt field surface, and dark text on light ground.
- Deep slate-teal #101d21: dark tinted panels behind feature screenshots.
- White #ffffff: hero headline text, light section grounds, and card surfaces. This is the expanded form of the measured short white value; use this one spelling consistently.
- Bright orange #ff9100: the top notice banner and the strongest call-to-action accents.
- Amber #ffab00: secondary accents, one collaborator cursor, and warm highlights inside placeholders.
- Soft pink #fdadee: a tinted feature panel and one rotating-token state.
- Pale blue #d7e7ff: quiet tinted panels behind screenshots and sharing content.
- Mid blue #3186ff: links on light ground, one caret mark, and focus-style accents.
- Bright blue #4285f4: the second collaborator cursor and small product-window accents inside placeholders.
- Lime #c6ff00: a loud highlight for one rotating-token state and small sticker-like accents.
- Pale cream #fff1de: warm tinted panel behind the getting-started content.

Muted green, mid grey, and any softer neutral seen in screenshot areas are not carried by measured hex values in this list: render them by mixing the measured colours at partial opacity over black or white described in words, and never introduce a grey or green hex value. Corners are generously rounded on cards, screenshot panels, and the prompt field, and fully rounded on pills, tabs, and buttons. Shadows are soft and dark, mixed from black at partial opacity; there are no hard offset sticker shadows on this page.

Typography by character only, never by name. Headings use a bold, rounded, friendly sans-serif with tight leading; the hero headline is poster-sized and may break across two or three lines, with one token replaced by a rounded coloured tile carrying a short word or symbol. Eyebrow labels are small, uppercase, letter-spaced sans-serif. Body text is a clean, plain sans-serif at a modest reading size with comfortable line height. Navigation links and buttons use the same clean sans at small sizes, medium weight. Text inside screenshot placeholders may use a monospace character for code-like lines, described in words and rendered with a generic monospace stack. Nothing is set in a serif face anywhere.

## Notice banner

A single bright orange strip runs across the very top of the page, above the header. Centred inside it, in dark text, is a short invented notice in the spirit of a product transition: a bold lead-in announcing that Northforge Workspace will retire on 14 October 2027, followed by one plain sentence explaining that new workspaces can no longer be created and that existing projects can be carried over to the team's newer tools, ending with an inert text link reading "Read the migration notes". The strip is static: no entrance, dismissal, or hover timing was recorded, so it simply sits there, and it has no close button. It is a product notice only; build no consent wording, no accept or decline controls, and no second banner anywhere else on the page.

## Header

Below the notice strip sits a slim header. On the left is the wordmark "Northforge" in the bold rounded face, preceded by a small geometric mark drawn with shapes — a simple angular forge-like glyph in bright orange and amber — or a labelled placeholder disc if drawing is impractical. The navigation row carries four plain labels in order: "Menu", "Home", "Docs", and "Support", followed on the right by two controls: a quiet text control reading "Pricing" and a filled pill button reading "Open Northforge", with a second pill reading "Get started" beside it on wide screens. Navigation links shift their text colour over 300 ms with the default ease on hover; this was confirmed repeatedly in rendered capture at the desktop size, so apply a gentle colour deepening and nothing more — no underline sweep, no lift, no dropdown. The header surface itself eases its background colour and border colours over 300 ms with the default ease, confirmed in rendered capture at both captured sizes, consistent with the bar changing tone as the page scrolls beneath it; keep that change subtle, between transparent-over-dark and a light surface with a hairline border mixed from black at low opacity. At the captured mobile size the same labels stack into a compact arrangement under the wordmark rather than a verified hamburger menu; the opened state of any mobile menu was not verified, so render the labels plainly and invent no panel animation.

## Hero

The hero fills the first screen on pure black. Centred near the top is a small uppercase eyebrow reading "The full-stack workspace with an assistant". Below it, the headline is set huge in white across two or three lines, in invented words along the lines of "Build the whole app, from first prompt to live product", with one word in the middle replaced by a rounded coloured tile roughly the height of the line. That tile is the page's signature motion: its background colour transitions over 1000 ms with a cubic-bezier(0.4, 0, 0.2, 1) curve while the symbol or short word inside crossfades — the incoming layer scaling from 90% to full size, fading from transparent to opaque, and un-blurring from a medium blur to none, the outgoing layer reversing — each property over the same 1000 ms and the same curve. Rendered capture confirmed this cycle repeating again and again at both captured sizes, so loop it through three invented states: a lime tile with a spark symbol, a soft pink tile with the word "ship", and a pale blue tile with a bracket symbol. The exact dwell time between swaps was not separately recorded beyond the one-second transition itself, so swap on a calm regular beat and never claim a more precise interval. Under reduced motion the tile rests on its first state.

Beneath the headline sits a supporting paragraph in invented words explaining that the workspace speeds up the whole development lifecycle with an AI assistant, covering server code, interfaces, and mobile apps together in one place. Below that is the prompt field: a wide, dark charcoal, fully rounded empty field with a thin border mixed from white at low opacity and a small circular send-style button at its right end. It carries no placeholder text, accepts no submission, and is purely a visual invitation; no focus or typing timing was recorded, so give it none. A primary pill button reading "Start building" and a quiet secondary control reading "Watch the tour" may sit under the field as inert controls; no hover timing was recorded for them beyond the navigation colour shift, so keep them still or reuse only that same 300 ms colour ease, and never invent a lift.

The lower half of the hero is the product panel. A tab switcher sits centred above it with three pill labels — "Assistant", "Code", and "Preview" — the first shown active on a light pill, the others quiet. No switching timing was recorded and the tabs were not exercised in capture, so render the switcher statically with "Assistant" active and invent no crossfade for it. Below the tabs, a wide rounded screenshot placeholder panel shows the fictional editor: a dark window bar, a file tree column, code-like monospace lines, and an assistant conversation column, all drawn as labelled placeholder regions in the measured colours, with the label "Placeholder: workspace screenshot with assistant panel, editor, and live preview". Behind and around the panel, a soft glow breathes: a blurred radial wash mixed from bright orange and mid blue at low opacity scales gently between its resting size and about one and a half times that size over 4000 ms, ease-in-out, repeating infinitely; rendered capture confirmed it running at both sizes. Two collaborator cursors — small pointer arrows with name flags reading "Mara" and "Dev", one amber and one bright blue — wander slowly over the panel on infinite loops, the left cursor completing its path over 8000 ms and the right over 10000 ms, each segment easing with the default ease; rendered capture confirmed both running at both sizes. Two thin vertical caret marks, one mid blue and one amber, blink inside the screenshot area over 1000 ms, repeating infinitely, confirmed at the desktop size; at the captured mobile size they are hidden, so hide them there too. Two tilted side cards flank the panel on wide screens, one rotated about ten degrees on the left and one about twelve degrees the other way on the right, each a small labelled placeholder card; they arrive once, fading and translating into place over 1000 ms with the cubic-bezier(0.4, 0, 0.2, 1) curve, confirmed once each in rendered capture at both sizes. No other hero entrance timing was recorded, so the eyebrow, headline, paragraph, and prompt field rest in their final positions on load.

## Get to work quickly

The first light section opens with the heading "Get to work quickly, wherever you are" above three steps arranged as cards or columns on a pale cream tint. The steps, in invented words, are: first, bring existing work in — import a repository from a hosted code service, or start fresh from the prototyping assistant, which drafts a new application from plain-language prompts, sketches, drawing tools, and screenshots; second, or pick a starting point from a catalogue of templates for fictional stacks with invented names such as "Harbor for web apps", "Lumen for dashboards", and "Fieldkit for mobile"; third, shape the environment — customise tools and packages with a declarative configuration file so every workspace opens ready to run. A quiet line of invented figures notes that three workspaces are free during the preview period and that members of the fictional Northforge Builders programme can hold up to thirty. Small screenshot placeholder panels accompany the steps. Product images on this page ease their transform over 500 ms with a cubic-bezier(0, 0, 0.2, 1) ease-out curve, confirmed repeatedly in rendered capture at both sizes; apply that to a very gentle scale or settle on the step images and feature screenshots, and remove it under reduced motion. No general scroll-reveal timing was recorded for headings or cards, so they rest in place; the only recorded arrivals are the two tilted hero side cards.

## Build with the assistant

A feature section with a small uppercase eyebrow about AI assistance carries the heading "Build with Wren, the Northforge assistant" and a paragraph in invented words: work alongside the assistant on writing, debugging, testing, restructuring, explaining, and documenting code, using the built-in model or bringing a preferred one. A wide screenshot placeholder on a soft pink panel shows an assistant conversation beside editor code, labelled "Placeholder: assistant suggesting a fix beside the editor". A short row of invented capability chips may sit under the paragraph — "Draft", "Debug", "Test", "Refactor", "Explain", "Document" — as static pills. No interaction timing was recorded in this section beyond the shared 500 ms image transform ease; the chips are still.

## Share and collaborate

The next section, eyebrowed as collaboration, carries an invented heading along the lines of "Share an idea, build it together" and text explaining that early testers can be sent a preview link for a first try of the app and can send feedback from inside it, and that workspaces can be shared so a whole team contributes at the same time, whether or not everyone writes code. The screenshot placeholder here sits on a pale blue panel and shows two collaborator cursors and a comment thread, labelled "Placeholder: shared workspace with comments and live cursors". The wandering-cursor loops belong to the hero only; do not repeat them here, because no cursor motion was recorded in this section. Everything rests static apart from the shared image transform ease.

## Tune every platform

A section eyebrowed as end-to-end testing carries an invented heading along the lines of "Tune the full stack on every platform" and text explaining that a built-in extension catalogue offers thousands of add-ons, that previews run directly in the browser, and that phone emulators are built in for checking layouts before anything ships. The screenshot placeholder sits on a deep slate-teal panel with device frames drawn as labelled placeholder rectangles, labelled "Placeholder: browser preview beside phone emulator frames". No motion beyond the shared image ease was recorded here.

## Develop and deploy

The final feature section, eyebrowed as deployment and monitoring, carries an invented heading along the lines of "Develop faster, deliver with confidence" and text explaining that an app can be published to the fictional Northforge Hosting service in a few clicks with usage visible at a glance, and that production apps can ship to hosted, container, or custom infrastructure while the team keeps full control of how each deploy happens. A screenshot placeholder on a pale cream panel shows a deploy checklist and a simple usage chart drawn with bars in the measured colours, labelled "Placeholder: deployment checklist and usage chart". A closing call-to-action row repeats the inert "Start building" pill and a quiet "Read the docs" control pointing to an in-page anchor. No countdown, pricing, or sign-up form appears.

## Footer

The footer sits on a light ground under a hairline rule. Its first column carries the heading "Current status" with a short invented status line such as "All workspaces operational" beside a small lime dot. The second column, headed "Learn", lists inert links: "Developer guides", "API reference", "Samples", "Libraries", and "Source mirror". The third, headed "Stay connected", lists "Read the blog", "Community forum", "Follow along", "Video channel", and "Attend an event". The fourth, headed "Support", lists "Contact support", "Questions and answers", "Chat community", "Release notes", "Brand guidelines", and "FAQs", with the contact entry pointing to hello@northforge.example. The fifth, headed "Tools for builders", lists invented sibling tools: "Northforge Hosting", "Northforge Preview", "Northforge Emulators", "Northforge Registry", and "All tools". A bottom row carries small legal links — "Terms", "Privacy", and "Cookie settings" — as inert in-page anchors, plus an invented copyright line for the fictional company. Whatever the legal link labels say, build no consent banner, settings popup, or floating icon. Footer link hover was not separately recorded; at most reuse the header's 300 ms colour ease, and never invent a larger effect.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Continuous | Rotating headline tile background | Background colour cycles between lime, soft pink, and pale blue states | 1000 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Confirmed repeatedly in rendered capture at desktop and mobile sizes; dwell between swaps not separately recorded | Rendered |
| Continuous | Rotating headline tile symbol layers | Incoming layer scales 90% to 100%, fades in, and un-blurs; outgoing layer reverses | 1000 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Transform, opacity, and filter each confirmed repeatedly in rendered capture at both sizes | Rendered |
| Continuous | Hero glow behind product panel | Blurred glow scales from resting size to about 1.5× and back | 4000 ms | 0 ms | ease-in-out, infinite | Running in rendered capture at both sizes; scale range from measured stylesheet keyframes | Rendered |
| Continuous | Left collaborator cursor | Pointer with name flag wanders a looping path over the panel | 8000 ms | 0 ms | ease per segment, infinite | Confirmed running in rendered capture at both sizes | Rendered |
| Continuous | Right collaborator cursor | Pointer with name flag wanders a looping path over the panel | 10000 ms | 0 ms | ease per segment, infinite | Confirmed running in rendered capture at both sizes | Rendered |
| Continuous | Two caret marks in screenshot area | Thin vertical carets blink on and off | 1000 ms | 0 ms | ease per segment, infinite | Confirmed at desktop size; hidden at the captured mobile size | Rendered |
| Scroll / arrival | Two tilted hero side cards | Cards fade and translate into their tilted resting positions, once each | 1000 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Transform and opacity confirmed once per card in rendered capture at both sizes | Rendered |
| Hover | Header navigation links | Text colour deepens | 300 ms | 0 ms | ease | Confirmed repeatedly in rendered capture at desktop size; no dropdown or lift | Rendered |
| Scroll | Header surface | Background and border colours ease as the bar changes tone | 300 ms | 0 ms | ease | Confirmed in rendered capture at both sizes | Rendered |
| Hover / settle | Product and step images | Transform eases gently | 500 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | Confirmed repeatedly in rendered capture at both sizes; keep the movement very small | Rendered |
| Click | Tab switcher (Assistant / Code / Preview) | Rests static with Assistant active | not recorded | not recorded | not recorded | Tabs observed above the panel but not exercised; invent no crossfade | Not recorded |
| Load | Eyebrow, headline, paragraph, prompt field | Rest in final position | not recorded | not recorded | not recorded | No loader or intro timing recorded; content appears immediately | Not recorded |
| Scroll | Section headings, cards, feature text | Rest in final position | not recorded | not recorded | not recorded | No general reveal timing recorded beyond the two hero side cards | Not recorded |
| Hover | Call-to-action buttons and footer links | Still, or at most the header colour ease | not recorded | not recorded | not recorded | No separate timing recorded; never invent a lift | Not recorded |

Inspection-only values that must not be built: a short fade-in belonging to roadmap items that do not appear on this page, a generic two-second pulse with no matching element, and a five-second rotating border with no matching element. Do not add a roadmap, a pulsing badge, or a rotating border, and do not borrow those values for any element above.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: centred hero text, wide product panel with flanking tilted cards, three getting-started steps in a row, alternating feature sections, and a five-column footer. At the mobile size the page is taller and every multi-column region stacks into a single column; the header labels stack compactly under the wordmark; the headline tile, prompt field, tabs, and product panel remain, at reduced width; the two caret marks are hidden; the rotating tile, glow, wandering cursors, tilted side cards, header colour ease, and image transform ease all still run with the same recorded durations, as confirmed in rendered capture at that size. No intermediate breakpoints or tablet layout were verified, and no opened mobile menu was verified, so do not present any as observed; simple fluid stacking between the two captured sizes is a build convenience, not a claim.

## What does not exist

- No consent or cookie banner, popup, floating consent icon, or settings dialog, in any language; the orange strip is a plain product notice with no accept or decline controls.
- No working prompt submission, sign-in, account area, pricing table, checkout, or form of any kind; the prompt field is inert and empty.
- No blog index, careers page, documentation site, or second page of any kind.
- No video, canvas animation, embedded frame, audio, loader, intro sequence, or scroll-jacking.
- No roadmap, pulsing badge, rotating border, countdown timer, chat widget, award badge, or exit-intent prompt.
- No real brand names, company names, assistant names, template names, dates, counts, or copy from any existing product; everything is fictional and written for this build.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a rounded bold sans for headings, a clean plain sans for body and navigation, a generic monospace for code-like placeholder lines. Draw the wordmark glyph, cursor arrows with name flags, caret marks, glow, device frames, and chart bars with inline shapes. Every screenshot and illustration is a labelled placeholder box using only the measured colours at full or partial opacity. The rotating tile cycle, glow, cursor loops, caret blink, side-card arrival, navigation colour ease, header surface ease, and image transform ease use exactly the durations in the motion table; everything marked not recorded changes state plainly or rests still. Links point only to in-page anchors or .example addresses. The page must remain fully readable with motion disabled, the headline tile resting on its first state and the cursors and carets still and visible.

## Verify

- Check that the only hex values anywhere in the build are the thirteen listed in the palette section.
- Check that the headline tile transitions background, transform, opacity, and filter over exactly 1000 ms with cubic-bezier(0.4, 0, 0.2, 1), and rests on its first state under reduced motion.
- Check that the glow breathes over 4000 ms ease-in-out infinitely, the cursors loop over 8000 ms and 10000 ms, and the carets blink over 1000 ms and hide at the mobile size.
- Check that the tilted side cards arrive over 1000 ms, navigation colour and header surface ease over 300 ms, and images ease transform over 500 ms with cubic-bezier(0, 0, 0.2, 1), with no other invented durations anywhere.
- Check that the tab switcher rests static with Assistant active and that no banner, popup, form, video, audio, loader, roadmap, or chat widget exists in the build.
- Check that every name, date, count, and line of copy is the fictional one written in this prompt, and that the only email address ends in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled.
