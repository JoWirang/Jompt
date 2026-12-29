---
title: Emberline — Own Your Operating Intelligence
sourceUrl: https://www.magma.build
siteType: Landing Page
author: tole
tags: dark, ai-agency, marquee, video-hero, scroll-animation
category: Agency & Studio
style: Dark editorial, oversized type, coral accent
---

# Emberline — Own Your Operating Intelligence

## Role

You are a senior front-end designer-developer recreating a single-page marketing site for a fictional consultancy that turns a company's undocumented know-how into software and AI systems the company itself owns. Build one long, dark, cinematic landing page: a full-screen video hero with a giant one-line headline, a convictions card row, two opposing marquee bands, a numbered three-step method, a draggable expertise slider, a stack-and-security block, a project-enquiry form, and an oversized footer wordmark. Everything is invented — brand, copy, people, and media are fictional placeholders. Motion is the product here: line-masked headline reveals, smooth inertial scrolling, parallax rock-like decorations, falling light traces on a faint column grid, and slow, confident easing everywhere. Nothing should feel snappy or bouncy; the whole page moves like something heavy settling into place.

## Goal

Produce a faithful structural and visual replica of the reference experience using entirely fictional content: same section order, same dark navy-and-coral palette, same typographic scale (a viewport-filling hero line, fluid clamp-based headings), same component shapes (pill buttons with sliding arrow icons, bordered cards, numbered method rows, fraction-paginated slider), and the same measured animation timings listed in §8A. A visitor should scroll from hero to footer in one continuous, smooth-scrolled flow and end at a working-looking enquiry form. Success means the page reads as a premium, quiet, engineering-led studio site — not a SaaS template — with no stock-photo clichés, no bright gradients, and no clutter.

## Rules

- Fictional content only: the brand is "Emberline"; every headline, paragraph, label, and form field below is invented. Do not reuse any real company name, slogan, or sentence from the reference.
- Media are labelled placeholder boxes only: `[Placeholder: hero background video — slow dark abstract flow]`, `[Placeholder: rock decoration, left]`, and so on. No external images, no hotlinked assets.
- Links and emails use the `.example` suffix only, e.g. `hello@emberline.example`, `https://emberline.example/legal`. Never use a real domain.
- Use only the measured hex values in §1, at most seven distinct values in the whole build. Tints are derived with opacity or colour-mixing from those values, never new hues.
- No proprietary font names. Describe and implement type by character: a clean grotesque sans for display and UI, a light editorial serif for large body text.
- Never invent an animation duration. Use exactly the millisecond values in §8A; anything marked "not recorded" must be implemented without a claimed measured value (choose a tasteful equivalent and do not present it as measured).
- No cookie banner, consent popup, newsletter modal, or geolocation prompt anywhere in the build.
- The enquiry form is front-end only: fields, validation states, and a success message, with no network submission.
- Keep the page a single scrollable document with anchor navigation; no routing, no extra pages.
- Respect `prefers-reduced-motion`: disable the loader, marquees, traces, and parallax, and show all revealed text immediately.

# Replica Specification

## §1 Palette and type

Measured palette (six hex values; white is used as a plain colour keyword for the brightest text and the loader fill):

- Page background, near-black navy: `#060819`. This is the dominant field colour for the hero, body, and loader.
- Raised background, warm charcoal: `#2f2b2d`. Used for the navigation bar surface and secondary panels.
- Deepest shadow tone: `#040613`. Used sparingly under overlays and at the foot of the page.
- Brand coral: `#eb7457`. Primary buttons, heading accents, text selection background, link underline hover, and small markers.
- Amber accent: `#e4a649`. A secondary warm accent for tiny highlights only; never a large fill.
- Pale sage-grey text secondary: `#dcddcf`. Muted paragraphs, captions, and footer meta text.
- Primary text is white at full opacity; borders are white at roughly 20% opacity; skeleton and hairline fills are white at roughly 10% opacity. Coral tints and shades are colour-mixes of `#eb7457` with white or black in 20% steps.

Selection style: coral background with the near-black navy as the selected text colour. A fixed film-grain overlay sits above everything at about 20% opacity with an overlay blend mode and a small repeating noise tile; it must never intercept clicks.

Type character: display and UI text use a neutral grotesque sans (light 300, regular 400, medium 500), tight and quiet. Large body and lead paragraphs use a light editorial serif with a Georgia-like fallback character, giving the page its bookish contrast against the technical sans. Headings are fluid, sized with clamp curves between a phone minimum and a desktop maximum: the hero/display line runs from about 3.5rem to 8rem, section headings from about 2.5rem to 6rem, sub-headings from about 1.5rem to 2.5rem, lead text from about 1.125rem to 1.925rem, body text from 1rem to 1.25rem, and small text from 0.875rem to 1rem. The hero headline and the footer wordmark are special: each is a single nowrap line sized at about 11.8% of its container width, so the word always spans the full measure edge to edge. Body text is balanced-wrapped; headings are not uppercase except for tiny eyebrow labels. Line-height is medium and calm; letter-spacing is normal. Borders are hairlines of roughly 0.094rem.

Layout system: a wide container with generous side gutters, a twelve-column feel for split sections, large vertical spacers between sections, and a faint full-height column grid of ten vertical hairlines fixed behind the content. Each grid line carries a short light "trace" segment that falls slowly down the viewport and fades in and out (see §8A). Sections alternate between plain navy and very slightly raised surfaces; cards are transparent with hairline borders rather than filled panels.

## §2 Loader and global chrome

On first visit only, a full-screen loader in the page background colour covers everything, above even the grain. Centred is the Emberline wordmark at about 120px wide: a ghost copy at 15% white opacity underneath, and a solid white copy on top that is revealed from the bottom upward by an animated clip inset, like a vessel filling. Scrolling is locked while the loader runs. When the fill completes, the whole loader fades and scales down slightly, then is removed and scrolling unlocks. On repeat visits within the same session the loader is skipped entirely and the intro timeline starts immediately. Under reduced motion, never show the loader.

Global chrome: the grain overlay, the ten-line column grid with falling traces, and smooth inertial scrolling that eases the page after wheel and touch input and stays synchronised with scroll-triggered animations. Anchor jumps should glide rather than snap. A fixed navigation bar (see §3) floats above the hero. There is no sidebar, no breadcrumb, and no back-to-top button.

## §3 Navigation

A fixed top bar on the raised charcoal surface. Left: the Emberline wordmark as a home link. Right: a compact link cluster — a primary pill button labelled "Contact us" that scrolls to the enquiry form, and a muted item labelled "AI Agents" with a small "Soon" tag, presented as not yet available (reduced opacity, no navigation). On load the logo drops in from slightly above while fading, followed by the link items in a quick stagger. Buttons in this bar use the small link-button style: text plus a small arrow icon that shifts on hover (see §8A). At phone width the bar keeps the logo left and the contact pill right; the "Soon" item may shrink but must not wrap onto a second line or overlap the logo.

## §4 Hero

A minimum-full-screen section. Background: `[Placeholder: hero background video — slow, dark, molten abstract flow, muted, looping, plays inline]` covering the whole section, with a dark overlay so type stays legible, plus a poster-frame placeholder behind it. The background layer scales down from slightly enlarged while fading in during the intro.

Top area: a small eyebrow row. The giant headline is one nowrap line, "Own your operating intelligence", sized to span the container width, set in the grotesque sans at display scale, white, with the final word optionally carrying the coral accent. Beneath it, a footer row inside the hero, laid out as a grid: on the left a small "Scroll to dig" cue with a downward arrow, acting as an anchor to the next section; in the middle or right, a large serif lead paragraph: "Turning hard-won operational know-how into proprietary AI infrastructure — through automation, custom engineering, expert-trained agents, and team adoption." Beside or below the lead sits the primary pill button "Here's how we can help" with its sliding arrow icon.

Intro choreography (after the loader, or immediately on repeat visits): logo and nav first, then the headline block rising from below with a fade, the background settling from its enlarged scale, the lead paragraph revealing line by line from behind masks, then the scroll cue and the button rising last. Exact timings are in §8A. Nothing in the hero loops except the background video and the grid traces.

## §5 Convictions

An eyebrow, "Here's how we can help" is not repeated here; instead the section opens with a two-line section heading, "Built on / Convictions", revealed line by line on scroll, beside a lead paragraph: "Ship faster and retire manual debt by turning the way your business actually works into systems you own outright." A text link "Explore our services" with an arrow sits under the lead.

Below, four bordered cards in a row on desktop (two-by-two on tablet, stacked on phone), each with a title and a short paragraph, no icons, no images:

1. "Own the intelligence" — "Most companies rent their software while their real asset — years of expertise, process, and judgement — sits in people's heads. We encode that asset into systems that belong to you."
2. "Free the people" — "Manual debt stalls talented teams. Remove the repetitive friction and people return to judgement, craft, and the work only they can do."
3. "Encode the know-how" — "Tools and models will keep changing. Your operating model should not have to. We write it into executable workflows that adapt as the stack evolves."
4. "Uncap the growth" — "Operational friction caps growth long before demand does. Cut the manual overhead and revenue can scale without headcount scaling beside it."

Cards have hairline borders, transparent fills, and generous internal padding. Hover states, if any, are subtle border or background shifts; no lift-and-shadow card clichés. Two rock-like decorative placeholders, `[Placeholder: dark rock formation, left edge]` and `[Placeholder: dark rock formation, right edge]`, bleed off the section edges and parallax at different rates while the section crosses the viewport, one also rotating slightly.

## §6 Marquee bands

Two full-bleed marquee rows, one directly under the convictions and acting as a divider. Each row is a repeating sequence of short terms separated by small arrow glyphs. Row one moves left, row two moves right. Invented terms for row one: "Know-how", "Expertise", "Decision logic", "Engineering", "Automation", "AI agents". Row two may repeat the same set in a different order. Type is large display sans, white, with the arrows in coral. The bands loop seamlessly with duplicated content, drift continuously, and — the distinctive behaviour — reverse direction in sympathy with scroll direction: scrolling down drives them one way, scrolling up flips them, and the whole band also translates slightly across the viewport as it passes through. Speed scales down on smaller screens. Under reduced motion the bands are static text rows. The marquee must never cause horizontal page scroll.

## §7 Method — tailored systems

Section heading in two lines, "Tailored / AI systems", with a serif sub-line: "Strategy, workflow automation, and change management." An eyebrow or small label reads "Encode your know-how". Then three numbered method rows, each a wide row with a large index numeral, a heading, and a paragraph; rows are separated by hairlines and may sit beside a sticky label column on desktop:

- "01 — Audit & blueprint": "We map how the business really runs — the undocumented rules, exceptions, and decision logic — find where manual work eats the margin, and draw the architecture that replaces it."
- "02 — Custom engineering": "We build the right shape for your context: trained agents, automated workflows, a custom backend, or a blend — engineered around your logic and owned by your company."
- "03 — Change management": "New systems meet old habits. We work inside your teams to embed the workflows into daily reality, so adoption is a fact, not a hope."

Headings reveal line-masked on scroll. Numerals are large, muted, and set in the sans; body copy is serif lead size. On phone the numeral moves above the heading and rows stack with the same hairline rhythm.

## §8 Strata and expertise slider

A transitional heading, "Reshaping / every strata", with a short line: "Emberline dissolves silos and restores flow across the whole organisation." A link, "Learn more about our expertise", follows.

Then the expertise block: heading "Core expertise" and a lead, "Scale what your senior people know into an asset the whole company can use." Below is a horizontal slider of five expertise cards, draggable and swipeable, showing roughly two and a half cards on desktop and one card with a peek of the next on phone. Controls: previous and next arrow buttons (previous disabled at the start) and a fraction indicator in large type, e.g. "1 / 5". Keyboard arrows work when the slider is in view; mouse-wheel over the slider advances it along its axis; clicking a partially visible card does not jump to it. Invented cards, title plus one sentence each:

1. "Revenue operations" — "Give deal teams their hours back for complex negotiations and the relationships that actually close."
2. "Knowledge systems" — "One unified organisational memory powering every team, workflow, and agent."
3. "Professional services" — "Agents and workflows built around your methodology, delivery process, and quality bar."
4. "Product design" — "Design agents trained on your system, patterns, and standards, so output scales without diluting taste."
5. "Operational excellence" — "AI-assisted internal processes that lift execution, coordination, and follow-through."

Slider cards match the convictions card style. Slide transitions use the measured 600ms speed in §8A. The slider track must not trap vertical page scrolling on touch devices.

## §9 Stack and security

Heading "Robust stack / & security" with the line "Technology architected to scale intelligence with sovereignty, resilience, and control." Beside or below the text is `[Placeholder: layered stack illustration — stacked translucent strata with a glowing core]`, a wide illustrative panel. Under it, a checklist of four items with small coral markers, in two columns on desktop and one on phone:

- "Custom AI infrastructure"
- "Intelligent workflow orchestration"
- "Human-in-the-loop validation"
- "Sovereign and regulation-ready by design"

Keep this section quiet: no logos, no badges, no certification seals.

## §10 Contact

Heading across two lines: "Secure your sovereignty." then "Let's architect your intelligence", with the second line allowed a coral accent word. A short paragraph sets the tone: "Driven by a quiet energy that redraws market maps, Emberline is a small, discreet team. We work beneath the surface and focus on building and shipping."

The enquiry form sits in a bordered panel. Fields, each with a visible label and a required asterisk where marked: First name*, Last name*, Email*, Company*, "How can we help?" (textarea), and a "Horizon" select with options "Immediate shift (under 1 month)", "Next quarter (1–3 months)", and "Strategic roadmap (6+ months)". A required consent checkbox with invented wording: "I agree to the processing of my details so Emberline can reply to this enquiry." Submit is the primary coral pill, "Submit your project". The form fades in once rendered. On submit with valid fields, replace the form with a thank-you message, "Thanks for submitting the form.", plus a secondary button "Send another message" that resets back to an empty form. Invalid fields show inline error text under the field; the page must not reload. A direct email alternative, `hello@emberline.example`, may sit beside the form. No real submission occurs.

## §11 Footer

The footer opens with the giant nowrap wordmark line, "Own your operating intelligence", sized to the container width exactly like the hero headline, in white. Below, a meta row: left, "© {current year} Emberline. All rights reserved." with the year generated at runtime; centre or right, three small links — "Legal notice", "Cookie policy", "Privacy policy" — pointing at `https://emberline.example/legal`, `https://emberline.example/cookies`, and `https://emberline.example/privacy`; and a language pair "En / Fr" with "En" marked current and "Fr" inert or linking to `https://emberline.example/fr`. Footer links fade slightly on hover. The footer background may deepen to the darkest tone. No social icons, no newsletter field, no sitemap columns.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means no measured value was observed; do not present a substitute as measured.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| First load | Loader wordmark fill | Clip inset reveals the solid wordmark bottom-to-top, ease-in-out | 1800ms |
| Loader complete | Loader overlay | Fade out while scaling to about 0.92, then removed; scroll unlocks | 500ms |
| Intro, after loader | Nav logo | Rise from 30px above with fade, strong ease-out | 600ms |
| Intro | Nav link items | Rise and fade, staggered 40ms apart | 600ms each |
| Intro | Hero headline block | Rise from 80px below with fade, children staggered 200ms | 2000ms |
| Intro | Hero background layer | Settle from scale 1.08 and fade in | 1800ms |
| Intro | Hero lead paragraph lines | Line-masked rise, staggered 100ms | 900ms each |
| Intro | Scroll cue and hero button | Rise from 30px below with fade | 600ms |
| Intro | Column grid overlay | Fade in | 1800ms |
| Scroll into view, once | Section headings | Line-masked rise from 110% offset, staggered 100ms, strong ease-out, starting when the heading top reaches 80% of viewport height | 800ms each |
| Continuous | Grid line traces (ten lines) | Light segment falls the full viewport height, fading in to 35% opacity and out at the end, linear, infinite; per-line durations 8000, 10000, 7000, 11000, 9000, 12000, 6500, 10500, 8500, 9500ms with delays 0, 3000, 6000, 2000, 8000, 4000, 10000, 1500, 7000, 5000ms | 6500–12000ms |
| Scroll through section | Rock decorations | Parallax vertical drift (about 300px of travel) with slight rotation, scrubbed to scroll with smoothing | not recorded (scroll-scrubbed) |
| Continuous + scroll | Marquee bands | Seamless horizontal loop, direction reverses with scroll direction, band also translates across viewport while passing; speed derived from content width, halved on tablet, quartered on phone | not recorded (width-derived) |
| Drag, swipe, wheel, arrows, keys | Expertise slider | Slide transition between cards | 600ms |
| Hover / focus | Primary pill button arrow icon | Icon slides via margin shift, custom cubic-bezier(0.637, 0.153, 0.164, 0.931) | 500ms |
| Hover / focus | Primary pill button underline line | Line scales horizontally, cubic-bezier(0.625, 0.05, 0, 1) | 500–525ms |
| Hover | Small link-button arrow icon | Icon transform shift | 200ms |
| Hover | Primary button surface | Background and text colour swap | 300ms |
| Form rendered | Enquiry form panel | Opacity fade-in once ready | 400ms |
| Hover | Footer meta links | Opacity dip toward 50% and back | 200ms |
| Page scroll | Whole document | Smooth inertial scrolling synchronised with scroll triggers | not recorded |
| Submit success | Form panel | Content swaps to thank-you message with reset button | not recorded |

Easing character overall: strong ease-out for entrances, ease-in-out for the loader, linear for traces and marquees, and the two custom cubic-bezier curves above for button micro-interactions. No bounce, no elastic, no spring overshoot anywhere.

## Responsive

Two rendered viewports were verified: desktop at 1440×900 and phone at 390×844; both loaded the full page (desktop page height about 7037px, phone about 6685px) with the same section order. Stylesheet breakpoints sit at 991px, 767px, and 479px. Behaviour to implement: the hero headline and footer line stay single nowrap lines and shrink with container width at every size; conviction cards go four-across, then two, then one; the method rows stack numeral-over-heading on phone; the slider shows a peek of the next card on phone and keeps its fraction indicator; the stack checklist collapses to one column; the form fields stack full-width; marquee speed quarters below 479px and halves below 991px; rock decorations shrink and may crop further off-canvas but must not overlap body text. The nav keeps logo plus contact pill on one line at 390px. No horizontal scrolling at any width; the marquees and decorations are clipped by their sections. Tablet widths between the two verified viewports were not separately rendered, so treat the 767–991px behaviour as inferred from the breakpoints rather than directly observed.

## What does not exist

No pricing section, no plans, no checkout, and no product catalogue. No blog, news list, case-study grid, client logo wall, testimonial carousel, team photos, or founder portraits. No statistics counters, charts, dashboards, or interactive demos. No search, no account or login, no language content beyond the En/Fr footer pair, and no second page of any kind. No cookie or consent banner, no newsletter popup, no chat widget, no exit-intent modal. No light theme and no theme toggle. No social feed embeds and no external media of any kind — every visual is a labelled placeholder.

## Build

Build one self-contained page: semantic landmarks (header, main, sections with labelled headings, footer), the loader, grain, and grid overlays as decorative layers hidden from assistive technology, and the form with real labels, required attributes, and inline error text. Implement smooth scrolling, line-masked heading reveals, parallax decorations, marquees, traces, and the slider with a small amount of vanilla script or any animation library; behaviour and timings matter, not the tooling. Keep all copy exactly as invented above. Use only the §1 hex values plus white and opacity derivatives. Placeholder media are bordered boxes with centred labels and the aspect ratios implied by their sections (hero video full-bleed, stack illustration wide, rocks tall). Ensure the loader never blocks content if scripts fail: content must be visible without JavaScript, with the loader absent. Focus states use a visible white outline offset from the element. The "Soon" nav item is aria-disabled and not focusable as a link.

## Verify

Check at 1440×900 and 390×844: loader fills then exits on first load and is skipped on same-session reload; hero headline spans the container on one line without wrapping or clipping; nav, headline, lead lines, cue, and button enter in the §8A order and timings; headings reveal once when scrolled to; traces fall continuously at differing speeds; marquees loop seamlessly, oppose each other, and reverse with scroll direction; rocks parallax without covering text; slider drags, arrows disable at the ends, fraction updates, and vertical touch scroll still works over it; form validates inline, shows the thank-you state, and resets via "Send another message"; footer year is current and links use `.example` addresses; no horizontal scrollbar appears; reduced-motion shows a static, fully readable page; and a text search of the build finds no real brand names, no real domains, and no hex values outside the §1 set.
