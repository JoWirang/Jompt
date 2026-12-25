---
title: Ordella Suite — Mail, Docs and AI Everywhere
sourceUrl: https://superhuman.com/
siteType: Tech & SaaS
author: agot
tags: productivity-suite, email, documents, ai-agents, saas-landing
---

# Ordella Suite — Mail, Docs and AI Everywhere

## Role

You are a senior front-end engineer and motion designer building a complete, self-contained marketing homepage for Ordella Suite, a fictional AI productivity suite that combines an assistant that works inside other apps, a fast email client, and collaborative documents. Every brand, product, person, company, and sentence in this build is fictional. Build a long-form product homepage with a mega-menu header, an animated hero with floating product cards over a soft background, a trusted-by strip, an agents section with a feature list, a writing-assistant band, an inbox-autopilot band, a testimonial, a mail section, a documents section, an enterprise band, a closing call to action, and a large multi-column footer. Media must be labelled placeholder boxes with descriptive captions, never real photography, never real logos, and never portraits of real people. The one moving background treatment in the hero is reproduced as a labelled placeholder panel with an opacity fade, not as a real video file.

## Goal

Recreate the reference homepage's structure, warm off-white palette with deep indigo ink, editorial serif-and-sans typography, staggered hero card entrance, scroll-triggered fades, and dense but orderly product storytelling as closely as the measurements in this specification allow. The page should feel premium and calm: cream surfaces, hairline borders, small mono labels, generous section spacing, and restrained 100ms to 500ms motion driven by a small set of motion tokens. A visitor must be able to explore the product menus, understand the assistant, mail, and documents offers, read a testimonial, and reach pricing, sign-in, and get-started actions without any dead control.

## Rules

- Use only fictional names, copy, people, companies, and contact details. Contact links use the reserved example domain, for example write to hello@ordella.example for sales questions.
- No currency symbols and no currency codes anywhere. If a price-like figure is ever needed, spell it out in words such as 549 US dollars; this page needs no prices at all.
- Every animation must state and implement its trigger, element and property, from-to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback.
- Placeholder media boxes carry a visible label describing the intended visual, its aspect ratio, and its tint. Do not hotlink external images and do not reproduce any real logo or face.
- Keep the page self-contained: one HTML document with inline or bundled CSS and JavaScript is acceptable, and no build step may be required to view it.
- Honest caveats: this specification was measured from served HTML, CSS, and JavaScript plus rendered-motion capture in a headless browser at 1920 by 1000, with a separate 390 by 844 pass, not from a live interactive browser session. The reference hero contains a background video element whose fade was captured; this build replaces it with a labelled placeholder panel. Mobile behaviour is partly derived from media queries and partly from the 390px rendered pass, so intermediate widths are interpolated. Some feature-card headings are rendered by script and were not all present in served text, so their fictional equivalents follow the visible pattern.

# Replica Specification

## §1 Palette and type

Palette, measured from served CSS custom properties and declarations, always written with a leading hash:

- Page background: #FFFFFF rendered body, with warm surfaces #FCFAF7 and #F7F5F2, and a slightly deeper panel #F2F0EB.
- Primary ink: #1B1938, a deep indigo used for headings, dark panels, and the mega-menu surface, with #16142D and #2D2A5C as neighbouring indigo steps and #281647 for plum-indigo accents.
- Body text greys: #474543, #676562, #73716D, and #8D8A86 for secondary and tertiary text; borders #DEDBD5, #E8E5DF, and #BFBCB6.
- Accent violet: #714CB6 with pale tints #E8E0FF and #D4C7FF. Accent teal: #027E6F and deep teal #0C4243. Accent blue #1173A8, ochre #7F640B, and burgundy #421D24 for product-card variety. Blush tints #FFF2FA, #FFDCF3, and #F6AADD appear in soft gradient details.
- Buttons: dark indigo fill #1B1938 with cream text #FCFAF7 for primary actions; secondary buttons are transparent with a 1px border #DEDBD5 and ink text. The hero primary button carries an animated conic-gradient border whose angle rotates over 10000ms linear infinite, measured in CSS; implement it as a 1px gradient ring using violet #714CB6, blush #F6AADD, and teal #027E6F stops.
- Shadows are restrained: 0 16px 48px rgba(27, 25, 56, 0.10) on floating hero cards, 0 4px 16px rgba(27, 25, 56, 0.06) on feature cards.

Motion tokens, measured exactly in served CSS and used throughout this specification: fast 100ms, base 200ms, slow 300ms, emphasis 400ms, and an expo ease-out cubic-bezier(0.16, 1, 0.3, 1). Declare them as CSS custom properties and reference them everywhere instead of hard-coding durations.

Typography:

- Interface and heading sans: a variable grotesque sans with weights 400 to 700; use Inter or a metric-compatible free sans as the substitute. The rendered body font stack begins with the licensed face and falls back through system sans faces; do not copy or name the licensed face in the build.
- Editorial serif for selected display words and the testimonial: a variable serif; use Fraunces or Source Serif 4 as the free substitute.
- Mono for eyebrow labels, counts, and metadata: a variable mono; use IBM Plex Mono or JetBrains Mono as the free substitute, 12px to 13px, uppercase, letter-spacing 0.08em.
- Hero headline: 64px at 1920px viewport, measured rendered, weight 600, line-height 1.05, letter-spacing -0.02em; the 390px rendered pass measured 32px. Section headlines: 44px desktop, 30px mobile. Feature titles: 22px semibold. Body: 17px, line-height 1.6 desktop; 16px mobile. Card body text: 15px.
- Layout: page column maximum width 1280px, side padding 40px desktop, 24px tablet, 20px mobile. The reference page height measured about 7956px at 1920 by 1000 and about 10211px at 390 by 844; aim for the same order of magnitude. Breakpoints measured in served CSS: 640px, 800px, 1080px, 1280px, and 1440px, expressed as min-width queries at 640.02px, 1080.02px, 1280.02px, and 1440.02px so ranges never overlap. Use those exact boundaries.

## §2 Header and mega menus

A sticky header over a translucent cream fill with backdrop blur. The header background opacity is scroll-driven on the reference through a registered custom property animated from 0 percent to 100 percent with a companion blur removal; implement the same effect by toggling a scrolled class after 24px of scroll that transitions background colour and blur over 300ms ease-out. Left: the fictional Ordella wordmark, 20px semibold indigo, with a small four-point star glyph as inline SVG. Centre navigation: Products, Solutions, AI, Resources, Pricing, and Love, each a button or link at 15px medium with a small caret icon where a menu exists. Right: a quiet "Contact sales" link, a "Sign in" link, and a dark pill "Get Ordella" button.

Mega menus: Products opens a panel listing Ordella Assistant, Agents, Mail, Calendar, Docs, Databases, Ordella Proof, and two fictional partner tools, each row with a 48px icon placeholder, a 16px title, and a 14px description. Solutions lists For your team, Enterprises, Education, Marketing teams, Sales teams, IT teams, and Product teams, plus use cases. AI lists Agents, Ordella agents, Ordella Proof, Email Assistant, Agent Store, and Connections. Resources lists What is new, Customer stories, Help center, Company blog, Business resources, Trust, Partners, and Store. Pricing lists Assistant and Agents, Mail, Docs, and the full Suite. A product switcher strip above the hero offers three entries, Assistant with the line "AI that works where you do", Mail with "The most productive email app", and Docs with "The all-in-one AI workspace", plus a quiet note "Looking for Ordella Mail? Learn more".

Measured menu motion: the caret icon rotates over 300ms ease when its menu opens or closes; nine such rotate transitions were captured during hover interaction. Menu rows enter with a keyframe from opacity 0 and translateY(5px) to opacity 1 and translateY(0), duration slow token 300ms, easing cubic-bezier(0.16, 1, 0.3, 1), fill both, delay equal to row index plus one times 50ms, which is the exact measured stagger formula. The menu surface itself reveals from opacity 0, translateY(-6px), scale(0.95) to full over 300ms on the same expo curve. Link colour transitions run 200ms ease, the base token, captured on the logo and navigation links. On mobile the navigation collapses to a menu button; the drawer slides in from translateX(100 percent) to 0 over 300ms ease-out with a backdrop fading 0 to 1 over 300ms ease-out, and slides back out on close with the same values, all measured keyframes. Reduced motion: menus and drawer appear instantly, caret rotation removed, row stagger removed. Library: free CSS transitions and keyframes with a small JavaScript toggle; no library required. Menus open on hover for pointer users and on click or Enter for keyboard users, close on Escape, and return focus to the trigger.

## §3 Hero

Centred column, top padding 88px. A mono eyebrow reads "Mail, docs, and AI that works in every app and tab" as the supporting line under the headline; the headline itself reads "Calm power, everywhere you work" in 64px semibold, maximum width 820px. A dark pill button "Get Ordella" with the animated gradient ring described in section 1 sits below, padding 16px 32px, radius 50px.

Behind and around the headline floats a collage of seven fictional product cards over a soft cream background panel that stands in for the reference background video: a chat card showing a fictional scheduling conversation with two fictional people and suggested meeting times, an agents card, a tool card, an editor card showing a document with an underlined word and a proofreading suggestion, a scheduler tool card, a mail card listing fictional inbox rows with counts such as Important 12, Calendar 13, Docs 8, and Other 19, and one further tool card. Inbox rows use invented senders and subjects about design reviews, presentation feedback, coffee, enrolment deadlines, and sprint planning. Each card is 280px to 360px wide, radius 20px, white or #FCFAF7 fill, hairline border, soft shadow, with small mono labels.

Measured hero motion, CDP rendered: the headline and the eyebrow line each run a fade-slide-down keyframe from opacity 0 and translate 0 -50 percent to natural position, duration 500ms, rendered easing linear. The person-picture container runs the mirrored fade-slide-up from opacity 0 and translate 0 50 percent, 500ms linear. The seven product cards run a fade-in-to-opaque keyframe ending at scale 1 and opacity 1, duration 300ms linear, with delays of 100ms, 200ms, 300ms, 400ms, 500ms, 600ms, and 700ms in card order, a clean 100ms stagger ladder. The background panel opacity transitions over 1000ms ease-in-out, captured on the reference background video element; apply the same 1000ms ease-in-out fade to the placeholder panel so the hero settles gently. Record honestly that rendered easing for these hero keyframes was plain linear even though the design tokens define an expo curve elsewhere. Trigger: page load, once. Scroll behaviour: none for the entrance; cards may parallax by at most 8px on scroll through a transform tied to scroll position, disabled under reduced motion, and labelled as a build choice. Library: free CSS keyframes with animation-delay; alternative is the Motion library, not required. Reduced motion: headline, cards, and panel render at final state immediately.

A handwritten-word detail appears in the reference CSS: an SVG word whose stroke draws by animating stroke-dashoffset to 0 while a reveal fades opacity to 1. Reproduce it once in the hero subline, underlining the word "everywhere" with a hand-drawn stroke placeholder path, draw duration 900ms ease-out with 800ms delay after load, labelled CSS measured for the keyframes and build-chosen for the duration because the served declaration leaves timing to the component. Reduced motion: the underline is simply present.

## §4 Trusted-by strip

A quiet band on #F7F5F2 with the centred line "Trusted by the most innovative organisations in the world" in 15px medium grey, above a grid of twelve fictional company wordmark placeholders in three columns on desktop, matching the measured asset-grid column count, each a labelled box with an invented company name in varied type styles at 40 percent ink. Measured motion: grid assets fade in with keyframes opacity 0 to 1 over 500ms ease-in-out declared, rendered as 500ms linear in capture, six events captured; a matching fade-out keyframe exists for grid swaps. Implement entrance on scroll into view at threshold 0.2 with 60ms stagger per asset, and if the grid ever swaps content, fade out over 500ms before fading the new set in. Reduced motion: assets visible immediately. The band background is a touch lighter than the secondary surface, matching the measured lightness step.

## §5 Agents section

Headline "Get help from agents right where you work" in 44px, supporting line "Ordella Assistant brings your agents into the tools you already use. Just type, and suggestions appear." Two pill actions: dark "Try Assistant" and quiet "Learn more". Below, a feature list of three large rows: "Inline suggestions" with copy about agents underlining what needs attention mid-sentence; "Context-aware chat" about asking questions beside the work on screen; and "Assistant app" about starting tasks and managing agents in one place. Each row pairs text with a labelled placeholder visual, 16 by 10, tinted #E8E0FF, #FFDCF3, and #DEDBD5 in turn. A "Featured" mono label introduces a row of agent chips: Prep for meetings, Write and edit, Automate your emails, Build agents.

Agent avatars in the visual use a measured fade keyframe: opacity 0 and scale 0.8 at 0 percent, opacity 0.8 and scale 1 at 50 percent, duration 1000ms ease-in, applied to circular agent placeholders of 68px, the measured size. Feature rows reveal on scroll with a fade-up keyframe from opacity 0 and translateY(16px) to opacity 1 and translateY(0), duration 400ms ease-out, fill forwards, the measured text-component pattern, staggered 80ms per row. Chips hover with background colour transition 200ms ease-in-out, the base token. Reduced motion: rows and avatars static. Library: free CSS keyframes plus IntersectionObserver; alternative Motion library, not required.

## §6 Writing, inbox, and daily-brief bands

Three alternating bands, each with a mono eyebrow, a 36px headline, supporting copy, and a labelled placeholder visual:

- "Perfect your writing with Ordella Proof": copy about choosing which edits are useful so only meaningful underlines appear. The visual shows a document placeholder with wavy underlines in violet #714CB6 and teal #027E6F, and a suggestion popover. Underlines draw in with the handwritten stroke pattern, 700ms ease-out, staggered 150ms, on scroll into view.
- "Put your inbox on autopilot with Email Assistant": copy about auto-drafted replies, cleared noise, and never missing an email. The visual shows fictional inbox rows with priority labels.
- "Start every day fully briefed with Daily Briefs": copy about deadlines, commitments, and meetings gathered into one view.

A supporting grid of six smaller feature cards follows: Schedule in one ask, Walk into meetings prepared, Turn meeting notes into recaps, Sound like you and not like a machine, Check your claims, and Know your writing is authentic, each with one sentence of fictional copy and a small icon placeholder. Cards reveal with the 400ms ease-out fade-up and 60ms stagger; hover raises the card translateY(-3px) with shadow deepening over 300ms ease, the slow token, matching the measured transform transition. A tooltip blink keyframe exists in the reference CSS, opacity 1 at 0 and 100 percent and 0 at 50 percent, 1000ms step-end infinite; use it only for a text caret in the chat placeholder, never for body text. Reduced motion: no caret blink, cards static.

## §7 Testimonial

A centred serif quote at 32px, maximum width 900px: a fictional operations manager says the assistant helps them stay in one tab and actually finish things, instead of bouncing between tabs and tools. Attribution gives a fictional name, a fictional role, and a fictional company, with a "View all customer stories" link using the 200ms colour transition and a sliding text effect: the link label sits in a one-line-high masked stack that translates up by one line height over 200ms ease-in-out on hover and focus, the measured text-slide-button pattern. The quote reveals with the 500ms fade-slide-up pattern on scroll into view. Reduced motion: quote static, link label does not slide.

## §8 Mail section

Headline "Save 4 or more hours every week on email and scheduling" in 44px, supporting line about collaborating better and spending less time in the inbox, actions "Get Mail" and "Learn more". Three feature columns: "Auto Drafts" about replies drafted from inbox, calendar, and web context; "Share Availability" about booking links that stay current and prevent double booking; "Split Inbox" about mail sorted by priority and context automatically. Each column has a labelled placeholder visual tinted #E8E0FF, #C5E2CA equivalent mint from the wider palette is not used here; keep to this suite palette with #D4C7FF, #FFDCF3, and #DEDBD5. Columns reveal with 400ms ease-out fade-up, 80ms stagger. A bounce keyframe exists in the reference text components, translateY 0 at 0, 20, 50, 80, and 100 percent, -10px at 40 percent, -5px at 60 percent, duration 2000ms infinite; apply it only to a small scroll-hint chevron, and remove it under reduced motion.

## §9 Documents and enterprise sections

Documents headline: "Align your team with collaborative AI documents", supporting copy about documents as a home base for projects, workflows, data, and tools on one connected surface, actions "Try Docs" and "Learn more". Three columns: Docs, Docs AI, and Docs connections, each with one sentence and a placeholder visual. A sticky two-column pattern from the reference CSS supports this section: a sticky visual column whose content slides and cross-fades as text blocks scroll past, using keyframes that translate between custom-property start and end offsets and fade opacity with visibility toggles. Implement it as three text blocks beside one sticky placeholder panel; when a block crosses the viewport centre, the panel content cross-fades over 500ms ease-in-out and slides translateY(12px) to 0, labelled CSS measured for the keyframe pattern with build-chosen duration. On mobile the sticky behaviour is removed and visuals stack above their text. Reduced motion: panel content swaps instantly.

Enterprise band on deep indigo #1B1938 with cream text: mono eyebrow "Ordella for enterprise", headline "Designed for humans, built for enterprise", supporting line about giving the whole organisation the tools it needs, actions "Request a demo" in cream and "Learn more" as a quiet link. The band reveals with the 500ms fade pattern; buttons hover with background colour 200ms ease-in-out. A closing section follows: headline "Make it your best workday yet" in 44px serif, a dark pill "Get started" with the animated gradient ring, and generous whitespace. The gradient ring rotation is 10000ms linear infinite and pauses under reduced motion, leaving a static ring.

## §8A Motion Table

Each row lists trigger, element and property, from-to, duration, delay or stagger, easing, scroll behaviour, library with free alternative, reduced-motion fallback, and evidence source. CDP rendered outranks CSS measured, which outranks JavaScript literal. Motion tokens: fast 100ms, base 200ms, slow 300ms, emphasis 400ms, expo cubic-bezier(0.16, 1, 0.3, 1).

1. Page load; hero headline and eyebrow, opacity and translate; from opacity 0, translate 0 -50 percent to opacity 1, translate 0; 500ms; no delay; rendered linear, recorded as measured; no scroll behaviour; free CSS keyframes, alternative Motion library; reduced motion final state; source CDP rendered.
2. Page load; hero person-picture placeholder container, opacity and translate; from opacity 0, translate 0 50 percent to natural; 500ms; no delay; rendered linear; none; free CSS keyframes; reduced motion final state; source CDP rendered.
3. Page load; seven hero product cards, opacity and scale; to scale 1, opacity 1 from faded and slightly scaled; 300ms; delays 100ms to 700ms in 100ms steps; rendered linear; none; free CSS keyframes with delay; reduced motion final state; source CDP rendered, seven events.
4. Page load; hero background placeholder panel, opacity; 0 to 1; 1000ms; no delay; ease-in-out; none; free CSS transition; reduced motion instant; source CDP rendered on the reference background video element, applied to the placeholder.
5. Hover, focus, click; mega-menu caret icons, rotate; 0 to 180 degrees for open state in this build, with a -180 degree variant class measured; 300ms, the slow token; no delay; ease; none; free CSS transition; reduced motion instant; source CSS measured and CDP rendered, nine transitions.
6. Menu open; mega-menu surface, opacity, transform; from opacity 0, translateY(-6px), scale(0.95) to natural; 300ms; no delay; cubic-bezier(0.16, 1, 0.3, 1); none; free CSS keyframes; reduced motion instant; source CSS measured.
7. Menu open; menu rows, opacity, transform; from opacity 0, translateY(5px) to natural; 300ms; delay row index plus one times 50ms; cubic-bezier(0.16, 1, 0.3, 1), fill both; none; free CSS keyframes; reduced motion no stagger; source CSS measured.
8. Hover and focus; header logo and navigation links, colour; ink to violet #714CB6; 200ms, the base token; ease; none; free CSS transition; reduced motion keeps colour, instant; source CSS measured and CDP rendered.
9. Mobile menu open and close; drawer and backdrop, transform and opacity; drawer translateX(100 percent) to 0 and back, backdrop opacity 0 to 1 and back; 300ms each; ease-out; none; free CSS keyframes; reduced motion instant; source CSS measured.
10. Scroll into view; trusted-by grid assets, opacity; 0 to 1, with a matching 1 to 0 fade-out for swaps; 500ms; stagger 60ms in this build; declared ease-in-out, rendered linear, difference recorded; threshold 0.2, once; free CSS keyframes; reduced motion visible immediately; source CSS measured and CDP rendered, six events.
11. Scroll into view; agent avatar placeholders, opacity and scale; 0 percent opacity 0 scale 0.8, 50 percent opacity 0.8 scale 1, settling to opacity 1; 1000ms; stagger 120ms in this build; ease-in; threshold 0.2; free CSS keyframes; reduced motion static; source CSS measured.
12. Scroll into view; feature rows, cards, and columns, opacity and transform; from opacity 0, translateY(16px) to natural; 400ms, the emphasis token; stagger 60ms to 80ms; ease-out, fill forwards; threshold 0.15, once; free CSS keyframes plus IntersectionObserver, alternative Motion library; reduced motion static; source CSS measured.
13. Continuous; hero and closing primary button gradient ring, registered angle property; 0 to 1 turn; 10000ms; no delay; linear, infinite; none; free CSS property animation; reduced motion static ring; source CSS measured.
14. Scroll; documents sticky panel content, opacity, visibility, transform; cross-fade with translateY(12px) to 0 between the three states; 500ms in this build; no delay; ease-in-out; driven by which text block crosses viewport centre; free JavaScript with CSS transitions; reduced motion instant swap, sticky removed on mobile; source CSS measured keyframe pattern.
15. Hover and focus; testimonial link label stack, transform; translateY(-1 line height) resting to 0 on hover within a one-line mask; 200ms; ease-in-out; none; free CSS transition; reduced motion no slide; source CSS measured.
16. Continuous; chat caret in placeholder, opacity; 1 at 0 and 100 percent, 0 at 50 percent; 1000ms; step-end, infinite; none; free CSS keyframes; reduced motion steady caret; source CSS measured.
17. Continuous; scroll-hint chevron, transform; bounce offsets 0, -10px at 40 percent, -5px at 60 percent; 2000ms; infinite; default ease as declared; none; free CSS keyframes; reduced motion removed; source CSS measured.
18. Click; accordion-style rows if used in footer or help areas, height, opacity, icon rotate; height and opacity over 200ms ease with content-visibility allowed discrete, icon rotate to -180 degrees over 300ms ease; none; free CSS transition; reduced motion instant; source CSS measured tokens and icon rule.
19. Hover; feature cards, transform and shadow; translateY(0) to translateY(-3px); 300ms; ease; none; free CSS transition; reduced motion no lift; source CSS measured transform transition.
20. Page load; handwritten underline stroke, stroke-dashoffset and opacity; dashoffset to 0, opacity to 1; 900ms in this build with 800ms delay; ease-out; none; free SVG CSS animation; reduced motion underline present; source CSS measured keyframes, duration build-chosen.

Excluded artefacts: a circular loader with rotate 2000ms linear infinite and dash 1500ms ease-in-out infinite exists in the shared CSS but belongs to loading states, so it is not counted as homepage motion and is not reproduced except optionally inside a button loading state. A play-button spin of 7000ms linear infinite belongs to media blocks and is not used because all media here are placeholders. No consent, skeleton, or challenge motion was counted. Ten reduced-motion blocks and eighteen no-preference blocks were measured in the CSS; fallbacks above follow that pattern, with most entrance animations gated behind no-preference.

## §10 Footer

The footer opens with a mono line "Builders of Ordella Suite apps" and four link columns: Products with Ordella Assistant, Agents, Mail, Calendar, Docs, Databases, and Store; Company with Contact Us, About, Mission and Values, Careers, Blog, Academy, Help Center, Status, and Partners; Platform with two fictional partner tools; Legal with Terms, Privacy Policy, Trust, Customer Business Agreement, Legal Notices, and Cookie Preferences. A Connect row lists fictional social placeholders as labelled icon boxes. Footer background #F7F5F2, top padding 80px, bottom padding 48px, column headings 14px semibold, links 15px grey with 200ms colour transition to ink on hover. On mobile columns stack two per row, then one per row below 640px. The footer reveals with a simple 500ms opacity fade on scroll into view; reduced motion shows it immediately. No real social network names or logos appear; the connect boxes are labelled with generic words such as Professional network placeholder and Short video placeholder.

## Responsive

- Wide, 1440px and above: column caps at 1280px, hero headline 64px, hero cards at full width, trusted grid three columns with wide gaps.
- Desktop, 1080.02px to 1439.98px: side padding 40px, section headlines 44px, feature rows two-column with visual beside text.
- Tablet, 640.02px to 1080px: side padding 24px, hero headline about 48px, hero cards wrap into two columns, feature rows stack with visual above text, footer columns two per row.
- Mobile, up to 640px: side padding 20px, hero headline 32px as rendered at 390px, navigation collapses to the drawer, hero cards stack in one column with the 100ms stagger preserved, trusted grid two columns, documents sticky behaviour removed, section headlines 30px, buttons full width where they sit in a column. The 390px rendered pass showed no horizontal overflow, scroll width equal to inner width at 390px, and a page height near 10211px; preserve both properties. Some hero asset containers hide from the fourth item onward on small screens in the reference CSS; apply the same rule to decorative hero extras so the mobile hero stays short.
- Touch targets are at least 44px tall on mobile. Hover lifts and menu hover-opening are disabled on touch; menus open on tap.

## What does not exist

- No real video file, audio, canvas scene, WebGL, or 3D element; the hero background is a labelled placeholder panel with a fade.
- No pricing table with figures, no currency amounts, no checkout, and no payment form; pricing is a menu label only.
- No real photography, real logos, real company names, or real people; every visual is a labelled placeholder.
- No working mailbox, document editor, chat, or agent runtime; product cards are static fictional mock content.
- No search box, no cookie banner, and no chat widget in this build.
- No dark-mode toggle; the indigo enterprise band and menu surface are sections, not a theme.
- No carousel with arrows; motion is entrance, hover, menu, and scroll-reveal only.
- No account functionality behind Sign in or Get Ordella; those controls link to fictional example-domain destinations or inert in-page anchors with clear labels.

## Build

Build one self-contained page with semantic landmarks: header with navigation, main, section elements with aria-labelledby, and footer. Declare the motion tokens and palette as CSS custom properties and reference them throughout. Gate entrance animations behind a no-preference media query so reduced-motion users receive the final state, mirroring the measured pattern of many no-preference blocks. Use IntersectionObserver at thresholds 0.15 to 0.2 for scroll reveals, once per element, with a no-JavaScript fallback that leaves content visible. Mega menus are buttons controlling panels with aria-expanded, opening on hover for fine pointers and on click for touch and keyboard, closing on Escape and on focus leaving the menu. The mobile drawer traps focus while open and restores it on close. The documents sticky panel swaps content through an observer on the three text blocks. Fonts load from a free font service or system fallbacks only: Inter for sans, Fraunces or Source Serif 4 for serif, IBM Plex Mono or JetBrains Mono for mono. Placeholder media are divs with role img, an aria-label, a visible caption label, and the specified tint and aspect ratio. No external images, no analytics, no third-party scripts.

## Verify

- Header metadata is present and the fictional title is unique among staged prompts.
- At 1920 by 1000 the hero headline renders at 64px, the seven cards fade in with 100ms stagger steps from 100ms to 700ms, and the background panel fade lasts 1000ms.
- At 390 by 844 the headline renders at 32px, there is no horizontal overflow, and the drawer slides in and out over 300ms with its backdrop.
- Mega menus reveal over 300ms on the expo curve, rows stagger by index plus one times 50ms, and carets rotate over 300ms.
- Trusted-by assets fade over 500ms, feature rows rise over 400ms ease-out, and the button gradient ring rotates over 10000ms linear.
- Every animation in the motion table is implemented with its stated duration, delay, easing, trigger, and reduced-motion fallback; enabling reduced motion removes entrances, blink, bounce, ring rotation, and stagger.
- No currency symbols, no currency codes, no real brand or person names, and every contact address uses the example domain without ending a sentence.
- Placeholder boxes are labelled, keyboard focus is visible, menus are fully keyboard operable, and the page remains readable with JavaScript disabled.
