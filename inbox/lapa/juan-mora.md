---
title: Aren Vale Design Portfolio
sourceUrl: https://juanmora.co
siteType: Portfolio
author: tole
tags: portfolio, peach, oversized-type, services, playful
---
# Aren Vale Design Portfolio

## Role
You are a front-end builder recreating a single-page freelance design-director portfolio as a faithful structural replica with entirely fictional branding and copy. Build one long, warm, playful page: a fixed minimal navigation, a hero with a two-line oversized name and a specialist headline, a huge experience statement dotted with small geometric shapes, a four-item services list with image masks, an oversized work teaser, a statement-and-benefits section, a large contact call to action, and a full-height footer repeating the name at display size. The mood is premium but mischievous: cream ground, peach and soft-orange accents, one electric blue, and type scaled in viewport units so headlines behave like scenery.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every name, address, and sentence with the invented equivalents below. In order, the visitor should learn who the fictional designer is, how long they have practised, what four services they offer, that selected work follows, why working with them saves time, and how to copy their email address or reach their social profiles. It is a portfolio gateway, not a shop: there is no pricing table, cart, checkout, booking form, or account area.

## Rules
- Use only the fictional person, studio, copy, and addresses in this specification. Never copy a real person, brand, tool, platform, or domain name into the build.
- Every link is a placeholder on an invented `.example` address, for example `https://aren-vale.example/work`. The fictional email is `hello@aren-vale.example`.
- All photography, portrait, project imagery, and looping video are labelled placeholder boxes, for example `[Placeholder: designer portrait, warm studio light]` or `[Placeholder: looping project reel]`, with a soft peach or pale-grey fill and a small caption. Never hotlink real media.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, or toast, even as decoration.
- Keep the palette to the seven measured values in §1. Corners are mostly soft on pills, buttons, and image masks, while the page ground itself stays flat and unframed.
- Motion timings must match the Motion Table where a duration is given. Where it says "not recorded", use an instant change or a plainly labelled approximation, never presenting an invented timing as measured.
- Respect `prefers-reduced-motion`: stop smooth scrolling, cursor following, character staggers, and elastic icon swaps, and show all content statically in its final state.
- A custom cursor label may follow the pointer on fine-pointer devices only; it must never hide the native cursor in a way that harms usability, and it disappears entirely on touch.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Warm cream page background: `#faf6ef`
- Peach accent, navigation theme state, highlights, and shape fills: `#ffbc95`
- Deeper soft orange for secondary accents and hover emphasis: `#f99e76`
- Electric blue for sparing links, shapes, and contrast moments: `#2e54fe`
- Warm mid-grey for secondary text, rules, and captions: `#96908c`
- Pale cold-grey for alternate panels and placeholder fills: `#e8e9ef`
- Near-black ink for primary text and the darkest footer moments: `#000`

Sections alternate cream, peach-tinted, and pale cold-grey grounds; as the visitor scrolls, the fixed navigation recolours to suit the section beneath it, switching its labels toward the peach state over darker or saturated bands. Hover states warm up rather than darken: links and social chips scale very slightly and shift colour, with the overshoot easing in the Motion Table.

Type uses one rounded, friendly geometric sans throughout, with a plain sans fallback — do not load or name any proprietary font. Display lines are viewport-scaled, roughly 7–14vw, tight-leaded, and often broken one word or phrase per line; section headlines sit around 3.5–6vw; service titles around 2.5vw; body copy is a comfortable 0.9–1.1rem with generous line height; navigation and captions are small, around 0.8–0.9rem. The overall page is long — about 11,440px at a 1440×900 viewport and about 5,998px at 390×844 — so do not compress it into a few screens.

## Fixed navigation
A fixed bar spans the viewport width with no solid background of its own. On the left, the fictional name "Aren Vale" stacks on two short lines as a home link. Centre-right sit two plain text links, "About" and "Work", beside a small circular current-page marker. On the far right, two or three compact social chips carry short fictional labels such as "in", "x", and "Be" as text only. Links rest in ink or peach depending on the section theme beneath them and, on hover, scale a fraction and recolour over the 300ms overshoot transition in the Motion Table. On mobile the centre links move into a bottom-centre pill bar while the name stays top-left, so navigation is thumb-reachable; the bar never opens a menu overlay.

## Hero
The hero fills the first viewport on cream. The name "Aren / Vale" appears at display size, followed by the headline "Brand and Web Design Specialist" and a smaller line, "Freelance Design Director". A portrait placeholder and a looping-reel placeholder sit inside soft rounded masks, offset so type overlaps imagery slightly. Small geometric shapes — a pill, a hexagon, a circle-plus, a square — float around the composition in peach, orange, and blue, labelled as decorative placeholders. An email call-to-action pill reads "Email" with a small arrow icon; hovering it reveals the cursor label described below, and clicking copies the fictional email address. Social chips repeat near the hero edge. Nothing here is a form; the only actions are copying the email and following placeholder links.

## Experience statement
A giant statement fills the next screen: "14 years making people tap and scroll through my designs", set line by line at display size, with the words "tap" and "scroll" picked out in accent colour or as pill-shaped inline elements containing tiny placeholder glyphs. The floating geometric shapes reappear at larger scale between lines, as if the sentence itself were a playground. A small playful button invites curiosity; hovering fades in a teasing label such as "Who is a little curious?", and clicking swaps it to "Another tap!" with a per-character fade. Keep the copy fictional and the joke gentle; no counters, logos, or statistics accompany the statement.

## Services
An eyebrow reads "Design Expert" above the headline "I help teams succeed on projects like:". Four service rows follow, each with a title, one sentence, and a masked image placeholder that reveals or shifts as the row enters view: "Websites and Landing Pages" — "High-end, beautiful sites built to perform and convert."; "Visual Branding" — "A distinctive visual language that truly stands out."; "Product Design Enhancement" — "Fresh ideas that turn complex products into intuitive experiences."; "Site Builders and Handoff" — "Elegant, responsive builds with creative micro-interactions and a clean content handoff." Rows are separated by hairline rules in warm grey, titles sit around 2.5vw on desktop, and image masks use rounded corners with peach or cold-grey placeholder fills. A closing line asks "Curious? Check out my work — or keep scrolling", with the work link styled as a pill button whose arrow icon swaps elastically on hover.

## Work teaser and statement
The word "Work" is stretched across the viewport, its letters spaced so widely they read as separate monuments, interleaved with looping project-reel placeholders. Below, a three-line statement at headline size reads "Good design / takes time / and working with me saves it", each line offset so the block stair-steps down the page. No project titles, client names, or case-study cards appear in this section; it is a typographic bridge into the benefits, and every reel is a labelled placeholder with no controls.

## Benefits
A headline reads "Teams partner with me because of my perspective and sharp instincts", with "perspective" and "sharp instincts" emphasised. Four benefit rows follow, each with a small check glyph, a hairline rule above it, and one sentence: "I bring a premium, unique visual direction that makes your brand stand out."; "I care about the craft, from concept to final product."; "I define scalable design systems that keep your brand consistent."; "I align your goals with my experience to make the right design decisions." A pill link, "Learn more about me", closes the section and points at a fictional `.example` address. Rows stack in one column on mobile and may sit in a two-column rhythm on wide screens, but the reading order never changes.

## Contact call to action
A large centred block on a peach or cold-grey ground reads "Let's build something people remember", with a supporting line "From global tech companies to growing startups." Beneath it, an oversized "Let's talk" link and the fictional email address `hello@aren-vale.example` set at headline size. The whole email block is the copy target: hovering shows the following cursor label "Copy my email", clicking copies the address and swaps the label to "Great — email copied" with a quick character stagger. There is no contact form, calendar embed, or chat widget anywhere in this section.

## Footer
The footer fills a full viewport height. The name "Aren / Vale" returns at the largest display size on the page, with "Freelance Design Director" and the year "2026" beneath it, and a line "Vale Design Studio [Coming Soon]". Two small columns list, first, the kinds of tools used in generic words only — "Design tool", "Site builder", "Motion library", "Animation and loops", "Smooth scroll" — and second, contact links labelled "Email", "Professional network", "Microblog", and "Portfolio network", all pointing at fictional `.example` addresses. A looping-reel placeholder may sit behind or beside the giant name at low contrast. The footer ends the page; there is no legal link farm, sitemap, or newsletter field.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover / section theme change | Navigation links and social chips | Colour, background, outline, and slight scale change | 300ms | cubic-bezier(0.275, 2.254, 0.281, 0.996) and cubic-bezier(0.292, 1.932, 0.281, 0.996) | CDP, both viewports |
| Hover | Navigation name | Colour change | 300ms | ease | CDP |
| Resting state change | Small call-to-action text wrapper | Transition settle | 275ms | ease | CDP |
| Hover | Main pill button | Background/colour transition | 500ms | cubic-bezier(0.275, 2.254, 0.281, 0.996) | CDP |
| Hover (mobile pass) | Email call-to-action wrapper | Transition | 500ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP |
| Pointer move | Custom cursor label | Eased follow, per-frame lerp | not recorded | not recorded | JS literal (lerp factor only) |
| Hover in / out | Cursor label over email block | Fade in / fade out | 500ms / 300ms | not recorded | JS literal |
| Click | Cursor label after copying email | Per-character fade, 50ms stagger | 50ms per character | back-out | JS literal |
| Hover in / out | Curiosity button label | Fade in after 300ms delay / fade out | 300ms / 300ms | not recorded | JS literal |
| Click | Curiosity button label | Per-character fade, 50ms stagger | 50ms per character | power2-out | JS literal |
| Hover in | Pill button arrow icons | First icon grows to 2.8rem with elastic bounce; last icon shrinks and rotates away | 800ms / 200ms | elastic-out / power2-out | JS literal |
| Hover out | Pill button arrow icons | First icon shrinks away; last icon returns elastically | 300ms / 800ms | power2-in-out / elastic-out | JS literal |
| Scroll | Whole page | Smooth scrolling, lerp 0.1 | not recorded | not recorded | JS literal |
| Scroll into view | Headlines, service masks, shapes, footer name | Reveal choreography | not recorded | not recorded | Unobserved in capture |
| Load | Hero name, portrait, shapes | Entrance choreography | not recorded | not recorded | Unobserved in capture |

Honest limitation: capture recorded only CSS transitions on navigation and call-to-action elements, with no running web animations in either viewport, so scroll-triggered reveals, hero entrance, shape drift, and reel behaviour are described structurally above and their timings are "not recorded" rather than invented. Several elements start hidden pending scripted reveals; the replica must still show all content if scripts fail.

## Responsive
Breakpoints cluster around 991px, 767px, and 479px, with an extra-large adjustment from 1920px. Display type scales with viewport width throughout, so headlines shrink proportionally instead of wrapping awkwardly. On mobile the centre navigation becomes a bottom pill bar, service rows and benefit rows stack in one column with image placeholders above or below their text, the giant "Work" letters compress but stay on one line, and the footer name still fills the width. Page height roughly halves between the desktop and mobile viewports noted in §1. Touch targets for the email block and pill buttons stay at least 44px tall, the custom cursor label is disabled, and no horizontal scrolling occurs at 390px wide.

## What does not exist
No cookie or consent banner, no newsletter popup or form, no contact or booking form, no pricing, cart, checkout, or account area, no blog index, no search field, no client logo wall, no testimonial carousel, no statistics counters, and no real client, tool, platform, or social-network names or logos. Project work appears only as labelled placeholders, never as real case studies.

## Build
Build one self-contained page with semantic landmarks: header navigation, main with hero, statement, services, work teaser, benefits, and contact sections, then the footer. Use CSS custom properties for the seven palette values, viewport-unit display type with sensible minimum sizes, and the breakpoints above. Implement the navigation theme switch with an intersection observer, the copy-email interaction with the clipboard API and a graceful fallback that simply selects the address, the curiosity button label swap, the elastic arrow-icon swap on pill buttons, and optional smooth scrolling that fully disables under reduced motion. All media are labelled placeholder boxes; decorative shapes are simple CSS or inline SVG forms in palette colours.

## Verify
Check at 1440×900 and 390×844: navigation recolours per section and hovers at 300ms with the overshoot easing; hero, statement, services, work teaser, benefits, contact, and footer appear in order with fictional copy only; clicking the email block copies `hello@aren-vale.example` and shows the confirmation label; the curiosity button and pill arrow swaps behave as tabled; no horizontal scroll on mobile; no banner, popup, form, or real brand name anywhere; content remains visible with scripts disabled and with reduced motion enabled; and only the seven permitted hex values appear in the stylesheet.
