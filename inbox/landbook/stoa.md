---
title: Portico Works — Software, Maintenance and AI Training Consultancy
sourceUrl: https://stoa.solutions
siteType: Business & Services
author: agot
tags: editorial consultancy, oversized display type, film player, expertise cards, newsletter panel
foreignCopy: true
---

# Portico Works — Software, Maintenance and AI Training Consultancy

## Role

You are a senior front-end engineer and motion designer building a single-page consultancy homepage. You work from measured values only: every colour, size, duration, delay, stagger and easing in this specification is an exact number, and anything marked "not recorded" is implemented with the stated fallback rather than an invented flourish. Where a value carries a source label — rendered capture, measured CSS, or script literal — that label tells you how firmly the number is known; rendered values win over stylesheet values, and stylesheet values win over script literals.

## Goal

Build the homepage of Portico Works, a fictional technology consultancy that builds software, maintains it over years, and trains teams to use artificial intelligence with judgement. The page is a long, warm-paper editorial scroll: a quiet header with a hairline rule, a two-column hero with a display-size headline and an architecture image, three expertise cards, a sixteen-by-nine brand film with a custom player and a written transcript, an AI training section, a home-care product case study with a scroll-driven instrument reveal, a teaser for an in-house music application, a dark approach band, a newsletter panel, and a plain footer. All brand names, products, people and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the consultancy name Portico Works, the invented product names VisitKit and Loopwell, and the invented training partner Brightpath Institute exactly as written. Do not substitute real companies, real people or real places.
- No currency symbols anywhere. Any amount of money is written out in words, for example "a maintenance retainer from nine hundred pounds a month".
- Media are labelled placeholder panels, never photographs of people. The film area is a muted, inline placeholder panel with a centred play control and a poster-colour background; if you wire a real video element, keep it muted by default, playsinline, preload-none and lazy-loaded behind the cover.
- Contact details are fictional. The only email address is hello@porticoworks.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files, no references to source material. Fonts may be loaded from a public font CDN or substituted with the named fallbacks.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table; the measured stylesheet already collapses most motion under that setting, and your build must do the same.
- Keyboard access: every interactive element is reachable by tab, the film cover and transcript summary are real buttons or native disclosure elements, and focus rings use a 2px solid #bd3b12 outline offset by 4px.
- Capture status, stated plainly: rendered-motion capture of the reference page succeeded on the third attempt. The first two attempts loaded the page fully and sampled frames but recorded zero animation events; the third attempt recorded two rendered events — the hero settle and the hero fallback fade — with frame samples confirming the exact start and end values. Every other timing below is measured CSS or a script literal and is labelled as such. Nothing unobserved has been invented to fill a gap.

# Replica Specification

## §1 Palette and type

Measured palette (CSS custom properties on the root element):

- Paper: #faf9f6 (page-adjacent panels, music teaser background).
- Background white: #ffffff (body background, header background).
- Chalk: #f5f3ee (expertise cards, newsletter band, film frame backing, footer band).
- Secondary wash: #eeebe5. Line grey: #dedbd4. Border: #dad8d1.
- Ink: #20201e (body text, headings, logo, dark approach band background).
- Muted ink: #65655e (secondary text, captions, mono labels). Soft ink: #4c4c46. Hover ink: #393935 (film play control hover).
- Signal orange: #f15a24 (one accent word in the hero headline, logo mark, small markers).
- Deep orange: #bd3b12 (link hover, focus ring, transcript hover).
- Destructive red: #a63128, reserved for form errors. Success green #256346 and warning ochre #8a5700 appear only inside form feedback states.
- Radius: 4px on controls, 8px on cards. Page gutter 20px minimum, widening with safe-area insets; content container is the smaller of 1200px and the viewport minus twice the gutter, centred.

Type:

- Sans: Manrope, falling back to Arial, Helvetica, sans-serif. Variable weight, used at 500 for display and 400–600 for text.
- Mono: IBM Plex Mono, falling back to Courier New, monospace. Used for eyebrows, counters, captions and the film time readout.
- Body: 16px, line-height 1.6, antialiased.
- Hero headline: clamp(88px, 13vw, 176px), weight 500, line-height 1.05, letter-spacing -0.075em. One word or short phrase inside it is coloured #f15a24; the rest is ink.
- Section headings: weight 500, letter-spacing -0.065em, line-height 1.1, sized between clamp(36px, 4.7vw, 66px) and clamp(44px, 4.8vw, 68px) depending on section.
- Card titles: 32px to 40px, weight 500. Body copy inside cards 15px. Small text runs 10px, 11px, 12px, 13px and 14px; mono eyebrows are 10px to 11px, uppercase, letterspaced.
- Control height 52px, horizontal control padding 26px, control icon size 18px.

## §2 Header

- The header is absolutely positioned over the top of the page, full width, z-index 20, transparent background, with safe-area top padding.
- Inner row: height 104px, flex, space-between, gap 32px, bottom border 1px solid ink at roughly thirteen percent opacity (#20201e21), inside the 1200px container.
- Left: the wordmark as an inline SVG-style logo lockup, ink on transparent, linking to the top of the page. A skip link ("Skip to content") precedes it for keyboard users and is visually hidden until focused.
- Right: a horizontal nav of seven text links — Expertise, AI Training, VisitKit, Loopwell, Alder, Unbound, Contact. The first three and Contact scroll to sections on this page; Loopwell, Alder and Unbound are product pages represented here as plain links to placeholder routes.
- Nav links are 14px to 15px, ink, with the underline-grow hover described in §8A row 6. There is no call-to-action button in the header and no background blur; the header does not stick — it scrolls away with the hero.
- Below 900px the nav collapses behind a menu trigger; the opened menu is a full overlay panel whose entrance, link stagger and exit are measured in §8A rows 13–15. The trigger itself is hidden on desktop.

## §3 Hero

- Two-column grid, columns 1.1fr and 1fr, vertically centred, minimum height the larger of 820px and 100svh, padding 172px top and 106px bottom, inside the 1200px container.
- Left column (the copy block, position relative, z-index 2): a mono eyebrow reading "Technology and transmission" with 36px bottom margin; the headline "Build the tools. Pass on the mastery." set across four short lines with the final word in signal orange; a 16px supporting line, "Software development, long-term maintenance and practical AI training."; and one primary control labelled "Explore our expertise" that scrolls to §4.
- The primary control is a 52px pill-or-rectangle button, ink background, white text, 26px horizontal padding, with a small arrow icon that translates on hover (§8A row 5) and a two-layer background sweep behind the label (§8A row 4).
- Right column: a tall architecture placeholder panel (labelled "Architecture image placeholder") with a decorative traverse motif — a thin horizontal rule with three small vertical ticks — repeated as a brand device. A fallback layer sits over the image and fades out once the real media is ready (§8A row 2).
- On load, after hydration and only while the page is scrolled no more than 32px, the whole copy block performs one settle: opacity 0.94 and translateY(4px) to opacity 1 and translateY(0), 450ms, cubic-bezier(0.2, 0.7, 0.3, 1), no delay (§8A row 1, rendered capture). It runs once; scrolling or focusing inside the block cancels the remaining animation cleanly.
- A small mono counter "01 — 04" and the line "Clarity, built." sit under the hero columns as a section index device. There is no scroll indicator arrow and no marquee.

## §4 Expertise

- Section padding 80px vertical. Heading row: flex, space-between, aligned to the baseline end, gap 40px, 54px bottom margin. Left: mono eyebrow "01 / Our expertise". Right: the two-line heading "From idea to use. And for everything after."
- Three cards in a grid of three equal columns, gap 24px. Each card: chalk background at eighty-eight percent opacity over paper, 8px radius, 32px padding, column flex.
- Card anatomy: a marker row (space-between, 32px bottom margin) holding the number "01", "02" or "03" in mono and a small traverse motif; a 32px title; 15px body copy; and a short list of three capabilities in 13px.
- Card one, "Build.": "Design applications that simplify the work and answer a concrete need." Capabilities: Web applications; Business tools; Integrations.
- Card two, "Sustain.": "Maintain, evolve and document your tools so they stay reliable and useful." Capabilities: Maintenance; Evolution; Support.
- Card three, "Teach.": "Train people on AI from their own workflows, with practice and a critical eye." Capabilities: AI training; Workshops; Autonomy.
- On hover, the traverse motif inside a card slides horizontally over 460ms with cubic-bezier(0.2, 0.7, 0.3, 1) (§8A row 7). Cards do not lift, tilt or gain shadow.
- A full-width mono strip under the grid repeats the strapline "Portico Works in motion — clarity, built." as a divider into the film section.

## §5 Brand film

- A sixteen-by-nine film frame, full container width, chalk backing, 80px bottom padding on the section. In portrait viewports the frame switches to nine-by-sixteen with width capped at 41.625svh.
- Before playback the frame shows a cover image (labelled placeholder, object-fit cover, centred at fifty-four percent height) with a centred dark play control: ink background, white text, 18px gap between icon and label "Play the film", translating to the exact centre of the frame. Hover or keyboard focus changes its background to #393935 over 160ms (§8A row 8).
- A small mono badge in the bottom-right of the cover reads "Sound off" with 6px by 8px padding, because the film starts muted.
- Once playing, the video fills the frame with object-fit contain on chalk; a status pill appears bottom-left inside the frame, a toolbar under the frame carries play or pause, a mono time readout "00:00 / 00:15", a sound toggle, and a "Text version" disclosure.
- The transcript disclosure expands in place: summary in mono 10px, body text 13px at line-height 1.8, indented with a left rule. Its copy describes the film in words — logo and orange shapes animating with interface fragments and paper textures, instrumental music, no speech — followed by the three spoken lines "Build. Tools that serve your work.", "Sustain. A system that is followed. A handover that is clear.", "Teach. Understand. Try. Verify." and the closing line "Portico Works. Clarity, built. Build. Teach."
- A glow canvas sits behind the frame, inset by negative nine percent vertically and negative five percent horizontally, height one hundred and eighteen percent, pointer-events none, blurred; it tints the page around the film with the film's dominant colour. The video element itself fades from opacity 0 to 1 over 240ms once it reports ready (§8A row 9).
- If the film fails to load, an error panel replaces it: 14px text at line-height 1.8 with an underlined retry link. There is no autoplay with sound, no loop, and no picture-in-picture prompt.

## §6 AI training

- Two-column grid, equal columns, gap 88px widening to 100px on wide screens, vertically centred, section padding 82px top and 90px bottom.
- Left: a workshop photograph placeholder (labelled, no people) with the traverse motif overlaid at one corner.
- Right: mono eyebrow "02 / AI training"; heading across three lines, "Understand. Practise. Gain autonomy."; body copy posing a concrete question — how to check that an AI summary stays faithful to the source file — and pointing to the exercise programme run with Brightpath Institute; then a primary control "Share your AI training needs" linking to a placeholder form route, and a secondary text link to the partner programme.
- No prices, dates or cohort sizes are shown in this section; the only conversion path is the form link.

## §7 Case study — home-care kit

- Header row: mono eyebrow "Web redesign and 3D animation", then the product name "VisitKit." as a display heading, then a question as the lead paragraph: what does a home-care nurse carry on a visit, and how scrolling the product page opens the carry case and reveals the teleconsultation instruments one by one.
- A second film frame, same player pattern as §5, labelled "Watch the film", duration readout "00:48", with its own cover placeholder and play control whose hover is the same 160ms background change (§8A row 8).
- Two process notes in columns under the film. First, "Modelling and animation": the carry case, the hard shell, the folding cabinet and the cargo bike were modelled and animated in a 3D suite by the project's modelling artist. Second, "Development": a component maps each scroll position to one frame of the rendered sequence, so a visitor can deploy the tray, stop on an instrument, and scroll back. Body text 15px, headings 18px.
- The scroll-scrubbed sequence itself belongs to the product page, not this homepage; here it is represented only by the film and the two notes. Do not build a scroll-jacked sequence on this page.

## §8 Music application teaser

- Paper background #faf9f6, grid of one flexible column plus a fixed 300px column, gap 40px, 100px vertical padding, vertically centred.
- Left: mono eyebrow "A Portico Works product"; display heading "Loopwell." at the hero type settings; one line, "A music library and a conversational DJ, for desktop."; and a text link "Discover the application" with the arrow hover of §8A row 6.
- Right: the application icon as a labelled placeholder panel in the 300px column, 8px radius.
- The teaser is deliberately quiet: no screenshots carousel, no feature list, no download badges.

## §8A Motion Table

Source labels: [rendered] means recorded by rendered-motion capture; [CSS] means measured in the stylesheet; [script] means a literal read from the script bundles. Capture status: rendered capture succeeded on the third attempt (attempts one and two loaded the page and sampled frames but recorded zero animation events; attempt three recorded rows 1 and 2 with frame samples). Smooth scrolling: a smooth-scroll library is loaded but configured with wheel smoothing off, touch sync off and anchor handling off, so ordinary wheel and touch scrolling are native; only programmatic scroll-to-section is animated, 850ms, or 450ms under reduced motion [script]. There is no scroll-linked parallax, no reveal-on-scroll system, and no marquee anywhere on the page — sections are simply present.

| # | Element and trigger | Property, from → to | Duration | Delay / stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Hero copy block, once after hydration, only if scrollY ≤ 32px | opacity 0.94 → 1, translateY(4px) → 0 | 450ms | 0ms | cubic-bezier(0.2, 0.7, 0.3, 1) | [rendered] + [script] | 300ms, opacity only, no translate |
| 2 | Hero media fallback layer, when real media is ready | opacity 1 → 0 | 600ms | 0ms | ease | [rendered] + [CSS] | instant swap |
| 3 | Primary control base state, hover and focus | colour, border-colour, background-colour; transform | 180ms; transform 140ms | 0ms | ease (not further specified) | [CSS] | 0.01ms collapse |
| 4 | Primary control background sweep layers (::before, ::after), hover | transform scaleX 0 → 1 (origin flips per layer) | 320ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | [CSS] | no sweep, colour change only |
| 5 | Primary control arrow icon, hover | transform translate(2px, -2px) direction | 240ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | [CSS] | static icon |
| 6 | Text link underline and arrow, hover | underline scaleX 0 → 1, 320ms; arrow translate, 240ms; link colour 240ms | 320ms / 240ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | [CSS] | underline appears instantly |
| 7 | Expertise card traverse motif, card hover | transform translateX slide | 460ms | 0ms | cubic-bezier(0.2, 0.7, 0.3, 1) | [CSS] | motif static |
| 8 | Film play controls (both films), hover and focus-visible | background-colour ink → #393935 | 160ms (brand film) / 200ms (case film) | 0ms | ease | [CSS] | instant |
| 9 | Film video element, when ready flag set | opacity 0 → 1 | 240ms | 0ms | ease | [CSS] | instant |
| 10 | Film toolbar buttons and transcript summary, hover | colour and background-colour | 160ms | 0ms | ease | [CSS] | instant |
| 11 | Form fields, focus | border-colour and background-colour | 160ms | 0ms | ease | [CSS] | instant |
| 12 | Contact dialog overlay, open / close | overlay opacity 0 → 1, 180ms ease-out; dialog opacity 0 → 1 with translateY(8px) → 0, 240ms cubic-bezier(0.2, 0.8, 0.2, 1); close reverses at 160ms ease-in | 180ms / 240ms / 160ms | 0ms | as listed | [CSS] | dialog appears without travel |
| 13 | Mobile menu panel, open / close | opacity 0 → 1, translateY(-12px) → 0 on open; reverse to translateY(-8px) on close | 280ms open / 180ms close | 0ms | cubic-bezier(0.22, 1, 0.36, 1) open, ease-out close | [CSS] | panel toggles instantly |
| 14 | Mobile menu links, menu open | opacity 0 → 1, translateY(8px) → 0, each link | 180ms | 40ms, then 60ms, 80ms, 100ms by position; footer 100ms | cubic-bezier(0.22, 1, 0.36, 1) | [CSS] | all links visible immediately |
| 15 | Mobile menu links, menu close | opacity → 0, translateY(0) → -6px | 100ms | 0ms | ease-out | [CSS] | instant |
| 16 | Programmatic scroll to section (nav and hero control) | scroll position to target section top | 850ms | 0ms | library default (not recorded) | [script] | 450ms |
| 17 | Active press state on primary control | transform scale down slightly | 80ms | 0ms | ease | [CSS] | no scale |

Not recorded, and therefore not to be invented: any entrance animation for sections below the hero (none exists in the stylesheet and none was captured); the exact easing curve of the programmatic scroll; the glow canvas colour-sampling rate; hover behaviour of the music teaser icon. The global reduced-motion rule in the measured stylesheet collapses every transition and animation to 0.01ms; replicate that behaviour rather than hand-tuning each row.

## §9 Approach band

- Full-width dark band, ink background #20201e, white text, 64px vertical padding.
- Two-column grid, equal columns, gap 88px, vertically centred. Left: mono eyebrow "How we work" in muted light grey, then the heading "Care, down to the details." Right: two short paragraphs — "Document, explain, hand over." and "So the tools stay in your hands." — at 18px to 22px, followed by the traverse motif in orange.
- No statistics, no client logos, no testimonial. The band is a statement, not evidence.

## §10 Newsletter and contact

- Chalk band #f5f3ee, vertical padding clamp(64px, 8vw, 112px). Grid: 1.15fr and 1fr, gap clamp(48px, 7vw, 112px), vertically centred.
- Left: mono eyebrow "Portico Works / Newsletter"; heading "The next training sessions. News from Portico Works."; body copy promising workshop dates, topics in preparation and projects taking shape, delivered to the inbox, with the reassurance "News when there is news."
- Right: an email field (52px height, 4px radius, border #898980, focus border deep orange over 160ms per §8A row 11) and a subscribe control using the primary control pattern. Under the form, a fallback line explains that without scripts the reader can write to hello@porticoworks.example instead, and that address must stay mid-sentence in your copy too.
- Below the newsletter grid, a contact block: heading "One conversation to start.", the same fictional email written as a large text link with the §8A row 6 underline, and a primary control "Write to Portico Works" that opens the contact dialog of §8A row 12. The dialog contains name, email and message fields, a honeypot field hidden from sighted users, and success, warning and error states coloured #256346, #8a5700 and #a63128.

## §11 Footer

- Paper background, 56px top and 24px bottom padding, top hairline in #dedbd4.
- Left: orange logo mark. Centre: copyright line "© 2026 Portico Works" and the site address written as plain text. Right: text links "Your data", "Privacy", "Back to top", plus a professional-network link. The back-to-top link uses the programmatic scroll of §8A row 16.
- Footer text 13px, muted ink, links ink on hover with a 180ms colour transition. No sitemap columns, no social icon row beyond the single network link.

## Responsive

- Breakpoints measured in the stylesheet: 1100px, 900px, 899px, 799px, 699px, 599px, 480px and 359px, plus hover-capability and reduced-motion queries. The two that matter most are 899px (tablet) and 599px (phone).
- At and below 899px: hero grid collapses to one column with the media panel after the copy; expertise grid becomes one column with 16px gap; training, approach and newsletter grids stack; section heading rows stack with 40px bottom margin; the nav is replaced by the menu trigger and overlay of §8A rows 13–15.
- At and below 599px: hero minimum height is released, top padding drops to roughly 120px; headline follows the clamp down to its 88px floor and below it via viewport width — rendered capture at 390px wide measured the headline at 51.48px with no horizontal overflow and a total page height of 6637px. Film frames in portrait switch to nine-by-sixteen capped at 41.625svh wide. Card padding drops from 32px to 24px; control height stays 52px so touch targets hold.
- At and below 359px: eyebrow and caption text tightens, the film toolbar wraps, and the newsletter form stacks field above button at full width.
- Hover-only effects (rows 4–8 of §8A) are gated behind hover-capable, fine-pointer media queries; on touch devices the same elements change state instantly on tap.

## What does not exist

- No sticky or shrinking header, no mega-menu, no search.
- No reveal-on-scroll, parallax, marquee, cursor follower or page-transition curtain. The only entrance motion on the whole page is the hero settle of §8A row 1.
- No pricing table, no client logo wall, no testimonials, no statistics band, no team grid, no photographs of people.
- No cookie banner in the initial viewport; consent, if implemented, is deferred and must not shift layout.
- No chat widget, no back-to-top floating button, no language switcher.
- No autoplay film with sound; both films wait behind covers.

## Build

- One self-contained page: semantic header, main with eight sections in the order §3 to §10, and footer. Use CSS custom properties for the §1 palette and the two font stacks; load Manrope and IBM Plex Mono from a public font CDN with the named fallbacks.
- Implement motion with plain CSS transitions and keyframes plus one small script for the hero settle (Web Animations API, values in §8A row 1), the film players, the mobile menu, the contact dialog and programmatic scrolling. A smooth-scroll library is optional; if used, configure wheel smoothing off and touch sync off to match the measured behaviour, and use it only for scroll-to-section at 850ms. Free alternatives that satisfy every row: native CSS plus the Web Animations API alone, with scroll-behavior smooth as the fallback for row 16.
- The glow canvas behind the film frame may be a static blurred gradient panel in chalk and orange if colour sampling is out of scope; it must never intercept pointer events.
- All images are labelled placeholder panels with the exact aspect ratios stated; the two film areas are muted placeholder panels with working play, pause, mute and transcript controls wired to a placeholder state.
- Honour the capture status note in the Rules: rows 1 and 2 are rendered fact, the rest are measured stylesheet or script values, and the not-recorded list in §8A stays unimplemented rather than embellished.

## Verify

- Headline at 1440px wide measures between 150px and 176px, letter-spacing visibly tight, exactly one orange word; at 390px wide it measures about 51px with no horizontal scrollbar.
- On load at the top of the page the hero copy settles once from slightly transparent and 4px low; reloading while scrolled down does not replay it.
- Hovering the primary control sweeps its background in 320ms and nudges the arrow in 240ms; pressing it scales it down within 80ms.
- Both film covers show a centred play control that darkens to #393935 on hover; the transcript opens in place and the time readout uses the mono font.
- The mobile menu at 390px opens in 280ms with links staggering at 40ms, 60ms, 80ms and 100ms delays, and closes in 180ms.
- With reduced motion enabled, every transition collapses to effectively instant, the hero settle becomes a 300ms opacity-only fade, and scroll-to-section takes 450ms.
- Search the finished page source: the fictional email appears only mid-sentence, there are no currency symbols, no telephone numbers, no photographs of people, and no brand name other than Portico Works, VisitKit, Loopwell, Alder, Unbound and Brightpath Institute.
