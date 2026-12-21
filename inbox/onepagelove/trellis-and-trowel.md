---
title: Trellis & Trowel
sourceUrl: https://www.gardener.nyc
siteType: Agency & Studio
author: tole
tags: studio-onepager, left-rail-layout, ecommerce-studio, minimal-editorial, cream-palette
---

# Trellis & Trowel

## Role

You are a front-end developer building a single-page studio site for Trellis & Trowel, a fictional small technology studio in a large coastal city that designs and builds websites, mostly for independent online shops. The whole site is one long page with an unusual, quiet layout: a fixed navigation column down the left edge, the studio name and a one-line tagline centred at the very top, and a narrow central column of text sections separated by very large vertical gaps. As the visitor scrolls, the sections take turns occupying the central column and the matching label in the left rail darkens. A small dark rectangular practice-reel panel sits fixed in the bottom-left corner throughout.

In order, the page contains: the centred studio name with its tagline beneath it; a short studio introduction; then six anchored sections reached from the left rail. The first section holds a profile, a services list, a capabilities list and a recently-launched list, with its own sub-links in the rail. The second holds a plain list of selected clients. The third holds four process stages. The fourth holds three engagement models with figures. The fifth holds collections of documents and a small boilerplate product. The sixth holds new-business contact details, social links, a copyright line and an expanded credits list. There are no photographs, no cards, no icons and no imagery anywhere: it is type, lists and empty space on a warm cream ground.

Add nothing beyond this specification: no second page, no case-study pages, no blog, no shop, no booking widget, no chat, no newsletter form and no footer beyond the closing contact section. Navigation is anchor-based within the one page. There is no form and nothing that can be submitted; every outward link is an inert placeholder.

## Goal

One self-contained page that feels calm, editorial and slightly old-fashioned in the best way: warm cream ground, near-black text, taupe-grey secondary text and inactive navigation, a muted orange accent used very sparingly, and compact neutral sans-serif type at small sizes with generous empty space doing most of the design work. Lists are plain stacked lines. The only real motion is restrained: links darken over 300 ms, and section content settles in with a soft 600 ms or 800 ms ease as it arrives. Where a duration was not recorded, do not invent one; keep that element settled in its final readable state. The practice-reel panel is a static dark placeholder rectangle and never plays anything. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, people, clients, prices, figures and copy written in this prompt. Do not substitute real names, real prices or real contact details anywhere.
- Keep the palette to the measured hex values in the palette section, plus the warm cream ground and muted orange accent described in words there. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic compact neutral sans-serif stack throughout.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and fully opaque at once, with no cross-fading and no entrance settling; link colour may change instantly.
- All links point to in-page anchors or to addresses ending in .example. The new-business address is hello@trellis-and-trowel.example and the boilerplate product lives at trellis-starter.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted practice reel of recent shop builds".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The credits list is rendered expanded and always visible. Do not hide it, or any other content, behind a click.
- Figures, timeframes and counts are the fictional ones given in this prompt; keep them consistent everywhere they repeat.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- Near-black ink #121212: headings, body text, active navigation labels and hovered links.
- Taupe #b1a593: inactive navigation labels, secondary text, captions and quiet list annotations.
- Pale sand #d3cab7: hairline rules, faint dividers and the resting edge of the reel panel.
- Cool grey #9ca3af: the quietest annotations, such as years beside list entries.
- White #fff: text or label colour on the dark reel panel, if a label is shown there.

Two further colours are described in words only and never written as hex: the page ground is a warm cream, a little deeper and yellower than off-white, covering the whole viewport including behind the left rail; and a muted, dusty orange accent is declared for rare emphasis, such as a single word in the tagline or a small marker beside the booking note, used at most a handful of times on the page. No other accent colours appear. There are effectively no shadows; separation comes from space and the pale sand hairlines.

Typography by character: one compact, neutral grotesque sans-serif for everything, in a small body size with comfortable but not loose leading. The studio name at the top is set modestly, not as a giant display headline, in medium weight near-black, centred, with the tagline directly beneath it in the same size or slightly smaller in taupe. Section headings are small, medium weight, near-black, left-aligned in the central column, often no larger than the body text and distinguished by weight and spacing rather than size. Navigation labels in the rail are small sans-serif, taupe at rest and near-black when active or hovered. List entries are plain lines of body text; years, roles and annotations beside them are taupe or cool grey. Numerals in prices and timeframes are tabular so figures align down a list.

Layout character: a fixed left rail, roughly a fifth of the viewport wide on desktop, carrying the six section labels stacked vertically with the first section's four sub-labels nested beneath it, and the small dark reel panel anchored at the foot of the rail. The central column is narrow — a comfortable single measure of text — left-aligned, positioned right of centre so the rail and the column balance, with very large vertical gaps between sections so that roughly one section occupies the screen at a time. Corner rounding is minimal: square corners almost everywhere, with small radii only on the reel panel. Nothing is boxed in cards.

## Header and left rail

At the very top of the page, centred over the whole viewport rather than over the central column, sits the studio name "Trellis & Trowel" in medium-weight near-black sans-serif at a modest size, with the tagline directly beneath it in taupe: "Tending small shops on the open web". One word of the tagline may carry the muted orange accent. The name and tagline scroll away with the page; they are not fixed.

The left rail is fixed and stays in place while the central column scrolls. It contains six anchor links stacked vertically with generous line spacing, in this order: "Studio", "Work", "Process", "Pricing", "Resources" and "Contact". Beneath "Studio", indented slightly and in a smaller size, are four sub-links: "Profile", "Services", "Capabilities" and "Recently". All rail labels rest in taupe and darken to near-black on hover, on keyboard focus, and when their section is the one currently occupying the central column. The darkening follows the measured 300 ms colour transition in the motion table. There is no logo mark, no button and no other furniture in the rail.

At the foot of the rail, fixed in the bottom-left corner, is the practice-reel panel: a small dark rectangle, near-black, with slightly rounded corners, roughly the width of the rail's text block and in a wide video-like proportion. It is a labelled placeholder reading "Placeholder: muted practice reel of recent shop builds" in small white or taupe text. It does not play, has no controls, no play triangle that does anything, and clicking it does nothing.

## Introduction

Below the centred name and tagline, after a large gap, the central column opens with a short introduction of two or three sentences in near-black body text. In fictional form it says that Trellis & Trowel is a small studio that designs and builds websites for independent retailers and makers, that most of its work is online shops which need to feel handmade without being slow, and that it takes on a handful of projects a year and tends them afterwards like perennials rather than handing them over and disappearing. Keep the paragraph short, plain and unadorned, with no call-to-action button after it.

## Studio

The first anchored section, headed "Studio", contains four subsections matching the rail sub-links, each with its own small heading and a large gap before it.

"Profile" holds two short paragraphs. The first introduces the founder in fictional form: the studio was founded by Mara Ellison, a developer who spent a decade building shops for other people's labels before starting a practice of her own, and who still writes most of the code herself. The second paragraph describes the working style: small teams, direct contact, no account managers, weekly written updates, and a preference for boring, durable technology over novelty. A quiet annotation line in taupe notes the studio is based in a large coastal city and works with clients in several time zones.

"Services" is a plain stacked list of service lines, each a short phrase in near-black, some with a taupe annotation: online shop design and build; shop migrations and replatforming; checkout and product-page tuning; subscription and membership flows; accessibility remediation; performance budgets and audits; and ongoing care retainers. No descriptions beyond the annotations, no icons, no prices here.

"Capabilities" is a longer plain list of capability lines, again stacked, naming kinds of work rather than products: storefront theming, custom checkout extensions, headless builds, design systems for retail, email template systems, analytics instrumentation, search and filtering, localisation, and wholesale portals. Any tool or platform names in this list are generic fictional descriptors, never real product names.

"Recently" is a short list of recently launched fictional projects, each line a project name with a taupe year or season beside it, for example: "Fern & Field Supply — spring 2026", "The Paper Pantry — winter 2025", "Juniper Ceramics — autumn 2025" and "Lowtide Books — summer 2025". Four to six lines, plain, no links that leave the page.

## Work

The second section, headed "Selected clients", is a single plain stacked list of fictional client names, one per line, in near-black body text with occasional taupe annotations of sector or year. Twelve to sixteen names, all invented, for example: Fern & Field Supply, The Paper Pantry, Juniper Ceramics, Lowtide Books, Marigold Textiles, Hartwell & Sons, The Night Market Co., Pebble Beach Bakery, Studio Anise, Copperline Coffee, The Wool Exchange and Fable & Fern. There are no logos, no images, no case-study links and no descriptions; the restraint of the list is the point. A single quiet line beneath the list in taupe notes that references are available on request.

## Process

The third section, headed "Process", holds four stages, each with a small heading and a short paragraph of two or three sentences, separated by generous gaps. The stages, in order:

1. "Introductions and scoping" — a first conversation, a look at the existing shop and its numbers, and a written scope with a fixed figure and a start date before any design work begins.
2. "Design and build" — page designs in the browser rather than in static mockups, built on the real catalogue data early, with weekly written updates and a staging link the client can click through at any time.
3. "Content and quality checks" — products, policies and pages loaded and proofed, accessibility and performance checked against an agreed budget, and a full test-order pass on real devices.
4. "Launch and ongoing care" — a quiet launch on a weekday morning, monitoring through the first week, then a care retainer covering updates, small improvements and seasonal changes.

Stage headings are near-black medium weight; paragraphs are body text; no numbers, icons or diagrams accompany them, though a small taupe stage number beside each heading is acceptable.

## Pricing

The fourth section, headed "Pricing", holds three engagement models, each with a small heading, a figure line and a short paragraph. All figures are fictional and must stay consistent.

- "Project based" — fixed-fee shop builds from $18,000, typically six to ten weeks from scope to launch, half payable on booking and half on launch.
- "Care retainer" — ongoing design and development care at $2,400 per month, a minimum of three months, covering updates, small features and seasonal campaigns.
- "Fractional technical lead" — senior technical direction for in-house teams at $6,000 per month for two days a week, minimum two months, covering architecture reviews, hiring support and roadmap planning.

Beneath the three models, a quiet taupe note gives the current booking status in fictional form, for example: "Now booking new projects for spring 2027." The muted orange accent may mark this line. No pricing table, no comparison grid, no call-to-action button; a plain text link to the contact section anchor is enough.

## Resources

The fifth section, headed "Resources", holds collections of documents and one small product. Three document collections, each a small heading with a short list of fictional document titles beneath it:

- "Seasonal reports" — short public reports with invented titles such as "The Winter Checkout Report", "Small Shops, Slow Pages" and "Returns Without Tears".
- "Scoping and pricing notes" — practical documents such as "How we scope a shop build", "What a migration really costs" and "The care retainer, explained".
- "Project management notes" — documents such as "Weekly updates that people read", "Staging links and sign-off" and "Launching on a Tuesday".

Document titles are plain lines, optionally with a taupe year beside each; they are inert placeholder links to .example addresses. Below the collections sits the boilerplate product: a small heading naming "Trellis Starter", one or two sentences describing a fictional starter kit of shop templates and checklists the studio sells for $149, and a plain link to trellis-starter.example. No cover images, no download buttons with icons, no email capture form.

## Contact

The sixth and final section, headed "Contact", closes the page. It opens with a "New business" subsection: a short paragraph inviting enquiries from independent retailers planning a launch or a migration, the fictional address hello@trellis-and-trowel.example as a plain text link, and the same booking-status line used in Pricing, repeated exactly: "Now booking new projects for spring 2027."

Next, an "On the web" subsection: a short stacked list of plain text links naming kinds of places rather than real networks, for example "Studio journal", "Code garden", "Reading list" and "Occasional newsletter", each pointing to a .example address. No social icons.

Then a copyright line in taupe: "© 2026 Trellis & Trowel. All rights reserved." Finally, a "Colophon" subsection, rendered expanded: a short paragraph noting the site is set in a compact neutral sans-serif on a warm cream ground, built as a single page, and tended by hand; followed by a credits list of fictional names with taupe roles beside them, for example Mara Ellison (design and development), Theo Lindqvist (copy), Ana Ruiz (accessibility review), June Park (illustration, unused) and Sam Okafor (hosting and care). Eight to twelve credit lines, plain, always visible, nothing expandable.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings outrank stylesheet values. Capture at a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844 both recorded the same families of motion: many 300 ms link-colour transitions, a small set of 600 ms and 800 ms web animations on text blocks, and a 200 ms corner-radius transition on one panel. Anything not listed rests in its final state.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Link labels darken from taupe to near-black | Hover, keyboard focus, or active-section state | Left-rail navigation and sub-links, and section text links | 300 ms | 0 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Colour transition, measured repeatedly in capture at both viewports and in the stylesheet. Build at exactly this timing. |
| 2 | Section content settles in as it arrives | Scroll, as a section enters the central column | Section text blocks, paragraphs and list containers | 600 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Web animation measured on paragraph and container elements at both viewports. Content ends fully opaque in its final position; with scripting disabled or reduced motion, it is simply present. |
| 3 | Larger section blocks settle in more slowly | Scroll, as a major section arrives | Major section containers | 800 ms | 0 ms, with one measured instance delayed 200 ms | cubic-bezier(0.16, 1, 0.3, 1) | Web animation measured on a small number of container elements at both viewports. Use 800 ms for major section arrivals and 600 ms for smaller blocks; do not add further durations. |
| 4 | Reel panel corners soften | Hover or state change on the panel | Fixed bottom-left practice-reel placeholder panel | 200 ms | 0 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Corner-radius transition measured on all four corners of one panel element at both viewports. The panel itself never plays, expands or moves. |
| 5 | Active navigation label changes as sections pass | Scroll | Left-rail navigation | not recorded | not recorded | not recorded | The label change itself follows row 1's 300 ms colour transition; the scroll threshold and tracking behaviour were not separately recorded. Change the active label plainly as sections pass. |
| 6 | Underline colour shift on body links | Hover | Inline links inside paragraphs | 300 ms | 0 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Measured as a text-decoration-colour transition alongside row 1. Underlines, where present, are hairline and taupe at rest. |

No other motion exists. There is no parallax, no marquee, no counting-up numbers, no accordion animation, no page-transition effect, no cursor follower and no loading indicator. The reel panel is static apart from its corner softening. Interrupted or partial transitions seen during fast hovering are not separate animations and must not be built as such.

## Responsive

Capture was performed at two viewports: desktop 1440 × 900, where the page was about 7,330 px tall, and mobile 390 × 844, where it was about 7,690 px tall, and the same motion families were measured at both. Only behaviour at those sizes is claimed as captured; the detailed narrow-screen layout was not separately verified visually, so the rules below are the build contract for narrow screens rather than a claim about intermediate widths.

At desktop width: the fixed left rail carries the six section labels, the four Studio sub-labels and the reel panel at its foot; the studio name and tagline are centred over the viewport at the top; the narrow central column sits right of centre with very large gaps between sections; lists are single stacked columns.

At mobile width: the rail must not crush the text. Compress it into a slim top bar or a narrow left strip carrying the six section labels in small type, keep the active-label darkening, and move the reel panel to a static position after the introduction or keep it small in the bottom-left without covering text. The centred name and tagline remain at the top, the central column becomes a single full-width measure with comfortable side padding, section gaps shrink but stay generous, and nothing scrolls horizontally. Type sizes step down slightly; tap targets for rail labels stay comfortably large. The build may choose its own breakpoint values as long as the two captured viewports behave as described and no intermediate width overlaps, clips or hides content.

## What does not exist

- No second page of any kind: no case studies, journal, shop or about page; navigation is anchors within the one page.
- No consent or cookie banner of any kind, and no popup, modal, toast or newsletter prompt.
- No form, input, file upload or submit button; nothing can be sent from the page.
- No photographs, illustrations, icons, logos or embedded media; the only panel is the labelled static reel placeholder, and it never plays.
- No cards, pricing table, comparison grid or call-to-action buttons.
- No expanding or collapsing areas; the colophon and credits are always fully visible.
- No social-media icons, payment badges, award badges or app-store buttons.
- No marquee, parallax, scroll-jacking, counting-up statistics or cursor effects.
- No dark mode; the page is warm cream at all times.
- No real brand names, real people, real clients, real prices or real contact details anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and, only where the motion table requires it, a small amount of embedded script for active-label tracking and section settling. Load no external fonts, images, scripts or stylesheets. Use a generic compact neutral sans-serif stack throughout. Use only the five measured hex values plus the warm cream ground and muted orange accent described in words; never write the cream or the orange as hex. Render the reel panel as a labelled static placeholder. Keep all copy, names, figures and addresses exactly as written in this prompt, including the booking-status line where it repeats. Implement the motion table at its exact measured durations and delays; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out even with scripting disabled: settling must never leave content hidden, and every section must be reachable by ordinary scrolling and by the rail anchors.

## Verify

Check the finished page against this list before calling it done:

- Centred studio name and tagline at the top, scrolling away; fixed left rail with Studio, Work, Process, Pricing, Resources and Contact, plus Profile, Services, Capabilities and Recently nested under Studio; static dark reel placeholder fixed at the bottom-left.
- Introduction paragraph, then the six sections in order, in a narrow central column with very large gaps, on a warm cream ground with no imagery anywhere.
- Studio holds Profile, Services, Capabilities and Recently; Work is a plain list of fictional client names; Process holds the four stages in order; Pricing holds the three models with $18,000, $2,400 per month and $6,000 per month, plus the booking-status line; Resources holds the three document collections and Trellis Starter at $149; Contact holds new-business details with hello@trellis-and-trowel.example, the on-the-web list, the copyright line and the expanded colophon with credits.
- Hovering, focusing or activating rail labels darkens them from taupe to near-black over 300 ms with the specified easing; section blocks settle over 600 ms and major sections over 800 ms with the specified easing; the reel panel corners soften over 200 ms; nothing else moves, and the reel never plays.
- At 1440 × 900 and at 390 × 844 the layout matches the responsive section, with no horizontal scrolling, overlap or clipped text, and the rail never covers the central column.
- With reduced motion requested, everything is settled and fully opaque at once; with scripting disabled, all content is present and readable.
- No banner, popup, form, embedded media or external request exists anywhere on the page, and every address ends in .example.
