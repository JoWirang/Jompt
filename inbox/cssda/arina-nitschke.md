---
title: Elena Marlowe — Executive Coach and Organizational Consultant
sourceUrl: https://arinanitschke.ch/
siteType: Business & Services
author: tole
tags: executive-coaching, organizational-consulting, personal-portfolio, editorial, scroll-animation
---

# Elena Marlowe — Executive Coach and Organizational Consultant

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page personal practice website for a fictional executive coach. The page is calm, editorial and spacious: a pale warm-grey canvas, deep moss-green ink, one humanist sans-serif used at many sizes, parenthesised micro-labels, large quiet headlines, portrait photography, numbered client situations, two service columns, a horizontally readable wall of testimonials, and a closing contact form. Motion is restrained and purposeful — elements rise and fade as they enter, one highlighted statement is uncovered line by line as the reader scrolls, and interactive elements cross-fade their colours on hover. Nothing bounces, spins, parallaxes aggressively, or competes with the copy.

## Goal

Produce a complete, self-contained, responsive one-page site that feels like a trusted adviser’s printed dossier brought to the web. A visitor should understand within the first screen who the coach is, what kind of work she does, and how to book a free introductory conversation; scrolling should then unfold her approach, credentials, the people and organisations she works with, her process, client voices, and finally a simple way to write to her. Every name, institution, testimonial, address and contact detail in the build is fictional placeholder content written for this specification.

## Rules

- Build one page only. Navigation links jump to in-page anchors: About, For Individuals, For Organizations, How it Works, Reviews, Contacts.
- Use fictional copy throughout, in English. Do not reproduce any real person’s name, biography, credentials, testimonials, email address or phone number.
- Use placeholder media only: soft, muted portrait and interior photographs from a placeholder source, or elegant neutral blocks with descriptive alt text if no image service is available. Never hotlink the original site’s photography or logos; accreditation and institution marks become simple text wordmarks in the fictional names given below.
- Contact actions point to fictional destinations on a `.example` domain, for example `hello@elenamarlowe.example`, and the booking button links to `https://booking.elenamarlowe.example/introductory-session`.
- Do not build a cookie or consent banner of any kind.
- Keep the palette to the measured colours in §1. Do not introduce accent hues, gradients, or coloured shadows.
- Respect `prefers-reduced-motion`: reveals and the line-mask effect resolve instantly to their final, fully readable state.
- All interactive elements must be keyboard reachable with a visible focus state, and the mobile menu must trap focus while open and close on Escape.

# Replica Specification

## §1 Palette and type

Measured palette — six colours, used exactly as listed:

- Deep moss ink `#343b30` — the dominant text colour, headline colour, dark section fills, button fills and hairline rules. It appears far more often than any other colour and should carry the whole identity.
- Pale stone canvas `#f6f6f6` — the page background from top to footer, and the text colour on moss fills.
- Near-black `#121212` — secondary body copy where a neutral black-grey reads better than moss, especially longer paragraphs and form text.
- Warm mid-grey `#959893` — muted labels, captions, placeholder text and disabled or secondary states.
- Pure black `#000000` — sparing use for the darkest text moments and image overlays.
- White `#ffffff` — card and form-field surfaces lifted slightly off the stone canvas, and text on photographic areas.

Typography is a single humanist sans-serif in the character of a friendly grotesque with open apertures — Lato or a close equivalent — used for everything: headlines, body, labels, buttons and form fields. Weight is almost uniformly regular (400); hierarchy comes from size, colour and spacing rather than boldness, so resist adding heavy weights. Measured size steps cluster at 12, 14, 16, 18, 22, 25, 28, 34, 48 and 52 px, with the hero name larger still. Practical mapping: hero name around 52–80 px depending on viewport, section headlines 34–52 px, lead paragraphs 22–25 px, body copy 16–18 px, navigation and buttons 14–16 px, and parenthesised micro-labels 12–14 px. Line-height is tight for headlines (about 1.1–1.2) and generous for prose (about 1.55–1.7). Letter-spacing is essentially normal, with a slight tightening of about −0.5 px on the largest display text. Micro-labels are written in parentheses — `( About )`, `( Process )`, `( Reviews )` — in moss or mid-grey, never uppercase-transformed into shouting kickers; the parentheses are the signature device of the page and should recur at every section head, beside numbered items, and around small category words.

Shape language is mostly square: image corners, cards and section blocks are sharp-cornered. The one rounded element is the pill button, fully rounded at a 100 px radius, moss-filled with stone text, or outlined in moss with transparent fill. Form fields are quiet underlines or very lightly bordered rectangles on white. Hairline rules in moss at low opacity separate list rows. A thin reading-progress bar sits at the very top of the viewport.

## §2 Header and navigation

A slim header, roughly 77 px tall on desktop, sits on the stone canvas and stays available while scrolling. Left: the wordmark “Elena Marlowe” in 18–22 px moss. Centre or right: the six anchor links — About, For Individuals, For Organizations, How it Works, Reviews, Contacts — at 14–16 px, moss, with generous gaps. Far right: a pill button “Book a Free Introductory Session” and, on narrower layouts, a burger control that opens a full-height overlay menu. The overlay menu repeats the six links large, plus the fictional email `hello@elenamarlowe.example` and a placeholder phone number, and the same booking pill; it closes with a clearly labelled close button. Link hover is a colour cross-fade only — no underline sweep, no movement. The reading-progress bar above the header fills in moss as the page scrolls.

## §3 Hero

The hero is a tall, quiet composition on the stone canvas. A large portrait photograph of the fictional coach occupies one side — roughly half the width on desktop, full width above the text on mobile — in a sharp-cornered frame with a muted, natural-light grade. Opposite it, stacked with large vertical breathing room: the role line “Executive Coach & Organizational Consultant” as a lead statement, the name “Elena Marlowe” at display size, and one inviting sentence in the spirit of: “As a relational coach, I invite you and your team on a journey of self-awareness in a safe, receptive and supportive space.” A moss pill button, “Book a Free Introductory Session”, sits beneath. Small parenthesised labels — `( Accreditation )` and `( My approach )` — appear near the base of the hero as quiet signposts, next to two or three fictional accreditation wordmarks rendered as plain text, for example “Northgate Coaching Institute”, “Institute for Organisational Practice” and “Certified Executive Coach”. Nothing in the hero auto-plays, rotates or types itself; the only entrance is the standard rise-and-fade described in §8A.

## §4 About and approach

The About section opens with the `( About )` label and a personal opening line at lead size, such as “My name is Elena, and I have always been deeply interested in people — their thoughts, feelings, and the motivations behind their actions.” Two or three prose columns or a single measured column follow, covering: coaching as a slower, reflective journey toward clearer decisions; how it surfaces difficult dynamics and releases tension for individuals, teams and organisations; and a psychodynamic approach that looks beneath the surface to unconscious patterns, using thoughtful questions to build confidence and trust. A second portrait or interior photograph — a calm office, a window, a desk with notebooks — breaks the text. A short biography paragraph closes the section: a fictional career across start-ups and corporate roles in several countries, a move that settled in one home base, and current work with individuals, teams and senior executives. Keep paragraphs at 16–18 px with 1.7 line-height and a comfortable measure; the luxury here is whitespace, not decoration.

## §5 Education

A compact credentials block headed `( Education )` lists three fictional qualifications as large, calm lines separated by hairlines, for example: “Executive Coach, Northgate Institute of Coaching”, “Executive Master in Organisational Change, Meridian Business School”, and “MSc in Economics”. Each line is 22–28 px in moss. No logos, seals or badges — the restraint is the point. This block may sit beside a small portrait crop or stand alone in a wide column.

## §6 For Individuals

Headed `( I Work With )` with the word “Individuals” at headline size, this section lists five numbered situations, each number in parentheses — `( 01 )` through `( 05 )` — beside a 22–25 px statement, rows divided by hairlines:

1. Executives who feel the pressure of being a role model while they themselves feel tired and lost.
2. People who feel constantly exhausted and are running on borrowed energy.
3. Professionals standing at a career crossroads.
4. Parents struggling to balance work and family duties.
5. Anyone moving through a transition — relocation, a career change, a new baby, or returning to work after a long break.

Rows are not cards and do not lift on hover; at most the text colour deepens slightly. The numbering and parentheses carry the design.

## §7 For Organizations

A parallel section for organisations, again introduced by `( I Work With )`, split into two service groups. “Team Coaching” carries three statements: identifying each member’s strengths and building a more cohesive, self-sufficient team; clearer communication and the ability to hold difficult conversations where everyone feels heard; and better delegation and prioritisation that returns energy to the team. “Executive Coaching” carries five shorter lines: deeper self-awareness with direct impact on teams; aligning personal and professional values; navigating transitions with empathy and quiet strength; soft skills that produce lasting results and personal satisfaction; and learning to listen actively and coach one’s own team. Present the two groups as two columns on desktop, stacked on mobile, with the group names as parenthesised labels. Below, a short paragraph explains a trusted network of partner coaches for larger engagements — cross-border team work, merger transitions, succession planning — and a promise to refer onward when a request sits outside her competence. A location note follows in three calm lines: based in a fictional home city, working worldwide, travelling on request, with in-person sessions at a quiet office. One statement in this area — a single large sentence about clarity, energy or trust — receives the scroll-scrubbed line-mask reveal described in §8A, so it appears to be uncovered line by line as the reader passes it.

## §8 Process

Headed `( Process )`, the process section explains the working method in prose first: an open dialogue of questions that highlight emerging dynamics and whether they help or hinder the desired outcome. Then the practical path: after first contact, a free 30-minute introductory session to discuss the request, scope and what success would look like, and to decide mutually whether to continue; format, duration, structure and fees are agreed after that meeting. Two parenthesised labels — `( Free Introductory Session )` and `( Personalised Coaching Journey )` — mark the two stages, ideally as two side-by-side blocks with a hairline between. A pill button repeats the booking call to action.

## §8A Motion Table

Rendered capture evidence takes precedence, then measured stylesheet values, then script literals. Durations are milliseconds. Anything not observed is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Scroll into view | Headlines, paragraphs, labels, images, list rows across all sections (the dominant reveal) | Fade in while rising from 100 px below final position to rest; opacity 0 → 1, translateY 100 px → 0 | 1000 ms | cubic-bezier(0.19, 1, 0.22, 1); a few elements carry 100 ms or 200 ms delays for gentle staggering |
| Scroll through section | Highlighted statement, split into lines, each line covered by a mask panel | Mask width scrubs from full cover to 0%, uncovering the line left-to-right as the line travels from viewport centre upward | Scroll-scrubbed; underlying mask transition 100 ms | Scrub smoothing factor 1; trigger range “top centre” to “bottom centre” of each line; re-splits on resize |
| Hover / focus | Navigation links, pill buttons, text links | Colour, background-colour and border-colour cross-fade between moss, stone and white states | 200 ms | ease-in-out |
| Hover | Small text links and icon-like controls | Colour and text-shadow soften | 200 ms | ease |
| Open / close | Mobile overlay menu and form popup surfaces | Opacity fade | 500 ms | ease |
| Page load / section change | Header block and record containers | Opacity settle | 300 ms | linear |
| Scroll | Reading-progress bar at top of viewport | Width grows in proportion to page progress | 300 ms transition on width updates | Linear-feeling; exact easing not recorded |
| Submit | Form button while sending | A small spinner may appear inside the button | Not recorded | Do not build an elaborate loader; a simple disabled state with “Sending…” text is acceptable |
| — | Hero media, portraits, testimonial area | No parallax, carousel autoplay, marquee, typing effect or ambient loop was observed | — | Not recorded; do not add |
| — | Page transitions, route changes, cursor effects | None; single page with anchor jumps | — | Not recorded; do not add |

Implementation notes: the rise-and-fade reveal is the workhorse — apply it once per element as it enters, never re-triggering on scroll back up. The line-mask statement is the single expressive moment; keep it to one statement so it stays special. Hover motion is colour-only everywhere. Respect reduced-motion by showing final states immediately.

## §9 Reviews

Headed “What Clients & Colleagues Say” with a `( Reviews )` label. Testimonials are presented as a set of tall text columns the reader can move through horizontally, or as a calm multi-column wall on wide screens — either way, text-first, no star ratings, no avatar circles, no logos. Each entry is a fictional quote at 16–18 px with 1.7 line-height, followed by an invented name and role, for example “Clara Jensen — Senior Marketing Manager”, “Tomas Verhoeven — Vice President, Operations”, “Priya Nair — HR Business Partner”, “Jonas Lindqvist — Executive Coach”, “Marie Dubois — Director of Programmes”. Write six to eight quotes of varying length, from two sentences to a full paragraph, praising clarity, patience, uncomfortable-but-useful questions, warmth and directness. Long quotes may scroll within their column behind a thin custom scrollbar — a 3 px track with a small rounded thumb in mid-grey on a pale track — but the page must remain fully readable if that refinement is skipped. Names link nowhere, or to `https://profiles.elenamarlowe.example/` placeholders; never to real profiles.

## §10 Contact

Headed `( Get in Touch )` with an invitation line: schedule a free introductory session via the booking link, or simply leave a message using the form. The fictional email `hello@elenamarlowe.example` and a placeholder phone number appear as large, tappable lines. The form has three fields — Your Name, Your Email, and a textarea inviting the visitor to briefly describe their request — each required where marked, with quiet labels or placeholders in mid-grey, white or transparent field surfaces, hairline borders, and a moss pill “Submit” button. On submit, show an inline success message in English such as “Thank you — your message has been sent. I will reply within two working days.”, without navigating away. A duplicate of the form may also open as a popup from a “Write a message” control; if built, it fades in per §8A, traps focus, and closes on Escape or its close button. No map, no office photograph requirement, no newsletter signup, no social feed.

## §11 Footer

A short footer on the stone canvas, roughly 295 px tall on desktop, repeating the six anchor links, the fictional email and phone, and a line such as “© 2026 Elena Marlowe. All rights reserved.” A discreet credit line may read “Website by Studio Northlight” linking to `https://studionorthlight.example/`. Nothing else: no sitemap columns, no badges, no back-to-top button unless it is a quiet text link.

## Responsive

Measured breakpoints cluster at 1439, 1199, 959 and 639 px, with form refinements near 480 px; treat these as the layout’s natural joints rather than a device list. The design behaves like a fixed-canvas composition that re-composes at each joint: section heights, type sizes and column arrangements step down rather than fluidly shrinking, so a faithful build may use stepped sizes at those widths. Above 1199 px: two-column hero, two service columns, multi-column testimonials, full navigation. Between 960 and 1199 px: narrower margins, hero portrait and text still side by side but tighter, headlines step from 52 toward 48 and 34 px. Between 640 and 959 px: navigation collapses to the burger and overlay menu, hero stacks portrait above text, service columns stack, testimonial columns become a horizontal scroll row. Below 639 px: single column throughout, body text holds at 16 px, headlines around 28–34 px, pill buttons may stretch full width, form fields stack with comfortable tap targets, and the numbered list keeps its parenthesised numbers inline with each statement. The rendered page is long on both form factors — roughly eleven thousand pixels on desktop and somewhat more on mobile — so preserve the generous vertical rhythm instead of compressing sections to fit. Exact per-element positions at intermediate widths were not recorded; make sensible stepped choices that keep every label, number and hairline intact and nothing overlapping.

## What does not exist

- No cookie or consent banner, preferences dialog, or tracking notice.
- No blog, articles, resources library, events, shop, pricing table or packages page.
- No client login, dashboard, booking calendar embed, payment flow or chat widget.
- No social media feed, follower counts, share buttons or embedded posts.
- No video background, showreel, podcast player or audio.
- No statistics counters, animated numbers, progress rings or skill bars.
- No carousel with autoplay, arrows-and-dots hero slider, or rotating testimonials.
- No dark mode toggle; the stone-and-moss palette is constant.
- No search box, language switcher, or multi-page routing — one page, six anchors.

## Build

Build a single self-contained page with semantic landmarks: header with nav, main with one section per anchor, footer. Use one humanist sans-serif throughout, the six measured colours only, sharp corners except pill buttons, parenthesised labels as a recurring component, and hairline-divided lists for credentials, numbered situations and services. Implement the motion system exactly as tabled: a once-only 1000 ms rise-and-fade reveal from 100 px below with the specified easing and occasional 100–200 ms stagger; one scroll-scrubbed line-mask statement; 200 ms colour-only hovers; a 500 ms fade for menu and popup surfaces; and a top reading-progress bar. All copy, names, institutions, testimonials and contact details are the fictional ones in this specification, pointing at `.example` destinations. Placeholder photography should be muted, natural and portrait-led; if images cannot load, the layout must still read perfectly on the stone canvas. The form validates name and email, shows an inline English success message, and never navigates away. Honour reduced-motion, visible focus, Escape-to-close overlays, and alt text on every image.

## Verify

Check the finished page against this list before calling it done. Palette contains only the six specified colours and moss on stone dominates. One typeface family everywhere, regular weight, hierarchy by size. Every section head carries a parenthesised label. Hero shows role, name, invitation sentence, portrait and booking pill within the first screen on desktop. Numbered situations run `( 01 )` to `( 05 )`. Both service groups, the partner-network paragraph, location lines, process stages, at least six fictional testimonials, contact form and footer are present. Reveals rise 100 px over 1000 ms with the specified easing and fire once; the highlighted statement uncovers line by line while scrolling and is fully readable with reduced motion; hovers change colour only over 200 ms. Navigation anchors land on the correct sections; the mobile menu opens, traps focus and closes on Escape. At 390 px wide nothing overlaps, no horizontal page scroll occurs, and buttons are comfortably tappable. No real names, institutions, testimonials or contact details appear anywhere; every outbound link uses a `.example` domain; and there is no consent banner.
