---
title: Rowan Cade Studio
sourceUrl: https://www.jameswalsh.studio/
siteType: Portfolio
author: tole
tags: industrial-design, rust-red-veil, alternating-works, centre-labels, furniture
---

# Rowan Cade Studio

## Role

You are a front-end developer building the website of Rowan Cade Studio, the studio site of Rowan Cade, an industrial designer based in the fictional harbour city of Port Lumen. The build has two views in one page: a homepage as the primary view, and an Info view reached from the Info link. The homepage is a long, quiet scroll of large furniture photographs alternating left and right on an off-white ground, with a small fixed label strip at the centre of the screen naming the work currently in view, a centred header, and a small footer carrying a "Dark" label and the contact details. The Info view places contact details at mid-left, a large black-and-white portrait in the centre, a narrow bio column at the right, and a year-by-year list of exhibitions, competitions, residencies, and publications below. Opening the page and switching views are both covered by a solid rust-red veil that slides away upward. There is no shop, search, checkout, or contact form in the build.

## Goal

The site should feel like a gallery wall that happens to scroll: almost nothing on screen except one large object photograph at a time, small bold black labels, and a great deal of off-white air. The single loud gesture is the rust-red veil — it covers the whole screen on load with only faint small text on it, then slides up and off, and the same red sheet sweeps through when the visitor moves to the Info view and back. Everything else is restrained: header links dim to a soft grey-black under the pointer rather than changing colour, the centre label crossfades as one work gives way to the next, and the smaller secondary photograph beside each main image fades in and out as it enters and leaves view. Every photograph is a labelled placeholder; no real media is loaded.

## Rules

- Use only the fictional designer name, studio name, city, work titles, exhibition lines, and copy written in this prompt. Invent no further works, exhibitions, people, awards, or contact details.
- Keep the palette to the one measured colour in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; off-white, black, grey, and the photographic tones are described in words only and set as named colour words or mixed from black at partial opacity, never as new hex values.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only the Works link, the Info link, and the studio title switch views: Works and the title show the homepage, Info shows the Info view, each change covered by the red transition sheet. The Inquiries label and the "Dark" label are static, inert text, because their panel contents and theme effect were not recorded.
- Build exactly five works, numbered 1, 2, 3, 8, and 11, in that order. The gaps in the numbering are deliberate and stay empty; no works are invented to fill them.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: colour photograph — a low bench cast from kiln waste, three-quarter view".
- Respect reduced-motion preferences: under reduced motion the veil never covers the page, view changes are instant, and every fade, dim, and crossfade is skipped, with every element resting settled and fully opaque in its final state.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colour, and only this one hex value. It is the solid rust-red of the opening veil and the view-change sheet, and it is the only saturated colour in the design:

- Rust red #8f392b: the full-screen opening veil, and the same red sheet that sweeps through on every change between the homepage and the Info view.

Colour beyond that value is described in words only: off-white for the page ground, black for all text, labels, and the faint small wording on the red veil, and grey for the years in the Info list and for dimmed label states, the dimming itself being black at partial opacity rather than a separate grey. Photographs sit in colour on the homepage and in black-and-white for the Info portrait, and their placeholder faces use pale warm grey mixed from black at low opacity over the off-white ground. A blue hover colour for work titles was noted in an earlier pass, but no colour change was recorded in the rendered capture — the recorded hover behaviour is an opacity dim — so no blue is built anywhere. The overall impression is an off-white gallery with black labels, interrupted only by the rust-red sheet.

Typography by character only, never by name. Everything is set in one plain, bold sans-serif: small for the header, the centre label strip, work numbers, and the footer; a medium size for the bio column on the Info view; and small again, in black, for the faint wording carried on the red veil. Headings do not grow large — the photographs carry the scale, and the type stays at label size throughout. Nothing is set in a serif or monospace face.

## Opening veil

On load and on reload, a solid rust-red veil in the measured colour covers the whole screen. On it, in small black bold sans, sit two pieces of faint wording: the studio name "Rowan Cade Studio" and the tagline "Objects of desire". The wording arrives word by word — each word fading and settling over the short measured word timing in the motion table — then the studio name and tagline together fade and rise a short distance, roughly a line height, over the measured title timing, and finally the whole red sheet slides upward off the top of the screen over the measured veil timing, staying fully opaque as it leaves; it does not fade out. The homepage is revealed settled beneath it. The pause the sheet holds before leaving was not recorded as a duration, so the build chains the three recorded movements directly — words, then title and tagline, then the sheet slides away — with no invented hold between them. Under reduced motion the veil never appears and the homepage opens settled.

## Header

A centred header sits on the off-white ground at the top of both views, in small plain bold black sans. The studio title "Rowan Cade Studio" sits centre-left and returns to the homepage. At the centre stand "Works" and "Info": Works shows the homepage works list, Info opens the Info view. At the far right stands "Inquiries", which is inert text — a panel for it exists in the original structure, but its contents were never recorded, so nothing opens. Hovering any header link, including the title and the Inquiries label, dims it to a soft partial opacity over the measured header timing in the motion table, and leaving restores it to full black; the dim is the whole hover effect, with no colour change, underline, or movement. There is no menu button, search field, or social row in the header.

## Homepage — works list

The homepage is a long page of large photographs alternating left and right, one work per screenful of scroll, in this exact order with these exact numbers:

1. "Kiln Bench" — number 1. Primary placeholder: "Placeholder: colour photograph — a low bench cast from kiln waste, three-quarter view". Secondary placeholder: "Placeholder: colour photograph — kiln bench surface detail, pitted and rust-toned".
2. "Basalt" — number 2. Primary placeholder: "Placeholder: colour photograph — a dark stone side table with a rough split edge". Secondary placeholder: "Placeholder: colour photograph — basalt table top detail in raking light".
3. "Fold Armchair" — number 3. Primary placeholder: "Placeholder: colour photograph — an armchair of folded sheet material, front view". Secondary placeholder: "Placeholder: colour photograph — fold armchair seam and leg detail".
4. "Offcuts" — number 8. Primary placeholder: "Placeholder: colour photograph — a cluster of small stools built from workshop offcuts". Secondary placeholder: "Placeholder: colour photograph — offcut stools stacked in the studio corner".
5. "Fold Sofa" — number 11. Primary placeholder: "Placeholder: colour photograph — a long low sofa in the folded sheet material, side view". Secondary placeholder: "Placeholder: colour photograph — fold sofa cushion and frame detail".

Each work section holds a large primary photograph on one side — left for the first, right for the second, alternating down the page — and a smaller secondary photograph on the opposite side, offset vertically from the primary. The primary photographs are simply present as they scroll into view; no entrance timing was recorded for them. The secondary photographs fade between transparent and fully opaque over the measured secondary timing in the motion table as their section enters and leaves the viewport, so at any moment the smaller image is arriving or departing while the large one rests. No caption, year, material line, or arrow sits on or under any photograph, and the photographs themselves are inert; no destination behind them was recorded.

## Homepage — centre label strip

Fixed at the centre of the screen, over the works list, sits a small label strip in plain bold black sans: the current work's number followed by its title, for example "1 Kiln Bench". As the visitor scrolls from one work to the next, the outgoing number and title dim away to transparent while the incoming pair fades in, the two crossing over the measured label timing in the motion table. On the Info view the strip is absent. At narrow widths the strip remains centred over the work, as recorded; its crossfade timing there was not recorded, so at narrow widths the label simply changes, settled, with the new number and title.

## Footer

Below the last work, the homepage closes with a small footer in plain bold black sans on the off-white ground, carrying exactly these lines: "Dark", "studio@rowancade.example", "@rowan-cade-studio", "+00 0000 0000", and "Port Lumen". The "Dark" label dims under the pointer over the same measured header timing as the header links, but choosing it does nothing: a theme change behind it was never verified, so no dark theme is built and the page rests in its off-white state. The contact lines are plain text, not working links. The same footer closes the Info view.

## Info view — contact and portrait

Choosing Info covers the screen with the rust-red sheet — it slides in from below over the measured transition timing, the view changes beneath it, and the sheet slides out upward over the same timing, exactly as recorded at narrow width and carried to all widths — and the Info view stands revealed under the same header. At mid-left sits the contact block in small plain bold black sans, exactly: "studio@rowancade.example", "+00 0000 0000", "ig @rowan-cade-studio", and "Port Lumen". In the centre stands a large black-and-white portrait placeholder: "Placeholder: black-and-white portrait — the designer seated on one of his own chairs in an open field". The portrait is the largest element on the view and carries no caption.

## Info view — bio

At the right, in a narrow column of medium plain sans, stands the bio, exactly:

"Rowan Cade is a Port Lumen based industrial designer with a passion for material and process experimentation. Through this approach to designing, Cade has developed a number of pieces that identify new ways of reusing waste materials, while also demonstrating exciting approaches to traditional, often primitive processes in the creation of his sculptural work."

Beneath it, a closing line, exactly: "Get in touch via email or instagram."

## Info view — exhibitions list

Below the portrait and bio stands the record list, grouped under four headings in this exact order: "Exhibitions", "Competitions", "Residencies", and "Publications". Each row carries its year at the left in grey and its entry at the right in black, in small plain bold sans. The rows are exactly:

- Exhibitions: "2023" — "Harbour Design Week - (No Things) Matter"; "2020" — "Harbour Design Week - National Furniture Design Awards".
- Competitions: "2020" — "National Furniture Design Awards - Winner".
- Residencies: "2022" — "Kiln House Artist Residency".
- Publications: "2020" — "Design Review Quarterly - Getting to know furniture and industrial designer Rowan Cade".

The full list in the original spans more years than these recorded rows; the rows above are the whole list in the build, and no further years or entries are invented. No row is a working link, and hovering a row changes nothing. The footer closes the view exactly as on the homepage, and choosing Works or the studio title returns through the same red sheet to the homepage.

## §8A Motion Table

Rendered capture was taken at 1440 by 900 on desktop and 390 by 844 on mobile, scrolling the homepage, hovering at each step, and clicking the non-anchor buttons. On desktop, 324 animations were recorded as started and 70 as cancelled; on mobile, 81 started and 17 cancelled. The page measured 10008 px tall on desktop — the long alternating works scroll — and 1180 px on mobile, where the works present as a single gallery. The Info view was not captured beyond the transition sheet it triggered at mobile width, so its motion is carried from the homepage systems and earlier observation, honestly marked. Against the earlier stylesheet-only table: first, the red veil does not fade over an unrecorded long pause — it is a staged splash, words settling over 220 ms, title and tagline fading and rising over 600 ms, then the sheet sliding up off screen over 1000 ms at full opacity, on both viewports. Second, the unrecorded scroll-in is now measured in parts: secondary photographs fade over 500 ms entering and leaving, primaries have no recorded entrance. Third, the title beside each image is really a fixed centre strip whose number and title crossfade over 420 ms on desktop. Fourth, no hovered-title blue was recorded; hover everywhere is an opacity dim to about 0.4 over 400 ms. Fifth, the page transition was recorded running at mobile width, 1000 ms each way, easing carried in its keyframes. The pooled durations 220, 420, and 600 ms are now assigned to the splash words, centre labels, and splash title; 350, 550, 1050, 5200, and 5500 ms remain pooled, and cubic-bezier(0.19, 1, 0.22, 1) was not recorded running. Counts include hover and scroll repeats; fractional durations are interrupted transitions reversing mid-flight, and only the full durations below are built.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Splash words | Load | Individual words of the veil wording | Each word fades and settles into place on the red veil; recorded on both viewports | 220 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity and transform only; one iteration | Measured in rendered capture on both viewports; built |
| Splash title and tagline | Load | The studio name and "Objects of desire" on the veil | Both fade from transparent to opaque while rising roughly a line height, then fade back as the sheet leaves; sampling caught the rise and the opacity travelling both ways on both viewports | 600 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity and transform only; one iteration | Measured in rendered capture on both viewports; built |
| Splash veil departure | Load, after the wording | The full-screen rust-red veil | The whole sheet slides upward off the top of the screen at full opacity — sampling caught it travelling up past the viewport height with opacity unchanged — revealing the homepage; it does not fade | 1000 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Vertical travel only, filling forwards; one iteration | Measured in rendered capture on both viewports; built |
| Veil hold before departure | Load | The rust-red veil | Any pause between the wording settling and the sheet leaving | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded; the build chains the recorded movements with no invented hold |
| Header link hover dim | Hover | Works, Info, the studio title, and the Inquiries label | The hovered link dims to about 0.4 opacity and restores on leave; sampling caught opacity travelling between 0.4 and full; the busiest motion on the page, recorded on both viewports | 400 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Centre label crossfade | Scroll, current work changes | The fixed centre number and title | The outgoing number and title dim to transparent while the incoming pair fades in; sampling caught both pairs travelling between transparent and opaque; recorded on desktop | 420 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity only; one iteration | Measured in rendered capture on desktop; built on desktop widths, label changes settled at narrow widths |
| Secondary photograph fade | Scroll, section enters or leaves view | The smaller secondary photograph beside each primary | The secondary photograph fades between transparent and fully opaque as its section arrives and departs; sampling caught opacity travelling the full range; recorded on desktop | 500 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity only; one iteration | Measured in rendered capture on desktop; built on desktop widths |
| Primary photograph entrance | Scroll | The large primary photographs | No entrance transition was recorded for the primary photographs on either viewport | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded; primaries are simply present as they scroll in |
| "Dark" label hover dim | Hover | The footer "Dark" label | The label dims to about 0.4 opacity and restores on leave, like the header links; recorded on desktop | 400 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity only; one iteration | Measured in rendered capture on desktop; built |
| "Dark" theme change | Choose "Dark" | The whole page | A theme change behind the label was never verified; it was hovered only | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; the label is inert and no dark theme is built |
| Page transition enter | Choose Info, Works, or the title | The rust-red transition sheet | The sheet slides in from below to cover the screen; sampling caught it travelling a full viewport height upward into place; recorded at mobile width | 1000 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) in the keyframes | Vertical travel from below to rest, filling forwards; one iteration | Measured in rendered capture on mobile and as a stylesheet value; built at all widths |
| Page transition exit | View change, sheet covering | The rust-red transition sheet | The sheet slides out upward, revealing the new view beneath; sampling caught it travelling a full viewport height up and off; recorded at mobile width | 1000 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) in the keyframes | Vertical travel from rest to above, filling forwards; one iteration | Measured in rendered capture on mobile and as a stylesheet value; built at all widths |
| Mobile gallery slide fade | Choose previous or next half, or a thumbnail | The gallery slide photograph at narrow widths | The outgoing slide fades to transparent as the incoming slide fades in; sampling caught opacity travelling the full range; recorded on mobile only | 500 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity only; one iteration | Measured in rendered capture on mobile; built at narrow widths |
| Mobile gallery controls dim | Hover and state change | Previous and next halves and the thumbnails at narrow widths | Controls dim to about 0.4 opacity, resting thumbnails sit near 0.6, and the active thumbnail rests at full opacity; recorded on mobile only | 400 ms | 0 ms | cubic-bezier(0.58, 0.08, 0.13, 1) | Opacity only; one iteration | Measured in rendered capture on mobile; built at narrow widths |
| Work title hover colour | Hover | Work titles | A blue hover colour was noted in an earlier pass, but no colour transition was recorded in the rendered capture; the recorded behaviour is the opacity dim above | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; not built, titles stay black |
| Inquiries panel | Choose Inquiries | A panel and its backdrop | Panel and backdrop transitions of 1000 ms with the measured easing exist as stylesheet values, and a close control exists in the structure, but no panel motion was recorded running and its contents were never seen | 1000 ms | Not recorded | cubic-bezier(0.58, 0.08, 0.13, 1) | Transform and background only; one iteration | Measured stylesheet value, not recorded live; not built, Inquiries stays inert |
| Mobile info panel | Choose Info at narrow widths | A mobile panel and its backdrop | Panel and backdrop transitions of 1000 ms with the measured easing exist as stylesheet values, but no panel motion was recorded running | 1000 ms | Not recorded | cubic-bezier(0.58, 0.08, 0.13, 1) | Transform and background only; one iteration | Measured stylesheet value, not recorded live; not built, the Info view itself is shown |
| Gallery slide layer and not-found page | State change | A gallery slide layer; a not-found page background | A 500 ms opacity value for the slide layer matches the recorded slide fade and is built as that fade; a 300 ms background value for a not-found page and a 300 ms button opacity value were not recorded running — recorded buttons dim over 400 ms — so neither is built | 500 ms and 300 ms | Not recorded | cubic-bezier(0.58, 0.08, 0.13, 1) for the slide layer | Opacity and background only; one iteration | Measured stylesheet values; slide fade built from the capture, the rest not built |
| Pooled stylesheet durations | Unknown | Unknown | Durations of 350 ms, 550 ms, 1050 ms, 5200 ms, and 5500 ms, and the easing cubic-bezier(0.19, 1, 0.22, 1), could not be assigned to any element and were not recorded running | Not recorded | Not recorded | Not recorded | Not recorded | Pooled and unassigned; not built |

No other motion exists in the build: no parallax, carousel autoplay, counter, ticker, marquee, or scroll-driven scaling. The kinetic character is one red sheet that sweeps away, small black labels dimming under the pointer, a centre label quietly crossfading as the works pass, and secondary photographs breathing in and out beside the large ones.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the Info view was not captured at either size, so small-screen arrangement of the Info view is a build decision. Recorded facts: the desktop page measured 10008 px tall, the long alternating left-and-right works scroll with primary and secondary photographs and the fixed centre label strip; the mobile page measured 1180 px tall, presenting the works as a single gallery with previous and next halves, thumbnails, and the centre label strip still centred over the work; the mobile header recorded the studio title at the left and an Info control at the right; the splash wording, title rise, and veil departure ran at both sizes with the same durations and easing; the header dim ran at both sizes; the centre label crossfade and secondary photograph fade were recorded on desktop only; and the gallery slide fade, gallery control dims, and the page transition sheet were recorded on mobile only. Build decisions for narrow screens: show one work at a time as a gallery slide using the primary placeholder, with previous and next halves over its left and right, a thumbnail row beneath, the centre label strip centred over the slide changing settled with each slide, slides crossfading over the recorded 500 ms and controls dimming over the recorded 400 ms; keep the header to the studio title at the left and Info at the right, with Works and Inquiries omitted at narrow widths since neither was recorded there; on the Info view, stack contact, portrait, bio, and the record list in that order in a single column, years still grey at the left of each row; and keep the footer lines wrapping beneath. Nothing scrolls horizontally at any width, and every timing that runs at both sizes is identical.

## What does not exist

- No works beyond the five built — numbers 1, 2, 3, 8, and 11 — and nothing filling the numbering gaps.
- No Inquiries panel or panel contents; the label is inert text.
- No dark theme behind the "Dark" label; the page rests off-white.
- No blue hover colour on work titles or anywhere else; hover is an opacity dim only.
- No entrance animation on the large primary photographs.
- No further exhibition, competition, residency, or publication rows beyond the recorded rows.
- No captions, years, material lines, prices, or arrows on the work photographs, and no destinations behind them.
- No real photography or portrait artwork; every image is a labelled placeholder box.
- No working external links; the contact lines are plain text with an example address.
- No shop checkout, search, contact form, newsletter field, or map.
- No banner, popup, badge, chat widget, or consent prompt.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic plain bold sans stack throughout — small for header, centre labels, numbers, list rows, and footer, medium for the bio — and the one measured rust red #8f392b only, with off-white, black, and grey described in words and dimming done with black at partial opacity. On load, cover the screen with the rust-red veil carrying "Rowan Cade Studio" and "Objects of desire" in small black bold sans: the words fade and settle over 220 ms, the title and tagline fade and rise roughly a line height over 600 ms, then the sheet slides up off screen over 1000 ms at full opacity, all with cubic-bezier(0.58, 0.08, 0.13, 1) and no invented hold between movements. Beneath it, the homepage: the centred header with the title centre-left, Works and Info at the centre, and the inert Inquiries at the far right, every header link dimming to about 0.4 opacity over 400 ms on hover; the five works in order — "Kiln Bench" 1, "Basalt" 2, "Fold Armchair" 3, "Offcuts" 8, "Fold Sofa" 11 — as large primary placeholders alternating left and right with smaller secondary placeholders opposite, secondaries fading over 500 ms as sections enter and leave, primaries simply present; the fixed centre label strip showing the current number and title, crossfading over 420 ms as the work changes; and the footer with "Dark" dimming over 400 ms on hover but inert, the example contact lines, and "Port Lumen". Choosing Info, Works, or the title sweeps the rust-red sheet in from below over 1000 ms, changes the view beneath it, and sweeps it out upward over 1000 ms, easing cubic-bezier(0.58, 0.08, 0.13, 1) in the keyframes. The Info view shows the contact block at mid-left, the large black-and-white portrait placeholder in the centre, the bio exactly as written in a narrow right column with its closing line, the four record groups with exactly the recorded rows and grey years, and the same footer. At narrow widths the works become a single gallery — one slide at a time, previous and next halves, thumbnails, slides crossfading over 500 ms, controls dimming over 400 ms, centre label changing settled — the header keeps the title and Info only, and the Info view stacks in one column. Under reduced motion, show everything settled and fully opaque: no veil, no transition sheet, no fades, dims, or crossfades.

## Verify

- On load the rust-red veil covers the screen with "Rowan Cade Studio" and "Objects of desire" in small black type; the words settle over 220 ms, the title and tagline fade and rise over 600 ms, and the sheet slides up off screen over 1000 ms without fading, revealing the homepage settled.
- The homepage shows the centred header, the five works in order numbered 1, 2, 3, 8, and 11 as large placeholders alternating left and right with smaller secondary placeholders opposite, the fixed centre label strip naming the current work, and the footer with "Dark" and the example contact lines; no other works, captions, or arrows appear.
- Scrolling crossfades the centre number and title over 420 ms as each work takes over, and the secondary photographs fade over 500 ms entering and leaving, while the primary photographs have no entrance.
- Hovering Works, Info, the studio title, Inquiries, or "Dark" dims the label to about 0.4 opacity over 400 ms and restores it on leave, with no colour change anywhere; Inquiries and "Dark" do nothing when chosen.
- Choosing Info sweeps the red sheet in from below over 1000 ms, reveals the Info view — contact at mid-left, large black-and-white portrait placeholder in the centre, the bio exactly as written at the right, the four record groups with exactly the recorded rows and grey years, the same footer — and sweeps the sheet out upward over 1000 ms; Works and the title return the same way.
- Only the one measured hex value appears in the build, and no real photography or portrait artwork is loaded.
- At 390 px wide the works present as one gallery slide at a time with previous and next halves and thumbnails, slides crossfading over 500 ms, controls dimming over 400 ms, the centre label centred and changing settled, the header reduced to title and Info, and the Info view stacked in one column; nothing scrolls horizontally, and under reduced motion everything rests settled and fully visible with no veil at all.
