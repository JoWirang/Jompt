---
title: Rankora Answer Visibility
sourceUrl: https://apexarank.ai
siteType: SaaS & Tools
author: tole
tags: saas, ai-visibility, dashboard, landing-page, analytics
---

# Rankora Answer Visibility

## Role

You are a front-end builder recreating a single long-form marketing homepage for a fictional software product called Rankora. Rankora helps marketing teams see whether their brand is mentioned, cited, and recommended when customers ask questions inside conversational answer engines, and then turns every gap it finds into a prioritised list of practical tasks. Build one self-contained page: a sticky header, a centred hero with a website-audit form and a floating sample report card, a strip of answer-engine chips, and then a sequence of full-width feature, workflow, sentiment, competitor, story, testimonial, frequently-asked-questions, and closing call-to-action sections, ending in a dark footer.

## Goal

The page must feel like a bright, confident, product-led software homepage: near-white lavender-tinted backgrounds, white cards with hairline borders and soft violet shadows, one saturated blue-to-violet gradient reserved for primary actions and headline accents, pill-shaped buttons and chips everywhere, and dense but tidy dashboard-style mock panels built from labelled placeholder boxes, bars, rings, and rows rather than photographs.

## Rules

- Use only the fictional names, people, scores, and copy given in this specification. Invented contact details must use the `.example` suffix, for example `hello@rankora.example`, and invented links must point to paths on `rankora.example` or to in-page anchors.
- Never reproduce a consent or cookie banner, a loading spinner as a design feature, or any real logo. Every logo, screenshot, avatar, and product image is a labelled placeholder box with its label written inside it.
- Keep the palette to the seven measured hex values listed in section 1 plus plain white, black, and descriptive near-white, ink, grey, green, and amber tones described in words. Do not introduce extra hex values.
- Describe and choose type by character only: a rounded geometric-humanist sans for body and headings, a squared grotesque for numerals and step labels, and a narrow techno sans for tiny uppercase labels. Do not name or load a proprietary typeface.
- All animation durations in the motion table are measured values. Where a behaviour is described without a duration, treat its timing as not recorded and choose a restrained equivalent without claiming it was measured.
- The audit form, tabs, accordion, and buttons are front-end demonstrations only. Submitting the form shows an inline fictional result state; nothing is sent anywhere.
- Keep text legible at 390 pixels wide: no horizontal scrolling, no clipped headline, and tap targets at least 40 pixels tall.

# Replica Specification

## §1 Palette and type

Measured colours, seven in total: primary blue `#1B8AFB`, deep violet `#6A21C9`, bright violet `#A855F7`, mid violet `#7C3AED`, royal blue `#2563EB`, sky `#60B4FF`, and lilac `#C084FC`. The signature gradient runs diagonally from the primary blue to the deep violet and fills every primary pill button, active tab, selected workflow row, and several icon tiles. A second horizontal gradient moves from bright violet through mid violet to royal blue and is clipped into the typed hero headline line and other accent words; a lighter sky-to-lilac version appears on dark panels.

Type is a rounded geometric-humanist sans throughout, tight in the headings and relaxed in the body. The hero headline is extra-bold, fluid between roughly 36 and 68 pixels, with line-height near 1.05 and letter-spacing tightened by about three and a half percent. Section headings are bold and fluid between roughly 28 and 42 pixels. The hero lead paragraph sits near 17 to 21 pixels with line-height about 1.55; ordinary body copy is 14 to 16 pixels; card titles are 15 to 17 pixels and semibold or bold; captions, table cells, and footer links drop to 12 to 13.5 pixels; eyebrow labels are 12 to 13 pixels, bold, uppercase, and letter-spaced by about five percent. Numerals in scores, step badges, and dashboard rows use the squared grotesque character so figures feel tabular and technical, while tiny status labels may use the narrow techno character. Corner radii are generous and consistent: fully rounded pills for buttons, chips, tabs, and the audit form; about 22 pixels on the floating report card; 16 to 20 pixels on feature and dashboard cards; 10 to 13 pixels on rows, inputs, and small tiles; and circles for avatars, icon discs, and progress rings.

## Header

A slim sticky header, about 70 pixels tall, sits on a translucent near-white ground with a hairline bottom border. On the left, a placeholder logo box labelled "Rankora logo" beside the wordmark "Rankora" in bold ink. In the centre or right, quiet text links read Product, Solutions, About, Journal, Pricing, API and Integrations, and Contact, set near 14.5 pixels in slate with a colour-only hover change. Two actions close the row: an outlined pill labelled "Sign In" with a violet border and violet text, and a filled gradient pill labelled "Start Free Trial" in white uppercase letterspaced text.

## Hero

The hero fills at least the viewport height minus the header, centred, on the near-white lavender-grey ground. Behind the content sits a soft abstract canvas wash in pale blue and violet, veiled by a translucent white glass layer so text stays crisp; recreate this with layered radial gradients or a lightweight canvas of slow drifting blobs, kept decorative and pointer-transparent. Content is a centred column no wider than about 1120 pixels. First comes an eyebrow pill: white at partial opacity, hairline violet-grey border, slight backdrop blur, uppercase text reading "Answer visibility for the new search era" preceded by a small pulsing dot. The headline has two lines. Line one, in ink, reads "Your customers are asking assistants." Line two is the gradient typed line, cycling through phrases such as "Is yours recommending you?", "Are you in the answer?", and "Who gets cited instead?", typed character by character with a violet caret bar that blinks once per second; reserve the line height so the layout never jumps while text is deleted and retyped. Under it, a lead paragraph near 620 pixels wide reads: "See how your brand appears across the leading answer engines, understand why rivals are named first, and get a clear list of what to fix next."

Below the lead is the audit form: a white pill about 680 pixels wide and fully rounded, containing a globe placeholder icon, a text field with the placeholder "Enter your website", and a gradient pill button labelled "Run Free Audit" with a small arrow. Focusing anywhere in the form tints its border violet and adds a soft four-pixel violet focus ring. Under the form, a row of three trust items with small check discs reads "Free analysis", "No card required", and "Results in minutes". Submitting with an empty field shows a short red-toned error line under the form; submitting with any text reveals a fictional inline result card summarising a sample score, without navigating away. The submit button carries a slow glow pulse (see the motion table) that pauses on hover.

To the lower right of the hero, overlapping the fold, floats the sample report card: a white card about 290 pixels wide, 22-pixel radius, rotated six degrees, with a deep violet-tinted shadow and a pale halo ring. Inside, a lilac pill reads "Free report", a title reads "Your answer visibility score", a large squared-grotesque score reads "68 / 100", and three compact rows list "Action items 19", "Answer engines 5", and "Suggestions 11", each with a small labelled placeholder icon. The card drifts up and down by about ten pixels on a slow five-second ease-in-out loop, and on hover it straightens slightly to four degrees, lifts three pixels, and softens its shadow. On very wide screens the card anchors to the right edge at mid-hero height, scaled down a little until the widest breakpoint; on narrower screens it centres below the platform chips.

## Answer-engine strip

Directly under the trust row, still inside the hero, a semibold line reads "See exactly how your brand appears across" followed by a wrapping row of white pill chips. Each chip holds a 22-pixel placeholder logo box and a fictional engine name: Aria Chat, Boreal Answers, Cirrus Search, Delta Overviews, and Ember Assistant. Chips have hairline borders, a soft shadow, 16-pixel semibold ink text, and generous padding; they wrap to two or three rows on mobile and never shrink their text. The chips are labels, not links.

## Feature tabs

The first section below the hero introduces the product areas as a row of pill tabs: Visibility Report, Prompt Research, Competitor Intel, Daily Monitoring, Answer Registration, Actionable Tasks, Shopping Answers, and Content Studio. The active tab is a white pill with a soft shadow and bold ink text; inactive tabs are transparent with slate text; switching is a quick all-property fade of about 180 milliseconds. Below the tabs, a large white dashboard panel with a 20-pixel radius shows a labelled placeholder screenshot box for the selected area, framed by a browser-chrome bar with three dots and a fictional address such as `app.rankora.example/report`.

## Multi-platform monitoring

An eyebrow reads "Multi-platform monitoring". The heading reads "See how your brand appears across leading answer engines" and the paragraph explains that different engines give different answers and Rankora gathers them into tasks a team can act on. The visual is a radar motif: concentric hairline circles on a pale violet disc, a soft expanding ring that scales from normal size to about 2.2 times while fading out over three seconds, ease-out, looping, and five labelled placeholder logo nodes placed around the centre, where a white pill reads "Your brand".

## Key features

An eyebrow reads "Key features" and the heading reads "Everything you need to improve your answer visibility", with a supporting sentence about seeing where the brand stands and what holds it back. Four white cards in a two-by-two grid on desktop, one column on mobile, each with an 18-pixel radius, a gradient icon tile placeholder, a bold title, and two lines of slate copy: "Visibility report — a live score across every engine you track, in one dashboard that updates as answers change."; "Prompt tracking and discovery — find the exact questions customers ask, and whether your brand shows up in the reply."; "Competitor intelligence — see who is recommended ahead of you, and what it would take to close the gap."; "Actionable tasks — every gap becomes a specific, prioritised task your team can start today." Hovering a card fades in a one-and-a-half-pixel gradient border overlay over about 300 milliseconds. A centred outlined pill under the grid reads "Explore all features".

## The difference

A two-column section contrasts scores with tasks. The left column carries the eyebrow "The difference", a heading reading "Most tools stop at a score. Rankora gives you tasks.", and a muted stacked list styled like a dull report: "Your visibility score." "A few charts." "Another report." A paragraph explains that a report can show a brand is missing without saying what to change next. The right column is a white card listing eight check-marked questions: which important prompts are missing your brand; which competitors appear ahead of you; which existing pages need improvement; which new pages should be created; which structured-data updates are required; which content and keyword gaps need attention; which technical issues affect discoverability; and which task the team should handle first. Under the columns, a centred bold line reads "Do not just track answer visibility. Take action to improve it." followed by a gradient pill labelled "Get my visibility tasks".

## Action plan

An eyebrow reads "Action plan", the heading reads "Know exactly what to work on next", and the paragraph explains that prompts, pages, competitors, citations, and technical setup are reviewed before tasks are created, each with what to improve, why it matters, and what comes first. Five numbered steps run as a vertical list on the left and a sticky detail panel on the right, or as stacked rows on mobile: 1 Track visibility; 2 Find visibility gaps; 3 Generate actionable tasks; 4 Implement improvements; 5 Measure progress. The selected step row fills with the blue-to-violet gradient, white text, and a squared-grotesque number badge; unselected rows are transparent at reduced opacity. Selecting a step cross-fades the detail panel, which shows a labelled placeholder screenshot box and two sentences describing that step. Row background and opacity change over about 300 milliseconds.

## Reporting and integrations

An eyebrow reads "Reporting and integrations" and the heading reads "Keep your visibility data connected to your workflow". Four cards follow. "Exports — share insights in any format": rows styled as files, a document row labelled "visibility-report-may.pdf, 2.1 MB", a spreadsheet row labelled "competitor-analysis.csv, 162 KB", and a second document row labelled "monthly-report-branded.pdf, 2.8 MB", each with a small format badge. "API and integration access — programmatic access to your visibility data", noting it is included on the largest plan, with a code placeholder box showing fictional endpoint paths on `api.rankora.example`. "White-label reports — client-ready reports with your branding": a miniature report card headed "YourAgency.example" with a score of 64 out of 100, prompt coverage of 39 percent, and 31 citations. "Scheduled reports — automated delivery on your schedule": a week strip from Monday to Sunday with two days highlighted, a line reading "Next delivery: Monday 9:00 AM", and export format tiles. Cards use 18-pixel radii and the same gradient-border hover treatment as the feature cards.

## How it works

An eyebrow reads "How it works" and the heading reads "From website to action plan in four steps". Four step cards in a row on desktop, stacked on mobile, each with a large squared-grotesque number, a small uppercase "Step" label, a bold title, and two lines of copy: 01 Add your website — enter your site and the brand you want to monitor. 02 Track relevant prompts — add the questions customers may ask, or discover them from your category. 03 Review your visibility — mentions, citations, competitor rankings, sentiment, share of voice, and per-engine performance. 04 Start completing tasks — improve existing pages, create missing content, add structured data, and fix discoverability issues.

## Prompt intelligence

A heading reads "Answer engines are becoming the new search engines. Track the prompts that shape your visibility." Below it, a masonry-style cloud of prompt cards, each a white rounded rectangle with a question in which the variable part is highlighted in violet: "Which are the best tools for [customer need]?", "What are the top alternatives to [competitor]?", "Which companies are best for [service category]?", "How does [your brand] compare with [competitor]?", "What should I look for when choosing a [product or service]?", "Which brands are most trusted for [specific use case]?", "What are the best [category] platforms for small businesses?", "Which company offers the best [feature or service]?", "What is the best solution for [customer problem]?", "Which [category] provider should I choose?", "What are the leading brands in [industry]?", and "Which service is best for [audience or location]?". A closing line reads "Track the questions that influence discovery, comparison, and buying decisions across answer engines." The cloud collapses to one column on mobile.

## Brand sentiment

An eyebrow reads "Brand sentiment" and the heading reads "Know how assistants describe your brand — and what to improve". Four short feature rows cover tracking a sentiment score over time, discovering brand attributes, comparing sentiment across engines, and reviewing positive signals and concerns, followed by a bold line, "Do not just track brand mentions. Understand what they mean.", and a gradient pill labelled "See how assistants describe my brand". The visual panel is a white dashboard card titled "Brand sentiment — last 30 days" with a small green live dot, an overall score ring, and three proportion bars: positive 69 percent in green, neutral 22 percent in grey, negative 9 percent in amber-red described in words. Under the bars, per-engine scores list Aria Chat 74, Boreal Answers 68, Cirrus Search 66, Delta Overviews 71, and Ember Assistant 63, and a row of attribute chips reads Trustworthy, Innovative, Reliable, Easy to use, Valuable, and Expert. Bars animate their width over one second with a strong ease-out curve when the panel first scrolls into view, staggered by up to 240 milliseconds.

## Competitive intelligence

An eyebrow reads "Competitive intelligence" and the heading reads "See who assistants recommend before you — and why". Copy explains comparing visibility with brands competing for the same prompts, topics, and customers. The visual is a browser-framed placeholder dashboard labelled with the fictional address `app.rankora.example/competitors`, a green live indicator, and the caption "Live competitor data — updated daily"; inside the frame, ranking rows show fictional rival names such as Northbeam Studio, Copperline, and Fieldnote Labs with score bars, your brand highlighted in violet. Four feature rows follow: visibility ranking, engine comparison, prompt gap analysis, and citation and content gaps. A bold closing line reads "Do not just see who is ahead. Know how to catch up." with a gradient pill labelled "Find my competitor gaps".

## Our story

An eyebrow reads "Our story" and the heading reads "Why we built Rankora". Four stacked narrative blocks, each with a small uppercase label and a paragraph: "The gap" — businesses had spent years helping search engines understand their websites, but few knew how answer engines understood their brand. "What we saw" — a business could do excellent work and still be missing from the answers its customers were reading, while most tools stopped at scores and charts. "The problem with scores" — knowing visibility is low does not solve the problem; a team still needs to know why, and what to change next. "Why we built this" — Rankora turns visibility gaps into practical tasks a marketing, search, content, or development team can complete.

## Product tour

A centred block headed "See Rankora in action" with the line "From visibility score to actionable tasks — in one clear workflow." A wide 16:9 placeholder video box labelled "Rankora product tour video" carries a centred circular play button with a triangle glyph and a caption chip reading "Watch the tour".

## Customer stories

An eyebrow reads "Customer stories" and the heading reads "What teams are saying about Rankora". Four testimonial cards in a two-by-two grid, each with a placeholder logo box, a quote, and a fictional person with initials in a gradient disc: "Rankora changed how we approach answer visibility. The task list is specific enough that our team starts work the same morning." — Maya Lindqvist, Head of Growth. "No more guessing what to fix next. It is the most practical tool in our search stack." — Daniel Okafor, Search Lead. "The reports and tasks are so clear that clients understand them without a walkthrough." — Priya Raman, Agency Director. "Competitor tracking showed us gaps we had never seen. We closed two of them in a month." — Tomas Herrera, Marketing Manager. Cards are white, 18-pixel radius, with the gradient-border hover treatment.

## Frequently asked questions

An eyebrow reads "FAQ" and the heading reads "Questions you may have about answer visibility". Twelve accordion rows, each a white rounded row with a bold question, a circular chevron disc on the right, and an answer that expands by animating maximum height over about 350 milliseconds while the chevron rotates over about 250 milliseconds. Only one answer needs to be open at a time. Short fictional answers: What is answer visibility? How often and how clearly a brand appears when people ask answer engines about its industry. What does Rankora do? It tracks the brand across engines and turns gaps into tasks. How is it different from other tools? It goes beyond scores to say what to work on next. Which engines can I monitor? The five fictional engines named on this page, depending on plan. What are actionable tasks? Practical recommendations such as improving a page, creating missing content, or fixing crawler access. Can it help me find new prompts? Yes, it suggests questions related to the business and its competitors. Can I compare my brand with competitors? Yes: mentions, citations, rankings, sentiment, and share of voice. Does it guarantee my brand will appear? No tool can honestly guarantee a mention; Rankora improves the signals engines use. How often is data refreshed? Free accounts refresh manually; paid plans refresh on a schedule. What is in the free plan? A basic homepage audit with manual refresh and community support, no card required. How do credits work? One credit covers one prompt checked on one engine; audits use two credits per page; credits reset monthly. Can agencies use Rankora? Yes, with multiple websites, exports, and white-label reporting on the appropriate plan.

## Closing call to action

A dark indigo-navy rounded panel, inset from the page edges, centred text. The heading in white reads "See your answer visibility. Get clear tasks to improve it." A gradient pill labelled "Check my answer visibility" sits under it, with a small muted line, "Get your first visibility score in minutes.", and a quiet text link, "See Rankora in action". The panel background carries a faint sky-to-lilac gradient wash in one corner. This is the last content block before the footer.

## Footer

A dark footer on the same deep indigo-navy ground. The top row holds the placeholder logo and wordmark, the sentence "Helping marketing and search teams turn answer-visibility insights into practical tasks that improve how brands are found, cited, and recommended.", and a row of four circular social placeholder buttons. Four link columns follow: Product — Answer Visibility, Solutions, Actionable Tasks, Prompt Intelligence, Competitive Intelligence, Brand Sentiment, Content Audit, Shopping Answers, Content Studio, Discoverability, Pricing. Resources — Journal, Answer Visibility Guide, Optimisation Guide, Help Centre, API Documentation. Company — About, Contact, Privacy Policy, Terms of Service. Account — Sign In, Start Free Trial. Column headings are small, bold, and white; links are muted blue-grey near 13.5 pixels with a colour hover change over about 180 milliseconds. A bottom bar carries "© 2026 Rankora. All rights reserved." on the left and a gradient pill labelled "Check your answer visibility" on the right. A contact line may show `hello@rankora.example`.

## §8A Motion Table

Reconciliation note: rendered behaviour observed in the browser takes precedence, then measured stylesheet values, then script literals, then general impression. Anything not observed is marked not recorded rather than estimated. Consent, loader, and spinner artefacts are excluded from every count below.

| Trigger | Element | Effect | Duration | Easing | Delay / notes |
| --- | --- | --- | --- | --- | --- |
| Page load and cycle | Hero typed headline line | Characters type in, pause, delete, next phrase | not recorded per character | not recorded | Caret reserves line height so layout does not jump |
| Continuous | Hero caret | Opacity blinks off at the midpoint | 1000 ms | steps(1) | Infinite loop |
| Continuous | Hero audit submit button glow | Violet shadow ring expands to 10 px and fades | 2400 ms | ease-in-out | Infinite; pauses on hover |
| Continuous | Sample report card | Floats up 10 px and returns | 5000 ms | ease-in-out | Infinite; combined with 6-degree tilt |
| Hover | Sample report card | Tilt eases from 6 to 4 degrees, lifts 3 px, shadow softens | 300 ms | ease | Transform and shadow together |
| Continuous | Radar ring in monitoring section | Scales from 1 to 2.2 while fading to transparent | 3000 ms | ease-out | Infinite loop |
| Scroll into view | Section headings and blocks | Fade from transparent and rise 20 to 28 px | 700 ms | ease | Stagger delays of 0, 60, 120, 180, 240, 300 ms in card rows; 100 and 200 ms in some two-part blocks; 130, 160, and 260 ms in the story and tour blocks |
| Scroll into view | Feature cards | Fade and rise 20 px | 600 ms | ease | Once only |
| Scroll into view | Tab dashboard panel content | Fade and rise | 500 ms | ease | Once per tab change as well |
| Scroll into view | Closing and story blocks | Fade and rise | 400 to 600 ms | ease | Once only |
| Hover | Feature, reporting, and testimonial cards | Gradient border overlay fades in | 300 ms | ease | Opacity only |
| Hover and focus | Header links, footer links, text links | Colour change | 180 ms | ease (default) | Colour only |
| Hover | Gradient and outlined pills | Background, shadow, and slight lift | 180 ms | ease (default) | Hero submit lifts 1 px over 150 ms |
| Click | Feature tabs | Active pill background and shadow swap | 180 ms | ease (default) | All properties |
| Click | Action-plan step rows | Gradient fill and opacity swap | 300 ms | ease (default) | Detail panel cross-fade not recorded |
| Click | FAQ row | Answer expands by maximum height | 350 ms | ease | Chevron rotates over 250 ms |
| Focus | Hero audit form | Border tint and focus ring appear | not recorded | not recorded | Ring is 4 px at low opacity |
| Scroll into view | Sentiment and score bars | Width grows to final percentage | 1000 ms | cubic-bezier(0.22, 1, 0.36, 1) | Stagger delays of 0, 120, and 240 ms observed; final widths are the percentages in the copy |
| Scroll into view | Footer | Fade and rise | 900 ms | ease for opacity, cubic-bezier(0.22, 1, 0.36, 1) for transform | Once only |
| Continuous | Eyebrow status dot | Gentle pulse of opacity and scale | not recorded | not recorded | Small dot only; keep subtle |

## Responsive

Breakpoints measured in the stylesheet include 420, 640, 768, 900, 960, 980, 1024, 1280, 1360, 1536, and 1580 pixels, with the hero report card switching from a centred stacked position to a right-anchored side position at 1360 pixels and reaching full scale with its arrow at 1580 pixels. Desktop at 1440 pixels shows the centred hero column, the floating card at the right edge, two-by-two card grids, the action-plan list beside its detail panel, and four footer columns. Tablet widths between about 768 and 1024 pixels are breakpoint-inferred rather than separately observed: expect two-column grids to hold at the upper end and collapse near 768, the header links to compress or move into the menu, and the hero card to centre below the chips. Mobile at 390 pixels stacks everything in one column: the audit form keeps its pill shape but may wrap the button under the field inside a taller rounded container, engine chips wrap, tabs wrap to two rows, step cards and testimonials stack, prompt cards go full width, and footer columns become two columns then one. The typed headline line must shrink with viewport width so it never overflows, using a fluid size capped by viewport units as in the specification above.

## What does not exist

There is no pricing table, no checkout, no real account system, no blog index, no search box, no language switcher, no dark-mode toggle, and no live data on this page; every score, ranking, and testimonial is fictional placeholder content. There are no photographs: all imagery is labelled placeholder boxes, bars, rings, and discs. There is no consent banner to reproduce, no chat widget, no exit-intent modal, and no autoplaying video. Links other than in-page anchors are inert demonstrations pointing at fictional `.example` addresses. The audit form does not analyse anything; its result state is a fixed fictional sample.

## Build

Build a single page with semantic landmarks: header, main with one section per heading above, and footer. Use one stylesheet with custom properties for the seven measured colours and the descriptive neutrals, fluid type with clamp for the hero and section headings, and grid layouts that collapse at the breakpoints listed. Implement scroll reveal with an intersection observer that adds a visible class once per block, applying the measured 700, 600, 500, and 400 millisecond fades with their stagger delays. Implement the typed headline with a small script cycling the three phrases, the caret blink, the floating card, radar ring, and glow pulse as CSS keyframe animations at the measured durations. Tabs, action-plan steps, and the FAQ accordion are button-driven with appropriate expanded and selected states, keyboard focus visible at all times, and reduced-motion preferences respected by disabling the loops and reveals. Placeholder media are divs with dashed or hairline borders, pale grounds, and centred labels. Keep all copy exactly as fictionalised in this specification.

## Verify

Check the finished page at 1440 by 900 and 390 by 844. Confirm the hero headline never clips, the typed line does not shift layout, the audit form error and sample-result states both work, tabs swap their panels, action-plan steps swap their detail, only the intended FAQ answer opens, and every call to action is reachable by keyboard with a visible focus ring. Confirm the seven measured hex values are the only hex values in the stylesheet, that no real brand, person, logo, or domain appears anywhere, that contact details use the `.example` suffix, and that no consent banner, spinner, or external image is present. With reduced motion enabled, confirm the page is fully readable with all content visible and no looping animation. Finally, scroll the whole page slowly and confirm each section reveals once, in order, without overlapping the floating card or the sticky header.
