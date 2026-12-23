---
title: Lantern Care AI
sourceUrl: https://www.amigo.ai/
siteType: Tech & SaaS
author: tole
tags: healthcare, ai-agents, clinical, terracotta, enterprise
---

# Lantern Care AI

## Role

You are a front-end developer building a single-page marketing site for a fictional clinical AI company. Work only from this specification. Every brand, person, organisation, statistic, certification label, and sentence below is invented for this build; do not substitute real companies, real customers, real logos, or real photography. Wherever media is mentioned, render a labelled placeholder box with the exact label given, sized and positioned as described, so the layout reads correctly before any real asset exists.

## Goal

Recreate the feel of a calm, editorial, enterprise healthcare homepage: warm white and cream fields, a deep teal-blue for dark acts, a burnt terracotta as the single warm accent, large serif-flavoured headlines paired with a clean humanist sans for body copy, and small mono-spaced eyebrow labels. The page is very long and sectioned like a printed report — announcement bar, navigation, hero, proof statistics, testimonial carousel, organisation-type selector, a three-step training residency, a security strip, a four-step care-model workflow, a metrics band, a partnership section, compliance badges, insight cards, a closing call to action, and a dense multi-column footer. Rounded 24px section shells overlap slightly so colour acts tuck into one another. Motion is measured and quiet: fades, a slow logo marquee, line-drawing diagrams, and small hover colour shifts. A visitor should understand within one screen that this company builds supervised AI agents for care teams, then be walked through training, safety, and deployment in that order.

## Rules

- One page, no routing. Anchor links scroll within the page; placeholder links point to `https://lanterncare.example/` paths or `#` anchors only.
- The only email address anywhere is `hello@lanterncare.example`.
- No cookie banner, no consent dialog, no chat widget, no newsletter modal, no pop-up of any kind.
- No real brand names, product names, font names, marketplace names, or asset file names. Type is specified by character only, and every organisation named below is fictional.
- All imagery, video, logos, and diagrams are labelled placeholder boxes or simple inline SVG line work; never hotlink stock or generate pseudo-photographs.
- Motion timings come only from the motion table in §8A. Anything marked "not recorded" must be implemented with a sensible default and must not be presented as measured.
- Keep the palette to the measured colours in §1. Tints are made by opacity of those colours only; do not introduce extra hues for decoration.
- Respect reduced-motion preferences: with `prefers-reduced-motion`, disable the marquee, reveals, line-drawing, and looping motion, and show all content in its final state.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours only:

- Burnt terracotta `#aa412a` — primary accent: buttons, active states, eyebrow rules, one full colour act behind the organisation selector, link hover.
- Deep teal-blue `#083241` — dark acts: the care-model workflow band and the footer field; headings on light ground may use it at full strength.
- Near-black warm ink `#100f0f` — body text and headlines on light ground.
- Warm cream `#f1eae7` — soft panel fills, testimonial cards, badge tiles.
- White `#fff` — main page field and text on dark acts.
- Deep moss green `#2c3827` — one secondary panel fill in the residency area and small categorical markers.
- Muted lavender `#c5bace` — one secondary panel fill and small categorical markers; never body text.

Type by character: headlines in a high-contrast editorial serif with tight leading and slightly condensed feel, used at large sizes (roughly 48–60px on desktop, scaling down fluidly); body and UI in a neutral humanist sans at 15–18px with comfortable 1.5 leading; eyebrows, step numbers, and stat labels in a small mono-spaced face at 11–13px, uppercase, letter-spaced. Buttons are 13–15px medium sans. Corner radii are generous: 24px on section shells, 20px on large cards, 12px on small cards, fully rounded pills on buttons and chips. Hairline borders are the ink colour at low opacity.

## Announcement bar, navigation, and hero

A slim top bar, white with a hairline bottom border, centred text: a small terracotta "New" chip followed by "Introducing Lantern Research: supervised care, studied in the open" and a right-arrow glyph; the whole bar is one link and fades its opacity slightly on hover. Below it, a sticky navigation row: wordmark "Lantern" with a small lantern glyph placeholder at left; centre links Platform, Solutions (with chevron, dropdown), Customers (chevron, dropdown), Research, Company (chevron, dropdown); right side a terracotta pill button "Book a demo". Dropdown panels are white, 12px radius, soft shadow, with two-column link lists and a small featured card. On mobile the centre links collapse behind a "Menu" button at right, next to a compact terracotta demo pill; the menu opens as a full-width white panel under the bar. A small line under the hero wordmark area reads "Lantern, formerly Fieldnote" in muted sans — keep this quiet rebrand note in the hero, not the nav.


White field, generous top padding, left-aligned within a wide container. Eyebrow in mono uppercase: "Clinical agents for care teams". Headline in the editorial serif, three lines maximum: "Every care workflow on one shared record of truth." Subcopy in 18px sans, two lines: "Deploy supervised agents that learn from each visit, each message, and each handover — and improve the next one." One terracotta pill button "Book a demo" and a quiet text link "Explore the platform →". To the right or below on smaller screens, a large rounded placeholder box labelled "Placeholder — care team reviewing agent summary" with a smaller overlapping card labelled "Placeholder — patient message thread" and two small orbiting dot markers on a thin circular guide line. The hero copy fades and rises in on load in two staggered beats (see §8A).

## Proof statistics and logo marquee

Directly under the hero, a hairline-topped strip: mono label "Trusted by care leaders at" followed by an infinitely scrolling marquee of fictional organisation wordmarks rendered as text placeholders ("Northfield Health", "Alder & Pine Clinics", "Meridian Payers", "Harbourview Systems", "Cedarline Care", "Public Health North"), duplicated so the loop is seamless, pausing on hover. Below, three large statistics in a row separated by hairlines: "4.2M+ patients reached", "6.5× return on programme cost", "100% safety review pass rate", each number in serif at about 48px with a small sans label beneath. Numbers count or fade in on scroll; the exact count-up behaviour is not recorded, so a simple fade is acceptable.

## Testimonial carousel

Cream panel with 24px radius. One large quote at a time in serif, about 28–32px: "The agents stay inside the clinical lines we drew, and the team raised compliance questions before we thought to ask them." Attribution beneath: "Dr. Mara Ellison, Chief Medical Officer, Northfield Health" with a text link "Read the story →". Two further invented quotes rotate in the same slot. Progress is shown as small dots or a thin filling bar under the quote; the fill timing is not recorded. Arrow buttons at the panel edge move between quotes with a cross-fade. Keep quotes short enough that the panel height barely changes between slides.

## Organisation-type selector

A full terracotta act with white text and 24px rounded top and bottom shells overlapping the neighbouring white sections. Headline in serif: "Built for the shape of your organisation." Four large selectable rows or cards — Health systems, Life sciences, Public sector, Payers — each with a one-line description and an arrow; the active row is white-filled with ink text, inactive rows are transparent with white hairline borders. Selecting a row swaps a short paragraph and a placeholder box labelled "Placeholder — organisation workflow diagram" on the right. Beneath, small text: "Don't see your organisation type? We partner with a wide range of care organisations. Reach out." with "Reach out" underlined.

## The training residency

White field. Eyebrow "The Lantern Residency", serif headline "Agents trained like clinicians, on millions of simulated visits." and a paragraph explaining supervised training before any live contact. A tabbed interface with three numbered tabs — 01 Simulated patients, 02 Practice scenarios, 03 Supervised evaluation — presented as a left rail on desktop and a horizontal scroll row on mobile. The active tab shows a panel with a heading, two sentences of copy, a text link "Explore the platform →", and a placeholder box labelled "Placeholder — simulated patient population". Beside the tabs, an inline SVG line diagram of nodes and connecting paths draws itself stroke by stroke when scrolled into view (see §8A); node labels are tiny mono text such as "intake", "triage", "follow-up". One panel may use the moss green fill and one the lavender fill as quiet categorical colour, with white or ink text respectively.

## Security and integration strip

A compact band, cream fill, two columns: left, serif headline "Enterprise-grade security, plain-language integration." with copy noting independent assessment and connections to record systems; right, a row of five badge tiles (white, 12px radius, hairline border) with invented labels: "Lantern Trust A", "SOC-style Type II", "Health Privacy Ready", "Regional Privacy Aligned", "Global Privacy Aligned". Below the badges, small mono text lists fictional integration categories: "Records · Scheduling · Messaging · Billing". No real certification marks or vendor names anywhere.

## Care-model workflow

Deep teal-blue act, white text, rounded shells. Eyebrow "AI built for your care model", serif headline "Custom agents for your patients and your workflows." Four steps in a row (stacked on mobile), each with a mono number and label — 01 Define, 02 Train, 03 Deploy, 04 Optimise — a short paragraph, and a hairline top border; the first step is expanded by default and clicking a step expands it while collapsing the others, with the active step's number in terracotta. Each step carries the same quiet link "Explore the platform →". A placeholder box labelled "Placeholder — workflow builder canvas" sits under the steps, full width, dark panel with thin guide lines.

## Metrics band

White field, mono eyebrow "Rigorously validated. Safely scalable." Three metrics in large serif with sans labels: "0 min median first response", "100% pass rate on clinical safety checks", "97% of conversations need no human escalation". Hairlines separate the columns. A short paragraph underneath explains human oversight and audit trails in plain language, ending with a text link "How oversight works →".

## Partnership and backing

Two-column section: left, serif headline "A partnership focused on time-to-value." and copy promising a first launch in as little as six weeks, with the vendor team handling integration complexity; right, a placeholder box labelled "Placeholder — joint planning session". Beneath, a mono label "Backed by" and a quiet row of fictional backer wordmarks as text placeholders, greyed, evenly spaced. Keep this section airy; it is the calmest act on the page.

## Compliance badges and insights

First a white section: serif headline "Security for critical operations.", the five badge tiles from the security strip repeated larger in a row, and a text link "Explore security →". Then an insights section on cream: headline "Latest thinking from the team." with a link "Explore insights →" at right, and three article cards (white, 20px radius) each with a placeholder image box labelled "Placeholder — article cover", a mono category-and-date line, a serif card title, and two lines of summary. Invented titles, for example "What supervised agents learned from a winter of follow-up calls", "Bringing agent evidence into the data you already govern", and "Why our new president joined Lantern". Cards lift slightly and deepen their shadow on hover; the lift timing is not recorded.

## Closing call to action and footer

Terracotta or deep teal-blue closing act with rounded top shell. Large serif headline in white: "Reliable agent infrastructure for care." One white pill button with ink text, "Book a demo", and a secondary underlined link "View system status". A faint oversized lantern glyph placeholder watermark sits behind the text at low opacity. Keep the act short — headline, button, breathing room — so it reads as a full stop before the footer.


Deep teal-blue field, white text. Top row: wordmark and the line "Trusted agent infrastructure for care." plus a "View system status" link with a small green-dot-style marker drawn in the moss colour. Below, six link columns with mono uppercase headings — Platform, Solutions, Partners, Organisations, Specialties, Company — each with four to eight small sans links (invented labels such as Proactive outreach, Scheduling and reminders, Intake and triage, Between-visit support, Medication check-ins, Referral handling). A legal row at the bottom: "© 2026 Lantern Care. All rights reserved." with Privacy, Terms, and Security links. Footer links fade to full white on hover from a muted white.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Timings below are the measured ones; anything else is marked not recorded.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero copy block | Fade and rise in, two staggered beats | 600ms | cubic-bezier(0.4, 0, 0.2, 1), delays 100ms and 300ms |
| Page load | Announcement bar link | Opacity settle on load and hover | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll into view | Section headings, cards, stat blocks | Opacity fade-in | 800ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll into view | Secondary copy and list items | Opacity fade-in, staggered | 600ms | ease, delays stepping roughly 200–800ms |
| Scroll into view | Small labels and badges | Opacity fade-in | 500ms | ease |
| Scroll into view | Residency line diagram paths | Stroke dash-offset line drawing, many paths staggered | 1100ms | cubic-bezier(0.4, 0, 0.2, 1), delays roughly 1060–1570ms |
| Scroll into view | Diagram node labels | Opacity fade-in with the drawing | 600ms | ease, staggered |
| Continuous | Logo marquee track | Linear horizontal loop, pauses on hover | 40000ms | linear, infinite |
| Continuous | Hero orbiting dot markers | Slow circular drift around guide ring | 9700ms | linear, delay 300ms |
| Hover | Navigation links | Colour shift | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Pill buttons | Background and border colour shift, slight press scale | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Nav dropdown chevrons | Rotate to open state | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Nav dropdown panels | Fade and settle in | 140–300ms | cubic-bezier(0.4, 0, 0.2, 1) and ease-out variants |
| Click | Mobile menu panel | Slide/fade open | 300ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Click | Organisation selector rows | Active fill swap | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Auto-rotate | Testimonial quote swap | Cross-fade between quotes | not recorded | not recorded |
| Auto-rotate | Testimonial progress fill | Thin bar/dot fill | not recorded | not recorded |
| Scroll into view | Statistic count-up | Number animation | not recorded | not recorded |
| Hover | Insight cards | Lift and shadow deepen | not recorded | not recorded |

## Responsive

Breakpoints follow the measured set: 640px, 768px, 1024px, 1280px, 1440px, and 1536px, with the main layout switch at 1024px. Below 1024px the navigation collapses to wordmark, demo pill, and Menu button; the hero stacks copy above media; organisation rows become full-width stacked cards; residency tabs become a horizontal scroll row above their panel; workflow steps stack vertically; metrics and statistics become single-column with hairline separators; footer columns wrap to two per row, then one. Section shells keep their 24px radius and slight overlap at every width, and horizontal page padding shrinks on small screens while vertical section padding stays generous. The marquee keeps looping at mobile width. Verified at desktop 1440×900 and mobile 390×844; intermediate widths between those points were not separately verified, so use fluid type and container widths rather than fixed pixel layouts.

## What does not exist

No pricing table, no sign-up form, no login, no live chat, no cookie or consent banner, no newsletter modal, no search, no blog index beyond the three insight cards, no real customer logos, no real certification marks, and no photography — every visual is a labelled placeholder or simple line work. There is no dark-mode toggle; the dark acts are fixed sections. Dropdowns and tabs are the only disclosure widgets, and the testimonial carousel has no drag/swipe requirement.

## Build

Build one self-contained page with semantic landmarks: header with announcement bar and nav, main with one section per act above, footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; tints via opacity. Implement reveals with an intersection observer adding a visible class, the marquee with a duplicated track translating −50% linearly, the residency diagram as inline SVG paths animated with stroke-dashoffset, tabs and selector rows as buttons with aria-selected, dropdowns as buttons with aria-expanded closing on outside click and Escape, and the testimonial carousel with buttons plus auto-rotate that pauses on hover or focus. All placeholder boxes show their label in small mono text centred on a cream or dark panel with a dashed hairline border. Keep copy exactly as invented above; do not add real names, real statistics, or extra sections.

## Verify

Check at 1440×900 and 390×844: announcement bar, sticky nav, and mobile menu all work; hero copy animates in two beats; marquee loops seamlessly and pauses on hover; statistics, testimonials, selector, tabs, workflow steps, badges, insight cards, closing act, and footer all render in order with rounded overlapping shells; only the seven palette colours appear; every media area is a labelled placeholder; no cookie banner or modal appears; keyboard focus is visible on links, buttons, tabs, and dropdowns; with reduced motion enabled, all content is visible immediately with no looping or drawing animation; and no real brand, person, marketplace, or certification name appears anywhere on the page.
