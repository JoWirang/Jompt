---
title: Pearlwick Dental
sourceUrl: https://sixb-dentaire.fr/
siteType: Healthcare
author: tole
tags: dental practice, oversized wordmark, team grid, pinned values, pale blue-grey
---

# Pearlwick Dental

## Role

You are a senior front-end designer and developer building a single-page dental-practice website from this specification alone. Treat every structural, visual, copy, and motion instruction below as the source of truth. The practice name, town, people, address, and contact details in this document are fictional stand-ins written for the rebuild; use them exactly as supplied and do not substitute any real practice, clinician, patient, or place remembered from elsewhere. Build a polished, accessible, responsive page that feels calm, pale, and type-led: an off-white blue-grey ground, slate display lettering at enormous scale, one glossy sculptural tooth visual as the single playful object, frosted white tiles, rounded photography panels, and colour arriving almost entirely through interior and portrait imagery. Placeholder media boxes stand in for every photograph and illustration; never hotlink imagery, never embed a map service, and never invent a photographic subject beyond the neutral placeholder descriptions given here.

## Goal

Recreate a long, scroll-driven practice homepage that introduces a small six-person dental team through scale and restraint rather than sales copy. The visitor first meets a fixed pill navigation floating over an oversized wordmark, with a glossy tooth visual overlapping the lettering and a plain-spoken heading naming the practice and its town. A welcome section follows, then the six people grouped under three role headings, a full-width interior photograph, four frosted specialty tiles, a centred question, a very tall pinned sequence of six one-word values each paired with two short paragraphs and a photograph, a nine-photograph premises gallery in uneven rows, and finally a contact footer with address, hours, a stylised map panel, legal links, and a second enormous wordmark closing the page. The page should feel like a quiet, well-lit clinic translated into typography: generous white space, light-to-normal-weight headlines, small labels, and motion that settles, reveals, and drifts rather than bounces or performs. Nothing on the page sells aggressively; there are no prices, no booking funnel, no testimonials, and no form. The whole argument is presence, people, and values, in that order.

## Rules

- Build one self-contained page. Semantic landmarks throughout: header, main, section, article, figure, address, footer, and a skip link as the first focusable element.
- Use only the fictional copy supplied in this specification. Do not add real clinician names, real medical claims beyond the general statements supplied, statistics, prices, insurance details, or contact details that are not written here.
- Every contact-style link uses an `.example` address, for example `hello@pearlwick.example`, and any outbound placeholder points to a domain such as `https://pearlwick.example/legal`. The single real URL associated with this project belongs in the front matter only and must not appear in the page body, footer, metadata, or comments.
- All photography, illustration, the tooth visual, and the map are placeholder media boxes: flat or softly graded panels with a small centred label describing the intended image, correct aspect ratios so layout never shifts, and rounded corners matching the section they sit in. No external image files, no stock URLs, no embedded map, no video, no audio.
- Do not build a cookie banner, consent dialog, newsletter pop-up, chat widget, age gate, booking widget, or exit-intent overlay. None of these belong to the design.
- Motion values are exact where this specification gives milliseconds. Where it says "not recorded", do not invent a duration: either leave that element static or reuse a duration already specified for the same class of element, and note the choice in a code comment.
- Respect `prefers-reduced-motion`: disable the intro settle, word-by-word rise, scroll reveals, horizontal drift, and pinned-slide crossfades, presenting all content in its final state immediately.
- Interactive elements must work with keyboard alone, show a visible focus ring, and expose correct roles and labels. Navigation anchors scroll to their sections; nothing is submitted anywhere because there is no form.
- Keep body text at a comfortable reading measure, roughly 50 to 68 characters per line, even inside very wide sections. Display type may run edge to edge and may be clipped by the viewport on purpose.
- Never place pale grey-blue body text on the off-white ground; check every pairing for contrast and prefer the near-black or deep slate tokens for reading text.

# Replica Specification

## §1 Palette and type

Measured palette values to use as design tokens, exactly as written:

- White: `#fff` for frosted specialty tiles, the pill navigation ground, portrait panel grounds, and text on the darkest slate.
- Near-black slate: `#111827` for body text, contact details, and the darkest text on light grounds.
- Pale grey: `#e5e7eb` for hairline dividers, placeholder panel grounds, and the quietest section separations.
- Mid grey: `#9ca3af` for secondary labels, captions, and placeholder label text on light panels, never for body copy.
- Slate blue-grey: `#606979` for the oversized wordmark, large display headings, and the values titles; this is the signature colour of the page.
- Deep slate: `#333c4c` for the intro overlay ground, the footer wordmark at its darkest, and high-contrast display text.
- Soft blue-grey: `#8594ae` for accents, focus rings, small rules, index numbers, and hover states.

Beyond these measured tokens, describe remaining colour in words only and mix by eye from the tokens above: the page ground is an off-white with a faint blue-grey cast, lighter than the pale grey token; frosted tiles are white at partial opacity over that ground with a soft backdrop blur; the tooth visual is glossy porcelain white with pale blue shading and a soft specular highlight; interior and portrait placeholder panels may carry muted washes of warm timber, sage, dusty blue, and skin-tone neutrals, always desaturated so the slate type stays dominant. Do not introduce a saturated brand colour, a gradient hero, or dark sections other than the brief intro overlay and the closing wordmark treatment.

Type is described by character, not by family name. Display lettering is a clean, slightly condensed-feeling humanist sans-serif at light to normal weight, set very large with tight leading and slightly tightened letter-spacing, sentence case for headings and full capitals only for the wordmark and small labels. Body text is a neutral, highly legible sans-serif at regular weight with generous line-height. Small labels are uppercase, letter-spaced, and quiet. Occasional italic serif accents may appear for a single emphasised word inside a heading or for the interstitial question, used sparingly so the contrast registers. The wordmark is the typographic event of the page: set it so large that it spans the full container width and nearly touches both edges, and let the tooth visual overlap it. Headings scale fluidly with viewport width; body text does not.

Shape and spacing: a wide container capped at about 1400px with generous side padding on wide screens, rounded image panels, frosted tiles with larger radii, a fully pill-shaped navigation, offset team entries on wide screens, and very tall scroll sections around the values sequence. Vertical rhythm is airy; sections are separated by space, not by rules or background changes, except where a full-width photograph breaks the column.

## §2 Fixed pill navigation and intro overlay

A fixed pill navigation sits centred at the top of the viewport above everything else. It is a white, softly shadowed, fully rounded bar holding three text links in a row: "Our practice", "Our values", and "Contact". Link text is small, slate, and medium weight, with generous horizontal padding inside each link so the pill feels calm rather than cramped. On hover and focus the hovered link stays at full strength while its siblings dim slightly, and the pill link background may warm toward the pale grey token; both changes run at the measured 150ms timing given in the motion table. The navigation remains visible for the whole scroll and never shrinks, hides, or gains a background panel. On narrow screens the pill stays centred, the three labels stay on one line at a slightly smaller size, and no hamburger menu appears; if space is truly tight, reduce link padding before reducing type.

On first load a brief intro overlay covers the viewport: a deep slate full-screen panel carrying the wordmark and tooth visual centred, which settles and clears to reveal the hero beneath. The overlay is decorative, must never trap focus, must clear even if scripting partially fails, and must not reappear on in-page navigation. With reduced motion, skip the overlay entirely and show the settled hero. The overlay contains no buttons, no progress percentage, and no "enter" gate; it is a settle, not a door.

## §3 Hero: wordmark, tooth visual, and practice heading

The hero occupies at least the first viewport. The three navigation labels float above it in the fixed pill. Below, the wordmark "PEARLWICK" is set across the full container width in slate blue-grey display type, so large that individual letters approach the height of a third of the viewport on desktop. A glossy sculptural tooth placeholder — a rounded, porcelain-white molar form with pale blue shading, labelled as a placeholder — overlaps the centre of the wordmark, sitting slightly above the baseline of the letters and casting a very soft shadow, so the lettering reads behind and around it. The tooth is the only object-like element on the page; keep it centred, upright, and still once settled, with no rotation loop and no floating bob.

Beneath the wordmark, split around or directly below the tooth visual, sits the practice heading in large slate type: "Your dental practice in Millbrook". Set it in two lines at most, light weight, with "Millbrook" allowed an italic serif accent if desired. There is no subheading paragraph, no call-to-action button, and no scroll cue in the hero; the heading and the scale do the work. On load, the wordmark letters rise word-by-word or letter-group by letter-group behind a soft clip, the tooth containers settle into place, and the heading fades up last, using the measured timings in the motion table. The hero ground stays the pale off-white; do not add a photograph behind the wordmark.

## §4 Welcome

The welcome section opens with a large heading, "Professionals who listen first", set in slate display type across most of the container width. Beside or below it, a reception-area placeholder photograph panel shows the intended scene: a bright waiting area, pale walls, timber desk, soft daylight. A single introductory paragraph, set at a comfortable measure, introduces the practice in plain language and names its six guiding words in running text — care, craft, calm, clarity, comfort, and confidence — foreshadowing the values sequence later in the page. Write the paragraph in a warm, unhurried voice: a small team, unhurried appointments, explanations before treatment, and a practice built around the people who work in it. Keep it to roughly ninety words. No statistics, no founding year claims, no awards row, and no button follow the paragraph; the section ends in white space before the team.

## §5 The team

The team section groups six people under three role headings, in this order: "Dental surgeons" with three people, "Dental assistants" with two people, and "Reception" with one person. Each person is shown as a portrait placeholder panel — a rounded rectangle in a muted neutral wash with a centred label describing a natural-light head-and-shoulders portrait — with their name beneath in slate type and their role in small uppercase grey. Use these fictional names exactly: Dr. Elena Marsh, Dr. Tomas Reid, and Dr. Priya Nair as the dental surgeons; June Okafor and Marta Lindqvist as the dental assistants; and Rosa Delgado at reception. Do not add biographies, qualifications, registration numbers, or social links; name and role are the whole entry.

On wide screens the entries form an offset grid: even entries sit lower than odd entries by a clear vertical offset, so the row of portraits has a gentle staggered rhythm rather than a rigid baseline, and the group headings sit above their clusters in small uppercase slate. The portrait row may drift horizontally a short distance as the section scrolls through the viewport; that drift timing is not recorded, so implement it as a subtle scroll-linked translation or leave the grid static, and note the choice in a comment. Each portrait hides a second portrait that crossfades in on hover on fine-pointer devices — a warmer, smiling alternate — running at the measured 150ms opacity timing; on touch devices and with reduced motion, show the first portrait only. Portraits are not links and must not be focusable.

## §6 Full-width interior photograph

Between the team and the specialties, a single full-width interior placeholder panel breaks the container: edge to edge, tall enough to feel architectural, labelled as a wide photograph of the treatment rooms and corridor in pale blue-grey and timber. It carries no caption, no overlay text, and no parallax requirement; a gentle reveal as it enters view is enough, using the section-reveal treatment from the motion table. Keep its corners square where it meets the viewport edges, unlike the rounded panels elsewhere, so the break in rhythm reads clearly.

## §7 Specialties

Four frosted specialty tiles sit in a two-column grid on wide screens, each tile a white translucent panel with backdrop blur, generous padding, and rounded corners. Every tile holds a heading in slate display type, one short paragraph of roughly forty words, and an illustration placeholder panel in a soft blue-grey wash. The four tiles, in order, are:

- "General dentistry" — check-ups, hygiene, fillings, and everyday care explained plainly, with time set aside for questions before any treatment begins.
- "Implant dentistry" — replacing missing teeth with fixed, natural-feeling restorations, planned carefully and reviewed at every stage.
- "Gum care" — gentle periodontal treatment that protects the foundations of the smile, with honest guidance on daily care at home.
- "Smile aesthetics" — whitening, alignment, and subtle reshaping that keeps results looking like the patient, only brighter.

Tiles reveal in a soft stagger as the grid enters view. They are not links, carry no "learn more" affordance, no prices, and no icons beyond the illustration placeholder. On narrow screens the grid stacks to one column and the illustration panel moves below the paragraph inside each tile.

## §8 Interstitial question and the pinned values sequence

A centred interstitial question introduces the values: "Why Pearlwick?" set very large in slate display type, alone in generous white space, optionally with the practice name in italic serif. Nothing else shares its screen.

Below it, a very tall scroll section — several viewport heights, around seven — holds six value slides passing over a sticky frame. Each slide presents one title word in enormous slate type, two short paragraphs, and a photograph placeholder panel. As the visitor scrolls, the frame stays pinned while slides succeed one another: the outgoing title and image give way to the incoming pair, so the sequence feels like turning large, quiet pages. The six values, in order, are "Care", "Craft", "Calm", "Clarity", "Comfort", and "Confidence". Write two short paragraphs per value in the same unhurried voice: care as listening before treating; craft as precise, durable dentistry; calm as an unhurried room and a gentle hand; clarity as explanations and costs agreed in advance; comfort as small kindnesses, from the chair to the waiting room; confidence as leaving with a smile that feels like your own. Keep each paragraph under forty words. Number the slides discreetly, for example "01 / 06", in small grey type. The pinning and slide succession are scroll-driven; their timed durations are not recorded, so implement the succession as scroll-linked crossfades or, with reduced motion and on narrow screens, as a simple stacked sequence of the six slides in order, each fully legible without scrolling tricks. Never hide slide text behind the pinned frame in a way that keyboard or screen-reader users cannot reach; the DOM order is the reading order.

## §9 Premises gallery

A nine-photograph premises gallery follows, arranged in uneven rows: panels of differing widths and heights that interlock like a loose masonry, all rounded, all placeholder panels labelled with their intended scenes — reception desk, waiting chairs, treatment room, sterilisation area, corridor light, window detail, timber joinery, garden view, and the front door. The gallery may drift horizontally a short distance as it scrolls through view; that timing is not recorded, so keep any drift subtle and scroll-linked or leave the grid static, noting the choice. No captions, no lightbox, no hover zoom beyond a very slight scale if desired. On narrow screens the rows collapse to a single column of full-width panels in the same order.

## §10 Contact footer and legal panel

The contact section opens with a large slate heading, "Find us". Below it, two columns: contact details on one side and a stylised map placeholder panel on the other — a pale blue-grey panel with simple drawn streets, a river line, and a single slate marker, labelled as a placeholder map. The details list the fictional address "14 Willow Lane, Millbrook", telephone "+00 000 000 000", email `hello@pearlwick.example`, an emergency line "+00 000 000 001", a bus note reading "Bus 12 and 14 stop at Willow Lane", and opening hours: Monday to Friday 09:00–18:00, Saturday by appointment, Sunday closed. Set labels in small uppercase grey and values in near-black. The email is a mail link; the telephone numbers are tel links with placeholder numbers; nothing else in the column is interactive.

Beneath the columns, a quiet row holds two footer links, "Legal notices" and "Site credits", each growing an underline from zero to full width on hover and focus at the measured 150ms timing. Following the links, a summarised legal panel in small grey text covers, in paraphrase, the practice identity and address, its legal form, professional registration in general terms, site creation and hosting credits in general terms, copyright, personal-data protection, and liability — all fictional, all brief, no real statute citations and no real company names. The page closes with the wordmark again, "PEARLWICK", set at enormous scale across the full width in deep slate, possibly clipped slightly by the bottom of its container, with the tooth placeholder small above or beside it if space allows. No social icons, no newsletter field, and no back-to-top button appear in the footer.

## §8A Motion Table

Motion evidence is ranked: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are the recorded values; anything unobserved is stated as not recorded rather than estimated.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Intro overlay settles and clears | Page load | Full-screen deep slate overlay | 750ms | 0ms | ease-in-out | Rendered capture, both viewports: one full-screen overlay animation at this timing |
| 2 | Tooth visual containers settle into place | Page load | Two centred tooth containers | 300ms | 0ms | cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture, both viewports: two centred container animations at this timing |
| 3 | Wordmark and heading word groups rise in stagger | Page load | Thirteen word-group spans | 800ms | 400ms to 1000ms, stepping 50ms | ease-out | Rendered capture, both viewports: thirteen spans at 800ms with delays stepping from 400ms to 1000ms |
| 4 | Inline text spans set to final state | Page load / scroll | Twenty-eight inline-block spans | 0ms | 750ms | ease-out | Rendered capture, both viewports: recorded with zero duration after a 750ms delay; treat as an instant set, not a visible tween |
| 5 | No-wrap text spans set to final state | Scroll | Thirteen no-wrap spans | 0ms | 0ms | ease-out | Rendered capture, both viewports: recorded with zero duration and zero delay; scroll-linked state changes, not timed tweens |
| 6 | Section panels reveal | Scroll into view | Relative full-size panels | 400ms | 0ms | ease-out | Rendered capture, desktop: panel animations at 400ms; a further set recorded at 0ms duration with 400ms delay |
| 7 | Navigation sibling dimming and pill background change | Hover / focus | Pill navigation links | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop hover pass, and measured stylesheet transition at the same timing |
| 8 | Alternate portrait crossfade | Hover, fine pointer only | Hidden second portrait per person | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop hover pass: portrait image opacity transitions at this timing; absent on mobile |
| 9 | Footer link underline grows | Hover / focus | Two footer links | 150ms | not recorded | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet value; not separately observed in capture |
| 10 | Team row and gallery horizontal drift | Scroll | Portrait row, gallery grid | not recorded | not recorded | not recorded | Observed as scroll-linked translation; no timed duration recorded, so keep subtle or static |
| 11 | Pinned values slide succession | Scroll through tall section | Six value slides in sticky frame | not recorded | not recorded | not recorded | Layout is a very tall section with a sticky frame; succession is scroll-driven with no timed duration recorded |

General motion character: everything eases out or settles; nothing bounces, overshoots, spins, or loops. The only staggered sequence is the opening word rise. Hover responses are uniformly the quick 150ms timing. With reduced motion, rows 1 to 6 and 10 to 11 present their final state immediately, and hover crossfades become instant or are removed.

## Responsive

Responsive behaviour is taken from measured breakpoints and capture at desktop and mobile sizes; intermediate widths were not separately verified, so interpolate sensibly between the two states described. Below the wide breakpoint at about 1024px, container side padding shrinks from its generous desktop value, the team and specialty grids stack, the offset team entries align to a single baseline, the gallery rows collapse to a single column, and the hero wordmark and headings scale down fluidly while still spanning the container width. Below about 640px, type steps down again, the pill navigation tightens its padding while keeping all three labels visible, contact columns stack with the map panel below the details, and the values sequence presents as stacked slides rather than a pinned succession. A fine-pointer query gates the portrait crossfade so touch devices never depend on hover. The tooth visual stays centred over the wordmark at every size, shrinking proportionally, and must never cover the practice heading text. No horizontal scrolling at any width; the oversized wordmark may clip at the container edge by design but must not widen the page. Tap targets in the pill and footer remain at least 44px tall.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up of any kind.
- No booking form, contact form, newsletter field, or any input element.
- No prices, treatment price list, insurance logos, or payment information.
- No testimonials, patient reviews, star ratings, or before-and-after imagery.
- No blog, news section, article cards, or social media feed.
- No social icons, share buttons, or external profile links.
- No hamburger menu, mega menu, search, or language switcher.
- No video, audio, canvas animation, or WebGL scene; the tooth is a static placeholder panel.
- No chat widget, pop-up offer, exit-intent overlay, or age gate.
- No staff biographies, qualification lists, or registration numbers.
- No second page in the build; legal content is the summarised panel in the footer.

## Build

Build one self-contained page with semantic landmarks, a skip link, and the sections in the order specified: fixed pill navigation, intro overlay, hero, welcome, team, full-width interior panel, specialties, interstitial question, pinned values sequence, gallery, and contact footer with legal panel and closing wordmark. Define the seven measured palette tokens as custom properties and mix every other colour from them in words-first fashion; do not add further hex values beyond tints derived from the tokens. Use a fluid type scale so the wordmark and headings span the container at every width. Placeholder media are labelled panels with fixed aspect ratios; the tooth placeholder is a centred rounded form with a soft shadow; the map placeholder is a simple drawn panel, not an embed. Implement motion exactly at the recorded timings: 750ms intro settle, 300ms tooth settle, 800ms word rise with 400ms to 1000ms staggered delays, 400ms section reveals, and 150ms hover transitions with the specified easing curves. Scroll-linked drift and the pinned succession carry no recorded timing; implement them as scroll-linked transforms or static stacking, and note the choice in comments. Honour reduced motion, fine-pointer gating for the portrait crossfade, visible focus rings, and full keyboard access to every link. All links are in-page anchors or `.example` placeholders; the real source URL appears nowhere in the built page.

## Verify

Verify the build against this specification before finishing. Check that the pill navigation stays fixed and centred with three labels, that sibling dimming and the footer underline run at 150ms, and that no hamburger appears at mobile width. Confirm the hero wordmark spans the container, the tooth placeholder overlaps it centrally without covering the heading, and the opening stagger runs 800ms per word group with delays stepping from 400ms to 1000ms. Count the team: six people, three role headings, offset entries on desktop, aligned entries on mobile, and a 150ms alternate-portrait crossfade on fine-pointer hover only. Count four specialty tiles, six value slides in order with numbers, and nine gallery panels. Confirm the contact details, hours, bus note, map placeholder, legal panel, and closing wordmark are present, and that every link is an anchor or an `.example` placeholder. Test at desktop and mobile widths for stacking, no horizontal scroll, and readable contrast. Enable reduced motion and confirm the page presents its final state with no overlay, drift, or pinning tricks. Finally, confirm the absences: no cookie banner, no form, no prices, no testimonials, no social icons, and no real names, places, or URLs anywhere in the page.
