---
title: Mara and Ellis — Winter Wedding Invitation
sourceUrl: https://wedding.tonami-komuro.com/
siteType: Event
author: tole
tags: wedding invitation, rsvp, day night theme, story timeline, star motifs
---

# Mara and Ellis — Winter Wedding Invitation

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page wedding invitation as a polished, self-contained web experience. You care about typographic theatre, slow ceremonial pacing, tiny star-shaped details, and a form that feels like part of the celebration rather than an administrative afterthought. Build the page described below from scratch with fictional names, places, dates, photographs, and copy. Do not copy any real couple, venue, city, photograph, logo, or wording from an existing invitation.

## Goal

Create a long, scroll-driven digital wedding invitation for a fictional couple, Mara Venn and Ellis Hart, marrying on Saturday 14 February 2027 in the fictional harbour city of Northmere. A guest should be able to open the page, feel welcomed by a short loading ritual, read a personal message, meet the couple, travel through a six-year photo story, find the ceremony and reception details, read practical guidance, and submit an RSVP with companions and dietary needs. The whole page must work in a pale “Day” theme and a deep blue-black “Night” theme, with a soft glowing orb field behind the content, four-point star ornaments everywhere, and a custom star cursor trail on pointer devices.

The result should feel like a printed invitation that learned to move: generous white-blue space, oversized serif letterforms, fine hairlines, small uppercase labels, barcode-like decorative strips, rotating circular text, and photographs treated as labelled placeholders. It is one page, not a wedding-planning product, not a registry, and not a social network.

## Rules

- Use only the fictional couple, venue, city, dates, times, contact details, and story beats given in this specification. Invent no additional real-world references.
- Every email address and link target must use a `.example` domain, for example `hello@mara-and-ellis.example` and `https://maps.mara-and-ellis.example/venue`. Never use a real maps, social, or venue link.
- All photography, flowers, maps, and decorative artwork must be labelled placeholder boxes or simple inline SVG/CSS shapes. Label each placeholder with what would appear there, such as “[Placeholder: couple portrait in snow, vertical]”. Do not hotlink images and do not generate photographic imagery.
- Do not include a cookie banner, consent wall, advertising, analytics notice, shopping cart, gift registry, countdown sales pressure, or account creation.
- The RSVP form is a front-end demonstration. Validate it carefully, show a warm confirmation state, but do not pretend to send data to a real server. A small honest note near the submit button says replies are not transmitted in this demonstration version.
- Respect `prefers-reduced-motion`: stop looping sparkle, marquee, orb drift, cursor trails, and long scroll choreography, and show all content in its final readable state.
- Keep every interactive control reachable by keyboard, with a visible focus ring, a skip-to-content link, labelled form fields, and error messages tied to their fields.
- Motion timings in §8A are the measured budget for this build. Where a row says “not recorded”, choose a tasteful implementation and do not present an invented number as measured fact in comments or copy.
- Day and Night are equal citizens. Every section, form control, modal, and placeholder must remain legible in both themes, and the chosen theme may be remembered locally in the browser.
- Text must never depend on animation to become readable. If scripting fails, the invitation, story, venue details, guidance, and form labels still read in order.

# Replica Specification

## §1 Palette and type

### Palette

Use no more than these seven measured colours as literal hex values anywhere in the build:

- Ceremony blue `#006acd` — the primary ink and interactive colour in Day theme; large headings, links, selected states, star ornaments, and form accents.
- Pale lavender-white `#f3f1f3` — the secondary surface in Day theme and the primary ink in Night theme; cards, text plates, and inverted panels.
- Mist page ground `#f3f3ff` — the Day page background behind the orb field.
- Night ground `#151f28` — the Night page background.
- Deep harbour navy `#0c1d2f` — scrims, Night inverted panels, and the darkest orb shadow.
- Electric particle blue `#0042ff` — tiny star particles and the brightest sparkle points only; never body text.
- Seal red `#c8102e` — form errors and one small seal-like accent only.

Supporting tones — a muted slate for the orb body, a pale periwinkle hairline, a soft pink for Night-theme errors, and mid blues for inverted panels — must be derived by mixing the colours above with transparency or `color-mix`, not by adding new hex values. The visual impression is a two-colour invitation: blue ink on mist paper by day, pale ink on a winter night by dark, with the same blue returning as the secondary surface after dark.

### Type character

Use three type voices, described by character rather than by product name:

1. **Display serif** — a high-contrast, elegant Latin serif with fine hairlines and slightly condensed capitals. It carries the giant WEDDING letters, the couple’s lowercase names, section titles, dates, and large numerals. Lowercase names sit large and quiet; capitals are letterspaced and ceremonial.
2. **Neutral grotesque sans** — a plain, even, Helvetica-like sans for navigation, labels, buttons, form fields, captions, and small uppercase eyebrows. It should disappear into the layout.
3. **Book serif** — a calm Mincho-like serif for the invitation message, profiles, story paragraphs, and guidance. Generous line-height, short lines, centred or carefully ragged depending on the section.

A monospace voice appears only for tiny technical-looking details: coordinates, ticket-like codes, barcode captions, and the footer credit line.

### Type scale

The layout scales from a 390-unit-wide mobile stage, so sizes behave like proportions of the stage rather than fixed pixels. Reproduce the relationships: micro labels around 8–10 units, captions and navigation around 12 units, body and form text around 13–16 units, section titles around 40 units, large display lines around 60–64 units, and the largest hero/date numerals around 96 units. Form text never drops below a comfortable 14-unit equivalent, and primary form fields use the 16-unit size so mobile browsers do not zoom on focus. Uppercase eyebrows use wide letter-spacing; the giant hero word is split into individually placed letters.

### Shape, line, and stage

Corners are mostly square. Pills and circles are fully round: theme toggle, attendance choices, year buttons, play/pause, and star badges. Cards and form panels use a soft radius of about 20 stage units; small chips use about 4–12 units. Hairlines are one pixel in the pale line colour and structure almost every section: rules under headings, vertical rails beside the story, dashed rings inside the attendance circles, and grid seams that flicker very subtly. On wide screens the content stage is capped by an aspect-ratio rule (roughly 2.03 times the viewport height) and centred, with a twelve-column grid, 40-unit margins, and 40-unit gutters. The background orb field bleeds beyond the stage to the full viewport.

## §2 Global chrome, preloader, and atmosphere

### Preloader

On first load, show a full-screen mist or night ground with a small circular pie/star mark and a percentage counter that climbs from 0% to 100% as assets settle. The counter appears twice in the composition — once near the mark and once as a quiet echo — reinforcing the printed-ticket feeling. When loading completes, the preloader fades and lifts away and the hero choreography begins. The preloader must never trap the guest: if loading stalls, reveal the page anyway, and with reduced motion show the finished hero immediately.

### Fixed chrome

A slim fixed header carries, on the left, a small welcome label and the words “Wedding Invitation”; in the centre or right, navigation links — Home, Message, About Us, Our Story, Date & Venue, Guidance, RSVP — and a Day/Night toggle with a sun/moon star icon. The header is transparent over the orb field, gains only a hairline when scrolled, and its ink flips automatically when a dark scene passes beneath it. The RSVP link is emphasised as a pill or underlined call to action, never a loud button.

On narrow screens the navigation collapses into a Menu/Close trigger on a side rail decorated with star marks. Opening it reveals a full-height panel in the inverted colour with the same seven links in large display serif, the Day/Night toggle, and a welcome label. Links close the panel and smooth-scroll to their section. A rotate-device notice appears only on short landscape phones, asking the guest to turn the device upright, with a small rotating phone/star glyph; it must not appear on desktop or portrait phones.

### Orb background and particles

Behind everything sits a slowly drifting field of soft, blurred orbs in slate blue, like bokeh snow or harbour lights seen through frosted glass. Orbs vary in size, overlap, and parallax very slightly against scroll; a fine grain of tiny star particles twinkles above them. In Night theme the orbs deepen and the particles turn pale. The background is decorative, sits behind all content, never intercepts clicks, and calms to a static gradient under reduced motion. Sections may darken the scene locally as they pass — the story and date sections feel like dusk arriving — with ink colours cross-fading rather than snapping.

### Cursor and click stars

On fine-pointer devices, replace the arrow with a small custom arrow and the pointer with a four-point star. Moving the pointer leaves a short trail of tiny stamped stars that shrink and fade; clicking throws a small burst of stars that pop, arc, and fall. These effects are playful but restrained: they never cover text for more than a moment, never appear on touch devices, and are disabled entirely under reduced motion.

## §3 Hero

The hero fills the first viewport. At the top, small labels announce “Welcome” and “Wedding Invitation”. The centrepiece is the word WEDDING in enormous display-serif capitals, each letter placed individually so the word can assemble letter by letter, with the couple’s names beneath in large lowercase serif: “mara & ellis”, the ampersand smaller and raised. A line of small type gives the span of the story, “2021 to 2027”, and the date line reads “2027.02.14 (Sat) in Northmere”, its characters also individually set so they can ripple in. Beneath, a short invitation sentence in book serif: “Together with our families, we joyfully request the pleasure of your company as we exchange our vows and begin our life together.”

Decorative details make the hero feel printed and collectible: a small plus-code-like fictional coordinate string in monospace, a vertical “Scroll Down” cue with a falling line and star, and two rotating circular text rings at the edges — one repeating “THANK YOU FOR VISITING”, the other “SEE YOU ON OUR SPECIAL DAY” — turning very slowly in opposite directions. A labelled placeholder portrait of the couple may sit behind or beside the type at low contrast, framed by a hairline and star corners, but the typography remains the hero. On mobile the giant word stacks within the 390-unit stage without clipping, the rings shrink to the corners, and the scroll cue stays visible above the fold.

## §4 Message

The Message section opens with a bilingual-feeling heading treatment: the English word “Message” in display serif with its letters spaced and staggered, a small eyebrow “Welcome — we’re so glad you’re here”, and the aside “(to our beloved guests)”. The body is a centred card, like a sheet of invitation paper laid over the orb field, with a patterned border of tiny stars and three labelled flower placeholders — a carnation, a dahlia, and a peony — that pop in with a gentle overshoot when the card enters.

Inside, two short paragraphs in book serif thank guests and invite them to witness the marriage, followed by the couple’s names signed in lowercase display serif. A rotating star seal sits at one corner of the card. The card’s text plate inverts against the scene: blue ink on pale paper in Day, pale ink on blue in Night. Keep the measure narrow, the line-height airy, and the flowers clearly labelled placeholders rather than drawn botanical illustrations.

## §5 About us

“About us” introduces the groom and bride as a pair of profile spreads under the eyebrow “(groom and bride)”. Each profile has a large display-serif name — “Mara Venn” and “Ellis Hart” — split across two lines, a labelled portrait placeholder, and two labelled blocks: Profile and Personality. Mara’s fictional profile: born 1997, from the fictional town of Larchfield, a former conservatory singer now working as a voice teacher and songwriter. Her personality notes: happiest at a picnic under a clear sky, keeps a list of bakeries in every city, and cannot resist music in six-eight time. Ellis’s fictional profile: born 1996, from Northmere, a web designer and developer. His personality notes: loves grammar puzzles, disappears into bookshops, and keeps a projector for home cinema nights.

Lay the two profiles as mirrored columns on desktop — portrait, name, then ruled text blocks — collapsing to a single stacked column on mobile with the portrait first. Star separators and hairlines divide Profile from Personality. A closing line, “The next is our story”, acts as a chapter bridge into the timeline, with a small animated star pointing downward.

## §6 Our story

The story is the longest chapter: a pinned, scroll-driven timeline from 2021 to 2027 under the headings “our story, from 2021 to today”, “(Then and now)”, and “(Our story)”. A vertical year rail lists 2021–22, 2023, 2024, 2025, 2026, and 2027 as round buttons; selecting or scrolling to a year highlights it and swaps the chapter. Each chapter has a title, a short paragraph, and a photograph placeholder with an English caption:

- 2021–22, “The Beginning” — meeting in winter through music, becoming a couple by spring, then sharing a first home.
- 2023, “Change” — settling into shared routines, travelling to each other’s home towns, and turning unfamiliar streets into shared places.
- 2024, “Wherever you are” — a first trip across the sea and a visit to the town where Mara grew up; wherever they went, home stayed the same.
- 2025, “Always coming back” — deciding to marry and moving to Northmere, Ellis’s home city, for a new chapter.
- 2026, “Deeper and deeper” — wedding preparations, winter festivals, and quiet weekends that became their everyday.
- 2027, “We are” — the wedding year; the chapter closes with “Six winters, and now we invite you to celebrate with us” and the aside “(One Special Day)”.

Photographs auto-advance within a chapter with Play/Pause, Prev, Next, and Skip controls; each photo is a labelled placeholder with a caption such as “[Placeholder: aquarium visit, jellyfish tank]” and a date stamp. A thin progress bar and a barcode-like strip with a scanning highlight decorate the chapter footer. Chapter changes animate the title band out and the next in, the year label slides along its rail, and a star travels, spins, and settles beside the new chapter. On mobile the rail becomes a horizontal row of year pills above the photo, and autoplay pauses when the section leaves the viewport. A small “Did you know?” aside after the timeline lists three light fictional facts about the couple in ruled rows.

## §7 Date, venue, and guidance

### Date and venue

This section is a theatrical stage. The date “2027.02.14” appears in enormous display numerals, duplicated as a faint echo layer, with “Sat” set vertically beside it and twinkling star illustrations around the digits. Below, three ruled blocks: Ceremony at 11:45, Reception at 13:00, and Venue — the fictional “Hall of Winter Light, 4 Lantern Quay, Northmere”, with a fictional telephone number, directions (“five minutes by car from Northmere Station; ten minutes on foot from Harbour Gate”), and a “View map” link to a `.example` address. As the guest scrolls, the stage pans and zooms gently, stars stretch and bloom, and the scene darkens toward night colours before releasing into Guidance. Keep all practical details readable without waiting for the choreography: times, address, and directions are plain text, not baked into imagery.

### Guidance

“Guidance” carries two ruled articles. “Arrival time” asks guests to arrive by 11:30, fifteen minutes before the ceremony, and family members by 10:30 for introductions. “After-party” explains there is no official second party, because many guests are travelling far, and invites everyone to enjoy the Northmere evening freely after the reception. Each article has a display-serif title, book-serif body, and a star marker; they sit side by side on desktop and stack on mobile.

## §8 RSVP, privacy, credits, and footer

### RSVP form

The RSVP section heading pairs “RSVP” with a smaller subtitle about replies. Introductory copy explains that this page replaces a posted invitation, asks guests to register attendance in the form, to note allergies for the meal, and to reply by Tuesday 3 November 2026. The form is a long, calm, numbered sequence on a pale card:

1. Attendance — two large circular choices, “Attending” and “Not attending”, each a dashed ring with an inner ring; the selected circle fills with star ornaments and a small badge.
2. Full name. 3. Name reading / pronunciation guide. 4. Telephone number. 5. Email address. 6. Postal code in two boxes (first part, second part). 7. Address in three lines, the third optional. 8. Allergies — yes/no radios plus a detail field asking for specifics. 9. Message to the couple, optional.

An “Add a companion” button appends a companion sub-form with attendance, name, pronunciation, allergy yes/no, and allergy detail, plus a remove control. A privacy link opens the privacy modal. The submit button is a wide pill; on submit, validate required fields, email and telephone shapes, and postal-code parts, showing inline errors in seal red with a star marker and moving focus to the first problem. A brief sending state with a spinning star may show, then a confirmation panel thanks the guest by name and restates the honest demonstration note that nothing was transmitted. Placeholders inside fields use fictional examples and a `.example` email.

### Privacy modal

A modal titled “Privacy — how we handle your reply” explains, in plain fictional terms: what is collected (attendance, names, contact details, address, allergy information), why (seating, catering, gifts, and contact on the day), that allergy details are shared with the venue for catering, that replies are kept for at most one year after the wedding, that the Day/Night choice is stored only in the guest’s browser, and how to ask for correction or deletion via `hello@mara-and-ellis.example`. It opens over a navy scrim, traps focus, closes with a button or Escape, and returns focus to the link that opened it.

### Credits and footer

A “View credits” control opens a credits panel with an EN/JP-style language toggle presented as two text buttons, listing fictional credits: venue, chapel, design and development by the couple, photography placeholders, and “Made with love”. The footer closes the page with a thank-you message in book serif, the couple’s names, “© 2027”, a slow marquee repeating the couple’s names and date separated by stars, a barcode strip with a scanning highlight, and a back-to-top star arrow that flashes gently on hover. The marquee pauses under reduced motion and on hover.

## §8A Motion Table

Trust order used for this table: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations are milliseconds. “Not recorded” means the timing was not established by measurement and must not be quoted as fact.

| Element / trigger | Effect | Duration (ms) | Easing | Evidence |
|---|---|---:|---|---|
| Preloader mark on load | Fade/rise in | 800 | cubic-bezier(.16, 1, .3, 1) | Measured slow duration token |
| Preloader exit after load | Fade and lift away | not recorded | ease-out | Observed structure; exit timing not recorded |
| Global fast interactions (hover colour, icon fill, small scale) | Colour/fill/scale change | 200 | cubic-bezier(.16, 1, .3, 1) | Measured fast duration token |
| Global base transitions (nav underline, panel parts, card states) | Opacity/translate/rotate/clip-path | 400 | cubic-bezier(.16, 1, .3, 1) or cubic-bezier(.65, 0, .35, 1) | Measured base duration token |
| Global slow transitions (scene colour flips, flower pop) | Colour/translate/rotate | 800 | cubic-bezier(.16, 1, .3, 1); flower pop cubic-bezier(.34, 1.25, .64, 1) | Measured slow duration and flower-pop values |
| Overshoot accents (badges, stars settling) | Scale/rotate with overshoot | 400 | cubic-bezier(.34, 1.46, .64, 1) | Measured back easing |
| Hero letters on entry | Individual letters assemble, staggered | not recorded | ease-out | Structure observed; per-letter timing not recorded |
| Rotating circular text rings / credits trigger | Continuous rotation | 40000 | linear | Rendered capture |
| Scroll-down cue | Line/star falls and redraws in a loop | 2800 | linear | Measured keyframe animation |
| Sparkle stars | Twinkle 2400; sweep, spin, and star punch 5000 | 2400 / 5000 | linear | Rendered capture |
| Grid seam / cell flicker | Subtle flicker, per-cell period varies roughly 2000–4000 | 2000–4000 | step-end | Rendered capture; stylesheet default 1000 |
| Message pattern border | Pattern flows in eight steps; pattern cells spin | 10000 | steps(8) / linear | Rendered capture |
| Rotate-device glyph | Phone/star turns back and forth | 2400 | cubic-bezier(.65, 0, .35, 1) | Measured keyframe animation |
| Story chapter change | Title band out/in, year label slides, star travels and settles | not recorded | ease-out / ease-in-out | Keyframes measured; choreography timing not recorded |
| Story and footer barcode strips | Scanning highlight passes | 4500 | linear | Rendered capture |
| Date-stage stars and dots | Dot flash and star bloom 11000; star stretch varies by star | 11000 / variable | linear | Rendered capture |
| RSVP notice / modal backdrop | Fade and rise in | 200 | cubic-bezier(.16, 1, .3, 1) | Measured fast duration token |
| RSVP sending spinner | Star rotates | 1600 | linear | Measured keyframe animation |
| Footer marquee | Names/date strip loops | 40000 | linear | Rendered capture |
| Cursor trail stamps | Tiny stars stamp, shrink, fade | not recorded | step-end | Keyframe measured; lifetime set per stamp and not captured as a started event |
| Click star burst | Stars pop, arc, and fall | 700 | cubic-bezier(.33, 1, .68, 1) out; cubic-bezier(.11, 0, .5, 0) fall | Rendered capture duration; stylesheet easings |
| Orb background | Slow drift and scroll parallax | not recorded | not recorded | Canvas behaviour; no fixed duration |

Script-side animation literals were mostly variable-driven; the few fixed script durations found (around 200–700 ms for small interface moves, and a 1400 ms delayed call) support the fast/base/slow token system above rather than a separate timing scale. Do not add extra timing tokens beyond 200 / 400 / 800 ms for interface transitions without a reason stated in code comments.

## Responsive

- **Wide desktop (768 px and up, landscape aspect):** twelve-column stage with 40-unit margins and gutters, full navigation in the header, mirrored About profiles, side-by-side Guidance articles, vertical story year rail, and the date stage using its pan-and-zoom choreography. Very wide screens cap the stage width by viewport height so lines stay ceremonial rather than stretched.
- **Portrait phones (around 390 × 844):** single column on the 390-unit stage; navigation behind the Menu trigger; hero word, names, and date scale to the stage width; story rail becomes horizontal year pills; RSVP fields stack full-width with 16-unit input text; attendance circles sit side by side if they fit, otherwise stack.
- **Small and short viewports:** extra rules shrink display type on narrow or short screens and the rotate notice covers short landscape phones. Test at 390 × 844, 768 × 1024, and 1440 × 900 at minimum.
- **Honest limits:** the reference behaviour was verified from the homepage markup, its own inline stylesheet, its scripts, and rendered capture at desktop size; the mobile capture pass did not complete, so mobile behaviour is specified from the stylesheet's stage rules rather than from a rendered mobile pass. Intermediate widths, print layout, and very tall or ultrawide displays were not separately verified; implement them from the stage rules above and check for clipping of the giant hero word and date numerals. Hover-only effects must have touch and keyboard equivalents, and nothing essential may hide behind hover.

## What does not exist

- No gift registry, shopping, payment, or ticket purchase.
- No guest accounts, passwords, comments, likes, or social feed.
- No real map embed, real venue link, or real contact address; every target is a `.example` placeholder.
- No cookie banner or consent wall, and no advertising or analytics panels.
- No separate pages for story, venue, or RSVP; everything lives on this one scrolling invitation, with privacy and credits as modals.
- No countdown timer, seating chart, menu, dress-code gallery, or accommodation booking. Guidance covers arrival and the after-party only.
- No photographic imagery in the build; every photograph, flower, and artwork is a labelled placeholder box or simple SVG/CSS ornament.

## Build

Build a single self-contained page with semantic landmarks: skip link, header with navigation and theme toggle, main with hero, message, about, story, date-and-venue, guidance, and RSVP sections, footer, plus privacy and credits modals. Use CSS custom properties for the seven palette colours, the three type voices, the type scale, and the 200 / 400 / 800 ms duration tokens with the easings from §8A. Implement Day/Night by swapping custom-property values on the root element and remembering the choice locally. The orb background may be a lightweight canvas or layered CSS gradients; keep it behind content, pause it off-screen, and simplify it under reduced motion. Scroll choreography should use intersection observation and scroll progress, never scroll-jacking: the guest can always scroll past a chapter. The story autoplay must pause on hover, focus, manual control use, and when off-screen. The RSVP form needs real labels, required markers, inline errors, companion add/remove, and a confirmation state that does not transmit data. All decorative stars, rings, barcodes, and seals are inline SVG or CSS shapes with `aria-hidden`.

## Verify

- Open the page at 1440 × 900 and 390 × 844. Confirm the preloader resolves, the hero word and names fit without clipping, and the scroll cue is visible.
- Toggle Day/Night in every section, including the form, modals, and footer; confirm contrast and that the choice survives reload.
- Navigate by keyboard only: skip link, header, menu panel, story controls, form, modals, and footer, with visible focus throughout and Escape closing modals and the menu.
- Submit the RSVP empty, with a bad email, and complete with a companion and allergy details; confirm inline errors, focus movement, and the honest confirmation state.
- Enable reduced motion and confirm loops stop, the cursor trail disappears, and all content is readable in final position.
- Search the finished build for real names, real places, real links, and any hex colour outside the seven in §1; there must be none. Confirm every email and link uses `.example`, every image is a labelled placeholder, and no cookie banner exists.
