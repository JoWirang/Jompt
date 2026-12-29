---
title: Fieldnote Systems Practice
sourceUrl: https://www.insight-studios.co
siteType: Agency & Studio
author: tole
tags: service-design, product-strategy, editorial, serif, consultancy
---

# Fieldnote Systems Practice

## Role

You are a front-end developer building a one-page marketing site for Fieldnote, a fictional research, product-strategy, service-design and user-experience practice that helps large organisations simplify complicated products, services, workflows and decisions. The page is a calm, editorial, text-led consultancy homepage — not a dashboard, not a portfolio grid, and not a pricing page. In order it contains: a slim fixed top bar; a large serif hero statement with two calls to action over a faint systems-diagram backdrop and concentric orbit rings; a six-item "when complexity gets in the way" problem grid; a five-row numbered services list; a five-tile industries grid plus a sixth text tile; a four-item principles grid; a four-step approach timeline; three engagement-model cards; a previous-experience logo strip using generic fictional wordmarks; a deep-green closing call to action; and a quiet footer. That is the whole page.

The tone is plain-spoken, senior and unhurried. Short declarative headlines, evidence-first reasoning, no hype, no statistics band, no testimonials, no client case-study cards, no newsletter form, no chat widget, and no blog index. Every visual is drawn with CSS or inline SVG linework — orbit rings, a faint node-and-line systems diagram, small line icons, hairline rules — never a photograph, screenshot, embedded media, or a real third-party logo. Contact links point to a placeholder address such as hello@fieldnote.example.

## Goal

One self-contained page on a warm cream ground with warm near-black ink, deep green as the single structural accent, a muted clay used only in hairline decoration, and soft cream bands alternating with the lighter ground to separate chapters. Headlines are a light, tight-tracked editorial serif; body and interface text are a humanist sans with relaxed leading. Layout sits in a centred reading column of about 1200px with generous vertical padding, hairline rules instead of shadows, and almost-square corners. Motion is quiet and functional: a short fade-and-rise on load, scroll-triggered fade-and-rise reveals, hairline rules that draw themselves from the left, and small hover colour and icon shifts. Nothing bounces, spins decoratively, parallaxes, marquees, or auto-plays. Where a duration is not recorded in §8A, do not invent one; the element simply rests settled. Load nothing external and play no audio.

## Rules

- Fictional brand and copy throughout; no real company, client, or product names anywhere.
- No cookie or consent banner, popup, modal, or overlay of any kind.
- No photographs, screenshots, stock imagery, or real logos; linework and generic fictional wordmarks only.
- Keep the section order and counts exactly as specified; do not add pricing, testimonials, statistics, FAQs, or forms to this page.
- Respect `prefers-reduced-motion`: disable the rule-draw animation and smooth scrolling, and show revealed content settled.
- All links are in-page anchors or placeholder `.example` addresses; nothing navigates to a real service.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Warm cream ground: #f7f6f2
- Warm near-black ink: #1f201e
- Deep green primary (eyebrows, numbers, closing band): #29473e
- Soft cream band / surface: #eeece7
- Near-white card fill: #fbfbf9
- Muted clay (orbit-ring hairline only): #b27657
- Muted warm-grey secondary text: #5f635f

Borders are a pale warm hairline a few steps darker than the ground; do not introduce further hues. The closing band inverts to the deep green with cream text and a paler muted-cream secondary tone.

Type: headlines in an editorial serif similar to Newsreader (Georgia fallback), weight 400, letter-spacing about -0.015em, balanced wrapping; hero headline roughly 36px on small screens rising to about 60px on desktop, line-height about 1.05. Section headlines about 30px rising to about 44px, line-height about 1.1. Body and UI in a humanist sans similar to IBM Plex Sans (system-ui fallback), 16–18px, relaxed leading, secondary paragraphs in the muted grey. Eyebrow labels are 12px sans, medium weight, uppercase, letter-spacing about 0.16em, in deep green. Corner radius is nearly square (about 4px on buttons, slightly less on cards).

## §2 Top bar

Fixed to the top, full width, cream ground. At rest its bottom border is transparent; once the page scrolls more than a few pixels (or the mobile menu opens) it gains a hairline bottom border, a slightly translucent cream fill, and a backdrop blur. Inside the 1200px column with about 24px side padding (40px on desktop) and 16px vertical padding: a fictional wordmark image-height about 32px (36px desktop) on the left; on desktop a right-aligned row of four small text links — Services, Industries, Case Studies, About — in muted grey turning to ink on hover, followed by an outlined "Start a conversation" button (ink border, small radius) that fills with ink and switches to cream text on hover. On mobile only the wordmark and a hamburger toggle show; opening it reveals a vertical stack of the four links plus Contact below the bar.

## §3 Hero

Light cream section, top padding about 128px (160px desktop) to clear the fixed bar, bottom padding about 64px (96px desktop), hairline bottom border, overflow hidden. Two decorative layers sit behind the text, both pointer-transparent: concentric orbit rings — a roughly 448px circle pushed off the top-right corner, clay hairline, with two smaller deep-green hairline circles inset inside it; and a faint systems diagram (nodes, connecting lines, small labels drawn as inline SVG) occupying the right side at about 20% opacity on desktop and about 11% on mobile, sliding further off-canvas on small screens. Foreground content is capped at about 768px: a serif headline along the lines of "We make tangled systems simpler.", a muted 18px paragraph explaining that the practice helps organisations simplify complex products, services, workflows and decisions, then two buttons in a wrapping row — a filled deep-green primary "Start a conversation" and an outlined secondary "Explore our services". On load the whole block fades in while rising about 10px (see §8A).

## §4 Problem grid

Soft cream band. Eyebrow "When complexity gets in the way", serif headline "Complex problems rarely start with the interface.", and two muted paragraphs arguing that a confusing experience usually comes from an unclear process, fragmented service, competing requirements, or poor understanding of user need, and that the practice helps teams step back before jumping to a solution. Below, a grid of six items — one column on mobile, two from small screens, three on large — with wide column gaps and larger row gaps. Each item has a hairline top rule that draws in from the left, a small line icon, a 20px serif title, and a muted paragraph. The six fictionalised topics: fragmented experiences across teams and tools; workflows accumulated with unnecessary steps and cognitive load; unclear product direction needing evidence; difficult decisions with complicated information and tradeoffs; modernising an existing service without losing the people who depend on it; and new technology that only creates value when it fits how people actually work. On hover each icon lifts about 4px.

## §5 Services list

Light band. Eyebrow "What we do", headline "We clarify the problem before designing what comes next." Below, five full-width rows separated by hairlines (top border on the list, bottom border on each row), each row a 12-column grid on desktop: a small line icon in column 1, a deep-green number (01–05) above a 24px serif title in columns 2–5, and a muted paragraph in columns 6–12. The five services, in order: Research & Discovery; Product Strategy; Service Design; Product & Experience Design; Workflow & Decision Design — each with one sentence describing its purpose, from understanding people and constraints before deciding what to build, through designing around the whole service rather than one interface, to simplifying the systems people rely on for complex work and important decisions. On hover each row's icon shifts about 4px right. An outlined "Explore our services" button sits below the list.

## §6 Industries grid

Soft band. Eyebrow "Where we work", headline "We work in environments where complexity matters.", one muted paragraph about people, systems, information and consequential decisions. Below, a hairline-gapped tile grid — one column mobile, two on medium, three on large — where the gaps themselves form the grid lines over a border-coloured backing, each tile near-white with about 32px padding. Five linked tiles (healthcare; financial services and insurance; professional services; risk, cybersecurity and compliance; complex B2B technology), each with a small line icon, a 20px serif title, and a small muted paragraph; on hover the tile fill shifts toward the cream ground, the title turns deep green, and the icon lifts about 4px. A sixth tile holds only a short paragraph about working selectively with mission-driven organisations and an underlined deep-green "All industries" link pinned toward the bottom.

## §7 Principles, approach, engagement, experience

Principles (light band): eyebrow "Why Fieldnote", headline "We look beyond the screen to understand the broader system.", two muted paragraphs, then four items in a two-column grid, each with a drawing hairline top rule, small icon, 20px serif title and muted paragraph: start with the problem; design the whole experience; make complexity understandable; build with evidence. A closing muted paragraph notes the practice is technology-agnostic — the answer may be a redesigned workflow, a better interface, automation, or removing technology altogether.

Approach (soft band): eyebrow "Our approach", headline "We understand the problem before we build.", a short paragraph that the process adapts rather than forcing one methodology, then an ordered four-step timeline — one column mobile, four on desktop — each step with a hairline across the top, a small hollow circle marker (deep-green ring, cream centre) sitting on the line at the left, a deep-green number, a 24px serif title and muted paragraph: Understand, Frame, Explore, Validate.

Engagement (light band): eyebrow "How we work", headline "We provide flexible support for complex challenges.", then three equal cards (stacked on mobile) with near-white fill, hairline border, near-square corners and about 32px padding: Focused Project (with a short bulleted example list using clay middot markers), Embedded Partner, and Strategic Sprint.

Experience (soft band): eyebrow "Experience", headline "We bring experience across complex industries.", two muted paragraphs about more than a decade across research, strategy, healthcare, enterprise technology and emerging products, then a drawing hairline rule, a small uppercase muted label "Previous professional experience", and a wrapping row of six generic fictional wordmarks in ink at about 75% opacity, heights varying roughly 24–40px, spread across the column. Invent neutral wordmarks; never reproduce a real organisation's name or logo.

## §8 Closing call to action and footer

Closing band in deep green, inverted cream text, overflow hidden, with a faint blueprint grid overlay (40px squares, cream hairlines at about 9% opacity) masked to fade in from the left so it is strongest on the right. A 12-column grid on desktop: eight columns hold a 30–48px serif headline "Have a problem worth untangling?" and a muted-cream paragraph saying visitors need not arrive with a perfectly defined project; four columns hold a right-aligned cream button with ink text, "Start a conversation" plus a small arrow icon, darkening slightly on hover. Footer on the soft cream band with a hairline top border: wordmark left, five small links right (Services, Industries, Case Studies, About, Contact), then a final hairline-separated row of small muted text with a fictional copyright line and a hello@fieldnote.example contact link.

## §8A Motion Table

Evidence order: CDP capture first, then the site's own linked CSS, then JS literals, then live observation. Unobserved motion is "not recorded"; no duration below is invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero text block | Opacity 0→1, rise about 10px | 500ms | ease-out | CDP WebAnimation 500ms; JS literal duration 0.5s |
| Page load / reveal | Section header and grid blocks | Opacity 0→1, rise about 12px, once, starting slightly before entering view | 500ms | ease-out | CDP WebAnimation 500ms on a reveal block; JS while-in-view literal 0.5s easeOut |
| Reveal stagger | Problem-grid items | Same reveal, delayed per item index | 500ms, delay 40ms × index | ease-out | JS literal delay index × 0.04s |
| Reveal stagger | Approach steps | Same reveal, delayed per step index | 500ms, delay 50ms × index | ease-out | JS literal delay index × 0.05s |
| Reveal | Hairline top rules on ruled items | ScaleX 0→1, transform-origin left | 800ms | ease-out | CDP CSSAnimation rule-draw 800ms (11 instances desktop and mobile); CSS animation 0.8s ease-out both |
| Hover | Nav and footer text links | Colour muted grey → ink | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Own CSS transition-colors 150ms |
| Scroll past a few px | Fixed top bar | Background, backdrop blur and border colour change | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Own CSS transition-colors 150ms; JS scroll threshold |
| Hover | Outlined and filled buttons, industry tiles and titles | Background / text colour change | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Own CSS transition-colors 150ms |
| Hover | Problem and industry icons | Translate up about 4px | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | JS hover classes with CSS transition-transform 150ms |
| Hover | Service-row icons | Translate right about 4px | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | JS hover classes with CSS transition-transform 150ms |
| Mobile menu toggle | Menu panel open/close | Panel appears/disappears | not recorded | not recorded | No measured animation |
| Ambient / looping | Orbit rings, systems diagram, blueprint grid | Static decoration | not recorded | not recorded | No animation observed; do not animate |

## Responsive

Breakpoints follow the measured set: small about 640px, medium about 768px, large about 1024px, extra-large about 1400px. Below medium: the top bar collapses to wordmark plus hamburger with a stacked menu; hero top padding shrinks and the systems diagram drops to about 11% opacity pushed off the right edge; section padding is about 80px vertical and 24px horizontal (112px / 40px on desktop); problem grid is one then two columns; service rows stack icon, number/title, paragraph; industries stack then pair; principles, approach and engagement cards stack to one column; the closing band stacks headline above a left-aligned button; the footer stacks wordmark above wrapping links. Headline sizes step down as specified in §1. Nothing is hidden on mobile except the desktop nav row; no content is desktop-only.

## What does not exist

No cookie or consent banner, popup, modal, toast, or chat widget. No photographs, hero video, carousel, marquee, parallax, cursor follower, preloader, or page-transition overlay. No pricing table, statistics band, testimonial, star rating, client-logo marquee (the experience strip is static fictional wordmarks), blog or news index, newsletter signup, search, account or login, shopping cart, or form on this page. No accordion or FAQ, no tabs, no filterable grid, and no dark-mode toggle. Do not add any of these.

## Build

Build one self-contained page (single HTML file with inline CSS and JS, or a small component app) using only the palette and type in §1, the section order in §2–§8, and the motion in §8A. Draw the orbit rings, systems diagram, blueprint grid, icons and wordmarks with CSS and inline SVG. Implement reveals with an intersection observer firing once per block, the rule-draw as a scaleX keyframe on the ruled items' top hairline, and the top-bar state from scroll position. Honour `prefers-reduced-motion`. Keep all copy fictional, all links anchored or `.example`, and load no external fonts, scripts, images, or trackers.

## Verify

Check at 1440×900 and 390×844: hero headline, paragraph and both buttons visible without overlap from the orbit rings or diagram; top bar gains its border and blur after scrolling and the mobile menu opens and closes; all six problem items, five service rows, five industry tiles plus text tile, four principles, four approach steps, three engagement cards, six wordmarks, closing band and footer present in order; reveals and rule-draws play once with the §8A timings and stay settled; hover colour and icon shifts work on nav links, buttons, tiles and rows; no horizontal scrollbar; no banner, popup, photograph, real logo, or external request anywhere; reduced-motion shows everything settled with no rule-draw.
