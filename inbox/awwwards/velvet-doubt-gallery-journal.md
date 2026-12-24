---
title: Velvet Doubt — An Independent Gallery Journal
sourceUrl: https://www.deepbeautykikomilano.com/
siteType: Landing Page
author: tole
tags: editorial, gallery, exhibition, journal, photography
---

# Velvet Doubt — An Independent Gallery Journal

## Role

You are a front-end developer building a single, long-form editorial landing page for a fictional independent journal that documents one fictional photography exhibition. You work with semantic HTML, modern CSS, and a small amount of vanilla JavaScript only where an interaction genuinely needs it. Most of the page's character comes from typography, colour, generous spacing, and one slow, looping hero crossfade — not from heavy scripting.

## Goal

Build a calm, book-like homepage that reads like the opening chapter of a printed exhibition catalogue. A visitor should understand within the first screen that this is an independent editorial project about a single show, then be led downward through: an argument for why the show matters, a factual summary table, a six-room gallery mosaic, a credits section, a note about a virtual tour, a statement of what the journal does, three journal essay cards, and a dark footer with contact details. The page must feel quiet and confident: cream paper tones, deep teal-green ink, serif display headings, and photographs treated as labelled placeholder boxes rather than real images.

## Rules

- Fictional content only. The journal is called "Velvet Doubt". The exhibition is called "Velvet Doubt: The Question of the Face". The venue is the fictional "Hall of Lenses" in the fictional city of Alderport. People, organisations, dates, and addresses in this specification are invented; use them as written and do not substitute real names.
- Every photograph is a labelled placeholder box: a solid or softly graded rectangle with a short centred caption in small caps describing the intended image, for example "[ Placeholder — visitor before a large framed portrait ]". Never hotlink, embed, or invent URLs for real photography.
- Email addresses and links use the reserved ".example" domain only, for example "letters@velvetdoubt.example" and "https://velvetdoubt.example/rooms". Never use a real domain.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, borders, and gradients; express tints and shades with opacity over those colours instead.
- Do not name or load any proprietary typeface. Describe and implement type by character only: a warm, high-contrast serif for display headings, a humanist sans-serif for body text, and an italic serif for pull-quotes, captions, and the hero caption pill.
- No cookie banner, consent bar, newsletter pop-up, age gate, or modal of any kind. Nothing interrupts reading.
- Motion is restrained and fully specified in §8A. Implement exactly the durations and easings given there; do not add scroll-jacking, parallax, entrance reveals, marquees, or cursor effects.
- Respect "prefers-reduced-motion": the hero crossfade and caption cycle stop entirely, card hovers lose their transforms, and transitions become instant.
- The page is one document with in-page anchor links. Navigation items scroll to sections on the same page; they do not load other pages.
- Keep the layout usable with JavaScript disabled. The only scripted behaviour allowed is the mobile menu toggle, and even that must degrade to a visible list of links.

# Replica Specification

## §1 Palette and type

The palette is a warm paper-and-teal scheme. Exactly seven colours are permitted:

- Paper cream `#F2EBE3` — the page background and the light sections.
- Ink `#1F2023` — body text on cream.
- Teal accent `#429C91` — links' underlines, small rules, focus rings, and hover halos.
- Deep teal `#18584E` — primary buttons, section sub-headings, and card titles on light ground.
- Gallery dark `#102C2B` — the hero backdrop, the dark statement band, the virtual-tour cover, and the footer ground.
- White `#FFFFFF` — text on dark grounds and the lightest card surfaces.
- Pale mint `#D5F1E4` — the hover fill of the circular arrow badge on room cards and other soft highlights.

Gradients are built only from these: the hero veil darkens from transparent to gallery dark; room-card captions fade from transparent to gallery dark; the footer fades from gallery dark toward deep teal. Shadows are ink or gallery dark at low opacity.

Typography, by character:

- Display serif: warm, slightly old-style, high stroke contrast, semibold. Used for the site title, all headings, and room names. Headings are fluid: the main title runs from about 30px on small screens to about 46px on desktop with a line-height near 1.15 and balanced wrapping; section headings run about 24–34px with line-height near 1.2; sub-headings about 19–22px.
- Body sans: humanist, open apertures, regular weight, 16–18px, line-height about 1.7. Paragraphs are kept to a readable measure, roughly 65 characters, even inside wide containers.
- Italic serif accent: used for the hero caption pill (about 19px), pull-quotes, room-card captions (about 25px on desktop), and the large italic statement inside the dark band (about 42px). This voice always signals "the journal speaking", as opposed to facts.
- Small caps labels: 12px, semibold, letter-spacing about 0.13em, uppercase, used for eyebrows above headings and placeholder captions.

Layout constants: content column maximum about 1120px, centred, with side gutters that grow from about 24px on mobile to about 48px on desktop. Sections breathe with roughly 32–40px of vertical padding, more before the footer. Corners are rounded generously: cards and image placeholders about 16px radius, buttons fully pill-shaped (about 28–30px radius), small badges circular.

## §2 Header and navigation

A slim header sits on the cream background, not fixed and not sticky; it scrolls away. On the left, the site title "Velvet Doubt" in the display serif at about 24px, semibold, ink coloured, linking to the top of the page. On the right, a horizontal navigation list in the body sans at about 16px: Home, The Exhibition, Six Rooms, Visitor Guide, About, Journal. Links are ink coloured with no underline at rest; on hover and keyboard focus they gain a 2px teal accent underline offset below the text. The header row is about 72px tall on desktop, vertically centred, aligned to the same 1120px column as the body.

On narrow screens the navigation collapses behind a single menu button at the top right, showing a simple two-line "hamburger" mark and an accessible label "Open menu". Activating it opens a full-width overlay panel on the cream background listing the same six links stacked, larger (about 20px), with a close button in the same corner. The overlay fades in over 100ms with an ease-out curve (see §8A). Focus moves into the panel when it opens and returns to the menu button when it closes; pressing Escape closes it. Without JavaScript, the six links simply remain visible as a wrapped row under the title.

## §3 Hero

The hero is a full-bleed dark band, edge to edge, with the gallery dark colour as its base. Three photographic placeholder layers are stacked inside it and crossfade in a slow 12-second loop (fully specified in §8A): the first suggests a wide gallery interior with a visitor before a large framed portrait; the second, a visitor seen from behind studying framed photographs; the third, a closer wall of black-and-white prints. Each placeholder is a deep teal-to-gallery-dark graded rectangle with its small-caps caption placed discreetly in a corner, so the band still reads as imagery rather than flat colour. A soft dark veil gradient lies over the layers, darkest behind the text on the left and easing toward the right, so white text stays legible over every frame.

Inside the 1120px column, left-aligned, the hero copy reads:

- Eyebrow, small caps, pale mint: "An independent journal · Alderport, spring 2026"
- Main title, display serif, white: "Velvet Doubt: the question of the face, read as culture"
- Standfirst, body sans, white at slightly reduced opacity, about 18–20px: "This independent journal follows Velvet Doubt, the photography and art exhibition held in Alderport in spring 2026, and the immersive online tour built around it. We read its rooms, makers and questions as cultural history, not as advertising."
- One pill button: "Explore the exhibition", pale mint background, gallery dark text, padding about 14px by 24px, semibold. On hover it gains a soft teal accent halo ring (a 3px spread shadow) with no movement.

At the hero's bottom right, overlapping the band's lower edge, sits a caption pill: translucent gallery dark background, a hairline white border at partial opacity, fully rounded, italic serif text about 19px in white, padding about 10px by 18px. Its text cycles in step with the crossfade through three phrases — "Inside the gallery", "The viewer's gaze", "A closer look" — fading out and back in as each frame changes (see §8A). The pill is decorative; mark it aria-hidden so screen readers are not interrupted by the cycle. The hero is roughly 560–640px tall on desktop. On mobile the photographic area compresses to a banner of about 224px at the top and the text block sits below it on solid gallery dark, with the caption pill tucked at the banner's lower right.

## §4 A show built on doubt

The first light section returns to cream. A two-column arrangement on desktop: the wider left column carries the argument; the narrower right column carries one tall placeholder image. Heading, display serif: "A show built on doubt". Three paragraphs in body sans, ink coloured, along these lines: the exhibition ran at the Hall of Lenses in Alderport from 4 April to 24 May 2026; its title names the idea at the centre of the project, that a face is not a settled fact but a question each visitor answers differently; more than sixty works were shown, entry was free, and no booking was needed. A second paragraph notes that this journal is not affiliated with the venue, the makers, or the sponsor, and exists to explain what the exhibition argued and why it still repays attention. A third observes that shows of this kind usually vanish when their dates end, leaving a press release and a handful of photographs, whereas a project with a curator, a creative team, a catalogue, and an online tour deserves a record.

Inline links inside the paragraphs ("overview of the exhibition", "about this journal") are deep teal, underlined with the teal accent, and darken on hover. Below the text, a secondary pill button in deep teal with white text: "Read about this journal". The right-hand placeholder, about a 3:4 portrait ratio with 16px rounded corners, is captioned "[ Placeholder — visitor standing in front of large artworks ]". On mobile the image stacks below the text at full width.

## §5 The project at a glance

A factual summary section, still on cream, introduced by the heading "The project at a glance" and one short paragraph explaining that the essentials fit in a short table and each row leads to a longer reading elsewhere on the page. The table itself is simple and editorial: two columns headed "Detail" and "What the public sources say", hairline row dividers in ink at low opacity, generous cell padding (about 14px by 16px), row labels semibold. Rows:

- Title — Velvet Doubt: The Question of the Face
- Venue — Hall of Lenses, 18 Lensmaker's Yard, Alderport
- Dates — 4 April to 24 May 2026
- Entry — Free, without booking
- Scale — More than sixty works in six sections

On row hover, the row background washes pale mint and the text deepens toward gallery dark; this is an instant colour change with no transition timing of its own. Beside or below the table, set a pull-quote in italic serif, about 24px, deep teal, with a 3px teal accent rule on its left: "A face is easier to recognise than to define, and this exhibition builds its rooms around that gap." A small caption under the quote attributes it to the journal. On desktop the table takes roughly three-fifths of the width and the quote the remaining two-fifths, vertically centred against each other; on mobile they stack, quote last.

## §6 Six rooms, six ways to doubt

This is the visual centrepiece. It opens with the heading "Six rooms, six ways to doubt" and a paragraph explaining that the route is divided into six rooms, each framing a different reaction to the human body and its image — from disguise and shelter to seduction, uncertainty, and the pull of the artificial — and that the gallery below samples that range.

Below the introduction, a mosaic grid of six room cards, maximum width 1120px, four columns on desktop with 16px gaps and rows about 220px tall. The first and last cards span two columns each; the middle four occupy one column each, giving a rhythm of wide, narrow, narrow, narrow, narrow, wide across two rows. Each card is a link with 16px rounded corners and hidden overflow, containing a full-bleed placeholder image area (a graded teal rectangle with a small-caps placeholder caption, for example "[ Placeholder — black-and-white studio portrait, voluminous hair ]") and, anchored to the bottom, the room name in italic serif about 25px, white, over a caption gradient that fades from transparent to gallery dark. The six fictional rooms, in order: "Masquerades", "Enchantments", "Vertigo", "Labyrinths", "New Worlds", "Contrivances".

Hover and keyboard focus on a card underline the room name; nothing else moves — the mosaic is deliberately still, in contrast to the essay cards later. On screens up to about 780px wide the grid becomes two columns with 12px gaps and rows about 170px tall, the wide cards still spanning both columns, and room names shrink fluidly to roughly 15–20px with tighter caption padding.

Immediately after the mosaic, a dark statement band on gallery dark, full-bleed, carries a large italic serif line in pale mint, about 42px: "Beauty is a question the visitor finishes." Beneath it, one white paragraph explains that the journal reads each room slowly, one essay at a time, and a pale mint pill button labelled "Walk the six rooms" anchors back to the mosaic. This band is the page's one moment of theatre; keep everything else quiet around it.

## §7 Who stands behind it

A credits section on cream. Heading: "Who stands behind it", with a short lead paragraph noting that credits for the exhibition are public and specific, so it is worth naming the roles before judging the result. Four credit cards in a row on desktop (two by two on tablet, stacked on mobile), each on a white surface with 16px rounded corners, about 24px padding, and a 3px top rule in teal accent. Each card has a small-caps eyebrow naming the role, then a paragraph:

- Curator — "Maren Ilves curated the exhibition and wrote for its catalogue, shaping the selection of photography and art on the walls."
- Idea and direction — "The idea came from the creative team of Studio Northlight. Its creative director, Tomas Rey, held the artistic direction."
- Support — "Lumen & Co. supported the project and presented it as a gift to Alderport, with free entry for everyone who came."
- Catalogue — "The catalogue was published by Alderport University Press, with essays by several authors and graphic design by Studio Northlight."

A closing paragraph under the cards observes that reading credits this way keeps responsibility clear: artists made the works, a curator framed them, and a sponsor and a studio made the project possible. These cards lift gently on hover — rising 4px with a soft shadow over 320ms (see §8A). The lift applies to the whole card; text and rule do not move independently.

## §8 Why the virtual tour matters, and what this journal does

A full-bleed cover band: a wide placeholder image area (captioned "[ Placeholder — visitor holding a phone toward a colourful artwork ]") with a gallery dark overlay at partial opacity, and white text over it inside the 1120px column. Heading: "Why the virtual tour matters". One paragraph explains that alongside the physical show, the studio and a digital partner built an immersive online experience recreating the route and its visual narrative, that codes in the rooms gave visitors extra detail on individual works, and that together they turned a spring exhibition into something people could revisit from anywhere. A deep teal pill button with white text, "Plan a visit", darkens toward gallery dark on hover. The band is roughly 440px tall on desktop; on mobile the text stacks over a taller, more heavily darkened overlay so it stays readable.

Following it, back on cream, the section "What this journal does": a lead paragraph stating the aim is modest and specific — to explain one project well rather than to cover everything about beauty — then a list of four commitments, each presented as a card-like row on a white surface with a 3px teal accent rule on its left edge, 14px rounded corners, and about 16–18px padding: plain summaries of what each room set out to do; notes on how a virtual tour changes the way an exhibition is seen; essays asking what it means when a sponsor backs an art show; and a clear line between sourced facts and the journal's own interpretation. The four rows form a two-column grid with 16px gaps on desktop and a single column on mobile. A closing paragraph notes that everything on the site is written in that spirit and that the journal essays are the best place to see it at work.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is written as "not recorded" and must not be invented. The page's motion is intentionally sparse: one looping hero sequence, gentle card hovers, and a fast mobile-menu fade. There is no scroll-triggered animation anywhere.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load, then looping | Hero placeholder layer 2 ("visitor from behind") | Opacity crossfade: hidden for the first 27% of the cycle, fades in to fully visible by 34%, holds until 61%, fades out by 67%, stays hidden to 100% | 12000ms, infinite iterations | ease-in-out per keyframe | Rendered capture, both viewports |
| 2 | Page load, then looping | Hero placeholder layer 3 ("wall of prints") | Opacity crossfade: hidden until 60%, fades in to fully visible by 67%, holds until 94%, fades out by 100% | 12000ms, infinite iterations | ease-in-out per keyframe | Rendered capture, both viewports |
| 3 | Page load, then looping | Hero caption pill | Text content swaps at 31% and 64% of the cycle ("Inside the gallery" → "The viewer's gaze" → "A closer look"); opacity dips to 0 at 30%, 63%, and 97% so each swap is masked by a fade | 12000ms, infinite iterations | ease per keyframe | Rendered capture, both viewports |
| 4 | Keyboard focus enters hero | Hero layers 2 and 3, caption pill | All three animations pause while focus is inside the hero, resuming on focus leaving | — (play-state change) | — | Measured stylesheet |
| 5 | Hover / focus-within | Journal essay cards (§9) | Card lifts: translateY(-5px) with a soft shadow growing beneath | 400ms | default ease (transform and shadow) | Measured stylesheet |
| 6 | Hover / focus-within | Journal essay card image | Image scales to 1.08 and its grayscale filter (0.65 at rest) clears to full colour | 700ms transform, 550ms filter | ease for transform; default for filter | Measured stylesheet |
| 7 | Hover / focus-within | Circular arrow badge on essay cards | Background fills pale mint, arrow glyph turns gallery dark | 300ms background and colour | default ease | Measured stylesheet |
| 8 | Hover | Credit cards (§7) and commitment rows (§8) | Card lifts: translateY(-4px) with a soft shadow | 320ms transform and shadow | ease | Measured stylesheet |
| 9 | Hover | Standalone figure placeholders outside cards | Image scales to 1.045 and grayscale clears | 600ms transform, 450ms filter | ease for both | Measured stylesheet |
| 10 | Hover / focus | Primary pill buttons | A 3px teal accent halo ring appears around the button; no movement | not recorded (no transition declared; appears instantly) | — | Measured stylesheet |
| 11 | Hover / focus | Room mosaic cards (§6) | Room name gains an underline; no transform, no image movement | not recorded (instant) | — | Measured stylesheet |
| 12 | Click / tap menu button (mobile) | Navigation overlay panel | Fades in from transparent to opaque, fill forwards | 100ms, one iteration | ease-out | Rendered capture, mobile viewport |
| 13 | Hover | Summary table rows (§5) | Row background washes pale mint | not recorded (instant) | — | Measured stylesheet |
| 14 | Scroll | Any element | No scroll-triggered reveals, parallax, or progress indicators exist | not recorded (absent) | — | Rendered capture: no new animations during full-page scroll |
| 15 | Page load | Header, headings, body sections | No entrance animation; content is simply present | not recorded (absent) | — | Rendered capture |

Implementation notes for the hero cycle: the three animations share one 12000ms clock with zero delay so they never drift apart. Layer 1 (the wide gallery interior) is the always-visible base; layers 2 and 3 fade over it in turn, so the sequence reads base → layer 2 → layer 3 → base. Each fade occupies about 7% of the cycle, roughly 840ms, which is why the change feels like a slow dissolve rather than a cut. The caption pill's opacity dips are short — about 3% of the cycle, roughly 360ms down and back — centred on the moment the incoming layer takes over. Under "prefers-reduced-motion", remove all three animations entirely, show layer 1 only, and fix the caption text to "Inside the gallery".

## §9 From the journal

The final light section, on cream. Heading: "From the journal", with a lead paragraph: essays and notes on beauty, photography, and exhibitions that travel online, written independently of the people and brands behind the show. Three essay cards in a row on desktop, stacked on mobile. Each card is a link with a gallery dark background, 16px rounded corners, hidden overflow, and three stacked parts: a placeholder image area across the top (about a 3:2 ratio, grayscale at rest), then a title row, then a one-line excerpt in white at reduced opacity. The title row sets the essay title in italic serif about 26px, white, with a circular arrow badge at the right: a 36px circle with a hairline white border and a "↗" glyph centred inside. The three fictional essays:

- "When a sponsor backs an art show" — placeholder captioned "[ Placeholder — gallery wall with framed photographs in a row ]", excerpt: "What changes when the money comes from a brand, and what stubbornly does not."
- "What a virtual tour changes about looking" — placeholder captioned "[ Placeholder — long white gallery corridor ]", excerpt: "A screen removes the crowd, the queue, and the sore feet. It also removes the scale."
- "Five questions to ask before a portrait photograph" — placeholder captioned "[ Placeholder — portrait in warm studio light ]", excerpt: "Consent, context, and the three questions nobody asks until the print is framed."

Card hover behaviour is rows 5–7 of §8A: the card lifts 5px over 400ms, the image scales to 1.08 over 700ms while its grayscale clears over 550ms, and the arrow badge fills pale mint over 300ms. Keyboard focus-within triggers the identical treatment. The whole card is one link; the arrow badge is decorative.

## §10 Footer

The footer is a full-bleed dark band, gallery dark deepening through a soft diagonal gradient, with a wide placeholder image area suggested behind it at low opacity (captioned "[ Placeholder — art and photography books on a dark desk ]", placed as a background layer so it never competes with the text). Inside the 1120px column, three columns on desktop, stacked on mobile:

- About: the site title "Velvet Doubt" in display serif, white, followed by a paragraph in white at reduced opacity explaining that Velvet Doubt is an independent editorial project about beauty as a cultural idea and exhibitions that move online, that it follows one project staged in Alderport in spring 2026, that every page separates sourced facts from interpretation, and that it is not affiliated with the sponsor, the studio, the venue, or any artist named in its pages.
- Explore: a small-caps heading "Explore" and the same six navigation links stacked, white, gaining a pale mint underline on hover.
- Contact: a small-caps heading "Contact", a line inviting questions and corrections by email, the address "letters@velvetdoubt.example" as a mailto link in pale mint, and a fictional postal address: "4 Bindery Lane, Alderport AL1 2QT".

A bottom row, separated by a hairline white rule at low opacity, carries "© 2026 Velvet Doubt. All rights reserved." on the left and a "Back to top" link on the right that anchors to the header. Footer text is about 15–16px; headings inside it stay white. Nothing in the footer animates.

## Responsive

- Desktop (above about 1000px): 1120px centred column, two-column argument section, table beside pull-quote, four-column room mosaic with wide first and last cards, four credit cards in a row, two-column commitment grid, three essay cards in a row, three-column footer. Hero text sits over the crossfading layers with the veil darkest on the left.
- Tablet (about 782–1000px): the argument section and table/quote pair stack into one column with images full width; credit cards go two by two; the room mosaic keeps four columns but rows shorten; essay cards stay three across with smaller titles; the hero veil rotates to darken from the bottom instead of the left.
- Mobile (up to about 780px): single column throughout. Header collapses to title plus menu button with the 100ms fade-in overlay. Hero photographic banner compresses to about 224px with copy below on solid gallery dark. Room mosaic becomes two columns, 12px gaps, rows about 170px, wide cards spanning both columns, room names about 15–20px. Commitment rows and essay cards stack. Footer columns stack with the about text first. Body text stays 16px minimum; tap targets are at least 44px tall.
- At every size the page must not scroll horizontally; the full-bleed bands use viewport width carefully so no scrollbar-induced overflow appears.

## What does not exist

- No cookie or consent banner, and no pop-up, modal, or newsletter capture of any kind.
- No shopping cart, pricing, ticket booking, or checkout — entry to the fictional show was free and the journal sells nothing.
- No search box, account system, comments, or social feed embeds.
- No video, audio, canvas, WebGL, or 3D content; the only moving imagery is the hero crossfade between placeholder layers.
- No scroll-triggered reveals, parallax, sticky header, progress bar, or back-to-top floating button (the footer's text link is the only return path).
- No real photography, real logos, real people, or real organisations; every image is a labelled placeholder and every name is fictional.
- No additional pages: navigation anchors within this single document.

## Build

Build one self-contained HTML document with embedded CSS in the head and, at most, a few lines of vanilla JavaScript at the end of the body for the mobile menu toggle (open, close, Escape key, focus return). Use semantic landmarks: header, nav, main, section elements with aria-labelledby pointing at their headings, table with proper header cells for the summary, and footer. Placeholder images are divs with role="img" and an aria-label matching their visible caption, or figures with figcaptions where a caption reads naturally. The hero's three layers and caption pill are decorative duplicates of information given in text, so hide them from assistive technology. Define the seven colours once as CSS custom properties and reference them everywhere; define the 12000ms hero cycle once as a custom property shared by the three hero animations. Implement the hero keyframes with the exact percentage stops in §8A rows 1–3. Add a "prefers-reduced-motion" block that removes the hero animations, shows only the base layer, fixes the caption text, and strips card transforms. Ensure visible keyboard focus everywhere: a 2px teal accent outline with offset on links and buttons, and the same hover treatment on essay and room cards via focus-within. Links use ".example" addresses only.

## Verify

- The hero cycles through three frames and three caption phrases on a single 12-second loop, dissolves taking roughly 840ms, caption swaps masked by short fades, and pausing when keyboard focus is inside the hero.
- With reduced motion enabled, the hero is static, cards do not lift or scale, and the mobile menu appears without fading.
- Essay cards lift 5px over 400ms, their images scale to 1.08 over 700ms while grayscale clears over 550ms, and the arrow badge fills pale mint over 300ms; credit cards lift 4px over 320ms; room cards only underline their names.
- The mobile menu overlay fades in over 100ms ease-out, traps focus sensibly, closes on Escape, and returns focus to the menu button.
- Only the seven specified colours appear anywhere in the rendered page, including shadows and gradients expressed through opacity.
- No real names, brands, places, photographs, or domains appear; every email and link uses ".example", and every image is a labelled placeholder.
- Layout holds at 1440px, 820px, and 390px widths with no horizontal scrolling, the mosaic rhythm (wide, narrow, narrow, narrow, narrow, wide) intact on desktop and two-column on mobile.
- The page is fully readable with JavaScript disabled and with images absent, since placeholders carry their own captions.
