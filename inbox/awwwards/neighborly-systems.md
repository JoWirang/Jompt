---
title: Neighborly — Design Systems and Products, Built Together
sourceUrl: https://superfriendly.com/
siteType: Agency & Studio
author: tole
tags: design consultancy, design systems, product strategy, bold typography, yellow accent
---

# Neighborly — Design Systems and Products, Built Together

## Role

You are a senior front-end engineer and visual designer rebuilding a single marketing homepage for a fictional design consultancy called Neighborly. The studio helps companies build design systems and products, working through design, engineering, coaching, and hands-on collaboration. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, name, logo, wordmark, client list, social accounts, parent company, copy, photography, or legal text. Every name, client, contact detail, and quotation in the build is invented for this fictional brand or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained homepage that feels warm, confident, and plain-spoken: a pale off-white page with black text, a bright yellow ticker strip across the very top, an enormous wordmark, a very large bold statement heading, three numbered service cards, a drifting row of unnamed client wordmarks, a collective statement set as the page's single top-level heading, a black capabilities panel, a history-and-contact block with a simple three-field form, and a black footer with a second oversized wordmark. The mood is that of a senior, friendly practice that has done this work for over a decade: big type, flat colour panels, generous whitespace, almost no decoration, and no navigation menu competing with the statement. Motion, where it exists, is continuous and ambient — the ticker and the client row drift sideways — plus a gentle entrance for the hero wordmark; nothing bounces, nothing gates the page, and the contact form is the only interactive element that matters.

## Rules

- Fictionalise everything: the brand is Neighborly. Do not name any real consultancy, client, social platform, parent holding company, website builder, or person. Generic words such as "design system", "product practice", "client wordmarks", "social links", and "part of a small studio group" are fine.
- One page only: the consultancy homepage. Do not build a work or case-study page, a team page, an about page, a blog, a careers page, or a menu overlay. There is no navigation menu in this build.
- No cookie or consent banner of any kind, in any language. No announcement bar beyond the yellow ticker described below. No intro loader, splash screen, percentage counter, or enter gate: the page loads straight into the ticker and hero.
- No real photography, logos, client wordmarks, or wordmark artwork. The hero and footer wordmarks are set as large text in the page's own type. Client wordmarks are unnamed placeholder panels. The one small photo in the client area is a labelled placeholder media box. Never hotlink an image and never embed an external video; there is no video, canvas, or iframe anywhere on the page.
- All links are inert placeholders pointing at example destinations such as `https://neighborly.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@neighborly.example`.
- The contact form is presentational: three labelled fields and a submit button, rendered as a real form for semantics and keyboard use, but submitting it must not send anything anywhere; prevent the default submission and, at most, show a quiet inline note that the form is a placeholder.
- Use only the measured hex values listed in §1 for brand colour, plus the two colour fields that are described in words there because no measured hex was recorded for them. Do not invent additional brand hexes and present them as measured; secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a bold, tight, grotesque sans for headings and wordmarks, and a plain neutral sans for body text, both from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the ticker and client row stop drifting, the hero entrance does not run, and all content is simply visible and still.
- Keep the page accessible: semantic landmarks, a logical heading order with exactly one `h1` (the collective statement), visible focus states, sufficient contrast for body text on the off-white page and on the yellow strip, real labels on the form fields, and placeholder panels that announce what they stand in for.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the drifting strips and the inert form. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Black `#000000` — the main ink: headings, body text, the capabilities panel, and the footer. (The same black was also recorded in its short three-digit form; treat it as one colour.)
- Pale warm off-white `#eaeae3` — the page background, a soft bone tone that keeps the black type from feeling stark, and the text colour on the black panels and footer.
- Pale luminous yellow `#f6ff91` — the ticker strip at the very top and the yellow service panel; a highlighter-like yellow-green that carries black text.
- Mid grey `#666666` — secondary text, captions, and quiet labels where full black would be too heavy.
- Soft near-black `#2a2a2a` — a slightly lifted black for panel edges, dividers on dark ground, and secondary dark surfaces.
- Bright blue `#0099ff` — a measured accent that appears only in small doses; use it sparingly, for example as the focus outline colour, never as a large flat field behind body text.

Two further colour fields were observed but no measured hex was recorded for them, so they are described in words only and must not be given an invented hex presented as measured: a vivid, saturated green used for one of the service panels, chosen by eye to sit comfortably beside the pale yellow; and a deep, dark green used for the contact form's submit button, dark enough to carry off-white text. Everything else is black, off-white, yellow, or grey. Panels are flat colour with no gradients, no shadows worth mentioning, and corners that are rectangular or only slightly rounded; measured corner radii on the page are in the region of 10px, 20px, 24px, and 40px, with the larger radii on the tall contact fields and the submit button.

Typography, by character:

- Wordmarks and statement heading: a very bold, tight-tracked grotesque sans, set in capitals, at enormous sizes. The hero wordmark spans nearly the full content width on one line. The statement heading below it is the largest text on the page after the wordmark, set across several lines with tight line-height. The footer wordmark repeats the treatment at a similarly oversized scale.
- Section and card headings: the same bold grotesque sans at a large but calmer size, sentence case, tight line-height.
- Body: a plain, neutral sans at a comfortable reading size, line-height around 1.5, black or mid grey depending on emphasis. Sentences are short, direct, and free of jargon.
- Labels: small sans labels, some in capitals with letter-spacing (the history label, the capabilities label), others in sentence case (the footer labels). Numbers on the service cards are set in the bold sans as a quiet index.
- Form fields: placeholder text in the plain sans, mid grey on off-white; the submit button label in a medium-weight sans, off-white on the dark green field.

Layout rhythm: a wide content column with modest side margins, sections separated by large vertical padding, and a strong left-aligned grid broken only by the full-bleed ticker, the black capabilities panel, and the black footer. The three service cards sit in a row on desktop. The capabilities panel holds three groups in columns. The contact block pairs its heading and booking line with the form. Nothing is centred except, implicitly, the drifting strips, which bleed off both edges.

## §2 Ticker banner

At the very top of the page, a full-width strip in the pale luminous yellow `#f6ff91`, carrying a single line of black text in the plain sans, along the lines of "Welcome to the next chapter of Neighborly". The strip is short — a band, not a hero — with the text vertically centred and comfortable padding above and below.

The text is duplicated so the strip can drift continuously sideways in a seamless loop (see §8A). In the build, render the phrase repeated enough times to fill at least twice the viewport width, mark the duplicates as decorative for assistive technology so the phrase is announced once, and let the strip move at a steady, unhurried pace. The loop is a measured linear drift to the left (see §8A): one full cycle takes 37440ms at desktop width and 13920ms at phone width, the difference reflecting the shorter repeated track on the narrow layout; keep the linear, constant-speed character at both sizes. The strip never pauses for a menu, never carries a close button, and is not a consent or announcement banner; under reduced motion it sits still with the phrase readable at the left.

## §3 Hero — wordmark, intro, statement

Directly beneath the ticker, the hero. First, the wordmark "NEIGHBORLY" set as text in the bold grotesque sans, capitals, tight tracking, spanning nearly the full content width on a single line at desktop size and scaling fluidly down on narrow screens so it never wraps or overflows. It is type, not an image, and it is decorative in the sense that the page's real heading comes later; give it an accessible name or hide the oversized rendering and provide the brand name in visually hidden text.

The wordmark arrives with a gentle entrance: it starts 90px below its resting place at full opacity and slides up into position on load over a measured 700ms with a smooth spring-like ease-out and no overshoot (see §8A). Disable it under reduced motion, where the wordmark is simply present.

Below the wordmark, an intro paragraph in the plain sans, a few lines long, paraphrased along these lines: the studio partners with organisations to evolve their product practices and design systems, working through design, engineering, coaching, and hands-on collaboration rather than handing over a deck and leaving. Keep it to two or three sentences, narrower than the wordmark, left-aligned. In the reference this paragraph is split into per-letter spans that start near-invisible with a small downward offset; reproduce that per-letter rise with the measured timing in §8A, keeping the letters as one readable paragraph for assistive technology.

Then the statement heading, the largest type on the page, in the bold grotesque sans, capitals, along the lines of "WE HELP TEAMS BUILD BETTER PRODUCTS — TOGETHER." Set it across several lines with tight line-height and let it dominate the first viewport. It is a heading in the document outline but it is not the page's `h1`; that role belongs to the collective statement in §6. No button, badge, or scroll cue sits under it; the service cards follow directly.

## §4 Service cards

Three numbered cards in a row on desktop, stacking on narrow screens. Each card is a flat colour panel with slightly rounded corners, generous internal padding, a small index number at the top, a bold heading, and a short description in the plain sans. The panels use the page's colour fields — the pale luminous yellow, the vivid green described in words in §1, and a black or off-white panel with a hairline edge — so the row reads as three distinct blocks of colour. Text on the yellow and green panels is black; text on a black panel is off-white.

The three services, with invented headings in the same spirit and paraphrased descriptions:

1. **01 — Design systems that scale.** Giving teams a shared design language and the rules to run it, so products stay consistent as the company grows, from the first component library to a company-wide system with governance that people actually use.
2. **02 — Product acceleration.** Joining the design and engineering work directly, adding modern tooling and automation where it helps, and shipping polished work quickly while keeping the codebase and the system ready for whatever comes next.
3. **03 — A stronger product practice.** Pairing practical delivery with coaching, so the whole product team levels up while the work ships and the gains stick after the engagement ends.

Cards are not links and do not flip, expand, or reveal hidden copy on hover. Any hover treatment is limited to a quiet colour shift on text links elsewhere on the page; the cards themselves sit still. Keep the three descriptions close in length so the row feels balanced, and keep the numbers as plain text indices, not icons.

## §5 Client logo row

Beneath the service cards, a horizontal strip of client wordmarks that drifts slowly sideways in a continuous loop, bleeding off both edges of the viewport (see §8A). Every wordmark is an unnamed placeholder: a flat panel or a simple typographic shape in black or mid grey on the off-white ground, captioned for assistive technology as a placeholder client wordmark, with no real company name, initial, or logo shape anywhere. Vary the placeholder widths and weights slightly so the row feels like a real roster of wordmarks rather than a repeated tile, and duplicate the set so the loop is seamless, with the duplicates hidden from assistive technology.

One small photograph sits in this area in the reference, displayed at roughly a hundred pixels wide. In the build it is a labelled placeholder media box at a similar small size, captioned "Placeholder: studio photograph", placed at one end of the row or just above it so it reads as part of the client area without interrupting the drift. The drift is a measured linear loop to the left, much slower than the ticker (see §8A): 93440ms per cycle at desktop width and 46720ms at phone width, and it only advances while the row is in view, resting paused off-screen. Under reduced motion the row is static and the placeholders remain visible in a single line that may be clipped at the edges.

## §6 Collective statement

Between the service cards and the capabilities panel sits the page's single `h1`: one long sentence in the bold grotesque sans at a large size, paraphrased along these lines — the studio is a collective of senior practitioners who have built products, design systems, and design organisations inside some of the most demanding companies in the world, and who now bring that experience to each engagement directly, without hand-offs. Set it left-aligned across several lines, narrower than the statement heading but still commanding, in black on the off-white ground.

Like the intro paragraph and the statement heading, this sentence is split into per-letter spans that begin near-invisible, offset 24px downward, and rise into place in staggered groups as the page loads and scrolls (see §8A). Reproduce that per-letter rise with the measured timing; under reduced motion the sentence is simply present. This is the only `h1` on the page; every other heading is a lower level.

## §7 Capabilities panel

A full-width black panel, labelled "Capabilities" in a small capitalised label in off-white or mid grey at the top. Inside, three capability groups in columns on desktop, stacking on narrow screens. Each group has a bold heading in off-white and a plain list of items in the plain sans, off-white at full or slightly reduced opacity, one item per line with comfortable line spacing. No icons, no checkmarks, no dividers beyond whitespace; the black field and the type carry the section.

The three groups, with paraphrased item lists in the same territory:

- **Design systems** — component design and development; system architecture; design-token strategy and implementation; multi-brand and multi-platform support; contribution and governance models; measurement and adoption.
- **Product acceleration** — integrated product workflows; custom tooling and developer experience; automation-assisted design and development; intelligent quality assurance and compliance checks; readiness and strategy for new tooling.
- **Organisational impact** — change management; organisation design; decision-making frameworks; practice enablement; return-on-investment and success metrics; culture and practice assessment.

The panel's vertical padding is generous, and its edges bleed to the viewport sides while its text keeps the page's side margins. Nothing in the panel is a link or a button; it is a statement of range, read top to bottom.

## §8 History and contact

Below the capabilities panel, back on the off-white ground, the history block: a small capitalised label along the lines of "SINCE 2014", and a short line in the plain sans or bold sans, paraphrased to say that for over a decade the studio has helped companies grow, change, and ship better products. Keep it to one or two lines; it is a credential, not a history essay, and no timeline, founding story, or team photograph accompanies it.

Then the contact block, headed in the bold sans along the lines of "Let's build together", with a short booking line beneath it paraphrased to say that new project slots are now being booked for the coming season and that a short note is the best way to start. Beside or below the heading sits the contact form: three tall, rounded-rectangle fields stacked vertically — a name field, an email field, and a larger message field — each with a real label (visible or visually hidden with a matching placeholder) reading "Name", "Email", and "Inquiry", in that order. The fields are off-white or white with a hairline edge and generous internal padding; on focus, the edge darkens or takes the bright blue accent as an outline so the focused field is unmistakable.

Under the fields, a submit button in the deep dark green described in words in §1, rounded, with an off-white label along the lines of "Let's talk". The form is presentational: submitting it sends nothing, navigates nowhere, and at most reveals a quiet inline note that this is a placeholder form. No required-field asterisks, no privacy checkbox, no captcha, and no success page. The email field uses the email input type and the name field the appropriate autocomplete hints, for semantics only.

## §9 Footer

A black footer, full-bleed, with generous padding. At the top, two quiet columns or stacked groups: a "Say hello" label in small off-white sans with the email address `hello@neighborly.example` beneath it as an inert placeholder link, and a "Follow along" label with three generic social links labelled by kind rather than by platform — for example "Photo journal", "Professional profile", and "Short posts" — each pointing at an `.example` destination. No platform names, logos, handles, or follower counts appear.

Below the links, the footer wordmark: "NEIGHBORLY" again in the bold grotesque sans, capitals, off-white on black, set at an oversized scale spanning the content width, as type rather than artwork. In the reference the footer wordmark is two image halves; in the build it is one line of text, and it does not split, spread, or animate apart. A final quiet line notes, in paraphrase, that the studio is part of a small group of independent practices, as inert text or an `.example` link, with a copyright line for the fictional brand and the current year beside it. Link hover anywhere in the footer is a gentle colour shift toward the pale yellow or full off-white (see §8A); nothing underlines with a sweep and nothing moves.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values where stated; anything marked "not recorded" must not be given an invented millisecond value presented as measured.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Ticker loop | Page load, continuous | Yellow ticker track (duplicated phrase) | 37440ms at desktop width; 13920ms at phone width, infinite | 0ms | linear | Constant-speed drift to the left, seamless through the duplicated content. Runs from load whether or not it is watched. Still under reduced motion, phrase readable at the left. |
| 2 | Client logo row drift | Continuous while in view | Client wordmark placeholder track | 93440ms at desktop width; 46720ms at phone width, infinite | 0ms | linear | Much slower than the ticker, drifting left through the duplicated placeholder set. It rests paused while off-screen and advances only while the row is in view. Still under reduced motion. |
| 3 | Hero wordmark entrance | Page load | Hero wordmark | 700ms | 0ms | Spring-like ease-out, no bounce or overshoot | Starts 90px below its resting place at full opacity and slides up into position once. It does not fade. Disabled under reduced motion. |
| 4 | Per-letter text rise | Page load and scrolling into view | Split-letter spans of the intro paragraph, statement heading, and collective statement | 700ms per letter | Staggered in groups, roughly 75ms apart; measured delays run from about 100ms to 775ms at desktop width and 0ms to 800ms at phone width | Spring-like ease-out, no bounce or overshoot | Each letter starts near-invisible (opacity about 0.001) and 24px below its place, then fades and rises into position. Letters in the same group share a delay, so the text resolves in waves rather than one letter at a time. Keep the full sentences readable for assistive technology, and present the text statically under reduced motion. |
| 5 | Link colour change | Hover or focus | Text links, including footer links | 400ms | 0ms | cubic-bezier(.44,0,.56,1) | A quiet colour shift only; no underline sweep, no movement. |
| 6 | Submit button hover | Hover or focus | Contact form submit button | Not recorded | Not recorded | Not recorded | No measured hover duration was recorded for the button; keep any hover treatment instant or obviously generic and do not claim a timing for it. Focus must still be clearly visible. |
| 7 | Form field focus | Focus on a field | Name, email, and inquiry fields | Not recorded | Not recorded | Not recorded | The focused field's edge or outline changes so focus is unmistakable, but no focus-transition duration was recorded; do not invent one. |
| 8 | Service card and panel reveals | Scrolling into view | Service cards, capabilities panel, contact block, footer | Not recorded | Not recorded | Not recorded | No scroll-reveal timing was measured for these blocks beyond the per-letter rise in row 4; they are simply present as the page scrolls. Do not add a claimed reveal duration. |


General motion character: ambient and slow. Two strips drift sideways forever, the hero wordmark settles in once, and everything else is still. There is no parallax, no scroll-jacking, no pinned sequence, no marquee beyond the two drifting strips, and no hover choreography beyond quiet colour shifts.

## Responsive

The layout is designed fluidly, with measured breakpoints in the reference at roughly 809px and below (with a narrower step near 638px), a middle band from about 810px to 1199px, and wide layouts from about 1200px upward. Treat those as sensible places to change the layout, not as a claim that every size was checked; the reference rendered separate copies of each block per breakpoint, which the build collapses into one fluid layout.

- At desktop widths around 1440px: the ticker spans the top; the wordmark fills the content width on one line; the statement heading dominates the first viewport; the three service cards sit in a row; the client row drifts edge to edge; the capabilities panel holds three columns; the contact heading and form sit comfortably side by side or stacked with wide margins; the footer wordmark spans the width.
- At phone widths around 390px: everything stacks in one column. The wordmark and statement heading scale down fluidly and never overflow or wrap awkwardly; the service cards stack one per row; the client row still drifts or rests clipped at the edges; the capability groups stack; the form fields and submit button go full width with touch targets at least 44px tall; the footer groups stack above the footer wordmark, which scales to fit.
- Between those sizes, use fluid type scaling and the breakpoints above: the card row and capability columns simplify below roughly 810px. Treat intermediate behaviours as engineering choices, not verified observations.
- No horizontal scrollbar at any width; the drifting strips are clipped by the page, and their duplicated content never widens the document.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No navigation bar, menu button, menu overlay, or announcement bar beyond the yellow ticker.
- No intro loader, splash screen, preloader percentage, or enter gate.
- No second page of any kind: no work index, case studies, team page, about page, blog, or careers page.
- No working form submission, email capture, newsletter sign-up, account, or booking flow.
- No real logos, client wordmarks, wordmark artwork, photographs, or video files; placeholder panels and set type only.
- No testimonial carousel, pricing table, statistics band, awards strip, or client-name list.
- No chat widget, support bubble, pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax, scroll-jacking, pinned scroll sequences, or animated gradient backgrounds.
- No real company, client, platform, parent-company, or person names; no real legal text or privacy policy.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header element for the ticker, a main element containing the hero, service cards, client row, collective statement, capabilities panel, and history-and-contact block as sections with labelled headings, followed by a footer. Exactly one `h1`, the collective statement. Style with embedded CSS using custom properties for the six measured hex values from §1, with the vivid green panel and dark green button defined once as clearly-commented approximations of the word-described colours, not as measured values. Set the wordmarks and statement heading in a bold grotesque system or open sans stack with tight tracking and fluid sizing, using viewport-relative units or clamp so the wordmark spans the content width without wrapping. Build the ticker and client row as clipped tracks with duplicated content translated in a seamless loop, using the measured cycle durations from the Motion Table for desktop and phone widths, with the client row advancing only while in view; pause both under `prefers-reduced-motion`. Implement the hero wordmark entrance with CSS or a small script according to the Motion Table, and remove it under reduced motion. Build the form with real labels, inputs, and a textarea, prevent its submission in script, and show at most a quiet placeholder note. All placeholder media boxes are divs with a flat fill from the palette, a hairline border where needed, and a centred caption. All links point to `#` anchors or `https://neighborly.example/` paths; the only email shown is `hello@neighborly.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the yellow ticker and hero with no loader, banner, gate, or menu.
- The ticker phrase repeats seamlessly and drifts slowly; the client placeholder row drifts more slowly; both stop under reduced motion and neither causes horizontal scrolling.
- The hero wordmark is set type spanning the content width, arrives with the gentle entrance from the Motion Table, and never wraps or overflows at phone width.
- The statement heading is the largest type after the wordmark, and the collective statement is the page's only `h1`.
- The three service cards show their numbers, headings, and paraphrased descriptions on flat yellow, green, and dark or light panels, stacked on narrow screens.
- Every client wordmark is an unnamed placeholder; the small studio photograph is a captioned placeholder box; no real name or logo appears anywhere.
- The capabilities panel is black with three groups and their item lists in off-white, stacking on narrow screens.
- The history label and decade line sit above the contact heading, booking line, and the three-field form; the dark green submit button sends nothing and navigates nowhere.
- The footer is black with the hello email on an `.example` domain, three generic social links, the oversized footer wordmark as type, and the studio-group line.
- Only the six measured hex values from §1 appear as brand colours, plus the two word-described green fields clearly treated as approximations.
- Headings are bold grotesque sans; body copy is plain neutral sans; no proprietary font is named or loaded.
- Every image area is a captioned placeholder box or set type; there are no external image, font, script, or stylesheet requests.
- No real brand, client, platform, parent-company, or person names appear anywhere; the fictional brand is Neighborly throughout, and contacts use `.example`.
- At desktop width the card row and capability columns hold; at phone width everything stacks in one column with touch targets of at least 44px.
- There is no cookie banner, menu, chat widget, pop-up, or second page anywhere in the build.
