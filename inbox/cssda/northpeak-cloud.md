---
title: Spendhaven Ledger — Infrastructure Finance Platform
sourceUrl: https://north.cloud
siteType: Tech & SaaS
author: agot
tags: finops, saas, dashboard, dark, scroll-animation
---

# Spendhaven Ledger — Infrastructure Finance Platform

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional infrastructure-finance platform. You work from this specification alone. Every brand, person, company, place, figure, and line of copy in the finished page is fictional and comes from this document. You do not fetch, copy, or imitate any external site, logo, screenshot, or asset.

## Goal

Build a long, dark, editorial product page that sells one idea: a finance operating layer for rented computing, model, and data spend. The page must feel like a printed ledger crossed with a live control room — oversized uppercase headlines, dotted hairline rules, pill buttons, a muted slate foreground on near-black, and one luminous violet accent that periodically floods whole sections. Scrolling is the main interaction: the page background, foreground, and accent colours cross-fade as sections pass, accordion rows open as they arrive, and a comparison toggle flips between a manual past and an automated present. A visitor should leave understanding the five product verbs — allocate, analyse, monitor, optimise, ask — and should meet a trial call to action at the hero, mid-page, and in the footer.

## Rules

- Fictional content only. Use the invented brand Spendhaven Ledger, the invented assistant name Lumen, invented customers, invented people, and invented figures exactly as specified here.
- No real company names, provider names, product names, logos, or trademarks anywhere. Refer to rented-computing providers generically as Provider A, Provider B, and Provider C, and to model vendors generically as model vendors.
- No currency symbols and no currency codes. Write every amount in words, for example "two billion units of spend under management".
- Media are labelled placeholders only: grey or violet panels with a caption such as "Placeholder — dashboard overview panel". Never hot-link media and never invent a media URL.
- The only email address allowed is hello@spendhaven.example, and it must never end a sentence; always follow it with a comma or another word.
- No telephone numbers, no street addresses with real place names, and no map embeds.
- Self-contained build: one HTML document with inline or bundled CSS and JavaScript, system font fallbacks, no external requests at runtime.
- Honour reduced-motion preferences for every animation listed in the motion table.
- Keep the dotted-rule ledger motif consistent: hairlines are one pixel dotted borders, never solid, except inside form fields and the comparison toggle track.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet and to be used verbatim:

- Ink background: #121314, the default page background and the text colour on light sections.
- Slate foreground: #afb8c2, the default text colour on dark sections and the border colour for outlined pills.
- Violet accent light: #d591fe, the primary accent, button fill on dark, and full-bleed section background for the savings band.
- Violet accent deep: #b055e6, used sparingly for gradients and hover fills behind the light violet.
- Paper: #f8fcfd, near-white used on the lightest panels and for text on violet.
- Mint: #a2f2e3, a secondary highlight for positive deltas and small status dots.
- Green: #47d1b5, paired with mint in charts and success states.
- Signal red: #f92e21, reserved for anomaly flags only; never decorative.
- Cream: #e6e1d9, a warm neutral for testimonial cards.
- Charcoal steps for layered panels: #1d1e20, #242c31, #282b2f, #29292d, #30363c.
- Pale panel steps for light sections: #d4dae0, #e9eff4, #f0f4f7, #ebf3f6.
- Muted caption grey: #667481, and a mid grey #5e6266 for disabled states.

Three custom properties drive the whole page theme and must be named exactly `--page-bg`, `--page-fg`, and `--page-accent`. The default dark theme is `--page-bg: #121314`, `--page-fg: #afb8c2`, `--page-accent: #d591fe`. Light sections swap to a slate or paper background with ink foreground; the savings band swaps to the light violet background with ink foreground. The root element transitions all three properties over 800 milliseconds with the `ease` timing function, so a theme change is a slow cross-fade rather than a cut. A utility class that disables this transition must exist for the first paint, so the page never fades in from the wrong theme on load.

Typography: a neutral grotesque sans for everything, with a monospace face for eyebrows, metric labels, and small tabular figures. Do not load webfonts; declare a stack of a generic grotesque followed by system sans fallbacks, and a generic mono followed by system mono fallbacks. The type scale is rem-based on a ten-pixel root assumption in the reference, so reproduce the relative steps rather than the literal root: display step one is 9.6rem at weight 500, letter-spacing minus 0.04em, line-height 0.92, uppercase; on short viewports it is capped at 10.6vh so the hero never overflows. Display step two is 6.4rem, step three is 4.8rem, step four is 3.2rem with line-height 1.25 and letter-spacing minus 0.04em, step five is 2.4rem with line-height 1.33 and letter-spacing minus 0.05em, and body copy sits between 1.4rem and 1.6rem with line-height near 1.4. Eyebrow labels are mono, uppercase, letter-spaced, and small. Headlines are always uppercase; body copy is always sentence case. That contrast is the brand voice and must not be softened.

Layout grid: a column system where content widths are expressed in column units of 4rem each — three columns are 12rem, four are 16rem, six are 24rem, seven are 28rem, eight are 32rem — with a full-bleed dotted rule at every section boundary and vertical dotted rules marking column edges inside wide sections. Corner radii are generous and pill-like: 1.6rem for cards, 2.4rem for buttons and large cards, 3.2rem for filter chips, 8rem for the hero button shell, and 50 percent for circular controls. Buttons are 4.8rem tall with 2.4rem horizontal padding; smaller link pills are 4rem tall.

## §2 Header and navigation

A fixed header sits above all sections. On the left, a wordmark placeholder reading "Spendhaven" in the grotesque at weight 500. In the centre, four menu groups labelled Features, Integrations, Solutions, and Resources. Each group opens a dropdown panel on hover and on focus-within: the Features panel lists five verbs — Manage, Analyse, Monitor, Optimise, Ask — each with a one-line fictional description and a small arrow glyph; the Integrations panel lists Provider A, Provider B, Provider C, and "All integrations"; the Solutions panel lists use cases such as generative dashboards, automated rate optimisation, multi-provider management, cost allocation, and usage optimisation, plus three audiences — engineering leaders, finance leaders, and resellers; the Resources panel lists Why Spendhaven, Careers, Blog, Newsroom, Customers, Documentation, and Pricing. On the right, a Sign In text link, a Demo outlined pill, and a Free Trial filled pill in violet with ink text. The outlined pill has a one-pixel slate border, 2.4rem radius, and transitions all properties over 400 milliseconds ease-in-out; on hover its background fills with the foreground colour and its text flips to the background colour.

Below the desktop breakpoint the header collapses to the wordmark and a menu button. The mobile menu is a full-screen ink panel with the same groups as expanding rows, a close icon 4rem square whose transform transitions over 300 milliseconds ease-in-out, and, at the bottom, the contact line "Write to hello@spendhaven.example, or book a walkthrough" followed by a fictional office line naming an invented street in an invented city, with no real place names. Opening the mobile menu locks body scroll.

## §3 Hero

The hero fills the first viewport. A background layer holds a labelled placeholder panel for a looping muted video, covered by a noise-texture placeholder and a dotted grid overlay; a canvas dot-field placeholder sits above the video placeholder and fades out once the video placeholder is ready, so the hero never shows an empty rectangle. In front, an eyebrow in mono reading "Infrastructure finance", then the display headline across four lines: "The financial operating system for compute, models, and data." Each line is masked and revealed on load. Under the headline, a paragraph: "Spendhaven is the intelligence layer for every unit your rented computing, model, and data infrastructure spends, with the automation to act on it continuously." Two buttons follow: Free Trial filled violet, Demo outlined. Each button is a shell of 8rem radius containing an inner content layer with ink background; on hover the inner layer scales and the label colour swaps, transitioned over 400 milliseconds ease-in-out. A thin timeline rule with tick marks runs along the bottom of the hero, suggesting a ledger strip, and a scroll cue sits at its right end.

## §4 Logo wall

A quiet band headed by a mono eyebrow "Trusted by fictional teams". Eight wordmark placeholders in slate at reduced opacity, arranged in a dotted-rule grid, each cell separated by vertical dotted borders. No real logos, no images: text placeholders such as "Placeholder — customer wordmark one" through eight, set in varied weights to suggest different brands. The band uses the charcoal panel colour #1d1e20 so it reads as a step up from the hero background.

## §5 Three layers

Three stacked full-width sections, each introduced by a mono eyebrow and a display headline, alternating theme so the page background cross-fades between them:

1. Eyebrow "Intelligence layer", headline "One view across every unit, workload, and provider you run." Two paragraphs explaining that the platform ingests every cost signal and turns it into recommendations, alerts, and actions from day one, and that every action a team takes sharpens the model further.
2. Eyebrow "Automation layer", headline "Your infrastructure finance team, running on autopilot." Copy explaining continuous evaluation and next-best-action selection without waiting for a review cycle, replacing dashboards, spreadsheets, and manual reviews.
3. Eyebrow "Savings layer", headline "Hundreds of fictional teams already trust Spendhaven." This section uses the violet theme. Under the headline, a metric row labelled "By the numbers": "two billion units" of spend under management, "up to fifty percent" savings on infrastructure spend, and "four hundred million units" saved for customers and counting. Metrics are display-size numerals with mono captions beneath, separated by dotted vertical rules.

Each layer section carries a large placeholder panel on the right half — dashboard, automation queue, and savings chart respectively — with a caption naming the placeholder. Images inside these panels fade from opacity zero to one over 350 milliseconds ease-in-out when they finish loading; eager hero media skips the fade.

## §6 Platform accordion

Headline "One platform for every spend decision." with an intro paragraph about turning insight into action. Below, a scroll-driven accordion of five rows — Allocate, Analyse, Monitor, Optimise, Ask. Each row has a large verb label, a plus or cross icon, and a content area whose grid-template-rows transitions from zero fraction to one fraction over 400 milliseconds with the `ease` function when the row becomes active. Rows activate as they scroll into the centre of the viewport, not only on click, although clicking a row also opens it and closes the others. The cross icon fades and rotates while its companion line icon fades out, both over 300 milliseconds ease for opacity and visibility. Row copy, all fictional: Allocate maps every unit to the source that drove it and splits costs across teams, projects, and customers without depending on perfect tags, tying spend to cost per customer or per transaction. Analyse explores, compares, and forecasts spend, slicing it any way needed and showing exactly what changed between two periods. Monitor catches anomalies before they reach the bill, filtering routine spikes so every alert carries root cause, cost impact, and a path to act. Optimise cuts waste across rate, resource, and workload, rightsizing continuously and tracking model-token costs. Ask lets anyone question spend in plain language; the fictional assistant Lumen answers, builds dashboards, flags anomalies, and surfaces savings from a single prompt. Each row ends with an outlined pill link such as "Explore allocation", 4.8rem tall, transitioning all properties over 400 milliseconds ease-in-out.

## §7 Customer story band

A feature story with a headline in the form "A fictional browser company cut infrastructure costs and reclaimed engineering time with Spendhaven." A metric trio follows: "fifty-two percent" compute effective savings rate, "one hundred percent" savings utilisation, and "ten hours" saved on finance tasks per week. A pull quote from an invented person, "Mara Ellison, Vice President of Platform at a fictional browser company", saying adoption was easy and value immediate. The story button has a background layer that scales on hover, transform transitioned over 400 milliseconds ease-in-out with a centred transform origin. A placeholder portrait panel sits beside the quote; never a photograph of a person.

## §8 Savings in minutes

A violet-accent section. Headline across three lines: "Meaningful savings in minutes." A benefits row of three: "five minutes" from signup to first savings, "up to fifty percent" savings on infrastructure spend, and "zero" long-term contracts required. Then four numbered steps in a dotted grid: connect with read-only access; the platform analyses the account for free; savings opportunities appear before any commitment; automation keeps acting month to month. Supporting blocks explain two ways to save without lock-in — the platform holding commitments itself, or managing the customer's own commitments automatically — managing every provider in one workflow, and seeing what model usage really costs, with token and model spend beside the infrastructure bill. A repeated trial call to action closes the section, its button background scaling on hover over 400 milliseconds ease-in-out.

## §9 Comparison toggle

Headline "Infrastructure spend used to run on guesswork. Now it runs on Spendhaven." A two-option toggle labelled "With Spendhaven" and "Before Spendhaven". The toggle is a pill track with an absolutely positioned selector half the track width, background set to the foreground colour, 2.4rem radius, whose `left` property transitions over 400 milliseconds ease-in-out between zero and fifty percent. Each option label is a flex-centred link 4.8rem tall with 2.4rem horizontal padding, transitioning all properties over 400 milliseconds ease-in-out, its colour flipping as the selector passes beneath it. The panel below swaps three metrics: effective savings rate, team hours per week on infrastructure finance, and commitment change windows. The automated state shows the better figure in each row; the manual state shows the worse figure, with invented values written partly in words. Trial and Demo buttons sit inside the panel and remain reachable in both states. The toggle must be operable by keyboard with arrow keys and must expose its state to assistive technology.

## §10 Integrations and security

Headline "Built for the demands of modern teams." Two large cards. The integrations card explains connecting to the full computing and model stack — Provider A, Provider B, Provider C, two invented model vendors, and two invented data platforms — with an "Explore integrations" pill. The security card explains compliance-first security, least-privilege read-only access, and that the platform reads from customer accounts and never writes to them. Cards use 1.6rem radius, charcoal backgrounds, and dotted inner rules. Small status dots in mint #a2f2e3 mark connected systems; a red dot in #f92e21 appears once, beside a fictional anomaly flag, to teach the colour's meaning.

## §11 Testimonials

Headline "Their savings, their words." Three quote cards on cream #e6e1d9 with ink text, each with an invented quote about setup speed, reservation management, and flexibility, attributed to invented people with invented roles at invented companies. Cards are separated by dotted rules and lift slightly on hover through a transform transition of 300 milliseconds ease-in-out. No star ratings, no logos, no photographs.

## §12 Closing call to action

Headline "Infrastructure finance, on autopilot." with the line "Fast to deploy. Easy to scale. Built for the way real teams operate." Two large buttons: Start your free trial, and Schedule a demo. The section returns to the dark theme, so the page background cross-fades back to ink #121314 as it arrives, and the button background layers scale on hover over 400 milliseconds ease-in-out.

## §13 Frequently asked questions

Headline "Frequently asked questions" with an intro line. Eight questions with expandable answers, using the same grid-template-rows 400 millisecond ease expansion and cross-icon fade as the platform accordion: what the platform is; whether it resells infrastructure (it does not); whether it forces replacing existing savings plans (it works alongside them); why an operating system for infrastructure costs; how fast savings arrive; whether multi-year commitment is required; whether it works across multiple providers; and whether data is secure. Answers are fictional, two to four sentences each, amounts in words, no provider trademarks.

## §14 Newsletter and footer

A newsletter block with the line "Enter your email for updates", an email field, a Subscribe pill, a validation message "Please enter a valid email", and a success message "Thanks for your subscription". A hidden honeypot field labelled for humans to leave empty is included for spam resistance. The footer repeats the navigation groups in columns — Features, Integrations, Solutions, Company, Legal — followed by the contact line using hello@spendhaven.example, with a comma after the address, a fictional office line, partner placeholder marks, and a copyright line with the current year and the fictional company name. A "please rotate your device" notice exists for very narrow landscape viewports. Footer link colour transitions over 300 milliseconds ease.

## §8A Motion Table

Sources are labelled by evidence tier: CDP means the animation was recorded as a browser animation event during headless capture of the reference page while loading, scrolling, hovering, and clicking; CSS means the value was measured in the served stylesheet but the state was not triggered during capture; JS means the value was read from served JavaScript literals. CDP outranks CSS, which outranks JS. Headless capture is not live-browser observation, and that caveat applies to every row.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Section entering viewport changes theme | Root custom properties `--page-bg`, `--page-fg`, `--page-accent` | Dark ink and slate to violet or paper theme and back | 800ms, delay 0ms | ease | Driven by scroll position; one cross-fade per section boundary | CSS custom properties; free alternative is the same native CSS | Instant swap, no cross-fade | CDP |
| 2 | Accordion row reaching viewport centre or click | Row content grid-template-rows | 0fr to 1fr, and reverse on close | 400ms, delay 0ms; rows activate one at a time | ease | Scroll-triggered activation plus click | CSS grid rows; free alternative is native CSS | Rows open instantly, all rows readable | CDP |
| 3 | Accordion row opening or closing | Cross icon and line icon opacity and visibility | Cross fades in as line fades out | 300ms, delay 0ms | ease | Follows row activation | CSS transitions; native alternative | Icons swap instantly | CDP |
| 4 | Hover or focus on pill links | Link colour and background | Slate text to ink text on filled background | 400ms, delay 0ms | ease-in-out | None | CSS transitions; native alternative | Colour swap without transition | CDP |
| 5 | Media finishing load | Placeholder image opacity | 0 to 1 | 350ms, delay 0ms; eager hero media has no transition | ease-in-out | None | CSS transitions; native alternative | Image visible immediately | CDP |
| 6 | Comparison toggle selection | Selector `left` within pill track | 0 percent to 50 percent and back | 400ms, delay 0ms | ease-in-out | None | CSS transitions; native alternative | Selector jumps, metrics swap instantly | CSS |
| 7 | Hover on story and closing buttons | Button background layer transform scale | Scale 1 to about 1.04, centred origin | 400ms, delay 0ms | ease-in-out | None | CSS transitions; native alternative | No scale | CSS |
| 8 | Hover on hero buttons | Inner button content background and label colour | Ink shell to violet fill, slate label to ink | 400ms, delay 0ms | ease-in-out | None | CSS transitions; native alternative | Instant fill swap | CSS |
| 9 | Mobile menu open and close | Close icon transform rotate | 0deg to 90deg | 300ms, delay 0ms | ease-in-out | Body scroll locked while open | CSS transitions; native alternative | No rotation | CSS |
| 10 | Page load | Hero headline lines, masked reveal | Lines rise from below mask to resting position | 500ms typical, stagger amount 800ms across lines | power2.out equivalent, cubic-bezier(0.25, 0.46, 0.45, 0.94) | None; plays once on load | GSAP-style tween; free alternative is the Web Animations API or CSS keyframes | Headline fully visible, no rise | JS |
| 11 | Scroll through layer sections | Section headlines and panels fade and rise | Opacity 0 and offset 24px to opacity 1 at rest | 500ms, stagger amount 200ms to 400ms within a group | power2.out or expo.inOut for large panels | Scroll-triggered, plays once per element | GSAP ScrollTrigger style; free alternative is IntersectionObserver plus CSS transitions | Elements visible at rest | JS |
| 12 | Menu group hover | Dropdown panel autoAlpha | Opacity 0 and hidden to opacity 1 and visible | 250ms in, 180ms out | power2.out in, power2.in out | None | GSAP-style tween; free alternative is CSS opacity and visibility transitions | Panel appears instantly | JS |
| 13 | Whole page | Smooth scrolling with inertia | Native scroll smoothed over about one second | Continuous; ticker-driven | Linear interpolation | Replaces native scroll feel; anchor jumps remain instant when requested | Lenis-style smoothing; free alternative is native scrolling with scroll-behavior smooth for anchors only | Native scrolling, no smoothing | JS |
| 14 | Hero background | Canvas dot field handing over to video placeholder | Dot field visible, then fades as video placeholder becomes ready | Fade 350ms to 800ms depending on layer | ease to expo.inOut | None; load-driven | Canvas plus CSS opacity; free alternative is a static dotted placeholder | Static placeholder, no canvas motion | JS |
| 15 | Gallery controls, if a gallery block is added | Slide content and progress bar transform | Slide offset to resting, progress fill grows | 500ms, delay 0ms | ease | None | CSS transitions; native alternative | Slides change instantly | CSS |
| 16 | Footer and card links hover | Link colour | Slate to violet or paper | 300ms, delay 0ms | ease | None | CSS transitions; native alternative | Instant colour change | CSS |

Rows 1 to 5 were recorded as genuine browser animation events during capture, including repeated accordion and icon transitions while scrolling and the 800 millisecond theme cross-fades. Rows 6 to 9 and 15 to 16 are stylesheet-measured states that capture did not trigger. Rows 10 to 14 are JavaScript-literal values: durations of 180, 250, 300, 350, 500, and 800 milliseconds, easings named power2.out, power2.in, power2.inOut, expo.inOut, power3.in, and power3.out, and stagger amounts of 200, 400, and 800 milliseconds were read from the served script; treat the mapping of each literal to a specific element as approximate where the table says so.

## Responsive

One dominant breakpoint at 750 pixels separates the mobile layout from the desktop layout; a smaller adjustment sits at 640 pixels, and wide screens gain breathing room at 1025, 1280, 1440, 1600, and 1920 pixels. Below 750 pixels: the header collapses to wordmark plus menu button; display type drops from 9.6rem to 4.8rem; the three layer sections stack with the placeholder panel below the copy; the metric rows wrap to one metric per line with dotted rules between; the accordion verbs shrink to step four size; the comparison toggle stays full width with 4.8rem tall options; testimonial cards stack; footer columns become two. Nothing may overflow horizontally at 390 pixels wide; the dotted column rules collapse to section-boundary rules only. Touch targets are at least 4rem tall. The rotate-device notice appears only in short landscape viewports.

## What does not exist

- No pricing table with amounts, and no checkout, cart, or payment flow.
- No real provider logos, customer logos, or photographs of people; every visual is a labelled placeholder.
- No live chat widget, cookie banner recreation, or consent modal in the finished page.
- No blog index, documentation pages, or secondary routes; this is one page with in-page anchors.
- No sign-in form; Sign In is a dead link styled as a link.
- No map, no embedded video player with controls, and no audio.
- No currency symbols or codes anywhere, including in metrics and answers.

## Build

Build one self-contained page. Structure it as header, main with the thirteen sections in order, newsletter block, and footer. Implement the theme system with the three custom properties on the root and a scroll observer that sets them per section, with the 800 millisecond transition on the root and a no-transition utility removed after first paint. Implement accordions with grid-template-rows transitions and scroll activation through IntersectionObserver, keeping click and keyboard operation. Implement the comparison toggle as a real two-option control with a sliding selector. Implement dropdown menus with hover and focus-within, plus Escape to close. Add smooth scrolling only as a progressive enhancement that disables itself under reduced motion or coarse pointers if it harms usability. All copy is the fictional copy specified here; amounts stay in words; the single email address is hello@spendhaven.example, followed by a comma. Placeholders are panels with captions, never external media.

## Verify

Check the finished page against this list. The header groups open on hover and keyboard focus, and the mobile menu opens, closes, and locks scroll. The hero headline reveals once, buttons fill on hover over about 400 milliseconds, and the background placeholder never leaves an empty rectangle. Scrolling cross-fades the page theme over about 800 milliseconds at each section boundary with no flash on first load. Accordion rows open on scroll and on click, with the cross icon fading over about 300 milliseconds, and only one platform row is open at a time. The comparison selector slides over about 400 milliseconds and the metrics swap. Images fade in over about 350 milliseconds. At 390 pixels wide there is no horizontal overflow and every target is tappable. With reduced motion enabled, theme swaps, accordions, and reveals are instant and all content is visible. Search the source for currency symbols, real provider names, and any email other than the fictional example address; there must be none. Note honestly in your handover that this specification was derived from raw fetch, stylesheet dissection, script inspection, and headless capture, not from live-browser observation, so hover states that capture did not trigger are stylesheet-measured rather than observed.
