---
title: Northloop
sourceUrl: https://edra.ai/
siteType: SaaS & Dashboard
author: tole
tags: ai platform, knowledge ops, automation, landing page, marquee
---

# Northloop — Knowledge Operations Platform

## Role

You are a senior front-end engineer building a faithful, self-contained replica of a marketing homepage for a fictional enterprise AI company called Northloop. Northloop sells a knowledge-operations platform: it reads a company's existing tickets, logs, and messages, reverse-engineers how the business actually runs, turns that into a library of human-readable executable playbooks, and lets AI agents run those playbooks inside the tools the company already uses. Your job is to reproduce the layout, visual character, section order, copy structure, and motion behaviour described below as closely as possible, using only the fictional brand, people, companies, and copy supplied in this specification. Do not invent additional pages, do not add a pricing table, do not add a sign-up form, and do not reproduce any real company's name, logo, or wording.

## Goal

Produce one long, calm, editorial marketing page on a warm beige ground. The page should feel like a printed operations manual crossed with a modern software site: small mono labels, generous whitespace, hairline rules, soft olive-black text, one pale lemon highlight colour used sparingly, and slow, confident motion. A visitor should understand, within the first screen, that the product learns how a business operates and then automates it, and should be led down through a three-step platform explanation, customer proof, and a one-week pilot call to action before a large footer closes the page.

## Rules

- Use only the fictional copy in this specification. Every company, customer, investor, city, and email address named here is fictional.
- Colours: use only the seven measured hex values listed in §1. Do not introduce additional hex colours anywhere, including shadows, borders, and hover states; derive tints with opacity of those colours if needed.
- Type: describe and implement type by character only — a neutral grotesque sans for UI and body, a quiet book serif for large display lines, and a mono for labels and eyebrows. Do not load or name any proprietary typeface.
- Media: every photograph, logo, illustration, and product screenshot is a labelled placeholder box with a short caption inside it, for example "[Placeholder: agent playbook panel]". Never hot-link real imagery and never draw fake customer logos as if they were real brands; customer and investor names appear as plain text wordmarks in the marquee and tiles.
- Links and emails use the `.example` suffix only, for example `hello@northloop.example` and `https://northloop.example/customers`. Never use a real domain.
- Do not build a cookie banner, consent dialog, chat widget, newsletter popup, or exit-intent overlay. None of those exist in this replica.
- Motion timings must match §8A exactly where a millisecond value is given. Where §8A says "not recorded", use a restrained default and do not claim a measured value.
- Respect `prefers-reduced-motion`: stop both marquees, remove scroll reveals, and show all content in its final state.
- The page must work with JavaScript disabled for reading: all copy visible, marquees replaced by a static wrapped row, tabs showing the first panel.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as follows:

- Warm paper beige `#f2f3eb` — the dominant page background; most sections sit directly on it.
- Near-white warm paper `#fffff9` — raised cards, the header surface when scrolled, and text on dark panels.
- Olive black `#363726` — primary text, headings, dark footer panel, and primary buttons.
- Pale lemon `#fff781` — the single accent: highlight swipes behind key hero words, the pilot call-to-action panel, active tab markers, and small arrow pills. Never use it for body text.
- Sage grey-green `#85867a` — secondary text, captions, inactive tab labels, and hairline-adjacent meta copy.
- Middle beige `#e1e2da` — card fills on the beige ground, tile backgrounds, and divider bands.
- Pale sage `#abaca2` — borders, disabled states, placeholder-box outlines, and the faintest meta text.

Type character: a neutral grotesque sans carries navigation, buttons, card titles, and body copy; a low-contrast book serif carries the largest display lines and pull quotes, giving the page its manual-like calm; a mono at label size carries eyebrows, section numbers, and footer group headings, always uppercase with wide letter-spacing. Measured type scale to approximate: base text 16–18px depending on viewport width, labels 12–13.5px, lead paragraphs about 18–21px, card titles about 22–25px, section headings about 35–40px, hero display about 35–40px with tight leading (the hero is deliberately not oversized — it reads like a chapter opening, not a billboard). Corner radius is restrained: cards about 8px, small controls 4–6px, pills fully rounded. Shadows are almost absent; separation comes from hairline borders in pale sage and from beige-on-beige tonal steps.

## §2 Header and navigation

A slim fixed header sits over the beige ground. Left: the wordmark "Northloop" in the sans at label-plus size, preceded by a small square placeholder mark. Centre or right on desktop: four quiet text links — "Customer stories", "Blog", "News", "Join our team" — in olive black at base size, with a sage hover fade. Far right: a pill button "Get in touch" in olive black with near-white text. A hamburger toggle is present at all widths in the reference behaviour: activating it opens a full-height menu panel (near-white surface) containing the same four links in large serif, plus three footer-style groups inside the panel — "Connect" with text links "LinkedIn" and "X", "Locations" with "Harbour City" and "Northgate", and a repeated "Get in touch" pill — and a close button in the top corner. The panel slides/fades in; its exact duration is not recorded, so keep it under 400ms and ease-out. On mobile the inline links disappear and only wordmark, pill (optional), and toggle remain. The header gains a near-white background and a hairline bottom border once the page is scrolled; that transition timing is not recorded.

## §3 Hero

The hero opens with a small mono eyebrow row: "Introducing" followed by a lemon-highlighted product label "ProcessOps" — treat the highlight as a pale lemon swipe behind the word, slightly rotated or hand-placed in feel, not a solid button. Below, the serif display headline in two sentences: "Northloop learns how your business operates. Then automates it." Set at the hero size from §1, olive black, max width roughly two-thirds of the container, with the second sentence allowed to sit on its own line. Under it, a lead paragraph in sans, sage-to-olive: "Your AI is only as good as the instructions you give it. Northloop turns data you already have into knowledge AI can execute." Then a primary pill button "Book a demo" in olive black, and beside or beneath it a secondary text link "Get my Knowledge Gap Report" with a small arrow. To the right on desktop (below on mobile) sits a large labelled placeholder panel, "[Placeholder: executable playbook library interface]", on a middle-beige card with 8px radius and a hairline border; inside the placeholder, suggest rows of playbook entries with small status dots using only palette colours. Hero elements reveal on load with the 400ms spring-like ease described in §8A, staggered by roughly 100ms per element; the exact stagger is a JS-literal approximation, so keep it subtle. There is no hero video, no gradient mesh, and no floating 3D object.

## §4 Backed-by and trusted-by marquee

Directly under the hero, a quiet proof band. A small mono label "backed by" precedes a row of fictional investor wordmarks as plain text: "Meridian Ventures", "Northgate Capital", "A* Partners", "Harbour Equity". Then a second label "Trusted by" precedes the main customer marquee: a horizontally scrolling track of fictional customer wordmarks — "Helpdeskly", "Ticketline", "Harbour Estates", "Marlow & Finch", "Northwind Retail", "Civicworks" — duplicated once so the loop is seamless, translating to -50% over 32000ms, linear, infinite. Wordmarks are olive black at card-title size, evenly spaced, vertically centred, on the beige ground with hairline rules above and below the band. On mobile an additional logo track scrolls the same way over 28000ms linear infinite. The marquee does not pause on hover in the recorded behaviour; do not add controls. With reduced motion, show one static wrapped row.

## §5 Platform — how it works

Section eyebrow in mono: "Platform". Serif heading: "How Northloop works". Lead paragraph: "Northloop automatically learns your processes from existing systems and turns them into executable knowledge. AI agents can then execute those processes reliably and transparently." Below, a three-step interactive tab system. The three tabs, in order, are "Discovery", "Automation", and "Learning". Each tab is a row or card with a mono step number, the tab title in sans at card size, and — for the active tab — an expanded body and a lemon marker. Only one panel is open at a time; switching tabs animates the panel height/opacity and the tab background over about 400ms with the spring-like ease, and inactive tab labels sit in sage. Panel contents:

1. Discovery — heading "Zero-setup discovery". Body: "Northloop reads your tickets, logs, and messages to reverse-engineer how your business actually runs, and organises it in a library of executable knowledge. You get instant visibility without any interviews or workshops." Accompanying placeholder: "[Placeholder: source systems feeding a knowledge library]".
2. Automation — heading "Transparent AI automation". Body: "Northloop deploys auditable agents that follow your specific processes to work directly inside your existing systems. Every rule is traceable and every decision is auditable, so you know exactly why your agents do what they do." Followed by a second paragraph: "Unlike black-box solutions, Northloop produces human-readable playbooks. Review, edit, and own every rule that powers your automation — then deploy agents directly in your existing platforms." Placeholder: "[Placeholder: human-readable playbook with audit trail]".
3. Learning — heading "Continuous learning". Body: "Northloop detects inconsistencies, process changes, and knowledge gaps, updating your knowledge library automatically as your company evolves, so your AI agents always run on knowledge that is up to date." Placeholder: "[Placeholder: knowledge-gap report with flagged changes]".

On desktop the tabs sit in a left column with the active panel's placeholder to the right; on mobile they stack as an accordion. Auto-advance between tabs was not recorded; do not auto-advance. Keyboard: tabs are real buttons, arrow keys move between them, focus ring in olive black.

## §6 Customer stories

Eyebrow: "Customer stories". Serif heading, broken across lines with individual words emphasised: "Industry leaders use Northloop". Lead paragraph: "Northloop automates IT service management, technical support, and more, with AI agents grounded in how these teams actually operate. We automate on top of the most common source systems, including helpdesk, ticketing, CRM, and email platforms, or existing AI implementations." A text link "See more" with an arrow follows. Below, two large story cards side by side on desktop, stacked on mobile, each a near-white or middle-beige card with 8px radius, a mono category label, a serif quote-style headline, and a placeholder image area:

- Category "Technical support". Headline: "Helpdeskly's AI assistant runs on Northloop-managed knowledge." Placeholder: "[Placeholder: support team workspace]".
- Category "IT service management". Headline: "Northwind Retail's IT knowledge-base coverage expanded from 30% to 90%." Placeholder: "[Placeholder: knowledge coverage chart, 30% to 90%]".

Cards lift very slightly or deepen their border on hover; the hover timing is not recorded, so use a 250ms ease colour/border transition consistent with §8A. Whole cards are links to `https://northloop.example/customers`.

## §7 One-week pilot call to action

A full-width pale lemon panel with 8px-or-larger radius inset from the page edges. Mono eyebrow: "Zero-setup pilot". Serif heading, set large with words stacked for rhythm: "See your processes in one week". Body: "Get started with a cut of your data. In one week, we'll show you a clear view of your processes, ready for AI agents." Primary pill button "Book a demo" in olive black with near-white text, and beside it the email address as a text link, `hello@northloop.example`, with a small diagonal arrow glyph. Text on the lemon panel is olive black throughout; secondary text may use sage only if contrast remains readable, otherwise keep olive. This is the loudest moment on the page — everything before it is beige and quiet — so do not add additional accent panels elsewhere.

## §8 Closing statement and footer

Above the footer, a large serif closing statement on beige: "Capture your expert knowledge. Scale it everywhere." Set at heading size or slightly larger, two lines, olive black, generous space above and below. The footer itself is an olive-black panel with near-white text. Top row: the "Northloop" wordmark large in serif or sans, and link columns — "Home", "Customers", "Blog", "News", "Careers", "Contact" — plus a "Get in touch" pill in near-white with olive text and a "Support" link. Two meta groups repeat the menu-panel groups: "Connect" with "LinkedIn" and "X" text links, and "Locations" with "Harbour City" and "Northgate". Bottom row, small sage-on-olive text: "© 2026 Northloop Labs" on the left and "Privacy Policy" on the right. Footer link hovers fade colour over about 250ms ease. No newsletter field, no social icon glyphs — text links only.

## §8A Motion Table

Motion was reconciled from rendered capture first, then measured stylesheet values, then script literals. Both desktop and mobile viewports were captured with scrolling, hovering, and menu toggling; genuine started animation events numbered in the low hundreds per viewport, dominated by 400ms web animations. Consent-banner artefacts were excluded from all counts and are not replicated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Customer wordmark marquee track | Translate X to -50%, seamless loop | 32000ms, infinite | linear |
| Page load (mobile) | Logo track | Translate X to -50% (minus a few px), seamless loop | 28000ms, infinite | linear |
| Page load | Hero eyebrow, headline, lead, buttons | Fade and rise into place, staggered | 400ms each | spring-like ease-out (sampled linear curve approximating a soft overshoot-free spring) |
| Scroll into view | Section eyebrows, headings, lead paragraphs, cards | Fade and rise | 400ms | spring-like ease-out |
| Scroll into view | Step tabs and step cards | Background, marker, and body reveal as the platform section enters | 400ms | spring-like ease-out |
| Click | Platform tab (Discovery / Automation / Learning) | Active panel expands, previous collapses, tab colours swap | 400ms | spring-like ease-out |
| Hover | Nav links, footer links, text links | Colour fade toward sage or near-white | 250ms | ease |
| Hover | Buttons and story cards | Background / border colour change | 250ms | ease |
| Click | Menu toggle and close button | Full-height menu panel opens and closes | not recorded | ease-out (keep under 400ms) |
| Scroll | Header surface | Beige transparent to near-white with hairline border | not recorded | ease |
| Load / scroll | Secondary reveals (story cards, pilot panel, closing statement) | Fade and rise, some slower than the standard reveal | 450–600ms | spring-like ease-out |
| Idle | Decorative swing element (stylesheet only, not observed running) | Rotate 6deg to -6deg to -4deg | 1600ms | cubic-bezier(0.3, 0.7, 0.3, 1) |

Notes: the dominant recorded duration is 400ms for script-driven reveals; 250ms ease is the standard colour-transition; a small number of 200ms, 450ms, and 600ms events were also recorded and are folded into the rows above. Script literals corroborate short durations in the 180–450ms range with ease curves close to cubic-bezier(0.16, 1, 0.3, 1) and small 100–200ms delays for stagger. Anything not listed here — parallax, cursor followers, page transitions, tab auto-advance, marquee pause-on-hover — was not recorded and must not be added.

## Responsive

Two viewports were captured: desktop at 1440×900 and mobile at 390×844; intermediate widths were not directly observed, so the breakpoints below are inferred from the measured stylesheet scale steps and must be treated as approximate. The type scale steps at several widths (base text moving between 14px, 16px, 17px, and 18px; hero between roughly 22px and 40px), with layout breakpoints in the 640px, 810px, 1024px, and 1200px neighbourhoods. Behaviour to implement: below roughly 810px, inline nav links hide behind the toggle, the hero placeholder stacks under the copy, platform tabs become a stacked accordion, story cards stack full-width, and the footer columns wrap into two columns then one. The marquee runs at both widths (32000ms customer track everywhere; the 28000ms logo track was recorded on mobile). Page height was roughly 7774px on desktop and 5018px on mobile in capture, reflecting stacked content rather than removed content — nothing is hidden on mobile except inline nav links. Container padding is generous on desktop and tightens to about 20px on mobile; the lemon pilot panel keeps its inset and radius at all widths.

## What does not exist

- No cookie or consent banner, dialog, or preferences widget of any kind.
- No pricing section, pricing table, or plan comparison.
- No sign-up form, login form, or email capture field anywhere, including the footer.
- No product dashboard screenshot with real data — placeholders only.
- No video, autoplay media, sound, or background animation beyond the two marquees.
- No chat widget, support bubble, or notification toast.
- No blog article grid on the homepage; Blog and News are nav links only.
- No testimonials carousel; customer proof is the marquee plus two static story cards.
- No dark-mode toggle; the olive footer is the only dark surface.
- No gradients, glassmorphism, or drop-shadow-heavy cards.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script for menu, tabs, and scroll reveals). Structure: header with menu panel, main containing hero, proof marquee band, platform tabs, customer stories, pilot panel, and closing statement, then the footer. Use CSS custom properties for the seven palette colours and the type scale; step the type scale with media queries near 640px, 810px, 1024px, and 1200px. Implement reveals with IntersectionObserver adding a class that transitions opacity and translateY over 400ms with a spring-like ease-out curve such as cubic-bezier(0.16, 1, 0.3, 1); elements start visible if JavaScript is absent or reduced motion is preferred. Marquees: duplicate the track content once, animate translateX to -50% at 32000ms linear infinite (28000ms for the mobile logo track), and mark the duplicate aria-hidden. Tabs: buttons with aria-selected, panels with role tabpanel, only one open, 400ms height/opacity transition. Menu: toggle button with aria-expanded, panel traps focus while open, Escape closes. All links point to `https://northloop.example/...` paths and the single email is `hello@northloop.example`. Placeholder boxes are middle-beige with a dashed or hairline pale-sage border, centred mono caption text in sage, and a fixed aspect ratio per placement.

## Verify

- Header frontmatter matches the required shape and the slug is unique.
- Exactly seven distinct hex colours appear in the implementation, all from §1.
- No real brand, customer, investor, or domain name appears anywhere; only fictional names and `.example` addresses.
- Marquee loops seamlessly at 32000ms (and 28000ms on mobile) with no visible jump and no pause control.
- Hero, section, tab, and card reveals run at 400ms; link and button colour hovers at 250ms ease; no invented millisecond values elsewhere.
- Tabs switch by click and keyboard, one panel open at a time, no auto-advance.
- Menu opens and closes at desktop and mobile widths, Escape closes it, focus is managed.
- At 390px wide nothing overlaps, the pilot panel text remains readable on lemon, and story cards stack.
- With reduced motion, marquees are static and all content is visible without animation.
- With JavaScript disabled, all copy is readable and the first tab panel shows.
- No cookie banner, form, video, chat widget, or pricing content exists on the page.
