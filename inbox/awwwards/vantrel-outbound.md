---
title: Vantrel
sourceUrl: https://throxy.com/
siteType: Tech & SaaS
author: tole
tags: outbound-service, saas-landing, pricing, faq, scroll-reveal
---

# Vantrel

## Role

You are a front-end developer building a marketing homepage for Vantrel, a fictional done-for-you outbound service for business-to-business sales teams. The page sells one promise from top to bottom: qualified meetings with hard-to-reach buyers, booked by a managed system rather than by adding more sales-development headcount. Build a single long scrolling homepage — a thin announcement bar, a sticky header, a two-column hero with a dark meeting-booking panel, a client-logo strip, a problem section, an old-way versus new-way comparison, a four-step how-it-works section, a results section, three pricing columns, a four-question FAQ, a final call to action, and a three-column footer — plus one simple second view, an about page reached from the footer, carrying a heading and two short lines. Add no blog, no login, no signup flow, no checkout, no chat widget, and no further pages.

## Goal

One self-contained page that reads like a calm, confident software product while selling a managed service. The ground is pale and warm, text is near-black plum, lavender and mint carry the soft section bands and badges, and one vivid orange is reserved for the moments that should pull the eye. Type is a clean plain sans-serif throughout, with a large bold hero headline and small uppercase labels. Sections arrive with a measured staggered word-by-word fade-and-rise as they enter the viewport, and a small number of link and panel motions use the exact rendered timings in the motion table. Load nothing external, embed no real photography or video, and play no audio. Every logo, calendar, and dashboard visual is a labelled placeholder box.

## Rules

- Use only the fictional brand, copy, plan names, prices, and contact details written in this prompt. Invent no client names, testimonials beyond the two short quotes given, statistics beyond the per-lead line given, or feature lists.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- The long reveal duration is a sampled spring: most of the visible movement happens early and the tail settles almost imperceptibly. Reproduce that character with a sampled spring-like easing matching the progress points recorded in the motion table; do not replace it with a plain linear ramp, and do not shorten the recorded duration.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled in its final position at once and let hover changes apply instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@vantrel.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: row of client wordmarks".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #FFFFFF: card faces, the header ground, and the lightest panels.
- Pale warm ground #F8F4F0: the page background and the quiet bands between sections.
- Near-black plum #241F23: primary text, headings, and the footer ground.
- Dark plum-grey #2E2830: the dark meeting-booking panel in the hero and the final call-to-action band.
- Lavender #D1BEFF: the announcement bar, soft section bands, badges, and calendar accents.
- Mint #BEFFCB: small positive accents — availability dots, check marks, and calendar highlights.
- Signal orange #FB651E: the single vivid accent, used sparingly for the primary call-to-action emphasis and small highlights, never as a large field.

Colour beyond these values — the muted grey of secondary text, hairline borders, soft shadows, the small multicoloured dots inside the calendar placeholder — is described in words and mixed from the colours above at partial opacity. The overall impression is a pale warm page with near-black text, lavender and mint softness, one dark panel in the hero, and rare orange punctuation.

Typography by character only, never by name. Everything is set in a clean, plain, neutral sans-serif. The hero headline is large and bold with tight line height; section headings are bold at a clearly smaller size; body copy is regular weight at a comfortable reading size in a restrained measure; labels, badges, and column headings are small, uppercase, and letterspaced. Prices are large and bold. Buttons use medium-weight sans-serif text. There is no serif, no display face, and no monospace anywhere in the visible design. Corners are softly rounded on cards, panels, and buttons, and shadows are faint and diffuse rather than hard.

## Announcement bar

A thin bar runs across the very top of the page on the lavender ground. At its left sits a small pill badge reading "New", followed by one line of small dark text: "A new way to reach buyers: outbound, run as a service, is here". The bar is static and inert in the build: it carries no link, no close control, and no hover change, and it scrolls away with the page rather than sticking.

## Header

Beneath the announcement bar stands a sticky header on white. At the left is the wordmark "vantrel" in bold lowercase near-black letters. In the centre sit four navigation items in small regular text: "Product", "Results", "Pricing", and "FAQ". At the right is a single pill button reading "Book a strategy call". The destinations of the navigation items were not verified, so all four render as static, inert text in the build, as does the button; none of them navigates, opens a menu, or shows a recorded hover change of its own beyond the generic link motion described in the motion table. The header stays pinned to the top of the viewport while the page scrolls beneath it, separated from the content by a hairline rule in a pale mixed tone.

## Hero

The hero is a two-column arrangement on the pale warm ground. The left column carries the headline in large bold near-black type: "Stop paying for pipeline that never closes". Beneath it, one paragraph of body copy reads: "Vantrel's managed outbound system books you qualified meetings with hard-to-reach buyers — and keeps your CRM warm, your pipeline flowing, and your reps focused on selling." Below the paragraph sit two buttons side by side: a solid dark pill reading "Book a strategy call" and a quieter outlined pill reading "See it in action". Both are static and inert in the build; their destinations were not verified.

The right column is occupied by one large dark panel in dark plum-grey with softly rounded corners: a meeting-booking visual. Build it as a labelled placeholder box reading "Placeholder: dark meeting-booking panel with a calendar grid and coloured booking dots". Inside the placeholder, suggest the structure with simple shapes only — a pale calendar grid, a few mint, lavender, and orange dots marking booked slots, and two or three pale rounded rows standing for booked meetings. No real names, dates, logos, or screenshots appear inside it, and the dots rest still: no looping or pulsing motion was recorded for the panel. The hero text arrives with the staggered reveal described in the motion table; the panel itself is present and settled.

## Client logo strip

Directly below the hero runs a quiet strip on white holding a row of client wordmarks. No individual client names were recorded, so build the strip as one labelled placeholder band reading "Placeholder: row of client wordmarks in muted grey", with a few neutral grey wordmark-shaped blocks spaced evenly across it. Invent no company names, and give the strip no motion, no marquee, and no hover behaviour.

## The problem

A centred section on the pale ground opens with the heading "The problem: why outbound broke", followed by the subheading "Cold outreach hasn't kept up." One paragraph of body copy follows: "Most teams still rely on generic campaigns, one-size-fits-all sequencing and SDR time spent on research, follow-ups and list-building — instead of selling." Nothing else stands in this section: no statistics row, no illustration, and no button. The heading and paragraph arrive with the staggered in-view reveal.

## The old way versus the Vantrel way

The next section carries the heading "The old way vs the Vantrel way" and one line beneath it: "Stop paying for activity. Start paying for outcomes." Below stand two side-by-side columns of equal width. The left column is headed "The old way" on a plain white card; the right column is headed "The Vantrel way" on a soft lavender-tinted card so the eye lands on it second and stays there. No column body copy was recorded, so build the two headed cards only, each with a short labelled placeholder line — "Placeholder: list of old-way drawbacks" on the left and "Placeholder: list of Vantrel-way advantages" on the right — and invent no bullet points, check marks, or claims.

## How it works

A section headed "How it works" carries the tagline line "Meetings booked, not activity logged" beneath the heading. Four numbered steps follow in a row of four cards, each card showing a large numeral, a short title, and nothing more, because no step descriptions were recorded:

1. "Apply"
2. "Activate"
3. "Book meetings"
4. "Scale"

The cards are white on the pale ground with soft rounding and faint shadows. They are static: no step is clickable, expandable, or highlighted in sequence, and no progress line animates between them.

## Results

The results section is headed "Results" with the subheading "Meetings that moved pipeline". One line of copy stands beneath: "From $0.60 to $1.20 per lead". Below it sit two quote cards side by side, each holding a single short quotation in large text:

- "Great meeting today."
- "They were the right person."

No names, roles, companies, or photographs accompany the quotes, because none were recorded; invent none. The cards are plain white with soft rounding, and they rest still apart from the shared in-view reveal.

## Pricing

The pricing section is headed "Pricing" and holds three columns of equal width. Each column shows a plan name and a price, and nothing else, because no feature lists were recorded:

- "Growth" — "$1,850/mo"
- "Scale" — "$3,750/mo"
- "Custom" — "Let's talk"

The middle column may sit on a faint lavender tint to distinguish it, as a build decision, but no "most popular" badge, feature checklist, billing toggle, or call-to-action button is built, since none was recorded. Prices are set large and bold in near-black; plan names are small uppercase labels above them.

## FAQ

The FAQ section is headed "FAQ" and lists four questions, each row showing the question text at the left and a small up-chevron at the right, separated by hairline rules:

- "Is this cold email spam?"
- "Do you require a long-term contract?"
- "Can I test with a smaller pilot?"
- "How fast will I see results?"

The answers were not readable in the reference material, so build the questions only, as a static list. The rows do not expand, collapse, or rotate their chevrons in the build, and no answer text is invented.

## Final call to action

A full-width dark band in dark plum-grey closes the main content. Centred on it, in large bold white type, stands the heading "Ready to stop chasing pipeline?", with one light pill button beneath it reading "Book a strategy call". The button is static and inert; its destination was not verified. Nothing else stands on the band — no form, no email field, and no secondary link.

## Footer

The footer stands on the near-black plum ground with pale text. It holds three columns headed "Product", "Company", and "Legal". No column contents were recorded beyond the headings, so build the three headings only, plus one link under "Company" reading "About us" that opens the about view described below; that link is a build device so the second view is reachable. A single quiet line at the foot of the footer may carry the contact address hello@vantrel.example as inert text. No social icons, newsletter field, or legal small print is built.

## About view

The about view is a simple second view on the pale warm ground, reached from the footer "About us" link, with a "Back to home" link returning to the homepage. It carries one heading, "Outbound, run as a service", and two lines of body copy: "We started Vantrel because we saw modern B2B outbound failing…" — keeping the trailing ellipsis exactly — and "Managed outbound, done for you". No further body copy, team list, photographs, or timeline was recorded, so none is built. The view is otherwise empty, with generous white space around the text block.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 62 animations were recorded as started; on mobile, 60. No intro gate was found on either viewport. Animation snapshots taken after load, after scrolling, and at the end were empty on both viewports, because the recorded animations are short-lived reveals and hover responses that had finished by each snapshot; the started-animation events and the in-page sampler are the evidence below. The sampler watched computed opacity and transform: revealing text spans moved from opacity near 0 with a 10 px downward offset to opacity 1 with no transform, and one hovered link slid and stretched horizontally before settling.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Staggered text reveal | Load for the hero cluster; scroll into view for later clusters | Individual text spans, 46 recorded on each viewport, in clusters of about 6 to 12 | Each span fades from opacity near 0 to 1 while rising from a 10 px downward offset to its final position; spans in a cluster start one after another | 4350 ms | 250 ms for the first span of a cluster, then 50 ms more per span, up to 800 ms | Sampled spring-like easing: progress reaches about 0.40 at 5% of the duration, 0.66 at 10%, 0.94 at 25%, and 0.997 at 50%, then settles almost imperceptibly to 1 at 100%; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Section container fade | Scroll into view | Section container blocks, 6 recorded on each viewport, accompanying some text clusters | Container fades from opacity near 0 to 1 with a small downward offset of about 10 px settling to none | 300 ms | 0 ms | cubic-bezier(0.25, 0.1, 0.35, 1); per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Hero panel entrance | Load | One block in the hero area, recorded once on each viewport shortly after load | A single fade-and-settle of one hero block; the exact block was not identified | 650 ms | 0 ms | Sampled spring-like easing reaching about 0.67 at 20% and 0.95 at 50% of the duration; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; element attribution not recorded |
| Link slide-and-stretch | Hover | One link control, recorded 6 times on desktop and 4 times on mobile during the hover pass, in pairs | The link slides horizontally by about 19 px while stretching to about 1.15 times its width, then settles back to no transform; the paired recording shows the mirror state at about 0.87 width and −19 px | 650 ms | 0 ms | Sampled spring-like easing reaching about 0.58 at 20% and 0.95 at 50% of the duration; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; which control it belongs to was not recorded, so apply it to one prominent pill link only and invent no wider hover system |
| Link opacity dip, first phase | Hover | One link control, recorded once on each viewport | Opacity dips toward about 0.79 and returns, with no transform; the sampled easing overshoots slightly past 1 mid-flight, to about 1.03 at 50% | 450 ms | 0 ms | Sampled spring-like easing with slight overshoot; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; element attribution not recorded |
| Link opacity dip, second phase | Hover | The same link control, recorded once on each viewport immediately after the first phase | Opacity completes its return to 1 with no transform | 550 ms | 0 ms | Sampled spring-like easing reaching about 0.53 at 20% and 0.94 at 50% of the duration; per-keyframe easing linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; element attribution not recorded |
| Instant state set | Load | One block, recorded once on each viewport | A zero-duration state application with no visible motion | 0 ms | 0 ms | Plain linear | Single offset at 100%; one iteration; fill none | Measured in rendered capture; build nothing for it |
| Navigation and button hover generally | Hover | Header items and call-to-action buttons | No obvious colour, size, or shadow change was observed on the main call-to-action beyond the link motions above | not recorded | not recorded | not recorded | not recorded | Not recorded — build no additional hover states |
| FAQ expansion | Click | FAQ rows | No expansion was verified; answers were not readable | not recorded | not recorded | not recorded | not recorded | Not recorded — build the questions as a static list |
| Looping, typing, or auto-playing motion | — | Whole page, including the calendar dots | None was recorded; every started animation ran once | not recorded | not recorded | not recorded | not recorded | Not recorded — build no loop of any kind |

No other motion exists in the build. There is no marquee, no carousel, no parallax layer, no cursor follower, no page-transition effect, and no counter animation. The reveal is the page's signature: because the sampled spring front-loads its progress, each span is visually settled within roughly the first second even though the recorded duration runs to 4350 ms, and the 50 ms stagger makes a heading read as a soft left-to-right wave rather than a single block fade.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 9538 px tall and the mobile page 14221 px tall, so the mobile layout is a substantially taller single column. The same motion system ran at both sizes: 46 staggered text spans, 6 container fades, and the same hero, opacity-dip, and instant-set recordings appear on both viewports; only the link slide-and-stretch was recorded fewer times on mobile (4 rather than 6), consistent with hover being weaker on touch. One small menu button was present in the mobile header and was the only click target found there; its opened state was not verified, so on narrow screens build a simple menu button in the header that reveals the four navigation items as static text, and invent no further menu design. No breakpoint values were recorded, and the exact small-screen arrangement beyond the taller single column was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, stack the hero with the headline, paragraph, and buttons first and the dark booking panel beneath; stack the comparison columns, the four step cards, the two quote cards, and the three pricing columns into one column each; keep the announcement bar to one truncated line; and let the footer columns stack. Type scales down modestly but the hero headline stays large and bold. Nothing scrolls horizontally.

## What does not exist

- No login, signup, checkout, booking form, or calendar-booking flow; every call to action is inert.
- No blog, resources section, case-study pages, or further views beyond the homepage and the simple about view.
- No client names or logos; the logo strip is a labelled placeholder band.
- No comparison bullet lists, pricing feature lists, or FAQ answers; none were recorded and none are invented.
- No testimonial names, roles, companies, or photographs.
- No demo panel for any external assistant product, and no standalone apply buttons beyond the first how-it-works step.
- No marquee, carousel, parallax, cursor effect, page transition, counter, or looping animation.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, illustration, video, or audio; every visual is a labelled placeholder box.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page plus the about view, with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic sans-serif stack and the seven measured colours only. Lay the desktop page out as a single centred column of sections in the order specified, with the two-column hero, two-column comparison, four step cards, two quote cards, and three pricing columns as described, collapsing to one column on narrow screens with a simple header menu button. Implement the staggered text reveal exactly as measured: split headings and key lines into spans, start each cluster when it enters the viewport (the hero cluster on load), give the first span a 250 ms delay and each following span 50 ms more up to 800 ms, run each span for 4350 ms from opacity near 0 and a 10 px downward offset to opacity 1 and no offset, one iteration, fill both, with a sampled spring-like easing matching the recorded progress points — about 0.40 at 5%, 0.66 at 10%, 0.94 at 25%, 0.997 at 50%, and 1 at 100%. Implement the section container fade at 300 ms with cubic-bezier(0.25, 0.1, 0.35, 1), the hero block entrance at 650 ms with its sampled spring character, the single pill-link slide-and-stretch at 650 ms, and the link opacity dip as its two recorded phases of 450 ms and 550 ms. Keep every other control static and inert, the FAQ as a questions-only list, and the calendar dots still. Under reduced-motion preferences, show all content settled at once.

## Verify

- The announcement bar shows the "New" badge and its line, is inert, and scrolls away; the sticky header shows the wordmark, the four navigation items, and the strategy-call button.
- The hero headline, paragraph, and two buttons stand at the left, and the dark labelled booking-panel placeholder with still coloured dots stands at the right.
- The logo strip is a labelled placeholder band with no invented client names.
- The problem, comparison, how-it-works, results, pricing, and FAQ sections appear in order with exactly the copy specified: two headed comparison cards with placeholder lines, four numbered steps, two unattributed quotes, three plan names with prices and no feature lists, and four questions with up-chevrons and no answers.
- The dark final band shows its heading and one inert button; the footer shows three column headings, the "About us" link, and the contact address.
- The about view shows its heading, the two lines with the trailing ellipsis kept, and a working "Back to home" link.
- Scrolling triggers the staggered span reveal at 4350 ms with 250 ms base delay and 50 ms stagger, the 300 ms container fade, and no other motion; hovering the designated pill link runs the 650 ms slide-and-stretch.
- Only the seven measured hex values appear in the build, type is a plain sans-serif throughout, and corners are softly rounded with faint shadows.
- No banner, popup, form, video, audio, external request, or real photograph appears anywhere.
- At 390 px wide the page is a single taller column with a header menu button and no horizontal scrolling, and under reduced motion everything is settled immediately.
